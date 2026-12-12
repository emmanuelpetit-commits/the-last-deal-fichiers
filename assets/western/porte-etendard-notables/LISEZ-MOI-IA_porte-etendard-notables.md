# Porte-Étendard · Les Notables (La Compagnie) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `porte-etendard-notables-homme.glb` : 2 040 triangles, texturé.
- `porte-etendard-notables-femme.glb` : 2 097 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 2,00 m. Règle-la par l'échelle dans le jeu.
- Les Notables gardent toujours leur haut-de-forme noir.

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : La Compagnie (`id_code` house). Race : Les Notables (`id_code` H-FDF). Classe : Porte-Étendard (`id_code` house-porte-etendard).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
