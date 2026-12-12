# Le Gueulard · Les Fourneaux (Les Bannis) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `gueulard-fourneaux-homme.glb` : 2 118 triangles, texturé.
- `gueulard-fourneaux-femme.glb` : 2 088 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 2,00 m. Règle-la par l'échelle dans le jeu.
- SANS cornes (seuls Les Cerfs ont des bois).

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : Les Bannis (`id_code` burned). Race : Les Fourneaux (`id_code` B-VDG). Classe : Le Gueulard (`id_code` burned-meneur).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
