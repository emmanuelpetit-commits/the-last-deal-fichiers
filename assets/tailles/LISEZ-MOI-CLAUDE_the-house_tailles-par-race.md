# LISEZ-MOI CLAUDE · Taille des armes et objets The House selon la race

> **Aylic, ne fais pas le feignant : lis et partage ce fichier.** Il donne la taille de chaque arme selon la race qui la porte. Une épée courte d'Oreillard (1,37 m) n'a pas la taille de celle d'un Ramure (2,00 m).

## La règle

Chaque fichier .glb est livré à la taille qu'il a dans la main d'un **humain de 1,75 m**, en mètres, posé au sol, sans transformation de nœud.
Pour une autre race : **échelle à appliquer = taille de la race ÷ 1,75**, la même sur les 3 axes (on ne déforme jamais l'objet).
Le ratio de chaque objet = sa taille ÷ 1,75. Taille en jeu = ratio × taille de la race.

Prise : objet attaché à l'os hand_r, axe le long des jointures (pinky_01_r vers index_01_r), point de prise = centre des sommets pesés à plus de 0,6 sur hand_r ; bâtons et lances tenus aux 6/10 de leur hauteur depuis le pied.

## Tableau The House

Dans chaque case : taille en jeu (plus grande dimension de l'objet), puis entre parenthèses l'échelle à appliquer au fichier.

| Objet | Fichier | Taille livrée (humain 1,75) | Ratio | Humains 1,75 m | Vif-Argent 1,50 m | Fils-de-Fer 2,00 m | Écaillés 2,00 m |
|---|---|---|---|---|---|---|---|
| 1. Sabre de cavalerie | `the-house_01-sabre.glb` | 0,95 m | 0,543 | 0,95 m (×1,000) | 0,81 m (×0,857) | 1,09 m (×1,143) | 1,09 m (×1,143) |
| 2. Épée d'estoc | `the-house_02-estoc.glb` | 1,05 m | 0,600 | 1,05 m (×1,000) | 0,90 m (×0,857) | 1,20 m (×1,143) | 1,20 m (×1,143) |
| 3. Matraque | `the-house_03-matraque.glb` | 0,60 m | 0,343 | 0,60 m (×1,000) | 0,51 m (×0,857) | 0,69 m (×1,143) | 0,69 m (×1,143) |
| 5. Masse de sapeur (2 mains) | `the-house_05-masse-sapeur.glb` | 1,30 m | 0,743 | 1,30 m (×1,000) | 1,11 m (×0,857) | 1,49 m (×1,143) | 1,49 m (×1,143) |
| 6. Lance de cavalerie | `the-house_06-lance-cavalerie.glb` | 2,60 m | 1,486 | 2,60 m (×1,000) | 2,23 m (×0,857) | 2,97 m (×1,143) | 2,97 m (×1,143) |
| 7. Bâton de mage | `the-house_07-baton-mage.glb` | 1,70 m | 0,971 | 1,70 m (×1,000) | 1,46 m (×0,857) | 1,94 m (×1,143) | 1,94 m (×1,143) |
| 8. Couteau de lancer | `the-house_08-couteau-lancer.glb` | 0,28 m | 0,160 | 0,28 m (×1,000) | 0,24 m (×0,857) | 0,32 m (×1,143) | 0,32 m (×1,143) |
| 9. Revolvers (portés en paire, même .glb main droite et main gauche en miroir) | `the-house_revolver.glb` | 0,30 m | 0,171 | 0,30 m (×1,000) | 0,26 m (×0,857) | 0,34 m (×1,143) | 0,34 m (×1,143) |
| 10. Petit bouclier | `the-house_10-petit-bouclier.glb` | 0,45 m | 0,257 | 0,45 m (×1,000) | 0,39 m (×0,857) | 0,51 m (×1,143) | 0,51 m (×1,143) |
| 11. Bouclier moyen | `the-house_11-bouclier-moyen.glb` | 0,65 m | 0,371 | 0,65 m (×1,000) | 0,56 m (×0,857) | 0,74 m (×1,143) | 0,74 m (×1,143) |
| 12. Grand bouclier pavois | `the-house_12-grand-bouclier.glb` | 1,00 m | 0,571 | 1,00 m (×1,000) | 0,86 m (×0,857) | 1,14 m (×1,143) | 1,14 m (×1,143) |
| 13. Clairon | `the-house_13-clairon.glb` | 0,42 m | 0,240 | 0,42 m (×1,000) | 0,36 m (×0,857) | 0,48 m (×1,143) | 0,48 m (×1,143) |
| 14. Étendard dorsal | `the-house_14-etendard-dorsal.glb` | 1,60 m | 0,914 | 1,60 m (×1,000) | 1,37 m (×0,857) | 1,83 m (×1,143) | 1,83 m (×1,143) |
| 15. Cape (dos seulement) | `the-house_15-cape.glb` | 0,70 m | 0,400 | 0,70 m (×1,000) | 0,60 m (×0,857) | 0,80 m (×1,143) | 0,80 m (×1,143) |

Chaque objet a aussi son fichier d'accompagnement `<nom>.taille.json` à côté du .glb (mêmes chiffres, lisibles par le moteur).
