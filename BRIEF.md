# Brief créatif · LookSeeGo v2 « Rouge »

Version alternative du site de la fanfare de rue **LookSeeGo** (Valais, Suisse).
Le site actuel (v1, noir/jaune) reste prioritaire : https://biselxyorick.github.io/lookseego-festivals/site/
Code de la v1 (référence, lecture seule) : `/home/claude/lookseego-festivals/site/`
Ce dépôt (v2) : `/home/claude/website-lookseego-v2/` → publié sur https://biselxyorick.github.io/website-lookseego-v2/

## 1. L'idée en une phrase
**La forme de QoQa, la couleur de Stubete Gäng.** Un site fun, communautaire, qui tutoie, en rouge et blanc (clin d'œil suisse et valaisan), sans jaune.

## 2. Références (analysées le 11.12.2026)
- **QoQa.ch** → à reprendre : titres énormes (~80 px) dans une police ronde et joufflue, boutons « pilule » (rayon 48 px) avec contour noir, beaucoup de blanc, ton complice au tutoiement (« Ta surprise quotidienne »), énergie élevée. À NE PAS reprendre : la loutre, le rose, leur police propriétaire « Otter Type ».
- **Stubete Gäng** → à reprendre : rouge framboise profond (#CE1342) sur fond crème (#FAF7F2), texte quasi noir (#1D1D1B), titres à empattements carrés (Zilla Slab), boutons carrés. Usage créatif du rouge en grands aplats.

## 3. Design tokens (à utiliser tels quels)
```css
:root {
  --rouge: #D0103A;        /* rouge principal, nos propres valeurs (inspiré, pas copié) */
  --rouge-fonce: #9C0B2C;  /* survols, textes rouges sur crème si contraste insuffisant */
  --rouge-pale: #F8DCE2;   /* fonds de cartes, surlignages */
  --creme: #FAF6EE;        /* fond principal */
  --blanc: #FFFFFF;
  --noir: #1A1A18;         /* texte, contours */
  --gris: #5E5C57;         /* texte secondaire (vérifier contraste AA sur crème) */
  --rayon-pilule: 999px;
  --rayon-carte: 28px;
  --contour: 2px solid var(--noir);
  --ombre-sticker: 6px 6px 0 var(--noir);
}
```
**Interdit : le jaune (#FFCC00) de la v1.** Aucune trace.

## 4. Typographie (Google Fonts uniquement)
- **Titres : Montserrat** (700 / 800), la police du logo LookSeeGo (décision du groupe, 11.12.2026 : garder la ligne graphique). Ex-Fredoka abandonnée. Tailles : H1 clamp(3rem, 9vw, 6.5rem), H2 clamp(2rem, 5vw, 3.5rem). Interlignage serré (0.95–1.05).
- **Texte : Barlow** (400 / 500 / 700), 17–18 px, interligne 1.6.
- **Touches « tampon » facultatives : Zilla Slab italic 600** pour petits surtitres, dates, étiquettes (clin d'œil Stubete). Maximum 3 familles en tout.

## 5. Formes et motifs
- Boutons pilule, contour 2 px noir. Principal = fond rouge texte blanc ; secondaire = fond blanc texte noir. Survol : légère translation + ombre sticker.
- Cartes arrondies (28 px), contour noir, ombre décalée noire « sticker ».
- Autocollants légèrement penchés (−4° à +4°) pour les chiffres, badges, la prochaine date.
- Grands aplats rouges en pleine largeur, compositions coupées en deux blanc | rouge (comme les deux moitiés d'un drapeau), étoiles ★ blanches dispersées sur le rouge comme motif.
- **Interdit (loi suisse sur la protection des armoiries) : croix suisse, armoiries officielles, drapeau valaisan reproduit tel quel (disposition des 13 étoiles).** On s'inspire, on ne reproduit pas.
- Le logo LookSeeGo (`assets/logo.svg`, symbole `#logo`, `fill: currentColor`) peut être blanc sur rouge ou noir sur crème.
- Mouvement : discret (pas de pastille qui tourne, pas de bandeau défilant en plus du strict nécessaire). Respecter `prefers-reduced-motion`.

## 6. Ton et textes
- **Tutoiement partout** (décision du groupe : ça rapproche du public). Ton amical, complice, drôle, jamais forcé.
- Fil rouge communautaire : **la LookSeeTeam** (le groupe + son public). « Toi aussi tu fais partie de la LookSeeTeam. »
- Humour maison à garder ou s'en inspirer : « Des beaux, des moins beaux, des jeunes, des moins jeunes, mais que des forts. » · « Un grain de sable au milieu du désert. Un cervelas dans une halle des fêtes. » · la myrtille (« Fig. 1 : Une myrtille »). Typographie française : espace insécable avant ; : ! ? et dans les guillemets « ».
- **Faits (ne rien inventer au-delà) :** street band / fanfare de rue basée en Valais (concerts surtout en Valais et Vaud) · 10 musiciennes et musiciens (sax, trompettes, trombones, sousaphone, batterie/percussions) · plus de 10 ans de feel-good music · 172 concerts depuis 2016 (calculé automatiquement depuis `data/dates.txt`) · compos maison (EP « Street » 2025 : Africa, Guacamole, Skarona) + reprises · teaser YouTube 2024 `WP6VZhGppPw` · interview Radio Chablais « Attends j't'explique » (23.10.2025, 2 parties) · e-mail général **info@lookseego.com** · e-mail festivals/pro **production@lookseego.com** · tél. +41 79 788 64 33 et +41 79 450 04 49 · Instagram https://www.instagram.com/lookseego/ · Facebook https://www.facebook.com/LookSeeGoo · prochaine date : 01.01.2027, Festival « Musique et Neige », Les Diablerets/VD, 18h15, Salle des Congrès Claude Nicollier.

## 7. Périmètre du tour 1 (prototype)
Seulement **2 pages** : `index.html` (accueil) et `agenda/index.html`.
Menu complet quand même (ordre) : Accueil · LookSeeQuoi? · Les Sons · Les Zikos · L'agenda · En images · Contact · **Espace pro** (mis à part, style différent). Les pages non encore faites pointent vers la v1 (`https://biselxyorick.github.io/lookseego-festivals/site/<page>/`, avec `festivals/` pour Espace pro).

**Accueil — contenu attendu :** hero avec la photo `assets/img/shooting/groupe-hangar.jpg` (ou une composition rouge/blanc forte), prochaine date (lue dans `data/dates.txt`, compte à rebours « J-23 », « Aujourd'hui » le jour même), chiffres (concerts et lieux calculés + « 10 musiciennes et musiciens » + « 10 ans de feel-good music »), lecteur audio des 3 compos, teaser (chargé seulement au clic, youtube-nocookie), bloc LookSeeTeam / communauté (photos live `assets/img/galerie/live-*.jpg`), tuiles vers les pages, appel au booking.
**Agenda — contenu attendu :** prochaine date + liste à venir, compteur de concerts (façon compteur à rouleaux comme la v1, ou réinterprété), carte des concerts (Leaflet 1.9.4 cdnjs + fond CARTO Voyager avec la clé déjà utilisée en v1, points selon le nombre de concerts), archives par année repliables, annulations marquées.
Réutiliser la logique éprouvée de la v1 : `site/index.html` (prochaine date, chiffres, sismographe) et `site/agenda/index.html` (parsing, carte, compteur). Format de `data/dates.txt` décrit en tête du fichier (colonne 6 « infos » facultative).

## 8. Ressources déjà dans ce dépôt
- `assets/logo.svg` · `assets/img/{galerie,shooting,groupe,zikos}/` (versions `-petit` pour les vignettes) · `assets/img/myrtille.png`
- `assets/sons/*.mp3` + `assets/sons/sons.js` (liste) + `assets/player.js` (lecteur : remplit `<div data-sons="compos" data-base="assets/sons/">`, classes `.track .play .tt .wave .time`, à styler dans le CSS v2 ; voir `site/assets/player.css` de la v1 pour la structure)
- `data/dates.txt` · `data/lieux.txt`

## 9. Règles d'équipe
- **Développeur Frontend** : seul à écrire le code (HTML/CSS/JS, `assets/css/`, `assets/js/`, pages). Intègre les textes du rédacteur dès qu'ils sont dans `content/`.
- **Rédacteur SEO** : écrit uniquement dans `content/` (`content/accueil.md`, `content/agenda.md`, `content/seo.json`). Ne touche pas au code.
- **Testeur QA** : écrit uniquement `qa/rapport.md`. Ne corrige rien lui-même.
- Personne ne fait de `git commit` / `push` : le responsable comm' s'en charge.
- Technique : site statique sans build, chemins relatifs, GitHub Pages. Le shell du bac à sable bloque cdnjs, cartocdn, Google Fonts et github.io : tester en local avec `python3 -m http.server` + Playwright, Leaflet local dans `/tmp/lf/node_modules/leaflet/dist/` (router les requêtes cdnjs dessus). Accessibilité : contraste AA, focus visible, textes alternatifs, `lang="fr-CH"`.
