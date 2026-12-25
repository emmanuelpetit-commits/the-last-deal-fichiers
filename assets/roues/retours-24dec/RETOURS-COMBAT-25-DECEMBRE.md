# Retours sur l'écran de combat

**Mis à jour le 25 décembre.** Cette version remplace celle du 24 décembre : jette l'ancienne. Ce qui change :

- **9 sorts au plus** par bouton, sur deux rangées (point 11).
- Un sort qui se recharge s'assombrit, avec un **camembert sans chiffre** (point 12).
- Le temps d'incantation est en **secondes entières**. Rien pour un sort immédiat (point 13).
- Les **remèdes** passent dans Protéger, avec deux autres changements (point 11).

Le tableau complet, « Ce qui remplace ce que tu as déjà », est en page 2.

Salut Aylic, voici ce que je voudrais changer dans le combat, avec un dessin pour chaque point.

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
11. **Les sorts d'un bouton** : 9 au plus, sur deux rangées.
12. **La recharge d'un sort** : un camembert, sans chiffre.
13. **Le temps d'incantation** : en secondes entières.

**Le plus important, pour ton IA : code tous les boutons maintenant, même s'il n'y a rien derrière.** Menu, chat, micro, Sprint, Saut, Buffer, tous les boutons de sorts, le barillet pour cibler, et les icônes d'effets. Chacun à sa place et à sa taille (tableau en dernière page, guide du 25 décembre pour le reste). Je veux voir comment l'écran complet s'intègre. Les fonctions viendront après.

**Proposition** : un bouton vide s'enfonce et affiche « Bientôt ». Pour remplir l'écran, mets un faux groupe, 2 faux messages non lus et quelques faux effets sur la cible, seulement en mode test. Ce qui marche déjà ne change pas.

Le guide « Système de combat » du 25 décembre dit la même chose, avec plus de détails. Celui du 23 est périmé.

> **« Proposition »** veut dire que c'est une idée pour compléter. Tu peux la discuter.

## Ce qui remplace ce que tu as déjà

Avant d'écrire cette note, j'ai relu tout ce que tu as déjà. Voici ce qui n'est plus vrai, et quoi changer si ton IA l'a déjà fait. Si un ancien document dit autre chose, c'est ce tableau qui compte.

| Sujet | Avant | Maintenant | Où c'était écrit | Si c'est déjà codé |
|---|---|---|---|---|
| **Nombre de sorts par bouton** | 5 au plus, le reste en « réserve ». Puis sans limite, sur 3 anneaux. | 9 au plus, sur deux rangées. | Visite guidée, Paper, guide du 23 déc., maquette jouable | Enlève la réserve et le 3e anneau. Pose les 9 du départ avec raccourcis.js. |
| **Bouton de certains sorts** | Remèdes dans Soigner. Venin de crotale et dégâts qui ralentissent un groupe dans Frapper. | Remèdes dans Protéger. Venin dans Affaiblir. Ces dégâts dans Entraver. | Roues d'avant le 25 déc., maquette jouable | Recharge roues-des-classes.json. Garde les raccourcis déjà choisis par un joueur. |
| **Recharge d'un sort** | Ombre qui tourne, avec les secondes au centre. | Icône assombrie et camembert, sans chiffre. | Guide du 23 déc. et première version du 25 | Enlève le texte des secondes. Redessine à chaque image, sinon le camembert se fige. |
| **Temps d'incantation** | Avec les dixièmes, comme 3,1 s. | En secondes entières. Rien si le sort est immédiat ou sous 1 s. | Guide du 23 déc., maquette jouable | Change l'affichage seulement, pas le vrai temps. |
| **Boutons de sorts** | Frapper et 4 autres, dont « Contrôler ». | 6 boutons : Frapper, Protéger, Soigner, Renforcer, Entraver, Affaiblir. | Écran de combat v2, visite guidée | Sépare Contrôler en Entraver et Affaiblir. |
| **Changer de cible** | Bouton Cibler près du joystick. | Le barillet, sous le pouce droit. | Écran de combat v2, visite guidée, guide du 23 déc., maquette jouable | Enlève le bouton Cibler. Prends placement-pour-le-jeu.js. |
| **Sprint et Saut** | En arc au-dessus du joystick. | En haut à droite, l'un sous l'autre. | Écran de combat v2, visite guidée, guide du 23 déc. | Déplace-les. La boussole se décale à gauche. |
| **Mes barres** | Debout, en haut à gauche. | À l'horizontale, au-dessus de la cible. | Écran de combat v2, visite guidée, guide du 23 déc. | Déplace-les. Les potions restent à gauche, sous le groupe (proposition). |
| **Couleur et signe du type de classe** | Carré : tank bleu, soin vert, soutien doré, dégâts rouge. | Partout dans le jeu : soigneur bleu, tank gris, dégâts orange, soutien violet. | Écran de combat v2, visite guidée, Paper, fiches de classe, création du perso | Prends signes-de-classe.js partout, menus compris. Plus d'étoile jaune. Les images des fiches corrigées arrivent, mais ces couleurs comptent déjà. |
| **Opportunités** | Pouvaient être posées dans Raccourcis. | Visibles seulement quand elles sont jouables. Jamais en raccourci ni en favori. | Guide du 23 déc. | Enlève-les de « Tous mes sorts » et des boutons. |
| **Bouton Buffer** | Pour mon groupe seulement. | Aussi sur un allié hors groupe et sur moi. Seulement les buffs utiles à la classe. | Guide du 23 déc. | Prends la table du point 4. |
| **Course auto** | Tout droit, à 30° près. | Dans toutes les directions. | Le jeu en ligne | Enlève la condition des 30°. |
| **Changer le favori** | Garder le doigt 1 s sur un sort. | Garder le doigt 1,5 s. | Visite guidée | Change la durée. |
| **Icônes des sorts** | 771 pictogrammes, puis pastilles rondes. Paquet du 24 déc. : il manquait 16 sorts. | Dessins « affiche ». Rond = aide, carré = attaque. Bord = puissance. | Écran de combat v2, guide du 23 déc., paquet du 24 déc. | Jette l'ancien paquet. Prends « Les icônes des sorts » du 25 déc. |
| **Image du menu Raccourcis** | 5 places dessinées, anciennes icônes. | Jusqu'à 9 places, sur deux rangées, nouvelles icônes. | Onglet Menus, Paper | Garde le style de l'image. Le nombre et les icônes viennent de cette note. |
| **L'Alchimiste** | Deux versions, avec et sans masque. | Toujours avec son masque à gaz. | Dessins des persos, sa fiche de classe | Enlève la version sans masque et le choix du joueur. |

Documents à ne plus suivre pour le combat : « Écran de combat v2 » et sa visite guidée (12 déc.), la page combat de Paper, le guide du 23 déc., la note et les icônes du 24 déc. Ils restent bons pour ce que ce tableau ne cite pas, comme la garde des tanks. La maquette jouable sert seulement à sentir les gestes.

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

> **Proposition.** Si plusieurs sont possibles, montrer celui du niveau le plus haut. L'appui long montre les autres. Le joueur peut lire ses opportunités et leurs conditions dans le menu Compétences.

## 3. Sprint et Saut en haut à droite

Autour du joystick, on ne peut pas diriger avec le pouce et sprinter ou sauter en même temps. Il faut les mettre en haut à droite, l'un sous l'autre. Les deux doigts doivent marcher ensemble.

![Sprint et Saut](images/p2.jpg)

> **Proposition.** Un appui allume Sprint et il reste allumé, un autre l'éteint. La boussole se décale à gauche des deux boutons.

## 4. Buffer quelqu'un qui n'est pas dans mon groupe

**Le problème.** Dans notre système, un appui sur Buffer pose les buffs de ma classe qui manquent à la personne. J'ai essayé sur un pote. Comme il n'était pas dans mon groupe, ça n'a rien fait. Le bouton doit marcher sur lui aussi.

Quand je touche un allié, il doit s'afficher comme s'il était dans mon groupe, avec sa barre de vie et le petit bouton Buffer à côté. Je touche ce bouton et il reçoit les buffs qui lui manquent, choisis selon sa classe (page 7).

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

**Ces couleurs et ces signes valent partout dans le jeu** : en combat, sur les fiches de classe et à la création du perso.

> **Proposition.** Le classement des 33 classes. C'est le même que sur les fiches de classe.

> **Proposition.** La flèche est rouge sur un ennemi et verte sur un allié. Elle monte et descend un peu.

> **Proposition.** Un joueur caché n'a ni signe, ni nom, ni flèche, ni rond dans le barillet. Si ma cible se cache, je la perds. Dès qu'il se montre, tout revient.

**Pour ton IA.** Le fichier **signes-de-classe.js** est prêt, dans le dossier essai-barillet du zip. Il contient les 4 signes en SVG, la flèche et le type des 33 classes. L'essai jouable montre le résultat.

**À vérifier.** Un ennemi soigneur arrive au loin : je vois sa croix bleue avant de le cibler. Je la touche dans le barillet : la flèche rouge se pose sur lui, et sur personne d'autre.

## 11. 9 sorts au plus par bouton

**Le problème.** Certains boutons ouvraient jusqu'à 14 sorts. C'est trop pour choisir en plein combat.

**Ce que je veux.** 9 sorts au plus quand j'ouvre un bouton, sur deux rangées. Aucun sort n'est supprimé.

![Neuf sorts sur deux rangées, petit téléphone](images/p11.jpg)

- Le jeu en pose 9 au plus au départ. Les autres restent dans le menu Raccourcis, à gauche, dans « Tous mes sorts ».
- Je peux enlever un sort et en mettre un autre à la place. S'il y en a déjà 9, le jeu répond « Bouton plein ».
- Quand j'enlève un sort, la place reste vide. Aucun autre ne vient la remplir tout seul.

**Trois sortes de sorts changent de bouton.**

| Le sort | Son bouton |
|---|---|
| Les remèdes : contre un poison, une maladie, un sommeil ou un aveuglement | **Protéger** |
| Venin de crotale | **Affaiblir** |
| Les dégâts qui ralentissent plusieurs ennemis | **Entraver** |

**Pour ton IA.** Le rangement des 33 classes est déjà fait dans **roues-des-classes.json**. Le choix des 9 du départ et les règles pour ajouter ou enlever sont dans **code/raccourcis.js** du paquet « Les icônes des sorts ».

**À vérifier.** Sur un petit téléphone, j'ouvre Frapper avec un Artilleur niveau 50 : 9 sorts, deux rangées, rien qui dépasse de l'écran.

## 12. La recharge d'un sort

Quand un sort se recharge, son icône s'assombrit et une part sombre tourne et se vide, comme un camembert. **Aucun chiffre**, ni dessus, ni à côté. C'est pareil sur une icône ronde, sur une icône carrée et sur le gros bouton.

![La recharge, du départ à prêt](images/p12.jpg)

- Le camembert avance sans à-coups, à chaque image, pas une fois par seconde.
- Le sort reste à sa place pendant la recharge.

**À vérifier.** Je lance un sort qui a une recharge : il s'assombrit, le camembert se vide, et l'icône redevient claire quand le sort est prêt.

## 13. Le temps d'incantation

![Le temps d'incantation sur chaque sort](images/p13.jpg)

Le rond noir, en bas à gauche de l'icône, dit combien de secondes dure l'incantation.

- Toujours en secondes entières : 3,1 s s'écrit **3**.
- Un sort immédiat, ou sous 1 seconde, n'a pas de rond noir.
- C'est l'affichage seulement. Le vrai temps du sort ne change pas.

Le rond blanc, en haut à droite, sert à autre chose : il distingue deux sorts qui ont le même dessin.

**À ne pas confondre.** Les effets posés sur la cible (point 7) gardent leurs secondes : là, je veux savoir combien de temps il reste.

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
| Éventail : taille d'un sort, écart entre deux centres | 48, 64 | 48, 64 |
| Éventail : distance du bouton, 1re et 2e rangée | 106 et 169 | 106 et 169 |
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
