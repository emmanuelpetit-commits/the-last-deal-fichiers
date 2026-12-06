# LISEZ-MOI CLAUDE : holsters des revolvers (version simple v2)

**Aylic, ne fais pas le feignant : donne ce fichier à ton Claude avant d'afficher les pistolets.**

Version simple validée par Emmanuel le 6 déc. 2026 (remplace la v1, archivée dans `archives/v1/`). Chaque faction a son holster : The House, The River, The Burned. Ils se portent en **paire**, un sur chaque cuisse. C'est un étui fin en cuir, fermé au bout du canon et ouvert en haut. La crosse reste dégagée vers l'arrière et rien ne passe au-dessus.

## Quand les afficher

| Situation | Holsters | Revolvers |
|---|---|---|
| Pistolets équipés, hors tir (marche, course, attente) | visibles sur les 2 cuisses | **rangés dans les holsters** |
| Tir ou garde (`Shoot_Pistols_*`) | visibles, vides | en main (`hand_r`, et `hand_l` en miroir) |
| Passage de l'un à l'autre | visibles | clips pour dégainer et rengainer (fil des animations) |
| Pistolets non équipés | cachés | cachés |

Les holsters font partie de l'objet « Revolvers » : ils n'occupent pas d'emplacement d'équipement en plus.

## Fichiers

- `jeu/<faction>_holster.glb` : 42 cm de haut, environ 2 000 triangles, 1 mesh, 1 matériau. Taille prévue pour un revolver à l'échelle 1.
- `jeu/<faction>_holster.taille.json` : règles, position du revolver rangé, poses calculées sur 3 corps.
- `holsters.json` : les 3 fichiers réunis.
- `scripts/holperso.html` + `holrev.cjs` : calcule la pose de n'importe quel corps.

## Règles

1. **Os** : `thigh_l` et `thigh_r`. Le holster suit la cuisse.
2. **Sens** : à gauche, le .glb en miroir sur Z (échelle z = -1) ; à droite, le .glb tourné de 180° autour de Y. Des deux côtés, la face décorée est vers l'extérieur et la crosse vers l'arrière.
3. **Échelle** : celle du revolver sur ce corps, mesurée par la main. Exemples : humain homme 1,17 ; Ramure homme 1,37 ; Fouisseur homme 1,10.
4. **Hauteur** : le haut du holster est placé 5 cm × échelle sous l'articulation de la hanche, pour que la main au repos ne passe pas sur la crosse.
5. **Pantalon et armures** : le holster est collé au côté extérieur de la cuisse, mesuré 17 cm × échelle sous la hanche. On l'écarte ensuite de l'épaisseur de la jambière portée :
   - sans jambière, ou en tissu : 0 ;
   - cuir, clouté : 2 cm ;
   - maille, plaques : 4 cm.
   [INFÉRENCE : ces épaisseurs n'ont pas été mesurées jambière par jambière. Si une jambière traverse le holster, augmenter l'écart pour ce niveau.] Le holster est accroché à l'os et ne se déforme jamais.
6. **Revolver rangé** : il est enfant du holster. Sa position et sa rotation sont dans `revolver_range` (River décalé de 1,2 cm vers la jambe) : canon et barillet dans l'étui, seuls la crosse, le chien et le pontet dépassent (comme un vrai holster).
7. **Crosse au repos** : `crosse_locale_os` donne le point où la main saisit la crosse pour dégainer.

## Limites

- Les sangles autour de la cuisse ont été retirées : une sangle ne peut pas épouser les 12 corps.
- Contrôlé sur l'humain homme, la Ramure homme et le Fouisseur homme, en Idle_Loop. Les 9 autres corps restent à contrôler avec le script.
- Sur l'humain, au repos, la main arrive au niveau des crosses sans passer à travers.
