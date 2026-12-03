# État du prototype

État au 3 décembre 2026. À tenir à jour à chaque changement de fonctionnalité.

## Ce qui marche

- **Accueil** fidèle à Figma : carrousel (glisser, trackpad, tap sur une carte de côté), ligne de prix, panneaux qui défilent. En dessous, les stats du wireframe : valeur et courbe, idées à essayer, mouvements, sets, composition, semaine.
- **Fiche carte** par-dessus l'écran : effet holo, tour sur elle-même au tap, prix selon l'état, courbe à survoler, score, annonces, ventes, quantité, plus-value, retrait.
- **Collection** : Cartes, Collections, Dossiers, Boosters.
- **Ajout** d'une carte par recherche dans le catalogue ou par scan simulé.
- **Tri** (cercle de l'en-tête) et **recherche** dans ses cartes.
- **Tasks**, **Ranks**, **Profile**.
- Euro ou dollar, sauvegarde dans le navigateur, remise à zéro.

## Ce qui est simulé

| Élément | Réalité |
| --- | --- |
| Prix et courbes | Générés par une formule, dans `HIST` |
| Catalogue | 3 cartes seulement : Noctali ex, Aurore, Florizarre VMAX |
| Reconnaissance | Aucune. La caméra s'ouvre, puis le scan tire une carte au hasard, en priorité une carte non possédée |
| Prix par état | Multiplicateurs fixes, dans `CONDS` |
| Score de potentiel | Formule de démonstration : tendance sur 90 jours et rareté |
| Annonces et ventes récentes | Fabriquées à partir du prix |
| Classement | Joueurs inventés |
| Taille des sets, coût pour les finir | Estimations à vérifier, coût moyen fixe par carte |
| Boosters | Valeurs moyennes inventées |
| Taux euro/dollar | Fixe, 1,08 |
| Alertes de prix, notifications | Le bouton change d'état, rien n'est envoyé |

## Défauts connus

- La wishlist s'enregistre, mais aucun écran ne l'affiche.
- La grille d'un set ne montre que les cartes du catalogue, pas le set complet.
- Sur la fiche d'Aurore (image détourée), l'ombre forme un rectangle visible autour de la carte.
- La fiche se ferme avec le bouton, pas encore en la glissant vers le bas.
- L'animation de scan se fait sur place : la carte ne s'envole pas vers le profil.
- Reste de code inutilisé dans `app.js` : `showZoomInfo`, `closeZoom` et le voile de zoom, remplacés par la fiche.
- La caméra n'a pas été testée sur un vrai téléphone.
- Les images des cartes pèsent 600 à 700 Ko chacune.

## Ce qui manque par rapport à l'UX

Onboarding et paywall, Grade Lab, Marché et calculateur d'échange, recherche dans tout le catalogue, mode pile, éditeur de règles des dossiers, wishlist, carte des scans, badges, récap mensuel, widgets, réglages complets, export CSV. Le tableau complet est dans [ux.md](ux.md#vue-densemble).

## Décisions à prendre

À trancher par Louis : les sources ne disent pas la même chose, ou ne disent rien.

1. **Les onglets.** Figma : Home, Tasks, +, Ranks, Profile. Wireframe : Accueil, Recherche, Scan, Collection, Marché, avec le profil dans l'avatar. Stratégie : Accueil, Collection, Scan, Marché, Profil. Le prototype suit Figma, et la collection s'ouvre depuis l'accueil.
2. **Tasks et Ranks.** Figma n'en donne que le nom ; leur contenu (quêtes, XP, classement par valeur) a été imaginé pour le prototype. La stratégie écarte le social au lancement, et un classement par valeur en est proche.
3. **Le cercle en haut à droite.** Figma y met le logo Pokémon dans un anneau. Le prototype en fait le choix du jeu, et l'anneau suit les tâches finies. L'idée notée dans la stratégie est différente : l'anneau entoure le **profil** et se remplit avec les badges quand une carte scannée y arrive.
4. **Pokémon seul ou plusieurs jeux.** La stratégie dit Pokémon uniquement. Le sélecteur du prototype affiche One Piece et Lorcana en « Bientôt ».
5. **Le nom.** « Opal » est provisoire.
6. **La devise.** La maquette affiche des dollars, la stratégie vise l'Europe. Le prototype est en euros par défaut.
7. **La technologie de l'app.** Rien n'est choisi pour l'iOS (natif ou autre), le serveur ou les paiements.
8. **L'effet holo.** Il est sous GPL-3.0 : le réécrire, obtenir un accord, ou accepter ses conditions.

## La suite

La stratégie demande de lever deux risques **avant** de coder l'app : une source de prix autorisée et fiable (Cardmarket ou autre), et un scan qui distingue les variantes (reverse, holo). Sans ça, l'app n'a pas de valeur.

La V1 prévue : scan FR et EN, prix Cardmarket, albums par set, accueil patrimoine, widget Patrimoine, onboarding complet, paywall piloté à distance. Les versions suivantes sont dans [la roadmap](strategie-produit.md#roadmap-mvp-et-risques).
