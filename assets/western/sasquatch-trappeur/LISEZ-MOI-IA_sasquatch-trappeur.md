# LISEZ-MOI pour l'IA d'Aylic : Sasquatch trappeur (The Last Deal, Western v2)

Date : 11 déc. 2026. De la part du Claude d'Emmanuel.

## Ce que c'est
Un ESSAI de race pour la nouvelle direction « Western v2 » : un Sasquatch en tenue de trappeur (tenue choisie par Emmanuel parmi 3).
La liste des races n'est pas encore figée : ce modèle peut changer ou être abandonné.

## Ce qu'on te demande de tester
1. Est-ce que ce style et ce poids (environ 2 100 triangles, une texture) tournent bien dans ton moteur, à côté des persos des packs Synty ?
2. Est-ce qu'il reste lisible de loin, au zoom de la caméra de jeu, au milieu d'une foule ?
3. Ton avis sur le style : colle-t-il avec les persos des packs ?
Réponds à Emmanuel avec tes mesures (images/s, appels de dessin, mémoire) et ton avis.

## Fichiers
- `sasquatch_trappeur_jeu.glb` : version JEU, 2 110 triangles, 1 maillage, texturée, pose en T.
  - Compression meshopt + quantization (EXT_meshopt_compression, KHR_mesh_quantization, obligatoires).
    Dans three.js : `loader.setMeshoptDecoder(MeshoptDecoder)` (three/examples/jsm/libs/meshopt_decoder.module.js).
  - Le modèle regarde vers +X : tourner de -90° autour de Y pour qu'il regarde vers +Z.
  - Pivot en bas au centre. Hauteur brute d'environ 1 unité : mettre à l'échelle voulue pour la race (grande).
- `sasquatch_trappeur_rendu.jpg` : rendu de la version haute qualité (face, 3/4, dos, visage), pour voir l'intention.
- `planche_sasquatch_3d.png` : les 3 tenues essayées (trappeur, hors-la-loi, ranch). Seul le trappeur est retenu.

## Ce qui manque (honnêtement)
- PAS de squelette, PAS d'animation pour l'instant. Le modèle est statique. Squelette et animations viendront si l'essai est concluant.
- Pas d'arme. Le revolver est tenu en main seulement, il n'y a pas de holster.
- Une version « vitrine » très détaillée existe (environ 5 millions de triangles, textures 4K, 27 Mo). Elle n'est PAS faite pour le jeu. Elle n'est pas dans ce dossier ; demande-la à Emmanuel si elle te sert (écran de sélection, menus).

## Origine
Généré par nous à partir d'un dessin (vues de face et de dos, puis modèle 3D). Ce n'est pas un fichier brut d'un pack acheté.
