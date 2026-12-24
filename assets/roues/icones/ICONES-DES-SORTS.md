# Les icônes des sorts

Mode d'emploi pour l'IA qui code le jeu. 24 décembre 2026. Il complète le système de combat : seule l'image des sorts change. Aucun sort n'est retiré ni fusionné, aucun chiffre ne bouge. Tous les fichiers sont dans `ICONES-DES-SORTS.zip`. **Ces icônes remplacent les 771 pictogrammes et les pastilles rondes de l'éventail.**

## 1. Les brancher en 5 étapes

1. Ouvre `exemple.html` d'un double clic. Tu vois les 545 sorts des 33 classes, à la taille du jeu, avec la ligne de code de chacun.
2. Copie le dossier `icones-sorts/` tel quel là où ton jeu sert ses fichiers fixes. Si l'adresse n'est pas `./icones-sorts/`, change `DOSSIER` en haut de `icones-sorts.js`.
3. Charge la feuille de style : `<link rel="stylesheet" href="./icones-sorts/icones-sorts.css">`
4. Charge le code et la table des sorts :

```js
import { iconeSort } from './icones-sorts/icones-sorts.js';
const SORTS = await (await fetch('./icones-sorts/sorts.json')).json();
```

5. Pose l'icône sur chaque sort :

```js
place.innerHTML = iconeSort(SORTS['Le Doc'].sorts['Rafistolage'], { niveau: joueur.niveau, taille: 46 });
```

C'est tout. L'image, la couleur du bord, le temps et les petits signes suivent tout seuls. Aucune bibliothèque à installer.

**Si tu dessines l'interface dans three.js**, prends l'image seule, fond et bord compris :

```js
const t = await new THREE.TextureLoader().loadAsync(imageDuSort(sort, joueur.niveau));
t.colorSpace = THREE.SRGBColorSpace;
```

**Une fois branché, vérifie :**

1. Chaque sort a son icône, aucun carré vide.
2. Sur un petit téléphone, à 46 px, on reconnaît le dessin et on lit le temps.
3. Un sort dont le joueur apprend un rang de niveau 41 ou plus passe au bord rouge.
4. Dans un même éventail, deux sorts ne se lisent jamais pareil.
5. Les gros boutons ronds ne changent pas : seul le petit favori posé dessus change.

## 2. Les 48 dessins

Un dessin par effet, le même dans les trois maisons. Un soin est toujours un cœur, un sommeil est toujours une montre d'hypnotiseur. Le joueur les apprend une fois et sait lire toutes les classes. Sous chaque dessin, le nom du fichier.

**Rond : le sort aide.**

![Les icônes qui aident : Soigner, Protéger, Renforcer](visuels/aide.jpg)

**Carré : le sort attaque.** Le familier reste dans un rond.

![Les icônes qui attaquent : Frapper, Entraver, Affaiblir, et le familier](visuels/attaque.jpg)

## 3. Lire une icône

![Lire une icône, la puissance, les petits signes](visuels/lire.jpg)

**La puissance est déjà dans l'image.** `soin-1.webp` a le bord gris, `soin-5.webp` a le bord rouge. Le sort change d'image quand le joueur gagne un rang, `iconeSort` choisit la bonne avec `niveau`.

**Le petit numéro.** Quand deux sorts d'un même bouton se lisent pareil, ils portent 1, 2, 3. C'est déjà calculé, clé `numero`.

## 4. Ce qu'on montre, et où

| Endroit | Taille, téléphone de 375 px de haut | Réglage |
|---|---|---|
| Éventail, en combat | 46 px | `mode: 'combat'` |
| Favori, sur le gros bouton | 34 px, en haut à droite, dépasse de 9 % | `mode: 'simple'` |
| Favori, sur les autres boutons | 26 px, pareil | `mode: 'simple'` |
| Menu Raccourcis, la liste | 46 px | `mode: 'complet'` |
| Menu Raccourcis, sorts posés sur un bouton | 62 px | `mode: 'combat'` |
| Fiche d'un sort | 96 px | `mode: 'complet'` |
| Effets et buffs de la cible | 21 px | dossier `effets/` |

Sur un écran de 400 px de haut ou plus, multiplie par 1,1.

![L'écran de combat : le favori sur chaque bouton, les effets sous la barre de la cible](visuels/combat-ecran.jpg)

**L'éventail.** L'étoile marque le favori : `favori: true`. Le sort sous le doigt grossit de 25 %. Son nom et son effet s'affichent en haut, il n'y a donc plus de nom sous chaque sort.

![L'éventail Frapper du Sourcier](visuels/combat-eventail.jpg)

![Le pire cas : les 15 soins du Doc sur un écran de 667 par 375](visuels/combat-petit-ecran.jpg)

**Pendant une recharge**, ajoute la classe `en-recharge` et `data-reste="12"` sur l'icône : elle s'assombrit et montre les secondes.

**Le menu Raccourcis.** L'image fait 1344 par 752 : garde les proportions, pas les pixels.

![Le menu Raccourcis](visuels/raccourcis.jpg)

## 5. Les effets et les buffs de la cible

Un fichier par effet, prêt à poser : `effets/poison.webp`. Bord vert pour ce qui aide, bord rouge pour ce qui fait du mal. Écris seulement les secondes par-dessus. Chaque sort donne son effet avec `imageEffet(sort)`.

![Les effets sous la barre de la cible](visuels/effets.jpg)

## 6. Les fichiers

| Fichier | À quoi il sert |
|---|---|
| `exemple.html` | la démonstration, à ouvrir d'un double clic |
| `icones-sorts/icones/` | 240 images : 48 dessins, 5 puissances. Nom : `dessin-puissance.webp` |
| `icones-sorts/effets/` | 48 petites cases pour la barre de la cible |
| `icones-sorts/dessins/` | les 48 dessins seuls, sans fond ni bord, si tu en as besoin ailleurs |
| `icones-sorts/sorts.json` | la table : chaque sort et son image, rang par rang |
| `icones-sorts/icones-sorts.js` et `.css` | l'affichage |
| `icones-sorts/polices/` | Lora, pour les chiffres (licence libre OFL) |

Toutes les images sont en WebP à fond transparent. Les icônes font 192 px, elles restent nettes jusqu'à 62 px sur un écran très fin. Un joueur ne charge que les images de sa classe.

Dans `sorts.json`, un sort ressemble à ceci :

```json
"Rafistolage": {
  "bouton": "Soigner", "icone": "soin", "famille": "soigner",
  "qui": "allie", "portee": "un", "effet": "effets/soin.webp",
  "rangs": [{ "niveau": 1, "puissance": 1, "image": "icones/soin-1.webp", "incantation_s": 2.2, "recharge_s": 0 }]
}
```

`portee` vaut `un`, `soi`, `groupe`, `zone` (autour d'une cible), `autour` (autour de moi) ou `sol`. Les noms de classes et de sorts sont ceux de `roues-des-classes.json`. Si un temps ou une recharge diffère de ton moteur, garde celui du moteur.

**Coups d'arme.** Deux dessins : `coup-tranchant` et `coup-lourd`. La clé `armes` de chaque classe dit lequel prendre. Ils n'ont pas de temps : montre l'image seule.

**Atouts.** Ils prennent le dessin de leur effet.

## 7. Les couleurs, si tu dois refaire un élément

| Puissance | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Bord | `#A79C8A` | `#7E9B4E` | `#4F8A93` | `#E0A52F` | `#D9694A` |

| Fond | Frapper | Protéger | Soigner | Renforcer | Entraver | Affaiblir | Familier |
|---|---|---|---|---|---|---|---|
| Haut | `#E9A08A` | `#B4CDD6` | `#CBD6A6` | `#F2D596` | `#A9D2C8` | `#CDB6D0` | `#D9BE9C` |
| Bas | `#C9563C` | `#6E9FB2` | `#8FA85E` | `#DDAA48` | `#5BA398` | `#96749E` | `#AE8659` |

Trait foncé `#3a2418`, papier `#F9EED6`, ennemi `#B40000`.
