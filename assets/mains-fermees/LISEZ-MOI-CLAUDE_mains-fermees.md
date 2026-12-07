# ⚠️🔺 À LIRE AVANT D'INTÉGRER LES ARMES EN MAIN 🔺⚠️

> **À l'IA d'Aylic, et à Aylic.** Même technique que la main-revolver, étendue à toutes les armes à manche.
> Si tu accroches l'arme seule dans la main, le poing reste ouvert et l'arme flotte. Lis ce fichier en entier.

Décision d'Emmanuel (6 et 7 décembre 2026) : **toute arme est tenue main fermée.** Nos corps n'ont aucun poids sur les doigts, donc quand une arme à manche est en main, la vraie main disparaît et un **poing déjà sculpté fermé** apparaît à sa place. Le manche de l'arme passe dans le trou du poing.

## 1. Les fichiers

| Fichier | Contenu |
|---|---|
| `poings/poing_<corps>.glb` | Poing fermé de peau, un par corps (humain, Ramure, Fouisseur pour l'instant). ~5 000 triangles, 1 matériau, aucun os. |
| `gants/poing_gant-<faction>-N<niveau>.glb` | Poing fermé de chaque paire de gants d'armure (8 paires : House N1-N3, River N1-N3, Burned N1-N2). Les gants House sont blancs. Un même poing de gant sert pour toutes les races (échelle du corps). |
| `masques/masque-main_<corps>.json` | Sommets de la main à cacher (`main_r`, `main_l`), les mêmes que pour la main-revolver. |
| `reglages_poings.json` | Échelle du poing par corps, et accroche locale (position, quaternion) sur `hand_r` pour chaque poing (peau et chaque gant). |
| `LISEZ-MOI-CLAUDE_epaisseur-des-manches.md` | La règle de l'épaisseur des manches (à lire aussi). |

**Repère de chaque poing** : origine = centre du trou du manche ; **+Y = axe du manche** (de l'auriculaire vers l'index) ; +X = vers le poignet. Taille 1 : multiplier par `echelle_poing` du corps (humain 0,28, Ramure 0,32, Fouisseur 0,36).

## 2. Le principe en 5 phrases

1. Arme à manche en main : on **cache les triangles de la main** du corps (masque), du côté de l'arme.
2. On **accroche le poing** en enfant de l'os `hand_r` : `position` et `quaternion_xyzw` de `reglages_poings.json`, échelle uniforme `echelle_poing`.
3. **Gants d'armure équipés** : on cache aussi la **partie main du gant**, et on accroche le poing de CE gant au lieu du poing de peau (même accroche, valeurs propres à chaque gant dans les réglages). Sans gants : poing de peau.
4. L'arme : **son manche passe par l'origine du poing, le long de son +Y**, à l'échelle de race de son `.taille.json`.
5. Arme rangée : on remet la vraie main et on cache le poing.

## 3. Armes à deux mains (gardes `Idle_TwoHand_Loop`, `Idle_TwoHandAxe_Loop`, `Idle_TwoHandHammer_Loop`, `Idle_Polearm_Loop`)

- Main droite : comme ci-dessus.
- Main gauche : le même poing **en miroir** (scale.x négatif). Il n'est **pas** collé à `hand_l` : il est posé **sur le manche**, à au moins `0,185 × echelle_poing / 0,28` mètre du poing droit, du côté (au-dessus ou en dessous) le plus proche de la main gauche du clip. Il tourne autour du manche pour que son poignet regarde le coude.
- Le bras gauche rejoint ce poing par **IK à deux os** (`upperarm_l`, `lowerarm_l`), en gardant le plan du coude du clip. Distance poignet-centre du poing : `poignet × echelle_poing − 0,04` m (0,61 × échelle − 0,04 ; Fouisseur : poing décalé de −8 cm car son os `hand_r` est dans les doigts).
- **Seulement pendant les gardes.** Les coups (`TwoHand*_Swing_A`, etc., `Polearm_*`) se donnent à une main : la main gauche lâche, poing gauche simplement sur `hand_l` en miroir.
- Résultat mesuré : 0 mm entre le poing gauche et le manche sur les 3 corps (gardes recentrées livrées avec les animations).

## 4. Épaisseur des manches (règle d'Emmanuel)

**La bonne taille d'un manche, c'est quand la main se ferme et l'entoure, pour toutes les races.** On amincit le manche, on ne grossit jamais la main. Les .glb livrés ont un manche de 3,6 cm à la prise (taille humain). 21 armes ont été amincies le 7 décembre (nouvelle version sur la page). Détail dans `LISEZ-MOI-CLAUDE_epaisseur-des-manches.md`.

## 5. Limites connues (franchise)

- Poings de peau faits pour 3 corps (humain homme, Ramure homme, Fouisseur homme). Les autres corps suivront ; en attendant, prendre le poing du corps le plus proche (même échelle de main).
- Gants : vus de très près sur le Fouisseur, le manchon du gant dépasse un peu du bras (son poignet est plié dans la garde). Gant River N1 (tricot) refait le 7 décembre (revers rayé propre, fichier `gants/poing_gant-river-N1.glb` remplacé, mêmes réglages).
- Vidéos de contrôle sur la page : gardes deux mains, lances, coups à une main. Les clips à deux armes (`Dual_*`) et au bouclier (`Shield_*`) ont aussi leur vidéo.
