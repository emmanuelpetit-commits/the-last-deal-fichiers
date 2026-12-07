# ⚠️ À LIRE : épaisseur des manches (règle d'Emmanuel, 6 déc. 2026)

**La bonne taille d'un manche, c'est celle où la main se ferme et entoure le manche. Pour toutes les races.**
Un manche trop épais (la grande hache avait 10 cm de diamètre) laisse le poing ouvert et l'arme a l'air de peser une tonne.

## Règle pour le moteur
1. Chaque race a un poing fermé (objet rigide qui remplace la main quand une arme est en main). Son trou a un diamètre fixe.
2. Diamètre du manche à l'endroit de la prise, APRÈS l'échelle de race (taille race / 1,75), doit être inférieur ou égal au trou du poing de la race.
3. Ne jamais grossir le poing pour rattraper un manche épais : on amincit le manche.

| Race | Trou du poing (diamètre) | Échelle des armes | Manche max dans le .glb (humain 1,75 m) |
|---|---|---|---|
| Humain | 3,8 cm | 1,00 | 3,8 cm |
| Ramure | 5,2 cm | 1,14 | 4,5 cm |
| Fouisseur | 4,8 cm | 0,91 | 5,2 cm |
| Escarbille, Vert-de-Gris, autres | à mesurer quand leur poing sera fait | | |

Donc dans les .glb livrés (taille humain), **manche à la prise = 3,6 cm de diamètre** : ça passe pour toutes les races mesurées.

## Outil
`scripts/amincir_manche.py entree.glb sortie.glb 0.036 y_debut y_fin [bas|haut|aucun]` : UNE échelle uniforme pour tout le manche (axe lissé, pas de zigzag), fondu de 4 cm vers la tête ou la garde, pommeau (6 cm au bout libre) gardé un peu plus gros. La tête de l'arme ne bouge pas. `y_debut y_fin` = zone du manche dans le .glb, `bas|haut` = côté du pommeau.

## Armes amincies (7 déc. 2026, 21 armes, dossier armes-amincies/<royaume>/, avec leur .taille.json)
Liste exacte et zones : armes-amincies/liste.txt. Contrôle avant/après : controle/manches/armes-amincies_avant-apres.jpg.
- The Burned (10) : 01 machette, 02 hache, 03 hachette, 04 masse, 05 marteau-boule, 07 grande hache, 08 grand marteau, 09 grande lame-rail, 10 pique, 11 bâton-lanterne
- The House (4) : 03 matraque, 05 masse de sapeur, 06 lance de cavalerie (déjà fine, inchangée), 07 bâton de mage
- The River (7) : 01 coutelas, 03 hachette, 04 massue, 05 cognée, 06 grande épée, 08 épieu, 09 bâton feuillu
- Pas touchées : étendard dorsal (pas tenu en main), sabre (garde à panier, poignée déjà fine), estoc, couteaux (déjà fins), boucliers, revolvers (main-revolver à part).

## Deux mains (gardes TwoHand*, Polearm)
Main droite = poing collé à hand_r. Main gauche = poing posé SUR le manche (pas sur hand_l), à au moins 18,5 cm × (échelle du poing / 0,28) du poing droit, côté le plus proche de sa place dans le clip ; le bras gauche le rejoint en IK deux os. Seulement pendant les gardes ; pendant un coup (main gauche qui lâche), poing gauche sur hand_l. Code de référence : scripts/poing2.html, fonction ikG.
