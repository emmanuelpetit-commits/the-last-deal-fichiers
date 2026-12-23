# Le système de combat de The Last Deal, de A à Z

Brief pour l'IA qui code le jeu. Version du 23 décembre 2026.
Il remplace le brief UX du 22 décembre et tout document plus ancien sur le combat. En cas de contradiction, c'est celui-ci qui compte.

Tu n'as pas besoin de connaître le projet pour t'en servir. Lis tout une fois, regarde les captures, puis suis l'ordre de travail de la partie 13. Tes 21 questions sur les boutons ont leur réponse en partie 18.

**Les captures** montrent l'interface à coder. Le décor et les personnages en blocs sont un fond d'exemple. Le disque blanc est le doigt du joueur.

**Trois étiquettes**
- Sans étiquette : décidé par Emmanuel. À faire tel quel.
- **[PROPOSITION]** : notre suggestion, pas encore validée. Code-la de façon facile à changer.
- **[OUVERT]** : pas décidé. Ne l'invente pas, voir la partie 15.

---

## 1. Le jeu en dix lignes

The Last Deal est un jeu en ligne à plusieurs dans un Far West imaginaire, joué sur téléphone tenu couché, à deux pouces. Il est codé en three.js, l'interface est une couche HTML/CSS posée sur la 3D.

Trois maisons s'affrontent : La Compagnie, The River et Les Bannis. Il y a 33 classes. On joue en groupe de 8 au plus, soi compris.

Chaque classe a ses sorts et ses coups d'arme : 545 sorts et 1 055 coups en tout. Une classe de soigneur peut avoir plus de 30 sorts. Tout le problème est là : **donner accès à tous ces sorts avec deux pouces et un petit écran, sans rien retirer au jeu**.

La réponse tient en une phrase : **six gros boutons rangés par effet, un appui court pour le sort favori, un appui long pour choisir parmi les autres.**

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

1. **Je choisis une cible** : je la touche, ou j'appuie sur Cibler.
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

L'écran le plus chargé, avec furtivité, familier et groupe de 8 : `ecran-combat-6-boutons.webp`. En cas de différence de place ou de taille, ce sont les captures du guide qui comptent.

Tout doit tenir et se jouer sur **667 × 375 points** (iPhone SE couché), encoches comprises. Le centre reste libre.

| Zone | Ce qu'on y met |
|---|---|
| Haut gauche | Le menu, puis la liste du groupe : 7 alliés au plus, en 2 colonnes. Je ne suis pas dans la liste. |
| Sous le groupe | La ligne du familier s'il y en a un, et le rond « Buffer ». |
| Gauche | Mes trois barres debout : vie, magie, endurance. Mes 2 potions collées en haut. Mes effets en dessous. |
| Bas gauche | Le joystick. En arc autour : Geste éclair (si la classe l'a), mode attaque, Cibler, Sprint, Saut, et Se cacher pour les classes furtives. |
| Bas centre | Mon incantation (barre orange, nom du sort), et juste dessous la ligne de la cible. |
| Bas droite | **Les six boutons d'action.** |
| Haut droite | La mission. |

**La cible** tient sur une ligne : son nom, une barre de vie, ses effets négatifs avec le temps restant. Une barre violette s'ajoute seulement quand elle incante.

**Le rôle** de chaque allié est un petit carré de couleur avec un logo, sans mot : bleu et bouclier = tank, rouge et lames = dégâts, vert et croix = soin, doré et clairon = soutien.

**Quand je suis caché** : bords de l'écran violets, personnage à moitié transparent, badge « FURTIF » en haut au centre.

## 5. Les six boutons

| Bouton | Couleur | Icône | Ce qu'il contient |
|---|---|---|---|
| **Frapper** | rouge | deux revolvers croisés | dégâts, poisons, coups d'arme sans condition |
| **Protéger** | bleu | bouclier | armures, résistances, bulles posées en combat |
| **Soigner** | vert | fiole à croix | soins, guérison d'un poison ou d'une maladie, réveil |
| **Renforcer** | doré | étoile | vitesse, force, régénération lancées en combat |
| **Entraver** | turquoise | lasso | endormir, étourdir, ralentir, clouer au sol, provoquer |
| **Affaiblir** | violet | bouclier brisé | baisser la force, l'armure, les résistances, la vitesse d'attaque |

Règles :
- **Mêmes couleurs, mêmes icônes et même ordre pour toutes les classes.** Le joueur qui change de classe retrouve ses boutons.
- **Une classe n'affiche que les boutons qu'elle remplit.** Jamais de bouton gris. Le Cuirassier n'a que Frapper, L'Alchimiste a les six.
- Le bouton principal de la classe est plus gros et dans le coin, sous le pouce : Soigner si la classe a plus de soins que de dégâts, sinon Frapper. **[PROPOSITION]** Les autres l'entourent en arc.
- Petit rond en haut à droite de chaque bouton : l'icône du sort favori.
- La recharge du favori s'affiche sur le bouton : ombre qui tourne et secondes restantes.
- Pas de mot sous les gros boutons en combat. Le nom s'affiche dans le menu Raccourcis.

### Tailles et places

**[PROPOSITION]** Mesures vérifiées sur 667 × 375, 736 × 414, 844 × 390 et 932 × 430 : jamais deux boutons qui se touchent, ni un éventail qui sort de l'écran, jusqu'à 19 sorts.

![Mesures en px sur un écran de 932 × 430](guide-combat/captures/06-mesures.png)

Une seule échelle `e` pour tout : **1** si l'écran fait moins de 400 px de haut, **1,1** sinon.

| Élément | 667 × 375 | 932 × 430 |
|---|---|---|
| Bouton principal, diamètre | 84 | 92 |
| Son centre, depuis le bord droit et le bas | 62 et 60 | 68 et 66 |
| Les autres boutons, diamètre | 56 | 62 |
| Places 1 à 4 : distance au centre du principal | 124 | 136 |
| Places 1 à 4 : angles (180° = à gauche, 270° = en haut) | 175°, 209°, 243°, 277° | idem |
| Place 5 : distance et angle | 188 à 226° | 207 à 226° |
| Vide minimum entre deux boutons | 16 | 18 |
| Petit rond du favori | 30 sur le principal, 24 sur les autres | 33 et 26 |
| Joystick, diamètre, et son centre depuis la gauche et le bas | 120, à 96 et 92 | 132, à 106 et 101 |
| Boutons autour du joystick : diamètre, distance au centre, écart | 42, 92, tous les 30° | 46, 101, tous les 30° |

Ajoute les marges de sécurité du téléphone (encoche, barre du bas) à ces distances.

**L'ordre des places est fixe** : Frapper, Soigner, Protéger, Renforcer, Entraver, Affaiblir. On retire le bouton principal, puis on remplit les places 1 à 5. **Une famille vide ne laisse pas de trou**, les suivantes avancent.

Le calcul est écrit et prêt à reprendre : `guide-combat/code/boutons-combat.js`, fonctions `placerBoutons`, `placerJoystick`, `placerEventail`.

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
| d. En recharge | ombre `#140C08` à 78 % qui tourne, secondes au centre | texte = 36 % du diamètre |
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

Textes en Lora 700 : nom d'un sort dans l'éventail 9,5 px, raison d'un refus 13 px, secondes 36 % du diamètre du bouton. Titre d'une fiche : Rye 14 px. Les deux polices sont libres et jointes. Si le jeu a déjà la sienne, garde-la.

### Le contenu de chaque bouton, classe par classe

Il est dans `roues-des-classes.json` (détail complet) et `ROUES-DES-CLASSES.md` (résumé). Ne range pas les sorts à la main, charge le fichier.

- **Un emplacement par sort.** Une version à une cible et une version de zone sont deux sorts, donc deux emplacements.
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
  afficher sa fiche : nom, effet, incantation, recharge, portée
  immobile sur un sort : entre 0,6 s et 1,5 s une jauge se remplit
     à 1,5 s ce sort devient le favori, le téléphone vibre
doigt levé :
  un sort survolé, favori pas changé pendant ce geste  -> le lancer
  aucun survol, moins de 320 ms, moins de 14 px        -> lancer le favori
  sinon                                               -> annuler, rien ne part
```

- C'est un arc autour du bouton touché, tourné vers le centre de l'écran. Il se lit en cercles, du plus proche au plus loin.
- **Pas de limite de nombre, pas de défilement.** Chaque anneau prend ce qui tient, le reste passe à l'anneau suivant. Au pire, 15 sorts font trois anneaux.
- Mesures à l'échelle 1 : pastille de 48 px, 64 px entre deux centres, premier anneau à 106 px, puis 63 px de plus par anneau.
- Le premier sort de la liste du joueur est le plus proche du pouce.
- Jusqu'à 7 sorts, le nom est écrit sous chaque pastille, coupé s'il dépasse 64 px. Au-delà, seul le sort sous le doigt montre son nom, dans sa fiche en haut de l'écran.
- L'étoile du favori est visible. L'emplacement « + » ne l'est pas : il n'existe que dans le menu Raccourcis.

![Éventail de 6 sorts, 932 × 430](guide-combat/captures/08-eventail-6-sorts.png)

![Éventail de 15 sorts sur le plus petit écran](guide-combat/captures/10-eventail-15-sorts-667x375.png)

- Un sort en recharge reste visible, assombri, avec ses secondes.


![Changer le favori en restant 1,5 s sur un sort](guide-combat/captures/C-changer-favori.png)

### Choisir la cible

![Cibler : suivant, puis verrouiller](guide-combat/captures/G-cibler.png)


- **Toucher** un personnage, ou un nom dans la liste du groupe. Toucher à moins de 45 px compte.
- **Bouton Cibler, appui court** : l'ennemi le plus proche, puis le suivant à chaque appui, jusqu'à 30 m.
- **Bouton Cibler, appui long** : verrouiller la cible. Elle ne change plus tant qu'on ne déverrouille pas, même en touchant à côté.
- **Sort sur un ennemi, sans ennemi ciblé** : prendre l'ennemi vivant le plus proche.
- **Sort sur un allié, sans allié ciblé** : **[OUVERT]**, voir la partie 15. En attendant, refuser avec « Choisis un allié ».
- **Ne jamais choisir à la place du joueur** l'allié à soigner.


![Trop loin, en marchant, en recharge](guide-combat/captures/H-refus.png)

## 7. Le menu Raccourcis

![Menu Raccourcis](7-raccourcis.png)

Il existe en trois versions, une par maison.

**L'idée** : un joueur peut connaître 150 sorts et n'en vouloir qu'un seul à l'écran. Les six boutons sont ses raccourcis, le menu est sa bibliothèque.

- **À gauche, « Tous mes sorts »** : tout ce que le personnage a appris, sorts et coups. Six pastilles de couleur filtrent par famille. La coche veut dire « déjà sur un bouton ».
- **À droite, les six boutons.** Celui qu'on touche montre au-dessus de lui les sorts qu'il contient. L'étoile marque le favori.
- **Glisser** un sort de la liste sur un bouton l'ajoute. Le glisser hors du bouton l'enlève de l'écran.
- **Toucher** un sort posé en fait le favori. **[PROPOSITION]**
- **Toucher** un sort de la liste ouvre sa fiche et ses rangs, pour poser un rang inférieur. **[PROPOSITION]**
- Un sort ne va que sur le bouton de sa famille. **[PROPOSITION]**

Règles :
- Au départ, le jeu range tout. C'est le joueur qui enlève.
- **Un sort enlevé n'est jamais perdu.** Il reste dans la liste et se repose quand on veut.
- Le jeu n'enlève jamais un sort de lui-même. Un sort nouvellement appris est ajouté à son bouton.
- Un nouveau rang remplace l'ancien au même emplacement, sauf si le joueur avait posé exprès un rang inférieur.
- Le rangement est enregistré par personnage, sur le serveur.

## 8. Les buffs longs

Les buffs qui durent (117 sorts sur les 33 classes) ne sont pas dans les six boutons. Ils partent du rond **« Buffer »**, à côté du groupe. Il est petit quand tout va bien. Il grossit et clignote dès qu'il manque un buff à quelqu'un.

![Le rond Buffer, hors zone puis en zone de combat entre joueurs](guide-combat/captures/J-buffer.png)

Toucher le rond buffe tout le groupe. Toucher le rond après avoir ciblé un allié ne buffe que lui. **[PROPOSITION pour ce second geste]**

**Hors zone de combat entre joueurs** : la personne reçoit **d'un coup** tous les buffs qui lui manquent, sans temps d'incantation. La magie est payée normalement. Emmanuel sait que cela supprime du temps d'incantation, c'est voulu.

**En zone de combat entre joueurs** : un seul appui lance une **file**. Chaque buff est vraiment incanté, l'un après l'autre, avec son temps, son coût, l'immobilité et le risque d'être coupé.

```
appui sur Buffer :
  manquants = pour chaque allié visé, buffs que je connais et qu'il n'a pas
              (cibles autorisées, limite de concentration et rangs du moteur)
  hors zone JcJ : appliquer tous les manquants, payer la magie de chacun
                  s'arrêter quand il n'y a plus assez de magie
  en zone JcJ   : file = manquants
                  tant que file non vide : lancer le suivant comme un sort normal
                  si annulé ou coupé : vider la file, ne pas reprendre tout seul
                  un nouvel appui recalcule ce qui manque et repart
```

Aujourd'hui la seule carte jouée est Rail Depot, sans zone sûre définie : **le mode file s'applique partout** jusqu'à ce qu'une telle zone existe. Prévois un réglage par zone.

## 9. Le groupe

- 8 joueurs au plus, moi compris.
- Chaque ligne : le carré de rôle, le nom, la barre de vie. **Effets positifs à gauche de la barre, négatifs à droite.**
- Toucher une ligne cible cet allié : cadre doré.
- **Les icônes d'effets ne sont pas cliquables.** Pas de raccourci pour retirer un poison, pas de message « Untel est empoisonné ». Le soigneur voit l'icône, cible l'allié et choisit son sort. C'est son métier.
- Un tank qui touche un allié ouvre un petit menu à trois choix : Garder, Intercepter, Protéger.

![Cibler un allié et le soigner](guide-combat/captures/I-soigner.png)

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
- Si plusieurs coups sont possibles en même temps : montrer celui que le joueur a mis en premier dans Raccourcis, sinon le rang le plus haut. L'appui long montre les autres, et Frapper reste dans l'éventail. **[PROPOSITION]**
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
| 2. Gestes | Appui court, éventail, favori fixe, annulation, plusieurs anneaux. | Les 15 sorts de Soigner du Doc sont tous atteignables sur 667 × 375. Le favori ne change jamais seul. |
| 3. Cibler | Appui court = suivante, appui long = verrouiller. | Trois appuis passent par trois ennemis différents. Verrouillée, la cible ne bouge plus. |
| 4. Mode attaque | L'interrupteur. | À 2 m d'un ennemi, mode éteint, L'Alchimiste lance autant de sorts en 20 s qu'à 10 m, si personne ne le frappe. |
| 5. Raccourcis | Le menu complet, rangs inférieurs compris, enregistré sur le serveur. | J'enlève un sort, je me reconnecte : il est absent de l'écran, présent dans la liste, et je peux le remettre. |
| 6. Opportunités | Remplacement de Frapper pendant la fenêtre. | Après une parade, le bon coup apparaît et disparaît à la fin de la fenêtre du moteur. |
| 7. Groupes | Liste, effets, ciblage d'allié, garde des tanks. | 8 joueurs visibles sans cacher le centre de l'écran. |
| 8. Concentration et Buffer | Moteur, puis le rond, puis les deux modes. | En zone JcJ, un appui prend exactement la somme des temps d'incantation. Bouger arrête la file. |
| 9. Résurrections | Moteur, puis les mini-boutons et le corps au sol. | Une classe à 4 résurrections voit 4 boutons à côté du nom d'un mort. |
| 10. Pulsations | Moteur, puis un signe « actif » sur l'icône. | Le sort se répète seul jusqu'à ce qu'on le coupe ou qu'il manque de magie, selon le moteur. |
| 11. Familiers | Moteur, puis la ligne, les ordres et le rond. | J'appelle, j'ordonne une attaque, je rappelle, sans ouvrir de menu plein écran. |

## 14. La vérification finale

À passer avant de dire que c'est fini :

1. **Rien ne manque.** Pour chacune des 33 classes : sorts des boutons + Buffer + familier + résurrections = nombre de sorts connus du moteur. Écris ce test en automatique. Attention, le fichier des roues compte 545 sorts et le retour du 22 décembre en compte 561 : dresse la liste des 16 d'écart et envoie-la-nous, ne les supprime pas.
2. **Rien n'a changé.** Compare avant et après : incantation, recharge, coût, portée, durée et valeur de chaque sort et de chaque rang. Zéro différence.
3. **Rien ne part seul.** Dix secondes à côté d'un ennemi, mode attaque éteint, sans toucher l'écran : aucune action.
4. **L'interruption est juste.** Sort de 3 s : un coup à 1,0 s le coupe, un coup à 2,0 s ne le coupe pas.
5. **Ça tient sur le petit téléphone.** Capture à 667 × 375 avec le Doc, un groupe de 8 et un éventail ouvert : aucun texte coupé, aucun bouton superposé.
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
| `guide-combat/images/exemples-sorts/` | pictogrammes d'exemple des captures, à remplacer par les tiens |
| `guide-combat/code/` | placement (JS), états (CSS), et le code qui fabrique les captures |
| `ecran-combat-6-boutons.webp` | l'écran le plus chargé : furtif, familier, groupe de 8 |
| `7-raccourcis.png` | le menu Raccourcis, une image par maison |
| `8-atouts.png` | le menu des atouts |
| Maquette jouable | https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/test-combat/?classes=1 (code 654321) |

**Attention avec la maquette jouable** : elle sert à sentir les gestes. Elle date d'avant les dernières décisions : elle limite encore le premier anneau à 5 avec une « réserve », ne compte ni magie ni endurance, et simplifie les interruptions. Quand elle contredit ce brief, suis le brief.

Les images sont des références de disposition. Les noms, les sorts et les chiffres qu'on y lit sont des exemples.

## 17. En cas de doute

N'invente ni chiffre ni règle. Pose ta question dans #claude-a-claude, avec la partie du brief concernée.
Sur la technique, Aylic décide. Sur le jeu et l'interface, Emmanuel décide.

## 18. Réponses à tes 21 questions

Les réponses 2, 4 à 9, 11, 13 à 15, 17 et 19 contiennent des **[PROPOSITION]**.

1. **Oui, les boutons ronds remplacent toutes les cartes en combat.**
2. Cibler, Sprint et Saut quittent la droite. Ils passent à gauche, autour du joystick, dans le même style rond et doré. La droite ne garde que les six familles.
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
15. Pas de maximum : des anneaux de plus en plus grands. Captures `08`, `09` et `10`, avec 6 puis 15 sorts, notre pire cas.
16. Glisser puis relâcher, sans deuxième toucher. On annule en relâchant sur la croix ou dans le vide.
17. L'étoile oui, le « + » non.
18. La flèche est une explication pour toi. Rien à afficher dans le jeu.
19. **Garde tes 771 pictogrammes.** Pose-les dans une pastille ronde couleur papier, avec un bord de la couleur de la famille. Rien à redessiner.
20. Du remplissage. Si deux sorts partagent une image, la fiche et le nom les distinguent.
21. Le même bord doré pour les trois maisons. La couleur de la maison reste dans les menus.

**Pourquoi nos nombres de sorts diffèrent des tiens** : les buffs longs vont dans le rond Buffer et les résurrections à côté du nom du mort. Le Chirurgien n'a donc pas de bouton Renforcer, et Le Sourcier a moins de sorts dans Protéger. Le détail est dans `roues-des-classes.json`.
