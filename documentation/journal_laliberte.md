# JOURNAL : Olivier Laliberté

## PRÉPRODUCTION ( partie 01 )

### Étape 1 : Brainstorm

Recherche d'idées pour la création du site. 

### THÈME :

Pour l'idée centrale, on voulait que notre site s'inspire de l'émission "How it's made" sur la chaîne Discovery.

### IDÉE GAGNANTE :
- Nettoyeurs de piscines : How it's made?
---
Déconstruction sur comment un nettoyeur de piscines automatique fonctionne.

- Nettoyeur central : reste "sticky" au milieu de la page, et les animations se passent autour de lui.
- Site style "déconstruction d'une machine" avec des pièces qui s'enlèvent une par une du nettoyeur.
- Animations rapides et "snappy".
- Peu de texte : animations montrant la plupart de la déconstruction.
- Scrolling horizontal? (Animations pas obligées d'êtres à la verticale)
- Visuels flat design
---

### Autres inspirations :

### Animation 01 : 
- Objet central : peu importe comment l'utilisateur scroll, l'élément reste au centre de la page. Animations basées autour 
- [Cafetière au centre du hero de ce site](https://www.wmf-coffeemachines.com/en_com/products/fully-automatic-coffee-machines/wmf-5000-s-plus/)
---

### Animation 02 :
- Objet composé de plusieurs micro-éléments qui chacun ont des micros-animations.
- [Montage de pièces](https://www.awwwards.com/inspiration/scroll-hhhusher)
---
## PRÉPRODUCTION (Partie 01)

### Qu'est-ce que j'ai accompli depuis le dernier bloc?
J'ai fait ma section d'animations dans le storyboard et j'ai écrit la majorité du cahier de charges (section 1 - 2 - 3 partiellement, avec mes parties - 4 - 5 - 6 - 7 - 8 - 9 partiellement, avec mes parties - 10)

### Quelle a été ma principale difficulté et comment je l'ai surmontée?
Trouver des idées d'animations simples à réaliser. Je vois une idée, mais elle peut être trop ambicieuse pour la réaliser concrètement.

### Qu'est-ce que j'ai appris que je ne savais pas avant?
Les dataviz : le fait que l'on peut aller fetch de l'information d'un site et l'appliquer à notre code.

### Quelle est ma prochaine étape concrète?
Créer les assets dans illustrator pour pouvoir commencer à animer. Une fois terminé, faire la structure de base du site et animer.

### Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Aucune IA n'a été utilisée de mon côté.


## PRODUCTION ( partie 02 )

### Qu'est-ce que j'ai accompli depuis le dernier bloc? 
- J'ai préparé l'arborescence du projet. 
- J'ai trouvé mes assets pour le projet (Temporaire? Changements très possibles)
- J'ai préparé le code de base du projet (index.html + main.js + style.css)
- J'ai préparé le data.json pour accueillir nos textes et images.
- J'ai link et testé GSAP.
- J'ai fait des tests de pull request avec GitHub. 

### Quelle a été ma principale difficulté et comment je l'ai surmontée?
Tester le JSAP a été le plus difficile, puisque je n'avais jamais utilisé GSAP dans un projet auparavant.

### Qu'est-ce que j'ai appris que je ne savais pas avant?
Toute la librairie GSAP m'est nouvelle. 

### Quelle est ma prochaine étape concrète?
Commencer les animations + mise en marche de mes chapitres (animations).

### Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Aucune IA n'a été utilisée de mon côté.


## PRODUCTION ( partie 03 )

### Qu'est-ce que j'ai accompli depuis le dernier bloc? 
- J'ai complété l'animation de base de mon chapitre 02.
- J'ai animé le texte de mes chapitre 03 - 04 - 05.
- J'ai changé des animations au défilement par des animations GSAP.
- J'ai pull tout mon travail sur GitHub.

### Quelle a été ma principale difficulté et comment je l'ai surmontée?
Ma principale difficulté a été de comprendre comment les tomelines de GSAP fonctionnaient, avec leur temps, pour pouvoir animer un élément au défilement et non en secondes.

### Qu'est-ce que j'ai appris que je ne savais pas avant?
J'ai appri comment GSAP fonctionnait : de ses animations à ses extensions.

### Quelle est ma prochaine étape concrète?
- Animer les chapitres 03 - 04 - 05.
- Apprendre comment animer avec GSAP et une spritesheet.

### Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Aucune IA n'a été utilisée de mon côté.

## BETA ( partie 04 )

### Qu'est-ce que j'ai accompli depuis le dernier bloc?
ANIMATIONS :
- J'ai complété les animations GSAP du chapitre 03.
- J'ai complété les animations GSAP du chapitre 04.
- J'ai commencé les animations GSAP du chapitre 05.

CRÉATION DE CHAPITRES DYNAMIQUE :
- J'ai créé la structure JSON dans le fichier data.json.
- J'ai créé la structure de création de chapitres en JS.

COMPOSANTS VUE :
- J'ai implémenté un composant de navigation de chapitres.
- J'ai créé un widget avec l'API externe. (voir plus bas)

DATAVIZ :
- J'ai implémenté l'API externe au projet.
- J'ai créé un widget permettant d'utiliser cette API.

GITHUB :
- J'ai pull tout mon travail sur GitHub.

### Quelle a été ma principale difficulté et comment je l'ai surmontée?
Ma principale difficulté fut le manque de temps et l'implémentation JSON à HTML. J'ai passé de longues nuits à comprendre comment cela fonctionnait.

### Qu'est-ce que j'ai appris que je ne savais pas avant?
Je ne savais pas comment me servir d'une API externe pour pouvoir insérer des données. J'ai appris comment fetch ces données et commet les implémenter dans un composant Vue.

### Quelle est ma prochaine étape concrète?
- Finir les animations du chapitre 05.
- Passer au QA : m'assurer que tout fonctionne parfaitement.

### Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Aucune IA n'a été utilisée de mon côté.

## QA croisé (QA que j'ai fait du récit d'une autre équipe)

- Dépôt testé (Dépot GitHub du récit de l'autre équipe) : [Lien vers le dépot](https://github.com/lapriseml/recit-defilant-marie-lili-emmanuel)
- Récit testé (Site web live du récit de l'autre équipe) : [Lien vers le site web](https://lapriseml.github.io/recit-defilant-marie-lili-emmanuel/)
- Mon rapport de tests croisés : [(le lien de l'issue « Rapport de tests : Prénom »)](https://github.com/lapriseml/recit-defilant-marie-lili-emmanuel/issues/73)

## REMISE FINALE (partie 05)

### Qu'est-ce que j'ai accompli depuis le dernier bloc?
ANIMATIONS :
- J'ai complété les animations GSAP du chapitre 05.

MODE MOBILE :
- J'ai complété le portage mobile (positionnement + animations) du chapitre 02.
- J'ai complété le portage mobile (positionnement + animations) du chapitre 03.
- J'ai complété le portage mobile (positionnement + animations) du chapitre 04.
- J'ai complété le portage mobile (positionnement + animations) du chapitre 05.

COMPOSANTS VUE :
- J'ai créé et animé un burger menu pour les composants Vue en mode mobile.

GITHUB :
- J'ai pull tout mon travail sur GitHub.

### Quelle a été ma principale difficulté et comment je l'ai surmontée?
Ma principale difficulté fût d'adapter tout les éléments réalisés au format mobile. La plupart de mes éléments étaient codés en desktop seulement, sans penser au mobile.

### Qu'est-ce que j'ai appris que je ne savais pas avant?
J'ai appris comment utiliser GSAP de manière responsive.

### Quelle est ma prochaine étape concrète?
- Aller me coucher.

### Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?
Aucune IA n'a été utilisée de mon côté.