# Les écrans de choix du perso : à donner à ton IA

28 décembre 2026. Ce fichier va avec trois autres, postés dans le même message :

- `les-ecrans-du-debut.pdf` (58 pages) : l'écran titre, les trois maisons, les douze peuples, et trois exemples de choix de classe par maison.
- `les-33-classes.pdf` (132 pages) : pour chaque classe, l'écran de choix, la fiche et son histoire.
- `ecrans-choix-du-perso.zip` : les images, les textes en JSON et les écrans en HTML. Ouvre `index.html` pour les voir un par un.

Ces écrans remplacent les écrans de choix du jeu. La mise en page part de ton CSS. Une histoire trop longue pour l'écran défile dans le jeu ; dans les PDF, elle prend deux pages.

## 1. Les peuples : ancien nom, nouveau nom

« Dans le jeu » : le nom qu'affiche le jeu, relevé le 27 décembre. « Dans nos derniers envois » : le nom des fichiers et tableaux que tu as déjà reçus.

| Maison | Dans le jeu | Leur aspect d'avant | Dans nos derniers envois | Nouveau nom | Animal | Clé dans le jeu | Clé dans les fichiers 3D | Clé dans ce zip |
|---|---|---|---|---|---|---|---|---|
| La Compagnie | Humains | humains | Humains | **Humains** | humains | `humains-house` | `humains` | `humains` |
| La Compagnie | Les Gros-Bras | colosses humains | Les Gros-Bras | **La Vieille Garde** | ours | `ecailles` | `gros-bras` | `ours` |
| La Compagnie | Les Notables | humains longs et minces | Les Notables | **Les Hauts-de-Forme** | lynx | `fils-de-fer` | `notables` | `lynx` |
| La Compagnie | Les Gris | petits humains à la peau grise | Les Gris | **Les Sang-Froid** | crotales | `vif-argent` | `gris` | `crotales` |
| The River | Humains | humains | Humains | **Humains** | humains | `humains-river` | `humains` | `humains` |
| The River | Les Veilleurs | géants des montagnes | Les Cerfs | **Les Grands-Bois** | cerfs | `ramures` | `cerfs` | `cerfs` |
| The River | Les Cerfs | peuple de la forêt, avec des bois de cerf | Les Veilleurs | **Les Veilleurs** | chouettes | `ondins` | `veilleurs` | `chouettes` |
| The River | Les Ronces | petit peuple des buissons | Les Galets (Les Ronces avant le 26 décembre) | **Les Galets** | tortues | `oreillards` | `galets` | `tortues` |
| Les Bannis | Humains | humains | Humains | **Humains** | humains | `humains-burned` | `humains` | `humains` |
| Les Bannis | Les Fourneaux | grands costauds des forges | Les Fourneaux | **Les Dents-de-Scie** | crocodiles | `vert-de-gris` | `fourneaux` | `crocodiles` |
| Les Bannis | Les Gueules-Noires | petits mineurs barbus | Les Gueules-Noires | **Les Frères-de-Lune** | loups | `fouisseurs` | `gueules-noires` | `loups` |
| Les Bannis | Les Étincelles | petits à la peau bleue | Les Étincelles | **Les Têtes-Brûlées** | ratons laveurs | `escarbilles` | `etincelles` | `ratons` |

**Attention à The River.** Deux peuples échangent leurs classes par rapport à nos envois du 25 décembre : Les Grands-Bois (cerfs) prennent les classes des costauds, Les Veilleurs (chouettes) celles du peuple fin. Dans le jeu, c'est simple : garde les clés et leurs listes de classes, change seulement le nom affiché. Si tu as une autre table rangée par nom de peuple (`cerfs`, `veilleurs`), c'est là qu'il faut échanger les classes.

- `ramures` s'appelle « Les Veilleurs » dans le jeu. Il devient **Les Grands-Bois** (cerfs) et garde ses classes : Gardien du Gué, Lame-Double, Guérisseur, Conteur, Protecteur.
- `ondins` s'appelle « Les Cerfs » dans le jeu. Il devient **Les Veilleurs** (chouettes) et garde ses classes : Bûcheron, Lame-Double, Pisteur, La Nuit, Cartomancien, Feu-Follet, Sourcier.

Les listes de classes des dix autres peuples ne changent pas non plus.

## 2. Les classes : ancien nom, nom actuel

**Les 33 classes gardent leur nom actuel.** L'ancien nom est là parce que la clé du jeu l'utilise encore. Aucune clé ne change.

| Maison | Ancien nom (avant le 11 décembre) | Nom actuel | Clé dans le jeu | Clé dans les fichiers 3D | Clé dans ce zip | Peuples qui la jouent |
|---|---|---|---|---|---|---|
| La Compagnie | même nom | **Cuirassier** | `cuirassier` | `cuirassier` | `cuirassier` | Humains, La Vieille Garde, Les Hauts-de-Forme, Les Sang-Froid |
| La Compagnie | même nom | **Porte-Étendard** | `porte-etendard` | `porte-etendard` | `porte-etendard` | Humains, La Vieille Garde, Les Hauts-de-Forme, Les Sang-Froid |
| La Compagnie | Sabreur | **Le Duelliste** | `sabreur` | `duelliste` | `duelliste` | Humains, La Vieille Garde, Les Hauts-de-Forme, Les Sang-Froid |
| La Compagnie | Tireur d'élite | **Le Fusilier** | `tireur-d-elite` | `fusilier` | `fusilier` | Humains, La Vieille Garde, Les Sang-Froid |
| La Compagnie | Espion | **L'Agent** | `espion` | `agent` | `agent` | Humains, Les Sang-Froid |
| La Compagnie | même nom | **Artilleur** | `artilleur` | `artilleur` | `artilleur` | Humains, Les Hauts-de-Forme |
| La Compagnie | même nom | **Ingénieur** | `ingenieur` | `ingenieur` | `ingenieur` | Humains, Les Hauts-de-Forme |
| La Compagnie | Chimiste | **L'Alchimiste** | `chimiste` | `alchimiste` | `alchimiste` | Humains, Les Hauts-de-Forme, Les Sang-Froid |
| La Compagnie | Spirite | **L'Occultiste** | `spirite` | `occultiste` | `occultiste` | Humains, Les Hauts-de-Forme, Les Sang-Froid |
| La Compagnie | même nom | **Chirurgien** | `chirurgien` | `chirurgien` | `chirurgien` | Humains, La Vieille Garde, Les Hauts-de-Forme |
| La Compagnie | même nom | **Brancardier** | `brancardier` | `brancardier` | `brancardier` | Humains |
| La Compagnie | Clairon | **Le Crieur** | `clairon` | `crieur` | `crieur` | Humains, La Vieille Garde, Les Sang-Froid |
| The River | même nom | **Gardien du Gué** | `gardien-du-gue` | `gardien-du-gue` | `gardien-du-gue` | Humains, Les Grands-Bois, Les Galets |
| The River | même nom | **Bûcheron** | `bucheron` | `bucheron` | `bucheron` | Humains, Les Veilleurs, Les Galets |
| The River | Coureur des Bois | **Le Lame-Double** | `coureur-des-bois` | `lame-double` | `lame-double` | Humains, Les Grands-Bois, Les Veilleurs |
| The River | Trappeur | **Le Pisteur** | `trappeur` | `pisteur` | `pisteur` | Humains, Les Veilleurs, Les Galets |
| The River | Ombre | **La Nuit** | `ombre` | `nuit` | `la-nuit` | Les Veilleurs, Les Galets |
| The River | même nom | **Cartomancien** | `cartomancien` | `cartomancien` | `cartomancien` | Les Veilleurs, Les Galets |
| The River | Lanternier | **Le Feu-Follet** | `lanternier` | `feu-follet` | `feu-follet` | Les Veilleurs, Les Galets |
| The River | Herboriste | **Le Sourcier** | `herboriste` | `sourcier` | `sourcier` | Humains, Les Veilleurs, Les Galets |
| The River | même nom | **Guérisseur** | `guerisseur` | `guerisseur` | `guerisseur` | Humains, Les Grands-Bois |
| The River | même nom | **Conteur** | `conteur` | `conteur` | `conteur` | Humains, Les Grands-Bois |
| The River | Veilleur | **Le Protecteur** | `veilleur` | `protecteur` | `protecteur` | Humains, Les Grands-Bois |
| Les Bannis | même nom | **Cogneur** | `cogneur` | `cogneur` | `cogneur` | Humains, Les Dents-de-Scie, Les Frères-de-Lune, Les Têtes-Brûlées |
| Les Bannis | Briseur de Rails | **Le Saboteur** | `briseur-de-rails` | `saboteur` | `saboteur` | Humains, Les Dents-de-Scie, Les Frères-de-Lune |
| Les Bannis | même nom | **Enragé** | `enrage` | `enrage` | `enrage` | Humains, Les Dents-de-Scie, Les Frères-de-Lune |
| Les Bannis | même nom | **Chasseur de primes** | `chasseur-de-primes` | `chasseur-de-primes` | `chasseur-de-primes` | Humains, Les Frères-de-Lune, Les Têtes-Brûlées |
| Les Bannis | même nom | **Coupe-Gorge** | `coupe-gorge` | `coupe-gorge` | `coupe-gorge` | Humains, Les Têtes-Brûlées |
| Les Bannis | Dynamiteur | **La Mèche** | `dynamiteur` | `meche` | `la-meche` | Humains, Les Frères-de-Lune, Les Têtes-Brûlées |
| Les Bannis | même nom | **Fossoyeur** | `fossoyeur` | `fossoyeur` | `fossoyeur` | Humains, Les Têtes-Brûlées |
| Les Bannis | Charlatan | **Le Doc** | `charlatan` | `doc` | `doc` | Humains, Les Frères-de-Lune |
| Les Bannis | Distillateur | **Le Contrebandier** | `distillateur` | `contrebandier` | `contrebandier` | Les Dents-de-Scie, Les Têtes-Brûlées |
| Les Bannis | Meneur | **Le Gueulard** | `meneur` | `gueulard` | `gueulard` | Humains, Les Dents-de-Scie, Les Frères-de-Lune, Les Têtes-Brûlées |

## 3. Ce qui remplace ce que tu as déjà

| Sujet | Ce que tu as | Maintenant | À changer dans le jeu |
|---|---|---|---|
| Les 4 écrans d'accueil (`ecrans-bienvenue-originaux.zip`, 27 décembre) | Titre et trois maisons | Titre et La Compagnie : mêmes images. The River : la tortue porte son chapeau en carapace. Les Bannis : le crocodile est vert. | Prendre les images de `debut/neuf/` |
| Les noms des peuples | Anciens noms, voir tableau 1 | Neuf noms de peuples de bêtes, Humains inchangé | Le nom affiché, pas la clé |
| Le choix du peuple | Une liste à gauche de l'écran de classe | Un écran de plus avant : quatre bandes, une par peuple. La liste à gauche reste. | Écran à ajouter (`page.html?m=bannis&e=peuples`) |
| La page d'un peuple | Un portrait et trois textes | Un dessin à deux persos, une phrase, son premier mot, ses classes, et le bouton « Son histoire » | Images `duo-*`, textes du JSON |
| Les vignettes des classes | Un portrait par classe | Le portrait suit le peuple et le genre choisis | Images `v-<classe>-<peuple>-<genre>` |
| La fiche d'une classe | Phrase, texte court, jauges, spécialités | Pareil, plus le bouton « Son histoire » | Un bouton, et `story` à ajouter pour les classes |
| Les textes des maisons, des peuples et des classes | `motto`, `tagline`, `story` et `play` du jeu | Réécrits, voir partie 5 | Remplacer les textes |
| La phrase de The River | « La terre ne nous appartient pas. C'est nous qui lui appartenons. » | « La terre n'est pas à nous, c'est nous qui sommes à elle. » | Le texte |

Ce qui ne change pas : les trois maisons, les 33 classes, leurs rôles, leurs jauges, leurs spécialités, le combat.

## 4. Les images du zip

| Fichier | Ce que c'est |
|---|---|
| `debut/neuf/title.webp`, `logo.webp` | L'écran titre et son logo |
| `debut/neuf/the-house.cast.webp`, `the-river.cast.webp`, `the-burned.cast.webp` | Les trois maisons |
| `img/carte-<maison>-<peuple>-<genre>.webp` | Les bandes du choix du peuple |
| `img/duo-<maison>-<peuple>.webp` | La page d'un peuple |
| `img/fond-<maison>.webp` | Le décor derrière le perso |
| `img/classe-<classe>-detoure.webp` | Le perso dessiné, sans décor |
| `img/v-<classe>-<peuple>-<genre>.webp` | Les vignettes, 178 en tout |

**Le perso au milieu de l'écran doit rester le vrai perso 3D du joueur**, avec son peuple et son genre. Le dessin sans décor tient sa place dans nos images, et il n'existe qu'un dessin par classe.

Les écrans tiennent sur un téléphone de 667 x 375. Les polices du zip sont proches de celles du jeu : garde les tiennes.

## 5. Tous les textes

Rangés par clé du jeu, avec tes noms de champs : `motto` et `tagline` pour la phrase, `story.origin`, `story.why` et `story.play` pour les trois paragraphes de l'histoire, dans cet ordre. `resume` est le texte court : pour une classe, il remplace `sheet.play`. `premier_mot` est le mot affiché sur la page du peuple. Le même JSON est dans le zip : `textes.json`.

```json
{
 "maisons": {
  "the-house": {
   "name": "La Compagnie",
   "motto": "L'ordre, le progrès et un salaire chaque samedi.",
   "resume": "Les gens du rail, les ours, les lynx et les crotales. Le camp de l'ordre : uniformes, discipline et armes modernes.",
   "story": {
    "origin": "Il y a cent ans, le Grand Orage a fendu la terre dans trois directions. Du côté des montagnes, les gens du rail ont ramassé des pierres dorées. Une seule tirait un train plus loin que cent wagons de charbon. Ils ont compris avant tout le monde ce que ça valait.",
    "why": "La Compagnie a posé la voie d'un bout à l'autre du pays. Chaque ville qu'elle touche reçoit une gare, une école et une prison. Elle paie chaque samedi. Les ours, les lynx et les crotales ont signé avec elle, et ses ennemis rappellent que les premiers ne savaient pas lire leur contrat.",
    "play": "Elle croit aux contrats, aux horaires et à la paie. Depuis le dernier Deal, elle veut la grotte violette pour la compter et la partager à sa façon. Ici tu portes l'uniforme, tu as les armes les plus modernes et tu es du côté de la loi. Même quand la loi a tort."
   }
  },
  "the-river": {
   "name": "The River",
   "motto": "La terre n'est pas à nous, c'est nous qui sommes à elle.",
   "resume": "Les gens du fleuve, les cerfs, les chouettes et les tortues. Le camp de la nature et des anciens : moins d'armes modernes, plus de magie.",
   "story": {
    "origin": "Les gens du fleuve étaient là bien avant le premier train. Quand le Grand Orage a fendu la terre, les pierres vertes sont sorties de leur côté, le long des berges. La verte soigne. Ici personne ne commande : on écoute les anciens et on se bat ensemble quand il le faut.",
    "why": "Au premier printemps, The River a recueilli les bêtes qui venaient de se lever et leur a appris à lire. Les cerfs, les chouettes et les tortues sont restés. Ses ennemis rappellent l'hiver de fièvre où elle a fermé le fleuve et laissé une ville du rail sans pierre verte.",
    "play": "Elle croit à ce qui dure. Elle veut garder la grotte violette comme elle garde l'eau, pour que personne ne la vide. Ici tu as moins d'armes modernes et plus de magie, tu connais le terrain par cœur et tu te bats pour ce qui existe déjà."
   }
  },
  "the-burned": {
   "name": "Les Bannis",
   "motto": "Rejetés par tous. Et ensemble, enfin.",
   "resume": "Ceux dont personne ne voulait, les loups, les crocodiles et les ratons laveurs. Le camp des hors-la-loi : dynamite, coups bas et fraternité.",
   "story": {
    "origin": "Les deux autres maisons les ont chassés : forçats évadés, déserteurs, bandits, et tous ceux qu'on trouvait trop différents. Ils ont marché jusqu'aux terres brûlées, là où le Grand Orage a laissé des pierres rouges. La rouge brûle. Ils s'y sont sentis chez eux.",
    "why": "Ils ont ouvert leur porte à tous. Les loups, les crocodiles et les ratons laveurs y ont trouvé une place. Chacun choisit son nom en arrivant et personne ne demande d'où il vient. Leurs ennemis parlent des convois attaqués, et de la rouge vendue aux deux camps d'une même querelle.",
    "play": "Ils ne veulent aucune loi. Une seule règle tient : on ne trahit pas les siens. Pour eux, la grotte violette est à celui qui la prend. Ici tu te bats à la dynamite et aux coups bas, avec plus de bruit que d'ordre, et il y a toujours quelqu'un pour te relever."
   }
  }
 },
 "peuples": {
  "humains-house": {
   "name": "Humains",
   "animal": "humains",
   "tagline": "Ceux qui ont signé le contrat.",
   "resume": "Les gens du rail, venus par les premiers trains. Le choix équilibré : bon partout, et les 12 classes de La Compagnie lui sont ouvertes.",
   "story": {
    "origin": "Ils sont venus de l'Est par milliers, dans les premiers trains à charbon : des soldats sans guerre et des familles qui fuyaient la misère des grandes villes. La Compagnie leur a donné un billet et une parcelle au bord de la voie. Puis l'orage a fendu la terre, et ils ont ramassé la pierre dorée.",
    "why": "Tous n'ont pas le don. Beaucoup serrent une dorée dans leur poing et ne sentent rien. Les autres la portent sur la poitrine et ne la quittent plus : sans elle, ils redeviennent des gens ordinaires. Ils doivent leur maison et leur paie à La Compagnie, et ils le savent.",
    "play": "Ils ne sont pas cruels. Ils ont choisi l'ordre parce qu'ils ont connu la misère, et ils préfèrent ne pas relire les contrats que les bêtes ont signés sans savoir lire. C'est le choix équilibré : ni le plus fort ni le plus rapide, mais bon partout, dans les douze classes de la maison."
   },
   "classes": [
    "cuirassier",
    "porte-etendard",
    "sabreur",
    "tireur-d-elite",
    "espion",
    "artilleur",
    "ingenieur",
    "chimiste",
    "spirite",
    "chirurgien",
    "brancardier",
    "clairon"
   ]
  },
  "ecailles": {
   "name": "La Vieille Garde",
   "animal": "ours",
   "tagline": "Deux mètres de muscles en uniforme.",
   "resume": "Les ours de La Compagnie. On les place devant : ils encaissent pour les autres et n'ont jamais manqué un appel en cent ans.",
   "premier_mot": "Présent !",
   "story": {
    "origin": "Chaque matin, dans chaque fort de La Compagnie, le sergent fait l'appel. En cent ans, pas un ours n'y a manqué. Le premier a regardé ça depuis la crête, tout un hiver. Un matin, un soldat manquait. À la porte, une grosse voix a répondu : « Présent. » Le commis l'a écrit sur le registre.",
    "why": "Ses descendants portent ce nom. On les appelle La Vieille Garde : c'est le plus ancien régiment de bêtes de la maison. Les premiers ont signé d'une empreinte de patte un contrat qu'ils ne savaient pas lire. Ils l'ont tenu quand même, et ils le rappellent volontiers.",
    "play": "Leurs ennemis disent qu'un ours ne discute jamais un ordre, même mauvais. Eux répondent qu'une parole donnée se tient. Avec un ours, tu es le plus gros du régiment et les autres s'abritent derrière toi : Cuirassier ou Porte-Étendard pour encaisser, Chirurgien pour remettre tes camarades debout."
   },
   "classes": [
    "cuirassier",
    "porte-etendard",
    "sabreur",
    "tireur-d-elite",
    "chirurgien",
    "clairon"
   ]
  },
  "fils-de-fer": {
   "name": "Les Hauts-de-Forme",
   "animal": "lynx",
   "tagline": "Ils ne tirent pas. Ils décident qui tire.",
   "resume": "Les lynx, tous en haut-de-forme. Ils tiennent les comptes et les laboratoires. Les quatre classes de mage de la maison leur sont ouvertes.",
   "premier_mot": "Faux.",
   "story": {
    "origin": "Dans n'importe quel bureau de La Compagnie, regarde qui est assis au bout de la table : un lynx en haut-de-forme. Il y a cent ans, le premier était dehors, sur le rebord de la fenêtre. Tous les soirs, il regardait un commis recompter la paie.",
    "why": "Un soir, il est entré, a posé une patte sur la colonne et a dit : « Faux. » Il manquait trois pierres. Depuis, aucun compte ne part sans la griffe d'un Haut-de-Forme. Le chapeau, ils l'ont pris aux directeurs et ne l'ont plus quitté : tous le portent, même par-dessus un masque à gaz.",
    "play": "Qui tient les comptes décide qui est payé, et qui part au front. Les autres peuples y pensent à chaque paie. Si tu aimes avoir un coup d'avance, prends le chapeau. Ingénieur, Alchimiste, Occultiste ou Artilleur : tu règles le combat de loin, et ton chapeau ne bouge pas."
   },
   "classes": [
    "cuirassier",
    "porte-etendard",
    "sabreur",
    "artilleur",
    "ingenieur",
    "chimiste",
    "spirite",
    "chirurgien"
   ]
  },
  "vif-argent": {
   "name": "Les Sang-Froid",
   "animal": "crotales",
   "tagline": "Quand on entend la sonnette, c'est trop tard.",
   "resume": "Les crotales de La Compagnie. Rapides et discrets, ils frappent puis disparaissent. Ils ont choisi leur camp pour la paie, et ne s'en cachent pas.",
   "premier_mot": "Trop tard.",
   "story": {
    "origin": "Ce sont les seules bêtes de La Compagnie à avoir négocié leur contrat. Le premier dormait depuis des mois dans le coffre de la paie, au chaud sur les pierres dorées. Une nuit, un voleur force la serrure. Il entend la sonnette, puis une voix : « Trop tard. »",
    "why": "Au matin, La Compagnie offre un contrat au serpent. Il ne sait pas lire. Il se fait répéter le prix trois fois, puis il demande le triple. Depuis, les Sang-Froid gardent ses coffres et règlent ce qu'elle préfère ne pas signer elle-même.",
    "play": "Ils ne croient pas à l'ordre. Ils croient au prix, et tout le monde le sait, La Compagnie la première. Leur sonnette, on ne l'entend que s'ils le veulent bien. Agent, Duelliste ou Fusilier : avec eux tu frappes en premier, et tu n'es plus là quand l'ennemi se retourne."
   },
   "classes": [
    "cuirassier",
    "porte-etendard",
    "sabreur",
    "tireur-d-elite",
    "espion",
    "chimiste",
    "spirite",
    "clairon"
   ]
  },
  "humains-river": {
   "name": "Humains",
   "animal": "humains",
   "tagline": "Ils étaient là bien avant le premier train.",
   "resume": "Les gens du fleuve. Ils connaissent chaque piste et chaque saison. Le choix équilibré de The River : 8 classes sur 11 leur sont ouvertes.",
   "story": {
    "origin": "Quand les arpenteurs de La Compagnie sont arrivés avec leurs piquets, les gens du fleuve les ont regardés planter sans rien dire. Puis ils ont attendu la crue. Au printemps, il ne restait pas un piquet. Ils vivaient là bien avant le premier train, et ils connaissent chaque piste et chaque saison.",
    "why": "Après l'orage, la pierre verte est sortie le long de leurs berges, et ceux qui ont le don ont appris à soigner avec. Ils ont accueilli les premières bêtes réveillées et leur ont appris à lire. Ils disent que la terre n'est à personne. Essaie quand même de t'y installer sans leur demander.",
    "play": "Chez eux, on ne devient pas chef : on devient vieux, et alors on t'écoute. C'est le peuple le plus souple de The River, à l'aise devant comme au soin. Tu n'auras ni les cartes ni les feux follets : ces magies-là, les chouettes et les tortues les gardent pour elles."
   },
   "classes": [
    "gardien-du-gue",
    "bucheron",
    "coureur-des-bois",
    "trappeur",
    "herboriste",
    "guerisseur",
    "conteur",
    "veilleur"
   ]
  },
  "ramures": {
   "name": "Les Grands-Bois",
   "animal": "cerfs",
   "tagline": "Le village les chassait. Ils gardent le village.",
   "resume": "Les cerfs de The River : énormes, musclés, de très grands bois. Ils se placent devant et protègent tout le groupe.",
   "premier_mot": "Pas ici !",
   "story": {
    "origin": "Pendant dix ans, les gens du gué ont chassé le même vieux cerf sans l'avoir. Puis des prospecteurs ont remonté le fleuve avec des pelles. Le village a fait barrage : ils étaient douze. Le cerf est sorti du bois, seul. Il s'est planté dans le gué, à côté de ses chasseurs, et il a dit : « Pas ici. »",
    "why": "Les prospecteurs sont repartis. Depuis, plus personne sur le fleuve ne chasse le cerf, et les Grands-Bois se placent devant quand The River se bat. Ils n'ont pas oublié les dix ans. Ils n'en disent rien, mais aucun ne tourne le dos à un arc tendu, même celui d'un ami.",
    "play": "Ce sont les costauds de la maison : énormes, musclés, avec des bois qu'on voit de loin. Avec eux, tu protèges : presque toutes leurs classes tiennent le front ou soignent. Seule la Lame-Double est là pour frapper."
   },
   "classes": [
    "gardien-du-gue",
    "coureur-des-bois",
    "guerisseur",
    "conteur",
    "veilleur"
   ]
  },
  "ondins": {
   "name": "Les Veilleurs",
   "animal": "chouettes",
   "tagline": "Un Veilleur ne fait aucun bruit.",
   "resume": "Les chouettes de The River. Le peuple fin et agile : il voit la nuit, ne fait aucun bruit et frappe avant d'être vu.",
   "premier_mot": "Chut.",
   "story": {
    "origin": "Si tu traverses la forêt du fleuve la nuit et que tu n'entends plus rien, ni grillon ni branche, c'est qu'un Veilleur marche au-dessus de toi. Ne lève pas la tête. Il t'a vu depuis longtemps, et il a déjà décidé si tu passais.",
    "why": "La première a suivi des chasseurs du fleuve qui rentraient en parlant fort. Elle s'est posée devant eux et a dit : « Chut. » Ils se sont tus. Cent pas plus loin, des prospecteurs armés sont passés sans les voir. Depuis, The River ne campe jamais sans un Veilleur dans les arbres.",
    "play": "Ils savent ce que chacun fait la nuit, et ils ne disent pas tout. Sur le fleuve, on les remercie et on ferme quand même ses volets. Ils ne volent pas : leurs ailes les aident à bondir. Avec eux tu es fin, rapide, et tu frappes le premier : Pisteur, La Nuit, ou mage des cartes et des feux."
   },
   "classes": [
    "bucheron",
    "coureur-des-bois",
    "trappeur",
    "ombre",
    "cartomancien",
    "lanternier",
    "herboriste"
   ]
  },
  "oreillards": {
   "name": "Les Galets",
   "animal": "tortues",
   "tagline": "Tu croyais que c'était un rocher.",
   "resume": "Les tortues du fleuve. Petits et durs, ils attendent le bon moment, avec l'histoire de leur famille peinte sur le dos.",
   "premier_mot": "Patience.",
   "story": {
    "origin": "Il y a cent ans, un pêcheur du fleuve s'asseyait chaque matin sur le même rocher. Un matin sans poisson, il jure et jette sa canne. Le rocher dit : « Patience. » C'était une tortue. Elle savait parler depuis des années et n'avait encore rien eu à dire.",
    "why": "Les Galets vivent là où le fleuve ralentit, entre les pierres et les roseaux. Chaque carapace peinte raconte une famille : quand un enfant grandit, les anciens ajoutent un dessin. Et le chapeau de chacun est taillé dans la carapace d'un ancien qui n'est plus là.",
    "play": "Ils n'oublient rien, les rancunes non plus. Qui veut passer le fleuve leur laisse du tabac sur la berge. Ceux qui oublient traversent au mauvais endroit. Les Galets sont petits, durs, presque invisibles dans les cailloux. Ils attendent le bon moment, et c'est toi qui tombes."
   },
   "classes": [
    "gardien-du-gue",
    "bucheron",
    "trappeur",
    "ombre",
    "cartomancien",
    "lanternier",
    "herboriste"
   ]
  },
  "humains-burned": {
   "name": "Humains",
   "animal": "humains",
   "tagline": "Une prime sur la tête et rien à regretter.",
   "resume": "Forçats évadés, déserteurs, bandits. Des hors-la-loi débrouillards qui se battent pour les leurs. Le choix équilibré : 9 classes sur 10.",
   "story": {
    "origin": "Dans chaque gare de La Compagnie, un mur est couvert d'affiches : un visage, un nom, un prix. Ceux qui sont dessus ont marché jusqu'aux terres brûlées. Ils ont décroché leur affiche en partant, et ils l'ont clouée au-dessus de leur lit. Entre eux, ils comparent les prix.",
    "why": "Le nom sur l'affiche n'est plus le leur : chacun en choisit un autre en arrivant, et personne ne demande l'ancien. Certains sont là pour un crime, d'autres pour une dette ou un ordre refusé. On ne trie pas. C'est leur fierté et leur problème : ton voisin de table a peut-être fait bien pire que toi.",
    "play": "Avec la pierre rouge, ceux qui ont le don font sauter, brûlent ou recousent. Les autres se débrouillent, et ils sont bons pour ça. Aucun peuple des Bannis n'a autant de choix : neuf classes sur dix te sont ouvertes. Seul le métier de Contrebandier reste aux crocodiles et aux ratons laveurs."
   },
   "classes": [
    "cogneur",
    "briseur-de-rails",
    "enrage",
    "chasseur-de-primes",
    "coupe-gorge",
    "dynamiteur",
    "fossoyeur",
    "charlatan",
    "meneur"
   ]
  },
  "vert-de-gris": {
   "name": "Les Dents-de-Scie",
   "animal": "crocodiles",
   "tagline": "Quand ils chargent, tout le monde suit.",
   "resume": "Les crocodiles des terres rouges, les costauds des Bannis. Ils encaissent, chargent les premiers et entraînent toute la bande derrière eux.",
   "premier_mot": "Suivant !",
   "story": {
    "origin": "Une chaîne de bagnards traverse une rivière boueuse des terres rouges, tous attachés au même fer. Les gardes sont restés sur la berge. Un crocodile sort de l'eau. Les bagnards ferment les yeux. Il casse le premier fer d'un coup de mâchoire et dit : « Suivant. »",
    "why": "Il les a tous libérés, un fer après l'autre, comme une scie. Le nom des Dents-de-Scie vient de là et ils en sont fiers : là où ils passent, personne ne reste enchaîné. Leurs ennemis racontent autre chose : des convois retrouvés ouverts comme des boîtes, sans personne pour dire ce qui s'est passé.",
    "play": "Avant de parler, ils dormaient dans la vase des terres rouges, sur les pierres encore tièdes. Ce sont les plus gros et les plus lourds des Bannis. On les met devant, ils chargent les premiers et tout le monde suit. Avec eux tu encaisses beaucoup, et tu ne lâches pas ce que tu as mordu."
   },
   "classes": [
    "cogneur",
    "briseur-de-rails",
    "enrage",
    "distillateur",
    "meneur"
   ]
  },
  "fouisseurs": {
   "name": "Les Frères-de-Lune",
   "animal": "loups",
   "tagline": "On ne laisse personne par terre.",
   "resume": "Les loups des Bannis. Increvables : ils tiennent le front, font sauter ce qui gêne et ne lâchent jamais un des leurs.",
   "premier_mot": "Debout !",
   "story": {
    "origin": "Le premier mot qu'une bête ait jamais dit, c'est un loup qui l'a dit. Une nuit de gel, un bagnard évadé s'est couché pour mourir. Un loup s'est dressé devant lui et a dit : « Debout. » Personne n'a gardé le nom de l'homme. Le loup, lui, s'est appelé Debout.",
    "why": "Depuis, chez Les Bannis, chacun choisit son nom en arrivant. Les loups appellent « frère » quiconque ils ont relevé une fois. Les soirs de lune, ils disent tous les noms à voix haute, vivants et morts. Un Frère-de-Lune suit son frère même quand il a tort : des villages ont payé la colère d'un seul.",
    "play": "Ils sont increvables. Avec eux tu peux presque tout faire : Cogneur ou Saboteur devant, Enragé au milieu, La Mèche ou Chasseur de primes de loin, Doc pour recoudre. Et si tu tombes, il y aura quelqu'un pour te dire le mot."
   },
   "classes": [
    "cogneur",
    "briseur-de-rails",
    "enrage",
    "chasseur-de-primes",
    "dynamiteur",
    "charlatan",
    "meneur"
   ]
  },
  "escarbilles": {
   "name": "Les Têtes-Brûlées",
   "animal": "ratons",
   "tagline": "Petits, masqués, et la mèche déjà allumée.",
   "resume": "Les ratons laveurs des Bannis. Petits, masqués, toujours prêts à tout faire sauter. Fragiles, mais très malins.",
   "premier_mot": "Recule !",
   "story": {
    "origin": "Un fourgon de prison roule vers les terres rouges. Dedans, une femme enchaînée. Sur le toit, un raton laveur fouille les caisses : il cherchait du pain, il trouve de la dynamite. Il en colle un bâton sur la serrure et dit à travers les barreaux : « Recule. »",
    "why": "La porte a sauté, un bout du toit aussi, et un peu du raton. Il en a gardé le poil roussi, et tout son peuple un nom : les Têtes-Brûlées. Depuis, ils ouvrent tout ce qui est fermé : coffres, wagons, prisons. Chez Les Bannis, on les adore, et on recompte sa dynamite après leur passage.",
    "play": "Ce sont les plus petits de la maison et les plus fragiles. Ils compensent avec leurs mains, de la ruse et beaucoup trop de poudre. Si tu aimes passer par où personne ne regarde, prends-les : Coupe-Gorge, Contrebandier, Fossoyeur ou La Mèche. Et quand l'un d'eux te dit de reculer, recule."
   },
   "classes": [
    "cogneur",
    "chasseur-de-primes",
    "coupe-gorge",
    "dynamiteur",
    "fossoyeur",
    "distillateur",
    "meneur"
   ]
  }
 },
 "classes": {
  "cuirassier": {
   "name": "Cuirassier",
   "tagline": "Le mur de La Compagnie.",
   "resume": "Le tank le plus solide de la maison, en armure de plaques. Tu gardes un allié, tu attires les coups et tu étourdis au bouclier.",
   "story": {
    "origin": "L'armure d'un Cuirassier pèse plus lourd que ce qu'il y a dedans. Sans une pierre dorée sur la poitrine, personne ne ferait trois pas avec. C'est la dorée qui fait avancer les trains, et c'est elle qui fait avancer ce mur d'acier. La Compagnie l'a inventé pour escorter les wagons de la paie.",
    "why": "Les Cuirassiers se placent entre le danger et le reste du rang, et n'en bougent plus. Au régiment, on dit qu'on ne passe pas le mur : on en fait le tour, et c'est long. On a aussi vu le mur se dresser devant des gens qui venaient seulement réclamer leur paie. Un mur ne choisit pas où on le pose.",
    "play": "C'est la classe la plus solide de la maison, et la plus simple à prendre en main. Tu te places devant un allié pour prendre ses coups, tu forces les ennemis à te viser et tu les étourdis au bouclier. Tes dégâts restent moyens. Pendant qu'on tape sur toi, personne ne tape sur les autres."
   }
  },
  "porte-etendard": {
   "name": "Porte-Étendard",
   "tagline": "Le drapeau ne tombe jamais.",
   "resume": "Un tank en armure qui chante. Tu tiens le front, et tes chants protègent et soignent un peu tout ton groupe.",
   "story": {
    "origin": "Dans chaque régiment de La Compagnie, quelqu'un porte l'étendard. La règle a cent ans : tant qu'il est debout, personne ne recule. Alors on choisit pour ça les têtes les plus dures, on leur ferme une armure bleu et or sur le dos, et on les place au premier rang.",
    "why": "Les Porte-Étendard ne se battent pas seuls. Ils chantent, et tout le rang chante avec eux. Ceux qui entendent le chant encaissent mieux et se relèvent plus vite. On raconte moins l'autre moitié : des régiments entiers sont restés sur place parce que le drapeau tenait encore.",
    "play": "Si tu aimes être devant et que les autres comptent sur toi, prends l'étendard. Tu gardes un allié, tu attires les coups sur ton armure et tu chantes pour tout le monde. Tu frappes moins fort qu'un Duelliste, mais avec toi le groupe tient bien plus longtemps."
   }
  },
  "sabreur": {
   "name": "Le Duelliste",
   "tagline": "Deux lames, aucune excuse.",
   "resume": "Le bretteur de La Compagnie. Tu frappes vite avec une arme dans chaque main et tu esquives au lieu d'encaisser.",
   "story": {
    "origin": "La Compagnie a un règlement pour tout, même pour se battre. Entre officiers, un désaccord se règle à l'aube, à la lame, devant témoin, et s'arrête au premier sang. Il a bien fallu des maîtres pour enseigner ça. Les Duellistes viennent de là.",
    "why": "Ils se battent une lame dans chaque main et ne parent presque jamais : ils ne sont déjà plus là. Leur fierté, c'est de toucher où ils l'avaient annoncé. Leur défaut, c'est le règlement lui-même : dans une maison où le duel est permis, on monte vite en grade quand la place du dessus se libère.",
    "play": "Tu fais beaucoup de dégâts au contact et tu enchaînes les coups. Selon l'arme, tu fais saigner ou tu étourdis. Tu esquives mieux que tu n'encaisses : un tank tiendra toujours plus longtemps que toi. En dépannage tu peux garder un allié, le temps que quelqu'un de plus épais arrive."
   }
  },
  "tireur-d-elite": {
   "name": "Le Fusilier",
   "tagline": "On ne rate jamais deux fois.",
   "resume": "Le tireur d'élite de La Compagnie. Tu touches de très loin sans être vu, et tu repères les ennemis cachés pour ton groupe.",
   "story": {
    "origin": "Le long de la voie, il y a des tours de guet à perte de vue, et dans chaque tour quelqu'un qui attend. La Compagnie compte tout, les balles aussi : chacune est notée au registre, et celle qui manque sa cible est retenue sur la paie. Les Fusiliers ont appris à ne tirer qu'une fois.",
    "why": "Ils passent des jours couchés sous une bâche couleur de poussière, à regarder un point qui ne bouge pas. Ils voient ce qui se cache avant tout le monde. On leur reproche de tirer de si loin qu'ils ne savent jamais sur qui. Eux répondent que l'ordre était clair : personne n'approche du rail.",
    "play": "Tu touches de très loin, bien caché, et ton tir critique couche les cibles fragiles avant qu'elles comprennent d'où ça vient. Au contact tu es en danger. Garde tes distances, et sors le bouclier seulement les mauvais jours."
   }
  },
  "espion": {
   "name": "L'Agent",
   "tagline": "On ne les voit qu'une fois.",
   "resume": "L'espion de La Compagnie. Tu avances caché, tu choisis ta cible et tu frappes dans le dos, avec deux lames et du poison.",
   "story": {
    "origin": "Dans les registres de La Compagnie, tout le monde a un numéro, un grade et un jour de paie. Sauf eux. Les Agents n'existent sur aucune page. Quand un contrat ne peut pas se régler devant un juge, quelqu'un écrit un nom sur un papier et le glisse sous une porte sans plaque.",
    "why": "Ils disent qu'une visite de nuit coûte moins cher qu'une bataille, et qu'ils ont évité plus de guerres que tous les régiments réunis. C'est peut-être vrai. Personne ne peut le vérifier, et c'est bien ce qui inquiète : ni témoin ni trace, et aucun compte à rendre.",
    "play": "Tu choisis un soigneur ou un tireur isolé, tu arrives sans être vu et tu frappes dans le dos. Tes poisons affaiblissent et ralentissent. Ça ne pardonne pas : si on te repère avant le premier coup, il ne te reste qu'à filer et à recommencer ailleurs."
   }
  },
  "artilleur": {
   "name": "Artilleur",
   "tagline": "Boum d'abord, questions après.",
   "resume": "La puissance de feu de la maison. Tu lances de grosses explosions de loin, sur plusieurs ennemis à la fois. Très fragile au contact.",
   "story": {
    "origin": "Pour faire passer la voie sous les montagnes, La Compagnie avait des équipes qui ouvraient la roche. Un jour, quelqu'un a serré sa pierre dorée un peu fort et la paroi est partie toute seule, sans poudre. On a cessé de leur donner des pioches. On leur a donné un grade.",
    "why": "Les Artilleurs n'ont pas de canon. La dorée pousse ce qu'on lui montre : le feu, le froid, la terre sous les pieds de l'ennemi. Ils calculent tout, au pas près. Les chefs de gare s'en méfient quand même : après leur passage, on ne retrouve pas toujours le pont qu'ils devaient défendre.",
    "play": "Personne dans la maison ne frappe aussi fort de loin, et tu touches tout un groupe d'un seul coup. Ton froid ralentit ceux qui courent vers toi, ta terre les repousse. Reste loin derrière les tanks : au contact, tu ne tiens pas."
   }
  },
  "ingenieur": {
   "name": "Ingénieur",
   "tagline": "Il y a une machine pour ça.",
   "resume": "L'inventeur. Tu poses de petites machines qui se battent pour toi, tu bloques l'ennemi et tu protèges ton groupe.",
   "story": {
    "origin": "Une topaze dorée tire un train. Un éclat gros comme un ongle fait marcher une machine pas plus haute qu'une botte. Les Ingénieurs l'ont compris les premiers, dans les ateliers de La Compagnie, en ramassant ce qui tombait de l'établi.",
    "why": "Un automate ici, un autre là, et l'ennemi a trois problèmes avant d'avoir vu qui les a posés. Chaque machine a un numéro et se répare, rien ne se jette. Dans les villes du rail, on les regarde de travers : un automate fait le travail de trois ouvriers et ne réclame pas sa paie le samedi.",
    "play": "C'est une classe difficile, pour qui aime préparer le terrain. Tes automates occupent les ennemis, ta vapeur les repousse, ton gel les cloue sur place et tes boucliers couvrent ton groupe. Seul, tout dépend de l'endroit où tu t'installes."
   }
  },
  "chimiste": {
   "name": "L'Alchimiste",
   "tagline": "Tout est question de dosage.",
   "resume": "Le chimiste. Tu endors, tu affaiblis et tu empoisonnes plutôt que de frapper fort. Tu décides du combat sans le finir.",
   "story": {
    "origin": "Pendant cent ans, avant chaque Deal, il a fallu vérifier que les pierres des autres maisons étaient bonnes. La Compagnie avait des chimistes pour ça. À force de broyer de la topaze et de la chauffer, ils ont respiré ce qu'il ne fallait pas. Ils ont pris des notes.",
    "why": "Le masque vient de là : on ne respire jamais ce qu'on prépare. Une pincée endort, deux affaiblissent, trois rongent lentement. Ils se vantent de ne presque jamais frapper. On raconte que les doses ont été réglées sur des volontaires payés double, et que tous ne sont pas venus toucher leur paie.",
    "play": "Tu endors un groupe entier, tu affaiblis l'ennemi le plus dangereux et tes poisons font le reste, sans se presser. Face à un seul adversaire, tu es à l'aise. Face à plusieurs, tout se joue sur celui que tu endors en premier."
   }
  },
  "spirite": {
   "name": "L'Occultiste",
   "tagline": "Son meilleur soldat n'a jamais été vivant.",
   "resume": "Tu lèves un golem qui se bat à ta place, et tu maudis tes ennemis pendant qu'il les occupe. Très fort en solo, fragile si on te vise.",
   "story": {
    "origin": "Les bêtes se sont levées après un hiver passé sur des pierres tièdes. Dans un bureau de La Compagnie, quelqu'un s'est demandé ce qui arriverait si on glissait une pierre dorée dans une chose qui n'a jamais vécu. Un tas d'argile et de ferraille s'est mis debout. Il attendait un ordre.",
    "why": "Les Occultistes appellent ça un golem. Il ne signe rien, ne touche aucune paie et ne refuse jamais : La Compagnie en raffole. Les bêtes l'aiment moins. Une chose qui se lève grâce à une pierre, ça leur rappelle quelqu'un. Quant à leurs malédictions, ce sont des clauses qu'on a oublié de lire.",
    "play": "Ton golem prend les coups pendant que tu affaiblis l'ennemi et que tes poisons le rongent. Tu soignes ta créature, pas tes camarades. Seul, tu vas très loin grâce à elle. Si l'ennemi comprend qu'il faut te viser toi, tu tombes vite."
   }
  },
  "chirurgien": {
   "name": "Chirurgien",
   "tagline": "Serre les dents, ça va piquer.",
   "resume": "Le médecin de La Compagnie. Tu soignes ton groupe, tu le renforces et tu remets les morts debout. Peu de dégâts, mais tout le monde te cherche.",
   "story": {
    "origin": "L'hiver de fièvre, The River a fermé le fleuve, et une ville du rail est restée sans pierre verte. La Compagnie a enterré ses morts, puis elle a juré de ne plus jamais dépendre de personne pour soigner les siens. Elle a ouvert une école. Les Chirurgiens en sont sortis.",
    "why": "La dorée ne soigne pas comme la verte. Elle fait avancer : entre leurs mains, elle fait repartir un cœur comme elle fait repartir un train. C'est plus rude, et ça marche. Ce qu'on leur pardonne moins, c'est l'ordre des lits : dans leurs hôpitaux, on passe d'abord quand on a un contrat en cours.",
    "play": "Tu soignes ton groupe, tu le renforces avant le combat et tu relèves ceux qui sont tombés. Tu peux frapper un peu de loin et ralentir qui s'approche. Seul, tu tiens longtemps sans faire grand mal. En groupe, c'est toi qu'on protège en premier."
   }
  },
  "brancardier": {
   "name": "Brancardier",
   "tagline": "Personne ne reste derrière.",
   "resume": "Un soigneur qui se bat au bâton. Tu soignes sans quitter la mêlée et tu rends plus forts ceux qui se battent à côté de toi.",
   "story": {
    "origin": "Leur bâton est un montant de brancard. Au début, ils étaient deux par blessé et ils couraient vers l'arrière. Puis les batailles sont devenues trop longues pour faire l'aller-retour. Ils ont gardé un montant chacun, et ils ont appris à soigner sur place, au milieu des coups.",
    "why": "Ils ont une seule règle, plus vieille que leur uniforme : personne ne reste derrière. Ils la tiennent pour tout le rang, du colonel au dernier arrivé. Ce sont aussi eux qui comptent ce que chaque ordre a coûté. C'est chez les Brancardiers que La Compagnie perd le plus de déserteurs.",
    "play": "Tu soignes au contact, là où les autres soigneurs n'osent pas venir. Ton bâton frappe correctement et ralentit l'adversaire. Tu es solide pour un soigneur, sans jamais faire les dégâts d'un Duelliste. On te veut au milieu du groupe, pas à l'arrière."
   }
  },
  "clairon": {
   "name": "Le Crieur",
   "tagline": "Écoutez, écoutez !",
   "resume": "Le crieur public de La Compagnie. Tes chants rendent ton groupe plus rapide et plus fort, et tu endors les ennemis qui foncent sur vous.",
   "story": {
    "origin": "Sept heures, quai numéro un. Quelqu'un monte sur une caisse et annonce l'heure des trains, le jour de la paie et les nouvelles du front. Au régiment, la même voix donne la cadence, et une troupe qui marche à la voix d'un Crieur arrive avant les autres.",
    "why": "Aucun n'a jamais annoncé un train en retard, et ils y tiennent. Mais ils n'annoncent que ce qu'on leur donne à lire : dans leur version du dernier Deal, La Compagnie n'a pas tiré la première. Et quand ils lisent le règlement en entier, l'ennemi s'endort avant l'article dix.",
    "play": "Tout ton groupe court plus vite et frappe plus fort tant que tu chantes. Tu endors ceux qui foncent sur vous. Tu fais peu de dégâts, tes lames servent surtout à te défendre. Si ça tourne mal, tu sais te cacher et disparaître. Sans toi, un groupe arrive toujours trop tard."
   }
  },
  "gardien-du-gue": {
   "name": "Gardien du Gué",
   "tagline": "Personne ne passe le gué.",
   "resume": "Le tank de The River. Tu tiens le front à la lance ou au bouclier, tu gardes un allié, et l'esprit du cerf te donne plus de vie.",
   "story": {
    "origin": "Un fleuve se traverse à un seul endroit, là où l'eau est basse : le gué. Qui tient le gué tient le fleuve. Le jour où des prospecteurs sont montés avec leurs pelles, ils étaient douze à faire barrage, et un vieux cerf est venu se planter à côté d'eux. Depuis, on monte la garde à treize.",
    "why": "Les Gardiens du Gué ne poursuivent personne. Ils se plantent dans l'eau jusqu'aux genoux et attendent. Ils appellent ça l'esprit du cerf : rester debout quand tout pousse. Prospecteur armé ou famille perdue, c'est pareil : on ne passe pas sans l'accord des anciens, qui prennent leur temps.",
    "play": "C'est le tank le plus simple à jouer de la maison. Lance pour frapper d'un peu plus loin, bouclier pour bloquer, arme lourde si tu veux faire mal. Tu gardes un allié et tu attires les ennemis sur toi. Tu frappes moyennement, et personne ne te fait reculer d'un pas."
   }
  },
  "bucheron": {
   "name": "Bûcheron",
   "tagline": "Les grands arbres tombent aussi.",
   "resume": "Tu frappes fort à la hache et tu casses les défenses de ta cible, pour que tout ton groupe lui fasse plus mal. Solide, mais lent.",
   "story": {
    "origin": "Sur le fleuve, on ne coupe pas un arbre sans l'accord des anciens. Les Bûcherons sont ceux qui ont le droit. Ils choisissent quel tronc tombe pour que la forêt dure, et ils le marquent à la craie. Quand La Compagnie est venue chercher du bois pour ses traverses, ils ont marqué autre chose.",
    "why": "Un grand arbre ne tombe pas au premier coup. On l'entaille du bon côté, et il se couche où on l'a décidé. Ils font pareil avec une armure : ils ouvrent, et les autres finissent. Dans les villes du rail, on raconte avoir trouvé leur trait de craie sur des portes, la veille d'une attaque.",
    "play": "C'est une classe facile et solide. Tes gros coups de hache font mal, et surtout tu casses les défenses de ta cible : tout ton groupe la frappe plus fort après toi. Tu peux garder un allié. Ton point faible, ce sont tes jambes : un ennemi qui fuit, tu ne le rattrapes pas."
   }
  },
  "coureur-des-bois": {
   "name": "Le Lame-Double",
   "tagline": "Une lame pour chaque main.",
   "resume": "Le coureur des bois de The River. Tu te bats avec deux armes, tu enchaînes très vite et tu frappes avant qu'on t'attrape.",
   "story": {
    "origin": "The River n'a ni rail ni télégraphe. Quand un village appelle à l'aide, quelqu'un part en courant à travers bois, de jour comme de nuit. On lui donne deux lames : une pour ouvrir le chemin, une pour ceux qui le suivent de trop près.",
    "why": "Les Lame-Double se battent comme on court, sans s'arrêter. Ils arrivent avant la nouvelle de leur départ, et ils sont repartis avant qu'on ait compté les blessés. Leurs ennemis ont remarqué autre chose : on ne court pas avec un prisonnier, et ils n'en ramènent jamais.",
    "play": "Prends-la si tu ne tiens pas en place. Deux armes, des coups qui s'enchaînent sans pause, et selon ce que tu as en main : des saignements, des étourdissements ou des coups précis. Tu encaisses moins qu'un Gardien du Gué, alors ne reste jamais au même endroit. Tu peux garder un allié en dépannage."
   }
  },
  "trappeur": {
   "name": "Le Pisteur",
   "tagline": "La piste se lit comme un livre.",
   "resume": "Le trappeur de The River. Tu tires à l'arc, caché dans les buissons, tu repères les ennemis cachés et tu finis au couteau.",
   "story": {
    "origin": "Avant l'orage, les Pisteurs nourrissaient le fleuve. Ils lisaient une trace dans la boue, et ils disaient l'heure du passage et le poids de la bête. Puis les bêtes se sont levées et se sont mises à parler. Il a fallu trouver autre chose à suivre.",
    "why": "Ils suivent maintenant ceux qui remontent le fleuve sans y être invités : prospecteurs et éclaireurs du rail. Une branche cassée leur dit combien ils sont, et depuis quand. Ils jurent qu'ils ne chassent plus que ce qui porte des bottes. Certains cerfs attendent encore des excuses.",
    "play": "Tu tires à l'arc, caché dans les buissons, et ton tir critique abat les cibles fragiles avant qu'elles te trouvent. Tu repères aussi ceux qui se cachent. Si on arrive sur toi, tu finis au couteau, une lame dans chaque main. Tu chasses très bien seul, tant qu'on ne t'attrape pas."
   }
  },
  "ombre": {
   "name": "La Nuit",
   "tagline": "Tu ne l'entendras pas venir.",
   "resume": "L'assassin de The River. Tu te caches dans l'ombre, tu frappes dans le dos avec deux armes et tes sorts rattrapent ceux qui fuient.",
   "story": {
    "origin": "Sur le fleuve, quand un problème ne peut pas attendre le conseil des anciens, quelqu'un dit : « La nuit s'en occupe. » Personne ne demande qui. Au matin, le problème n'est plus là, et il y a de la rosée sur des traces qui s'arrêtent au milieu du chemin.",
    "why": "La pierre verte fait pousser ce qu'elle touche. Dans le noir, ce qui pousse, c'est l'ombre. Aucun humain du fleuve n'a jamais su s'en servir : il faut des yeux faits pour la nuit, ou la patience d'une pierre. Les anciens jurent qu'ils n'ont jamais rien demandé. C'est vrai, et c'est bien commode.",
    "play": "Tu choisis un soigneur isolé et tu frappes dans le dos, une arme dans chaque main. Tes poisons ralentissent, tes sorts d'ombre finissent ceux qui s'enfuient. Parfaite pour chasser seul, difficile à bien jouer. Vu trop tôt, fonds-toi dans le noir et attends ton heure."
   }
  },
  "cartomancien": {
   "name": "Cartomancien",
   "tagline": "Les cartes ne mentent pas.",
   "resume": "Un mage fragile qui frappe de très loin. Tu lances des cartes de feu et tu maudis ta cible avant qu'elle arrive sur toi.",
   "story": {
    "origin": "The River a appris à lire aux premières bêtes réveillées avec des cartes peintes sur de l'écorce : une image, un mot. La crue, le gel, la fièvre, l'incendie. Dans certaines mains, avec une pierre verte sur la poitrine, les cartes se sont mises à faire ce qui était peint dessus.",
    "why": "Depuis, les Cartomanciens ne lisent plus leurs cartes, ils les lancent. Celle de l'incendie brûle ce qu'elle touche, celle de la fièvre affaiblit, celle du gel coupe les jambes. Chaque paquet est peint à la main et ne répond qu'à la main qui l'a peint.",
    "play": "Même sur le fleuve, on les garde à distance. La carte de la fièvre est sortie juste avant l'hiver où The River a fermé le fleuve, et personne ne sait si elle l'annonçait ou si elle l'a amené. Si tu aimes frapper de très loin et choisir qui tombe en premier, ces cartes sont pour toi."
   }
  },
  "lanternier": {
   "name": "Le Feu-Follet",
   "tagline": "Suis la lumière… si tu oses.",
   "resume": "Tu appelles des feux follets qui se battent pour toi, et ta lumière brûle tes ennemis de loin. Difficile à jouer, très efficace en solo.",
   "story": {
    "origin": "Les nuits sans lune, des lueurs vertes se promènent sur les marais du fleuve, là où des pierres dorment sous l'eau. Tous les enfants de The River apprennent la même règle avant de savoir marcher : on ne suit jamais la lumière.",
    "why": "Quelques-uns l'ont suivie quand même, et sont revenus avec elle. On les appelle les Feu-Follet : la lueur leur obéit, elle marche devant eux et se jette sur qui ils lui montrent. The River n'a jamais attaqué un camp de prospecteurs dans les marais. Elle n'en a pas eu besoin.",
    "play": "Tes feux follets occupent les ennemis pendant que ta lumière les brûle de loin. Tu renforces tes créatures et tu affaiblis ta cible. Seul, tu vas loin grâce à eux. Le difficile, c'est de surveiller à la fois tes feux et ta propre peau, qui ne vaut pas cher si on arrive jusqu'à toi."
   }
  },
  "herboriste": {
   "name": "Le Sourcier",
   "tagline": "Qui trouve l'eau trouve le reste.",
   "resume": "Un mage qui aide son groupe. Tu frappes de loin avec l'eau, tu immobilises, tu protèges un allié et tu soignes en dépannage.",
   "story": {
    "origin": "Avant l'orage, les Sourciers marchaient avec une baguette de coudrier et disaient où creuser le puits. Après l'orage, la baguette s'est mise à plonger ailleurs, le long des berges. Ils cherchaient de l'eau. Ils ont trouvé les premières pierres vertes.",
    "why": "Depuis, l'eau leur répond. Ils la lèvent comme un mur, la lancent comme un caillou, ou la posent sur une plaie. Sur le fleuve, aucun village ne se fonde sans eux. Plus à l'est, on raconte qu'un Sourcier fâché peut déplacer une source : deux villes du rail ont vu leur puits se vider en une nuit.",
    "play": "Tu frappes de loin avec l'eau, tu immobilises ceux qui approchent et tu poses un bouclier sur un allié. Tu soignes aussi, en dépannage : assez pour sauver un combat, pas pour remplacer un Guérisseur. Fragile au contact, tu es le mage qu'un groupe est content d'avoir."
   }
  },
  "guerisseur": {
   "name": "Guérisseur",
   "tagline": "Le fleuve soigne tout.",
   "resume": "Le soigneur de The River, avec les meilleurs soins de la maison. Tu ressuscites, et tes racines clouent les ennemis sur place.",
   "story": {
    "origin": "La pierre verte soigne, et personne ne s'en sert mieux qu'eux. Pendant cent ans, c'est d'abord pour leurs remèdes que les deux autres maisons sont venues au Deal. Un Guérisseur pose la pierre, pose la main dessus, et la plaie se referme comme l'écorce d'un arbre.",
    "why": "L'hiver de fièvre, les anciens leur ont interdit de traverser le fleuve. Ils ont obéi, et une ville du rail est restée sans soins. Chaque Guérisseur apprend cette histoire avant d'apprendre à soigner. Personne ne lui dit ce qu'il aurait fallu faire. On lui demande ce qu'il fera la prochaine fois.",
    "play": "Tu as les meilleurs soins de la maison et tu relèves les morts. Tes racines sortent du sol et clouent sur place ceux qui foncent sur ton groupe, et un animal t'accompagne. Tu frappes peu, mais tu tiens très longtemps, et tant que tu es debout le combat n'est pas perdu."
   }
  },
  "conteur": {
   "name": "Conteur",
   "tagline": "Chaque histoire a une fin.",
   "resume": "Tes histoires et tes chants soignent ton groupe, le rendent plus fort et endorment l'ennemi. Très peu de dégâts, mais tout le monde te veut.",
   "story": {
    "origin": "The River ne tient pas de registres. Ce qu'elle sait, quelqu'un le sait par cœur : le nom des anciens, le niveau des crues, la nuit du Grand Orage. Les Conteurs gardent tout ça, et ils le disent le soir, autour du feu, à qui veut bien s'asseoir.",
    "why": "Une pierre verte sur la poitrine, et leur voix soigne ceux qui l'écoutent : on se relève pour entendre la suite. Pour l'ennemi, ils gardent une histoire très longue et très douce. Personne n'en connaît la fin, on dort avant. Ceux qui se sont réveillés sans leurs armes disent que ce n'est pas du jeu.",
    "play": "Tu soignes et tu ressuscites, tes chants rendent tout le groupe plus fort et tes boucliers couvrent les plus fragiles. Tu endors ceux qui foncent sur vous. Tu fais très peu de dégâts, alors ne pars pas seul. Entouré, c'est grâce à toi que l'histoire finit bien."
   }
  },
  "veilleur": {
   "name": "Le Protecteur",
   "tagline": "Quelqu'un veille quand vous dormez.",
   "resume": "Tu te bats au contact en armure, et tes boucliers, tes renforts et tes soins couvrent tout ton groupe. Solide et facile à jouer.",
   "story": {
    "origin": "Au premier printemps, The River a recueilli les bêtes qui venaient de se lever. Dehors, des gens voulaient les reprendre : pour les vendre, ou par peur. Quelqu'un s'est assis devant la porte avec une lame sur les genoux, et n'a pas dormi de la saison.",
    "why": "Les Protecteurs viennent de cette porte. Ils portent l'armure, et leurs boucliers de pierre verte se posent sur tout le groupe. Ils veillent encore sur les bêtes comme au premier printemps. Elles ont grandi depuis, et trouvent ça touchant ou agaçant, selon les jours.",
    "play": "C'est une classe facile. Tu te bats au contact, lame en main, pendant que tes boucliers et tes renforts couvrent tout le groupe, et tu soignes en plein combat sans reculer. Tu es solide. Tu ne feras jamais les dégâts d'un Bûcheron, mais dans ton groupe on meurt beaucoup moins."
   }
  },
  "cogneur": {
   "name": "Cogneur",
   "tagline": "Ça cogne, et puis ça cogne encore.",
   "resume": "Le tank des Bannis, dans une armure de ferraille boulonnée. Tu encaisses à la place des tiens et tu étourdis au marteau ou au bouclier.",
   "story": {
    "origin": "Chez Les Bannis, personne n'a d'uniforme et personne ne donne d'ordres. Il faut pourtant quelqu'un devant quand les fusils de La Compagnie arrivent. Les Cogneurs se sont désignés tout seuls : ce sont ceux qui restaient debout à la fin des bagarres.",
    "why": "Leur armure ne sort d'aucune forge. C'est de la tôle de wagon et des plaques de chaudière prises sur les convois, tenues par des boulons. Chacun y ajoute un morceau après chaque combat. Les soirs sans ennemi, on les aime moins : des Cogneurs qui s'ennuient finissent par chercher la bagarre.",
    "play": "Si tu veux que tout le monde tape sur toi pendant que ta bande fait le travail, c'est ta place. Tu gardes un allié, tu attires les coups et tu étourdis au marteau ou au bouclier. Tes dégâts restent moyens, mais tu es encore debout à la fin."
   }
  },
  "briseur-de-rails": {
   "name": "Le Saboteur",
   "tagline": "Aucun rail n'est posé pour toujours.",
   "resume": "Un tank qui fait tomber la foudre. Tu tiens le front, tu gardes un allié et tes éclairs frappent plusieurs ennemis à la fois.",
   "story": {
    "origin": "La Compagnie tient le pays par le rail et par le fil du télégraphe. Les Saboteurs coupent les deux. Les premiers grimpaient aux poteaux avec une pince et une pierre rouge dans la poche. Un soir d'orage, le fil a répondu. Ceux qui ont survécu sont redescendus avec la foudre dans les mains.",
    "why": "Depuis, ils portent un tablier de fer, pour que l'éclair passe par lui et pas par eux. Sans eux, disent-ils, les renforts de La Compagnie arriveraient toujours à l'heure. Le long des voies, on les maudit : quand un pont saute, le train de la paie ne passe plus, et celui du grain non plus.",
    "play": "C'est un tank qui frappe de loin. Tu gardes un allié et tu attires les ennemis, comme un Cogneur, mais tes éclairs tombent sur plusieurs cibles à la fois. Marteau pour étourdir, hache pour faire mal. Un peu moins solide que le Cogneur, un peu plus dangereux : à toi de voir."
   }
  },
  "enrage": {
   "name": "Enragé",
   "tagline": "Rien ne les arrête.",
   "resume": "Tu entres en rage et tu frappes avec une hache dans chaque main. Les plus gros dégâts au contact des Bannis, et très peu de défense.",
   "story": {
    "origin": "La pierre rouge brûle ce qu'on lui donne. La plupart des Bannis lui donnent de la poudre ou du bois. Les Enragés lui donnent leur colère, et ils en ont beaucoup : dix ans de fers, ou une famille chassée du rail. La pierre chauffe sur leur poitrine, et ils ne sentent plus les coups.",
    "why": "On les lâche sur ce qui doit tomber vite, une hache dans chaque main. Ils ne s'arrêtent pas quand ils saignent, et pas toujours quand c'est fini : après une bataille, la bande leur parle doucement, et quelqu'un range les haches. Il faut trois Cogneurs pour en asseoir un seul.",
    "play": "C'est la classe la plus simple des Bannis : tu fonces sur ta cible et tu frappes. Personne dans la maison ne fait plus de dégâts au contact, et ta rage les augmente encore. En duel, tu es redoutable. Tu as peu de défense, alors laisse un Cogneur passer devant et reste près d'un Doc."
   }
  },
  "chasseur-de-primes": {
   "name": "Chasseur de primes",
   "tagline": "Mort ou vif, c'est pareil.",
   "resume": "Le tireur des Bannis. Tu traques ta cible de loin, ton chien de chasse occupe les autres et tu repères les ennemis cachés.",
   "story": {
    "origin": "Avant, ils travaillaient pour La Compagnie : on leur donnait une affiche, et ils ramenaient la personne. Puis un jour la prime n'a pas été payée, ou leur propre visage est apparu sur le mur. Ils sont passés de l'autre côté avec leur arme et leur chien.",
    "why": "Les chiens n'ont jamais réagi à la pierre : ils sont restés des chiens, et rien ne suit mieux une piste. Aujourd'hui les Chasseurs travaillent à leur compte, et ce sont les officiers du rail qui se retournent. Certains ont autrefois livré des gens devenus leurs voisins. Ici, personne ne demande.",
    "play": "Tu abats de loin les cibles fragiles pendant que ton chien occupe les autres, et tu repères ceux qui se cachent. Si on arrive sur toi, tu as une lance. Seul, tu te débrouilles très bien grâce au chien. Tu restes fragile : ne te laisse pas attraper."
   }
  },
  "coupe-gorge": {
   "name": "Coupe-Gorge",
   "tagline": "Silence, puis plus rien.",
   "resume": "L'assassin des Bannis. Tu te caches, tu choisis ta cible et tu frappes dans le dos avec deux haches et du poison.",
   "story": {
    "origin": "Un coupe-gorge, c'est d'abord un endroit : un défilé étroit des terres brûlées, où les convois de La Compagnie sont obligés de ralentir. Ceux qui attendent là-haut, couchés dans les rochers depuis la veille, ont fini par porter le nom du défilé.",
    "why": "Ils ne font pas de bruit avant et n'en laissent pas après. L'escorte se retourne, et il manque quelqu'un : celui qui soignait, ou celui qui donnait les ordres. Chez Les Bannis, on les invite à boire et on s'assoit dos au mur. Ils ne trahissent jamais les leurs. Tout le reste, pour eux, se discute.",
    "play": "Tu te caches, tu choisis ta cible et tu ouvres le combat par surprise, une hache dans chaque main. Tes poisons affaiblissent et ralentissent. Il faut de la patience : c'est l'une des classes les plus dures des Bannis. Si on te voit venir, décroche, et reviens quand ils auront oublié."
   }
  },
  "dynamiteur": {
   "name": "La Mèche",
   "tagline": "Recule, ça va péter.",
   "resume": "Tu lances de grosses explosions de loin, sur plusieurs ennemis à la fois, et tu te protèges derrière ta fumée. Très fragile au contact.",
   "story": {
    "origin": "La dynamite vient des convois de La Compagnie. Le feu vient de la pierre rouge, qui allume tout sans allumette. Il faut quelqu'un pour tenir les deux en même temps, et de préférence quelqu'un de calme. Les Bannis n'en avaient pas. Ils ont pris ceux qui riaient en voyant la mèche raccourcir.",
    "why": "Une Mèche compte à voix haute, et tout le monde a appris à écouter : à trois, on se jette par terre. Leur fumée cache la bande quand il faut filer. Elle cache aussi ce qu'il y avait autour de la cible, et qu'on ne retrouve pas ensuite. Les anciens se reconnaissent aux doigts qui leur manquent.",
    "play": "Tu fais de très gros dégâts de loin, sur plusieurs ennemis à la fois, et tu affaiblis tes cibles. Ta fumée te protège quand on te cherche. Au contact, tu ne vaux rien : garde toujours un Cogneur entre toi et le problème. Et préviens avant de lancer."
   }
  },
  "fossoyeur": {
   "name": "Fossoyeur",
   "tagline": "On creuse, ils se relèvent.",
   "resume": "Tu relèves des squelettes qui se battent pour toi et tu maudis tes ennemis de loin. Sans tes morts devant toi, tu ne tiens pas.",
   "story": {
    "origin": "Sur la route des terres brûlées, beaucoup de bannis sont morts avant d'arriver, encore enchaînés. Les Fossoyeurs les ont tous enterrés, un par un, avec leur nom choisi sur une planche. C'est le seul cimetière du pays où personne n'est oublié.",
    "why": "Puis ils ont vu qu'une pierre rouge rallume ce qui s'est éteint : les os seulement, et pas longtemps. Ils jurent qu'ils ne forcent personne, que ces morts-là avaient un compte à régler avec La Compagnie. Les vivants de la bande préfèrent ne pas demander qui décide, ni ce qu'on fera d'eux plus tard.",
    "play": "Tes squelettes occupent les ennemis, tes malédictions les usent et tes os les frappent de loin. Tes soins ne marchent que sur tes morts. Avec eux, tu te débrouilles très bien seul. C'est une classe difficile : si on passe à travers eux, il ne reste que toi, et tu ne tiens pas."
   }
  },
  "charlatan": {
   "name": "Le Doc",
   "tagline": "Pas de questions, pas de facture.",
   "resume": "Le médecin des hors-la-loi. Tu as les meilleurs soins des Bannis, tu ressuscites et tu endors ceux qui menacent ton groupe.",
   "story": {
    "origin": "Presque tous ont eu un diplôme et une plaque sur une porte, dans une ville du rail. Puis ils ont soigné quelqu'un qu'il ne fallait pas : un évadé, ou une bête sans contrat. La Compagnie a retiré la plaque. Les Bannis leur ont trouvé une table et une lampe.",
    "why": "La pierre rouge brûle, alors un Doc s'en sert comme d'un fer : il ferme la plaie d'un coup, et tu es debout avant d'avoir fini de crier. Il ne demande ni ton nom ni ce que tu as fait. En échange, ne lui demande pas ce qu'il y a dans le flacon, ni pourquoi l'ennemi vient de s'endormir debout.",
    "play": "Tu as les meilleurs soins des Bannis et tu relèves les morts. Tes calmants endorment ou étourdissent ceux qui menacent ton groupe, tes remèdes le renforcent. Tu ne fais presque aucun dégât, et ça n'a aucune importance : dans la bande, tout le monde te doit déjà la vie."
   }
  },
  "distillateur": {
   "name": "Le Contrebandier",
   "tagline": "Tout se vend, même la santé.",
   "resume": "Tu soignes ton groupe avec ta gnôle, tu le rends plus fort et tu empoisonnes les ennemis. Moins de soins qu'un Doc, plus de dégâts.",
   "story": {
    "origin": "Pendant cent ans, les trois maisons ont échangé leurs pierres une fois par an, au Deal. Le reste de l'année, il y avait eux. Ils passent par la vase et par les trous de mur, là où aucun humain ne suit, avec des caisses que personne n'a vues partir.",
    "why": "Leur gnôle est distillée sur de la pierre rouge. Une gorgée referme une plaie et réchauffe pour la nuit. Le fond de l'alambic se vend aussi : c'est un poison très correct. Ce sont eux qui ont vendu de la rouge aux deux camps d'une même querelle. Au même prix, précisent-ils.",
    "play": "Tu soignes ton groupe et tu relèves les morts, ta gnôle rend tout le monde plus fort, et tes poisons affaiblissent l'ennemi puis l'usent lentement. Tu soignes moins fort qu'un Doc, mais tu fais plus de mal. Fragile au contact : reste derrière, et fais payer d'avance."
   }
  },
  "meneur": {
   "name": "Le Gueulard",
   "tagline": "On les entend d'ici.",
   "resume": "Tes cris de guerre rendent tout ton groupe plus fort, tu protèges les alliés en danger et tu te bats au contact. Solide.",
   "story": {
    "origin": "Une bande sans chef a quand même besoin de savoir quand charger. Chez Les Bannis, ça se règle à la voix : quelqu'un crie plus fort que le vacarme, part devant, et les autres suivent. Les Gueulards ne commandent personne. Ils crient, ils y vont, et il se trouve qu'on y va aussi.",
    "why": "Leur cri traverse un canyon, et celui qui l'entend frappe plus fort et a moins peur. Ils ont aussi lancé quelques charges que personne n'avait décidées, et toutes n'étaient pas de bonnes idées. Le lendemain d'une bataille, ils n'ont plus de voix : c'est le seul jour calme du camp.",
    "play": "Tes cris de guerre rendent tout ton groupe plus fort, et tu protèges les alliés en danger. Tu te bats au contact, à la hache, au marteau ou à l'épée. Tu es solide, et tu frappes moins fort qu'un Enragé. Les quatre peuples des Bannis peuvent te jouer : il y a toujours quelqu'un pour crier."
   }
  }
 }
}
```
