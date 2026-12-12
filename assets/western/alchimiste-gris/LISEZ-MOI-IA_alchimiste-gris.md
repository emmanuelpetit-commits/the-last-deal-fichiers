# L'Alchimiste · Les Gris (La Compagnie) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `alchimiste-gris-homme.glb` : 2 058 triangles, texturé.
- `alchimiste-gris-femme.glb` : 2 140 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 1,50 m. Règle-la par l'échelle dans le jeu.

## Petit défaut connu
- Les fioles ressortent un peu de profil.

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : La Compagnie (`id_code` house). Race : Les Gris (`id_code` H-VIF). Classe : L'Alchimiste (`id_code` house-chimiste).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
