# Chasseur de primes · Les Étincelles (Les Bannis) · LISEZ-MOI pour l'IA d'Aylic

Validé par Emmanuel le 12 déc. 2026 (04:17, Paris).

## Les fichiers
- `chasseur-de-primes-etincelles-homme.glb` : 2 075 triangles, texturé.
- `chasseur-de-primes-etincelles-femme.glb` : 2 026 triangles, texturé.
- Format : glTF binaire, compressé meshopt (`EXT_meshopt_compression` + `KHR_mesh_quantization`). Avec three.js : `new GLTFLoader().setMeshoptDecoder(MeshoptDecoder)`.
- Pose en T. Le modèle regarde vers **+X** : tourne-le de -90° autour de Y si ton moteur attend +Z.
- Taille de la race : 1,40 m. Règle-la par l'échelle dans le jeu.
- SANS cornes (seuls Les Cerfs ont des bois).

## Petit défaut connu
- Chapeau pointu façon sorcière (vient du dessin).

## Ce qui manque (normal)
- Pas encore de squelette ni d'animation.
- **Pas d'arme.** Règle d'Emmanuel : les corps sont livrés sans arme. Les armes sont des objets à part, accrochés à l'os de la main. Une même arme sert à toutes les races, seule son échelle change.

## Les noms
- Maison : Les Bannis (`id_code` burned). Race : Les Étincelles (`id_code` B-ESC). Classe : Chasseur de primes (`id_code` burned-chasseur).
- Correspondances complètes : onglet « Lore et nouveaux noms » de la page, fichier `correspondance-noms.json`.
