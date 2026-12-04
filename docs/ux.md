# L'UX, écran par écran

Version texte du wireframe cliquable ([wireframe-ux.html](wireframe-ux.html), [original privé](https://claude.ai/artifact/6D1yxd2UUFeDY675mZq2YD)). Le HTML fait foi pour les libellés exacts : on le télécharge et on l'ouvre dans un navigateur, avec le plan du site à gauche et les notes à droite.

Le wireframe est en gris, sans direction artistique : il fixe la structure et le contenu. Le style vient de [Figma](../design/README.md). Toutes ses données sont fictives.

La colonne « Prototype » dit si l'écran existe dans `prototype/` : ✅ oui, 🟡 en partie, ❌ non.

## Navigation

Barre flottante de 5 onglets : **Accueil · Recherche · Scan (au centre) · Collection · Marché**. Le **Profil** s'ouvre par l'avatar en haut à droite de l'accueil. La fiche carte s'ouvre depuis partout.

Le prototype suit ces onglets ; Figma ne couvre que l'accueil : voir [les décisions à prendre](etat-du-prototype.md#décisions-à-prendre).

## Vue d'ensemble

| Écran | Prototype |
| --- | --- |
| Onboarding (27 écrans) et paywall | ❌ |
| Accueil | ✅ |
| Détail d'une composition | ❌ |
| Alertes de prix (liste) | ❌ |
| Carte favorite, classeur de la semaine | ❌ |
| Recherche | 🟡 catalogue de 3 cartes, récentes, résultats avec prix |
| Collection : Cartes, Collections, Dossiers, Boosters | 🟡 |
| Dossier, règles d'un dossier intelligent | 🟡 dossiers fixes, sans éditeur de règles |
| Set en classeur, toutes les collections | 🟡 liste des sets, sans la grille complète |
| Wishlist | 🟡 affichée dans le Marché, pas d'écran dédié |
| Scan et carte trouvée | 🟡 scan simulé |
| Mode pile, derniers scans | ❌ |
| Grade Lab | 🟡 simulé, dans le scan |
| Marché, calculateur d'échange | ✅ données fictives |
| Fiche carte | ✅ avec des données fictives |
| Profil et réglages | 🟡 |
| Carte des scans, badges, récap mensuel, widgets | ❌ |

## Accueil

De haut en bas :

1. Date, « Salut Louis », cloche, avatar vers le profil.
2. **Carrousel des 6 cartes les plus précieuses**, la favorite en premier. La carte au centre pilote le nom, le prix et la variation affichés dessous.
3. **Valeur de ta collection** : gros chiffre, variation, courbe, périodes 24 h / 7 j / 30 j / 1 an / Tout, investi et plus-value.
4. **À essayer** : idées de fonctionnalités, masquables avec la croix (alertes de prix, widget, carte favorite, dossier intelligent).
5. **Ce qui bouge chez toi** : les plus gros mouvements, en liste horizontale.
6. **Mes collections** : les dossiers avec leur valeur et leur part.
7. **Ma wishlist**, si elle n'est pas vide.
8. **Composition de ta valeur**, sous 4 angles : Dossiers, Sets, Langues, Types. Un tap ouvre le détail.
9. **Cette semaine** : carte du jour, classeur de la semaine (9 cartes sur un thème), set presque fini.

Pourquoi : les cartes donnent l'émotion en premier, puis la valeur se lit comme un solde bancaire. L'avatar est la seule porte vers le profil, ce qui libère un onglet.

**Détail d'une composition** : la part de la valeur en gros, la répartition par rareté, les cartes triées par valeur, et un bouton vers le dossier ou le set.

## Recherche

Champ, recherches récentes en puces, résultats en liste avec prix. On y accède aussi par la loupe du scan quand la reconnaissance échoue.

## Collection

Quatre vues en segmenté :

- **Dossiers** : de vrais dossiers, avec des cartes qui dépassent, un sticker devant, le nom et le nombre de cartes. Puis la création d'un dossier intelligent et l'accès à la wishlist.
- **Cartes** : grille ou liste, recherche, tri et filtres. Ce sont deux boutons séparés, toujours au même endroit.
- **Collections** : la collection la plus avancée avec ses cartes en éventail, « Toutes les collections Pokémon », puis mes sets avec leur avancement.
- **Boosters** : ce qu'on a ouvert, ce qu'on a payé, ce qu'on a tiré, et le mode ouverture de booster.

Tris : valeur (deux sens), variation 7 jours, ajout récent, nom, numéro dans le set, rareté, set. Filtres : langue, type (brute, gradée, scellé), rareté, prix, doublons, avec prix d'achat, en perte.

**Dossier** : résumé de valeur, les plus chères en carrousel, puis la même barre de tri et de filtres que la vue Cartes. Un dossier intelligent affiche sa règle et un bouton Modifier.

**Dossier intelligent** : des règles empilées et reliées par « et », comme les blocs d'Apple Raccourcis (champ, opérateur, valeur), un modèle de départ, un aperçu du nombre de cartes, et l'option « Classer les nouveaux scans automatiquement ».

**Set** : toutes les cartes, en couleur si on les a, grisées sinon. Filtre Tout / Possédées / Manquantes, coût estimé pour finir, ajout des manquantes à la wishlist.

## Scan

- Un choix à deux options en haut : **Scanner / Grade Lab**. Le Grade Lab vit ici et nulle part ailleurs.
- **Mode pile** : un interrupteur. Chaque scan s'empile, « Terminer » révèle tout d'un coup, avec les cartes à vérifier signalées.
- Les cartes gradées sont reconnues toutes seules, sans mode dédié.
- « Classer dans : Auto » applique les règles des dossiers intelligents.

**Carte trouvée** : révélation animée, « +X € ajoutés à ta collection », puis langue, état, quantité et dossier déjà remplis. Le prix d'achat est optionnel. « Pas la bonne carte ? » propose d'autres correspondances.

L'animation voulue (la carte qui s'envole vers l'icône de profil et complète le cercle) est décrite dans [la stratégie](strategie-produit.md#features).

## Grade Lab

Recto et verso, puis une animation : la carte entre dans un slab, un laser la balaie, les notes tombent une à une.

- Une **fourchette** de note (« PSA 8 – 9 ») avec un niveau de confiance, jamais une note sèche.
- Quatre sous-notes avec le défaut nommé : centrage, coins, bords, surface.
- Un **verdict en euros**, calcul visible : valeur brute, valeur attendue gradée, frais, gain attendu.
- Partager, ou enregistrer sur la fiche de la carte.

## Marché

Carte du jour avec une phrase « pourquoi », hausses et baisses, bonnes affaires (sous leur plus haut récent), cartes surveillées, annonces les moins chères de la wishlist, et un **calculateur d'échange** (tu donnes / tu reçois, équilibré à ±5 €).

On montre une tendance et son explication, jamais un conseil d'acheter ou de vendre : c'est plus sûr juridiquement.

## Fiche carte

1. Carte inclinable avec reflet, nom, set, numéro, rareté, langue.
2. Prix et variation ; alerte, partage, j'aime.
3. État : NM, EX, GD, PSA 9, PSA 10.
4. Courbe sur 7 j, 1 mois, 6 mois, 1 an.
5. **Score de potentiel** sur 100 avec ses 3 raisons, et « Indicateur, pas un conseil d'investissement ».
6. **Acheter cette carte** : annonces Vinted, Leboncoin, Cardmarket et eBay pour cette carte précise, triées par prix, avec l'écart au marché. L'achat se fait sur la plateforme de l'annonce.
7. Ventes récentes.
8. Dans ta collection : exemplaires, dossier, prix d'achat, plus-value.
9. Wishlist et Ajouter.

## Profil

Stats en 4 tuiles (cartes, sets finis, plus-value, dépensé ce mois), puis :

- **Carte des scans** : où chaque carte a été trouvée. Position approximative, désactivable, jamais partagée.
- **Badges** à débloquer.
- **Récap mensuel** au format story 9:16.
- **Widgets** : petit (valeur et variation), moyen (carte star ou top mover), grand (avancement d'un set), écran verrouillé.
- **Réglages** : devise, source des prix, langue et état par défaut, notifications, abonnement, export CSV, rejouer l'onboarding.

## Onboarding

Une question par écran, un tap pour répondre, avance automatique, barre de progression toujours visible. Le wireframe compte 27 écrans ; la stratégie en décrit 28 avec la raison de chacun.

| # | Écran |
| --- | --- |
| 1 | « Ta collection vaut plus que tu ne crois. » |
| 2 | « Scanne. Suis ta valeur. Sache quoi grader. » |
| 3 | Prénom |
| 4 | Depuis quand tu collectionnes ? |
| 5 | Combien de cartes ? |
| 6 | Tu collectionnes quoi ? (choix multiple) |
| 7 | Ton objectif principal ? |
| 8 | Tu suis ta collection comment aujourd'hui ? |
| 9 | Ton Pokémon préféré ? |
| 10 | Ton budget cartes par mois ? |
| 11 | Le chiffre « vérité », calculé depuis la réponse 10 |
| 12 | « Ici, chaque carte compte dans ta valeur. » |
| 13-16 | Quatre bénéfices : Scan, Ta valeur, Grade Lab, Alertes |
| 17 | « Ceux qui suivent leur collection savent quand vendre. » |
| 18 | Pré-permission caméra |
| 19-20 | **Premier scan, puis révélation** (avant le paywall) |
| 21-22 | Widget, puis comment l'ajouter |
| 23 | Pré-permission notifications |
| 24 | Ton plan, avec un bouton à maintenir pour s'engager |
| 25 | « On prépare ton album… » |
| 26 | Compte : Apple, Google ou e-mail |
| 27 | Paywall |

**Paywall** : annuel présélectionné (39,99 €/an, 7 jours gratuits), hebdo (4,99 €/sem, 3 jours gratuits), frise de l'essai (aujourd'hui, jour 5, jour 7). Le fermer ouvre une seule fois l'offre à vie (89,99 €).
