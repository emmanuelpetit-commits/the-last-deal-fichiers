# Artilleur · Humains (La Compagnie) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `artilleur-humains-homme.glb` : 2 158 triangles, texturé.
- `artilleur-humains-femme.glb` : 1 974 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 1,75 m. Règle-la par l'échelle dans le jeu.

## Petit défaut connu
- Le chignon de la femme est un peu aplati en 3D.

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : La Compagnie (`id_code` house). Race : Humains (`id_code` H-HUM). Classe : Artilleur (`id_code` house-artilleur).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
