# App collection Pokémon — stratégie produit, onboarding & paywall

_Document du 10 novembre 2026. Copie Markdown du doc Claude d'origine ([lien privé](https://claude.ai/artifact/Csc1BLQTADHNknMqWZ7dns)) : c'est cette copie qui sert de référence ici._

## Résumé

Le pari : une app de collection Pokémon vendue comme une app bancaire. Elle met en avant un patrimoine qui monte, un album qu'on feuillette et un scan qui fait l'effet d'une ouverture de booster. Un hard paywall arrive après un long onboarding façon Opal.

- **Positionnement** : « Tu collectionnes, et en plus tu possèdes. » L'écran d'accueil montre un gros chiffre (valeur totale), sa variation, puis l'album. On ne commence pas par une liste de cartes.
- **Monétisation** : pas de freemium. Un seul abonnement, un essai gratuit, un premier scan offert pendant l'onboarding pour que l'utilisateur vive le moment fort avant le paywall.
- **Différenciation** : PokéItem a beaucoup de features mais une organisation chargée. On fait moins, mieux rangé, avec deux features signature : le **Grade Lab** (note estimée + verdict « grader ou pas » en euros) et le **Score de potentiel** d'une carte.
- **Rétention** : widget du patrimoine proposé pendant l'onboarding (comme Duolingo), alertes de prix, récap mensuel partageable.

Hypothèse retenue : « OKTM » dans ta demande désigne PokéItem, l'app freemium que tu veux remplacer.

## Concurrence

Le marché est saturé en scanners, mais personne ne combine une vraie expérience « patrimoine », des prix européens et le grading dans la même app. PokéItem a tout coché, sauf la clarté. Collectr a la clarté, mais il est multi-jeux et centré sur les États-Unis.

| App | Modèle et prix | Points forts | Faiblesse à exploiter |
| --- | --- | --- | --- |
| [PokéItem](https://apps.apple.com/app/id6764374425) | Freemium. Premium 2,99 €/sem, 5,99 €/mois, 49,99 €/an, 159,99 € à vie. Premium+ 4,99 €/sem à 249,99 € à vie. Gratuit : 1 000 cartes, 20 scans/mois | Scan avec lecture des étiquettes PSA/CGC, prix Cardmarket NM + ventes eBay, indice maison, scellé, plus-values, social, marketplace, quêtes et classements | 2 tiers × 4 durées = 8 offres, trop de features au même niveau, seulement 5 notes sur l'App Store |
| [Collectr](https://mwm.ai/apps/collectr-tcg-collector-app/1603892248) | Freemium. Pro 7,99 $/mois, 59,99 $/an | 2M+ téléchargements, 4,9/5, portefeuille clair avec courbe de valeur | Multi-jeux donc moins poussé sur Pokémon ; plaintes sur les limites de scan gratuites ; prix surtout US |
| [PokéCardex](https://apps.apple.com/fr/app/pok%C3%A9cardex/id6451395407) | Freemium | Gestion très détaillée (version, état, langue), prix Cardmarket + TCGplayer, très apprécié en France | Esprit « base de données », peu d'émotion, pas de vision patrimoine |
| [Cardzia](https://apps.apple.com/app/id6751027816) | Freemium | Français, Pokémon + One Piece, alertes de prix, valeur par état | Positionné utilitaire, pas de grading |
| Dex, MyDex, Scanemon, Collector AI | Scanners avec abonnements hebdo, mensuels et annuels | Scan rapide ; Collector AI ajoute projections de prix et analyse IA | Prix US, interfaces génériques, beaucoup de clones |
| Apps de pré-grading (CardGrade, PreGradeCards, Card Grading AI, Gemix) | Au crédit ou abonnement ; PreGradeCards à 0,19 $/carte | Note par centrage, coins, bords, surface | Outils isolés, sans lien avec ta collection ni ta valeur |

Ce qu'on retient :

- **Le besoin est prouvé et l'abonnement est accepté.** Tous les acteurs vendent un « Pro » entre 40 et 60 € par an.
- **Le trou du marché est l'expérience.** PokéItem empile les features, Collectr reste générique. Une app Pokémon-only, européenne et soignée façon Opal a de la place.
- **Le grading est fragmenté.** Des dizaines d'apps estiment une note, aucune ne répond à « est-ce que ça vaut le coup de l'envoyer, en euros ? » à partir de ta propre collection. Envoyer une carte chez PSA coûte jusqu'à 79,99 $ en service Regular ([PreGradeCards](https://pregradecards.com/pokemon-card-grading)) : l'argument se vend tout seul.

## Offre et paywall

La recommandation : un seul abonnement, « Pro », avec l'annuel présélectionné et un essai gratuit. Pas de version gratuite. Les chiffres vont dans ton sens : dans le rapport 2026 de RevenueCat, les apps à hard paywall convertissent en médiane 10,7 % des téléchargements en payants à J35, contre 2,1 % pour le freemium. Elles génèrent aussi 3,09 $ par installation à J60 contre 0,38 $ ([RevenueCat](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026)).

| Plan | Prix proposé | Rôle |
| --- | --- | --- |
| Annuel + 7 jours d'essai | 39,99 €/an | Le plan qu'on pousse : moins cher que PokéItem (49,99 €) et Collectr (59,99 $) |
| Hebdo + 3 jours d'essai | 4,99 €/sem | Le leurre qui rend l'annuel évident (« 0,77 €/sem ») |
| À vie | 89,99 € | Montré seulement en offre de sortie, quand l'utilisateur ferme le paywall |

Ce sont des prix de départ à tester, pas des vérités : le paywall doit être piloté à distance (RevenueCat, Superwall ou Adapty) pour faire des A/B tests sans republier l'app.

Règles du paywall :

- **Une seule offre, pas de Premium+.** PokéItem affiche 8 combinaisons ; toi, 2 boutons et une offre de sortie.
- **Frise de l'essai** : Aujourd'hui → accès complet ; Jour 5 → rappel par notification ; Jour 7 → début de la facturation. Ça rassure et ça réduit les remboursements.
- **Le paywall reprend les réponses de l'onboarding** : « Ton album 151 + 3 alertes sur Dracaufeu + Grade Lab illimité », plutôt qu'une liste générique.
- **Le premier scan est offert avant le paywall.** C'est toujours un hard paywall, mais l'utilisateur a déjà vu une carte s'animer et un montant s'ajouter à son patrimoine.

Trois points de vigilance :

- **Annulations à J0.** 55 % des annulations d'essais de 3 jours ont lieu le jour même ([RevenueCat](https://www.revenuecat.com/blog/growth/hard-paywall-vs-freemium)). La première session après le paywall doit donc immédiatement donner envie de scanner toute sa pile.
- **Remboursements.** Le hard paywall s'accompagne d'environ 70 % de remboursements en plus (5,8 % contre 3,4 %, données 2025 citées par [Airbridge](https://www.airbridge.io/en/blog/hard-paywall-vs-freemium-2026)).
- **Un public jeune.** Beaucoup de collectionneurs sont mineurs et paient avec le compte de leurs parents. Un abonnement hebdo agressif se paie en avis 1 étoile et en remboursements Apple : affiche le prix clairement et cible aussi le parent dans le marketing.

## Onboarding écran par écran

L'onboarding fait environ 28 écrans en 7 phases. L'utilisateur s'investit (questions), comprend ce qu'il gagne (écrans bénéfices façon Opal), vit le moment fort (premier scan), s'ancre (widget façon Duolingo), puis arrive au paywall. C'est long, mais dans la norme des apps à hard paywall : Cal AI en compte 31, Lose It 70, alors que la médiane est de 11 ([Lazyweb](https://www.lazyweb.com/research/longest-app-onboarding-flows.md)). Une barre de progression reste visible en haut de l'écran du début à la fin.

| # | Écran | Ce qu'il fait | Inspiré de |
| --- | --- | --- | --- |
| 1 | Splash animé | Une carte holo se retourne pendant qu'un compteur de valeur monte. « Ta collection vaut plus que tu crois. » Boutons Commencer et J'ai déjà un compte | Opal (mockup produit) |
| 2 | Promesse | 3 lignes : scanne, suis ta valeur, sache quoi grader | Opal |
| 3 | Prénom | Personnalise tous les écrans suivants | Duolingo |
| 4 | Depuis quand tu collectionnes ? | Moins d'1 an / 1-3 ans / 3+ ans / je reprends | Opal (âge, métier) |
| 5 | Combien de cartes environ ? | Curseur : <100 / 100-500 / 500-2 000 / 2 000+. Sert au calcul de l'écran 11 | Cal AI |
| 6 | Tu collectionnes quoi ? | Choix multiple : cartes FR, JP, EN, scellé, gradées | — |
| 7 | Ton objectif principal ? | Compléter des sets / connaître ma valeur / faire grossir mon patrimoine / revendre au bon moment. Pilote le paywall | Cal AI, Opal |
| 8 | Tu suis comment aujourd'hui ? | Rien / Excel / une autre app / dans ma tête. Fait ressentir la douleur actuelle | Cal AI (« déjà essayé d'autres apps ») |
| 9 | Ton Pokémon préféré | Grille d'artworks : devient la couverture de l'album et la carte des widgets | — |
| 10 | Ton budget cartes par mois | Fourchettes. Nourrit le récap mensuel | — |
| 11 | « Vérité » chiffrée | Calculée à partir des réponses 5 et 10, par exemple le montant dépensé sur un an et jamais suivi. Gros chiffre, un mot-clé | Opal (« 35 ans sur ton téléphone ») |
| 12 | Ce que tu y gagnes | Le chiffre positif en face : « ta collection devient un patrimoine que tu vois grandir » | Opal (« 10 ans+ regagnés ») |
| 13-16 | 4 écrans bénéfices | Un par pilier, chacun avec une vidéo courte de l'app : Scan, Patrimoine, Grade Lab, Alertes | Opal (« comment ça marche ») |
| 17 | Respiration | Phrase forte sur fond noir : « Les collectionneurs qui suivent leur collection savent quand vendre. » | Opal |
| 18 | Pré-permission caméra | Explique pourquoi avant la fenêtre iOS | Opal (Screen Time) |
| 19 | Premier scan | « Prends ta meilleure carte. » Pas de carte sous la main ? Une carte démo | Cal AI (démo de scan) |
| 20 | Révélation | Animation façon ouverture de booster, prix, puis « +12,40 € ajoutés à ton patrimoine » | Pokémon TCG Pocket |
| 21 | Pub du widget | Aperçu d'un écran d'accueil avec le widget de valeur + sa carte préférée. Boutons Ajouter le widget et Plus tard | Duolingo |
| 22-23 | Tuto widget | Appui long sur l'écran d'accueil → + → chercher l'app | Duolingo |
| 24 | Pré-permission notifications | « Sois prévenu quand une de tes cartes bouge de +10 %. » | — |
| 25 | Engagement | Résumé « Ton plan collectionneur » + bouton à maintenir appuyé pour s'engager | Flo, Opal (« Let's do it ») |
| 26 | Chargement | « On construit ton album… » avec une checklist qui se coche | Cal AI |
| 27 | Compte | Sign in with Apple ou Google en un tap, pour sauvegarder l'album | — |
| 28 | Paywall | Personnalisé, avec la frise d'essai ; offre à vie à la fermeture | Cal AI, Opal |

Pour que ça reste fluide :

- **Une seule question par écran**, un tap pour répondre, avance automatique. Aucun clavier sauf le prénom.
- **Un retour à chaque réponse** (petite animation, phrase du type « 500+ cartes, joli ») pour que ça ne ressemble pas à un formulaire.
- **Haptique** sur chaque tap et une vibration forte sur la révélation du scan.
- **Mesure chaque écran** comme une étape d'entonnoir. Coupe d'abord ceux qui perdent du monde sans rien rapporter au paywall.

Le chiffre de l'écran 11 doit venir des réponses de l'utilisateur ou de vraies données de marché. N'invente pas de statistique.

## Architecture de l'app

5 onglets, un chiffre héros sur l'accueil, et tout à deux taps maximum. C'est la leçon d'Opal : à l'ouverture, l'app montre tout de suite le chiffre qui compte (temps d'écran et Focus Score), avec un graphique qu'on balaie du doigt ([Opal](https://opalapp.com/blog/introducing-the-new-opal-home-screen-track-your-screen-time-and-improve-your-focus)). Chez toi, ce chiffre est la valeur du patrimoine.

### Schéma : le patrimoine en premier, la collection à un tap

_Transcription du schéma du document. Barre de 5 onglets, Scan au centre._

| Onglet | Contenu |
| --- | --- |
| **Accueil** (ton patrimoine) | Gros chiffre : valeur totale + variation 24 h / 7 j / 30 j, courbe qu'on balaie du doigt. Couverture de l'album avec ton Pokémon préféré : un tap ouvre l'album. Top movers de ta collection et une carte insight du jour |
| **Collection** | Albums par set et classeurs perso. Pages façon classeur, cases vides en silhouette. Filtres : grade, langue, scellé, wishlist |
| **Scan** (bouton central) | Modes : carte, pile, slab, Grade Lab. Révélation animée + montant ajouté. Mode boutique : est-ce que je l'ai déjà ? |
| **Marché** | Recherche de toutes les cartes et du scellé. Tendances : hausses et baisses du marché. Alertes de prix et wishlist |
| **Profil** | Stats : plus-value, répartition, dépenses. Badges à débloquer, niveau de collectionneur. Réglages, export CSV, abonnement |

Un tap sur une carte, depuis n'importe quel onglet, ouvre la **fiche carte** : une feuille qui remonte, qu'on glisse vers le bas pour fermer.

- Prix par état, historique, ventes récentes, prix PSA 9 et PSA 10
- Score de potentiel de 0 à 100 et bouton Grade Lab avec verdict en euros
- Prix d'achat, plus-value, alerte de prix, partage en story

L'accueil répond à « combien ça vaut aujourd'hui ? » ; tout le reste part d'une carte, qui s'ouvre partout dans la même fiche.

Les principes d'Opal à reprendre :

- **Un seul chiffre fort par écran**, très gros, le reste en dessous et plus discret. Ne refais pas l'erreur des écrans chargés de PokéItem.
- **Une matière signature.** Opal a ses gemmes ; toi, le reflet holo des cartes, sur fond sombre, avec des animations soignées sur chaque récompense.
- **L'app garde la position.** Quand on ferme une fiche carte, on revient exactement où on était dans l'album. C'est une plainte récurrente sur Pokedata, où l'on est renvoyé à la première carte du set ([mw](https://mwm.ai/fr/apps/pokedata-io/6504906730)[ ](https://mwm.ai/fr/apps/pokedata-io/6504906730)[m.ai](https://mwm.ai/fr/apps/pokedata-io/6504906730)).
- **Pas de réseau social au lancement** : il n'y a donc pas d'onglet pour ça. Moins d'onglets, c'est une app plus lisible.

## Features

> **Idée de Louis, notée dans le document :** scanner une carte doit être extrêmement satisfaisant. Une animation montre la carte partir vers le haut, sur l'icône de profil. Parfois ça débloque un badge, et le cercle autour du profil se complète au moment où la carte y arrive.
>
> _(Dans l'original, cette note est tapée par-dessus le titre « Features ». Orthographe corrigée, sens inchangé.)_

Au lancement, il faut rattraper PokéItem sur le socle et le dépasser sur 3 features signature. Le social et la marketplace attendront : c'est lourd à modérer et ton public est jeune.

### Le socle

- Scan FR, JP et EN : cartes à l'unité, scellé et slabs gradés (lecture de l'étiquette PSA, CGC ou PCA), plus un mode « pile » pour enchaîner les cartes sans valider à chaque fois.
- Prix européens d'abord (Cardmarket) avec un prix par état. C'est un vrai avantage face aux apps US.
- Prix d'achat, plus-value par carte et sur le total, multi-devises.
- Albums par set avec pourcentage de complétion, wishlist, alertes de prix, export CSV.
- Mode boutique : « est-ce que je l'ai déjà ? » en un scan. C'est la phrase qui revient dans les avis positifs de PokéCardex.

### Les features signature

1. **Grade Lab.** Photo recto et verso, puis 4 sous-notes : centrage, coins, bords, surface. L'app donne une fourchette de note PSA (par exemple 8-9) et, surtout, un **verdict en euros** : valeur brute à comparer avec la valeur PSA 9 et PSA 10 pondérée par la probabilité, moins les frais d'envoi et de grading. Trois issues possibles : « Grader », « Garder brute » ou « Vendre ».
   - L'animation : la carte glisse dans un slab, un laser la balaie, les 4 sous-notes tombent une par une, puis l'étiquette s'imprime avec la note. C'est le moment à filmer pour TikTok.
   - Présente-le toujours comme une estimation. Même les meilleurs outils annoncent « à ±1 grade près », pas une note exacte.
2. **Score de potentiel.** Une jauge de 0 à 100 sur chaque fiche carte. Elle combine la tendance de prix sur 90 jours, la rareté, le type d'illustration (alternative, SIR…), l'âge du set et sa disponibilité en boutique, l'écart entre prix brut et prix gradé.
   - On l'affiche comme un indicateur, avec la phrase « pas un conseil d'investissement ». Il ne faut jamais promettre une hausse.
3. **Révélation à chaque scan.** Chaque carte scannée arrive comme dans un booster : reflet holo qui suit le gyroscope, effets selon la rareté, montant ajouté au patrimoine. Scanner sa collection devient un plaisir, pas une corvée de saisie.

### Pour les versions suivantes

- **Mode ouverture de booster.** Tu scannes les cartes au fur et à mesure que tu ouvres un booster ou un display, et l'app affiche « ce booster valait 14,20 € pour 6 € payés ».
- **Ouvrir ou garder scellé ?** Valeur moyenne d'un display ou d'une ETB ouverte, comparée à son prix scellé.
- **Récap mensuel partageable** façon Spotify Wrapped : meilleure carte du mois, évolution du patrimoine, nombre de cartes scannées. Format story pour Instagram et TikTok.
- **Badges** qui se débloquent avec une animation (premier set complet, première carte à 100 €, 1 000 cartes). C'est l'équivalent des gemmes d'Opal.

## Widgets et rétention

Le widget est ta meilleure arme de rétention, parce que ta donnée centrale (la valeur du patrimoine) se lit d'un coup d'œil, comme un solde bancaire. Duolingo constate que les utilisateurs du widget restent bien plus longtemps, même en tenant compte du fait qu'ils sont déjà plus motivés ([Duolingo](https://blog.duolingo.com/widget-feature)). Duolingo fait la pub du widget pendant l'onboarding puis dans l'app, avec un tutoriel en 3 étapes. Seules 8,5 % des apps suivies par Lazyweb proposent un widget ([Lazyweb](https://www.lazyweb.com/research/what-percent-of-apps-have-a-widget-surface)) : chez tes concurrents, c'est encore rare.

| Widget | Taille | Ce qu'il affiche |
| --- | --- | --- |
| Patrimoine | Petit et écran verrouillé | Valeur totale + variation sur 7 jours, en vert ou rouge |
| Carte star | Moyen | Ton Pokémon préféré ou ta carte la plus chère, avec son prix et sa tendance |
| Top mover | Moyen | La carte de ta collection qui a le plus bougé cette semaine |
| Album | Grand | Progression d'un set (« 151 : 142/165 ») avec les cases manquantes |

Les autres leviers :

- **Alertes de prix** sur les cartes possédées ou en wishlist, avec un seuil choisi (+10 %, -10 %).
- **Bilan du dimanche** en notification : « Ta collection a pris +23 € cette semaine. » Ouvrir l'app est récompensé par un chiffre.
- **Rappel de complétion** quand il manque 3 cartes ou moins à un set.
- **Pas de streak quotidien forcé.** On ne scanne pas tous les jours ; le rythme naturel est celui d'une app de bourse : un coup d'œil quotidien, une action par semaine.

## Roadmap MVP et risques

Il faut sortir vite un MVP qui fait trois choses parfaitement (scan, patrimoine, onboarding + paywall), puis ajouter le Grade Lab, qui sera l'argument marketing.

1. **V1** : scan FR et EN, prix Cardmarket, albums par set, accueil patrimoine, widget Patrimoine, onboarding complet, paywall piloté à distance.
2. **V1.1** : Grade Lab avec verdict en euros, alertes de prix, widgets Carte star et Top mover.
3. **V1.2** : Score de potentiel, cartes JP, scellé et slabs gradés, récap mensuel partageable.
4. **V2** : mode ouverture de booster, « ouvrir ou garder scellé », badges.

Risques à traiter avant de coder :

- **Source des prix.** Vérifie ce que Cardmarket autorise vraiment, ainsi que les alternatives (API communautaires, agrégateurs payants). Sans prix fiables, l'app n'a pas de valeur.
- **Qualité du scan.** Les avis des concurrents se plaignent surtout des erreurs sur les variantes (reverse, holo). Ce point doit être testé en premier.
- **Nom et marque.** Évite « Poké » dans le nom et l'icône ; mets la mention « app indépendante » comme le font tous les concurrents.
- **Précision du Grade Lab.** Une note fausse sur une carte à 300 € coûte la confiance de l'utilisateur. Affiche toujours une fourchette et un niveau de confiance.
- **Public mineur et hard paywall.** Voir la section Offre.

## Sources

- [PokéItem — App Store](https://apps.apple.com/app/id6764374425)
- [Collectr — fiche mwm.ai](https://mwm.ai/apps/collectr-tcg-collector-app/1603892248) et [prix Collectr Pro](https://www.apppricinglab.com/app/apple/1603892248)
- [PokéCardex — App Store](https://apps.apple.com/fr/app/pok%C3%A9cardex/id6451395407)
- [Cardzia — App Store](https://apps.apple.com/app/id6751027816)
- [PreGradeCards — pré-grading Pokémon](https://pregradecards.com/pokemon-card-grading)
- [RevenueCat — State of Subscription Apps 2026](https://www.revenuecat.com/blog/growth/subscription-app-trends-benchmarks-2026) et [hard paywall vs freemium](https://www.revenuecat.com/blog/growth/hard-paywall-vs-freemium)
- [Airbridge — Hard Paywall vs Freemium 2026](https://www.airbridge.io/en/blog/hard-paywall-vs-freemium-2026)
- [Lazyweb — onboarding Opal](https://lazyweb.com/canvas/flows/opal/onboarding) et [onboardings les plus longs](https://www.lazyweb.com/research/longest-app-onboarding-flows.md)
- [Opal — nouvel écran d'accueil](https://opalapp.com/blog/introducing-the-new-opal-home-screen-track-your-screen-time-and-improve-your-focus)
- [Duolingo — le widget](https://blog.duolingo.com/widget-feature) et [Screensdesign — onboarding Duolingo](https://screensdesign.com/apps/duolingo-language-lessons/)
- [Adapty — onboarding de Cal AI](https://adapty.io/blog/how-to-personalize-onboarding-and-paywalls-in-your-mobile-app/)
- [Lazyweb — part des apps avec un widget](https://www.lazyweb.com/research/what-percent-of-apps-have-a-widget-surface)
