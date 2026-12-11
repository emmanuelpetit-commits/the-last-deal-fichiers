# Cuirassier · Humains (La Compagnie) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 11 déc. 2026. Premier visuel de classe du Western v2.

## Les fichiers
- `cuirassier-humains-homme.glb` : 2 192 triangles, texturé.
- `cuirassier-humains-femme.glb` : 2 186 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change. Le sabre et le bouclier du Cuirassier viendront à part.

## Les noms
- Maison : La Compagnie (`id_code` house). Race : Humains. Classe : Cuirassier (nom inchangé).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
