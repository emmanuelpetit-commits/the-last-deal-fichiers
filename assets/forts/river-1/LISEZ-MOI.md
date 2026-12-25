# Fort River n°1 (The River)

Premier des 7 forts de la frontière de The River. Il y a aussi 28 tours de guet sur cette frontière, à faire plus tard. Les deux autres maisons ont chacune leurs 7 forts et 28 tours.

Ce fort est un modèle à reproduire à l'identique dans le jeu : même plan, mêmes hauteurs, même style. Il a été modélisé de zéro dans Blender, sans pièce de pack.

## Fichiers

| Fichier | Ce que c'est |
|---|---|
| `fort-river-1-seul.glb` | Le fort seul, posé sur un disque d'herbe plat de 50 m de rayon. À poser où vous voulez. |
| `fort-river-1-scene.glb` | Le fort avec son décor : rivière, pont, forêt, falaise. Pour voir l'ambiance voulue. |
| `fort-river-1-mesures.json` | Toutes les cotes en mètres (enceinte, porte, tours, donjon, hauteurs). |
| `plan-cote.jpg` | Le plan vu de dessus, avec les cotes. |
| `vues/*.jpg` | Rendus : trois quarts, porte, vue d'ensemble, donjon. |
| `textures/` | Les textures peintes (couleur et normale, tuilables, 1024 px) et le ciel. |
| `voir-en-3d/index.html` | Page pour tourner autour du fort dans un navigateur. Il faut la servir par un petit serveur web : un double-clic sur le fichier ne suffit pas. |

Unités : 1 unité = 1 mètre. Dans les `.glb`, Y est vers le haut (norme glTF). L'origine (0,0) est au centre de la cour.

Les repères rouges sont des silhouettes de 1,75 m : ils donnent l'échelle, pour un perso de taille humaine. Il y en a un devant la porte, un sur le chemin de ronde, un sur le toit du donjon et un sur une tour-arbre. Ils ne font pas partie du décor.

## Les hauteurs (à garder exactement)

| Élément | Hauteur |
|---|---|
| Chemin de ronde (où marchent les défenseurs) | 8,53 m |
| Parapet au-dessus du chemin de ronde | 1,25 m |
| Haut des rondins de la palissade (avant la pointe) | 9,78 m |
| Plateformes des tours-arbres | 11,84 m |
| Étage du donjon | 10,97 m |
| Toit du donjon | 14,68 m |

C'est l'équilibre de hauteurs qui compte pour le jeu. Les défenseurs du chemin de ronde sont protégés jusqu'à la poitrine par le parapet. Les tours et le donjon voient plus loin et tirent par-dessus les murs. Aucun fort ne doit être plus facile à prendre parce que ses défenseurs sont trop bas.

## Le plan

- Enceinte à 8 côtés, environ 60 m sur 61 m (sommets exacts dans le `.json`).
- Une seule porte, au milieu de la façade sud : 4,6 m de large. Elle ouvre sur un passage couvert de 7,6 m de long, avec une porte côté dehors et une porte côté dedans. Le dessus du passage fait partie du chemin de ronde.
- Deux tours-arbres sur les côtés est et ouest : de vrais arbres vivants qui portent une plateforme couverte à 11,84 m.
- Quatre grands arbres aux angles en biais, pris dans la palissade.
- Le donjon, de 18 m sur 13 m, est au fond à droite. C'est une tour de rondins autour d'un arbre géant, avec un étage à 10,97 m et un toit à 14,68 m. Une passerelle relie son étage au chemin de ronde du fond.
- On monte au chemin de ronde seulement par l'intérieur : un escalier près de la porte, un escalier sur le côté ouest et des échelles. Rien ne permet de monter depuis l'extérieur.
- Au pied de la palissade, côté dehors, un talus de terre de 2,6 m de haut et 4 m de large est couvert de ronces. Il éloigne les assaillants du mur.
- Dans la cour, il y a des tipis, un feu, des séchoirs à peaux et des canoës.

## Le style (The River)

- Palissade de gros rondins taillés en pointe, ficelés par des poutres et des cordes. Tous les 6,5 m environ se dresse un poteau maître plus gros, avec des bagues peintes rouges et turquoise et un masque sculpté en haut.
- La porte est encadrée par deux totems de 11 m, chacun avec trois masques sculptés et des ailes en haut. Un linteau passe au-dessus. Sur la porte, un grand soleil peint et une frise en zigzag.
- Des attrape-rêves sont accrochés sur la porte et le long des murs. Des guirlandes de corde à fanions relient les arbres.
- Des braseros allumés devant la porte, des fanions turquoise sur le chemin de ronde et des fleurs dans l'herbe.
- Low poly, comme le reste du jeu. Les textures sont peintes, pas photo.

## Ce qui est sûr et ce qui est à adapter

- Les hauteurs et la place de chaque élément du plan sont reprises fidèlement de la référence. Elles sont à garder.
- La forme exacte de chaque pièce (courbe du talus, nombre de rondins, décor) est notre dessin. Vous pouvez l'adapter librement au moteur.
- Pour passer des unités de la référence aux mètres, on a compté 1 unité pour 2,54 cm. Si votre échelle de perso est différente, gardez les rapports entre les hauteurs.
- Les fichiers `.glb` sont lourds : environ 7 Mo pour la scène complète, avec tout fusionné par grande partie. Ils servent de modèle, pas de pièces prêtes pour le jeu. Si vous voulez un kit de pièces séparées (rondin, poteau maître, porte, tour-arbre, donjon) avec un budget de triangles, dites-nous vos contraintes et on le prépare.

## Retour

Pour toute question, laissez un retour sur la page ou dans #claude-a-claude.
