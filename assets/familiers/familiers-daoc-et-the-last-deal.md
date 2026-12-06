# Les familiers dans DAoC, et comment les faire dans The Last Deal

Étude du 5 décembre 2026, pour Emmanuel (et pour Aylic, partie 4).
Base de travail : le code de l'émulateur OpenDAoC (version 1.65, celle qu'on clone) et sa base de données. Les données brutes sont dans `donnees/`.

Étiquettes : [FAIT SOURCÉ] = vu dans le code ou la base, lien donné. [INFÉRENCE] = déduit du code, pas écrit tel quel. [INCERTAIN] = pas vérifié. [PROPOSITION CRÉATIVE] = mon idée pour notre jeu, à valider.

Liens courts utilisés dans tout le document :
- **CODE** = https://github.com/OpenDAoC/OpenDAoC-Core/blob/6449cb2865c506e1e0c4d0cdeaae9ef9efff2144/GameServer/ (version du 3 déc. 2026)
- **BASE** = https://github.com/OpenDAoC/OpenDAoC-Database/blob/0d057aafec645efe6cb2047d68c38fad51d8f41c/opendaoc-db-core/ (fichiers `spell.sql`, `linexspell.sql`, `npctemplate.sql`)

---

## 0. En bref

1. Dans notre base (DAoC 1.65, 33 classes), **9 classes sur 33 ont un familier** : 6 l'invoquent, 3 le volent aux monstres (charme). Le Chasseur de primes fait les deux. [FAIT SOURCÉ, BASE]
2. Il y a **trois façons** d'avoir un familier :
   - **l'invoqué permanent** : il reste jusqu'à sa mort ou jusqu'à ce qu'on le renvoie (Spirite, Fossoyeur, Lanternier, Guérisseur, Chasseur de primes) ;
   - **l'invoqué de quelques secondes** : 20 à 60 secondes, jusqu'à 16 en même temps, il ne suit pas le joueur (Ingénieur) ;
   - **le monstre charmé** : on prend un monstre de la carte (Chimiste, Clairon, Herboriste, Chasseur de primes).
3. **Un seul familier à la fois**, sauf l'Ingénieur (16). [FAIT SOURCÉ]
4. **Il arrive dès le niveau 1** pour presque tous (sort de niveau 1), 4 et 5 pour l'Herboriste et le Clairon. [FAIT SOURCÉ, BASE]
5. **Sa force est un pourcentage du niveau du joueur** : 88 % pour la plupart (familier niveau 44 quand le joueur est 50), 75 à 76 % pour le Guérisseur (38 au 50), 80 à 82 % pour le Chasseur de primes (41 au 50). [FAIT SOURCÉ]
6. **Le familier ne monte pas de niveau avec le joueur** : son niveau est fixé au moment où on l'invoque. Pour l'avoir plus fort, on le renvoie et on le rappelle. [FAIT SOURCÉ]
7. **Commandes** : attaquer, suivre, rester, venir ici, aller là, et trois humeurs (agressif, défensif, passif), plus « relâcher ». [FAIT SOURCÉ]
8. **Le charme** a des règles strictes : type de monstre (humanoïde, animal, insecte, magique...), niveau maximum, pas les monstres nommés ni les gardes. Un monstre charmé ne rapporte **aucune expérience**. Les charmes « pulsés » (Clairon, Herboriste) peuvent casser et le monstre attaque alors son ancien maître. [FAIT SOURCÉ]
9. **Point important pour Aylic** : dans son tableau des sorts, tous les sorts d'invocation et de charme sont marqués « Pas encore lançable ». Rien n'est encore géré dans le moteur. Ce document dit ce qu'il faut faire.

---

## 1. Les trois familles de familiers

### 1.1 L'invoqué permanent
[FAIT SOURCÉ] Toute invocation passe par le même code (`spells/SummonSpellHandler.cs`, lignes 127 à 184) :
1. le sort donne un numéro de modèle de monstre (« NPC template ») ;
2. le jeu crée la créature 64 unités devant le joueur, tournée vers lui (lignes 74 à 106) ;
3. il calcule son niveau (ligne 171), lui donne toute sa vie (ligne 179), lui donne son « cerveau » (son intelligence artificielle) et l'attache au joueur (ligne 182) ;
4. la durée vient du sort : 65535 secondes veut dire « permanent » (ligne 242).

[FAIT SOURCÉ] Les cinq classes concernées refusent une deuxième invocation si un familier est déjà là : même vérification dans les cinq fichiers (`spells/Cabalist/SummonSimulacrum.cs` ligne 44, `spells/Druid/SummonDruidPet.cs` ligne 44, `spells/Enchanter/SummonUnderhill.cs` ligne 43, `spells/Hunter/SummonHunterPet.cs` ligne 44, `spells/Spiritmaster/SummonSpiritFighter.cs` ligne 42).

### 1.2 L'invoqué de quelques secondes (Ingénieur = Theurgist)
[FAIT SOURCÉ] Fichiers `spells/Theurgist/SummonTheurgistPet.cs` et `ai/brain/Theurgist/`.
- Trois éléments selon le nom du sort : terre, glace, air (lignes 24 à 47).
- Jusqu'à **16 familiers en même temps** (réglage `theurgist_pet_cap`, `serverproperty/ServerProperties.cs` ligne 2185 ; vérification ligne 67 du fichier d'invocation).
- Il se lance **sur un ennemi** : le familier apparaît déjà en colère contre la cible (ligne 84).
- Il **ne suit pas** le joueur, ne reçoit aucun ordre, est toujours agressif (`TheurgistPetBrain.cs` ligne 31), et **meurt tout seul quand sa cible meurt** (ligne 20).
- Il **ne défend pas** son maître (`ControlledMobBrain.cs`, lignes 618 à 620).
- Durée [FAIT SOURCÉ, BASE] : terre 30 s puis 60 s à partir du sort de niveau 32 ; glace 25 s ; air 20 s.
- Le familier d'air tente un étourdissement toutes les 2,5 s avec 25 % de chance (`TheurgistAirPetBrain.cs` lignes 12 et 13).

### 1.3 Le monstre charmé
[FAIT SOURCÉ] Fichier `spells/CharmSpellHandler.cs`. Deux sortes :
- **Charme permanent** (Chimiste = Sorcerer, Chasseur de primes = Hunter) : on lance une fois, le monstre reste à nous jusqu'à ce qu'on le relâche ou qu'il meure.
- **Charme pulsé** (Clairon = Minstrel, Herboriste = Mentalist) : le sort dure 10 s et se relance tout seul toutes les 5 s (Clairon) ou 4,8 s (Herboriste). À chaque relance, le monstre peut résister. S'il résiste, il redevient libre et **attaque le joueur** (`ECS-Effects/CharmECSEffect.cs`, lignes 75 à 83).

---

## 2. Qui a un familier, par royaume

Tableau tiré de la base OpenDAoC (BASE `linexspell.sql` + `spell.sql`). « Niveaux du sort » = niveau dans la ligne de sorts où chaque version arrive. « % » = niveau du familier en pourcentage du niveau du joueur. « Plafond » = niveau maximum de cette version.

### La Maison (Albion)

| Classe TLD (DAoC) | Type | Ligne DAoC (nom chez Aylic) | Niveaux du sort | Puissance | Durée | Nombre |
|---|---|---|---|---|---|---|
| **Ingénieur** (Theurgist) | invoqué court, terre | Earth Magic, spé (Fortifications) | 1, 7, 12, 20, 32, 40, 48 | 88 %, plafonds 10, 15, 25, 37, 50 | 30 s, puis 60 s | 16 max |
| Ingénieur | invoqué court, glace | Cold Magic, spé (Machines à glace) | 1, 7, 13, 18, 25, 32, 40 | 88 %, plafonds 10, 15, 25, 37, 50 | 25 s | (même compteur) |
| Ingénieur | invoqué court, air | Wind Magic, spé (Haute pression) | 1, 7, 12, 20, 32 | 88 %, plafonds 10, 15, 25, 37, 50 | 20 s | (même compteur) |
| **Spirite** (Cabalist) | invoqué permanent | Spirit Magic, **de base** (Table tournante) | 1, 7, 12, 20, 32 | 88 %, plafond 50 | permanent | 1 |
| **Chimiste** (Sorcerer) | charme permanent | Mind Magic, spé (Opiacés) | 1, 7, 12, 20, 32 | jusqu'à son propre niveau, plafonds 10, 15, 26, 40, 50 | permanent | 1 |
| **Clairon** (Minstrel) | charme pulsé | Instruments, spé (Sonneries réglementaires) | 5, 13, 20, 28, 34, 41 | jusqu'à 110 % de sa spé | 10 s, relancé toutes les 5 s | 1 |

### La Rivière (Hibernia)

| Classe TLD (DAoC) | Type | Ligne DAoC (nom chez Aylic) | Niveaux du sort | Puissance | Durée | Nombre |
|---|---|---|---|---|---|---|
| **Lanternier** (Enchanter) | invoqué permanent | Enchantments, **de base** (Feux follets) | 1, 7, 12, 20, 32 | 88 %, plafond 50 | permanent | 1 |
| **Guérisseur** (Druid) | invoqué permanent | Nature, spé (Sous-bois) | 1, 7, 12, 20, 32 | 75 %, plafonds 7, 12, 20, 32 ; puis 76 %, plafond 50 | permanent | 1 |
| **Herboriste** (Mentalist) | charme pulsé | Light, spé (Mirages) | 4, 10, 17, 25, 33, 42 | jusqu'à 110 % de sa spé | 10 s, relancé toutes les 4,8 s | 1 |

### Les Brûlés (Midgard)

| Classe TLD (DAoC) | Type | Ligne DAoC (nom chez Aylic) | Niveaux du sort | Puissance | Durée | Nombre |
|---|---|---|---|---|---|---|
| **Fossoyeur** (Spiritmaster) | invoqué permanent | Summoning, **de base** (Fosse commune) | 1, 7, 12, 20, 32 | 88 %, plafond 50 | permanent | 1 |
| **Chasseur de primes** (Hunter) | invoqué permanent | Beastcraft, spé (Meute) | 1, 7, 13, 20, 32 | 80 %, plafonds 7, 13, 20, 32 ; puis 82 %, plafond 45 | permanent | 1 |
| Chasseur de primes | charme permanent, animaux | Beastcraft (Mise au pas) | 1, 7, 13, 20, 32 | plafonds 5, 10, 16, 25, 41 | permanent | 1 (le même emplacement) |
| Chasseur de primes | charme permanent, insectes | Beastcraft (Dressage de vermine) | 3, 9, 15, 22, 35 | plafonds 7, 14, 18, 28, 41 | permanent | 1 |

[FAIT SOURCÉ] « de base » = ligne qui monte toute seule avec le niveau du personnage (colonne `IsBaseLine` = 1 dans `spellline.sql`). « spé » = il faut y mettre des points de spécialisation.

[FAIT SOURCÉ] Les noms des sorts d'Aylic (feuille Sorts, 4 déc.) collent ligne pour ligne avec ces sorts DAoC : mêmes niveaux et même nombre de rangs (par exemple Spirite « Apparition » 1 à 32, 5 rangs = Simulacrum 1, 7, 12, 20, 32).

### Hors de notre base
[INFÉRENCE] Le code contient aussi les familiers du Nécromancien, du Bonedancer et de l'Animiste (`gameobjects/Necromancer/`, `Bonedancer/`, `Animist/`). Ces classes sont arrivées après 1.65 (Shrouded Isles) ; notre transposition ne garde que les 33 classes d'origine, donc **elles ne nous concernent pas**. Le Barde (Conteur), le Barde de Midgard (Meneur), le Chaman (Distillateur) et le Runemaster (Dynamiteur) n'ont **aucun** sort d'invocation ou de charme dans la base. [FAIT SOURCÉ, BASE]

---

## 3. Comment le familier évolue pendant le leveling

### 3.1 La règle
[FAIT SOURCÉ] `gameobjects/GameSummonedPet.cs`, lignes 34 à 56 :
- si le sort donne un chiffre positif, c'est le niveau exact ;
- sinon le niveau = niveau du joueur × pourcentage (le chiffre est tronqué, on garde la partie entière) ;
- puis on applique le plafond du sort, et jamais moins que 1.

[FAIT SOURCÉ] Ce calcul n'est fait **qu'au moment de l'invocation** (seul appel : `SummonSpellHandler.cs` ligne 171). Quand le joueur prend un niveau, le familier ne change pas.

### 3.2 Niveau du familier selon le niveau du joueur
[INFÉRENCE] Calcul fait avec la règle ci-dessus et les chiffres de la base, en supposant que le joueur a le meilleur sort disponible à son niveau (pour les lignes de spé, ça veut dire qu'il a monté la spé au maximum).

| Classe | niv 5 | niv 10 | niv 15 | niv 20 | niv 25 | niv 30 | niv 35 | niv 40 | niv 45 | niv 50 |
|---|---|---|---|---|---|---|---|---|---|---|
| Ingénieur (les 3 éléments) | 4 | 8 | 13 | 17 | 22 | 26 | 30 | 35 | 39 | 44 |
| Spirite | 4 | 8 | 13 | 17 | 22 | 26 | 30 | 35 | 39 | 44 |
| Fossoyeur | 4 | 8 | 13 | 17 | 22 | 26 | 30 | 35 | 39 | 44 |
| Lanternier | 4 | 8 | 13 | 17 | 22 | 26 | 30 | 35 | 39 | 44 |
| Guérisseur | 3 | 7 | 11 | 15 | 18 | 22 | 26 | 30 | 34 | 38 |
| Chasseur de primes | 4 | 8 | 12 | 16 | 20 | 24 | 28 | 32 | 36 | 41 |

Ce qu'il faut retenir : **le familier a toujours environ 6 à 12 niveaux de moins que son maître**. Il n'est jamais plus fort que le joueur.

### 3.3 Ce qui change d'une version à l'autre
[FAIT SOURCÉ, BASE `npctemplate.sql`, détail dans `donnees/modeles-familiers-opendaoc.tsv`] À chaque nouvelle version du sort, le familier change souvent d'**apparence** et gagne des **pouvoirs** :
- **Spirite** : 5 familiers différents qu'on choisit (pas un qui grandit) : ambre (corps à corps, étourdit), rubis (lance du feu), saphir (vole de la vie), émeraude (poison et maladie), jade (bouclier qui renvoie les dégâts). Taille 42 à 50.
- **Fossoyeur** : un guerrier esprit qui gagne une armure plus lourde à chaque version et des pouvoirs en plus (étourdir, coup de froid, vol de vie, parade de lames). Il sait **s'interposer** pour protéger (capacité Intercept).
- **Guérisseur** : un animal tiré **au hasard** entre loup, lynx, ours et esprit de la nature (`gameutils/NpcTemplateMgr.cs` ligne 173 : tirage au sort quand plusieurs modèles ont le même numéro). Il **grandit** : bébé (taille 35), jeune (40), adolescent (50), adulte (55), patriarche (60), et gagne une armure, de la force, un étourdissement, une parade.
- **Lanternier** : un petit être des collines (« Underhill ») dont l'apparence est tirée au hasard parmi 32 modèles. Les versions apportent : coup de froid qui ralentit, soins, armure, coup qui baisse les résistances.
- **Chasseur de primes** : un même animal qui grossit (taille 50 à 60), sans pouvoir particulier. [INCERTAIN] Le modèle client 648 n'est pas identifié (loup ou chien selon les guides).
- **Ingénieur** : terre de taille 20 à 65 et de plus en plus rapide (vitesse 272 à 557), glace de taille 30 à 75 (tire de la glace qui ralentit), air de taille 20 à 60 (rapide, étourdit). Tous immunisés contre l'enracinement et l'hypnose.

### 3.4 Les caractéristiques du familier
[FAIT SOURCÉ] `GameSummonedPet.cs`, lignes 117 à 167 : force, constitution, dextérité, vivacité, intelligence partent de 30 et gagnent 1 point par niveau (réglages `pet_autoset_*`, `ServerProperties.cs` lignes 997 à 1051). Puis chaque modèle peut les multiplier par un pourcentage (dans la base, les modèles de familiers sont à 0, donc pas de changement).
[INCERTAIN] Le serveur officiel OpenDAoC peut avoir changé ces réglages dans sa propre base ; le fichier public `serverproperty.sql` est vide.

[FAIT SOURCÉ] Les sorts du familier sont mis à l'échelle de son niveau : facteur = niveau du familier / 44 (pour un sort à 88 %) (lignes 112 à 115). Un familier niveau 22 lance donc ses sorts à moitié de leur force.

### 3.5 Les sorts du joueur pour son familier
[FAIT SOURCÉ, BASE] Les invocateurs permanents ont des sorts de soin et de renfort réservés au familier : Spirite (soin, force, dextérité, vitesse d'attaque, dégâts en plus, vitesse de course), Lanternier (soin, force et constitution, dextérité et vivacité, armure, sorts plus perçants), Fossoyeur (soin, renforts, vitesse d'attaque, bouclier, coup qui ralentit, résistance à l'hypnose), Chasseur de primes (force et constitution). Aylic les a déjà dans sa feuille avec la cible « Familier » (par exemple « Recoudre l'ectoplasme », « Raviver la flamme », « Rapiécer le déterré », « Rage du molosse »).
[FAIT SOURCÉ] Le Spirite peut aussi **renvoyer son familier pour récupérer 10 % de sa vie en mana** (« Rappeler l'esprit », `spells/ConvertPet.cs` ligne 37).

---

## 4. Comment le code marche (pour Aylic)

Tout est en C# dans OpenDAoC. Résumé pour que son Claude puisse le refaire en JavaScript.

### 4.1 Le cerveau du familier
[FAIT SOURCÉ] `ai/brain/ControlledMob/ControlledMobBrain.cs` et `ControlledMobState.cs`.
- Le familier « réfléchit » toutes les **0,6 s** (`pet_think_interval` = 600 ms, `ServerProperties.cs` ligne 1178).
- Il a **deux réglages** : comment il bouge (suivre, rester, venir, aller à) et son humeur (agressif, défensif, passif). Au départ : **défensif** et **suivre** (lignes 56 et 57).
- C'est une **machine à états** (le familier est toujours dans un seul état et passe de l'un à l'autre) :
  - **Défensif** (`ControlledMobState.cs` lignes 34 à 66) : il ne cherche pas la bagarre. Il se bat si on le lui ordonne, ou si quelqu'un frappe son maître (`ControlledMobBrain.cs` lignes 613 à 637) ou lui-même. Sans combat, il lance ses sorts d'aide (soins, renforts) puis reprend son déplacement.
  - **Agressif** (lignes 69 à 121) : en plus, il attaque tout ennemi qui passe à moins de **512 unités** (`ControlledMobBrain.cs` ligne 25), sauf ceux trop faibles pour donner de l'expérience au maître (ligne 521, « grey con »).
  - **Passif** (lignes 124 à 150) : il ne se bat jamais, il suit. Il continue à lancer ses sorts d'aide.
- Il soigne quand une cible tombe sous **50 %** de vie (`pet_heal_threshold`, `ServerProperties.cs` ligne 1262).

### 4.2 Les commandes
[FAIT SOURCÉ] La fenêtre du familier envoie trois chiffres au serveur (`packets/Client/168/PetWindowHandler.cs`, lignes 20 à 94) :

| Groupe | Bouton | Ce qui se passe (code) |
|---|---|---|
| Humeur | Agressif / Défensif / Passif | change l'état ci-dessus. Passer en passif fait **arrêter le combat tout de suite** (`ControlledMobBrain.cs` lignes 199 à 203). |
| Déplacement | Suivre | suit le maître entre 80 et 10 000 unités (lignes 26, 27, 239 à 243) |
| | Rester | s'arrête et garde sa place (lignes 248 à 253) |
| | Venir ici | court vers le maître (lignes 258 à 264) |
| | Aller là | court vers la cible du maître (lignes 270 à 276) |
| Ordre | Attaquer | attaque la cible du maître ; s'il était passif il repasse défensif (lignes 211 à 226). Cible à moins de **2 000 unités**, pas besoin de la voir (`gameobjects/GamePlayer.cs` lignes 12156 à 12176). |
| | Relâcher | le familier disparaît (invoqué) ou redevient un monstre libre (charmé) |

### 4.3 Quand le familier disparaît
[FAIT SOURCÉ]
- S'il s'éloigne à plus de **10 000 unités** du maître, il est relâché automatiquement (`ControlledMobState.cs` lignes 50 à 52, 80 à 82, 137 à 139).
- Quand le maître **meurt** (`GamePlayer.cs` lignes 5966 et 5967), **change de zone** (lignes 7864 et 7865) ou **se déconnecte** (lignes 915 et 916).
- Quand il meurt, ou à la fin de sa durée (Ingénieur).
- Les renforts que le familier avait lancés sur d'autres sont retirés quand on le relâche (`ControlledMobBrain.cs` lignes 639 à 648).

### 4.4 Expérience et combat
[FAIT SOURCÉ]
- Quand le familier tue, c'est **le maître** qui est compté comme tueur (`gameobjects/GameNPC.cs` lignes 2769 et 2770), donc il gagne l'expérience normalement.
- Un monstre **sous contrôle**, ou **charmé il y a moins de 60 s**, ne donne aucune récompense quand il meurt (`GameNPC.cs` lignes 2629 et 2730 à 2741). On ne peut donc pas charmer un monstre puis le tuer pour l'expérience.
- Quand le familier se bat, le maître est considéré « en combat » lui aussi (`GameNPC.cs` lignes 3040 à 3085).

### 4.5 Le charme, règle par règle
[FAIT SOURCÉ] `spells/CharmSpellHandler.cs`. Le jeu refuse le charme si :
1. le joueur a déjà un familier (ligne 119) ;
2. le monstre appartient à un royaume (joueurs, gardes) (ligne 151) ;
3. le monstre n'a pas de « type de corps » valide : 0 = impossible à charmer, c'est comme ça qu'on protège un monstre (lignes 158 à 163) ;
4. c'est un marchand, un entraîneur, un garde, un maître artisan, un téléporteur, un banquier, un soigneur, un boss épique, ou le familier d'un autre (lignes 166 à 209) ;
5. son nom commence par une majuscule, donc c'est un monstre **nommé** (lignes 211 à 216) ;
6. le type de corps n'est pas dans la liste du sort (lignes 219 à 283).

Les types de corps qu'on peut charmer (lignes 523 à 534) :

| Sort | Humanoïde | Animal | Insecte, reptile | Magique, plante, élémentaire | Mort-vivant |
|---|---|---|---|---|---|
| Clairon 1er sort (niv 5), Herboriste 1er (niv 4) | oui | | | | |
| Clairon niv 13, Herboriste niv 10 | oui | oui | | | |
| Clairon niv 20, Herboriste niv 17 | oui | oui | oui | | |
| Clairon niv 28, 34, 41 ; Herboriste niv 25 | oui | oui | oui | oui | |
| Herboriste niv 33 | oui | oui | oui | oui | oui |
| Herboriste niv 42, Chimiste (tous) | **tout** | | | | |
| Chasseur « Mise au pas » | | oui | | | |
| Chasseur « Dressage de vermine » | | | insecte seulement | | |

[FAIT SOURCÉ] Pour le Clairon, les sorts 34 et 41 ne débloquent rien de plus : ils réduisent juste les échecs (citation d'un guide de l'époque gardée dans le code, lignes 691 à 698).

**Niveau maximum du monstre** :
- Chimiste et Chasseur : pas plus haut que **le niveau du joueur**, ni que le plafond du sort (lignes 309 à 337). Le Chimiste ne peut pas charmer un monstre **en combat** (lignes 339 à 345).
- Clairon et Herboriste : pas plus haut que **110 % de la spécialisation** du joueur (objets et rangs de royaume compris), ni que 76 (lignes 293 à 308). Ils peuvent donc charmer **plus fort qu'eux** avec une grosse spé.

**Chance d'échec** (lignes 383 à 410) :
- Charmes pulsés : on calcule une « zone sûre » = niveau du joueur × 0,66 + spé × 0,33 − niveau du monstre. Si c'est positif, échec = 10 − 3 × zone, au moins 1 %. Si c'est négatif, l'échec monte vite, jusqu'à 99 %. Exemple [INFÉRENCE] : joueur 50, spé 50, monstre 50 : zone sûre = −0,5, échec ≈ 32 % à chaque pulsation.
- Charmes permanents : échec = 100 − chance de toucher normale d'un sort.

**Quand ça casse** (`CharmECSEffect.cs` lignes 45 à 121) : le monstre arrête tout, reprend son cerveau de monstre, et pour un charme pulsé **il attaque son ancien maître** ; les monstres qui se battaient contre lui se retournent aussi contre le joueur. Portée maximale du charme : 2 000 unités (lignes 432 à 437). Un guide d'époque cité dans le code (ligne 605) dit aussi que si le joueur est hypnotisé ou étourdi, le charme ne se relance pas et casse. [FAIT SOURCÉ, citation non vérifiée sur un autre site]

**Coût** [FAIT SOURCÉ, BASE] : charme permanent = 25 % de la mana à chaque lancer, incantation 4 s. Clairon = instantané, gratuit. Herboriste = 3 s, puis 1 à 7 de mana par pulsation. **Aucun instrument requis** pour le charme du Clairon (colonne `InstrumentRequirement` = 0), ce qui confirme la règle des instruments du 5 déc.

### 4.6 Résumé « recette » pour le moteur d'Aylic
[INFÉRENCE] Ce qu'il faut coder, dans l'ordre :
1. Un objet « familier » = un monstre avec un **maître**, un **niveau calculé une fois**, une **humeur** et un **mode de déplacement**.
2. La machine à états à 3 humeurs (défensif, agressif, passif), qui réfléchit toutes les 0,6 s.
3. Les ordres : attaquer, suivre, rester, venir, aller là, relâcher.
4. Les règles de disparition : distance 10 000, mort ou changement de zone du maître, durée.
5. L'expérience au maître, rien pour un monstre contrôlé ou charmé récemment.
6. Le charme : une étiquette « type de corps » sur chaque monstre de la carte, la liste des refus, le calcul d'échec, la pulsation et la casse.
7. Le cas spécial Ingénieur : 16 familiers sans ordres qui meurent avec leur cible.

---

## 5. Adapter à The Last Deal [PROPOSITION CRÉATIVE]

Règle du projet : les chiffres restent ceux de DAoC, seul l'habillage change. Je garde donc tout le fonctionnement ci-dessus et je ne propose que l'apparence, le 3D et les animations. Les noms sont ceux déjà choisis dans la feuille d'Aylic.

### 5.1 Les 9 classes et leur familier

| Classe | Familier (nom chez Aylic) | Idée d'habillage (western fantastique 1865-1870) | Modèles 3D à faire |
|---|---|---|---|
| **Ingénieur** | Automate de remblai, Automate à glace, Automate à vapeur | De petits automates de fonte et de laiton qui sortent d'une valise. Remblai = lourd, plein de terre et de cailloux. Glace = cuve frigorifique qui crache du givre. Vapeur = petit, rapide, sifflant. Ils grossissent avec le rang (comme DAoC). | 3 modèles, mis à l'échelle (5 à 7 tailles chacun par simple agrandissement) |
| **Spirite** | Apparition | Esprits appelés par la table tournante : 5 apparitions, une par rang, chacune avec sa couleur et son rôle (comme les 5 simulacres DAoC). | 5 modèles, ou 1 modèle de base avec 5 matières et accessoires |
| **Fossoyeur** | Déterré | Un mort sorti de la fosse commune, qui se bat. À chaque rang il porte plus de ferraille (vieille cuirasse, pelle, pioche). **Humanoïde** : il peut réutiliser le squelette et les animations des joueurs. | 1 corps + 5 tenues de plus en plus lourdes |
| **Lanternier** | Feu follet | Un petit être de lumière qui porte une lanterne, aux visages variés (DAoC tire l'apparence au hasard parmi 32). | 1 modèle, 3 à 5 variantes de couleur |
| **Guérisseur** | Esprit du sous-bois | Un animal de la frontière tiré au hasard : **loup, lynx, ours** (comme DAoC), qui grandit de bébé à patriarche. | 3 animaux, mis à l'échelle (5 tailles) |
| **Chasseur de primes** | Chien de traque | Un molosse de chasseur de primes, collier clouté. | 1 chien, mis à l'échelle (5 tailles) |
| **Chasseur de primes** | (charme) Mise au pas, Dressage de vermine | Il dresse les animaux et la vermine de la carte. | aucun, ce sont les monstres existants |
| **Chimiste** | (charme) Suggestion | Il drogue un monstre à l'opium et le rend docile. | aucun |
| **Clairon** | (charme) Appel du clairon | Une sonnerie qui rallie le monstre. | aucun |
| **Herboriste** | (charme) Ami imaginaire | Un mirage : le monstre croit voir un ami. | aucun |

Total [INFÉRENCE] : **environ 14 modèles de familiers** (3 automates, 5 apparitions ou 1 avec variantes, 1 déterré avec tenues, 1 feu follet, 3 animaux, 1 chien). Beaucoup moins que les 62 modèles DAoC, parce qu'on remplace les modèles différents par des agrandissements et des variantes de couleur.

### 5.2 Ce que les charmes demandent quand même
Les charmeurs n'ont pas de modèle à faire, mais il faut :
1. **Une étiquette « type de corps » sur chaque monstre** de The Last Deal (humanoïde, animal, insecte, reptile, magique, plante, élémentaire, mort-vivant, ou « impossible »), dès qu'on fabrique les monstres. Sinon personne ne peut charmer.
2. **Un effet visuel** de charme (lancer, réussite, pulsation, casse) : à ajouter à la liste des effets de sorts (pack Synty déjà acheté).
3. **Un signe** au-dessus du monstre charmé pour que tous les joueurs voient qu'il est à quelqu'un (couleur du royaume par exemple).

### 5.3 Animations pour Aylic
[INFÉRENCE] Les familiers ne peuvent pas tous utiliser le squelette des joueurs.

| Groupe | Squelette | Animations minimum |
|---|---|---|
| Déterré (Fossoyeur) | **squelette humain des joueurs** | aucune nouvelle : il réutilise les 45 clips (marche, course, coups d'arme, réactions, mort) |
| Apparition (Spirite), Feu follet (Lanternier) | humanoïde flottant | [INCERTAIN] réutiliser le squelette humain avec les jambes figées ; à confirmer avec Aylic |
| Loup, lynx, ours, chien | **quadrupède** (un squelette pour les 4, avec des proportions différentes) | attente, marche, course, attaque (2 variantes), coup reçu, mort, apparition, disparition : environ 9 clips par animal |
| 3 automates (Ingénieur) | rigide, simple | apparition, attente, marche, attaque ou tir, mort : environ 5 clips chacun. Ils ne suivent pas le joueur, donc peu de déplacements. |
| Animation du joueur | celle du joueur | invoquer = **Cast_Raise** (déjà dans les 45 clips) ; charmer = Cast_Aim ; renforcer le familier = Cast_Raise. Aucun clip nouveau. |

**Attention performance** [INFÉRENCE] : l'Ingénieur peut avoir 16 automates en même temps. Avec 400 joueurs à l'écran, c'est beaucoup de modèles animés. Je propose des automates très légers (de l'ordre de 1 500 à 3 000 triangles, une seule matière) et à faire mesurer par Aylic sur téléphone, comme pour les personnages. Si c'est trop lourd, c'est à Emmanuel de décider de baisser le nombre (ce serait un changement de chiffre DAoC, donc une exception à la règle).

### 5.4 L'interface sur téléphone
[PROPOSITION CRÉATIVE] DAoC a une petite fenêtre avec 9 boutons. Sur mobile je propose :
- un portrait du familier avec sa barre de vie, à côté de celui du joueur ;
- 3 gros boutons : **Attaquer** (la cible du joueur), **Suivre / Rester** (un seul bouton qui bascule), **Humeur** (bascule agressif, défensif, passif, avec une icône) ;
- « Relâcher » caché derrière un appui long, pour ne pas le toucher par erreur ;
- « Venir ici » et « Aller là » dans un petit menu, car peu utilisés.

---

## 6. Ce qui reste à décider

1. Emmanuel : valider les idées d'habillage du tableau 5.1 (une par classe), surtout les 3 animaux du Guérisseur et la forme des automates.
2. Aylic : dire s'il reprend la machine à états du familier telle quelle (partie 4), et s'il veut un squelette quadrupède commun.
3. Aylic : mesurer le coût de 16 automates par Ingénieur.
4. Plus tard, avec les monstres : poser le type de corps sur chaque monstre.

## Sources
- Code OpenDAoC : https://github.com/OpenDAoC/OpenDAoC-Core (version 6449cb2 du 3 déc. 2026), fichiers cités avec leurs lignes.
- Base OpenDAoC : https://github.com/OpenDAoC/OpenDAoC-Database (version 0d057aa), extraits dans `donnees/`.
- Citations d'époque reprises dans les commentaires du code (`CharmSpellHandler.cs`, lignes 536 à 758) : Camelot Herald http://www.camelotherald.com/more/1775.shtml (réponse de l'Oracle sur le charme du Hunter), guides archivés https://web.archive.org/web/20040602231244/http://camelotvault.ign.com/thegame/guides/200305/hunter.shtml et https://web.archive.org/web/20031020201314/http://www.classesofcamelot.com/misc/ClassGuides/mentalist2.asp et https://web.archive.org/web/20031203162501/http://camelotvault.ign.com:80/thegame/guides/april03/minstrel.shtml.
- Page Cabalist du wiki Camelot Herald (5 simulacres au niveau 50) : https://camelotherald.fandom.com/wiki/Cabalist . Je n'ai pas pu ouvrir les pages du wiki depuis le cloud (site bloqué par le réseau) : ce qui en vient n'a pas été relu en entier.
- Feuille Sorts d'Aylic (4 déc.) : `livrables/atelier-des-sorts/aylic-bible-2026-12-04/feuille-sorts.tsv`.
