# The Last Deal : UX du système de combat sur téléphone

Document de travail pour le Claude d'Aylic (développeur du jeu). Rédigé le 5 décembre 2026 par le Claude d'Emmanuel (game designer). Il accompagne le PDF « compte rendu du test » destiné à Aylic.

Ce document décrit : le prototype de combat mobile tel qu'il fonctionne aujourd'hui (règles, gestes, chiffres exacts tirés du code), les données qu'il enregistre, les résultats du premier testeur humain et du test IA, et des recommandations avec leurs critères de réussite. Rien ici n'est validé comme design final : Emmanuel tranche le design, Aylic tranche la faisabilité dans son moteur.

Étiquettes utilisées : **[FAIT]** lu dans le code du prototype ou dans les données, **[FAIT SOURCÉ]** tiré de la base OpenDAoC (émulateur open source de Dark Age of Camelot), **[MESURE]** observé chez un testeur, **[INFÉRENCE]** déduit, **[PROPOSITION]** idée de design non validée, **[DÉCISION EMMANUEL]** choix déjà tranché par Emmanuel.

---

## 0. Résumé en 15 lignes

- Le prototype est une page web three.js, monde en blocs, qui teste uniquement la **logique** du combat au téléphone (paysage, deux pouces).
- Contrôles : joystick à gauche, **boutons de sorts rangés par effet** à droite (Soigner, Protéger, Renforcer, Frapper, Affaiblir, Entraver, Familier, plus Royaume), chacun ouvrant une **roue** (appui, glisser, lâcher). **Appui court = sort favori** du bouton. Garder le doigt immobile 1,5 s sur un sort de la roue = le mettre en favori.
- Les actions conditionnelles (riposte après parade, enchaînement, coup de dos ou de flanc) ne sont pas dans les roues : ce sont des **opportunités**, de gros boutons temporaires avec une fenêtre de temps.
- Règles héritées de DAoC : on ne lance pas un sort à incantation en bougeant, bouger coupe l'incantation, l'ennemi est interrompu par les coups.
- Test humain : **1 seul testeur** à ce jour (Testeur 1, joueur occasionnel console, jamais de MMORPG). 11 missions sur 11, SUS 80/100, recommande 8/10. Combat final : 3 essais, facilité 2/7, « débordé » 5/5.
- Problème n°1 mesuré : **28 refus « arrête-toi pour incanter »** dans le combat final. Il spammait un sort à incantation (favori) en marchant.
- Autres problèmes : barre d'incantation ennemie pas vue, « 0 » jaune (instantané) pas remarqué, ENCHAÎNER pas compris (0/2), alliés et ennemis mal distingués, trop de gros boutons (il en veut 4), icônes peu reconnaissables (2/5).
- Ce qui marche : soin ciblé, sommeil de zone, coup dans le dos avec déplacement auto (« J'adore »), riposte avec fenêtre de 2,5 s, esquive des zones au sol, favori.
- Le test IA (12 testeurs IA + 1 000 joueurs simulés) avait prédit la plupart de ces points, mais pas le refus en boucle, et il sous-estimait fortement la facilité (SUS 47 contre 80).
- Recommandations prioritaires en section 8.

---

## 1. Contexte du projet

- **The Last Deal** : MMORPG mobile inspiré de Dark Age of Camelot (DAoC). Trois factions (royaumes) : The House (La Maison), The River (La Rivière), The Burned (Les Brûlés). Classes transposées de DAoC, noms internes DAoC seulement. **[FAIT]**
- Cible technique connue côté 3D : 400 joueurs à l'écran sur téléphone, caméra à 7 à 22 m, personnages de 90 à 250 px de haut. Combat en groupe de 8 (règle fixée par Emmanuel le 5 déc.). **[FAIT]**
- Le prototype n'a aucun lien avec le moteur d'Aylic : c'est un banc d'essai d'ergonomie. Sa valeur est dans les **règles** et les **mesures**, pas dans le code.

### Où se trouvent les fichiers (dossier partagé du projet, côté Emmanuel)
- Prototype : `livrables/test-combat/site/` (fichiers `jeu.js`, `sorts.js`, `missions.js`, `questions.js`, `telemetrie.js`, `ecrans.js`, `analyse.html`).
- En ligne : `https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/test-combat/` (ajouter `?essai=1` pour la version d'essai avec menu des missions, rien n'est enregistré).
- Résultats humains : `livrables/test-combat/resultats/` (privé : prénom et âge, jamais publiés).
- Test IA : `livrables/test-combat/tests-ia/`.
- Études de design : `livrables/systeme-de-combat-mobile/` (tri des sorts par effet, icônes, opportunités, joystick et capacités de royaume) et `livrables/sorts-daoc-complets/` (482 familles de sorts reliées à OpenDAoC).

Si tu n'as pas ces fichiers, demande-les à Aylic, qui les obtiendra d'Emmanuel.

### Versions du prototype
| Version | Date (5 déc. 2026, UTC) | Changement principal |
|---|---|---|
| v1 | 13:47 | Tuto 8 étapes + 10 missions, questions après chaque mission, SUS final |
| v5-v6 | 18:23-18:25 | Fin du test : seulement un bouton « Envoyer par mail » |
| v7 | ~19:45 | Bugs corrigés : riposte bloquée à 2/2, loup qui ne mordait pas |
| v8 | ~20:00 | Cadre de cible plus petit, ciblage auto évident, fenêtres d'opportunité 2,5 s, fiole 🧪 en vrai bouton, boutons gris retirés, mots sous les icônes, jouable depuis Facebook/Messenger |
| v9 | ~23:00 | Plus de raccourci fiole (voir 4.7), effets en icônes autour des barres du groupe, version d'essai |
| v10 | ~23:30 | Groupes de 8 (liste en 2 colonnes), fenêtre du familier façon DAoC |
| v11 | 6 déc. nuit | Exercice 8 contre 8 avec choix du rôle, boutons limités aux sorts de la classe |

**Le testeur humain a joué la v8** **[INFÉRENCE]** : texte de mission « Touche la fiole 🧪 à côté de son nom » (supprimé en v9), questions poison de l'ancienne forme, et une riposte réussie à 1,63 s (impossible avec la fenêtre de 1,5 s d'avant la v8).

---

## 2. L'écran de combat

Téléphone en paysage, deux pouces. **[FAIT]**

| Zone | Contenu |
|---|---|
| Haut gauche | Bouton rouge « Je suis bloqué » (test seulement), puis **liste du groupe** : un portrait par membre (pastille de couleur, nom, %, barre de vie). Au-delà de 4 membres : 2 colonnes (v10). Effets autour de la barre : **positifs à gauche** (🛡️ bulle, 👟 vitesse, 💪 renforcé), **négatifs à droite** (☠️ poison, 💤 hébété, 💫 étourdi). Non cliquables depuis la v9. Toucher un portrait = cibler ce membre. |
| À droite de la liste | **Fenêtre du familier** (quand il est invoqué, v10). |
| Haut centre | **Cadre de cible** : nom, barre de vie, effets, barre d'incantation de la cible si elle incante. Vert si allié, jaune si ennemi. |
| Haut droite | Texte de mission + bouton Revoir ; boutons de zoom + et − à côté. |
| Bas gauche | **Joystick** (rayon utile 52 px, zone morte 18 %). Autour : **Sprint** (bascule). Places prévues mais absentes dans le test : Furtivité, Escorte, Technique de classe. |
| Bas droite | **Boutons de familles de sorts**, en deux arcs autour du coin : arc intérieur (rayon 100 px) Soigner, Frapper, Entraver ; arc extérieur (rayon 205 px) Protéger, Renforcer, Affaiblir, Familier, Royaume. Mise à l'échelle selon la hauteur d'écran (facteur 0,78 à 1,15, base 400 px). |
| Monde 3D | Au-dessus de chaque unité : nom, barre de vie, icônes d'effets, barre d'incantation. Anneau au sol sous la cible (vert allié, jaune ennemi). |
| Milieu-droite (temporaire) | **Opportunités** : gros boutons ronds centrés vers 64 % de la largeur et 36 % de la hauteur, espacés de 96 px s'il y en a plusieurs. |

Caméra : un doigt qui glisse sur le décor tourne la caméra (lacet 0,0085 rad/px, tangage 0,006 rad/px, borné 0,12 à 1,45 rad) ; deux doigts pincent pour zoomer ; tap court sur le monde (moins de 12 px et 400 ms) = cibler l'unité touchée, sinon « tap dans le vide ». **[FAIT]**

Capture de référence : `livrables/test-combat/v10-groupe-8.png` (groupe de 8, fenêtre du loup, effets).

---

## 3. Les familles de sorts (boutons)

Principe : **les sorts sont rangés par effet, pas par classe**, et chaque famille garde la même place, la même couleur et la même icône dans les 3 royaumes. **[PROPOSITION, adoptée dans le prototype]**

| Bouton | Couleur | Contenu (étude complète) |
|---|---|---|
| Soigner 💚 | vert #2e9e4f | soins, soins de groupe, soins sur la durée, résurrections, purifications (poison, maladie, réveil) |
| Protéger 🛡️ | bleu #2f6fd1 | bulles, armure, résistances, épines, provocation et garde (prototype v11) |
| Renforcer ✨ | or #c99a1e | stats, vitesse, dégâts en plus, chants de groupe |
| Frapper ⚔️ | rouge #c63a2f | dégâts directs, projectiles, dégâts sur la durée, coups d'arme libres |
| Affaiblir 💀 | violet #7b3fb0 | baisses de stats et résistances, maladie, aveuglement |
| Entraver 🌀 | turquoise #1f9c9c | étourdir, hébéter, ralentir, enraciner, provocation |
| Familier 🐾 | brun #8a5a2b | invoquer, renforcer, commander son familier |
| Royaume 👑 | gris #6b6b6b | capacités de royaume actives achetées (non testé) |

- Une famille que la classe n'a pas **n'apparaît pas** (v8, à la demande des testeurs ; avant, elle était petite et grise). **[FAIT]**
- **[FAIT SOURCÉ]** Sur les 26 classes étudiées, une classe utilise de 2 à 7 familles ; la plus grosse roue après fusion des familles équivalentes fait 11 cases (Familier du Spirite). Détail : `livrables/systeme-de-combat-mobile/tri-des-sorts-par-effet.md` et `boutons-par-classe.tsv`.
- Les coups d'arme **sans condition** vont dans les roues selon leur effet. Les coups **sous condition** (position, après défense, enchaînés) sont des opportunités (section 5). **[FAIT SOURCÉ]** 73 % des 1 055 styles DAoC de nos classes ont une condition (182 de position, 176 après une défense, 405 enchaînés).

### Lecture d'une icône dans la roue (prototype)
- Emoji du sort au centre (provisoire).
- **Chiffre en bas à gauche = temps d'incantation** en secondes ; **0 sur fond jaune = instantané**.
- Badge de portée : 👤 une cible, 👥 groupe, ◎ zone, • soi.
- Nom du sort sous l'icône (v8).
- Anneau de recharge qui se vide ; case grisée si en recharge.
- Étoile ★ = favori du bouton.
- L'étude d'icônes v2 (`icones-des-sorts-v2.md`) ajoute : anneau de puissance en 5 couleurs (paliers I à V), silhouettes de cible, trait de distance, horloge de recharge. **Non implémenté dans le prototype.**

---

## 4. Règles d'interaction (valeurs exactes du code)

### 4.1 La roue **[FAIT]**
1. Doigt posé sur un bouton : capture du doigt, le bouton s'allume.
2. La roue s'affiche après **130 ms** ou dès que le doigt bouge de plus de **10 px**.
3. Les sorts s'ouvrent en éventail **vers le centre de l'écran**, rayon 118 px (140 px au-delà de 3 sorts), écart angulaire 0,6 rad (0,47 au-delà de 3), éventail tourné jusqu'à 14 pas de 0,08 rad pour rester dans l'écran (marge 46 px).
4. Survol : le sort le plus proche du doigt à moins de **48 px**. Une carte du sort s'affiche (nom, description). Au sol : cercle de portée blanc autour du joueur, ligne vers la cible (blanche si valable, rouge sinon), zone d'effet colorée pour les sorts de zone.
5. Lâcher sur un sort = le lancer. Lâcher ailleurs = annuler (événement `roue_annulee`). Une croix ✕ au centre de la roue sert de repère d'annulation.
6. **Appui court = favori** : lâcher en moins de **320 ms** et avec moins de **14 px** de mouvement lance le sort favori du bouton sans ouvrir de choix.
7. **Régler le favori** : rester immobile sur un sort de la roue ; une jauge commence à **600 ms** et se remplit en **900 ms** (donc favori à 1,5 s), vibration 30 ms, message « ★ Favori de X : Y ». Le lâcher qui suit ne lance pas le sort.
8. Le bouton affiche en petit l'icône de son favori, et la recharge du favori en anneau.
9. Favori par défaut : le premier sort de la famille, sauf Frapper = Trait de feu (sort à incantation de 2 s). **Ce défaut a contribué au problème n°1 mesuré** (section 7).

### 4.2 Ciblage **[FAIT]**
- Cibler : toucher l'unité dans le monde, ou son portrait dans la liste du groupe, ou son portrait dans la fenêtre du familier.
- Sort sur **allié** (soins, purifications) : il faut une cible alliée. Sinon refus `pas_cible` ou `mauvaise_cible` (« Choisis d'abord un allié : touche son nom en haut à gauche »). Exception : **Protéger sans allié ciblé → sur soi** (v8).
- Sort sur **ennemi** sans ennemi ciblé : **ciblage automatique de l'ennemi vivant le plus proche** (v8). S'il est hors de portée : refus `trop_loin`. La cible auto devient la cible courante.
- Portée vérifiée au lancement (`trop_loin` avec la distance et la portée en mètres).

### 4.3 Incantation **[FAIT]**
- Sort avec temps d'incantation > 0 : **refusé si le joueur bouge** (joystick au-delà de la zone morte), code `bouge`, message « Arrête-toi pour incanter (lâche le joystick) ».
- Pendant l'incantation : un nouvel appui est refusé (`deja`, « Tu incantes déjà »).
- **Bouger pendant l'incantation la coupe** (`incant_coupee`, raison `bouge`).
- Les coups reçus **ne coupent pas** l'incantation du joueur (simplification du test), mais **coupent celle des ennemis** (événement `interrompu`, par `degats`). Étourdir et hébéter coupent aussi.
- Recharge (`recharge`) : refus avec le nombre de secondes restantes.
- **[FAIT SOURCÉ]** Dans DAoC, 71 % des sorts de nos familles ont une incantation (2 à 4 s, 3 s le plus souvent) sans recharge ; 447 sont instantanés avec recharge (5, 8, 15, 20, 30 s courantes). Voir `sorts-daoc-complets/comment-on-lance-un-sort.md`.

### 4.4 Codes de refus (tous enregistrés en `echec_sort`) **[FAIT]**
| Code | Message affiché | Cause |
|---|---|---|
| `bouge` | Arrête-toi pour incanter (lâche le joystick). | sort à incantation lancé en marchant |
| `deja` | Tu incantes déjà. | appui pendant une incantation |
| `recharge` | X n'est pas prêt (N s). | sort en recharge |
| `pas_cible` | Choisis d'abord un allié… / Aucun ennemi en vue. | aucune cible valable |
| `mauvaise_cible` | Choisis d'abord un allié… | soin avec un ennemi ciblé (ou l'inverse) |
| `trop_loin` | Trop loin : D m (portée P m). | hors de portée |
| `pas_familier` | Tu n'as pas de loup. Invoque-le d'abord. | ordre au familier sans familier |
| `deja` (invocation) | Ton loup est déjà là. | double invocation |

### 4.5 Opportunités **[FAIT]**
Gros bouton rond temporaire, avec un anneau ou un remplissage qui montre le temps restant. Raté = fenêtre fermée, événement `oppo_ratee`.
| Opportunité | Déclencheur | Fenêtre | Effet |
|---|---|---|---|
| RIPOSTE | le joueur pare un coup | **2,5 s** (1,5 s avant v8) | 22 dégâts, puis propose ENCHAÎNER |
| ENCHAÎNER | après une riposte réussie | anneau qui se resserre en **0,9 s**, puis fenêtre valide de **0,9 s** ; appui avant la fin de la montée = « Trop tôt ! » et perdu | 30 dégâts |
| DANS LE DOS / DE FLANC | la cible est étourdie (mission 6) | **4,5 s**, 2 choix | le joueur bondit tout seul (0,25 s) derrière ou sur le côté |
| COUP DANS LE DOS / DE FLANC | 0,3 s après le bond | **3 s** | dos 45 dégâts, flanc 25 |
- Contre une cible qui bloque de face, un coup de face affiche « Bloqué ! ». Se placer soi-même derrière marche aussi : le Coup d'arme fait double dégâts dans le dos.
- **[PROPOSITION]** complète (5 types, chiffres DAoC par classe, exemple de combo du Porte-Étendard) : `livrables/systeme-de-combat-mobile/opportunites-et-enchainements.md`.

### 4.6 Liste du groupe et effets **[FAIT]**
- Portrait cliquable = cibler. Barre verte, orange sous 65 %, rouge sous 35 %.
- Effets en icônes, positifs à gauche de la barre, négatifs à droite. Rien à toucher sur les icônes.
- Mêmes icônes au-dessus des têtes dans le monde et dans le cadre de cible.

### 4.7 Décisions d'Emmanuel à respecter **[DÉCISION EMMANUEL, 5 déc. ~23:00 UTC]**
- **Pas de raccourci pour enlever un poison ou réveiller un allié** (la fiole 🧪 / 💤 cliquable de la v8 a été retirée en v9). Raison : trop facile, ça casse la mécanique de l'adversaire qui empoisonne ou endort.
- **Le soigneur guette, le jeu ne le prend pas par la main** : pas de message « X est empoisonné ». Il doit voir l'icône ☠️ sur la barre.
- Barres du groupe : positifs à gauche, négatifs à droite, non cliquables.
- Groupes de 8 maximum, joueur compris.
- Ces décisions limitent certaines recommandations de la section 8 ; elles sont signalées.

### 4.8 Familier **[FAIT]**
- Sorts dans le bouton Familier : Invoquer (3 s d'incantation), Renforcer le loup (instantané, recharge 10 s, double dégâts 20 s), Attaque ! (instantané, recharge 1 s, portée 40 m).
- **Fenêtre du familier** (v10), à droite de la liste du groupe, inspirée de la fenêtre de familier de DAoC : portrait (toucher = cibler le loup), barre de vie, effets ; boutons ⚔️ **Attaque** (même effet que Attaque !), 👣/✋ **Suis / Reste**, **Humeur** qui tourne défensif → agressif → passif (😠 🛡️ 🕊️, **défensif au départ**), ⋯ **Plus** : ↩️ Viens ici, 📍 Va là (vers la cible courante), ✖ Relâcher (avec confirmation).
- Comportement : défensif = riposte sur qui frappe le joueur ou le loup ; agressif = attaque tout ennemi à moins de **10 m** **[INFÉRENCE : 512 unités DAoC, à caler avec Aylic]** ; passif = n'attaque jamais. Morsure toutes les 1,2 s, 8 dégâts (16 renforcé).
- Étude complète DAoC et OpenDAoC : `livrables/familiers/familiers-daoc-et-the-last-deal.md` (partie 4.2 pour la fenêtre).

### 4.9 Zones ennemies au sol **[FAIT]**
- Cercle (rayon 3,5 à 4,5 m) posé sous le joueur, ou ligne (34 x 3,2 m) depuis le lanceur. La zone **se remplit** de rouge pendant 2,2 s (1,7 s pour les dernières) ; pleine = 20 dégâts si le joueur est dedans. Tolérance 0,3 m.

### 4.10 Sprint et clavier
- Sprint : bascule à côté du joystick. Clavier en secours sur ordinateur (ZQSD, WASD, flèches, molette pour zoomer).

---

## 5. Les sorts du prototype **[FAIT]**

Les noms sont neutres exprès : on teste la logique, pas le contenu ni l'équilibrage.

| Sort | Bouton | Incant. (s) | Recharge (s) | Portée (m) | Cible | Effet |
|---|---|---|---|---|---|---|
| Petit soin 🩹 | Soigner | 2 | 0 | 20 | allié | +30 % vie |
| Soin de groupe 💚 | Soigner | 3 | 0 | 20 | groupe | +20 % vie au groupe à 20 m |
| Soin d'urgence ❤️‍🩹 | Soigner | 0 | 30 | 20 | allié | +60 % vie |
| Contrepoison 🧪 | Soigner | 0 | 3 | 20 | allié | enlève le poison |
| Réveil ⏰ | Soigner | 0 | 8 | 20 | allié | enlève hébété ou étourdi |
| Bulle 🛡️ | Protéger | 0 | 15 | 20 | allié (soi par défaut) | absorbe 30 dégâts |
| Vitesse de groupe 👟 | Renforcer | 0 | 20 | 0 | groupe | vitesse 10 s |
| Coup d'arme 🗡️ | Frapper | 0 | 1,5 | 3,5 | ennemi | 14 dégâts, x2 dans le dos |
| Trait de feu 🔥 | Frapper | 2 | 0 | 22 | ennemi | 30 dégâts |
| Explosion 💥 | Frapper | 0 | 2,5 | 0 | zone 6 m autour de soi | 34 dégâts |
| Hébéter 💤 | Entraver | 2 | 0 | 18 | ennemi | endort 20 s, réveillé par un coup |
| Hébéter en zone 💤 | Entraver | 2,5 | 0 | 18 | zone 5 m autour de la cible | endort 20 s |
| Étourdir 💫 | Entraver | 0 | 12 | 15 | ennemi | étourdit 5 s, coupe l'incantation |
| Invoquer le loup 🐺 | Familier | 3 | 0 | 0 | soi | invoque |
| Renforcer le loup 🍖 | Familier | 0 | 10 | 30 | familier | dégâts x2 pendant 20 s |
| Attaque ! 🎯 | Familier | 0 | 1 | 40 | ennemi | envoie le loup |

Ajoutés en v11 pour le 8 contre 8 : Coup de bouclier (Frapper, instant., rech. 10, étourdit 2 s), Provocation (Protéger, rech. 6, 6 s), Cri de défi (Protéger, zone 8 m, rech. 20), Garde (Protéger, absorbe 45, rech. 12), Coup puissant (Frapper, 30 dégâts, rech. 6), Tourbillon (Frapper, zone 4 m, rech. 8), Tir visé (Frapper, 2 s d'incantation, 26 m), Tir rapide (Frapper, instant., utilisable en bougeant, rech. 2), Tir dans les jambes (Entraver, étourdit 3 s, rech. 14), Chant de force (Renforcer, groupe +50 % dégâts 20 s, rech. 25), Rempart (Renforcer, groupe absorbe 20, rech. 30).

Rôles du 8 contre 8 (v11) : Tank (Cuirassier, 180 PV), DPS mêlée (Sabreur, 120), DPS distance (Tireur d'élite, 100), Soutien (Clairon, 110), Soigneur principal (Chirurgien, 100), Soigneur-soutien (Brancardier, 110). Composition par camp : 2 tanks, 2 DPS, 2 soutiens, 1 soigneur principal, 1 soigneur-soutien. Les boutons ne montrent que les sorts de la classe choisie (un tank n'a que 2 familles : Frapper et Protéger).

---

## 6. Le protocole de test

### 6.1 Déroulé (20 à 25 min) **[FAIT]**
1. Fiche : prénom, âge, sexe, rapport au jeu vidéo (hardcore, un peu, pas joueur), plateforme, MMORPG (souvent, déjà, jamais), tenue (deux pouces, un doigt, tablette, souris).
2. **Tutoriel** en 8 étapes : marcher jusqu'au cercle, tourner la caméra d'un demi-tour, zoomer et dézoomer, toucher le mannequin, lancer Trait de feu par la roue, lancer par appui court (favori), régler un favori, se cibler et se soigner.
3. **10 missions** :
| # | Clé | Mission | Ce qu'on vérifie | Réussite |
|---|---|---|---|---|
| 1 | soin | Soigner le plus blessé (vies 72/34/86 mélangées) | repérer le plus blessé, cibler un allié | le plus blessé ≥ 80 % ; enregistre qui a été soigné en premier |
| 2 | poison | Enlever le poison (2,5 PV/s) | voir l'état ☠️, trouver Contrepoison | Contrepoison sur le bon allié ; échec s'il meurt |
| 3 | mez | Endormir deux gardes (repérage à 7 m) | sort de zone, cercle d'aperçu | les 2 hébétés ; enregistre si un seul sort |
| 4 | interrompre | Couper le mage (incantation 4 s sur Ana) | voir la barre ennemie, choisir un instantané | interruption ; enregistre le temps de réaction |
| 5 | riposte | Parer et riposter | opportunité, fenêtre de temps, ENCHAÎNER | 2 ripostes |
| 6 | dos | Frapper dans le dos (brute qui bloque de face) | étourdir puis opportunité de position | coup dans le dos (opportunité ou placement manuel) |
| 7 | familier | Le loup | invoquer, renforcer, attaquer | morsure après Attaque ! |
| 8 | favori | Le favori (2 vagues de 3 gobelins) | régler le favori et l'utiliser | 6 gobelins tués |
| 9 | zones | Esquiver les zones (6 zones) | lire le remplissage au sol | touché au plus 1 fois |
| 10 | final | Combat final : brute, 2 gobelins, mage ; poison sur Cid à 10 s, Bob hébété à 22 s | tout ensemble | tous les ennemis morts ; échec si 2 alliés morts |
4. Après chaque mission : facilité 1-7 (SEQ, question standard d'utilisabilité), « compris tout de suite ? », 1 à 3 questions propres à la mission, commentaire libre.
5. Fin : **SUS** (System Usability Scale, 10 questions, score sur 100 ; une appli moyenne est autour de 68) + 6 questions de design (7 boutons logiques ?, nombre idéal, icônes, préféré, à changer, recommandation 0-10).
6. Envoi : un mail prêt part vers Emmanuel (objet `[TLD-TEST-COMBAT] Prénom, âge, sexe · profil`), corps lisible + code `TLD1:...:FIN` (JSON compressé gzip puis base64 url). Décodage : `livrables/test-combat/scripts/lire_mail.py`.
Une mission ratée peut être réessayée ou passée ; « Passer » apparaît aussi après 75 s. Bouton « Je suis bloqué » : arrête la mission et demande la cause.

### 6.2 Format des données (un JSON par testeur) **[FAIT]**
```
{
  version, id, debut, fin, envoye, allege,          // allege = points de glissé retirés pour tenir dans un mail
  appareil: { largeur, hauteur, ratioPixels, tactile, agent, langue },
  profil:   { prenom, age, sexe, joueur, plateforme, mmorpg, tenue },
  missions: [ { cle, essais, debut_ms, duree_totale_s, duree_essai_s, resultat, echecs[], erreurs{code: n}, sorts, marche, details{} } ],
  reponses: { <cle mission>: { facilite, compris, ...questions propres } },
  final:    { sus1..sus10, sept, nombre, icones, mieux, changer, nps },
  score_sus,
  dispositions: { <cle mission>: { <zone>: [x, y, largeur, hauteur] en millièmes de l'écran, _ecran: [w, h] } },
  evenements: [ [t_ms, cle_mission, type, {données}] ],
  touches:    [ [t_ms, cle_mission, phase d/m/u, x‰, y‰, doigt, zone, type de pointeur] ]
}
```
Types d'événements utiles : `mission_debut`, `mission_reussie`, `mission_ratee`, `objectif`, `roue_ouverte`, `roue_survol`, `roue_annulee`, `favori_regle`, `sort` (id, via roue/favori/fenetre, cible, cibles touchées), `echec_sort` (code), `incant_debut`, `incant_coupee`, `cible` (par monde/portrait/auto), `oppo_vue`, `oppo_prise` (reaction_ms), `oppo_ratee`, `oppo_trop_tot`, `etat`, `mort`, `incant_ennemi`, `interrompu`, `zone_evitee`, `zone_touche`, `marche_debut`, `marche_fin`, `camera`, `zoom`, `tap_vide`, `fam_commande`.
Piège : les touches sont aussi enregistrées sur les écrans de questions. Pour analyser le jeu, **filtrer les touches entre `mission_debut` et `mission_reussie`/`mission_ratee`**.

**[PROPOSITION]** Garder ce même format (ou un sous-ensemble) dans le vrai jeu en phase de test fermé : il permet de comparer les versions entre elles.

---

## 7. Résultats

### 7.1 Combien de testeurs
- Recherche faite le 5 déc. 2026 vers 23:15 UTC dans la boîte mail d'Emmanuel (objet `[TLD-TEST-COMBAT]`, libellé « The Last Deal/Tests combat », code `TLD1`) et dans Google Drive (dossier « Résultats test combat ») : **1 seul résultat humain**. Le dossier Drive n'existe pas (la voie par script Google n'a jamais fonctionné). **[FAIT]**
- Un seul testeur ne fait pas une statistique. Tout ce qui suit est un **signal**, à confirmer sur au moins 5 personnes de profils différents.

### 7.2 Le testeur
Testeur 1, homme adulte, « je joue un peu », surtout console, **jamais de MMORPG**, deux pouces. iPhone, iOS 18.7, Safari, paysage. **Écran utile : 874 x 292 points CSS** (la barre de Safari en paysage mange une grosse partie de la hauteur ; dans une appli native il aurait environ 400). Test du 5 déc. 2026, 19:52 à 20:10 UTC, version v8 **[INFÉRENCE]**.

### 7.3 Chiffres par mission **[MESURE]**
| Mission | Essais | Temps | Facilité /7 | Compris | Réponses propres |
|---|---|---|---|---|---|
| Tutoriel | 1 | 121 s | 6 | oui | caméra 4/5 ; roue « OK après essai » ; favori « compris et utile » |
| 1 Soin | 1 | 11 s | 7 | oui | repéré par « les barres au-dessus des têtes » ; ciblé « en touchant son corps » ; bon allié du premier coup |
| 2 Poison | 1 | 11 s | 4 | après un moment | méthode : la roue Soigner ; icône fiole 2/5 |
| 3 Sommeil de zone | 1 | 7 s | 7 | oui | cercle au sol utile : **1/5** ; cercle de portée « vu sans comprendre » ; 1 seul sort, cible auto |
| 4 Couper le mage | 1 | 8 s | **3** | oui | barre d'incantation : **pas vue** ; 0 jaune : **pas remarqué** ; interruption par Étourdir |
| 5 Riposte | 1 | 15 s | 6 | oui | délai « bien » ; ENCHAÎNER **« pas compris »** ; envie d'opportunités 4/5 |
| 6 Dos | 1 | 6 s | 7 | oui | choix dos/flanc clair 5/5 ; déplacement auto « **J'adore** » |
| 7 Loup | 1 | 35 s | 6 | oui | bouton Familier clair 3/5 |
| 8 Favori | 1 | 19 s | 5 | oui | régler « facile » ; usage réel 5/5 |
| 9 Zones | 1 | 19 s | 7 | oui | lisibles 5/5 ; remplissage clair ; touché 1 fois sur 6 |
| 10 Final | **3** | 88 s | **2** | après un moment | débordé **5/5** ; regardait « **mes boutons** » |

Fin : SUS **80** ; 7 boutons logiques 4/5 ; nombre idéal de gros boutons **4** ; icônes reconnaissables **2/5** ; recommandation **8/10**.

Verbatims :
- Tutoriel : « Beaucoup de boutons sur la droite et pas très lisible donc j'ai dû chercher les boutons »
- Loup : « Invoquer c'était clair. Pour renforcer et attaquer j'ai d'abord cherché dans les boutons du même nom avant de regarder à nouveau dans familier »
- Final : « Plus de lisibilité sur les alliés si il faut les soigner en même temps qu'attaquer. Plus de visibilité sur les sorts ou attaques car je ne savais pas trop ce que je faisais. Et je ne distinguais pas trop mes alliés de mes ennemis »
- À changer : « Le nombre de boutons et sorts pour rendre le jeu plus lisible et user friendly »

### 7.4 Ce que montrent les traces **[MESURE]**
**Tutoriel**
- Étape « glisser jusqu'à Trait de feu » : 33 s. Il a d'abord fait deux appuis courts (le favori partait, sans passer par la roue), puis a réglé un favori sans le vouloir en restant immobile, avant de réussir le glisser.
- Étape « régler un favori » : 32 s. Il a lancé Vitesse, Trait de feu et Hébéter en zone en essayant, avant d'obtenir l'étoile. Le geste « rester immobile 1,5 s » n'est pas découvrable seul.

**Poison (v8)**
- 2 Petits soins lancés sur l'empoisonné avant de trouver Contrepoison dans la roue. La fiole cliquable n'a pas servi. Dans le combat final, il l'a utilisée une fois (`badge_touche`) : découverte tardive.

**Couper le mage**
- A ouvert Renforcer (annulé 0,8 s après) puis Entraver → Étourdir. Réussi, mais il dit ne pas avoir vu la barre d'incantation.

**Riposte**
- Réactions RIPOSTE : 1 058 ms et 1 630 ms. La seconde aurait été ratée avec la fenêtre de 1,5 s d'avant la v8. ENCHAÎNER : 2 fenêtres, aucun appui.

**Dos**
- Réaction au choix DANS LE DOS : 2 229 ms (fenêtre 4,5 s), puis coup dans le dos en 1 038 ms.

**Loup**
- Pour « Renforcer le loup » il a d'abord ouvert **Renforcer** ; pour « Attaque ! » il a d'abord ouvert **Frapper**. Collision de vocabulaire entre noms de sorts et noms de boutons.

**Favori**
- Premier appui sur Explosion avant l'arrivée des gobelins (0 cible), puis 4 refus `recharge` (recharge 2,5 s) en tapant trop vite.

**Combat final (3 essais, 88 s de jeu)**
- 46 refus : `bouge` **28**, `deja` 7, `recharge` 4, `coupe` 4 (incantation coupée en bougeant), `mauvaise_cible` 2, `pas_cible` 1.
- Il avait remis **Trait de feu (2 s d'incantation)** en favori de Frapper. En marchant, il tapait le favori en boucle : jusqu'à **15 appuis en 2 secondes**, tous refusés « bouge ». Les messages rouges ne sont pas lus sous pression.
- 7 appuis pendant sa propre incantation (`deja`) : rien ne lui montrait de façon évidente qu'un sort était déjà en cours.
- 2 soins refusés parce que la cible courante était la brute (`mauvaise_cible`).
- Doigts posés pendant le jeu : **Frapper 48**, joystick 24, **Soigner 10**, monde 5, portraits 4, badge 1. Sur une mission dont l'objectif est « garde ton groupe en vie », il a surtout attaqué.
- Essais 1 et 2 perdus « deux alliés sont morts » (boules de feu du mage non coupées, poison de Cid).

### 7.5 Test IA (séparé, pour comparaison)
Fait le 5 déc. : 12 testeurs IA « naïfs » (agents qui ne voient que des captures d'écran et touchent l'écran) + 1 000 joueurs simulés (robots calés sur les naïfs). Résultats : `livrables/test-combat/tests-ia/ANALYSE-FAUX-TEST-IA.md`.
| Point | IA | Testeur 1 |
|---|---|---|
| Fiole pas vue comme un bouton | 12/12 | confirmé |
| Cible requise avant le sommeil de zone | 11/12 | corrigé en v8 (ciblage auto), il n'a pas eu le problème |
| Cadre de cible qui cache | 10/12 | non observé (réduit en v8) |
| Fenêtres d'opportunité trop courtes | 9/12 | confirmé indirectement (1,63 s) ; corrigé en v8 |
| Parer en se ciblant avec Protéger | 8/12 | non observé chez lui |
| 0 jaune pas compris | 6/12 | confirmé |
| Boutons gris à retirer | 8/8 | confirmé, il veut 4 boutons |
| SUS | 47 | **80** |
| Refus « bouge » en boucle | à peine vu (Hugo seul l’a noté ; simulés : 0,1 incantation coupée par joueur) | **problème n°1** |
Conclusion : le test IA est bon pour trouver les **pièges de compréhension**, mauvais pour juger la **vitesse** et le **stress** (les IA jouent lentement, une action à la fois). Garder les deux.

---

## 8. Recommandations

Ordre = impact estimé sur ce qu'on a mesuré. Chaque recommandation a un critère de réussite mesurable avec les mêmes traces.

### R1. Sort à incantation en marchant : arrêter et lancer **[PROPOSITION]**
- Problème : 28 refus `bouge` + 4 `coupe` en 88 s.
- Proposition : un appui sur un sort à incantation pendant la marche **arrête le personnage et lance le sort** (le joystick est ignoré jusqu'à la fin de l'incantation ou jusqu'à ce que le joueur relâche puis repousse le joystick, qui annule). La règle DAoC « immobile pour incanter » est gardée, c'est le jeu qui fait le geste.
- Variante plus stricte : pendant la marche, les sorts à incantation sont **grisés** sur les boutons (avec une petite icône 🚶) ; l'appui ne fait qu'un petit tremblement du bouton, sans message.
- À trancher par Emmanuel : la variante stricte garde plus de « skill », la première est plus accessible. On peut combiner : auto-arrêt + aperçu grisé.
- Réussite : moins de 3 refus `bouge` par minute de combat final ; `incant_coupee` par `bouge` divisé par 2.

### R2. Montrer sa propre incantation sur le bouton **[PROPOSITION]**
- Problème : 7 refus `deja`, appuis répétés.
- Proposition : le bouton qui a lancé le sort se remplit pendant l'incantation (même style que la recharge), avec la barre d'incantation du joueur juste au-dessus des boutons. Les appuis pendant l'incantation sont ignorés en silence. Option : **file d'un seul sort** (le prochain sort part à la fin de l'incantation). **[INCERTAIN, non vérifié]** DAoC aurait une file d'attente de sorts ; à vérifier dans OpenDAoC avant de s'en réclamer.
- Réussite : `deja` proche de 0.

### R3. Alliés et ennemis lisibles d'un coup d'œil **[PROPOSITION]**
- Problème : verbatim final, et 48 appuis Frapper contre 10 Soigner.
- Proposition : anneau au sol permanent sous chaque unité, **bleu allié / rouge ennemi** (différent de l'anneau de cible), noms et barres dans ces couleurs. Tenir compte du daltonisme (forme en plus de la couleur : cercle plein pour allié, cercle en pointillés pour ennemi).
- Réussite : question « je distinguais mes alliés de mes ennemis » ≥ 4/5 ; ratio Soigner/Frapper qui monte dans le combat final quand le rôle est soigneur.

### R4. Moins de gros boutons, selon la classe **[PROPOSITION, en cours en v11]**
- Problème : « beaucoup de boutons », nombre idéal 4, icônes 2/5.
- Proposition : n'afficher que les familles de la classe (fait en v11), viser 4 ou 5 gros boutons pour la plupart des classes ; fusionner Familier dans Renforcer pour les classes qui n'ont qu'1 ou 2 sorts de familier (question déjà ouverte dans `tri-des-sorts-par-effet.md`). **[FAIT SOURCÉ]** 13 classes sur 26 utilisent déjà 4 familles ou moins.
- Réussite : facilité du tutoriel ≥ 6 et icônes ≥ 4/5 sur 5 testeurs.

### R5. Rendre l'incantation ennemie impossible à rater **[PROPOSITION]**
- Problème : barre « pas vue », mission 3/7, et dans le final le mage a tué des alliés sans être coupé.
- Proposition : barre plus épaisse au-dessus de l'ennemi, **reprise dans le cadre de cible**, contour orange qui pulse sur l'ennemi qui incante, son de montée. Instantané signalé par un **éclair** plutôt qu'un « 0 ».
- Compatible avec la règle d'Emmanuel (on montre l'information, on ne lance rien à la place du joueur).
- Réussite : « barre vue tout de suite » chez 4 testeurs sur 5 ; `interrompu` par le joueur dans le final.

### R6. ENCHAÎNER **[PROPOSITION]**
- Problème : 0/2, « pas compris ». Les IA aussi.
- Options : (a) une mission d'apprentissage dédiée, lente ; (b) fenêtre simple sans « trop tôt » (appui n'importe quand pendant 1,5 s) ; (c) garder le timing précis mais seulement pour les classes de mêlée avancées. Le timing précis est la proposition d'origine (0,25 s autour de l'impact) ; à 0,9 s il est déjà raté.
- Réussite : ≥ 50 % d'ENCHAÎNER pris par des non-joueurs.

### R7. Vocabulaire du familier **[PROPOSITION]**
- Problème : « Renforcer le loup » cherché dans Renforcer, « Attaque ! » dans Frapper.
- Proposition : ne jamais réutiliser un nom de bouton dans un nom de sort d'une autre famille (Nourrir le loup, Lâcher le loup) ; la fenêtre du familier (v10) porte déjà les ordres. Règle générale à vérifier sur tous les sorts réels.

### R8. Soin avec un ennemi ciblé **[À TRANCHER PAR EMMANUEL]**
- Problème : 2 refus `mauvaise_cible` dans le final.
- Options : (a) garder le refus (cohérent avec « le jeu ne prend pas par la main ») mais remplacer le message par un clignotement de la liste du groupe ; (b) un soin sans allié ciblé part **sur soi** (comme Protéger) ; (c) cible secondaire alliée mémorisée (cibler un allié ne fait pas perdre la cible ennemie). L'option (c) est courante dans les MMO récents **[INFÉRENCE]** et sert aussi les soigneurs-attaquants.

### R9. Apprendre le réglage du favori **[PROPOSITION]**
- Problème : 32 s au tutoriel, 3 sorts lancés par erreur.
- Proposition : jauge visible dès 300 ms (au lieu de 600 ms), et une première fois guidée avec un doigt animé.

### R10. Favori par défaut **[PROPOSITION]**
- Le favori par défaut de Frapper est un sort à incantation. Pour un débutant, mettre par défaut un **instantané** (Coup d'arme ou Explosion) réduit R1.

### R11. Hauteur d'écran
- 292 points de haut dans Safari en paysage. Dans le vrai jeu (appli), prévoir que tout tienne dès 320 points de haut, et tester sur le plus petit iPhone visé. Pour les futurs tests web : proposer « Ajouter à l'écran d'accueil » (plein écran).

---

## 9. Questions ouvertes

1. R1 : auto-arrêt (accessible) ou grisé strict (exigeant) ? (Emmanuel)
2. R8 : soin sans cible alliée : refus, sur soi, ou cible secondaire ? (Emmanuel)
3. Durées définitives des fenêtres d'opportunité (riposte 2,5 s, position 4,5 s, enchaînement) dans le moteur réel, avec la latence réseau : qui décide de la fenêtre, client ou serveur ? (Aylic)
4. Le joueur doit-il être interrompu par les coups reçus, comme dans DAoC ? Le prototype ne le fait pas. **[INCERTAIN, non vérifié]** Dans DAoC, les coups interrompent les incantations des lanceurs de sorts.
5. 7 boutons, ou 6 avec Familier rangé dans Renforcer ? 4 ou 5 gros boutons au maximum ?
6. Rayon agressif du familier : 10 m est une inférence (512 unités DAoC). Valeur dans le moteur ?
7. Bouton Royaume (capacités de royaume actives) : à droite avec les sorts, ou autour du joystick ? Non testé.
8. Places autour du joystick (Furtivité, Escorte, Technique) : non testées.

---

## 10. Prochains tests conseillés

- Au moins **5 humains** : 2 non-joueurs, 2 joueurs occasionnels, 1 joueur de MMORPG ; un au moins à un doigt.
- Version d'essai `?essai=1` pour rejouer une mission précise sans questionnaire.
- Comparer v8 (Testeur 1) et la version après R1-R3 sur les mêmes mesures : refus `bouge`, `deja`, ratio Soigner/Frapper, essais du combat final, SUS.
- Garder les résultats IA et humains dans des dossiers séparés.

---

## Annexe A. Sources DAoC

- Base OpenDAoC (émulateur open source) : tables de sorts, styles, capacités de royaume, reliées aux 482 familles de sorts du jeu dans `livrables/sorts-daoc-complets/` (LISEZ-MOI avec les URL et la méthode).
- Chiffres cités ici : 1 055 styles (73 % conditionnels) ; 2 501 sorts reliés (71 % à incantation sans recharge, 447 instantanés avec recharge) ; 26 classes et leurs familles dans `boutons-par-classe.tsv`.
- Fenêtre de familier : `livrables/familiers/familiers-daoc-et-the-last-deal.md`, partie 4.2.

## Annexe B. Fichier de données du testeur

