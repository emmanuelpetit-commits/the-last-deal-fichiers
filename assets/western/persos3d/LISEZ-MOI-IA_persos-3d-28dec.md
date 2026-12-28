# The Last Deal · les 178 persos en 3D · LIVRAISON du 28 décembre 2026

Pour Aylic et son IA. **C'est une livraison** : les 178 fichiers `.glb` sont sur le Drive privé du jeu, avec un lien par perso, par classe, par peuple, par faction et pour tout d'un coup sur la page de livraison (onglet « Dessins et 3D »).

Emmanuel demande de les mettre dans le jeu en urgence, pour voir si ça marche bien.

## Ce qui remplace ce que tu as déjà

| Sujet | Ce que tu as | Ce qui le remplace | À faire dans le code |
|---|---|---|---|
| Les persos 3D | Les 178 fichiers du 25 décembre (anciens peuples), les essais de style du 26 décembre (Crieur, Cuirassier), les 5 persos du 26 décembre (4 chouettes, 1 tortue). | Ces 178 fichiers les remplacent tous. Les anciens sont retirés de la page et archivés. | Remplacer les fichiers. Attention aux 40 noms qui changent (ligne suivante). |
| Le nom des fichiers | `classe-peuple-genre`, par exemple `cuirassier-gros-bras-homme`. L'Alchimiste s'écrivait `alchimiste-masque`. | Même règle. Le peuple garde son nom technique (tableau des noms plus bas). 138 noms sur 178 sont les mêmes qu'avant, avec un nouveau perso dedans. 40 changent : `ronces` devient `galets` (14), `cerfs` et `veilleurs` suivent l'échange des classes (20), `alchimiste-masque` devient `alchimiste` (6). | Mettre à jour la correspondance des noms de fichiers. |
| Les neuf peuples de bêtes | Les anciens noms et l'ancienne apparence. | Un animal et un nouveau nom affiché pour chacun (tableau des noms plus bas). Chaque maison garde son peuple humain. | Changer les noms affichés. Dans les fichiers, le nom du peuple ne change pas. |
| The River : Grands-Bois et Veilleurs | Les Cerfs jouaient Bûcheron, Cartomancien, Feu-Follet, Lame-Double, Nuit, Pisteur et Sourcier ; Les Veilleurs jouaient Conteur, Gardien du Gué, Guérisseur, Lame-Double et Protecteur. | L'inverse. Les Grands-Bois (cerfs) : Conteur, Gardien du Gué, Guérisseur, Lame-Double, Protecteur. Les Veilleurs (chouettes) : Bûcheron, Cartomancien, Feu-Follet, Lame-Double, Nuit, Pisteur, Sourcier. Les Galets gardent leurs classes. | La table des classes permises pour ces deux peuples. |
| L'Alchimiste et l'Occultiste | Capuche chez tous les peuples. | Toujours vrai, sauf chez les lynx : ils portent tous le haut-de-forme. L'Alchimiste lynx garde son masque à gaz. | Rien, c'est dans le modèle. |
| Une tenue par classe | Demandée dans ton brief du 26 décembre. | Appliquée aux 178 persos. Deux signes de peuple passent devant le chapeau de la classe : le haut-de-forme des lynx et le chapeau en carapace des tortues. | Rien. |
| Les dessins | 178 fiches des anciens peuples. | Un dessin en T par perso, et un dessin d'inspiration par classe (le même pour tous les peuples de la classe). Sur la page. | Rien. |
| Les tailles en jeu | Une taille par peuple, appliquée par le jeu. | Pas encore rediscuté pour les animaux. | Rien pour l'instant. |

Ce qui ne change pas : les trois maisons, les 33 classes et leurs noms, les peuples humains, les classes de La Compagnie et des Bannis, le squelette de 42 os du kit, le crâne à 1,75 m, la pose en T.

### Les noms des peuples : affiché, d’avant, dans les fichiers

Le nom affiché est celui que voit le joueur. Le nom dans les fichiers et les dossiers est une clé technique : il ne change pas. Un fichier s’appelle `classe-peuple-genre` avec cette clé, par exemple `cuirassier-gros-bras-homme` pour un Cuirassier de La Vieille Garde.

| Nom affiché, si on part sur les animaux | Nom d’avant | Animal | Maison | Dans les fichiers et les dossiers |
|---|---|---|---|---|
| Humains | même nom | humains | La Compagnie | `humains` |
| La Vieille Garde | Les Gros-Bras | ours | La Compagnie | `gros-bras` |
| Les Hauts-de-Forme | Les Notables | lynx | La Compagnie | `notables` |
| Les Sang-Froid | Les Gris | crotales | La Compagnie | `gris` |
| Humains | même nom | humains | The River | `humains` |
| Les Grands-Bois | Les Cerfs | cerfs | The River | `cerfs` |
| Les Veilleurs | même nom | chouettes | The River | `veilleurs` |
| Les Galets | même nom | tortues | The River | `galets` |
| Humains | même nom | humains | Les Bannis | `humains` |
| Les Dents-de-Scie | Les Fourneaux | crocodiles | Les Bannis | `fourneaux` |
| Les Frères-de-Lune | Les Gueules-Noires | loups | Les Bannis | `gueules-noires` |
| Les Têtes-Brûlées | Les Étincelles | ratons laveurs | Les Bannis | `etincelles` |

Les Galets s’appelaient Les Ronces jusqu’au 26 décembre : les fichiers du 25 décembre disent encore `ronces`.

## Nos choix de style

1. **Une tenue par classe.** Tous les peuples d’une classe portent la même tenue, hommes et femmes. D’un peuple à l’autre, seuls changent la tête, la peau, la carrure et, selon le peuple, la queue, la carapace ou les bois.
2. **Jamais de bandana sur la tête.** Ni bandana ni bandeau, sur aucune classe : on lirait un pirate. Le Contrebandier porte un chapeau de cow-boy.
3. **Les lynx en haut-de-forme.** Tous les lynx portent ce chapeau, dans toutes les classes : c’est le signe de leur peuple, et il lui donne son nom. L’Alchimiste le porte aussi et garde son masque à gaz.
4. **Les tortues en chapeau de carapace.** Tous les Galets portent un chapeau de cow-boy fait en carapace, un peu différent d’une classe à l’autre. Dans le dos, leur carapace porte un motif.
5. **La topaze, devant et derrière.** La topaze se voit toujours sur la poitrine, à la couleur de la maison : dorée pour La Compagnie, verte pour The River, rouge pour Les Bannis. Elle se voit aussi dans le dos, sauf quand la classe porte une cape, qui peut la cacher. Cela vaut pour toutes les classes et tous les peuples, humains compris.

Et aussi :
- Seuls Les Grands-Bois, les cerfs, portent des bois.
- Une queue part toujours du corps. Celle des crotales tient au bas du dos, sonnette dressée.
- Sous un chapeau, la tête reste large et remplit le chapeau. Les oreilles partent du crâne.
- Les femmes se reconnaissent au premier regard, bêtes comprises. Elles restent habillées, col fermé.

## Ce qu'on ne sait pas encore

Ces persos ne sont pas encore passés dans ton outil d'import, ni essayés dans le jeu. Dis-nous ce qui coince, perso par perso si besoin.

**Une question.** Ton brief dit que le chapeau disparaît sous l'armure. Le haut-de-forme des lynx et le chapeau en carapace des tortues sont le signe de leur peuple : peut-on les garder même sous l'armure ?

## Télécharger

- Sur la page de livraison, onglet « Dessins et 3D » : chaque fiche a son bouton « Ce perso (.glb) ». Les filtres Royaume, Peuple et Classe font apparaître les boutons « Toute la faction », « Tout le peuple » et « Toute la classe ». « Tout d'un coup » prend les 178, en trois fichiers (un par faction). Le bouton « Dossier Drive » ouvre le dossier entier.
- Les liens ouvrent le Drive privé du jeu : connecte-toi avec le compte qui a l'accès.
- Les zips ne contiennent que les `.glb` et ce LISEZ-MOI.

## Les 178 fichiers

### La Compagnie (68 persos)

**Les Sang-Froid** : 16 fichiers.

`agent-gris-femme.glb`, `agent-gris-homme.glb`, `alchimiste-gris-femme.glb`, `alchimiste-gris-homme.glb`, `crieur-gris-femme.glb`, `crieur-gris-homme.glb`, `cuirassier-gris-femme.glb`, `cuirassier-gris-homme.glb`, `duelliste-gris-femme.glb`, `duelliste-gris-homme.glb`, `fusilier-gris-femme.glb`, `fusilier-gris-homme.glb`, `occultiste-gris-femme.glb`, `occultiste-gris-homme.glb`, `porte-etendard-gris-femme.glb`, `porte-etendard-gris-homme.glb`

**Humains** : 24 fichiers.

`agent-humains-femme.glb`, `agent-humains-homme.glb`, `alchimiste-humains-femme.glb`, `alchimiste-humains-homme.glb`, `artilleur-humains-femme.glb`, `artilleur-humains-homme.glb`, `brancardier-humains-femme.glb`, `brancardier-humains-homme.glb`, `chirurgien-humains-femme.glb`, `chirurgien-humains-homme.glb`, `crieur-humains-femme.glb`, `crieur-humains-homme.glb`, `cuirassier-humains-femme.glb`, `cuirassier-humains-homme.glb`, `duelliste-humains-femme.glb`, `duelliste-humains-homme.glb`, `fusilier-humains-femme.glb`, `fusilier-humains-homme.glb`, `ingenieur-humains-femme.glb`, `ingenieur-humains-homme.glb`, `occultiste-humains-femme.glb`, `occultiste-humains-homme.glb`, `porte-etendard-humains-femme.glb`, `porte-etendard-humains-homme.glb`

**Les Hauts-de-Forme** : 16 fichiers.

`alchimiste-notables-femme.glb`, `alchimiste-notables-homme.glb`, `artilleur-notables-femme.glb`, `artilleur-notables-homme.glb`, `chirurgien-notables-femme.glb`, `chirurgien-notables-homme.glb`, `cuirassier-notables-femme.glb`, `cuirassier-notables-homme.glb`, `duelliste-notables-femme.glb`, `duelliste-notables-homme.glb`, `ingenieur-notables-femme.glb`, `ingenieur-notables-homme.glb`, `occultiste-notables-femme.glb`, `occultiste-notables-homme.glb`, `porte-etendard-notables-femme.glb`, `porte-etendard-notables-homme.glb`

**La Vieille Garde** : 12 fichiers.

`chirurgien-gros-bras-femme.glb`, `chirurgien-gros-bras-homme.glb`, `crieur-gros-bras-femme.glb`, `crieur-gros-bras-homme.glb`, `cuirassier-gros-bras-femme.glb`, `cuirassier-gros-bras-homme.glb`, `duelliste-gros-bras-femme.glb`, `duelliste-gros-bras-homme.glb`, `fusilier-gros-bras-femme.glb`, `fusilier-gros-bras-homme.glb`, `porte-etendard-gros-bras-femme.glb`, `porte-etendard-gros-bras-homme.glb`

### The River (54 persos)

**Les Galets** : 14 fichiers.

`bucheron-galets-femme.glb`, `bucheron-galets-homme.glb`, `cartomancien-galets-femme.glb`, `cartomancien-galets-homme.glb`, `feu-follet-galets-femme.glb`, `feu-follet-galets-homme.glb`, `gardien-du-gue-galets-femme.glb`, `gardien-du-gue-galets-homme.glb`, `nuit-galets-femme.glb`, `nuit-galets-homme.glb`, `pisteur-galets-femme.glb`, `pisteur-galets-homme.glb`, `sourcier-galets-femme.glb`, `sourcier-galets-homme.glb`

**Humains** : 16 fichiers.

`bucheron-humains-femme.glb`, `bucheron-humains-homme.glb`, `conteur-humains-femme.glb`, `conteur-humains-homme.glb`, `gardien-du-gue-humains-femme.glb`, `gardien-du-gue-humains-homme.glb`, `guerisseur-humains-femme.glb`, `guerisseur-humains-homme.glb`, `lame-double-humains-femme.glb`, `lame-double-humains-homme.glb`, `pisteur-humains-femme.glb`, `pisteur-humains-homme.glb`, `protecteur-humains-femme.glb`, `protecteur-humains-homme.glb`, `sourcier-humains-femme.glb`, `sourcier-humains-homme.glb`

**Les Veilleurs** : 14 fichiers.

`bucheron-veilleurs-femme.glb`, `bucheron-veilleurs-homme.glb`, `cartomancien-veilleurs-femme.glb`, `cartomancien-veilleurs-homme.glb`, `feu-follet-veilleurs-femme.glb`, `feu-follet-veilleurs-homme.glb`, `lame-double-veilleurs-femme.glb`, `lame-double-veilleurs-homme.glb`, `nuit-veilleurs-femme.glb`, `nuit-veilleurs-homme.glb`, `pisteur-veilleurs-femme.glb`, `pisteur-veilleurs-homme.glb`, `sourcier-veilleurs-femme.glb`, `sourcier-veilleurs-homme.glb`

**Les Grands-Bois** : 10 fichiers.

`conteur-cerfs-femme.glb`, `conteur-cerfs-homme.glb`, `gardien-du-gue-cerfs-femme.glb`, `gardien-du-gue-cerfs-homme.glb`, `guerisseur-cerfs-femme.glb`, `guerisseur-cerfs-homme.glb`, `lame-double-cerfs-femme.glb`, `lame-double-cerfs-homme.glb`, `protecteur-cerfs-femme.glb`, `protecteur-cerfs-homme.glb`

### Les Bannis (56 persos)

**Les Têtes-Brûlées** : 14 fichiers.

`chasseur-de-primes-etincelles-femme.glb`, `chasseur-de-primes-etincelles-homme.glb`, `cogneur-etincelles-femme.glb`, `cogneur-etincelles-homme.glb`, `contrebandier-etincelles-femme.glb`, `contrebandier-etincelles-homme.glb`, `coupe-gorge-etincelles-femme.glb`, `coupe-gorge-etincelles-homme.glb`, `fossoyeur-etincelles-femme.glb`, `fossoyeur-etincelles-homme.glb`, `gueulard-etincelles-femme.glb`, `gueulard-etincelles-homme.glb`, `meche-etincelles-femme.glb`, `meche-etincelles-homme.glb`

**Les Frères-de-Lune** : 14 fichiers.

`chasseur-de-primes-gueules-noires-femme.glb`, `chasseur-de-primes-gueules-noires-homme.glb`, `cogneur-gueules-noires-femme.glb`, `cogneur-gueules-noires-homme.glb`, `doc-gueules-noires-femme.glb`, `doc-gueules-noires-homme.glb`, `enrage-gueules-noires-femme.glb`, `enrage-gueules-noires-homme.glb`, `gueulard-gueules-noires-femme.glb`, `gueulard-gueules-noires-homme.glb`, `meche-gueules-noires-femme.glb`, `meche-gueules-noires-homme.glb`, `saboteur-gueules-noires-femme.glb`, `saboteur-gueules-noires-homme.glb`

**Humains** : 18 fichiers.

`chasseur-de-primes-humains-femme.glb`, `chasseur-de-primes-humains-homme.glb`, `cogneur-humains-femme.glb`, `cogneur-humains-homme.glb`, `coupe-gorge-humains-femme.glb`, `coupe-gorge-humains-homme.glb`, `doc-humains-femme.glb`, `doc-humains-homme.glb`, `enrage-humains-femme.glb`, `enrage-humains-homme.glb`, `fossoyeur-humains-femme.glb`, `fossoyeur-humains-homme.glb`, `gueulard-humains-femme.glb`, `gueulard-humains-homme.glb`, `meche-humains-femme.glb`, `meche-humains-homme.glb`, `saboteur-humains-femme.glb`, `saboteur-humains-homme.glb`

**Les Dents-de-Scie** : 10 fichiers.

`cogneur-fourneaux-femme.glb`, `cogneur-fourneaux-homme.glb`, `contrebandier-fourneaux-femme.glb`, `contrebandier-fourneaux-homme.glb`, `enrage-fourneaux-femme.glb`, `enrage-fourneaux-homme.glb`, `gueulard-fourneaux-femme.glb`, `gueulard-fourneaux-homme.glb`, `saboteur-fourneaux-femme.glb`, `saboteur-fourneaux-homme.glb`

