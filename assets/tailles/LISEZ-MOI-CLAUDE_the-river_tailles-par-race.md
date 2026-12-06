# LISEZ-MOI CLAUDE · Taille des armes et objets The River selon la race

> **Aylic, ne fais pas le feignant : lis et partage ce fichier.** Il donne la taille de chaque arme selon la race qui la porte. Une épée courte d'Oreillard (1,37 m) n'a pas la taille de celle d'un Ramure (2,00 m).

## La règle

Chaque fichier .glb est livré à la taille qu'il a dans la main d'un **humain de 1,75 m**, en mètres, posé au sol, sans transformation de nœud.
Pour une autre race : **échelle à appliquer = taille de la race ÷ 1,75**, la même sur les 3 axes (on ne déforme jamais l'objet).
Le ratio de chaque objet = sa taille ÷ 1,75. Taille en jeu = ratio × taille de la race.

Prise : objet attaché à l'os hand_r, axe le long des jointures (pinky_01_r vers index_01_r), point de prise = centre des sommets pesés à plus de 0,6 sur hand_r ; bâtons et lances tenus aux 6/10 de leur hauteur depuis le pied.

## Tableau The River

Dans chaque case : taille en jeu (plus grande dimension de l'objet), puis entre parenthèses l'échelle à appliquer au fichier.

| Objet | Fichier | Taille livrée (humain 1,75) | Ratio | Ondins 1,75 m | Oreillards 1,37 m | Ramures 2,00 m |
|---|---|---|---|---|---|---|
| 1. Coutelas forgé | `the-river_01-coutelas.glb` | 0,50 m | 0,286 | 0,50 m (×1,000) | 0,39 m (×0,783) | 0,57 m (×1,143) |
| 2. Couteau de chasse | `the-river_02-couteau-chasse.glb` | 0,32 m | 0,183 | 0,32 m (×1,000) | 0,25 m (×0,783) | 0,37 m (×1,143) |
| 3. Hachette de fer | `the-river_03-hachette.glb` | 0,50 m | 0,286 | 0,50 m (×1,000) | 0,39 m (×0,783) | 0,57 m (×1,143) |
| 4. Massue cerclée de fer | `the-river_04-massue.glb` | 0,75 m | 0,429 | 0,75 m (×1,000) | 0,59 m (×0,783) | 0,86 m (×1,143) |
| 5. Cognée à deux mains | `the-river_05-cognee.glb` | 1,30 m | 0,743 | 1,30 m (×1,000) | 1,02 m (×0,783) | 1,49 m (×1,143) |
| 6. Grande épée à deux mains | `the-river_06-grande-epee.glb` | 1,40 m | 0,800 | 1,40 m (×1,000) | 1,10 m (×0,783) | 1,60 m (×1,143) |
| 8. Épieu de chasse | `the-river_08-epieu.glb` | 2,10 m | 1,200 | 2,10 m (×1,000) | 1,64 m (×0,783) | 2,40 m (×1,143) |
| 9. Bâton vivant feuillu | `the-river_09-baton-feuillu.glb` | 1,75 m | 1,000 | 1,75 m (×1,000) | 1,37 m (×0,783) | 2,00 m (×1,143) |
| 10. Revolvers (portés en paire, même .glb main droite et main gauche en miroir) | `the-river_revolver.glb` | 0,30 m | 0,171 | 0,30 m (×1,000) | 0,23 m (×0,783) | 0,34 m (×1,143) |
| 13. Petit bouclier | `the-river_13-petit-bouclier.glb` | 0,45 m | 0,257 | 0,45 m (×1,000) | 0,35 m (×0,783) | 0,51 m (×1,143) |
| 14. Bouclier rond cerclé de fer | `the-river_14-bouclier-rond.glb` | 0,60 m | 0,343 | 0,60 m (×1,000) | 0,47 m (×0,783) | 0,69 m (×1,143) |
| 15. Grand bouclier | `the-river_15-grand-bouclier.glb` | 1,00 m | 0,571 | 1,00 m (×1,000) | 0,78 m (×0,783) | 1,14 m (×1,143) |
| 16. Banjo | `the-river_16-banjo.glb` | 0,75 m | 0,429 | 0,75 m (×1,000) | 0,59 m (×0,783) | 0,86 m (×1,143) |
| 17. Cape (dos seulement) | `the-river_17-cape.glb` | 0,70 m | 0,400 | 0,70 m (×1,000) | 0,55 m (×0,783) | 0,80 m (×1,143) |

Chaque objet a aussi son fichier d'accompagnement `<nom>.taille.json` à côté du .glb (mêmes chiffres, lisibles par le moteur).
