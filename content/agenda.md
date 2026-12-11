# L'agenda · textes v2 « Rouge »

> **Pour le développeur**
> - Pour chaque bloc : **Principal** (par défaut) et **Variante courte**.
> - Espaces avant `;` `:` `!` `?` et dans les « » à convertir en insécables.
> - `{n}`, `{jour}`, `{mois}`, `{lieu}`… = valeurs calculées depuis `data/dates.txt` / `data/lieux.txt`.
> - Une date est « annulée » si le nom de l'événement contient « Annulé » (logique v1).

---

## 1. Hero

| Élément | Principal | Variante courte |
|---|---|---|
| Surtitre (Zilla Slab italic) | Agenda · concerts | L'agenda |
| Titre H1 (visuel) | L'agenda | L'agenda |
| Sous-titre (dans le H1, plus petit) | Où la LookSeeTeam va frapper | Où on joue |
| Accroche | Toutes nos prochaines dates, pour que tu ne rates aucune secousse. Une fois passés, les concerts filent tout seuls aux archives, plus bas. Avec un petit pincement au cœur. | Nos prochaines dates. Et toutes les autres, plus bas. |

> H1 complet pour Google et lecteurs d'écran : « L'agenda des concerts de LookSeeGo » (voir `seo.json`).

**Image hero suggérée** : `assets/img/galerie/tessin-bellinzona.jpg`
**Alt** : « La fanfare LookSeeGo pose en riant avec ses instruments sur une place pavée au Tessin, au pied d'un rocher. »

---

## 2. Prochaine date + liste à venir

| Élément | Principal | Variante courte |
|---|---|---|
| Étiquette (sticker) | Prochaine secousse | Next stop |
| Le jour même | C'est aujourd'hui ! | Aujourd'hui ! |
| Compte à rebours | J-{n} | J-{n} |
| Lien vers le site de l'événement | Infos sur l'événement ↗ | Infos ↗ |
| Titre de la liste suivante | Et après ? | Ensuite |
| Badge dans la liste | Aujourd'hui | Auj. |
| Date sur plusieurs jours | du {jour1} au {jour2} {mois} | {jour1}–{jour2} {mois} |
| Chargement | On déroule le calendrier… | Chargement… |
| `noscript` | Pour voir l'agenda, active JavaScript ou consulte la **liste brute des dates** (→ `data/dates.txt`). | **Liste des dates** |

- Lecteur d'écran pour « J-{n} » : `aria-label="Dans {n} jours"`.
- La ligne « infos » de `dates.txt` (ex. « Vendredi 18h15 · Salle des Congrès Claude Nicollier ») s'affiche sous le lieu.
- Une date à venir annulée reste visible, barrée, avec le badge **Annulé** (voir § 5).

### Aucune date prévue

| Principal | Variante courte |
|---|---|
| Pas de nouvelle date annoncée pour l'instant. Le calme avant la secousse ? Si tu veux qu'on vienne chez toi, écris-nous : **production@lookseego.com** | Rien de prévu… pour l'instant. **Booke-nous !** |

Autre version (plus joueuse) : « Calendrier vide. Les instruments s'ennuient. Fais-leur plaisir : **production@lookseego.com** »

---

## 3. Compteur de concerts (rouleaux)

| Élément | Principal | Variante courte |
|---|---|---|
| Chiffre | {n} *(calculé, 172 au 11.12.2026)* | {n} |
| Libellé | concerts depuis 2016 | concerts |
| Petite phrase sous le compteur | Et les rouleaux ne sont pas près de s'arrêter. | Ça tourne encore. |

- `aria-label` du compteur : « {n} concerts joués depuis 2016 » (l'animation est décorative : `aria-hidden="true"` sur les rouleaux).
- Note discrète facultative : « Les concerts annulés ne sont pas comptés. Même si on était prêts. »

---

## 4. Carte des concerts (Leaflet)

| Élément | Principal | Variante courte |
|---|---|---|
| Titre H2 | La carte des secousses | La carte |
| Sous-titre | Tous les lieux où la LookSeeTeam a déjà fait du bruit | Tous nos lieux |
| Aide d'utilisation (desktop) | Clique sur un point pour voir ce qu'on y a joué. Pour zoomer, clique d'abord sur la carte, puis utilise la molette. | Clique sur un point. Molette pour zoomer. |
| Aide d'utilisation (mobile) | Touche un point pour les détails. Zoome avec deux doigts. | Deux doigts pour zoomer. |
| Légende · point rouge | Déjà secoué (plus le point est gros, plus on y est passé souvent) | Déjà secoué |
| Légende · point blanc cerclé | Bientôt secoué | Bientôt |
| `aria-label` de la carte | Carte des lieux de concerts de LookSeeGo en Suisse | Carte des concerts |

**Bulles (popups)**
- Lieu passé : **{lieu}** · {n} concert / {n} concerts
- Lieu à venir : **{lieu}** · Prochainement : {événement}, le {date}
- Lieu passé + à venir : **{lieu}** · {n} concerts, et on revient le {date} !

**Alternative accessible sous la carte (lien)** : « Tu préfères une liste ? Toutes les dates sont juste en dessous. »

---

## 5. Archives (par année, repliables)

| Élément | Principal | Variante courte |
|---|---|---|
| Titre H2 | À jamais dans nos cœurs… | Les archives |
| Sous-titre | Toutes nos secousses depuis 2016, rangées par année. Clique sur une année pour la déplier. | Clique sur une année. |
| Compteur par année | {n} dates / 1 date | {n} |
| Badge annulation | Annulé | ✕ Annulé |
| Bouton tout déplier / replier (facultatif) | Tout déplier / Tout replier | Tout voir |

> Les dates annulées restent visibles, barrées, avec le badge **Annulé**. Leur nom dans `dates.txt` contient déjà « (Annulé - Covid'19 World Tour) » pour 2020-2021 : pas besoin d'ajouter de texte.

**Sous-titres d'années (facultatifs, affichés à côté de l'année)**

| Année | Sous-titre | Justification |
|---|---|---|
| 2026 | L'année des 10 ans (et du Look See Tour) | « Look See Tour - 10 ans », Tessin, juillet 2026 dans `dates.txt` |
| 2025 | L'année de l'EP « Street » | EP « Street » 2025 (faits du brief) |
| 2024 | L'année du teaser | Teaser YouTube 2024 (faits du brief) |
| 2023 | Toujours debout | humour, aucun fait |
| 2022 | Record de dates, record de sueur | 2022 = l'année la plus remplie du fichier (25 lignes). À vérifier si le fichier change |
| 2021 | On ressort les cuivres | humour, aucun fait |
| 2020 | Une belle année de m… | repris de la v1 (13 annulations « Covid'19 World Tour ») |
| 2019 | Two thousand nineteen | repris de la v1 |
| 2018 | Deux mille dix-huit | repris de la v1 |
| 2017 | Zweitusigsiebetza | repris de la v1 |
| 2016 | Après J.-C. | repris de la v1 |

---

## 6. Appel au booking (bas de page, aplat rouge)

| Élément | Principal | Variante courte |
|---|---|---|
| Titre H2 | Ta date dans cet agenda ? | Et chez toi ? |
| Texte | Festival, fête de village, marché, mariage ou événement privé : écris-nous, on sort le calendrier et on trouve une date ensemble. Formules, tarifs et fiche technique t'attendent dans l'Espace pro. | Écris-nous, on trouve une date ensemble. |
| Bouton principal → `mailto:production@lookseego.com` | Booke la LookSeeTeam | Nous booker |
| Bouton secondaire → Espace pro (v1 `festivals/`) | Voir l'Espace pro | Espace pro |
| Ligne contact | production@lookseego.com · +41 79 788 64 33 · +41 79 450 04 49 | production@lookseego.com |

---

## 7. Divers

- Remonter : Remonter en haut ↑
- Pied de page : identique à l'accueil (« LookSeeGo, fanfare de rue du Valais. Ici, personne ne reste assis. »)
- Instagram (encart facultatif à côté de la prochaine date) : « Les nouvelles dates et les coulisses passent aussi par Instagram. **Suis @lookseego** »
