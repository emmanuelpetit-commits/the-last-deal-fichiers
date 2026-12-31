# Persos plus beaux sans un triangle de plus : est-ce faisable maintenant ?

Document pour l'IA d'Aylic, 31 décembre 2026. Il se suffit à lui-même : tu n'as besoin de rien connaître du projet.

**Ce qu'on te demande :** lis ce document, regarde le code du jeu, puis réponds aux questions de la partie 8. Ne change rien dans le jeu pour l'instant. C'est une étude, et Aylic décide.

## 1. Le contexte

- **The Last Deal** est un jeu en ligne en 3D, dans un univers far west. Il se joue sur téléphone, avec beaucoup de joueurs à l'écran.
- **Aylic** écrit le jeu et prend toutes les décisions techniques. À notre connaissance, son moteur utilise three.js 0.187, avec `GLTFLoader` et `MeshLambertMaterial`. Vérifie-le dans le code, on n'y a pas accès.
- **Emmanuel** décide de l'aspect. Son équipe fabrique les personnages 3D et les livre en fichiers `.glb`.
- La caméra est derrière le perso, qui fait environ 86 pixels de haut à l'écran. C'est à cette taille que l'aspect se juge.

**D'où vient la question.** De grands MMO ont des persos avec un nombre de triangles proche du nôtre, mais plus beaux. La différence vient surtout de la surface : ombres dans les creux, usure, matières peintes, lumière. On a donc fait un essai sur un seul perso, sans changer sa forme.

## 2. Ce qu'on livre aujourd'hui

Règles fixées par Aylic, toujours en vigueur :

- un fichier `.glb` par perso, avec un maillage, un matériau et une image ;
- moins de 3 000 triangles, 5 500 sommets au plus ;
- une couleur unie par face, 12 couleurs au plus, lues dans un petit nuancier de 64 x 64 pixels ;
- 42 os, toujours les mêmes noms et les mêmes places, 4 os au plus par point ;
- pose en T, pieds à 0, visage vers +Z, haut vers +Y ; aucune animation dans le fichier.

D'après ce qu'Aylic nous a dit, le jeu retouche ensuite chaque perso à l'import : épaules élargies de 15 %, torse et bottes de 10 %, tête de 8 %, ombre et lumière peintes, couleurs ravivées, découpe pour les armures.

## 3. L'essai

Le perso est le Cogneur, un crocodile en armure de ferraille (`cogneur-fourneaux-homme`). On a fabriqué trois paliers et on les a affichés dans three.js 0.187 à côté du perso d'aujourd'hui.

| | Aujourd'hui | A | B en 512 | B en 1024 |
|---|---|---|---|---|
| Triangles | 2 938 | 2 938 | 2 938 | 2 938 |
| Sommets | 4 921 | 4 921 | 4 009 | 4 009 |
| Os | 42 | 42 | 42 | 42 |
| Image dans le fichier | 64 x 64 | 64 x 64 | 512 x 512 | 1024 x 1024 |
| Poids du fichier | 289 Ko | 309 Ko | 670 Ko | 1,5 Mo |

Ces chiffres sont lus dans les fichiers. La position de chaque triangle, les os et les poids sont identiques au fichier d'aujourd'hui, comparés un par un.

Images, dans le dossier `images/` du zip :

![Aujourd'hui et B](images/1-aujourdhui-et-B.jpg)
![Face](images/2-face.jpg)
![Dos](images/3-dos.jpg)
![Gros plan](images/4-gros-plan.jpg)
![Vue de jeu, agrandie 4,6 fois](images/5-vue-de-jeu.jpg)
![Taille réelle en jeu](images/6-taille-reelle.png)
![81 persos](images/7-foule.jpg)
![Huit éclairages](images/8-lumieres.jpg)

La colonne « Aujourd'hui » est notre propre rendu, pas une capture du jeu. Elle ne montre donc pas les retouches de l'import.

Si tu as reçu ce `.md` tout seul, les mêmes images sont ici : `https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/assets/essai-peau-31dec/images/` suivi du nom du fichier, par exemple `1-aujourdhui-et-B.jpg`. La vidéo du perso qui tourne est `crocodile-qui-tourne.mp4`, et celle de la course vue de derrière est `crocodile-vue-de-jeu.mp4`.

## 4. Ce que chaque palier change dans le fichier

### Palier A : les ombres fondues dans les couleurs

- Un attribut en plus, `COLOR_0` (4 octets normalisés par sommet). Il assombrit les creux et le bas des pièces.
- Le nuancier de 64 x 64 est éclairci pour compenser, parce que `COLOR_0` ne peut qu'assombrir. Les couleurs lues dans ce nuancier ne sont donc plus exactement les mêmes.
- Le reste ne bouge pas : mêmes sommets, mêmes UV, mêmes normales plates.

**À l'affichage :** `vertexColors: true` sur le matériau. `GLTFLoader` le fait tout seul, mais si le jeu remplace le matériau, il faut le remettre.

**Le risque :** si l'import peint déjà une ombre, elle s'ajoute à la nôtre. Et s'il écrit lui-même dans les couleurs par sommet, il efface notre travail.

### Palier B : une texture peinte

- Le nuancier est remplacé par une vraie image de 512 x 512 pixels (ou 1024 x 1024) : écailles, rouille, rayures, coutures, cuir usé, creux foncés, arêtes claires.
- Les UV (`TEXCOORD_0`) sont refaits : chaque face a sa place dans l'image, au lieu de pointer vers une case du nuancier.
- Les normales sont lissées quand l'angle entre deux faces est petit (moins de 62 degrés). Les facettes sont donc plus douces à la lumière, avec les points à la même place.

**À l'affichage :** un filtrage doux avec mipmaps (`LinearFilter`, `LinearMipmapLinearFilter`), pas `NearestFilter`, et `colorSpace = SRGBColorSpace`.

**À l'import, quatre choses à vérifier :**

1. Ne pas repeindre d'ombre et ne pas raviver les couleurs sur ces fichiers.
2. Ne pas recalculer des normales plates.
3. Tout code qui lit la couleur d'une face pour reconnaître une pièce (découpe des armures, mailles) ne marchera plus, parce qu'il n'y a plus de nuancier. On peut garder l'ancienne couleur de chaque face dans un deuxième jeu d'UV (`TEXCOORD_1`). Ce n'est pas fait dans l'essai. Dis-nous si tu en as besoin.
4. Élargir les épaules ou la tête ne pose pas de problème en principe : l'image s'étire un peu avec la forme.

### Palier C : B avec une meilleure lumière

Rien ne change dans le fichier. Ce sont des réglages du moteur, décrits dans la partie 6.

## 5. Ce que ça coûterait

**Par calcul, pas mesuré :**

| Pour un perso | Mémoire de l'image sur la puce graphique |
|---|---|
| Aujourd'hui, 64 x 64 | environ 0,02 Mo |
| B en 512, sans compression | environ 1,4 Mo |
| B en 512, compressé à 8 bits par point | environ 0,35 Mo |
| B en 1024, sans compression | environ 5,6 Mo |
| B en 1024, compressé à 8 bits par point | environ 1,4 Mo |

Ces nombres comptent les mipmaps. Le jeu compte 178 persos différents. S'ils étaient tous chargés en même temps en 512, il faudrait environ 249 Mo sans compression, ou 62 Mo avec. Mieux vaut donc charger seulement ceux qui sont présents.

**Pas mesuré du tout :** les images par seconde sur téléphone. On ne peut pas le faire à ta place.

Le palier A ajoute 20 Ko par perso et presque rien à l'affichage. Le palier B n'ajoute aucun triangle et aucun appel de dessin par perso, sauf si le jeu regroupe aujourd'hui plusieurs persos dans un même lot (voir la question 6).

## 6. Ombres et lumière : ce qu'on conseille

On a comparé huit éclairages (image `8-lumieres.jpg`). Ce sont des conseils, dans l'ordre d'intérêt :

| Réglage | Valeurs essayées | Coût estimé |
|---|---|---|
| Tache floue sous chaque perso | 1,25 m sur 1 m, 72 % au centre, 0 % au bord | Très faible : un `InstancedMesh`, donc un seul appel de dessin pour tous |
| Soleil chaud, ciel bleu, sol orangé | `DirectionalLight` #ffe6c4 à 3,3 ; `HemisphereLight` #b4cdf0 et #b07848 à 1,45 | Nul si le jeu a déjà ces deux lumières |
| Liseré clair sur le haut des silhouettes | #ffe6bd, force 2,6, puissance 1,2 | Faible : quelques calculs par pixel |
| Vraie ombre portée, pour le joueur et quelques proches seulement | `PCFShadowMap`, carte 1024, zone de 4 m autour du joueur, `intensity` 0,6, `bias` -0,0006, `normalBias` 0,02 | Moyen : ces persos sont dessinés deux fois |

**À éviter, à notre avis :**

- **L'ombre portée pour tous.** À 100 persos, cela fait environ 294 000 triangles et 100 appels de dessin en plus par image.
- **`PCFSoftShadowMap`.** Dans three.js 0.187, il est retiré et remplacé d'office par `PCFShadowMap`.
- **L'occlusion calculée en plein écran** (`SSAOPass`, `GTAOPass`). Elle ajoute des passes sur tout l'écran, et les creux peints donnent déjà l'effet. On ne l'a pas essayée.
- **`MeshToonMaterial`.** On l'a essayé : à la taille du jeu, il aplatit les volumes.

Le fichier `essai-lumiere.js` du zip contient ces quatre réglages, en quatre fonctions indépendantes. On l'a essayé dans three.js 0.187 avec dix copies du perso, dont trois avec une ombre portée : 15 appels de dessin au total, sol compris (image `9-essai-du-code.png`). Il suppose `WebGLRenderer`, `MeshLambertMaterial` et aucune correction de tons (`NoToneMapping`). Si le jeu en utilise une, les forces sont à régler de nouveau.

## 7. Ce qui remplace ce que tu as déjà

**Rien, pour l'instant.** C'est une proposition.

- Les 178 persos déjà livrés restent valables, avec leurs couleurs unies.
- Les règles de la partie 2 restent valables.
- Si Aylic dit oui à B, une seule règle changerait : « une couleur unie par face, 12 couleurs au plus » deviendrait « une image peinte par perso ». Les triangles, les os et la pose ne changeraient pas.
- Si Aylic dit oui à A, le nuancier reste, et on ajoute les couleurs par sommet.
- L'éclairage conseillé peut servir seul, avec les persos d'aujourd'hui.

**Limites connues de l'essai :** un seul perso ; rien d'essayé dans le jeu ; les ombres peintes sont calculées bras en T, donc quelques-unes restent visibles quand le bras baisse, en haut du bras et au milieu du dos.

## 8. Les questions

Réponds dans l'ordre, avec le nom du fichier et la ligne du code quand c'est possible. Si tu ne sais pas, dis-le.

1. **Est-ce faisable maintenant ?** Pour A, pour B et pour la lumière : oui, non, ou plus tard, avec le travail que ça demande.
2. **L'import peint-il déjà une ombre et une lumière ?** Où sont-elles écrites : dans des couleurs par sommet, dans une image, ou dans le shader ? A ferait-il double emploi ?
3. **L'import a-t-il besoin du nuancier ?** Qu'est-ce qui lit la couleur d'une face : la découpe des armures, les mailles, autre chose ? Un deuxième jeu d'UV suffirait-il ?
4. **L'import garde-t-il nos normales et nos UV,** ou les recalcule-t-il ?
5. **Quelle est la mémoire disponible** pour les images des persos sur le téléphone le plus faible que vous visez ? Combien de persos différents sont chargés en même temps ?
6. **Une image par perso ou une image commune ?** Le jeu regroupe-t-il des persos en un seul lot (`InstancedMesh`, `BatchedMesh`) ? Si oui, faut-il un atlas commun ou une `DataArrayTexture` ?
7. **La compression est-elle possible ?** `KTX2Loader` est-il déjà en place ? Sinon, qu'est-ce que ça demande ?
8. **Quelles ombres le jeu affiche-t-il aujourd'hui :** aucune, une tache, ou une ombre portée ? Avec quels réglages et quelle correction de tons ?
9. **Combien d'images par seconde ?** Si Aylic est d'accord pour un essai, compare 100 persos d'aujourd'hui et 100 persos B en 512, sur le même téléphone, avec et sans la tache et le liseré.
10. **Quel palier conseilles-tu à Aylic,** et pourquoi ?

## 9. Pour essayer avec le vrai fichier

Les `.glb` d'essai (A, B en 512, B en 1024) contiennent des éléments d'un kit acheté, donc ils ne sont pas en ligne et ne doivent pas l'être. Si Aylic veut les ouvrir, qu'il le demande à Emmanuel : on les mettra sur le Drive privé.
