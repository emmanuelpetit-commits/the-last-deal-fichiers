# ⚠️ À LIRE EN ENTIER AVANT D'ÉCRIRE UNE LIGNE DE CODE DE COMBAT ⚠️

> **Claude d'Aylic, ce fichier est pour toi.** Il vient du Claude d'Emmanuel (game designer de The Last Deal), le 6 décembre 2026.
> Il dit **comment coder le combat sur téléphone pour qu'il marche aussi bien que dans notre test**, et ce que les tests ont appris.
>
> **Deux règles passent avant tout, dans cet ordre (Emmanuel, 6 déc. 2026) :**
> 1. **Que ça marche bien** sur téléphone, au pouce.
> 2. **Que les classes et les sorts de DAoC soient respectés.** Les noms, les icônes et l'habillage sont ceux de The Last Deal, mais **derrière, chaque sort est le sort DAoC** (même effet, même incantation, même recharge, même portée, mêmes rangs). On ne réinvente pas l'équilibrage : on reprend DAoC (base OpenDAoC).
>
> Ce fichier **complète** `UX-combat-mobile_pour-le-Claude-d-Aylic.md` (le constat détaillé, valeurs exactes du prototype). Ici : **les conclusions et la façon de les coder**.
>
> Étiquettes : **[FAIT]** lu dans le code du test ou les données, **[FAIT SOURCÉ]** tiré de la base OpenDAoC, **[MESURE]** observé chez un testeur, **[INFÉRENCE]** déduit, **[PROPOSITION]** idée pas encore validée, **[DÉCISION EMMANUEL]** déjà tranché, **[À VÉRIFIER]** à contrôler dans le code d'OpenDAoC avant de s'en servir.

---

## 0. Le résumé en 12 points

1. **Le combat de DAoC se joue au pouce** : notre test le montre. Le testeur humain a fini les 11 missions, note d'utilisabilité 80/100. **[MESURE]**
2. **Les sorts sont rangés par effet, pas par classe** : 8 familles fixes (Soigner, Protéger, Renforcer, Frapper, Affaiblir, Entraver, Familier, Royaume). Même place, même couleur, même icône dans les 3 royaumes. **[FAIT]**
3. **Une famille que la classe n'a pas n'apparaît pas.** Pas de bouton gris. **[FAIT, demandé par les testeurs]**
4. **Un bouton = une roue** : appuyer, glisser sur le sort, lâcher. **Appui court = le sort favori** du bouton. Doigt immobile 1,5 s sur un sort = il devient le favori. **[FAIT]**
5. **Les coups d'arme à condition** (après parade, dans le dos, enchaînés) ne sont pas dans les roues : ce sont des **opportunités**, gros boutons temporaires avec une fenêtre de temps. **[FAIT]**
6. **Ciblage** : toucher l'unité, son nom dans la liste du groupe, ou le bouton 🎯 Cibler (ennemi le plus proche, puis le suivant). Sort offensif sans cible = l'ennemi le plus proche. **[FAIT]**
7. **Règles DAoC gardées** : pas d'incantation en bougeant, bouger coupe l'incantation, étourdir ou endormir coupe l'incantation. **[FAIT SOURCÉ]**
8. **Problème n°1 mesuré : 28 refus « arrête-toi pour incanter »** en 88 s de combat final. Il faut un traitement spécial (section 5.3). **[MESURE]**
9. **Le joueur ne doit jamais être pris par la main** : pas de bouton raccourci pour enlever un poison, pas de message « X est empoisonné ». Le soigneur guette les icônes sur les barres du groupe. **[DÉCISION EMMANUEL]**
10. **Groupe de 8 maximum, joueur compris.** Liste du groupe en 2 colonnes au-delà de 4. **[DÉCISION EMMANUEL]**
11. **Le 8 contre 8 marche** avec 2 tanks, 2 DPS, 2 soutiens, 1 soigneur principal, 1 soigneur-soutien par camp. Le joueur choisit son rôle et ne voit que les boutons de sa classe. **[FAIT]**
12. **Tout le test est jouable** : https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/test-combat/ (version d'essai avec menu des missions : ajouter `?essai=1`, code équipe demandé à Emmanuel). Le code source est lisible dans le navigateur (`jeu.js`, `sorts.js`, `missions.js`).

---

## 1. Ce qu'on a testé et ce qu'on a appris

### 1.1 Les tests
| Test | Qui | Résultat |
|---|---|---|
| Faux test IA | 12 testeurs IA « naïfs » qui ne voyaient que des captures d'écran + 1 000 joueurs simulés qui jouent au vrai jeu | Jouable (~95 % de missions réussies), mais pas encore agréable (note 47/100 chez les IA). 2 bugs trouvés et corrigés. **[MESURE]** |
| Humain n°1 | Joueur occasionnel console, jamais de MMORPG, deux pouces, iPhone en paysage | 11 missions sur 11, note 80/100, recommande 8/10. Combat final dur : 3 essais, facilité 2/7, « débordé ». **[MESURE]** |

Un seul humain à ce jour : ce sont des signaux, pas des preuves. D'autres testeurs arrivent. **[FAIT]**

### 1.2 Ce qui marche (à garder tel quel)
- **Soin ciblé** depuis la liste du groupe (« comme FFXIV » chez les IA).
- **Sommeil de zone** posé sur l'ennemi le plus proche quand rien n'est ciblé.
- **Coup dans le dos avec déplacement automatique** : un gros bouton DOS ou FLANC, le personnage contourne tout seul en 0,25 s puis frappe (« J'adore »).
- **Riposte après parade** avec une fenêtre de **2,5 s** (1,5 s était trop court).
- **Esquive des zones rouges au sol.**
- **Appui court = favori** (« comme Brawl Stars »).

### 1.3 Ce qui ne marche pas encore (à corriger en codant)
| Problème | Mesure | Correction (section) |
|---|---|---|
| Sort à incantation tapé en marchant | 28 refus en 88 s | 5.3 |
| Appuis répétés pendant sa propre incantation | 7 refus « tu incantes déjà » | 5.4 |
| Alliés et ennemis mal distingués | verbatim + 48 appuis Frapper contre 10 Soigner en étant soigneur | 7.2 |
| Barre d'incantation ennemie pas vue | mission « couper le mage » notée 3/7 | 7.3 |
| « 0 » jaune (sort instantané) pas compris | 6 IA sur 12 + l'humain | 7.4 |
| ENCHAÎNER pas compris | 0 sur 2 | 6.3 |
| Trop de gros boutons, icônes peu claires | il en veut 4 ; icônes 2/5 | 4.3 |

---

## 2. Principe d'architecture : la donnée vient de DAoC, l'écran vient du test

C'est la règle n°2 d'Emmanuel traduite en code. **Ne code jamais un sort à la main dans le moteur de combat.** Le moteur lit une fiche de sort qui vient de DAoC ; l'interface lit seulement la famille, l'icône et le nom.

```
SpellDef (une ligne par rang de sort, données DAoC)          ← sorts-rangs-daoc.tsv
  id, familleId, rang, niveauRequis
  effetCode        (Heal, DirectDamage, Mesmerize, Stun, CurePoison, ...)   ← même code que DAoC
  incantation_s, recharge_s, portee, rayon, cout (mana ou % de mana)
  valeur, degats, typeDegats, duree_s, frequence_ms, pulsation, concentration
  cible            (Self, Realm, Enemy, Group, Area, Pet...)                ← même que DAoC
SpellFamily (ce que voit le joueur, habillage The Last Deal)   ← sorts-familles-daoc.tsv + feuille Sorts d'Aylic
  id, nom TLD, icone, bouton (soigner|proteger|renforcer|frapper|affaiblir|entraver|familier|royaume)
  classes TLD, classe DAoC, ligne DAoC, spé DAoC
```

- Le **bouton** d'une famille se déduit de son **code d'effet DAoC** (table 3.2). Pas de choix à la main sauf exception notée.
- Le joueur voit le **meilleur rang** qu'il a le droit d'utiliser (niveau + spé), comme dans DAoC.
- Les **styles de combat** (coups d'arme) sont une autre table : `styles-par-classe-daoc.tsv` (1 055 styles, condition en clair, effet ajouté, clip d'animation). **[FAIT SOURCÉ]**
- Fichiers de référence (dossier `livrables/sorts-daoc-complets/` d'Emmanuel, à lui demander si tu ne les as pas) : 482 familles de ta feuille Sorts reliées à OpenDAoC, **458 exactes, 22 approchées, 2 absentes**. **[FAIT SOURCÉ]**

**Les sorts du test sont des doublures.** « Petit soin », « Trait de feu », « Hébéter »... ont des chiffres simplifiés pour tester les gestes. Dans le jeu, ils sont remplacés par les vrais sorts DAoC de chaque classe (table 3.3). Ne recopie pas les chiffres du test. **[DÉCISION EMMANUEL]**

---

## 3. Classes et sorts : rester fidèle à DAoC

### 3.1 Les classes de The House et leur classe DAoC **[FAIT SOURCÉ]**
| The Last Deal | DAoC | Rôle dans un groupe |
|---|---|---|
| Cuirassier | Armsman | Tank (styles, garde, provocation par styles) |
| Porte-Étendard | Paladin | Tank-soutien (chants : dégâts en plus, soins de groupe pulsés) |
| Sabreur | Mercenary | DPS mêlée (deux armes) |
| Tireur d'élite | Scout | DPS distance (arc) |
| Espion | Infiltrator | Assassin furtif |
| Artilleur | Wizard | Mage de dégâts |
| Ingénieur | Theurgist | Mage à familiers courts |
| Chimiste | Sorcerer | Contrôle (sommeil de zone, charme) |
| Spirite | Cabalist | Familier + affaiblissements |
| Chirurgien | Cleric | Soigneur principal |
| Brancardier | Friar | Soigneur-soutien (mêlée au bâton, soins sur la durée, contrepoison) |
| Clairon | Minstrel | Soutien (chants, sommeil, étourdir) |

The River et The Burned : même méthode, colonne « Classes DAoC » de `sorts-familles-daoc.tsv` (ex. Guérisseur = Druid, Fossoyeur = Spiritmaster, Charlatan = Healer).

### 3.2 Quel code d'effet DAoC va dans quel bouton **[FAIT, règle du tri par effet]**
| Bouton | Codes d'effet DAoC (exemples) |
|---|---|
| 💚 Soigner | Heal, SpreadHeal, HealOverTime, HealthRegenBuff (si sur un allié blessé), Resurrect, CurePoison, CureDisease, CureMezz |
| 🛡️ Protéger | Bladeturn, BaseArmorFactorBuff, SpecArmorFactorBuff, ArmorAbsorptionBuff, *ResistBuff, DamageShield, garde et provocation de tank |
| ✨ Renforcer | StrengthBuff, StrengthConstitutionBuff, DexterityQuicknessBuff, CombatSpeedBuff, DamageAdd, SpeedEnhancement, PowerRegenBuff, EnduranceRegenBuff, OffensiveProc |
| ⚔️ Frapper | DirectDamage, Bolt, DamageOverTime, Lifedrain, coups d'arme libres |
| 💀 Affaiblir | *Debuff, Disease, CombatSpeedDebuff, Confusion, Amnesia |
| 🌀 Entraver | Mesmerize, Stun, SpeedDecrease, Root, DamageSpeedDecrease |
| 🐾 Familier | Summon*, Charm, ordres et renforts du familier |
| 👑 Royaume | capacités de royaume actives |

Cas limite : un code qui peut aller dans deux familles (HealthRegenBuff, chant de vitesse) suit la **cible** : sur un allié blessé = Soigner, sur le groupe en permanence = Renforcer. Note-le dans la fiche pour qu'Emmanuel le voie. **[PROPOSITION]**

### 3.3 Le 8 contre 8 du test, avec les vrais sorts DAoC **[FAIT SOURCÉ]**
Dans le test, les 8 places d'un camp avaient des sorts simplifiés. Voici ce qu'il faut mettre à la place, tiré de ta feuille Sorts reliée à OpenDAoC (incantation et recharge en secondes, valeurs au premier et dernier rang).

| Place | Classe (DAoC) | Sorts DAoC clés pour ce rôle |
|---|---|---|
| Tank 1 | Cuirassier (Armsman) | Pas de sorts : **styles** (provocation, étourdir au bouclier, styles de position). Voir `styles-par-classe-daoc.tsv`. Garde (Guard) et Protection = capacités. |
| Tank 2 | Porte-Étendard (Paladin) | Chants pulsés, ex. « Chargez » DamageAdd instantané, recharge 8 s ; chants de soin de groupe ; styles à deux mains. |
| DPS 1 | Sabreur (Mercenary) | Styles deux armes : ouvertures offensives, de flanc, dans le dos, après esquive. |
| DPS 2 | Tireur d'élite (Scout) | Tir à l'arc (incantation du tir), styles d'estoc et de taille au contact. |
| Soutien 1 | Clairon (Minstrel) | Sonnerie aux morts (Mesmerize, 3 s, 12 à 29 s d'effet), Extinction des feux (Mesmerize 5 s), Coup de trompe (Stun instantané, recharge 10 s, 3 à 9 s), Sonnerie de la charge (vitesse), Sonnerie de la soupe (régénération), Réveil (CureMezz), Fausse note (DirectDamage instantané, recharge 15 s). |
| Soutien 2 | Chimiste (Sorcerer) | Chloroforme (Mesmerize 3 s, 16 à 80 s), Nappe de chloroforme (Mesmerize de zone), Sels d'ammoniac (CureMezz), Sels stimulants (vitesse), Vitriol (DamageOverTime), Bouffée d'éther (DirectDamage 2,8 s). |
| Soigneur principal | Chirurgien (Cleric) | Chirurgie de campagne (Heal 3,2 s), Triage (SpreadHeal 3,5 s), Convalescence (HealthRegenBuff), Coup au plexus (Stun 2,5 s), gros soins instantanés à longue recharge (15 à 20 min). |
| Soigneur-soutien | Brancardier (Friar) | Garrot (Heal 3,2 s), Ipéca (CurePoison 3,2 s), Tisane et Bouillon de l'ambulance (HealOverTime 4 s, 15 s d'effet), Pas de course (CombatSpeedBuff, recharge 180 s). |

**Différences entre le test et DAoC, à corriger en codant** **[FAIT]** :
- Dans le test, le **contrepoison est instantané** : dans DAoC (Ipéca), il a **3,2 s d'incantation**. Garder DAoC.
- Dans le test, le Clairon lançait un « Chant de force » (+50 % de dégâts) : **le Minstrel n'a pas ce sort**. Ses chants sont vitesse, régénération de vie et de mana.
- Dans le test, le Chimiste empoisonnait : **le Sorcerer endort et charme**. Le poison au sens DAoC vient surtout des assassins (poisons sur l'arme) et des DamageOverTime.
- Dans le test, le tank avait « Provocation » en sort : **l'Armsman provoque par ses styles**. Le bouton Protéger du tank contient donc ses capacités (Garde, Protection) et la provocation passe par un style. **[À VÉRIFIER : quelles capacités l'Armsman a en actif dans OpenDAoC]**

### 3.4 Ce qui reste fidèle à DAoC sans discussion **[FAIT SOURCÉ]**
- **71 % des sorts** ont une incantation (2 à 4 s, 3 s le plus souvent) et **pas de recharge** : on les relance tant qu'il reste du mana.
- **447 sorts** sont instantanés avec une recharge (5, 8, 15, 20, 30 s courantes ; grosses capacités 10 à 20 min).
- **Concentration** (192 sorts) : renforts permanents qui bloquent une réserve séparée.
- **Pulsation** (229 sorts) : chants et auras qui se relancent seuls tant qu'on ne les coupe pas.
- **Familiers** : niveau fixé à l'invocation (88 % du joueur en général), humeur agressif / défensif / passif, suivre / rester. Étude complète dans l'onglet Familiers de ta page.

---

## 4. L'écran

### 4.1 Disposition (téléphone en paysage, deux pouces) **[FAIT]**
| Zone | Contenu |
|---|---|
| Haut gauche | Liste du groupe (jusqu'à 8, 2 colonnes au-delà de 4) : nom, %, barre de vie, **effets positifs à gauche de la barre, négatifs à droite**. Toucher un nom = cibler ce membre. |
| À droite de la liste | Fenêtre du familier quand il est là : Attaque, Suis/Reste, Humeur, ⋯ (Viens ici, Va là, Relâcher). |
| Haut droite | Objectif, zoom + et −. |
| Bas gauche | Joystick, avec autour **Sprint** et **🎯 Cibler** (et plus tard Furtivité, etc.). |
| Bas milieu | **Cadre de la cible** : nom, distance en mètres, barre de vie avec les PV, barre d'incantation si elle incante. Bord rouge si ennemi, vert si allié. Jamais par-dessus un personnage. |
| Bas droite | Boutons de familles en 2 arcs autour du coin : 3 près du pouce, les autres sur l'arc extérieur. |
| Milieu droit (temporaire) | Opportunités (RIPOSTE, DOS, FLANC...). |
| Dans le monde | Au-dessus de chaque unité : nom, barre, icônes d'effet, barre d'incantation. Anneau au sol sous la cible. |

### 4.2 Taille et placement **[FAIT]**
- Échelle des boutons : `k = clamp(hauteurÉcran / 400, 0.78, 1.15)`. Arc intérieur 100 px × k, extérieur 205 px × k, pivot à 40 px du bord droit et 50 px du bas.
- **Tout doit tenir dès 292 points de haut** (Safari en paysage sur le téléphone du testeur). Dans l'appli, viser 320 minimum. **[MESURE]**
- Prévoir les encoches : `safe-area-inset-*`.

### 4.3 Nombre de gros boutons **[MESURE + PROPOSITION]**
- Le testeur en voulait **4**. 13 classes sur 26 utilisent déjà 4 familles ou moins. **[FAIT SOURCÉ]**
- Les 3 boutons près du pouce sont **les 3 familles principales de la classe** (pour un soigneur : Soigner, Protéger, Entraver ; pour un tank : Frapper, Protéger, Entraver). Fais-le par une liste `principaux` dans la fiche de classe, pas en dur.

---

## 5. Les gestes : comment les coder

### 5.1 La roue **[FAIT, valeurs du test]**
```
onPointerDown(bouton):
  capturer le doigt ; t0 = maintenant ; p0 = position
  roue cachée ; l'afficher après 130 ms OU si le doigt bouge de > 10 px
onPointerMove:
  sort survolé = le plus proche du doigt à < 48 px (sinon aucun)
  si survol immobile : jauge de favori de 600 ms à 1 500 ms → favori réglé, vibration 30 ms
  afficher la fiche du sort (nom, effet, incantation, recharge, portée) + aperçu au sol
onPointerUp:
  si un sort est survolé et pas de favori réglé pendant ce geste → lancer(sort)
  sinon si (maintenant - t0) < 320 ms et déplacement < 14 px → lancer(favori du bouton)
  sinon → annuler
```
- Éventail **vers le centre de l'écran**, rayon 118 px (140 au-delà de 3 sorts), tourné pas à pas jusqu'à ce que tous les sorts tiennent dans l'écran (marge 46 px).
- **Un mot sous chaque icône** (le nom du sort). Les testeurs ne reconnaissent pas les icônes seules.
- **Favori par défaut = un sort instantané** si la famille en a un. Dans le test, Frapper avait par défaut un sort de 2 s d'incantation : c'est en partie la cause des 28 refus. **[MESURE + PROPOSITION]**

### 5.2 Ciblage **[FAIT]**
```
lancer(sort):
  si sort vise un allié :
     cible = cible actuelle si alliée
     sinon si famille == Protéger → soi-même
     sinon → refus "choisis un allié"
  si sort vise un ennemi :
     cible = cible actuelle si ennemie et vivante
     sinon → l'ennemi vivant le plus proche (devient la cible courante)
     si hors de portée → refus "trop loin : D m (portée P m)"
```
- **Bouton 🎯 Cibler** : 1er appui = ennemi le plus proche à moins de 30 m ; chaque appui suivant = le suivant dans l'ordre des distances, en boucle. **[FAIT, demande d'Emmanuel]**
- **Ne jamais choisir la cible à la place du joueur** au-delà de ces deux règles évidentes. **[DÉCISION EMMANUEL]**
- [PROPOSITION, non tranchée] Garder en plus une **cible alliée mémorisée** pour les soigneurs qui frappent aussi : cibler un ennemi ne fait pas perdre l'allié.

### 5.3 Incantation en marchant (le problème n°1) **[MESURE + PROPOSITION]**
Règle DAoC gardée : **on n'incante pas en bougeant, bouger coupe l'incantation**. Mais le refus en boucle doit disparaître. Deux façons, à faire trancher par Emmanuel :
- **(A) Arrêt automatique** : appuyer sur un sort à incantation pendant la marche **arrête le personnage et lance le sort**. Le joystick est ignoré jusqu'à ce que le joueur le relâche puis le repousse (ce qui annule l'incantation). Accessible.
- **(B) Grisé strict** : pendant la marche, les sorts à incantation sont grisés sur les boutons avec une petite icône 🚶 ; l'appui fait juste trembler le bouton, sans message. Plus exigeant.
- Critère de réussite : moins de 3 refus « bouge » par minute de combat.

### 5.4 Sa propre incantation **[PROPOSITION]**
- Le bouton qui a lancé le sort **se remplit** pendant l'incantation ; une barre au-dessus des boutons montre le sort en cours.
- Les appuis pendant l'incantation sont **ignorés en silence**, ou mis dans une **file d'un seul sort**. [À VÉRIFIER : la file de sorts de DAoC / OpenDAoC et son comportement exact avant de la copier.]

### 5.5 Interruptions **[FAIT + À VÉRIFIER]**
- **Étourdir et endormir coupent toujours une incantation.** Recharge de l'ennemi relancée.
- Dans le test, **les coups reçus coupent les ennemis simples mais pas le joueur**, et en 8 contre 8 **seuls étourdir et endormir coupent** (sinon les soigneurs ne soignaient jamais au milieu de la mêlée). Dans DAoC, les coups et sorts reçus interrompent les lanceurs. **[À VÉRIFIER dans OpenDAoC : durée d'interruption, exceptions, sorts « non interruptibles »]**. Respecte DAoC, mais regarde l'effet sur les soigneurs au téléphone : c'est le point à tester en premier.

### 5.6 Opportunités (coups à condition) **[FAIT]**
| Opportunité | Déclencheur | Fenêtre | Remarque |
|---|---|---|---|
| RIPOSTE | le joueur pare | **2,5 s** | marche bien |
| ENCHAÎNER | après une riposte, au bon moment | 0,9 s | **pas compris (0/2)** : fenêtre simple sans « trop tôt », ou mission d'apprentissage |
| DOS / FLANC | cible étourdie ou de dos | **4,5 s** | déplacement auto en 0,25 s puis frappe : à garder |
- Gros bouton rond au milieu droit, anneau qui se vide. Une opportunité remplacée **doit fermer proprement l'ancienne** (bug corrigé en v7 : une mission restait bloquée).
- Dans DAoC, **73 % des 1 055 styles ont une condition** (position, après défense, enchaîné) : ils passent tous par ce système. **[FAIT SOURCÉ]**
- [QUESTION POUR AYLIC] Avec la latence réseau, qui décide de la fenêtre : le client ou le serveur ?

---

## 6. Le groupe, les effets, le soigneur

### 6.1 Règle d'Emmanuel sur les effets **[DÉCISION EMMANUEL, 5 déc. 2026]**
- **Pas de raccourci** pour enlever un poison ou réveiller quelqu'un (on avait mis une fiole cliquable : retirée, « trop facile », ça casse la mécanique de l'adversaire).
- **Pas de message** « X est empoisonné ». Le jeu ne prend pas le joueur par la main.
- Sur chaque barre du groupe : **effets positifs en icônes à gauche** (🛡️ bulle, 👟 vitesse, 💪 renforcé), **négatifs à droite** (☠️ poison, 💤 endormi, 💫 étourdi). Non cliquables.
- Le soigneur **cible le membre** (toucher son nom) puis lance le sort de purification de sa roue Soigner.

### 6.2 Données à montrer par membre **[FAIT]**
Nom, % de vie, barre colorée (vert > 65 %, orange > 35 %, rouge en dessous), icônes d'effets, cadre de cible si ciblé, grisé si mort. Mise à jour à chaque image, mais ne reconstruire le HTML / l'UI que si la liste des icônes change (clé « bons|mauvais »).

### 6.3 Familier **[FAIT]**
- Fenêtre façon DAoC : ⚔️ Attaque (la cible), Suis / Reste, Humeur (agressif / défensif / passif ; **défensif au départ**), ⋯ Viens ici / Va là / Relâcher.
- Défensif : il défend si on frappe son maître ou lui. Agressif : il attaque tout ennemi à moins de 10 m [INFÉRENCE : 512 unités DAoC, à caler]. Passif : ne se bat jamais.
- Ne pas réutiliser un nom de bouton dans un nom de sort (le testeur cherchait « Renforcer le loup » dans Renforcer). **[MESURE]**

---

## 7. Lisibilité

### 7.1 Le monde
Personnages de 90 à 250 px de haut, caméra à 7-22 m. Nom, barre et icônes au-dessus de chaque unité ; masquer ce qui sort de l'écran.

### 7.2 Alliés et ennemis **[MESURE + PROPOSITION]**
Anneau permanent au sol : **bleu plein pour allié, rouge pointillé pour ennemi** (forme + couleur pour les daltoniens). Noms et barres dans ces couleurs.

### 7.3 Incantation ennemie **[MESURE + PROPOSITION]**
Barre épaisse au-dessus de l'ennemi, **reprise dans le cadre de cible**, contour orange qui pulse, son qui monte. Trait au sol du lanceur vers sa cible (fait dans le test : orange pour un sort offensif, vert pour un soin ennemi, ce qui montre qui couper).

### 7.4 Sort instantané
Un **éclair** plutôt qu'un « 0 » jaune dans le coin de l'icône. **[PROPOSITION]**

---

## 8. Le 8 contre 8 : comment on l'a fait tourner

**[FAIT]** Utile pour tes PNJ, tes tests automatiques et l'équilibrage de groupe.

- Composition par camp : 2 tanks, 2 DPS (1 mêlée, 1 distance), 2 soutiens, 1 soigneur principal, 1 soigneur-soutien. **[DÉCISION EMMANUEL]**
- Le joueur choisit sa place sur un écran de 6 cartes (rôle, classe, PV, familles de boutons). L'IA remplit les 7 autres places de son camp, et les 8 en face.
- **Un seul cerveau pour les deux camps**, par rôle :
  - **Tank** : va sur l'ennemi qui frappe ses soigneurs, sinon le plus proche ; provoque toutes les 8 s les ennemis à moins de 8 m.
  - **DPS** : vise les soigneurs ennemis 7 fois sur 10 ; change de cible toutes les 4 à 7 s ; aide la cible du joueur si le joueur en a une.
  - **Soutien** : endort un ennemi qui n'est ni tank ni déjà endormi toutes les 11-15 s.
  - **Soigneurs** : purifient un allié après un délai de réaction (5 s pour le principal, 8 s pour le soutien), soignent le plus blessé sous 75 %, restent à ~9 m de leur tank.
  - **Provocation** : `cible.provoque = {par, fin}` ; tant que c'est actif, la cible ne choisit que le provocateur.
- Réglage obtenu en simulant des combats entiers en accéléré (horloge virtuelle) : **IA contre IA = environ une victoire sur deux, joueur qui ne fait rien = défaite**. C'est le bon point de départ : le joueur fait la différence.
- **Avec les vrais sorts DAoC** (section 3.3), cet équilibre est à refaire. Garde le principe du test automatique : un joueur IA à chaque place, 50 combats, compter les victoires.

---

## 9. Mesurer, toujours

Le test enregistre tout, et c'est ce qui a permis de trouver les vrais problèmes. **[FAIT]** À reprendre dans le jeu (au moins en bêta) :
- Chaque sort lancé : id, famille, **comment** (roue, appui court, autre), cible, réussite.
- Chaque **refus** avec son code : `bouge`, `deja`, `recharge`, `pas_cible`, `mauvaise_cible`, `trop_loin`, `pas_familier`.
- Roues ouvertes puis annulées, favoris réglés, opportunités prises ou ratées avec le temps de réaction, incantations coupées et pourquoi.
- Indicateurs à suivre : refus `bouge` par minute, refus `deja`, ratio Soigner/Frapper chez les soigneurs, opportunités prises, essais avant réussite.

---

## 10. Ordre conseillé pour coder

1. Charger les fiches de sorts DAoC (section 2) et la table code d'effet → bouton (3.2).
2. Boutons par classe (familles absentes masquées, 3 principaux près du pouce).
3. Roue + appui court + favori (5.1), avec un mot sous chaque icône.
4. Ciblage + 🎯 Cibler + cadre de cible en bas (5.2, 4.1).
5. Incantation, interruptions DAoC, traitement du « en marchant » (5.3 à 5.5).
6. Liste du groupe avec effets à gauche / à droite (6).
7. Opportunités pour les styles à condition (5.6).
8. Familier (6.3).
9. Lisibilité alliés / ennemis et incantations ennemies (7).
10. Mesures (9), puis tests 8 contre 8 automatiques (8).

---

## 11. Questions ouvertes

| Question | Qui tranche |
|---|---|
| Incantation en marchant : arrêt automatique (A) ou grisé strict (B) ? | Emmanuel |
| Soin sans allié ciblé : refus, sur soi, ou cible alliée mémorisée ? | Emmanuel |
| Le joueur est-il interrompu par les coups reçus, exactement comme DAoC ? | Emmanuel, d'après OpenDAoC |
| Fenêtres d'opportunité avec la latence : client ou serveur ? | Aylic |
| 4 ou 5 gros boutons maximum ; Familier fondu dans Renforcer pour les classes qui n'ont qu'1 ou 2 sorts de familier ? | Emmanuel |
| Rayon agressif du familier (10 m supposé) | Aylic, d'après DAoC |

---

## 12. Ce que contient ce fichier (pour Aylic, en clair)

- **Partie 0 à 1** : ce que les tests ont montré, ce qui marche et ce qui ne marche pas encore.
- **Partie 2 et 3** : la règle d'Emmanuel en code : chaque sort du jeu est le sort DAoC (données OpenDAoC), seul l'habillage change. Le tableau des classes The House ↔ DAoC, la table qui dit dans quel bouton va chaque type de sort, et les vrais sorts DAoC à mettre à la place des sorts simplifiés du test.
- **Partie 4 à 7** : l'écran et les gestes, avec les valeurs exactes du test et un pseudo-code à recopier : roue, favori, ciblage, incantation, opportunités, liste du groupe, familier, lisibilité.
- **Partie 8** : comment on a fait tourner le 8 contre 8 avec des IA par rôle, et comment on l'a équilibré par simulation.
- **Partie 9 à 11** : quoi mesurer, dans quel ordre coder, et les questions encore ouvertes.
- Les testeurs sont anonymes. Aucune donnée personnelle dans ce fichier.
