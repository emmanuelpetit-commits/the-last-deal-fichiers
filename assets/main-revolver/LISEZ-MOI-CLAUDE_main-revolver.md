# ⚠️🔺 À LIRE AVANT D'INTÉGRER LES PISTOLETS 🔺⚠️

> **À l'IA d'Aylic, et à Aylic.** C'est une technique NOUVELLE dans le projet. Elle n'existe nulle part ailleurs chez toi.
> Si tu accroches le revolver seul dans la main comme une épée, **ça ne marchera pas** : la main de nos corps ne peut pas se fermer, le revolver flottera devant un poing ouvert.
> Lis ce fichier en entier avant d'écrire une ligne de code. Les réglages chiffrés sont dans `reglages_main-revolver.json`.

Décision d'Emmanuel du 6 décembre 2026 : **quand les revolvers sont équipés, la vraie main du personnage disparaît, et une main gantée déjà sculptée fermée sur le revolver apparaît à sa place.** Ce n'est pas un bug à corriger, c'est le choix de conception.

---

## 1. Pourquoi cette technique

- Nos corps viennent de Tripo. **Aucun sommet n'est pesé sur les os des doigts** : toute la main suit l'os `hand_r` (ou `hand_l`) d'un seul bloc. Les doigts ne peuvent donc pas se fermer sur une crosse, et ton moteur retire déjà les pistes des doigts.
- Chez certains corps (Fouisseur), l'os `hand_r` est même placé dans les doigts, et la paume suit l'avant-bras.
- Plutôt que de refaire le squelette des mains de tous les corps, on remplace la main par un **objet rigide** (gant + revolver d'un seul morceau, sans os) quand les revolvers sont équipés. Le gant cache la jonction et marche avec toutes les armures.

## 2. Le principe en 4 phrases

1. Revolvers équipés : on **cache les triangles de la main** du corps (masque), à droite et à gauche.
2. On **accroche l'objet main+revolver** de la faction en enfant de l'os `hand_r`, avec une transformation locale déjà calculée pour chaque corps.
3. **Main gauche** = le même objet en miroir (échelle X négative), en enfant de `hand_l`.
4. Revolvers rangés : on remet la vraie main et on cache les objets. **Il n'y a pas de holster** (abandonné le 6 déc.) : hors tir, les revolvers disparaissent simplement.

## 3. Les fichiers

| Fichier | Contenu |
|---|---|
| `the-house_main-revolver.glb` | Gant **blanc** (comme les gants N1 tissu de The House) + revolver House. ~5 000 triangles, 1 matériau, aucun os. |
| `the-river_main-revolver.glb` | Gant cuir marron à manchette + revolver River. |
| `the-burned_main-revolver.glb` | Gant cuir marron à manchette + revolver Burned. |
| `masque-main_humain-homme.json`, `masque-main_ramure-homme.json`, `masque-main_fouisseur-homme.json` | Indices des sommets de la main à cacher (`main_r`, `main_l`). |
| `reglages_main-revolver.json` | Échelle par corps, accroche locale (position, quaternion, échelle) sur `hand_r` et `hand_l`, règle du masque. |

**Repère de chaque objet** : origine = centre du poing ; **+Z = canon vers l'avant** ; **+Y = dessus du revolver** ; la manchette est vers −Z. L'objet est livré à une taille de base. L'échelle de chaque corps est dans les réglages.

Le revolver seul (`<royaume>_revolver.glb`, déjà sur la page) reste pour l'inventaire, les icônes et le sol. **Pas pour la main.**

## 4. Intégration, pas à pas (three.js, comme ton moteur)

### 4.1 Préparer le masque de la main (une fois par corps, au chargement)

```js
// sm = le SkinnedMesh du corps (après SkeletonUtils.clone), masque = JSON chargé
function preparerMasqueMain(sm, masque) {
  const idx = sm.geometry.index.array;
  const cacher = new Set([...masque.main_r, ...masque.main_l]);
  const garde = [];
  for (let t = 0; t < idx.length; t += 3) {
    if (!(cacher.has(idx[t]) || cacher.has(idx[t+1]) || cacher.has(idx[t+2])))
      garde.push(idx[t], idx[t+1], idx[t+2]);
  }
  sm.userData.indexComplet = sm.geometry.index;
  sm.userData.indexSansMains = new THREE.BufferAttribute(new Uint32Array(garde), 1);
}
// Revolvers en main :  sm.geometry.setIndex(sm.userData.indexSansMains)
// Sinon             :  sm.geometry.setIndex(sm.userData.indexComplet)
```

- Le clone partage la géométrie : si plusieurs personnages utilisent le même corps, **clone la géométrie** (`sm.geometry = sm.geometry.clone()`) avant de changer l'index, sinon tous perdent leurs mains en même temps.
- **Ne mets PAS l'os `hand_r` à l'échelle 0** pour cacher la main. Sur le Fouisseur, la paume resterait visible, et l'objet accroché à `hand_r` disparaîtrait aussi.
- Les indices valent pour les corps niveau 0 de la page. Si ton fichier de corps est différent (autre version, autre ordre de sommets), recalcule le masque avec la règle du champ `masque` de `reglages_main-revolver.json`.

### 4.2 Accrocher la main-revolver

```js
// reglage = reglages.accroche_locale["humain-homme"]   (ou "ramure-homme", "fouisseur-homme")
function accrocherMainRevolver(corps, objetGlb, reglage, cote /* 'r' ou 'l' */) {
  const os = corps.getObjectByName('hand_' + cote);
  const a = reglage['hand_' + cote];
  const obj = objetGlb.scene.clone(true);
  obj.position.fromArray(a.position_m);
  obj.quaternion.fromArray(a.quaternion_xyzw);
  obj.scale.fromArray(a.echelle_xyz);          // main gauche : X négatif = miroir
  if (cote === 'l') obj.traverse(m => { if (m.isMesh) { m.material = m.material.clone(); m.material.side = THREE.DoubleSide; } });
  obj.traverse(m => { if (m.isMesh) m.frustumCulled = false; });
  os.add(obj);
  return obj;
}
```

- L'objet est **enfant direct de l'os de la main** : il suit tous les mouvements du poignet et du bras, dans tous les clips, sans rien recalculer.
- Si ton moteur remplace les matériaux par du `MeshLambertMaterial` avec notre texture, fais pareil ici : 1 matériau, 1 texture par objet.
- La main gauche porte **le même glb que la droite** (même faction), en miroir.

### 4.3 États du personnage

| État | Vraie main | Main-revolver |
|---|---|---|
| Pas de revolvers équipés | visible | absente |
| Revolvers équipés, en tir (clips `Shoot_Pistols_*`) | **cachée** (masque) | **visible** à droite et à gauche |
| Revolvers équipés, hors tir (marche, attente…) | visible | **cachée** (les revolvers disparaissent) |

Le basculement se fait **au début du clip `Shoot_Pistols_Start`** (main-revolver visible, vraie main cachée) et **à la fin de `Shoot_Pistols_Release`** (retour à la vraie main). Avec ton fondu de 0,15 s, bascule au milieu du fondu : sur 2 à 3 images, personne ne voit le changement.

## 5. Animation : ce qui compte

- **Les os des doigts ne servent plus** pour le tir : la main-revolver est rigide. Rien à faire sur les doigts.
- **L'objet suit l'os `hand_x`**. Ce sont donc le bras et le poignet du clip qui visent. Contraintes pour les clips de tir (le fil des animations les applique aux `Shoot_Pistols_*`) :
  - avant-bras **dans l'axe du canon**, poignet droit (la manchette du gant est dans l'axe du canon) ;
  - bras tendus, **coudes légèrement fléchis et tournés vers l'extérieur**, jamais collés aux côtes ;
  - les deux canons visent devant le personnage.
- Si un clip lève l'avant-bras et casse le poignet, le canon pointe en l'air, ou le gant a l'air plié au poignet. **Ce n'est pas un problème de l'objet, c'est le clip.**
- Avec ton système à deux couches (haut du corps / bas du corps), les bras sont dans la couche du haut : on peut tirer en marchant.
- **L'accroche locale est calculée sur l'image 0 de `Shoot_Pistols_Loop` corrigé** (coudes dehors, bras tendus, avant-bras dans l'axe du canon : fichier d'animations v7 de l'onglet Animations) de chaque corps. Avec les anciens clips (v6), le poignet paraît plié. Si les clips de tir changent, on te renvoie un `reglages_main-revolver.json` à jour. Garde toujours celui de la même livraison que les clips.

## 6. Tailles : règle d'Emmanuel

**La main gantée a la taille de la main du corps lui-même**, pas celle d'une vraie main humaine (nos personnages ont de grosses mains de style). Échelles réglées :

| Corps | Échelle de l'objet |
|---|---|
| Humain homme (1,75 m) | 1,68 |
| Ramure homme (1,97 m avec bois) | 1,97 |
| Fouisseur homme (1,75 m) | 2,2 (main très large) |

**Autres races et femmes, pas encore réglées** : échelle ≈ 0,08 × longueur de la main du corps en cm (mesurée du poignet au bout des doigts, en pose de liaison). Ensuite, vérifie à l'œil en gros plan à côté de la vraie main, et dis-le à Emmanuel : on fera le réglage fin et le masque de ce corps.

Cette échelle **remplace** celle du `.taille.json` du revolver seul, qui ne s'applique pas ici.

## 7. Vérifications avant de dire que c'est fini

1. En tir, de profil : **aucun bout de vraie main** visible (ni doigt, ni paume, ni pouce).
2. La manchette du gant **rentre dans la manche** : pas de vide entre manche et gant, vu de dessus et de dessous.
3. Main gauche : le **pouce est du bon côté** (miroir correct) et les faces ne sont pas noires (double face).
4. Hors tir : la vraie main est revenue, aucun revolver n'est visible.
5. Plusieurs personnages avec le même corps : les mains des autres ne disparaissent pas (géométrie clonée).

## 8. À ne pas faire

- ❌ Accrocher `<royaume>_revolver.glb` seul dans la main.
- ❌ Mettre `hand_r` à l'échelle 0.
- ❌ Utiliser l'échelle « taille par race » du revolver seul pour la main-revolver.
- ❌ Ajouter un holster ou un étui de cuisse (abandonné par Emmanuel).
- ❌ Viser en tournant l'objet dans le code : corrige le clip.

## 9. Limites connues (6 déc. 2026)

- Réglé et contrôlé sur 3 corps : humain homme, Ramure homme, Fouisseur homme.
- Les valeurs d'accroche vont avec les clips `Shoot_Pistols_*` corrigés du 6 déc. (v7). Utilise les deux ensemble.
- Le bord de la manche du Fouisseur est un peu déchiqueté là où la main est coupée.

Questions : passe par Emmanuel, qui transmet au Claude du projet.
