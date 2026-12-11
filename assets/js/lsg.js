/* LookSeeGo v2 · outils communs : menu mobile + lecture de l'agenda (data/dates.txt, data/lieux.txt).
   La logique de lecture reprend celle de la v1 (éprouvée). */
(function () {
  "use strict";

  /* ---------- Menu mobile ---------- */
  var header = document.querySelector(".site-header"), btn = document.querySelector(".menu-btn");
  if (header && btn) {
    var lbl = btn.querySelector(".menu-lbl");
    var close = function () { header.classList.remove("is-open"); btn.setAttribute("aria-expanded", "false"); if (lbl) lbl.textContent = "Menu"; };
    btn.addEventListener("click", function () {
      var open = !header.classList.contains("is-open");
      header.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (lbl) lbl.textContent = open ? "Fermer" : "Menu";
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && header.classList.contains("is-open")) { close(); btn.focus(); } });
    header.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", close); });
  }

  /* ---------- Agenda ---------- */
  var today = new Intl.DateTimeFormat("fr-CA", { timeZone: "Europe/Zurich" }).format(new Date()); // AAAA-MM-JJ
  var MOIS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
  var MOIS_LONG = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  /* Typographie française : espace insécable avant ; : ! ? et dans les guillemets */
  function typo(s) { return String(s).replace(/\s+([;:!?»])/g, " $1").replace(/«\s+/g, "« "); }

  function parse(txt) {
    return txt.split(/\r?\n/).map(function (l) { return l.trim(); })
      .filter(function (l) { return l && l.charAt(0) !== "#"; })
      .map(function (l) {
        var c = l.split(";").map(function (x) { return x.trim(); });
        return { start: c[0], end: c[1] || "", ev: c[2] || "", pl: c[3] || "", url: c[4] || "", info: c[5] || "" };
      })
      .filter(function (e) { return /^\d{4}-\d{2}-\d{2}$/.test(e.start); });
  }
  function parsePlaces(txt) {
    var idx = {};
    (txt || "").split(/\r?\n/).forEach(function (l) {
      l = l.trim(); if (!l || l.charAt(0) === "#") return;
      var c = l.split(";").map(function (x) { return x.trim(); });
      var p = { name: c[0], lat: parseFloat(c[1]), lon: parseFloat(c[2]) };
      if (isNaN(p.lat) || isNaN(p.lon)) return;
      [c[0]].concat((c[3] || "").split("|")).forEach(function (a) { a = a.trim(); if (a) idx[a.toLowerCase()] = p; });
    });
    return idx;
  }
  function placeKey(pl) { return pl.replace(/\/[A-Z]{2}\b.*$/, "").trim().toLowerCase(); }
  function isCancel(e) { return /annulé/i.test(e.ev); }
  function cleanEv(e) { return e.ev.replace(/\s*\(Annulé[^)]*\)/i, "") || "Concert"; }
  function lastDay(e) { return e.end || e.start; }
  function isToday(e) { return e.start <= today && lastDay(e) >= today; }
  function days(a, b) {
    return Math.round((Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 1, +b.slice(8, 10)) - Date.UTC(+a.slice(0, 4), +a.slice(5, 7) - 1, +a.slice(8, 10))) / 864e5);
  }
  function dd(iso) { return iso.slice(8, 10); }
  function mm(iso) { return iso.slice(5, 7); }
  function shortDate(e) {   // 16-19.07 ou 05.07
    if (e.end && e.end !== e.start) {
      if (mm(e.end) === mm(e.start)) return dd(e.start) + "-" + dd(e.end) + "." + mm(e.start);
      return dd(e.start) + "." + mm(e.start) + "-" + dd(e.end) + "." + mm(e.end);
    }
    return dd(e.start) + "." + mm(e.start);
  }
  function bigDay(e) { return (e.end && e.end !== e.start) ? (+dd(e.start)) + "-" + (+dd(e.end)) : String(+dd(e.start)); }
  function month(e) { return MOIS[+mm(e.start) - 1] + " " + e.start.slice(0, 4); }
  function longDate(e) { return (+dd(e.start)) + " " + MOIS_LONG[+mm(e.start) - 1] + " " + e.start.slice(0, 4); }

  function upcoming(list) {
    return list.filter(function (e) { return lastDay(e) >= today && !isCancel(e); })
      .sort(function (a, b) { return a.start < b.start ? -1 : a.start > b.start ? 1 : 0; });
  }
  function played(list) { return list.filter(function (e) { return lastDay(e) < today && !isCancel(e); }); }

  /* Carte « Prochaine date » : renvoie le HTML (sans le cadre .prochaine) */
  function nextHTML(n, opts) {
    opts = opts || {};
    var t = esc(typo(cleanEv(n)));
    if (n.url) t = '<a href="' + esc(n.url) + '" rel="noopener" target="_blank">' + t + ' <span aria-hidden="true">↗</span><span class="sr-only"> (site de l\'événement, nouvel onglet)</span></a>';
    var j = days(today, n.start), cd;
    if (j <= 0) cd = '<p class="compte sticker sticker--noir sticker--rond auj">' + (opts.todayBadge || "Aujourd'hui\u00a0!") + "</p>";
    else if (j === 1) cd = '<p class="compte sticker sticker--noir sticker--rond auj">Demain\u00a0!</p>';
    else cd = '<p class="compte sticker sticker--noir sticker--rond"><span aria-hidden="true">J-' + j + '</span><span class="sr-only">Dans ' + j + " jours</span></p>";
    return '<p class="date sticker"><b>' + bigDay(n) + "</b><span>" + month(n) + "</span></p>" +
      '<div class="quoi"><p class="surtitre">' + (j <= 0 ? (opts.todayLabel || "C'est aujourd'hui\u00a0!") : (opts.label || "Prochaine date")) + "</p>" +
      '<p class="ev">' + t + '</p><p class="pl">' + esc(n.pl) + "</p>" + (n.info ? '<p class="inf">' + esc(typo(n.info)) + "</p>" : "") + "</div>" + cd;
  }

  function load(base) {
    return Promise.all([
      fetch(base + "dates.txt", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }),
      fetch(base + "lieux.txt", { cache: "no-cache" }).then(function (r) { return r.ok ? r.text() : ""; }).catch(function () { return ""; })
    ]).then(function (t) { return { list: parse(t[0]), places: parsePlaces(t[1]) }; });
  }

  /* Nombre de lieux différents où on a joué */
  function countPlaces(list, places) {
    var seen = {};
    played(list).forEach(function (e) { var p = places[placeKey(e.pl)]; if (p) seen[p.name] = 1; });
    return Object.keys(seen).length;
  }

  function countUp(el, to) {
    if (!el) return;
    if (reduce || !("IntersectionObserver" in window)) { el.textContent = to; return; }
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return; io.disconnect();
      var t0 = null;
      function step(ts) { if (!t0) t0 = ts; var k = Math.min(1, (ts - t0) / 1400), e = 1 - Math.pow(1 - k, 4);
        el.textContent = Math.round(to * e); if (k < 1) requestAnimationFrame(step); }
      requestAnimationFrame(step);
    }, { threshold: .5 });
    io.observe(el);
  }

  window.LSG = {
    today: today, MOIS: MOIS, reduce: reduce, esc: esc, typo: typo, parse: parse, parsePlaces: parsePlaces, placeKey: placeKey,
    isCancel: isCancel, cleanEv: cleanEv, lastDay: lastDay, isToday: isToday, days: days, shortDate: shortDate, bigDay: bigDay,
    month: month, longDate: longDate, upcoming: upcoming, played: played, nextHTML: nextHTML, load: load, countPlaces: countPlaces, countUp: countUp
  };
})();
