# LISEZ-MOI CLAUDE : holsters (étuis de cuisse) des revolvers

**Aylic, ne fais pas le feignant : donne ce fichier à ton Claude avant d'afficher les pistolets.**

Validé par Emmanuel le 6 déc. 2026. Un holster par faction (The House, The River, The Burned), porté en **paire** : un sur chaque cuisse.

## Quand les afficher

| Situation | Holsters | Revolvers |
|---|---|---|
| Pistolets équipés, hors tir (marche, course, attente, sorts sans tir) | visibles, sur les 2 cuisses | **rangés dans les holsters** |
| Tir ou garde pistolets (clips `Shoot_Pistols_*`) | visibles, vides | dans les mains (`hand_r` normal, `hand_l` en miroir) |
| Passage de l'un à l'autre | visibles | clips dégainer / rengainer (fil des animations) : le revolver passe du holster à la main à l'image de prise |
| Pistolets pas équipés | **cachés** | cachés |

Les holsters font partie de l'objet « Revolvers » : équiper les revolvers = afficher aussi les holsters. Aucun emplacement d'équipement en plus.

## Fichiers

- `jeu/<faction>_holster.glb` : 40 cm de haut avec la sangle, environ 2 900 triangles, 1 mesh, 1 matériau. Livré pour un revolver à l'échelle 1.
- `jeu/<faction>_holster.taille.json` : règles, position du revolver rangé, pose calculée sur l'humain homme.
- `holsters.json` : les 3 réunis.
- `scripts/holperso.html` (+ `holrev.cjs`) : calcule la pose pour n'importe quel corps.

## Règles d'accrochage

1. **Os** : `thigh_l` pour la cuisse gauche, `thigh_r` pour la droite. Le holster suit la cuisse quand le personnage court.
2. **Sens** : gauche = le .glb en miroir sur Z (échelle z = -1). Droite = le .glb tourné de 180° autour de Y. Face décorée vers l'extérieur, crosse du revolver vers l'arrière, des deux côtés.
3. **Échelle** : la même que celle du revolver sur ce corps (mesurée par la main par le fil des animations : humain homme 1,17, Ramure homme 1,37, Fouisseur homme 1,10). Comme le holster et le revolver ont la même échelle, le revolver rentre toujours dedans.
4. **Hauteur** : le haut de la sangle 3 cm (× échelle) au-dessus de l'articulation de la hanche (origine de `thigh_*`).
5. **Écart avec la jambe** (pour passer **par-dessus le pantalon et les armures**) : on mesure le côté extérieur de la cuisse, 17 cm (× échelle) sous la hanche, puis on ajoute une marge :
   - 3 cm sans armure de jambes, ou avec Tissu, Cuir ou Clouté ;
   - 5 cm avec une armure de jambes en maille ou en plaques (cuissards). [INFÉRENCE : non mesuré sur chaque jambière ; si une jambière passe à travers, augmenter la marge de ce niveau d'armure.]
   Le holster est accroché à l'os, pas à l'armure : il ne se déforme jamais, il est seulement posé plus loin quand l'armure est épaisse.
6. **Revolver rangé** : enfant du holster, position et rotation dans `revolver_range` du `.taille.json` (canon vers le bas, barillet à l'ouverture, crosse qui dépasse vers l'arrière). Les valeurs diffèrent d'une faction à l'autre car les étuis n'ont pas la même forme.
7. **Crosse au repos** : `crosse_locale_os` du `.taille.json` donne le point où la main vient saisir la crosse, pour dégainer.

## Valeurs calculées

Le `.taille.json` contient la pose exacte pour l'humain homme (échelle 1,17, clip Idle_Loop). Pour les autres corps, lancer `scripts/holperso.html` avec le corps et son échelle : il mesure la cuisse et redonne position, rotation et crosse dans le repère de l'os.

## Limites connues

- Les holsters n'ont pas de sangles autour de la cuisse (une sangle fermée ne peut pas épouser les 12 corps et les armures sans passer à travers). Le holster pend de sa sangle haute.
- Contrôlé sur l'humain homme seulement. Les 11 autres corps sont à contrôler avec le script.
