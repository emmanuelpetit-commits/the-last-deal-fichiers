# The Last Deal · Ancien nom → nouveau nom (11 déc. 2026)

Pour l'IA d'Aylic. Noms VALIDÉS par Emmanuel le 11 déc. 2026. Les visuels des races ne sont pas encore validés.

**Règle** : les identifiants (`id_code`) ne changent pas, seuls les noms affichés changent. Les chiffres de chaque race et de chaque classe ne changent pas. Fichier machine complet : `correspondance-noms.json`.

**Mis à jour le 11 déc. (v2)** : la classe *Veilleur* (The River) devient **Le Protecteur**, pour ne pas confondre avec la race *Les Veilleurs*.

## Maisons

| id_code | Ancien nom | Nouveau nom |
|---|---|---|
| `house` | The House | **La Compagnie** |
| `river` | The River | **The River** |
| `burned` | The Burned | **Les Bannis** |

## Races (12)

| id_code | Maison | Ancien nom | Nouveau nom | Taille |
|---|---|---|---|---|
| `H-HUM` | La Compagnie | Humains | **Humains** | 1,75 m |
| `H-ECA` | La Compagnie | Écaillés | **Les Gros-Bras** | 2,10 m sans chapeau, environ 2,30 m avec (×1,20 par rapport aux humains) |
| `H-VIF` | La Compagnie | Vif-Argent | **Les Gris** | 1,50 m |
| `H-FDF` | La Compagnie | Fils-de-Fer | **Les Notables** | 2,00 m |
| `R-HUM` | The River | Humains | **Humains** | 1,75 m |
| `R-RAM` | The River | Ramures | **Les Veilleurs** | 2,00 m |
| `R-OND` | The River | Ondins | **Les Cerfs** | 1,75 m |
| `R-ORE` | The River | Oreillards | **Les Galets** (fichiers : `ronces`, nom avant le 26 déc. : Les Ronces) | 1,37 m |
| `B-HUM` | Les Bannis | Humains | **Humains** | 1,75 m |
| `B-VDG` | Les Bannis | Vert-de-Gris | **Les Fourneaux** | 2,00 m |
| `B-FOU` | Les Bannis | Fouisseurs | **Les Gueules-Noires** | 1,60 m |
| `B-ESC` | Les Bannis | Escarbilles | **Les Étincelles** | 1,40 m |

## Classes (33)

| num | id_code | Maison | Ancien nom | Nouveau nom | Rôle |
|---|---|---|---|---|---|
| 1 | `house-cuirassier` | La Compagnie | Cuirassier | **Cuirassier** (inchangé) | Tank |
| 2 | `house-porte-etendard` | La Compagnie | Porte-Étendard | **Porte-Étendard** (inchangé) | Tank |
| 3 | `house-sabreur` | La Compagnie | Sabreur | **Le Duelliste** | Mêlée |
| 4 | `house-tireur` | La Compagnie | Tireur d'élite | **Le Fusilier** | Tireur |
| 5 | `house-espion` | La Compagnie | Espion | **L'Agent** | Assassin |
| 6 | `house-artilleur` | La Compagnie | Artilleur | **Artilleur** (inchangé) | Mage |
| 7 | `house-ingenieur` | La Compagnie | Ingénieur | **Ingénieur** (inchangé) | Mage |
| 8 | `house-chimiste` | La Compagnie | Chimiste | **L'Alchimiste** | Mage |
| 9 | `house-spirite` | La Compagnie | Spirite | **L'Occultiste** | Mage |
| 10 | `house-chirurgien` | La Compagnie | Chirurgien | **Chirurgien** (inchangé) | Soin |
| 11 | `house-brancardier` | La Compagnie | Brancardier | **Brancardier** (inchangé) | Soin |
| 12 | `house-clairon` | La Compagnie | Clairon | **Le Crieur** | Soutien |
| 13 | `river-gardien-du-gue` | The River | Gardien du Gué | **Gardien du Gué** (inchangé) | Tank |
| 14 | `river-bucheron` | The River | Bûcheron | **Bûcheron** (inchangé) | Mêlée |
| 15 | `river-coureur` | The River | Coureur des Bois | **Le Lame-Double** | Mêlée |
| 16 | `river-trappeur` | The River | Trappeur | **Le Pisteur** | Tireur |
| 17 | `river-ombre` | The River | Ombre | **La Nuit** | Assassin |
| 18 | `river-cartomancien` | The River | Cartomancien | **Cartomancien** (inchangé) | Mage |
| 19 | `river-lanternier` | The River | Lanternier | **Le Feu-Follet** | Mage |
| 20 | `river-herboriste` | The River | Herboriste | **Le Sourcier** | Mage |
| 21 | `river-guerisseur` | The River | Guérisseur | **Guérisseur** (inchangé) | Soin |
| 22 | `river-conteur` | The River | Conteur | **Conteur** (inchangé) | Soutien |
| 23 | `river-veilleur` | The River | Veilleur | **Le Protecteur** | Soutien |
| 24 | `burned-cogneur` | Les Bannis | Cogneur | **Cogneur** (inchangé) | Tank |
| 25 | `burned-briseur` | Les Bannis | Briseur de Rails | **Le Saboteur** | Tank |
| 26 | `burned-enrage` | Les Bannis | Enragé | **Enragé** (inchangé) | Mêlée |
| 27 | `burned-chasseur` | Les Bannis | Chasseur de primes | **Chasseur de primes** (inchangé) | Tireur |
| 28 | `burned-coupe-gorge` | Les Bannis | Coupe-Gorge | **Coupe-Gorge** (inchangé) | Assassin |
| 29 | `burned-dynamiteur` | Les Bannis | Dynamiteur | **La Mèche** | Mage |
| 30 | `burned-fossoyeur` | Les Bannis | Fossoyeur | **Fossoyeur** (inchangé) | Mage |
| 31 | `burned-charlatan` | Les Bannis | Charlatan | **Le Doc** | Soin |
| 32 | `burned-distillateur` | Les Bannis | Distillateur | **Le Contrebandier** | Soin |
| 33 | `burned-meneur` | Les Bannis | Meneur | **Le Gueulard** | Soutien |

Le lore complet (origine, pourquoi ce camp, ce que le joueur choisit) est sur la page de livraison, onglet Western v2, et dans `assets/western/lore.js`.
