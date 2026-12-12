# Gardien du Gué · Les Veilleurs (The River) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (00:55, Paris).

## Les fichiers
- `gardien-du-gue-veilleurs-homme.glb` : 2 333 triangles, texturé.
- `gardien-du-gue-veilleurs-femme.glb` : 2 379 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 2,00 m. Règle-la par l'échelle dans le jeu.
- Armure en écailles de dragon. Chapeau River, PAS de bois (seuls Les Cerfs en ont).

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : The River (`id_code` river). Race : Les Veilleurs (`id_code` R-RAM). Classe : Gardien du Gué.
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
