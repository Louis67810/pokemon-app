# App de collection Pokémon (nom de travail : Opal)

Une app iOS de collection de cartes Pokémon pensée comme une app bancaire : la collection est un **patrimoine** qu'on voit monter, et le scan d'une carte fait l'effet d'une ouverture de booster.

> **Tu es une IA et tu reprends le projet ?** Commence par [AGENTS.md](AGENTS.md).

| Accueil | Fiche carte | Collection | Stats |
| --- | --- | --- | --- |
| ![Accueil](design/captures/accueil.jpg) | ![Fiche carte](design/captures/fiche.jpg) | ![Collection](design/captures/collection.jpg) | ![Stats](design/captures/accueil-stats.jpg) |

## Où on en est

Le dépôt contient un **prototype web cliquable** (HTML, CSS, JavaScript, sans dépendance à installer), pas encore l'app iOS. Il n'y a ni serveur, ni vraie reconnaissance de carte, ni vrais prix : **toutes les données sont fictives**. Le détail est dans [docs/etat-du-prototype.md](docs/etat-du-prototype.md).

## Lancer le prototype

```
python -m http.server 8431 -d prototype
```

Puis ouvrir <http://localhost:8431>. Sur ordinateur, l'app s'affiche dans un téléphone ; sous 520 px de large, elle prend tout l'écran. La caméra du scan demande `localhost` ou du HTTPS ; sinon, le bouton « Carte démo » prend le relais.

## Ce qu'il y a dans le dépôt

| Chemin | Contenu |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Le point d'entrée pour une IA : contexte, règles, carte du code |
| [docs/strategie-produit.md](docs/strategie-produit.md) | Le projet : positionnement, concurrence, prix, paywall, onboarding, features, roadmap, risques |
| [docs/ux.md](docs/ux.md) | L'UX écran par écran, avec les raisons de chaque choix |
| [docs/wireframe-ux.html](docs/wireframe-ux.html) | Le wireframe cliquable complet (à télécharger et ouvrir dans un navigateur) |
| [docs/etat-du-prototype.md](docs/etat-du-prototype.md) | Ce qui marche, ce qui est simulé, ce qui manque, les décisions à prendre |
| [design/](design/README.md) | Les références Figma exportées et les captures de chaque écran |
| [prototype/](prototype/) | Le code du prototype |
| [outils/comparer_figma.py](outils/comparer_figma.py) | Compare l'accueil à la maquette Figma, pixel par pixel |

## Licences et droits

- L'effet holographique (`prototype/vendor/holo` et `prototype/img/foils`) vient de [pokemon-cards-css](https://github.com/simeydotme/pokemon-cards-css) (Simon Goellner), via [ribi-holo](https://github.com/fyk0620/ribi-holo) (Fuyuka Kazehaya). Les deux sont sous **GPL-3.0**. Distribuer une app qui contient ce code impose les conditions de la GPL : il faudra un effet réécrit, ou l'accord des auteurs, pour une app fermée.
- Les images de cartes, le dos de carte et le logo Pokémon appartiennent à leurs ayants droit (Nintendo, Creatures, GAME FREAK, The Pokémon Company). Ils servent ici de maquette et ne doivent pas partir en production sans autorisation.
- « Opal » est un nom provisoire : c'est aussi celui d'une app existante. À remplacer avant toute sortie.
- Projet indépendant, sans lien avec The Pokémon Company.
