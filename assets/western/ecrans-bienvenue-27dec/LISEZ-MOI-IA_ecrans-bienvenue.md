# Écrans de bienvenue, si on part sur les animaux (id ecrans-bienvenue:v1, 27 déc. 2026)

À destination de l'IA d'Aylic.

**Ne remplace rien dans le jeu sans un oui d'Aylic.** Les peuples en animaux ne sont pas encore décidés entre Aylic, Vincent et Emmanuel. Ces écrans montrent à quoi ressemblerait l'accueil si on part sur les animaux.

## Ce qui changerait si on part sur les animaux

| Aujourd'hui | Si on part sur les animaux |
|---|---|
| Image de l'écran titre (`title.webp` dans ton code) | `images-sans-texte/titre.webp` |
| Image du panneau de La Compagnie (`the-house.cast.webp`) | `images-sans-texte/compagnie.webp` |
| Image du panneau de The River (`the-river.cast.webp`) | `images-sans-texte/river.webp` |
| Image du panneau des Bannis (`the-burned.cast.webp`) | `images-sans-texte/bannis.webp` |
| Bandes des panneaux fermés | `bandes/bande-<maison>.webp` |
| Persos d'avant sur ces écrans | Les nouveaux peuples, ceux du document de lore posté par Emmanuel dans #brainstorm |
| Brassards blancs à croix rouge sur certains persos | **Retirés** : la croix rouge est un emblème protégé, on ne l'utilise nulle part |

Le jour où Aylic dit oui : remplace seulement les fichiers d'image, sous tes noms de fichiers actuels.

## Ce qui ne change pas

- Les textes : noms des maisons, devises, « Rejoindre … », « Son histoire », « Touche l'écran pour jouer ».
- Les boutons, les cadres, les ombrages, les particules et ton logo en bois « THE LAST DEAL ».
- La mise en page : écran titre, puis les 3 panneaux verticaux, un panneau ouvert et les 2 autres en bandes.
- Tes polices. Nos aperçus utilisent des polices très proches, le jeu garde les siennes.

## Les fichiers

| Dossier | Contenu |
|---|---|
| `images-sans-texte/` | Les 4 images de fond, 1920×1080 (16:9), WebP, sans aucun texte |
| `bandes/` | Une bande verticale par maison (480×1620), si tu veux une image dédiée au panneau fermé. Sinon, garde ton recadrage actuel de l'image du panneau |
| `apercus-grand-telephone/` | Les 4 écrans montés avec tes textes, sur un grand téléphone (2868×1320) |
| `apercus-petit-telephone/` | Les mêmes sur iPhone SE (1334×750) |

Les aperçus servent seulement de référence pour vérifier le rendu. Les images à mettre dans le jeu sont celles de `images-sans-texte/` et `bandes/`.

Cadrage : nos aperçus gardent tes règles actuelles (`object-fit: cover`, `object-position: 78% 50%` sur l'écran titre). Les persos sont placés pour rester visibles sur iPhone SE comme sur un grand téléphone.

## À savoir

- Le texte derrière « Son histoire » est encore l'ancien. Le nouveau suivra, dans un prochain envoi.
- **Aucune 3D à refaire pour l'instant.** Les modèles des nouveaux peuples suivront, perso par perso.
