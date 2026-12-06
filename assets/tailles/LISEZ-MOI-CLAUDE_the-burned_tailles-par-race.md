# LISEZ-MOI CLAUDE · Taille des armes et objets The Burned selon la race

> **Aylic, ne fais pas le feignant : lis et partage ce fichier.** Il donne la taille de chaque arme selon la race qui la porte. Une épée courte d'Oreillard (1,37 m) n'a pas la taille de celle d'un Ramure (2,00 m).

## La règle

Chaque fichier .glb est livré à la taille qu'il a dans la main d'un **humain de 1,75 m**, en mètres, posé au sol, sans transformation de nœud.
Pour une autre race : **échelle à appliquer = taille de la race ÷ 1,75**, la même sur les 3 axes (on ne déforme jamais l'objet).
Le ratio de chaque objet = sa taille ÷ 1,75. Taille en jeu = ratio × taille de la race.

Prise : objet attaché à l'os hand_r, axe le long des jointures (pinky_01_r vers index_01_r), point de prise = centre des sommets pesés à plus de 0,6 sur hand_r ; bâtons et lances tenus aux 6/10 de leur hauteur depuis le pied.

## Tableau The Burned

Dans chaque case : taille en jeu (plus grande dimension de l'objet), puis entre parenthèses l'échelle à appliquer au fichier.

| Objet | Fichier | Taille livrée (humain 1,75) | Ratio | Fouisseurs 1,60 m | Escarbilles 1,40 m | Vert-de-Gris 2,00 m |
|---|---|---|---|---|---|---|
| 1. Machette | `the-burned_01-machette.glb` | 0,60 m | 0,343 | 0,55 m (×0,914) | 0,48 m (×0,800) | 0,69 m (×1,143) |
| 2. Hache | `the-burned_02-hache.glb` | 0,70 m | 0,400 | 0,64 m (×0,914) | 0,56 m (×0,800) | 0,80 m (×1,143) |
| 3. Hachette | `the-burned_03-hachette.glb` | 0,45 m | 0,257 | 0,41 m (×0,914) | 0,36 m (×0,800) | 0,51 m (×1,143) |
| 4. Masse | `the-burned_04-masse.glb` | 0,70 m | 0,400 | 0,64 m (×0,914) | 0,56 m (×0,800) | 0,80 m (×1,143) |
| 5. Marteau à boule | `the-burned_05-marteau-boule.glb` | 0,50 m | 0,286 | 0,46 m (×0,914) | 0,40 m (×0,800) | 0,57 m (×1,143) |
| 7. Grande hache | `the-burned_07-grande-hache.glb` | 1,30 m | 0,743 | 1,19 m (×0,914) | 1,04 m (×0,800) | 1,49 m (×1,143) |
| 8. Grand marteau | `the-burned_08-grand-marteau.glb` | 1,30 m | 0,743 | 1,19 m (×0,914) | 1,04 m (×0,800) | 1,49 m (×1,143) |
| 9. Grande lame en rail | `the-burned_09-grande-lame-rail.glb` | 1,35 m | 0,771 | 1,23 m (×0,914) | 1,08 m (×0,800) | 1,54 m (×1,143) |
| 10. Pique | `the-burned_10-pique.glb` | 2,20 m | 1,257 | 2,01 m (×0,914) | 1,76 m (×0,800) | 2,51 m (×1,143) |
| 11. Bâton à lanterne | `the-burned_11-baton-lanterne.glb` | 1,75 m | 1,000 | 1,60 m (×0,914) | 1,40 m (×0,800) | 2,00 m (×1,143) |
| 12. Revolvers (portés en paire, même .glb main droite et main gauche en miroir) | `the-burned_revolver.glb` | 0,30 m | 0,171 | 0,27 m (×0,914) | 0,24 m (×0,800) | 0,34 m (×1,143) |
| 13. Petit bouclier | `the-burned_13-petit-bouclier.glb` | 0,45 m | 0,257 | 0,41 m (×0,914) | 0,36 m (×0,800) | 0,51 m (×1,143) |
| 14. Bouclier roue de locomotive | `the-burned_14-bouclier-roue.glb` | 0,60 m | 0,343 | 0,55 m (×0,914) | 0,48 m (×0,800) | 0,69 m (×1,143) |
| 15. Grand bouclier porte de coffre-fort | `the-burned_15-grand-bouclier-coffre.glb` | 1,00 m | 0,571 | 0,91 m (×0,914) | 0,80 m (×0,800) | 1,14 m (×1,143) |
| 16. Cape (dos seulement) | `the-burned_16-cape.glb` | 0,70 m | 0,400 | 0,64 m (×0,914) | 0,56 m (×0,800) | 0,80 m (×1,143) |
| 17. Accordéon | `the-burned_17-accordeon.glb` | 0,32 m | 0,183 | 0,29 m (×0,914) | 0,26 m (×0,800) | 0,37 m (×1,143) |

Chaque objet a aussi son fichier d'accompagnement `<nom>.taille.json` à côté du .glb (mêmes chiffres, lisibles par le moteur).
