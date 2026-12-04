# État du prototype

État au 3 décembre 2026. À tenir à jour à chaque changement de fonctionnalité.

## Ce qui marche

- **Accueil** fidèle à Figma : carrousel en boucle infinie (glisser, trackpad, tap sur une carte de côté), ligne de prix, panneaux qui défilent. Toutes les lueurs prennent les couleurs de la carte au centre. Au défilement, le carrousel remonte moins vite que la page et s'efface, comme la scène d'Opal.
- **En-tête, barre d'onglets et textes** recalés sur les proportions d'Opal (vidéo du 4 décembre 2026) : en-tête à 22 pt sous la barre d'état, barre d'onglets en pilule compacte de 60 pt, échelle de texte iOS (tokens `--t-*` dans `styles.css`). En dessous, les stats du wireframe : valeur et courbe, idées à essayer, mouvements, sets, composition, semaine.
- **Fiche carte** par-dessus l'écran : effet holo, tour sur elle-même au tap, prix selon l'état, courbe à survoler, score, annonces, ventes, quantité, plus-value, retrait.
- **Onglets de l'UX** : Accueil · Recherche · Scan (bouton central) · Collection · Marché. Le profil s'ouvre par le cercle en haut à droite.
- **Collection** : Cartes, Collections, Dossiers, Boosters.
- **Recherche** : recherches récentes, résultats avec prix, tap vers la fiche.
- **Marché** : carte du jour avec son « pourquoi », hausses et baisses, bonnes affaires, cartes surveillées, wishlist avec l'annonce la moins chère, calculateur d'échange (équilibré à ±5 €).
- **Grade Lab** dans le scan (choix Scanner / Grade Lab) : recto, verso, fourchette de note, confiance, 4 sous-notes avec défaut, verdict en euros, enregistrement sur la fiche. Simulé.
- **Ajout** d'une carte par recherche dans le catalogue ou par scan simulé.
- **Tri** (cercle de l'en-tête) et **recherche** dans ses cartes.
- **Profil** : 4 tuiles, badges, réglages. Les anciennes « tâches » sont devenues les badges ; le classement (Ranks) a été retiré.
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

- La grille d'un set ne montre que les cartes du catalogue, pas le set complet.
- Sur la fiche d'Aurore (image détourée), l'ombre forme un rectangle visible autour de la carte.
- La fiche se ferme avec le bouton, pas encore en la glissant vers le bas.
- L'animation de scan se fait sur place : la carte ne s'envole pas vers le profil.
- Reste de code inutilisé dans `app.js` : `showZoomInfo`, `closeZoom` et le voile de zoom, remplacés par la fiche.
- La caméra n'a pas été testée sur un vrai téléphone.
- Les images des cartes pèsent 600 à 700 Ko chacune.

## Ce qui manque par rapport à l'UX

Onboarding et paywall, recherche dans tout le catalogue, mode pile, partage du Grade Lab, éditeur de règles des dossiers, wishlist, carte des scans, badges, récap mensuel, widgets, réglages complets, export CSV. Le tableau complet est dans [ux.md](ux.md#vue-densemble).

## Décisions à prendre

À trancher par Louis : les sources ne disent pas la même chose, ou ne disent rien.

1. **Les onglets.** Figma : Home, Tasks, +, Ranks, Profile. Wireframe : Accueil, Recherche, Scan, Collection, Marché, avec le profil dans l'avatar. Stratégie : Accueil, Collection, Scan, Marché, Profil. Le prototype suit désormais le wireframe (Accueil, Recherche, Scan, Collection, Marché) ; le Profil passe par le cercle en haut à droite. Figma ne couvre que l'accueil.
2. **Tasks et Ranks.** Retirés des onglets. Les tâches restent comme badges dans le profil ; le classement est supprimé (la stratégie écarte le social au lancement).
3. **Le cercle en haut à droite.** Figma y met le logo Pokémon dans un anneau. Le prototype garde ce rendu mais le cercle ouvre le profil (le choix du jeu est dans les réglages) et l'anneau suit les badges. L'idée notée dans la stratégie est différente : l'anneau entoure le **profil** et se remplit avec les badges quand une carte scannée y arrive.
4. **Pokémon seul ou plusieurs jeux.** La stratégie dit Pokémon uniquement. Le sélecteur du prototype affiche One Piece et Lorcana en « Bientôt ».
5. **Le nom.** « Opal » est provisoire.
6. **La devise.** La maquette affiche des dollars, la stratégie vise l'Europe. Le prototype est en euros par défaut.
7. **La technologie de l'app.** Rien n'est choisi pour l'iOS (natif ou autre), le serveur ou les paiements.
8. **L'effet holo.** Il est sous GPL-3.0 : le réécrire, obtenir un accord, ou accepter ses conditions.

## La suite

La stratégie demande de lever deux risques **avant** de coder l'app : une source de prix autorisée et fiable (Cardmarket ou autre), et un scan qui distingue les variantes (reverse, holo). Sans ça, l'app n'a pas de valeur.

La V1 prévue : scan FR et EN, prix Cardmarket, albums par set, accueil patrimoine, widget Patrimoine, onboarding complet, paywall piloté à distance. Les versions suivantes sont dans [la roadmap](strategie-produit.md#roadmap-mvp-et-risques).
