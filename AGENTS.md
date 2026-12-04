# Reprendre ce projet

Ce fichier donne à une IA (ou à un développeur) de quoi comprendre le projet et avancer sans l'historique des conversations.

## Le projet en bref

Une app de collection de cartes Pokémon, en français d'abord, pour des collectionneurs européens. Le pari : la vendre comme une app bancaire. L'accueil montre ce que vaut la collection et comment ça bouge, pas une liste de cartes. Deux features doivent la distinguer : le **Grade Lab** (faut-il faire grader cette carte, en euros ?) et le **Score de potentiel**. Le modèle : un seul abonnement, hard paywall après un long onboarding, premier scan offert avant.

Les références d'ambiance sont l'app Opal (sombre, soignée, un seul chiffre fort par écran), Duolingo (widget, onboarding) et Pokémon TCG Pocket (révélation des cartes).

## Les sources, et laquelle croire

| Question | Source |
| --- | --- |
| Pourquoi on fait ça, pour qui, à quel prix, dans quel ordre | [docs/strategie-produit.md](docs/strategie-produit.md) |
| Quels écrans, quel contenu, quel parcours | [docs/ux.md](docs/ux.md), et [docs/wireframe-ux.html](docs/wireframe-ux.html) pour le détail exact |
| À quoi ça ressemble | [design/](design/README.md) : l'export Figma de l'accueil fait foi |
| Ce qui existe vraiment aujourd'hui | [docs/etat-du-prototype.md](docs/etat-du-prototype.md) |

Le wireframe est **volontairement sans style** : il donne la structure, jamais le look. Figma ne couvre que l'accueil ; les autres écrans du prototype prolongent son style.

Les sources se contredisent sur quelques points, notamment les onglets. Ils sont listés dans « Décisions à prendre » de l'état du prototype. Demande à Louis avant de trancher.

Les originaux (le doc et le wireframe sur claude.ai, le fichier Figma) sont privés. Les copies de ce dépôt suffisent pour travailler.

## Ce que Louis attend

- **Fidélité à Figma, au pixel.** Pour un écran maquetté, prends les valeurs exactes (positions, dégradés, flous, opacités) dans l'export SVG, pas à l'œil sur une image.
- **Du fonctionnel, pas du décor.** Un bouton visible fait quelque chose.
- **Un tap sur une carte ouvre sa fiche**, par-dessus l'écran en cours. À la fermeture, on retrouve l'écran et la position d'avant.
- **La valeur totale mène à la collection**, pas à une carte.
- **Des lueurs discrètes** sur la fiche carte : trop fortes, elles ont déjà été refusées.
- **L'effet holo de ribi-holo** quand une carte s'incline ou tourne.
- **Français** dans l'interface, tutoiement, phrases courtes.

## Règles produit à ne pas casser

- Le score de potentiel et le Grade Lab sont des **estimations**. Garde la mention « pas un conseil d'investissement », affiche une fourchette et un niveau de confiance, ne promets jamais une hausse.
- N'invente pas de statistique présentée comme vraie (onboarding, paywall, marché).
- Une partie du public est mineure : prix affichés clairement, pas de pression.
- Pas de « Poké » dans le nom ni dans l'icône.

## Le code du prototype

HTML, CSS et JavaScript sans framework ni étape de build. Lancement : `python -m http.server 8431 -d prototype`.

| Fichier | Rôle |
| --- | --- |
| `prototype/index.html` | La structure fixe : barre d'état, en-tête, onglets, calques (fiche, collection, scan, feuille du bas), filtres et dégradés SVG partagés |
| `prototype/app.js` | Données, état, rendu, événements |
| `prototype/styles.css` | Tout le style ; l'accueil est placé aux coordonnées du cadre Figma (430 × 932) |
| `prototype/holo.css` | Le raccord entre l'app et le moteur holo |
| `prototype/vendor/holo/` | Le moteur holo, non modifié (GPL-3.0). Ses CSS cherchent les textures dans `prototype/img/foils` : garde ces chemins |

Dans `app.js` :

- `CATALOG` : les cartes. Pour en ajouter une : image, prix de départ, trois couleurs de lueur (`glow`), une graine (`seed`, qui fabrique l'historique de prix) et `holo` (la rareté, qui choisit le reflet). `cutout` et `aspect` servent aux images détourées, comme Aurore. Un nouveau set s'ajoute aussi dans `SETS`.
- `HIST` : 366 prix par carte, générés. C'est l'endroit à remplacer par de vrais prix.
- `S` : ce qui est sauvegardé dans le navigateur (`localStorage`, clé `opal-proto-v2`). `ui` : l'état de l'écran, non sauvegardé.
- `V.home`, `V.search`, `V.market`, `V.profile` : le HTML de chaque écran (le profil n'a pas d'onglet : il s'ouvre par le cercle du haut ; la collection est un calque, `openColl()`). `renderTab()` redessine l'onglet en entier.
- `homeMore()` : les stats sous les panneaux de l'accueil.
- `openScan()`, `shoot()`, `labShoot()` et `gradeCalc()` : le scan et le Grade Lab.
- `openDetail()` et `detailHTML()` : la fiche carte. `openColl()` et `collHTML()` : l'écran Collection.
- `mountCarousel()`, `layoutCarousel()` : le carrousel en boucle (la liste est répétée, chaque carte se place à l'écart le plus court du centre). `scrollFx()` : l'effacement au défilement. Les lueurs lisent `--g0`, `--g1`, `--g2`, mises à jour avec la carte du centre.
- Les tailles de texte passent par les tokens `--t-*` (échelle iOS) en haut de `styles.css`.
- `holo()` crée une carte animée, `spin()` la fait tourner, `gcHolos()` libère celles qui ont quitté la page.
- Un seul écouteur de clic lit `data-act` : pour un nouveau bouton, ajoute un `case`.

Pièges déjà rencontrés :

- Un `filter` CSS sur un parent aplatit la 3D : le dos de la carte apparaît alors derrière une image détourée. Voir la fin de `styles.css`.
- L'URL d'un masque passée dans une variable CSS se résout depuis le fichier CSS qui l'utilise : donne une URL absolue.
- `.card` est réservé au moteur holo. Les blocs de l'app s'appellent `.box`.
- `.home` a besoin de `display: flow-root`, sinon la marge de `.more` décale tous les calques.

## Vérifier

- `python outils/comparer_figma.py` compare l'accueil à Figma. Les fonds et les lueurs doivent rester très proches ; les cartes de côté et les textes diffèrent normalement.
- Regarde aussi en largeur mobile (375 px) : la mise en page y est différente.
- Après un changement de fonctionnalité, mets à jour [docs/etat-du-prototype.md](docs/etat-du-prototype.md).
