# ⚠️ À DONNER À TON IA AVANT D'INTÉGRER LES NOUVEAUX PERSOS

The Last Deal · Western v2 · noms des maisons, races et classes
Validé par Emmanuel le 11 déc. 2026, mis à jour le 12 déc. 2026.

## Ce qui remplace ce que tu as déjà (26 déc.)
- **Les Ronces s'appellent maintenant « Les Galets »** : des tortues à carapace peinte. Nom technique inchangé : `ronces` dans les fichiers, identifiant `R-ORE`. La ligne de sorts « Ronces » de Racines ne change pas.
- **Les Veilleurs sont des chouettes lapones.** Ils ne volent pas en jeu (les ailes font un manteau). Tailles inchangées : Veilleurs 2,00 m, Galets 1,37 m.
- **Nouveaux dessins** (chouettes, tortues, planche complète de La Compagnie sans le Chirurgien, en préparation) : `assets/western/dessins-26dec/LISEZ-MOI-IA.md`. Ils remplacent les anciens dessins.
- **Taille des Gros-Bras : 2,10 m sans chapeau, environ 2,30 m avec.** Remplace 2,17 m. Les fichiers 3D gardent la même échelle (crâne à 1,75 m) : le jeu applique la taille, donc **multiplicateur 1,20 au lieu de 1,24**.
- Les Gros-Bras vont être refaits avec une nouvelle carrure (plus grands, longs bras musclés, épaules larges). Ceux que tu as sont **provisoires**.

## Pourquoi ce fichier
Les noms affichés des maisons, des races et des classes ont changé. Les nouveaux fichiers 3D (visuels de classe) sont nommés avec les NOUVEAUX noms. Si ton IA ne connaît que les anciens, elle va se tromper de race ou de classe en branchant les fichiers.

## Les 3 règles à retenir
1. **Les identifiants du code (`id_code`) ne changent pas.** Seuls les noms affichés changent. Garde tes `id_code` partout, change seulement les libellés.
2. **Les chiffres ne changent pas.** Chaque race et chaque classe garde exactement ses stats, ses sorts et ses styles. Seuls le nom, l'histoire et l'apparence changent.
3. **Une race ne peut jouer que certaines classes** (tableau plus bas). Ne crée pas de perso race × classe hors de ce tableau.

## Maisons (ancien nom → nouveau nom)
| id_code | Ancien nom | Nouveau nom |
|---|---|---|
| `house` | The House | **La Compagnie** |
| `river` | The River | **The River** |
| `burned` | The Burned | **Les Bannis** |

## Races (12)
| Maison | id_code | Ancien nom | Nouveau nom | Taille |
|---|---|---|---|---|
| La Compagnie | `H-HUM` | Humains | **Humains** | 1,75 m |
| La Compagnie | `H-ECA` | Écaillés | **Les Gros-Bras** | 2,10 m sans chapeau, environ 2,30 m avec (×1,20 par rapport aux humains) |
| La Compagnie | `H-VIF` | Vif-Argent | **Les Gris** | 1,50 m |
| La Compagnie | `H-FDF` | Fils-de-Fer | **Les Notables** | 2,00 m |
| The River | `R-HUM` | Humains | **Humains** | 1,75 m |
| The River | `R-RAM` | Ramures | **Les Veilleurs** | 2,00 m |
| The River | `R-OND` | Ondins | **Les Cerfs** | 1,75 m |
| The River | `R-ORE` | Oreillards | **Les Galets** (fichiers : `ronces`) | 1,37 m |
| Les Bannis | `B-HUM` | Humains | **Humains** | 1,75 m |
| Les Bannis | `B-VDG` | Vert-de-Gris | **Les Fourneaux** | 2,00 m |
| Les Bannis | `B-FOU` | Fouisseurs | **Les Gueules-Noires** | 1,60 m |
| Les Bannis | `B-ESC` | Escarbilles | **Les Étincelles** | 1,40 m |


Attention aux pièges : l'ancienne race « Écaillés » s'appelle maintenant **Les Gros-Bras**, « Ramures » devient **Les Veilleurs** (une RACE), « Ondins » devient **Les Cerfs**. Seuls Les Cerfs ont des bois ; aucune autre race n'a de cornes ni de bois.

## Classes de La Compagnie (12) et races permises
| id_code | Ancien nom | Nouveau nom | Rôle | Humains | Les Gros-Bras | Les Gris | Les Notables |
|---|---|---|---|---|---|---|---|
| `house-cuirassier` | Cuirassier | **Cuirassier** | Tank | ✓ | ✓ | ✓ | ✓ |
| `house-porte-etendard` | Porte-Étendard | **Porte-Étendard** | Tank | ✓ | ✓ | ✓ | ✓ |
| `house-sabreur` | Sabreur | **Le Duelliste** | Mêlée | ✓ | ✓ | ✓ | ✓ |
| `house-tireur` | Tireur d'élite | **Le Fusilier** | Tireur | ✓ | ✓ | ✓ | · |
| `house-espion` | Espion | **L'Agent** | Assassin | ✓ | · | ✓ | · |
| `house-artilleur` | Artilleur | **Artilleur** | Mage | ✓ | · | · | ✓ |
| `house-ingenieur` | Ingénieur | **Ingénieur** | Mage | ✓ | · | · | ✓ |
| `house-chimiste` | Chimiste | **L'Alchimiste** | Mage | ✓ | · | ✓ | ✓ |
| `house-spirite` | Spirite | **L'Occultiste** | Mage | ✓ | · | ✓ | ✓ |
| `house-chirurgien` | Chirurgien | **Chirurgien** | Soin | ✓ | ✓ | · | ✓ |
| `house-brancardier` | Brancardier | **Brancardier** | Soin | ✓ | · | · | · |
| `house-clairon` | Clairon | **Le Crieur** | Soutien | ✓ | ✓ | ✓ | · |

## Classes de The River (11) et races permises
| id_code | Ancien nom | Nouveau nom | Rôle | Humains | Les Veilleurs | Les Cerfs | Les Galets |
|---|---|---|---|---|---|---|---|
| `river-gardien-du-gue` | Gardien du Gué | **Gardien du Gué** | Tank | ✓ | ✓ | · | ✓ |
| `river-bucheron` | Bûcheron | **Bûcheron** | Mêlée | ✓ | · | ✓ | ✓ |
| `river-coureur` | Coureur des Bois | **Le Lame-Double** | Mêlée | ✓ | ✓ | ✓ | · |
| `river-trappeur` | Trappeur | **Le Pisteur** | Tireur | ✓ | · | ✓ | ✓ |
| `river-ombre` | Ombre | **La Nuit** | Assassin | · | · | ✓ | ✓ |
| `river-cartomancien` | Cartomancien | **Cartomancien** | Mage | · | · | ✓ | ✓ |
| `river-lanternier` | Lanternier | **Le Feu-Follet** | Mage | · | · | ✓ | ✓ |
| `river-herboriste` | Herboriste | **Le Sourcier** | Mage | ✓ | · | ✓ | ✓ |
| `river-guerisseur` | Guérisseur | **Guérisseur** | Soin | ✓ | ✓ | · | · |
| `river-conteur` | Conteur | **Conteur** | Soutien | ✓ | ✓ | · | · |
| `river-veilleur` | Veilleur | **Le Protecteur** (ex-Veilleur, la classe) | Soutien | ✓ | ✓ | · | · |

## Classes de Les Bannis (10) et races permises
| id_code | Ancien nom | Nouveau nom | Rôle | Humains | Les Fourneaux | Les Gueules-Noires | Les Étincelles |
|---|---|---|---|---|---|---|---|
| `burned-cogneur` | Cogneur | **Cogneur** | Tank | ✓ | ✓ | ✓ | ✓ |
| `burned-briseur` | Briseur de Rails | **Le Saboteur** | Tank | ✓ | ✓ | ✓ | · |
| `burned-enrage` | Enragé | **Enragé** | Mêlée | ✓ | ✓ | ✓ | · |
| `burned-chasseur` | Chasseur de primes | **Chasseur de primes** | Tireur | ✓ | · | ✓ | ✓ |
| `burned-coupe-gorge` | Coupe-Gorge | **Coupe-Gorge** | Assassin | ✓ | · | · | ✓ |
| `burned-dynamiteur` | Dynamiteur | **La Mèche** | Mage | ✓ | · | ✓ | ✓ |
| `burned-fossoyeur` | Fossoyeur | **Fossoyeur** | Mage | ✓ | · | · | ✓ |
| `burned-charlatan` | Charlatan | **Le Doc** | Soin | ✓ | · | ✓ | · |
| `burned-distillateur` | Distillateur | **Le Contrebandier** | Soin | · | ✓ | · | ✓ |
| `burned-meneur` | Meneur | **Le Gueulard** | Soutien | ✓ | ✓ | ✓ | ✓ |

**Le Protecteur** : c'est l'ancienne classe « Veilleur » de The River. Elle a été renommée pour ne plus être confondue avec la RACE Les Veilleurs. `id_code` inchangé : `river-veilleur`.

## Brancher les nouveaux fichiers 3D dans ton moteur
- **Nom des fichiers** : `<classe>-<race>-<homme|femme>.glb`, par exemple `cogneur-gueules-noires-femme.glb`, `gardien-du-gue-veilleurs-homme.glb`. Les mots sont les NOUVEAUX noms, sans accents ni article.
- **Pour retrouver les id_code** : classe → colonne « Nouveau nom » des tableaux de classes, race → tableau des races (attention, « Humains » existe dans les 3 maisons : c'est le dossier de la maison qui tranche).
- **Format** : glTF binaire compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- **Orientation** : pose en T, le modèle regarde vers **+X**. Tourne-le de -90° autour de Y si ton moteur attend +Z.
- **Taille** : règle l'échelle selon la taille de la race (tableau des races). Humains = 1,75 m de référence.
- **Pas d'arme sur les corps.** Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule l'échelle change. Les revolvers restent l'arme à feu du jeu.
- **Pas encore de squelette ni d'animation** sur ces visuels de classe : ils servent à tester le poids, le style et la lisibilité en foule.
- Chaque visuel a aussi son propre LISEZ-MOI (triangles, détails de la race).

## Fichier machine
La même chose en données : `correspondance-noms.json` (onglet « Lore et nouveaux noms » de la page). C'est la référence pour le code : `id_code`, `ancien_nom`, `nouveau_nom`, `races_ok` par classe, et le champ `fiche_stats_origine` qui garde le lien avec la fiche de chiffres d'origine.
