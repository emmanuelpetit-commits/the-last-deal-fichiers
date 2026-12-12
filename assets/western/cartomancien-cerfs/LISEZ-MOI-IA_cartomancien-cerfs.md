# Cartomancien · Les Cerfs (The River) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `cartomancien-cerfs-homme.glb` : 2 138 triangles, texturé.
- `cartomancien-cerfs-femme.glb` : 2 315 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 1,75 m. Règle-la par l'échelle dans le jeu.
- Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume.

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : The River (`id_code` river). Race : Les Cerfs (`id_code` R-OND). Classe : Cartomancien (`id_code` river-cartomancien).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
