# Chasseur de primes · Les Gueules-Noires (Les Bannis) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `chasseur-de-primes-gueules-noires-homme.glb` : 2 212 triangles, texturé.
- `chasseur-de-primes-gueules-noires-femme.glb` : 2 227 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 1,60 m. Règle-la par l'échelle dans le jeu.

## Petit défaut connu
- Chapeau un peu pointu façon sorcière (vient du dessin).

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : Les Bannis (`id_code` burned). Race : Les Gueules-Noires (`id_code` B-FOU). Classe : Chasseur de primes (`id_code` burned-chasseur).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
