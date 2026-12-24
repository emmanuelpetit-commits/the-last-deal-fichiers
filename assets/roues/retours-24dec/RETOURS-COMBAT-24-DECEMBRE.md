# Retours du 24 décembre sur l'écran de combat

Cette version remplace celle envoyée le 24 décembre. Une seule chose a changé : le signe du soutien est maintenant un drapeau violet.

Salut Aylic, j'ai joué avec le nouveau système de combat. Voici ce que je voudrais changer, avec un dessin pour chaque point. Les numéros sont les mêmes partout.

![Tous les points numérotés sur le jeu](images/p0.jpg)

1. **Cibler** : avec le pouce droit, sans lâcher le joystick.
2. **Opportunités** : visibles seulement quand elles sont jouables.
3. **Sprint et Saut** : en haut à droite.
4. **Allié hors groupe** : je le touche, son bouton Buffer apparaît, et lui donne les buffs utiles à sa classe. Ça marche aussi sur moi.
5. **Mes barres** vie, mana, endurance : à l'horizontale, au-dessus de la cible.
6. **Le chat** : il manque sur l'écran de combat.
7. **Effets et buffs de la cible** : en petites icônes sous sa barre.
8. **Le compteur du haut** : l'écrire « Points de renom ».
9. **Course auto** : dans toutes les directions, pas seulement tout droit.
10. **Un signe par type de classe** au-dessus de chaque joueur et dans le barillet, et une flèche sur ma cible.

**Le plus important, pour ton IA : code tous les boutons maintenant, même s'il n'y a rien derrière.** Menu, chat, micro, Sprint, Saut, Buffer, tous les boutons de sorts, le barillet pour cibler, et les icônes d'effets. Chacun à sa place et à sa taille (tableau en dernière page, guide du 23 décembre pour le reste). Je veux voir comment l'écran complet s'intègre. Les fonctions viendront après.

**Proposition** : un bouton vide s'enfonce et affiche « Bientôt ». Pour remplir l'écran, mets un faux groupe, 2 faux messages non lus et quelques faux effets sur la cible, seulement en mode test. Ce qui marche déjà ne change pas.

Quand cette note contredit le guide du 23 décembre, c'est la note qui compte.

> **« Proposition »** veut dire que c'est une idée pour compléter. Tu peux la discuter.

## 1. Cibler sans lâcher le joystick

**Le problème.** Le bouton Cibler est à gauche, sous le pouce qui dirige. On ne peut pas bouger et changer de cible en même temps.

**La solution : le barillet.** Le bouton Cibler disparaît. À la place, un croissant collé au gros bouton, sous le pouce droit. Il montre un signe par ennemi, rangés de gauche à droite comme à l'écran. Le signe dit son type de classe (point 10). Le rond de ma cible devient un viseur.

![Le barillet](images/pg2.jpg)

![Le barillet, les gestes](images/pg1.jpg)

| Geste | Ce qui se passe |
|---|---|
| **Appui court** | Sur un signe : cet ennemi. Si je retouche au même endroit : le suivant, du plus proche au plus loin, jusqu'à 30 m. |
| **Glisser** | L'ennemi d'à côté, à droite ou à gauche. Un cran tous les 17° autour du gros bouton, sans lever le doigt. Petite vibration à chaque cran si possible. |
| **Appui long** (320 ms) | Verrouille la cible. Un autre appui long la libère. Verrouillée, elle ne change jamais. |

- Le barillet est là pour toutes les classes. Si le gros bouton est Soigner, il se colle à Soigner.
- 6 ronds au plus : les 6 ennemis visibles les plus proches.
- Si ma cible sort de l'écran, son rond va au bout du croissant, du côté où elle est.
- Il se cache quand un éventail de sorts est ouvert.
- Les boutons ronds passent devant lui : si le doigt est sur un bouton, c'est le bouton qui répond.
- Toucher un ennemi directement marche toujours. Un allié se choisit dans le groupe ou en le touchant.

**À vérifier.** Je garde le joystick poussé. Je touche la croix bleue : le soigneur est ciblé. J'appuie trois fois au même endroit : trois ennemis différents. Je glisse : l'ennemi d'à côté. Le perso ne s'arrête jamais de courir.

## 2. Les opportunités

Une opportunité n'apparaît à l'écran que quand elle est jouable, donc quand ses conditions sont remplies. C'est pour ça qu'on ne peut la mettre ni en favori, ni en raccourci.

![Une opportunité](images/p1.jpg)

**À corriger dans le guide, partie 10.** Il disait : si plusieurs coups sont possibles, montrer « celui que le joueur a mis en premier dans Raccourcis ». C'est faux, il n'y est jamais.

> **Proposition.** Si plusieurs sont possibles, montrer celui du niveau le plus haut. L'appui long montre les autres. Le joueur peut lire ses opportunités et leurs conditions dans le menu Compétences.

## 3. Sprint et Saut en haut à droite

Autour du joystick, on ne peut pas diriger avec le pouce et sprinter ou sauter en même temps. Il faut les mettre en haut à droite, l'un sous l'autre. Les deux doigts doivent marcher ensemble.

![Sprint et Saut](images/p2.jpg)

> **Proposition.** Un appui allume Sprint et il reste allumé, un autre l'éteint. La boussole se décale à gauche des deux boutons.

## 4. Buffer quelqu'un qui n'est pas dans mon groupe

**Le problème.** Dans notre système, un appui sur Buffer pose les buffs de ma classe qui manquent à la personne. J'ai essayé sur un pote. Comme il n'était pas dans mon groupe, ça n'a rien fait. Le bouton doit marcher sur lui aussi.

Quand je touche un allié, il doit s'afficher comme s'il était dans mon groupe, avec sa barre de vie et le petit bouton Buffer à côté. Je touche ce bouton et il reçoit les buffs qui lui manquent, choisis selon sa classe (page 6).

![Buffer un allié hors groupe](images/p3.jpg)

- Son bouton Buffer ne buffe que lui, avec les mêmes règles que pour le groupe.
- Mes soins partent aussi sur lui tant qu'il est ma cible.
- Un sort qui vise « le groupe » ne touche toujours que le groupe.
- Ça peut se coder sans attendre les groupes : il faut juste une cible alliée.

> **Proposition.** Une seule ligne de ce type à la fois. Elle reste tant qu'il est ma cible. Avec un groupe, elle se place dessous.

## 4. Me buffer moi-même

Le bouton Buffer doit aussi marcher sur moi. Je me touche, et s'il me manque des buffs, mon bouton Buffer apparaît, comme pour un allié. J'appuie et je les reçois.

![Me buffer moi-même](images/p3c.jpg)

- Je reçois trois sortes de buffs : ceux que je ne peux poser que sur moi, ceux de groupe, et ceux d'allié utiles à ma classe.
- Pas besoin d'être dans un groupe.
- Mêmes règles que pour un allié : d'un coup hors zone de combat entre joueurs, un par un en zone, et la magie est payée.
- Un buff que j'ai déjà, aussi fort ou plus fort, n'est pas reposé.
- 13 classes n'ont aucun buff long. Chez elles, pas de bouton Buffer sur soi.

**À vérifier.** Seul, sans aucun buff : Le Sourcier s'en pose 3, un Chirurgien 13, un Bûcheron 1.

> **Proposition.** Pour me toucher : mon perso, ou mes barres en bas. L'ennemi que j'ai ciblé reste ciblé.

## 4. Le bouton Buffer choisit selon la classe

Le bouton regarde la classe de la personne que je touche. Il lui donne d'un seul appui les buffs qui lui servent, et rien d'autre. Un mage reçoit de l'acuité, pas de la constitution. Un Protecteur, c'est l'inverse.

![Buffer selon la classe](images/p3b.jpg)

| Classe touchée | Il lui donne, dans cet ordre | Il ne lui donne jamais |
|---|---|---|
| **Mages** : Ingénieur, L'Alchimiste, L'Occultiste, Artilleur, Le Feu-Follet, Le Sourcier, Cartomancien, Fossoyeur, La Mèche | acuité, dextérité, dextérité et rapidité, récup. de magie, armure +, armure, récup. de vie | constitution, force, force et constitution, vitesse d'attaque, dégâts ajoutés, épines, récup. d'endurance |
| **Soigneurs** : Chirurgien, Guérisseur, Le Doc, Le Contrebandier | dextérité, dextérité et rapidité, récup. de magie, constitution, armure +, armure, force et constitution, récup. de vie | acuité, force, vitesse d'attaque, dégâts ajoutés, épines, récup. d'endurance |
| **Soigneurs qui frappent** : Conteur, Le Protecteur, Brancardier* | force et constitution, constitution, dextérité et rapidité, dextérité, force, récup. de magie, vitesse d'attaque, puis le reste | acuité |
| **Combattants** : Cuirassier, Porte-Étendard, Le Duelliste, L'Agent, Le Lame-Double, Gardien du Gué, Cogneur, Enragé, Coupe-Gorge | force et constitution, constitution, force, dextérité et rapidité, dextérité, vitesse d'attaque, armure +, armure, puis le reste | acuité, récup. de magie |
| **Combattants avec des sorts** : Le Crieur, La Nuit, Bûcheron, Le Saboteur, Le Gueulard | comme les combattants, avec la récup. de magie après l'armure | acuité |
| **Tireurs** : Le Fusilier, Le Pisteur, Chasseur de primes | dextérité et rapidité, dextérité, constitution, dégâts ajoutés, armure +, armure, puis le reste | acuité, vitesse d'attaque, épines, récup. de magie |

\* Le Brancardier frappe au bâton, qui dépend de la dextérité : jamais de force pour lui.

- Les buffs simples et les doubles s'ajoutent : force, plus « force et constitution ».
- S'il a déjà le même buff, aussi fort ou plus fort, on ne le repose pas.
- Hors zone de combat entre joueurs, tout part d'un coup. En zone, les sorts s'incantent un par un.

> **Proposition.** L'ordre de pose et le partage par classe. Dis-moi si l'acuité sert aussi aux soigneurs dans ton moteur.

## 5. Vie, mana et endurance à l'horizontale

Les trois barres quittent le haut à gauche. Elles passent en longueur, juste au-dessus de la barre de la cible.

![Mes barres](images/p4.jpg)

## 6. Le chat

Il manque sur l'écran de combat. En haut à gauche, dans l'ordre : le menu, la bulle de chat avec le nombre de messages non lus, puis le micro. **Mets déjà ces boutons, même vides.** Les écrans complets sont déjà sur ta page, dans « Chat et Ma Bande ».

![Le chat](images/p5.jpg)

> **Proposition.** L'aperçu se ferme seul après 8 secondes sans message, et se cache quand j'ouvre un éventail de sorts.

## 7. Les effets et les buffs de la cible

Quand je cible quelqu'un, je dois voir ce qu'il porte : poison, endormi, ralenti, et aussi ses buffs. Les icônes sont les définitives : elles sont dans le paquet « Les icônes des sorts », dossier **effets**.

![Les effets de la cible](images/p6.jpg)

> **Proposition.** Buffs à gauche en vert, effets négatifs à droite en rouge avec les secondes. 7 icônes au plus, puis « +3 ». Toucher la barre ouvre la liste complète.

## 8. Points de renom

En haut à gauche, le compteur est encore en anglais. Il faut écrire « Points de renom ».

## 9. La course auto dans toutes les directions

**Le problème.** La course auto s'enclenche seulement quand je vais tout droit. Si je pousse le joystick en arrière, sur le côté ou en diagonale, rien ne se passe.

**Ce que je veux.** Qu'elle s'enclenche depuis n'importe quelle direction du joystick.

![La course auto dans toutes les directions](images/p9.jpg)

Le geste ne change pas : je pousse le joystick, je garde 3 secondes, l'anneau se remplit, je lâche et le perso continue dans cette direction. Je retouche le joystick, il s'arrête.

**Pour ton IA.** Dans le jeu en ligne, la course auto demande que le joystick soit poussé à 80 % et à moins de 30° du tout droit. Il faut enlever la condition des 30° et garder les 80 %. La direction gardée est déjà enregistrée, elle sert telle quelle.

> **Proposition.** En combat, on tourne souvent plus de 3 secondes sans lâcher. Pour ne pas lancer la course auto par erreur, le compte repart de zéro si la direction change de plus de 30° pendant que l'anneau se remplit.

**À vérifier.** Je l'enclenche dans les 8 directions : devant, derrière, à gauche, à droite et les 4 diagonales. À chaque fois, je lâche et le perso garde la bonne direction. Je retouche le joystick, il s'arrête tout de suite.

## 10. Un signe par type de classe

**Ce que je veux.** Un petit signe au-dessus de chaque joueur montre son type de classe. Je sais qui je vais cibler avant de le faire. Le même signe est sur son rond du barillet : si je veux taper un soigneur, je touche la croix bleue tout de suite.

Et quand je cible quelqu'un, une petite flèche rouge au-dessus de lui montre que c'est lui.

![Les quatre signes](images/p10l.jpg)

![Un signe par type de classe](images/p10.jpg)

- Le signe reste visible de loin : jamais plus petit que 14 px.
- Chaque type a sa forme et sa couleur, pour rester lisible en tout petit et pour les daltoniens.
- Le même signe remplace le petit carré de rôle dans la liste du groupe.

## 10. Les 33 classes par type

| Type | Signe | Classes |
|---|---|---|
| **Soigneur** (5) | croix blanche, rond bleu | Chirurgien, Brancardier, Guérisseur, Le Doc, Le Contrebandier |
| **Tank** (5) | bouclier gris acier | Cuirassier, Porte-Étendard, Gardien du Gué, Cogneur, Le Saboteur |
| **Soutien** (4) | drapeau violet | Le Crieur, Conteur, Le Protecteur, Le Gueulard |
| **Dégâts** (19) | losange orange | Ingénieur, L'Alchimiste, L'Occultiste, Artilleur, L'Agent, Le Fusilier, Le Duelliste, Le Feu-Follet, Le Sourcier, La Nuit, Le Pisteur, Cartomancien, Bûcheron, Le Lame-Double, Chasseur de primes, Fossoyeur, La Mèche, Coupe-Gorge, Enragé |

> **Proposition.** Le type « tank », les formes, les couleurs sauf le bleu du soigneur, et ce classement. C'est le même que sur les fiches de classe.

> **Proposition.** La flèche est rouge sur un ennemi et verte sur un allié. Elle monte et descend un peu.

> **Proposition.** Un joueur caché n'a ni signe, ni nom, ni flèche, ni rond dans le barillet. Si ma cible se cache, je la perds. Dès qu'il se montre, tout revient.

**Pour ton IA.** Le fichier **signes-de-classe.js** est prêt, dans le dossier essai-barillet du zip. Il contient les 4 signes en SVG, la flèche et le type des 33 classes. L'essai jouable montre le résultat.

**À vérifier.** Un ennemi soigneur arrive au loin : je vois sa croix bleue avant de le cibler. Je la touche dans le barillet : la flèche rouge se pose sur lui, et sur personne d'autre.

## Les tailles pour ton IA

En px, vérifiées sur le plus petit écran. Ajoute les marges de sécurité du téléphone. Ce sont des propositions.

| Élément | 667 × 375 | 932 × 430 |
|---|---|---|
| Barillet : rayon au milieu, épaisseur (depuis le centre du gros bouton) | 69,5 et 30 | 76 et 33 |
| Barillet : angles, du bas gauche au haut | 164° à 262° | 164° à 262° |
| Barillet : zone touchable, rayon et angles | 45 à 96, 150° à 276° | 50 à 106, 150° à 276° |
| Barillet : signe d'un ennemi, rond de la cible | 18 et 28 | 20 et 31 |
| Signe au-dessus d'un joueur, flèche de cible : largeur | 18 et 20 | 20 et 22 |
| Sprint et Saut, diamètre | 48 | 53 |
| Centre de Sprint, depuis la droite et le haut | 40 et 44 | 44 et 48 |
| Centre de Saut, depuis la droite et le haut | 40 et 102 | 44 et 112 |
| Boussole : place libre à partir du bord droit | 76 | 84 |
| Ligne de l'allié hors groupe : largeur, hauteur | 118, 23 | 130, 25 |
| Son bouton Buffer : diamètre, zone touchable | 34, 44 | 37, 48 |
| Mes trois barres : largeur, hauteur, distance au bas | 184, 33, 60 | 202, 36, 66 |
| Épaisseur : vie, mana, endurance | 10, 6, 6 | 11, 7, 7 |
| Bloc de la cible avec ses effets : largeur, hauteur, distance au bas | 184, 49, 8 | 202, 54, 9 |
| Icône d'effet : côté, écart | 21,5 et 2 | 24 et 2 |
| Barre d'incantation : distance au bas | 97 | 107 |
| Menu, bulle, micro : largeur, hauteur, écart | 34, 27, 6 | 37, 30, 7 |
| Liste du groupe : distance au haut | 36 | 40 |
| Aperçu du chat : largeur, distance à droite et en haut | 292, 76, 32 | 321, 84, 35 |
| Chat grand ouvert : largeur | 300 | 330 |
