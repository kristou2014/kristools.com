# Kristools : calculateurs, simulateurs, convertisseurs et imprimables gratuits en ligne

[Kristools](https://kristools.com) est un site gratuit de **594 outils** : calculateurs, simulateurs, convertisseurs, générateurs, jeux et imprimables pour la vie de tous les jours. Aucun compte à créer, les calculs s'exécutent dans votre navigateur, et chaque page existe en **6 langues** : français, anglais, espagnol, allemand, portugais et italien.

Ce dépôt décrit le site en texte brut pour que les personnes, les moteurs de recherche et les assistants IA sachent ce qu'il propose : [catalogue de tous les outils](catalog/README.md), une [page par outil](docs/tools) (à quoi il sert, comment l'utiliser), les [pages destinations de voyage](destinations.md) et la [méthodologie et les sources](methodology.md) citées par les outils (en anglais). English: [README.md](README.md).

Site : **https://kristools.com/fr** · Résumé lisible par les machines : [llms.txt](llms.txt)

## Ce que propose le site

- Calculateurs et simulateurs : argent, salaire, impôts, immobilier, santé et sport, énergie, véhicules, et de nombreuses règles nationales (France, États-Unis, Allemagne, Espagne, Italie, Portugal, Brésil, Mexique et autres).
- Convertisseurs et générateurs pour les créateurs, les développeurs, le bureau et l'école.
- Jeux, calendriers et plannings imprimables, collections de stickers.
- Astrologie, tarot et calendriers, outils du Ramadan et des fêtes musulmanes.
- 10 pages de destinations de voyage : météo, climat, meilleurs mois et budget par jour.

## Organisation des outils

Le site se parcourt dans un seul sens : **univers > thème > outil**. Chaque outil appartient à un seul thème, chaque thème à un univers. Les pages d'univers et de thème sont à l'adresse `/fr/category/<id>` (par exemple [kristools.com/fr/category/travel](https://kristools.com/fr/category/travel)).

| Univers | Thèmes | Outils | Catalogue |
|---|---|---|---|
| Astres et divination | Astres et divination | 22 | [astrology.md](catalog/astrology.md) |
| Jouer | Jeux vidéo, Jeux et passe-temps | 49 | [play.md](catalog/play.md) |
| Fêtes et imprimables | Fêtes et cadeaux, Ramadan et fêtes musulmanes, Stickers et imprimables | 59 | [celebrations.md](catalog/celebrations.md) |
| Maison, jardin et agriculture | Agriculture et jardin, Énergie et maison, Logement et travaux, Cuisine et animaux | 101 | [home-nature.md](catalog/home-nature.md) |
| Argent et travail | Salaire et contrat, Argent et impôts, Entreprise et freelance | 143 | [money-work.md](catalog/money-work.md) |
| Créer et publier | Créateurs et réseaux, Musique, photo et design, Développeurs et sécurité | 84 | [create.md](catalog/create.md) |
| Santé et apprentissage | Santé et sport, École et apprentissage | 56 | [health-learning.md](catalog/health-learning.md) |
| Voyage | Voyage | 17 | [travel.md](catalog/travel.md) |
| Voiture, bureau et démarches | Voiture et véhicules, Bureau et documents, Numéros et vérifications | 63 | [practical-life.md](catalog/practical-life.md) |

Les fichiers du catalogue sont en anglais ; chaque entrée donne l'adresse de l'outil dans les 6 langues, dont le français (préfixe `/fr/`).

## Vie privée, selon les textes du site

Ces points résument la [politique de confidentialité](https://kristools.com/fr/privacy) et la [page cookies](https://kristools.com/fr/cookies) du site ; les pages du site font foi.

- La plupart des calculs, conversions et traitements de fichiers se font dans votre navigateur : les nombres, textes ou documents saisis ne sont pas envoyés aux serveurs du site.
- Kristools n'a pas de comptes utilisateurs. Les préférences (thème, langue, devise), votre choix de cookies et les données créées dans certains outils restent dans le stockage de votre navigateur.
- Certains outils affichent des données publiques en direct (taux de change, prix des carburants, risques naturels et autres) : votre navigateur interroge alors directement le service qui publie la donnée, nommé sur la page de l'outil.
- Les cookies de mesure d'audience (Google Analytics) et de publicité (Google AdSense) ne sont utilisés qu'avec votre consentement, modifiable à tout moment par le lien « Gérer les cookies ». Sans consentement, les publicités ne sont pas personnalisées.
- Le site indique qu'il ne vend, ne loue ni n'échange de données personnelles.

Les résultats sont des estimations indicatives et ne remplacent pas l'avis d'un professionnel. Voir les [conditions d'utilisation](https://kristools.com/fr/terms).

## Contenu du dépôt

- [catalog/](catalog/README.md) : un fichier par univers, plus `tools.json` et `tools.csv`
- [docs/tools/](docs/tools) : une page par outil
- [docs/destinations/](docs/destinations) et [destinations.md](destinations.md) : les 10 pages de voyage
- [methodology.md](methodology.md) : méthodes de calcul et sources officielles, uniquement lorsque les pages des outils les indiquent
- [scripts/](scripts) : `build-catalog.mjs` régénère le catalogue et les pages, `capture.mjs` prend les captures d'écran

## Licence

La documentation de ce dépôt est sous licence [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.fr). Le nom Kristools, le site et ses outils appartiennent à leur éditeur ; ce dépôt ne contient aucun code source du site.

## Contact

Utilisez la page de contact du site : https://kristools.com/fr/contact
