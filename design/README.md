# Design

## Références Figma (`figma/`)

Exports du cadre « iPhone 16 Plus - 178 » (430 × 932) placé dans « Mobile Design - 45 ». C'est la référence de l'accueil.

| Fichier | Contenu |
| --- | --- |
| `accueil.png` | L'écran, 438 × 940 : le contour de 4 px est compris, donc le point (0, 0) du cadre est à (4, 4) |
| `accueil.svg` | Toute la géométrie : positions, dégradés, flous, opacités. Même décalage de 4 px |
| `panneau-gris.svg`, `panneau-turquoise.svg` | Les deux panneaux de 390 × 154 |
| `barre-onglets.svg` | La barre de 390 × 78 |
| `courbe-trait.svg`, `courbe-remplissage.svg` | La courbe du panneau turquoise |
| `icones/` | Les icônes exportées, nommées par identifiant Figma |

Les photos ont été retirées des SVG (`IMAGE_RETIREE`) : ils se lisent, mais ne s'affichent pas en entier. Pour voir l'écran, prends le PNG.

Icônes : `2989-3581` maison, `2989-3275` maison pleine (onglet actif), `2989-3576` Tasks, `2989-3574` Ranks, `2989-3570` Profile, `2989-3504` recherche, `2989-3300` plus.

## Le style

- **Fond** `#080808`, contour du téléphone `#242424`.
- **Texte** `#F5F5F5`, secondaire `#999999`, étiquettes blanc à 38 %.
- **Hausse** `#82E877` (`#09985C` sur les panneaux turquoise), **courbes** `#E0F684`. Le rouge de la baisse, `#FF6B6B`, est un ajout du prototype.
- **Lueurs** : ellipses très floues (écart type 46 à 63 px) bleues `#3A7DBA`, `#69C8F0` et turquoise `#69F0D3`. Sous la carte, elles prennent les couleurs de la carte affichée.
- **Panneaux** : dégradé à 24 % (gris) ou 36 % (turquoise), flou d'arrière-plan de 72 px, rayon 24, contour blanc qui s'efface vers le bas.
- **Police** : SF Pro, et Inter Display pour les onglets. Hors appareils Apple, le prototype affiche Inter.

## Captures du prototype (`captures/`)

Un fichier par écran, au 3 décembre 2026. Données fictives.

`accueil`, `accueil-stats`, `accueil-composition`, `fiche`, `fiche-suite`, `collection`, `collection-sets`, `collection-dossiers`, `ajout`, `taches`, `classement`, `profil`.
