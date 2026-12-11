# Accueil · textes v2 « Rouge »

> **Pour le développeur**
> - Ordre des sections = ordre du brief. Pour chaque bloc : **Principal** (à intégrer par défaut) et **Variante courte** (mobile, manque de place ou A/B).
> - Typo : les espaces avant `;` `:` `!` `?` et à l'intérieur des « » sont écrites comme des espaces normales : à convertir en espaces insécables (`&nbsp;` ou ` `, idéalement fine insécable ` ` avant `;` `!` `?`).
> - `{n}`, `{date}`, etc. = valeurs calculées en JS depuis `data/dates.txt`.
> - `[À COMPLÉTER : …]` = info manquante, ne pas publier tel quel.
> - Tutoiement partout, y compris pour les organisateurs.

---

## 1. Hero

Image de fond : `assets/img/shooting/groupe-hangar.jpg` (ou composition rouge | blanc).

| Élément | Principal | Variante courte |
|---|---|---|
| Surtitre (Zilla Slab italic) | Street band · Valais | Fanfare de rue |
| Titre H1 (visuel) | LookSeeGo | LookSeeGo |
| Sous-titre (dans le H1, plus petit) | La fanfare de rue qui fait danser le Valais | Ça souffle, ça danse |
| Accroche | 10 musiciennes et musiciens, des cuivres, des saxos, des tambours et zéro envie de rester assis. Ça fait plus de 10 ans qu'on transforme les rues en piste de danse. Et toi, tu viens avec nous ? | 10 zikos, plus de 10 ans de groove. Toi, tu danses. |
| Bouton principal (rouge) → `#sons` | Monte le son | Écouter |
| Bouton secondaire (blanc) → `#booking` | Booke la LookSeeTeam | Nous booker |

> Le H1 complet lu par Google et les lecteurs d'écran : « LookSeeGo, la fanfare de rue qui fait danser le Valais » (voir `seo.json`).

**Alt de l'image hero (`groupe-hangar.jpg`)**
> Les dix musiciennes et musiciens de LookSeeGo posent avec leurs instruments (trompettes, saxophones, trombone, sousaphone, batterie) dans un grand hangar lumineux.

Si l'image est purement décorative derrière un titre qui dit déjà tout : `alt=""` est acceptable, mais on recommande l'alt ci-dessus (bonus SEO image).

---

## 2. Prochaine date (sticker penché)

| Élément | Principal | Variante courte |
|---|---|---|
| Étiquette | Prochain rendez-vous | Next stop |
| Compte à rebours | J-{n} | J-{n} |
| Le jour même | Aujourd'hui ! | Ce soir ! *(si l'heure dans « infos » est après 17h)* |
| La veille (facultatif) | Demain ! | J-1 |
| Lien | Tout l'agenda → | Agenda → |
| Pendant le chargement | On cherche notre prochaine date… | Chargement… |
| Aucune date prévue | Pas encore de date annoncée. Et si la prochaine, c'était chez toi ? **Écris-nous** (→ `contact`) | Rien de prévu… pour l'instant. **Booke-nous** |
| Si `noscript` | Toutes nos dates sont sur la page **L'agenda**. | Voir l'agenda |

- Lecteur d'écran pour « J-{n} » : `aria-label="Dans {n} jours"` (et « dans 1 jour » au singulier).
- La ligne « infos » (colonne 6 de `dates.txt`, ex. « Vendredi 18h15 · Salle des Congrès Claude Nicollier ») s'affiche telle quelle sous le lieu.
- Le titre de l'événement est cliquable s'il a un lien (ouvre le site de l'événement).

---

## 3. Chiffres (4 stickers)

| # | Chiffre | Libellé principal | Variante courte |
|---|---|---|---|
| 1 | {n} *(calculé, 172 au 11.12.2026)* | concerts depuis 2016 | concerts |
| 2 | {n} *(calculé)* | lieux secoués, du Léman au Tessin | lieux secoués |
| 3 | 10 | musiciennes et musiciens | zikos |
| 4 | 10+ | ans de feel-good music | ans de groove |

**Petite phrase sous le sticker 3 (facultative, humour maison)**
> Des beaux, des moins beaux, des jeunes, des moins jeunes, mais que des forts.

**Petite phrase sous le sticker 1 (facultative)**
> Et le compteur tourne encore.

- `aria-label` conseillé : « 172 concerts joués depuis 2016 » (valeur réelle injectée).
- Les annulations ne sont pas comptées (logique v1).

---

## 4. Sons (lecteur des 3 compos)

| Élément | Principal | Variante courte |
|---|---|---|
| Titre H2 | Monte le son | À écouter fort |
| Accroche | Trois compos maison, tout droit sorties de notre EP « Street » (2025) : Africa, Guacamole et Skarona. Volume conseillé : celui qui fait toquer les voisins au plafond. | Nos compos de l'EP « Street » (2025). Fort, c'est mieux. |
| Lien vers Les Sons | Envie de nous entendre parler (oui, ça arrive) ? Notre interview « Attends j't'explique » sur Radio Chablais t'attend sur la page **Les Sons**. | Et l'interview radio, c'est par **ici**. |

**Option myrtille (si place à côté du lecteur)**
- Image : `assets/img/myrtille.png`
- Légende : Fig. 1 : Une myrtille
- Texte : Ces trois morceaux, c'est une myrtille. Le buffet entier, c'est en live.
- **Alt** : « Une myrtille, toute seule. »

---

## 5. Teaser vidéo (chargé au clic, youtube-nocookie `WP6VZhGppPw`)

| Élément | Principal | Variante courte |
|---|---|---|
| Titre H2 | Un aperçu, rien qu'un aperçu | Le teaser |
| Texte | Notre teaser 2024, c'est un grain de sable au milieu du désert. Un cervelas dans une halle des fêtes. Bref, un tout petit bout de ce qui t'attend en vrai. | Un cervelas dans une halle des fêtes : le reste, c'est en live. |
| Bouton lecture | Lancer le teaser | Play |
| Mention vie privée (sous la vignette) | La vidéo se charge depuis YouTube (mode sans cookies) seulement quand tu cliques. | Chargée au clic, sans cookies. |

- `title` de l'iframe : « Teaser LookSeeGo 2024 (vidéo YouTube) »
- `aria-label` du bouton : « Lire le teaser 2024 de LookSeeGo »
- **Alt de la vignette** (si image locale, ex. `groupe-arches.jpg`) : « LookSeeGo en ligne avec ses instruments sous de grandes fenêtres en arc. Clique pour lancer le teaser. »

---

## 6. Bloc LookSeeTeam / communauté (photos `assets/img/galerie/live-*.jpg`)

| Élément | Principal | Variante courte |
|---|---|---|
| Surtitre | Toi aussi | La LookSeeTeam |
| Titre H2 | Bienvenue dans la LookSeeTeam | Toi aussi, tu en fais partie |
| Texte | La LookSeeTeam, c'est nous dix… et toi. Celles et ceux qui dansent au premier rang, qui chantent faux mais fort, qui nous suivent d'une fête de village à un festival. Sans toi, on serait juste dix personnes avec des instruments au milieu de la rue. Un peu bizarre, avoue. | Nous dix + toi = la LookSeeTeam. Sans toi, on joue pour les pigeons. |
| Appel Instagram (bouton rouge) | Suis-nous sur Instagram | @lookseego |
| Phrase sous le bouton | Coulisses, vidéos de concerts et prochaines dates : tout passe par @lookseego. Tu nous as filmés ? Tague-nous, on adore se revoir. | Tague @lookseego, on partage. |
| Lien secondaire | Et on est aussi sur Facebook → | Facebook → |

**Alts des photos live**

| Fichier | Alt |
|---|---|
| `live-bar.jpg` | Devant un chalet-bar, le public lève les bras pendant qu'un trombone de LookSeeGo joue au milieu de la foule. |
| `live-danse-arbres.jpg` | Sous les arbres, une foule danse en cercle autour des musiciens de LookSeeGo. |
| `live-face-public.jpg` | Vu de dos, un tromboniste de LookSeeGo joue face à une foule massée sous les arbres d'une fête en plein air. |
| `live-quai.jpg` | Sur un quai au bord du lac, le public attablé et debout écoute LookSeeGo, montagnes en arrière-plan. |
| `live-rue-sousaphone.jpg` | LookSeeGo joue dans une rue de village, le sousaphone siglé du logo au centre, devant les stands d'un marché. |
| `live-saxophones.jpg` | Deux saxophonistes de LookSeeGo jouent en dansant au premier plan, le reste de la fanfare derrière eux. |
| `live-trombone.jpg` | En gros plan, un tromboniste de LookSeeGo joue au milieu du public. |

---

## 7. Tuiles vers les pages

| Page (lien) | Titre principal | Sous-titre principal | Variante courte (sous-titre) | Image suggérée · alt |
|---|---|---|---|---|
| LookSeeQuoi? (v1 `lookseequoi/`) | LookSeeQuoi? | Un street band, c'est quoi au juste ? | C'est quoi, ce truc ? | `groupe-hangar-2.jpg` · « Les musiciens de LookSeeGo debout en ligne dans un hangar, instruments en main. » |
| Les Sons (v1 `les-sons/`) | Les Sons | Nos compos, notre interview radio, une myrtille | Ce qu'on joue | `saxophonistes.jpg` · « Les deux saxophonistes de LookSeeGo, côte à côte, en noir et en jean. » |
| Les Zikos (v1 `les-zikos/`) | Les Zikos | Qui souffle dans quoi | Qui on est | `vue-du-dessus-hd.jpg` · « LookSeeGo photographié d'en haut : les musiciens lèvent les yeux et leurs instruments vers l'objectif. » |
| L'agenda (`agenda/`) | L'agenda | Où et quand la prochaine secousse | Où on joue | `tessin-cortege.jpg` · « LookSeeGo en cortège dans une ruelle du Tessin, entouré par le public. » |
| En images (v1 `en-images/`) | En images | Nos plus belles secousses | Les photos | `chaussettes.jpg` · « Les pieds de toute la fanfare alignés : baskets blanches et chaussettes de toutes les couleurs. » |
| Contact (v1 `contact/`) | Contact | Un mot, une question, un câlin ? Écris-nous | Écris-nous | — |
| Espace pro (v1 `festivals/`, style à part) | Espace pro | Tu organises ? Formules, tarifs et fiche technique | Pour les organisateurs | — |

> En v1, la tuile « En images » avait pour sous-titre « #LookSeePorn » : à garder seulement si le groupe y tient (risque de filtrage SEO / SafeSearch, on le déconseille sur l'accueil).

---

## 8. Bandeau booking (grand aplat rouge, étoiles ★ blanches)

| Élément | Principal | Variante courte |
|---|---|---|
| Titre H2 | Ta fête mérite une fanfare | Une rue à secouer ? |
| Texte | Festival, fête de village, marché, mariage ou événement privé : dans la rue ou sur scène, on amène le groove, tu amènes le public. Pour le reste, on s'arrange. | Rue ou scène : on amène le groove, tu amènes le public. |
| Bouton principal (blanc sur rouge) → `mailto:production@lookseego.com` ou page Contact | Booke la LookSeeTeam | Nous booker |
| Bouton secondaire → Espace pro (v1 `festivals/`) | Tu es un festival ? Espace pro | Espace pro |
| Ligne contact (petite) | production@lookseego.com · +41 79 788 64 33 · +41 79 450 04 49 | production@lookseego.com |

> « marché » et « mariage » sont attestés dans `data/dates.txt` (marchés de Noël, marchés artisanaux, « Mariage · Duillier/VD » en 2022).

---

## 9. Pied de page

| Élément | Principal | Variante courte |
|---|---|---|
| Petite phrase | LookSeeGo, fanfare de rue du Valais. Ici, personne ne reste assis. | LookSeeGo · street band du Valais |
| Contact | info@lookseego.com | info@lookseego.com |
| Réseaux | Instagram · Facebook | Instagram · Facebook |
| Lien vers la v1 (si souhaité) | Tu préfères la version noire ? Par ici → | Version classique → |

---

## 10. Microtextes communs (menu, accessibilité)

- Lien d'évitement : Aller au contenu
- Bouton menu mobile : Menu / Fermer le menu
- Menu (ordre) : Accueil · LookSeeQuoi? · Les Sons · Les Zikos · L'agenda · En images · Contact · **Espace pro**
- Logo (lien accueil) : `aria-label="LookSeeGo, retour à l'accueil"`
- Remonter : Remonter en haut ↑
- Lecteur audio : bouton « Lire Africa » / « Mettre Africa en pause » (idem Guacamole, Skarona)
