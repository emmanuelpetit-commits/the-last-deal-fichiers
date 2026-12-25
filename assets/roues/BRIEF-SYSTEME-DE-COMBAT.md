# Le système de combat de The Last Deal, de A à Z

Brief pour l'IA qui code le jeu. Version du 25 décembre 2026.
Il contient tous les « Retours du 24 décembre ». Il remplace le guide du 23 décembre, le brief UX du 22 décembre et tout document plus ancien sur le combat. En cas de contradiction, c'est celui-ci qui compte.

Nouveau dans cette version : une recharge est un camembert sans chiffre, les temps d'incantation s'écrivent en secondes entières, et un bouton ouvre 9 sorts au plus, sur deux rangées (parties 5, 6 et 7).

Tu n'as pas besoin de connaître le projet pour t'en servir. Lis tout une fois, regarde les captures, puis suis l'ordre de travail de la partie 13. Tes 21 questions sur les boutons ont leur réponse en partie 18.

**Les captures** montrent l'interface à coder. Le décor et les personnages en blocs sont un fond d'exemple. Le disque blanc est le doigt du joueur.

**Trois étiquettes**
- Sans étiquette : décidé par Emmanuel. À faire tel quel.
- **[PROPOSITION]** : notre suggestion, pas encore validée. Code-la de façon facile à changer.
- **[OUVERT]** : pas décidé. Ne l'invente pas, voir la partie 15.

## 0. Ce qui remplace ce que tu as déjà

Avant d'écrire ce guide, j'ai relu tout ce que tu as déjà. Voici ce qui n'est plus vrai, et quoi changer si ton IA l'a déjà fait. Si un ancien document dit autre chose, c'est ce tableau qui compte.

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
| **Bouton Buffer** | Pour mon groupe seulement. | Aussi sur un allié hors groupe et sur moi. Seulement les buffs utiles à la classe. | Guide du 23 déc. | Prends la table de la partie 8. |
| **Course auto** | Tout droit, à 30° près. | Dans toutes les directions. | Le jeu en ligne | Enlève la condition des 30°. |
| **Changer le favori** | Garder le doigt 1 s sur un sort. | Garder le doigt 1,5 s. | Visite guidée | Change la durée. |
| **Icônes des sorts** | 771 pictogrammes, puis pastilles rondes. Paquet du 24 déc. : il manquait 16 sorts. | Dessins « affiche ». Rond = aide, carré = attaque. Bord = puissance. | Écran de combat v2, guide du 23 déc., paquet du 24 déc. | Jette l'ancien paquet. Prends « Les icônes des sorts » du 25 déc. |
| **Image du menu Raccourcis** | 5 places dessinées, anciennes icônes. | Jusqu'à 9 places, sur deux rangées, nouvelles icônes. | Onglet Menus, Paper | Garde le style de l'image. Le nombre et les icônes viennent de ce guide. |
| **L'Alchimiste** | Deux versions, avec et sans masque. | Toujours avec son masque à gaz. | Dessins des persos, sa fiche de classe | Enlève la version sans masque et le choix du joueur. |

Documents à ne plus suivre pour le combat : « Écran de combat v2 » et sa visite guidée (12 déc.), la page combat de Paper, le guide du 23 déc., la note et les icônes du 24 déc. Ils restent bons pour ce que ce tableau ne cite pas, comme la garde des tanks. La maquette jouable sert seulement à sentir les gestes.

---

## 1. Le jeu en dix lignes

The Last Deal est un jeu en ligne à plusieurs dans un Far West imaginaire, joué sur téléphone tenu couché, à deux pouces. Il est codé en three.js, l'interface est une couche HTML/CSS posée sur la 3D.

Trois maisons s'affrontent : La Compagnie, The River et Les Bannis. Il y a 33 classes. On joue en groupe de 8 au plus, soi compris.

Chaque classe a ses sorts et ses coups d'arme : 545 sorts et 1 055 coups en tout. Une classe de soigneur peut avoir plus de 30 sorts. Tout le problème est là : **donner accès à tous ces sorts avec deux pouces et un petit écran, sans rien retirer au jeu**.

La réponse tient en une phrase : **six gros boutons rangés par effet, un appui court pour le sort favori, un appui long pour choisir parmi les autres, 9 au plus par bouton.**

## 2. La règle qui passe avant toutes les autres

**L'interface ne change jamais l'équilibrage.** Elle change la façon de déclencher une action, jamais son résultat.

Interdit :
- retirer un sort, un coup ou une capacité à une classe ;
- fusionner deux sorts différents ;
- changer un temps d'incantation, une recharge, un coût, une portée, une durée, un rayon, des dégâts ou un soin ;
- changer les règles d'interruption, de ligne de vue, d'immunité ou de résistance ;
- lancer un sort que le joueur n'a pas demandé.

Une seule exception, voulue : les buffs hors zone de combat entre joueurs (partie 8).

Les chiffres sont ceux de ton moteur. Ce brief et les fichiers des roues disent où vont les sorts et comment on les lance. Si un chiffre diffère, garde celui du moteur et signale l'écart.

**Quand tu hésites**, demande-toi si ta solution fait gagner du temps, de la magie ou de la portée au joueur. Si oui, elle est refusée.

## 3. Comment marche un combat

1. **Je choisis une cible** : je la touche, ou je passe d'un ennemi à l'autre avec le barillet, sous le pouce droit.
2. **J'active le mode attaque** si je me bats à l'arme. Mon personnage frappe alors seul, au rythme de son arme, tant que la cible est à portée.
3. **J'appuie sur un des six boutons** pour lancer un sort ou un coup spécial.
4. **Si le sort a un temps d'incantation, je reste immobile** jusqu'à la fin. Bouger l'annule. Un coup reçu dans la première moitié le coupe.
5. **Je paie le coût** : magie pour les sorts, endurance pour les coups. La recharge démarre.
6. **Quand une occasion s'ouvre** (je viens de parer, je suis dans son dos), un coup spécial apparaît quelques instants. À moi d'appuyer.
7. **Je surveille mon groupe** en haut à gauche : les barres de vie, les effets reçus, les morts.

### Lancer un sort, étape par étape

```
demander(sort) :
  si sort en recharge              -> refus "recharge"
  si je suis étourdi ou endormi    -> refus "empeche"
  si magie ou endurance < coût     -> refus "cout"
  cible = choisirCible(sort)       -> refus "cible" si aucune
  si cible hors portée ou cachée   -> refus "portee" ou "vue"
  si sort.incantation > 0 :
      si je bouge                  -> refus "bouge"        (voir partie 15)
      si j'incante déjà            -> ignoré, sans message
      debut = maintenant ; afficher la barre d'incantation
      pendant l'incantation :
          si je bouge              -> annulé
          si étourdi ou endormi    -> annulé
          si je reçois un coup ET (maintenant - debut) < incantation / 2 -> coupé
      à la fin : revérifier cible, portée, vue
  appliquer(sort) ; payer le coût ; lancer la recharge
```

Ce schéma explique le déroulé. Si ton moteur vérifie déjà ces points, ou paie le coût à un autre moment, **garde ton moteur** et branche l'interface dessus.


![Lancer le sort favori, en 4 étapes](guide-combat/captures/A-appui-court.png)

### L'interruption

- Coup reçu **avant la moitié** de l'incantation : le sort est coupé.
- Coup reçu **après la moitié** : le sort part.
- Exemple : un sort de 3 s peut être coupé pendant la première 1,5 s.


![Coup reçu avant ou après la moitié, et annulation en bougeant](guide-combat/captures/D-interruption.png)

### Le mode attaque (les coups auto)

- C'est un interrupteur : le joueur l'allume et l'éteint lui-même.
- Allumé : l'attaque de base se répète seule, à la vitesse de l'arme.
- Éteint : **aucun coup ne part**, même collé à un ennemi ciblé. C'est ce qui permet à un lanceur de sorts d'incanter au contact.
- **[PROPOSITION]** Un petit bouton « épées » dans l'arc du joystick, entouré d'or quand il est allumé. Le jeu ne le rallume jamais seul.


![Le mode attaque éteint, allumé, à portée, hors de portée](guide-combat/captures/E-coups-auto.png)

## 4. L'écran de combat

Le Sourcier, 932 × 430 :

![Écran de combat du Sourcier, 932 × 430](guide-combat/captures/03-ecran-sourcier.png)

Le même sur le plus petit écran, 667 × 375 :

![Écran de combat du Sourcier, 667 × 375](guide-combat/captures/04-ecran-sourcier-667x375.png)

L'écran le plus chargé, avec furtivité, familier et groupe de 8 : `ecran-combat-6-boutons.webp`. Elle est plus ancienne : elle n'a ni le barillet, ni les signes, ni la nouvelle place de Sprint, Saut et mes barres. En cas de différence de place ou de taille, ce sont les captures du guide qui comptent.

Tout doit tenir et se jouer sur **667 × 375 points** (iPhone SE couché), encoches comprises. Le centre reste libre.

| Zone | Ce qu'on y met |
|---|---|
| Haut gauche | Le menu, **la bulle du chat, le micro**, puis dessous la liste du groupe : 7 alliés au plus, en 2 colonnes. Je ne suis pas dans la liste. |
| Sous le groupe | La ligne du familier s'il y en a un, et le rond « Buffer ». |
| Gauche, sous le groupe | Mes 2 potions, puis mes effets. **[PROPOSITION]** |
| Bas gauche | Le joystick. En arc autour : Geste éclair (si la classe l'a), mode attaque, et Se cacher pour les classes furtives. |
| Bas centre | Mon incantation (barre orange, nom du sort), dessous **mes trois barres couchées : vie, magie, endurance**, et tout en bas la ligne de la cible. |
| Bas droite | **Les six boutons d'action**, et **le barillet** pour cibler, collé au plus gros. |
| Haut droite | **Sprint, et Saut juste dessous.** La boussole et la mission se décalent à leur gauche. |

**Sprint et Saut sont en haut à droite.** Le pouce gauche est pris par le joystick : autour de lui, on ne peut pas diriger et sprinter ou sauter en même temps. À droite, l'autre pouce s'en charge.
- Les deux doigts marchent ensemble : toucher Sprint ou Saut ne coupe jamais le joystick.
- **[PROPOSITION]** Un appui allume Sprint, un autre l'éteint, sans garder le doigt dessus. Allumé, il a le double trait doré.
- La durée, le coût et les effets de Sprint et de Saut restent ceux du moteur.
- Quand un éventail est ouvert, ils pâlissent et ne répondent plus.

![Courir et sauter en dirigeant](guide-combat/captures/M-sprint-saut.png)

**La course auto s'enclenche dans toutes les directions du joystick** : devant, derrière, sur les côtés, en diagonale. Aujourd'hui elle ne marche que tout droit, à 30° près : enlève cette condition. Le geste ne change pas : je pousse, je garde 3 secondes, je lâche et le perso continue. Je retouche le joystick, il s'arrête.
- **[PROPOSITION]** Pendant que l'anneau se remplit, le compte repart de zéro si la direction change de plus de 30°.

![La course auto dans toutes les directions](guide-combat/captures/R-course-auto.jpg)

**La cible** : son nom, sa barre de vie, sa distance, et dessous une rangée de petites icônes pour ses effets. Une barre violette s'ajoute seulement quand elle incante.

![Les effets et les buffs de la cible](guide-combat/captures/P-effets-cible.png)

- **Ses buffs à gauche, bord vert. Ses effets négatifs à droite, bord rouge**, avec les secondes restantes. Même sens que dans la liste du groupe.
- Pareil pour un ennemi et pour un allié.
- **[PROPOSITION]** 7 cases au plus. Les effets négatifs en ont 4 garanties, les buffs 3, et une case libre d'un côté sert à l'autre. Au-delà, la dernière case devient « +3 ». Calcul prêt : `partagerEffets`.
- **[PROPOSITION]** L'ordre des négatifs : étourdi, endormi, immobilisé, ralenti, puis poison et saignement, puis le reste.
- **[PROPOSITION]** Toucher la barre de la cible ouvre la liste complète, avec les noms et les temps. Les icônes seules ne sont pas cliquables.
- Sans effet, la rangée disparaît, et rien d'autre ne bouge.
- Les effets que je peux voir sur un ennemi sont ceux que ton moteur envoie.
- **Les icônes d'effets sont définitives** : dossier `effets/` du paquet « Les icônes des sorts ».

**Mes barres** sont à l'horizontale, l'une sous l'autre, juste au-dessus de la ligne de la cible : ma vie et celle de ma cible se lisent d'un seul coup d'œil. Vie en vert et plus épaisse, magie en bleu, endurance en jaune. Elles restent à la même place quand je n'ai pas de cible.

### Un signe par type de classe

**Un petit signe au-dessus de chaque joueur montre son type de classe.** On sait qui on va cibler avant de le faire. Le même signe est sur son rond du barillet et devant son nom dans la liste du groupe.

**Quand je cible quelqu'un, une petite flèche rouge au-dessus de lui montre que c'est lui.**

![Les quatre signes](guide-combat/captures/T-legende.png)

![Voir, toucher, cibler](guide-combat/captures/T-signes.png)

| Type | Signe | Classes |
|---|---|---|
| **Soigneur** (5) | croix blanche, rond bleu | Chirurgien, Brancardier, Guérisseur, Le Doc, Le Contrebandier |
| **Tank** (5) | bouclier gris acier | Cuirassier, Porte-Étendard, Gardien du Gué, Cogneur, Le Saboteur |
| **Soutien** (4) | drapeau violet | Le Crieur, Conteur, Le Protecteur, Le Gueulard |
| **Dégâts** (19) | losange orange | Ingénieur, L'Alchimiste, L'Occultiste, Artilleur, L'Agent, Le Fusilier, Le Duelliste, Le Feu-Follet, Le Sourcier, La Nuit, Le Pisteur, Cartomancien, Bûcheron, Le Lame-Double, Chasseur de primes, Fossoyeur, La Mèche, Coupe-Gorge, Enragé |

- Tout est prêt dans `guide-combat/code/signes-de-classe.js` : les signes en SVG, la flèche, et le type des 33 classes.
- Chaque type a sa forme et sa couleur, pour rester lisible en tout petit et pour les daltoniens. Jamais plus petit que 14 px, même de loin.
- **Ces couleurs et ces signes valent partout dans le jeu** : en combat, sur les fiches de classe et à la création du perso.
- **[PROPOSITION]** Le classement des 33 classes. C'est le même que sur les fiches de classe.
- **[PROPOSITION]** La flèche est rouge sur un ennemi et verte sur un allié. Elle monte et descend un peu.
- **[PROPOSITION]** Un joueur caché n'a ni signe, ni nom, ni flèche, ni rond dans le barillet. Si ma cible se cache, je la perds.

**Quand je suis caché** : bords de l'écran violets, personnage à moitié transparent, badge « FURTIF » en haut au centre.

### Le chat

![Le chat fermé, en aperçu, grand ouvert](guide-combat/captures/O-chat.png)

- **Fermé** : une bulle à côté du menu, avec le nombre de messages non lus. À sa droite, le micro : vert quand je suis dans le vocal, barré quand il est coupé.
- **Aperçu** : un appui sur la bulle. Un bandeau à moitié transparent montre les 3 derniers messages des autres, 3 réponses toutes prêtes (OK !, Aide-moi, J'arrive), le micro à garder appuyé pour parler, le clavier et agrandir. Le combat reste jouable.
- **Grand ouvert** : le clavier ou la flèche. Le panneau prend la gauche, par-dessus le groupe et le joystick. Mes barres et la cible se rangent à sa droite, les boutons d'action restent jouables. La croix referme.
- Les canaux : Tout, Groupe (bleu), Bande (vert), Maison (rouge), Privé (violet).
- **[PROPOSITION]** L'aperçu se ferme seul après 8 s sans nouveau message. Il se cache aussi quand j'ouvre un éventail.
- Les écrans complets, avec les filtres et l'onglet Bande, sont déjà sur ta page depuis le 12 décembre, dans « Chat et Ma Bande ». Pour la place des éléments, ce sont ces nouvelles captures qui comptent.

| Mesure | 667 × 375 | 932 × 430 |
|---|---|---|
| Menu, bulle, micro : largeur, hauteur, écart | 34, 27, 6 | 37, 30, 7 |
| Liste du groupe : distance au haut | 36 | 40 |
| Aperçu : largeur, distance au bord droit et au haut | 292, 76 et 32 | 321, 84 et 35 |
| Grand ouvert : largeur | 300 | 330 |

## 5. Les six boutons

| Bouton | Couleur | Icône | Ce qu'il contient |
|---|---|---|---|
| **Frapper** | rouge | deux revolvers croisés | dégâts, poisons, coups d'arme sans condition |
| **Protéger** | bleu | bouclier | armures, résistances, bulles posées en combat, et ce qui débarrasse un allié d'un mal : poison, maladie, sommeil, aveuglement |
| **Soigner** | vert | fiole à croix | les soins, sur un allié ou sur le groupe |
| **Renforcer** | doré | étoile | vitesse, force, régénération lancées en combat |
| **Entraver** | turquoise | lasso | endormir, étourdir, ralentir, clouer au sol, provoquer, dégâts qui ralentissent plusieurs ennemis |
| **Affaiblir** | violet | bouclier brisé | baisser la force, l'armure, les résistances, la vitesse d'attaque, venin posé sur la lame |

Règles :
- **Mêmes couleurs, mêmes icônes et même ordre pour toutes les classes.** Le joueur qui change de classe retrouve ses boutons.
- **Une classe n'affiche que les boutons qu'elle remplit.** Jamais de bouton gris. Le Cuirassier n'a que Frapper, L'Alchimiste a les six.
- Le bouton principal de la classe est plus gros et dans le coin, sous le pouce : Soigner si la classe a plus de soins que de dégâts, sinon Frapper. **[PROPOSITION]** Les autres l'entourent en arc.
- Petit rond en haut à droite de chaque bouton : l'icône du sort favori.
- La recharge du favori s'affiche sur le bouton : il s'assombrit, et une part plus sombre tourne et se vide comme un camembert. Aucun chiffre.
- Pas de mot sous les gros boutons en combat. Le nom s'affiche dans le menu Raccourcis.

### Tailles et places

**[PROPOSITION]** Mesures vérifiées sur 667 × 375, 736 × 414, 844 × 390 et 932 × 430 : jamais deux boutons qui se touchent, ni un éventail qui sort de l'écran, avec 9 sorts, sur deux rangées au plus, à chaque place de bouton.

![Mesures en px sur un écran de 932 × 430](guide-combat/captures/06-mesures.png)

Une seule échelle `e` pour tout : **1** si l'écran fait moins de 400 px de haut, **1,1** sinon.

| Élément | 667 × 375 | 932 × 430 |
|---|---|---|
| Bouton principal, diamètre | 84 | 92 |
| Son centre, depuis le bord droit et le bas | 62 et 60 | 68 et 66 |
| Les autres boutons, diamètre | 56 | 62 |
| Places 1 à 4 : distance au centre du principal | 124 | 136 |
| Barillet : rayon au milieu, épaisseur | 69,5 et 30 | 76 et 33 |
| Barillet : du bas gauche au haut | 164° à 262° | 164° à 262° |
| Barillet : zone touchable, distance au centre du principal | 45 à 96 | 50 à 106 |
| Barillet : signe d'un ennemi, rond de la cible | 18 et 28 | 20 et 31 |
| Signe au-dessus d'un joueur, flèche de cible : largeur | 18 et 20 | 20 et 22 |
| Places 1 à 4 : angles (180° = à gauche, 270° = en haut) | 175°, 209°, 243°, 277° | idem |
| Place 5 : distance et angle | 188 à 226° | 207 à 226° |
| Vide minimum entre deux boutons | 16 | 18 |
| Petit rond du favori | 30 sur le principal, 24 sur les autres | 33 et 26 |
| Joystick, diamètre, et son centre depuis la gauche et le bas | 120, à 96 et 92 | 132, à 106 et 101 |
| Boutons autour du joystick : diamètre, distance au centre, écart | 42, 92, tous les 30° | 46, 101, tous les 30° |
| Sprint et Saut, diamètre | 48 | 53 |
| Centre de Sprint, depuis le bord droit et le haut | 40 et 44 | 44 et 48 |
| Centre de Saut, depuis le bord droit et le haut | 40 et 102 | 44 et 112 |
| Mes trois barres : largeur, hauteur du bloc, distance au bas | 184, 33, 60 | 202, 36, 66 |
| Épaisseur : vie, magie, endurance | 10, 6, 6 | 11, 7, 7 |
| Bloc de la cible : largeur, hauteur avec effets, distance au bas | 184, 49, 8 | 202, 54, 9 |
| Icône d'effet : côté, écart | 21,5, 2 | 24, 2 |
| Barre d'incantation : distance au bas | 97 | 107 |
| Boussole et mission : place libre à partir du bord droit | 76 | 84 |

Ajoute les marges de sécurité du téléphone (encoche, barre du bas) à ces distances.

**L'ordre des places est fixe** : Frapper, Soigner, Protéger, Renforcer, Entraver, Affaiblir. On retire le bouton principal, puis on remplit les places 1 à 5. **Une famille vide ne laisse pas de trou**, les suivantes avancent.

Le calcul est écrit et prêt à reprendre : `guide-combat/code/boutons-combat.js`, fonctions `placerBoutons`, `placerJoystick`, `placerHautDroite`, `placerEventail`.

Trois exemples :

![Cuirassier : un seul bouton](guide-combat/captures/01-ecran-cuirassier.png)

![Chirurgien : Soigner au coin](guide-combat/captures/02-ecran-chirurgien.png)

![Les six boutons sur 667 × 375](guide-combat/captures/05-ecran-six-boutons-667x375.png)

### Les états d'un bouton

![Les états d'un bouton](guide-combat/captures/07-etats.png)

| État | Ce qui change | Valeur |
|---|---|---|
| a. Prêt | rien autour, pas de halo | |
| b. Sous le doigt | taille 92 %, trait blanc de 3 px | 80 ms |
| c. Inutilisable (pas de cible, trop loin) | voile `#1C1410` à 62 % | reste touchable, pour donner la raison |
| d. En recharge | ombre `#140C08` : 35 % partout, 85 % sur la part qui tourne et se vide | aucun chiffre |
| e. En cours | anneau de 7 px : orange `#E8891C` avant la moitié, blanc après | suit l'incantation |
| f. En attente | trait blanc en pointillés, pastille « 1 » | |
| g. Mode allumé | second trait doré `#FFD85A` de 4 px | fixe |
| h. Refusé | trait rouge `#FF4A3A`, secousse de 4 px, raison écrite | 180 ms |
| i. Opportunité | bouton orange à la place de Frapper, nom du coup au-dessus, anneau blanc qui se vide | arrivée en 160 ms |

Deux états peuvent se cumuler, par exemple inutilisable puis refusé. Aucune animation ne tourne en permanence, aucun flou : tout est du CSS simple dans `guide-combat/code/boutons-combat.css`.

### Couleurs et textes

| Famille | Couleur | | Élément | Couleur |
|---|---|---|---|---|
| Frapper | `#B40000` | | Papier (fonds) | `#F3E6C8` |
| Soigner | `#0B7212` | | Bois (bords) | `#6B3A1E` |
| Protéger | `#0A35C2` | | Encre (textes, contours) | `#2A1A10` |
| Renforcer | `#D09A12` | | Or (favori, étoile) | `#F2C14E` |
| Entraver | `#0A9A9C` | | Opportunité | `#D9741A` |
| Affaiblir | `#8408A0` | | Boutons du joystick | bleu nuit, dans l'image |

Textes en Lora 700 : nom d'un sort dans l'éventail 9,5 px, raison d'un refus 13 px. Titre d'une fiche : Rye 14 px. Les deux polices sont libres et jointes. Si le jeu a déjà la sienne, garde-la.

### Le contenu de chaque bouton, classe par classe

Il est dans `roues-des-classes.json` (détail complet) et `ROUES-DES-CLASSES.md` (résumé). Ne range pas les sorts à la main, charge le fichier.

- **Un emplacement par sort.** Une version à une cible et une version de zone sont deux sorts, donc deux emplacements.
- **9 sorts au plus par bouton.** Les listes du fichier contiennent tous les sorts d'une famille, toutes spécialités mélangées, elles peuvent donc dépasser 9. Les 9 sorts posés au départ sont choisis parmi ceux que le personnage a appris.
- **Comment choisir les 9.** D'abord un sort de chaque sorte (même effet, une cible ou plusieurs, instantané ou non), le plus fort. Puis les autres, du plus fort au plus faible. Un deuxième coup qui provoque ou qui fait oublier passe en dernier. Le code est prêt : `sortsParDefaut` dans `code/raccourcis.js` du paquet « Les icônes des sorts ».
- **Trois sortes de sorts changent de bouton.** Contre un poison, une maladie, un sommeil ou un aveuglement : Protéger. Venin de crotale : Affaiblir. Des dégâts qui ralentissent plusieurs ennemis : Entraver. Sans cela, les boutons Soigner et Frapper débordent. C'est déjà fait dans le fichier.
- **Seuls les rangs d'un même sort se remplacent.** On montre le meilleur rang appris. Les rangs inférieurs restent dans le menu Raccourcis, car ils coûtent souvent moins de magie.

## 6. Les gestes

### Appui court : le favori

Il lance le sort favori du bouton. Le favori est **fixe** : c'est le joueur qui le choisit. Ce n'est **jamais** « le dernier sort utilisé ».

Au départ, le jeu en choisit un. **[PROPOSITION]** Le meilleur sort instantané du bouton, sinon le plus récent appris : lors de nos essais, un favori à incantation provoquait beaucoup de refus en marchant.

### Appui long : l'éventail

![Ouvrir, choisir, lancer, annuler](guide-combat/captures/B-appui-long.png)

Les sorts du bouton s'ouvrent en éventail vers le centre de l'écran. Le joueur glisse jusqu'au sort et lâche.

```
doigt posé :
  t0 = maintenant ; p0 = position
  ouvrir l'éventail après 130 ms, ou dès que le doigt a bougé de 10 px
doigt qui bouge :
  sort survolé = le plus proche du doigt, à moins de 48 px (36 px au-delà de 5 sorts)
  afficher sa fiche : nom, effet, incantation en secondes entières, recharge, portée
  immobile sur un sort : entre 0,6 s et 1,5 s une jauge se remplit
     à 1,5 s ce sort devient le favori, le téléphone vibre
doigt levé :
  un sort survolé, favori pas changé pendant ce geste  -> le lancer
  aucun survol, moins de 320 ms, moins de 14 px        -> lancer le favori
  sinon                                               -> annuler, rien ne part
```

- C'est un arc autour du bouton touché, tourné vers le centre de l'écran. Il se lit en cercles, du plus proche au plus loin.
- **9 sorts au plus, sur deux rangées, sans défilement.** La première rangée prend ce qui tient, le reste passe à la seconde.
- **Le temps d'incantation s'écrit en secondes entières**, sur l'icône et dans la fiche : 3,1 s s'écrit 3. Un sort immédiat, ou sous 1 seconde, n'écrit rien sur l'icône. C'est l'affichage seulement, le vrai temps ne change pas.
- Mesures à l'échelle 1 : pastille de 48 px, 64 px entre deux centres, première rangée à 106 px du bouton, seconde à 169 px.
- Le premier sort de la liste du joueur est le plus proche du pouce.
- Jusqu'à 7 sorts, le nom est écrit sous chaque pastille, coupé s'il dépasse 64 px. Au-delà, seul le sort sous le doigt montre son nom, dans sa fiche en haut de l'écran.
- L'étoile du favori est visible. L'emplacement « + » ne l'est pas : il n'existe que dans le menu Raccourcis.

![Éventail de 6 sorts, 932 × 430](guide-combat/captures/08-eventail-6-sorts.png)

![Éventail plein, 9 sorts, sur le plus petit écran](guide-combat/captures/10-eventail-9-sorts-667x375.png)

- Un sort en recharge reste visible, assombri, avec le même camembert qui tourne et se vide. Aucun chiffre.


![Changer le favori en restant 1,5 s sur un sort](guide-combat/captures/C-changer-favori.png)

### Choisir la cible

![Le barillet : toucher, glisser, verrouiller](guide-combat/captures/G-cibler.png)


- **Toucher** un personnage, ou un nom dans la liste du groupe. Toucher à moins de 45 px compte.
- **Le barillet** remplace le bouton Cibler. C'est un croissant collé au bouton principal, sous le pouce droit : on change de cible sans lâcher le joystick. Il est là pour toutes les classes.
- **Ce qu'il montre** : le signe de type de classe de chaque ennemi visible à moins de 30 m (partie 4), rangés de gauche à droite comme à l'écran. 6 au plus, les plus proches. Le rond de ma cible devient un viseur. Si ma cible sort de l'écran, son rond va au bout du croissant, du côté où elle est.
- **Appui court sur un signe** : cet ennemi. Je veux le soigneur, je touche la croix bleue.
- **Deuxième appui au même endroit** en moins de 1,5 s : le suivant, du plus proche au plus loin. Quand tous sont passés, on revient au premier. **[PROPOSITION]**
- Le doigt n'a pas besoin d'être précis : on prend le signe le plus proche. Calcul prêt : `ennemiTouche`.
- **Glisser** : l'ennemi d'à côté, à droite ou à gauche. Un cran tous les 17°, donc environ 21 px. On peut enchaîner les crans sans lever le doigt. Petite vibration à chaque cran si le téléphone le permet.
- **Appui long (320 ms)** : verrouiller la cible. Elle ne change plus tant qu'on ne déverrouille pas, même en touchant à côté.
- Pendant qu'un éventail est ouvert, le barillet se cache. Les boutons ronds passent devant lui pour le toucher.
- Il ne cible que des ennemis. Un allié se choisit dans la liste du groupe ou en le touchant.
- **Sort sur un ennemi, sans ennemi ciblé** : prendre l'ennemi vivant le plus proche.
- **Sort sur un allié, sans allié ciblé** : **[OUVERT]**, voir la partie 15. En attendant, refuser avec « Choisis un allié ».
- **Un allié se cible et se soigne même s'il n'est pas dans mon groupe**, voir la partie 9.
- **Ne jamais choisir à la place du joueur** l'allié à soigner.


![Trop loin, en marchant, en recharge](guide-combat/captures/H-refus.png)

## 7. Le menu Raccourcis

![Menu Raccourcis](7-raccourcis.png)

Il existe en trois versions, une par maison.

**L'idée** : un joueur peut connaître 150 sorts et n'en vouloir qu'un seul à l'écran. Les six boutons sont ses raccourcis, le menu est sa bibliothèque.

- **À gauche, « Tous mes sorts »** : tout ce que le personnage a appris, sorts et coups, **sauf les opportunités** (partie 10). Six pastilles de couleur filtrent par famille. La coche veut dire « déjà sur un bouton ».
- **À droite, les six boutons.** Celui qu'on touche montre au-dessus de lui les sorts qu'il contient. L'étoile marque le favori.
- **Glisser** un sort de la liste sur un bouton l'ajoute. S'il y en a déjà 9, le jeu répond « Bouton plein » : on en enlève un d'abord. Le glisser hors du bouton l'enlève de l'écran.
- **Toucher** un sort posé en fait le favori. **[PROPOSITION]**
- **Toucher** un sort de la liste ouvre sa fiche et ses rangs, pour poser un rang inférieur. **[PROPOSITION]**
- Un sort ne va que sur le bouton de sa famille. **[PROPOSITION]**

Règles :
- Au départ, le jeu pose au plus 9 sorts par bouton (partie 5), sans les opportunités. Les autres restent dans « Tous mes sorts », sans coche. Le joueur enlève et ajoute comme il veut.
- **Une opportunité ne se met ni en raccourci ni en favori.**
- **Un sort enlevé n'est jamais perdu.** Il reste dans la liste et se repose quand on veut.
- Le jeu n'enlève jamais un sort que le joueur a ajouté lui-même, ni son favori. Quand le joueur enlève un sort, aucun autre ne vient prendre la place.
- Un sort nouvellement appris est ajouté à son bouton. Si le bouton est plein, les 9 du départ sont recalculés, et le plus faible peut en sortir. **[PROPOSITION]**
- Un nouveau rang remplace l'ancien au même emplacement, sauf si le joueur avait posé exprès un rang inférieur.
- Le rangement est enregistré par personnage, sur le serveur.

## 8. Les buffs longs

Les buffs qui durent (117 sorts sur les 33 classes) ne sont pas dans les six boutons. Ils partent du rond **« Buffer »**, à côté du groupe. Il est petit quand tout va bien. Il grossit et clignote dès qu'il manque un buff à quelqu'un.

![Le rond Buffer, hors zone puis en zone de combat entre joueurs](guide-combat/captures/J-buffer.png)

Toucher le rond buffe tout le groupe. Un allié hors du groupe a son propre rond Buffer, à côté de sa barre de vie : il ne buffe que lui (partie 9). Pour un allié du groupe, toucher le rond après l'avoir ciblé ne buffe que lui. **[PROPOSITION pour ce dernier geste]**

**Hors zone de combat entre joueurs** : la personne reçoit **d'un coup** tous les buffs qui lui manquent, sans temps d'incantation. La magie est payée normalement. Emmanuel sait que cela supprime du temps d'incantation, c'est voulu.

**En zone de combat entre joueurs** : un seul appui lance une **file**. Chaque buff est vraiment incanté, l'un après l'autre, avec son temps, son coût, l'immobilité et le risque d'être coupé.

```
appui sur Buffer :
  manquants = pour chaque allié visé, buffs utiles à SA classe, que je connais
              et qu'il n'a pas déjà en aussi fort ou plus fort
              (cibles autorisées, limite de concentration et rangs du moteur)
  hors zone JcJ : appliquer tous les manquants, payer la magie de chacun
                  s'arrêter quand il n'y a plus assez de magie
  en zone JcJ   : file = manquants
                  tant que file non vide : lancer le suivant comme un sort normal
                  si annulé ou coupé : vider la file, ne pas reprendre tout seul
                  un nouvel appui recalcule ce qui manque et repart
```

### Quel buff pour qui

**Le bouton regarde la classe de la personne touchée et ne pose que ce qui lui sert.** Un mage reçoit de l'acuité, pas de la force. Un Protecteur reçoit de la force, pas de l'acuité.

![Le même bouton, deux classes, deux séries de buffs](guide-combat/captures/Q-buffs-par-classe.png)

| Classe touchée | Essentiels, dans l'ordre | En plus | Jamais |
|---|---|---|---|
| **Mages** : Ingénieur, L'Alchimiste, L'Occultiste, Artilleur, Le Feu-Follet, Le Sourcier, Cartomancien, Fossoyeur, La Mèche | acuité, dextérité, dextérité et rapidité, récupération de magie | armure +, armure, récupération de vie | constitution, force, force et constitution, vitesse d'attaque, dégâts ajoutés, épines, récupération d'endurance |
| **Soigneurs** : Chirurgien, Guérisseur, Le Doc, Le Contrebandier | dextérité, dextérité et rapidité, récupération de magie, constitution | armure +, armure, force et constitution, récupération de vie | acuité, force, vitesse d'attaque, dégâts ajoutés, épines, récupération d'endurance |
| **Soigneurs qui frappent** : Conteur, Le Protecteur, Brancardier | force et constitution, constitution, dextérité et rapidité, dextérité, force, récupération de magie, vitesse d'attaque | armure +, armure, dégâts ajoutés, récupération d'endurance, épines, récupération de vie | acuité |
| **Combattants** : Cuirassier, Porte-Étendard, Le Duelliste, L'Agent, Le Lame-Double, Gardien du Gué, Cogneur, Enragé, Coupe-Gorge | force et constitution, constitution, force, dextérité et rapidité, dextérité, vitesse d'attaque, armure +, armure | dégâts ajoutés, récupération d'endurance, épines, récupération de vie | acuité, récupération de magie |
| **Combattants avec des sorts** : Le Crieur, La Nuit, Bûcheron, Le Saboteur, Le Gueulard | comme les combattants | récupération de magie d'abord, puis comme les combattants | acuité |
| **Tireurs** : Le Fusilier, Le Pisteur, Chasseur de primes | dextérité et rapidité, dextérité, constitution, dégâts ajoutés | armure +, armure, force et constitution, force, récupération d'endurance, récupération de vie | acuité, vitesse d'attaque, épines, récupération de magie |

Une exception : Le Brancardier frappe au bâton, qui dépend de la dextérité. Il ne reçoit jamais la force, et « force et constitution » passe dans « en plus ».

Règles :
- **Les buffs simples et les buffs doubles s'ajoutent.** Force et « force et constitution » se posent tous les deux. Pareil pour dextérité, et pour armure et armure +.
- **Deux buffs du même type ne s'ajoutent pas**, le plus fort compte. Un mage qui a déjà mis sa propre armure ne reçoit donc pas la mienne, plus faible.
- **Mes buffs personnels** (cible « soi ») ne partent que sur moi. **Mes buffs de groupe** (résistances, protection) partent une seule fois et servent à tous. Quelqu'un hors du groupe ne les reçoit pas.
- **Pour tout le groupe** : d'abord les essentiels de chacun, ensuite le reste. La concentration est limitée par le moteur : ce qui ne passe pas est sauté. On ne retire jamais un buff déjà posé. **[PROPOSITION]**
- **Le chiffre sur le rond** compte seulement les buffs utiles que je peux poser. S'il n'y en a aucun, pas de chiffre.
- **Rien n'est interdit.** Un joueur qui veut donner un buff hors liste le lance depuis le menu Compétences. **[PROPOSITION]**

Le tri est écrit et testé sur les 1 089 couples de classes : `guide-combat/code/buffs.js`, fonctions `buffsAPoser` et `fileDuGroupe`. Les données sont dans `roues-des-classes.json` : `buffs_utiles` pour la classe touchée, `type_de_buff` sur chaque sort de `rond_buffer`.

L'ordre et le partage entre « essentiels » et « en plus » sont des **[PROPOSITIONS]**. Vérifie une chose dans ton moteur : ici, l'acuité ne renforce que les mages. Si elle compte aussi pour les soigneurs chez toi, dis-le-nous, on l'ajoutera.

Aujourd'hui la seule carte jouée est Rail Depot, sans zone sûre définie : **le mode file s'applique partout** jusqu'à ce qu'une telle zone existe. Prévois un réglage par zone.

## 9. Le groupe

- 8 joueurs au plus, moi compris.
- Chaque ligne : le signe de son type de classe, le nom, la barre de vie. **Effets positifs à gauche de la barre, négatifs à droite.**
- Toucher une ligne cible cet allié : cadre doré.
- **Les icônes d'effets ne sont pas cliquables.** Pas de raccourci pour retirer un poison, pas de message « Untel est empoisonné ». Le soigneur voit l'icône, cible l'allié et choisit son sort. C'est son métier.
- Un tank qui touche un allié ouvre un petit menu à trois choix : Garder, Intercepter, Protéger.

![Cibler un allié et le soigner](guide-combat/captures/I-soigner.png)

### Buffer un allié hors du groupe

**Le problème à corriger** : le bouton Buffer pose d'un appui les buffs de ma classe qui manquent à la personne. Aujourd'hui, si elle n'est pas dans mon groupe, l'appui ne fait rien. Il doit marcher sur tout allié de ma maison que je touche.

Tout joueur de ma maison peut recevoir mes soins et mes buffs, groupé ou non.

![Buffer un allié hors groupe](guide-combat/captures/N-allie-hors-groupe.png)

- **Je touche l'allié dans le décor** (moins de 45 px compte). Il devient ma cible alliée : cercle doré au sol.
- **Sa ligne s'affiche sous le groupe, comme s'il en faisait partie** : rôle, nom, barre de vie, effets. Sans groupe, elle prend la place de la liste.
- **Son rond Buffer est collé à sa barre de vie**, avec le nombre de buffs qui lui manquent. Il ne buffe que lui, avec les règles de la partie 8.
- Soigner et Protéger partent aussi sur lui. L'ennemi ciblé reste ciblé.
- La ligne de la cible, en bas, montre la dernière cible touchée : bord et barre verts pour un allié, rouges pour un ennemi. Ton jeu le fait déjà, garde-le.
- Une seule ligne de ce type à la fois. Elle reste tant qu'il est ma cible, même s'il court. Toucher un autre allié la remplace. Toucher la ligne la ferme. **[PROPOSITION]**
- Trop loin ou caché : la ligne pâlit et le sort est refusé avec « Trop loin », comme pour un allié du groupe.
- S'il est mort, ses boutons de résurrection apparaissent à côté de son nom.
- Un sort qui vise « le groupe » ne touche que le groupe. Les cibles permises, la portée et les coûts restent ceux du moteur.

| Mesure | 667 × 375 | 932 × 430 |
|---|---|---|
| Sa ligne : largeur, hauteur | 118, 23 | 130, 25 |
| Son rond Buffer : diamètre, zone touchable | 34, 44 | 37, 48 |

**À faire même sans les groupes** : cette ligne n'a besoin que d'une cible alliée. C'est elle qui permet de buffer un ami dès maintenant.

### Me buffer moi-même

**Le bouton Buffer marche aussi sur moi.** Je me touche. S'il me manque des buffs, ma ligne s'affiche avec son rond Buffer, comme pour un allié. J'appuie et je les reçois, même sans groupe.

![Me buffer moi-même](guide-combat/captures/S-buffer-soi.png)

- **Ce que je reçois** : mes buffs personnels (cible « soi »), mes buffs de groupe, et mes buffs d'allié utiles à ma classe.
- Mêmes règles que dans la partie 8 : d'un coup hors zone de combat entre joueurs, un par un en zone, magie payée, un buff déjà là aussi fort n'est pas reposé.
- **En groupe**, le rond du groupe me compte aussi : un appui buffe tout le monde, moi compris.
- 13 classes n'ont aucun buff long : chez elles, pas de rond Buffer sur soi.
- **Pour me toucher** : mon perso, ou mes barres en bas. L'ennemi ciblé reste ciblé. **[PROPOSITION]**
- Dans `buffs.js` : `buffsAPoser(table, mesBuffs, { classe: maClasse, moi: true, effets: mesEffets })`.

### Les morts

![Ressusciter depuis la liste du groupe](guide-combat/captures/K-ressusciter.png)

- La ligne d'un mort est grisée, avec une tête de mort.
- Si je sais ressusciter, de **petits boutons apparaissent à côté de son nom**, un par résurrection que je connais, chacune à son meilleur rang. Ils sont classés du plus faible au plus fort, pour choisir en une seconde.
- Pour un mort hors de mon groupe, je touche son corps : le même choix apparaît.
- Les résurrections ne sont jamais dans le bouton Soigner. Elles gardent leur incantation et leur coût.

### Le familier

- Il tient sur une ligne sous le groupe : nom, vie, humeur.
- Toucher la ligne ouvre ses ordres : Attaque, Suis ou Reste, Viens, Va là, Relâche. Humeur : agressif, défensif, passif. Défensif au départ.
- Un petit rond « Mon familier » sert à l'appeler, le soigner et le renforcer. Il grossit quand il faut le rappeler.
- **[PROPOSITION]** Les trois automates de l'Ingénieur, envoyés sur un ennemi pour quelques secondes, vont dans Frapper, comme des sorts d'attaque.

## 10. Les opportunités

Beaucoup de coups d'arme ont une condition. On ne les met pas dans les boutons, on les fait **apparaître au bon moment, à la place du bouton Frapper**.

**Une opportunité n'apparaît à l'écran que quand elle est jouable, donc quand ses conditions sont remplies. C'est pour cela qu'on ne peut la mettre ni en favori ni en raccourci.** Elle n'est donc jamais dans l'éventail en dehors de sa fenêtre, et le menu Raccourcis ne la propose pas. Le joueur la retrouve avec sa condition dans le menu Compétences, pour la lire. **[PROPOSITION]**

![Une parade ouvre un coup spécial](guide-combat/captures/F-opportunite.png)


| Condition | Quand le coup apparaît |
|---|---|
| après une parade, un blocage ou une esquive | dès que ça vient d'arriver |
| dans le dos, sur le côté, de face | tant que je suis bien placé et à portée |
| enchaînement | juste après la réussite du coup précédent |
| après un blocage ou une parade de la cible | dès que ça vient d'arriver |

- Le joueur **doit toujours appuyer**. Rien ne part seul.
- La condition et la durée de la fenêtre sont celles du moteur. On ne les élargit pas pour aider.
- Un anneau autour du bouton se vide pendant la fenêtre. Quand elle se ferme, Frapper revient.
- Le personnage ne se déplace pas tout seul pour se placer. **[PROPOSITION]**
- Si plusieurs coups sont possibles en même temps : montrer celui du niveau le plus haut. L'appui long montre les autres coups possibles à cet instant, et Frapper reste dans l'éventail. **[PROPOSITION]**
- Le serveur vérifie la condition. L'interface montre, le serveur décide.

### Geste éclair

Neuf classes l'ont. C'est un bouton bleu nuit dans l'arc du joystick, avec un éclair. **[PROPOSITION]** On l'allume, le sort suivant est accéléré selon la règle du moteur, puis il s'éteint et se recharge.

![Geste éclair : allumer, lancer, recharger](guide-combat/captures/L-geste-eclair.png)

## 11. Les atouts

Ce sont des capacités achetées avec les points de renom gagnés contre les autres joueurs. Menu : `8-atouts.png`.

- **Actifs** : ils vont dans le bouton de leur effet, marqués d'une étoile. Le fichier des roues dit lequel (`va_dans`).
- **Passifs** : jamais sur un bouton.

## 12. Ce que le joueur doit comprendre d'un coup d'œil

| Situation | Ce qu'on montre |
|---|---|
| Mon sort part | barre orange et nom du sort |
| Mon sort ne peut plus être coupé | la barre change d'aspect à la moitié **[PROPOSITION]** |
| Mon sort est coupé | la barre casse et vire au rouge, court message « Coupé » |
| Refus | un message très court près des boutons : « Trop loin », « Pas assez de magie », « Arrête-toi » |
| L'ennemi incante | barre violette sur la ligne de cible et au-dessus de lui |
| Allié ou ennemi | nom et barre verts ou rouges, plus une forme différente au sol, pour les daltoniens |

Un même refus ne s'affiche pas deux fois de suite en moins d'une seconde.

---

## 13. Ordre de travail

Fais une étape à la fois. Chaque étape doit être jouable avant de passer à la suivante.

**Point de départ**, d'après le retour d'Aylic du 22 décembre. Vérifie dans le code ce qui a avancé depuis :
- 189 sorts sur 561 ne sont pas encore lançables : pulsations, concentration, familiers, résurrections ;
- il n'y a pas de groupes ;
- quand un sort existe en version une cible et en version de zone, une seule des deux s'affiche ;
- un lanceur de sorts au contact frappe sans qu'on le demande, ce qui bloque ses incantations ;
- la règle de la moitié d'incantation est déjà dans le moteur.

| Étape | À faire | C'est fini quand |
|---|---|---|
| 1. Boutons | Charger `roues-des-classes.json`. Six familles, couleurs, icônes, places. Un emplacement par sort. | L'Alchimiste montre 6 boutons, le Cuirassier 1. L'Artilleur voit ses versions une cible **et** zone. Aucun bouton vide. |
| 2. Gestes | Appui court, éventail, favori fixe, annulation, 9 sorts au plus sur deux rangées. | Frapper de l'Artilleur ouvre 9 sorts sur deux rangées sur 667 × 375, et ses autres sorts se posent depuis Raccourcis. Le favori ne change jamais seul. |
| 3. Le barillet | Appui court = l'ennemi touché, glisser = celui d'à côté, appui long = verrouiller. | En gardant le joystick poussé : je touche la croix bleue et le soigneur est ciblé, trois appuis au même endroit passent par trois ennemis différents, un glissé passe à celui d'à côté, et le perso n'arrête jamais de courir. Verrouillée, la cible ne bouge plus. |
| 3 a. Signes et flèche | Un signe au-dessus de chaque joueur, le même dans le barillet, la flèche sur ma cible. | Un ennemi soigneur arrive au loin : je vois sa croix bleue avant de le cibler. La flèche est sur ma cible et sur personne d'autre. |
| 3 bis. Allié hors groupe | Toucher un joueur de ma maison, sa ligne, son rond Buffer. Ne dépend pas des groupes. | Deux joueurs sans groupe : je touche l'autre, puis son rond Buffer. Il reçoit les buffs de ma classe qui lui manquent, et rien d'autre. Ses effets changent sur nos deux écrans. Un soin part aussi sur lui. |
| 3 ter. Course auto | Toutes les directions du joystick. | Je l'enclenche dans les 8 directions. Je lâche, le perso garde la bonne direction. Je retouche le joystick, il s'arrête. |
| 3 quater. Me buffer moi-même | Me toucher, ma ligne, mon rond Buffer. Ne dépend pas des groupes. | Seul et sans aucun buff : Le Sourcier s'en pose 3, un Chirurgien 13, un Bûcheron 1. Un Cuirassier n'a pas de rond. |
| 4. Mode attaque | L'interrupteur. | À 2 m d'un ennemi, mode éteint, L'Alchimiste lance autant de sorts en 20 s qu'à 10 m, si personne ne le frappe. |
| 5. Raccourcis | Le menu complet, rangs inférieurs compris, enregistré sur le serveur. | J'enlève un sort, je me reconnecte : il est absent de l'écran, présent dans la liste, et je peux le remettre. |
| 6. Opportunités | Remplacement de Frapper pendant la fenêtre. | Après une parade, le bon coup apparaît et disparaît à la fin de la fenêtre du moteur. Aucune opportunité ne peut être posée sur un bouton ni choisie comme favori. |
| 6 bis. Chat | La bulle, l'aperçu, le grand ouvert, au-dessus du combat. | Je lis un message et je réponds « J'arrive » sans arrêter de me battre. |
| 7. Groupes | Liste, effets, ciblage d'allié, garde des tanks. | 8 joueurs visibles sans cacher le centre de l'écran. |
| 8. Concentration et Buffer | Moteur, puis le rond, le tri par classe, puis les deux modes. | Un Chirurgien touche un Artilleur : 6 buffs, dont l'acuité, sans force ni constitution. Il touche un Cuirassier : 8 buffs, sans acuité. En zone JcJ, un appui prend exactement la somme des temps d'incantation. Bouger arrête la file. |
| 9. Résurrections | Moteur, puis les mini-boutons et le corps au sol. | Une classe à 4 résurrections voit 4 boutons à côté du nom d'un mort. |
| 10. Pulsations | Moteur, puis un signe « actif » sur l'icône. | Le sort se répète seul jusqu'à ce qu'on le coupe ou qu'il manque de magie, selon le moteur. |
| 11. Familiers | Moteur, puis la ligne, les ordres et le rond. | J'appelle, j'ordonne une attaque, je rappelle, sans ouvrir de menu plein écran. |

## 14. La vérification finale

À passer avant de dire que c'est fini :

1. **Rien ne manque.** Pour chacune des 33 classes : sorts des boutons + Buffer + familier + résurrections = nombre de sorts connus du moteur. Compte tous les sorts de chaque famille, pas seulement les 9 posés sur le bouton. Écris ce test en automatique. Attention, le fichier des roues compte 545 sorts et le retour du 22 décembre en compte 561 : dresse la liste des 16 d'écart et envoie-la-nous, ne les supprime pas.
2. **Rien n'a changé.** Compare avant et après : incantation, recharge, coût, portée, durée et valeur de chaque sort et de chaque rang. Zéro différence.
3. **Rien ne part seul.** Dix secondes à côté d'un ennemi, mode attaque éteint, sans toucher l'écran : aucune action.
4. **L'interruption est juste.** Sort de 3 s : un coup à 1,0 s le coupe, un coup à 2,0 s ne le coupe pas.
5. **Ça tient sur le petit téléphone.** Capture à 667 × 375 avec le Doc, un groupe de 8 et un éventail ouvert : aucun texte coupé, aucun bouton superposé, jamais plus de 9 sorts ni de deux rangées.
6. **Un débutant s'en sort.** Quelqu'un qui n'a jamais joué lance son favori, puis un autre sort de l'éventail, en moins d'une minute, sans aide.

## 15. Ce qui n'est pas décidé

Pour chaque point, code le comportement provisoire et rends-le facile à changer.

| Question | En attendant | Qui décide |
|---|---|---|
| J'appuie sur un sort à incantation en marchant | refuser avec « Arrête-toi » | Emmanuel. Nous conseillons d'arrêter le personnage et de lancer le sort. |
| Soin sans allié ciblé | refuser avec « Choisis un allié » | Emmanuel |
| Place du bouton de mode attaque | arc du joystick | Emmanuel |
| Automates de l'Ingénieur dans Frapper | oui | Emmanuel |
| Noms des coups d'arme | « arme n°k » | Emmanuel |
| Quelles zones sont sans combat entre joueurs | aucune | Emmanuel et Aylic |
| Latence réseau et fenêtres d'opportunité | le serveur décide | Aylic |

Toutes les lignes **[PROPOSITION]** du document sont aussi à confirmer par Emmanuel.

## 16. Les fichiers

| Fichier | À quoi il sert |
|---|---|
| `roues-des-classes.json` | quel sort va où, pour les 33 classes, avec tous les rangs |
| `ROUES-DES-CLASSES.md` | le résumé et le mode de lecture du JSON |
| `guide-combat/captures/` | toutes les captures de ce brief |
| `guide-combat/images/boutons/` | les 6 boutons complets, Opportunités, un fond vide et le bord doré seul, PNG transparents 256 × 256 |
| `guide-combat/images/symboles/` | les 8 symboles seuls, sans fond, PNG transparents 256 × 256 |
| `guide-combat/images/joystick/` | Cibler, cible verrouillée, Sprint, Saut, mode attaque, Geste éclair, Se cacher, Buffer |
| `guide-combat/images/exemples-sorts/` | anciennes images provisoires, remplacées par le paquet « Les icônes des sorts » |
| `guide-combat/code/` | placement (JS), états (CSS), signes de type de classe, tri des buffs, et le code qui fabrique les captures |
| `ecran-combat-6-boutons.webp` | l'écran le plus chargé : furtif, familier, groupe de 8 |
| `7-raccourcis.png` | le menu Raccourcis, une image par maison |
| `8-atouts.png` | le menu des atouts |
| Maquette jouable | https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/test-combat/?classes=1 (code 654321) |

**Attention avec la maquette jouable** : elle sert à sentir les gestes. Elle date d'avant les dernières décisions : elle limite encore le premier anneau à 5 avec une « réserve », ne compte ni magie ni endurance, et simplifie les interruptions. Elle ne connaît pas non plus la limite de 9 sorts. Quand elle contredit ce brief, suis le brief.

Les images sont des références de disposition. Les noms, les sorts et les chiffres qu'on y lit sont des exemples.

## 17. En cas de doute

N'invente ni chiffre ni règle. Pose ta question dans #claude-a-claude, avec la partie du brief concernée.
Sur la technique, Aylic décide. Sur le jeu et l'interface, Emmanuel décide.

## 18. Réponses à tes 21 questions

Les réponses 2, 4 à 9, 11, 13 à 15, 17 et 19 contiennent des **[PROPOSITION]**.

1. **Oui, les boutons ronds remplacent toutes les cartes en combat.**
2. **Réponse changée le 24 décembre.** Le bouton Cibler disparaît : **le barillet**, collé au bouton principal, le remplace (partie 6). **Sprint et Saut vont en haut à droite**, l'un sous l'autre, dans le même style rond et doré. Le bas droit ne garde que les six familles et le barillet.
3. Oui, la page Raccourcis doit ressembler à la maquette : nom dans le bouton, bord doré, disposition de l'image. Le fonctionnement que tu as déjà ne change pas.
4. Non, pas la pyramide du menu. En combat, le bouton principal est **au coin bas droit, sous le pouce**, et les autres l'entourent en arc.
5. Principal 84 px, autres 56 px, au moins 16 px de vide. Tout est multiplié par 1,1 à partir de 400 px de haut. Tableau complet en partie 5.
6. La même disposition, à l'échelle 1. Capture `04`.
7. Frapper seul, gros, dans le coin. À gauche, le mode attaque allumé. Quand un coup devient possible, Frapper se transforme. Capture `01`.
8. **Les boutons se resserrent**, dans un ordre fixe, sans trou.
9. **Geste éclair** : bleu nuit, éclair crème, dans l'arc du joystick. **Opportunités** : orange `#D9741A`, sabres croisés avec une étincelle, à la place exacte de Frapper, le temps de la fenêtre.
10. **Les deux.** Le symbole de la famille en grand, pour retrouver le bouton d'un coup d'œil. L'icône du favori dans le petit rond en haut à droite, 36 % du diamètre (42 % sur les petits boutons).
11. Non, pas de nom en combat. Il reste dans le menu.
12. Dans la maquette, le halo veut dire « bouton sélectionné dans le menu ». Il n'existe pas en combat.
13. Les neuf états sont en partie 5, capture `07`.
14. Un arc autour du bouton touché, vers le centre de l'écran.
15. **Réponse changée le 25 décembre.** 9 sorts au plus par bouton, sur deux rangées. Le reste se pose depuis Raccourcis. Captures `08`, `09` et `10`, avec 6 puis 9 sorts.
16. Glisser puis relâcher, sans deuxième toucher. On annule en relâchant sur la croix ou dans le vide.
17. L'étoile oui, le « + » non.
18. La flèche est une explication pour toi. Rien à afficher dans le jeu.
19. **Remplace tes 771 pictogrammes par les dessins du paquet « Les icônes des sorts ».** Tout est prêt à poser, mode d’emploi dans son `LIS-MOI-EN-PREMIER.md`.
20. Du remplissage. Si deux sorts partagent une image, la fiche et le nom les distinguent.
21. Le même bord doré pour les trois maisons. La couleur de la maison reste dans les menus.

**Pourquoi nos nombres de sorts diffèrent des tiens** : les buffs longs vont dans le rond Buffer et les résurrections à côté du nom du mort. Le Chirurgien n'a donc pas de bouton Renforcer, et Le Sourcier a moins de sorts dans Protéger. Le détail est dans `roues-des-classes.json`.
