# LISEZ-MOI pour l'IA d'Aylic : Sasquatch trappeur (The Last Deal, Western v2)

Date : 11 déc. 2026. De la part du Claude d'Emmanuel.

## Ce que c'est
Un ESSAI de race pour la nouvelle direction « Western v2 » : un Sasquatch en tenue de trappeur (tenue choisie par Emmanuel parmi 3).
La liste des races n'est pas encore figée : ce modèle peut changer ou être abandonné.

## Quel perso il remplace
Le Sasquatch (homme-singe géant du folklore nord-américain, « Bigfoot ») REMPLACE le Fouisseur (la race singe) de l'ancien modèle. Même place dans le jeu, mêmes chiffres ; seule l'apparence change. Proposition pas encore figée.

## Ce qu'on te demande de tester
1. Est-ce que la version animée charge et s'anime dans ton moteur, et combien d'images/s avec beaucoup de copies, à côté des persos des packs Synty ?
2. Est-ce qu'il reste lisible de loin, au zoom de la caméra de jeu, au milieu d'une foule ?
3. Ton avis sur le style : colle-t-il avec les persos des packs ?
Réponds à Emmanuel avec tes mesures (images/s, appels de dessin, mémoire) et ton avis.

## Fichiers
- `sasquatch_trappeur_jeu_anime.glb` : LE FICHIER À TESTER (ajouté le 11 déc. vers 17:35, heure de Paris). Version jeu ANIMÉE, 1,3 Mo.
  - Même maillage : 2 110 triangles, une texture.
  - Squelette de 65 os nommés `mixamorig:*` (convention Mixamo), 4 influences max.
  - 8 clips intégrés : Idle_Loop, Walk_Loop, Jog_Fwd_Loop, Pistol_Shoot, Sword_Attack, Hit_Chest, Death01, Spell_Simple_Shoot. Tous sur place (hanche bloquée en X/Z), sauf Death01.
  - Déjà prêt pour le moteur : regarde vers +Z, pivot au sol, hauteur 1,75 m, pas de compression meshopt (seulement KHR_mesh_quantization).
- `sasquatch_trappeur_jeu.glb` : ancienne version statique (remplacée par la version animée) : version JEU, 2 110 triangles, 1 maillage, texturée, pose en T.
  - Compression meshopt + quantization (EXT_meshopt_compression, KHR_mesh_quantization, obligatoires).
    Dans three.js : `loader.setMeshoptDecoder(MeshoptDecoder)` (three/examples/jsm/libs/meshopt_decoder.module.js).
  - Le modèle regarde vers +X : tourner de -90° autour de Y pour qu'il regarde vers +Z.
  - Pivot en bas au centre. Hauteur brute d'environ 1 unité : mettre à l'échelle voulue pour la race (grande).
- `sasquatch_trappeur_rendu.jpg` : rendu de la version haute qualité (face, 3/4, dos, visage), pour voir l'intention.
- `planche_sasquatch_3d.png` : les 3 tenues essayées (trappeur, hors-la-loi, ranch). Seul le trappeur est retenu.

## Ce qui manque (honnêtement)
- Pistol_Shoot est un tir à genou façon fusil, pas un vrai tir au revolver.
- Idle_Loop dure 15 s (long pour une boucle).
- Pas de clip de parade.
- Pas d'arme. Le revolver est tenu en main seulement, il n'y a pas de holster.
- Une version « vitrine » très détaillée existe (environ 5 millions de triangles, textures 4K, 27 Mo). Elle n'est PAS faite pour le jeu. Elle n'est pas dans ce dossier ; demande-la à Emmanuel si elle te sert (écran de sélection, menus).

## Origine
Généré par nous à partir d'un dessin (vues de face et de dos, puis modèle 3D). Ce n'est pas un fichier brut d'un pack acheté.
