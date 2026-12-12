# Roues des 33 classes (validées le 12 déc. 2026)

À destination de l'IA qui code le combat. Le détail complet (tous les rangs, durées, incantations, coups d'arme, animations) est dans `roues-des-classes.json`, à côté de ce fichier. Les noms de classes sont les noms validés le 11 déc. 2026.

## Règles communes

- La roue est celle du test de combat v13 : 4 gros boutons près du pouce (Soigner, Frapper, Entraver, Protéger), sans mots sous les icônes ; un appui court lance le favori, un appui long ouvre l'éventail.
- Autres familles de boutons possibles selon la classe : Renforcer, Affaiblir, Familier. Une classe n'affiche que les boutons qu'elle remplit.
- Un bouton = la meilleure version apprise d'un sort. Le rang du niveau 17 remplace celui du niveau 1, il ne s'ajoute pas.
- Le joueur choisit au plus 5 sorts par bouton (le premier anneau de l'éventail). Par défaut : les plus récents, la résurrection toujours gardée. Le reste va en réserve, il peut échanger.
- Les points de spécialité sont limités : on ne monte jamais tout au niveau 50. Builds proposés : une spécialité à fond, deux égales, trois égales, puis un curseur par spécialité.
- Les buffs longs (lancés une fois, relancés si quelqu'un meurt) et le familier n'ont pas de place dans la roue : deux petits ronds à côté de la liste du groupe, qui grossissent et pulsent quand il faut relancer.
- Les opportunités (coups qui ne marchent qu'après une parade, une esquive, un coup précis, de dos, de côté...) remplacent un bouton de la roue à sa place, le temps de la fenêtre.
- Capacités de royaume : aucun passif dans la roue. Chaque active va dans le bouton de son effet (marquée ★) et le joueur la choisit dans un menu limité par ses points de royaume.
- Deux raccourcis de potions à côté du joystick (par défaut vie + magie ou endurance ; au choix : force, adresse, résistance, vitesse).
- L'anneau du joystick porte Sprint, Cibler (ennemi le plus proche puis le suivant, 30 m) et, selon la classe, Technique (capacités utilitaires).
- Groupe de 8 en 2 colonnes, effets positifs à gauche, négatifs à droite, non cliquables. Pas de raccourci pour enlever poison ou hébétement.

## Comment lire le JSON

- `boutons_de_la_roue` : un tableau par gros bouton (Soigner, Frapper...). Chaque entrée = un emplacement de l'éventail, avec ses `rangs` (le dernier appris remplace les autres).
- `ronds_automatiques` : `groupe` = buffs longs du groupe, `familier` = invocation et buffs du familier.
- `coups_d_arme` : coups dans le bouton Frapper. `opportunites` : coups qui remplacent un bouton pendant leur fenêtre (la `condition` dit quand).
- `capacites_de_royaume` : actives, avec leur coût en points et le bouton où elles vont. `passifs_de_royaume_hors_roue` : bonus permanents, jamais dans la roue.
- Les coups d'arme n'ont pas encore de nom définitif : ils sont nommés « arme n°k ».

## Ingénieur (La Compagnie)

- Roue : Familier 1, Protéger 3, Affaiblir 1, Renforcer 1, Frapper 3, Entraver 3 (12 emplacements)
- Ronds automatiques : groupe 4, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Trousse de secours (Soigner, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Bélier (Frapper, 14 pts)

## L'Alchimiste (La Compagnie)

- Roue : Frapper 4, Affaiblir 8, Entraver 5, Protéger 2, Renforcer 1, Soigner 1 (21 emplacements)
- Ronds automatiques : groupe 4, familier 1
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Nappe d'acide (Frapper, 14 pts)

## L'Occultiste (La Compagnie)

- Roue : Frapper 3, Affaiblir 8, Entraver 2, Soigner 1, Protéger 1, Familier 3 (18 emplacements)
- Ronds automatiques : groupe 2, familier 8
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Mastodonte (Familier, 14 pts)

## Artilleur (La Compagnie)

- Roue : Frapper 9, Entraver 2, Protéger 1 (12 emplacements)
- Ronds automatiques : groupe 4, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Trousse de secours (Soigner, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Coup de mine (Frapper, 14 pts)

## Porte-Étendard (La Compagnie)

- Roue : Protéger 10, Soigner 2, Renforcer 2, Entraver 1 (15 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 18, opportunités 50
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire)
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Gueulante (Protéger, 14 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Miracle (Soigner, 14 pts)

## Chirurgien (La Compagnie)

- Roue : Soigner 8, Frapper 3, Entraver 2 (13 emplacements)
- Ronds automatiques : groupe 15, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint
- Capacités de royaume actives : Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Abri de fortune (Protéger, 10 pts), Réserve de vie (Soigner, 10 pts)

## Brancardier (La Compagnie)

- Roue : Renforcer 2, Entraver 1, Soigner 8 (11 emplacements)
- Ronds automatiques : groupe 11, familier 0
- Coups d'arme 5, opportunités 10
- Anneau du joystick : Sprint
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Nerfs d'acier (Renforcer, 14 pts), Croche-pied (Entraver, 10 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Riposte instinctive (Renforcer, 14 pts)

## Le Crieur (La Compagnie)

- Roue : Renforcer 3, Frapper 1, Entraver 4, Soigner 1, Protéger 1 (10 emplacements)
- Ronds automatiques : groupe 0, familier 1
- Coups d'arme 9, opportunités 21
- Anneau du joystick : Sprint, Furtivité, Escalade
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Ruée (Renforcer, 10 pts)

## L'Agent (La Compagnie)

- Roue : Frapper 1, Affaiblir 5, Entraver 3, Renforcer 1 (10 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 14, opportunités 46
- Anneau du joystick : Sprint, Furtivité, Escalade
- Capacités de royaume actives : Moulinet (Renforcer, 3 pts), Tourniquet (Frapper, 14 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Fondu au noir (Renforcer, 10 pts)

## Conteur (The River)

- Roue : Entraver 4, Affaiblir 2, Soigner 8, Frapper 1, Protéger 6, Renforcer 4 (25 emplacements)
- Ronds automatiques : groupe 4, familier 0
- Coups d'arme 8, opportunités 22
- Anneau du joystick : Sprint
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Chanson du soir (Soigner, 14 pts)

## Le Feu-Follet (The River)

- Roue : Frapper 3, Affaiblir 6, Familier 2, Renforcer 1, Protéger 1, Entraver 1 (14 emplacements)
- Ronds automatiques : groupe 4, familier 5
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Trousse de secours (Soigner, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Halo protecteur (Protéger, 14 pts)

## Guérisseur (The River)

- Roue : Entraver 4, Frapper 1, Soigner 9 (14 emplacements)
- Ronds automatiques : groupe 13, familier 1
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Nerfs d'acier (Renforcer, 14 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Grand ménage du groupe (Protéger, 14 pts), Réserve de vie (Soigner, 10 pts)

## Le Sourcier (The River)

- Roue : Frapper 5, Soigner 4, Entraver 3, Protéger 1 (13 emplacements)
- Ronds automatiques : groupe 4, familier 1
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Laisse coupée (Affaiblir, 14 pts)

## La Nuit (The River)

- Roue : Frapper 2, Affaiblir 5, Entraver 3, Renforcer 1 (11 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 12, opportunités 48
- Anneau du joystick : Sprint, Furtivité, Escalade
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Moulinet (Renforcer, 3 pts), Tourniquet (Frapper, 14 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Venin double (Renforcer, 14 pts)

## Le Protecteur (The River)

- Roue : Protéger 4, Renforcer 3, Soigner 4 (11 emplacements)
- Ronds automatiques : groupe 10, familier 0
- Coups d'arme 8, opportunités 22
- Anneau du joystick : Sprint
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Gueulante (Protéger, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Barbelés (Entraver, 14 pts)

## Le Pisteur (The River)

- Roue : Renforcer 1 (1 emplacements)
- Ronds automatiques : groupe 4, familier 0
- Coups d'arme 11, opportunités 34
- Anneau du joystick : Sprint, Furtivité, Camouflage, Tir rapide, Tir critique, Flèche perforante
- Capacités de royaume actives : Moulinet (Renforcer, 3 pts), Tourniquet (Frapper, 14 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Tir de loin (Frapper, 6 pts), Salve (Frapper, 8 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Œil de lynx (Renforcer, 10 pts)

## Cartomancien (The River)

- Roue : Frapper 8, Affaiblir 10, Entraver 2, Protéger 1 (21 emplacements)
- Ronds automatiques : groupe 3, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Trousse de secours (Soigner, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Nuage noir (Frapper, 14 pts)

## Bûcheron (The River)

- Roue : Frapper 1, Affaiblir 3, Entraver 1 (5 emplacements)
- Ronds automatiques : groupe 1, familier 0
- Coups d'arme 18, opportunités 51
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire)
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Coup de grisou (Frapper, 10 pts)

## Le Doc (Les Bannis)

- Roue : Renforcer 2, Soigner 12, Entraver 8, Affaiblir 3 (25 emplacements)
- Ronds automatiques : groupe 12, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Nerfs d'acier (Renforcer, 14 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Retour d'entre les morts (Soigner, 14 pts), Réserve de vie (Soigner, 10 pts)

## Le Contrebandier (Les Bannis)

- Roue : Soigner 5, Renforcer 2, Frapper 4, Entraver 2, Affaiblir 2 (15 emplacements)
- Ronds automatiques : groupe 13, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Nerfs d'acier (Renforcer, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Goudron (Entraver, 14 pts)

## Le Gueulard (Les Bannis)

- Roue : Renforcer 3, Frapper 1, Entraver 2, Protéger 6 (12 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 13, opportunités 32
- Anneau du joystick : Sprint, Protection (prend la menace d'un allié)
- Capacités de royaume actives : Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Colère du ciel (Renforcer, 14 pts)

## Chasseur de primes (Les Bannis)

- Roue : Renforcer 1 (1 emplacements)
- Ronds automatiques : groupe 2, familier 3
- Coups d'arme 10, opportunités 20
- Anneau du joystick : Sprint, Furtivité, Camouflage, Tir rapide, Tir critique, Flèche perforante
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Tir de loin (Frapper, 6 pts), Salve (Frapper, 8 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Œil de lynx (Renforcer, 10 pts)

## Fossoyeur (Les Bannis)

- Roue : Frapper 3, Affaiblir 8, Entraver 3, Familier 2, Protéger 2, Soigner 3 (21 emplacements)
- Ronds automatiques : groupe 2, familier 6
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Coup de sifflet (Familier, 6 pts), Os à ronger (Familier, 6 pts)

## La Mèche (Les Bannis)

- Roue : Frapper 8, Affaiblir 6, Renforcer 1, Protéger 3, Entraver 2 (20 emplacements)
- Ronds automatiques : groupe 3, familier 0
- Coups d'arme 0, opportunités 0
- Anneau du joystick : Sprint, Incantation éclair
- Capacités de royaume actives : Second souffle (Renforcer, 10 pts), Sang-froid (Renforcer, 10 pts), Nerfs d'acier (Renforcer, 14 pts), Regard qui perce (Affaiblir, 3 pts), Trousse de secours (Soigner, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Coup de fouet (Renforcer, 10 pts), Grand ménage (Protéger, 10 pts), Mine (Frapper, 14 pts)

## Coupe-Gorge (Les Bannis)

- Roue : Frapper 1, Affaiblir 5, Entraver 3, Renforcer 1 (10 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 14, opportunités 46
- Anneau du joystick : Sprint, Furtivité, Escalade
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Moulinet (Renforcer, 3 pts), Tourniquet (Frapper, 14 pts), Second souffle (Renforcer, 10 pts), Trousse de secours (Soigner, 3 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Pas de loup (Renforcer, 10 pts)

## Le Saboteur (Les Bannis)

- Roue : Frapper 3 (3 emplacements)
- Ronds automatiques : groupe 2, familier 0
- Coups d'arme 15, opportunités 39
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire), Appel des mille tempêtes
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Pause café (Renforcer, 3 pts), Grand ménage (Protéger, 10 pts), Orage sec (Entraver, 14 pts)

## Cuirassier (La Compagnie)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 24, opportunités 60
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire)
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Gueulante (Protéger, 14 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Barricade (Protéger, 10 pts)

## Le Fusilier (La Compagnie)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 11, opportunités 28
- Anneau du joystick : Sprint, Furtivité, Garde (protège un allié du coup), Engagement (bloque presque tout un adversaire), Camouflage, Tir rapide, Tir critique, Flèche perforante
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tir de loin (Frapper, 6 pts), Salve (Frapper, 8 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Œil de lynx (Renforcer, 10 pts)

## Le Duelliste (La Compagnie)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 19, opportunités 50
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire), Charge (course rapide), Sale coup, Rafale
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Moulinet (Renforcer, 3 pts), Second souffle (Renforcer, 10 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Botte du vide (Frapper, 14 pts)

## Cogneur (Les Bannis)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 15, opportunités 39
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire)
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Gueulante (Protéger, 14 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Botte du malheur (Frapper, 14 pts)

## Enragé (Les Bannis)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 17, opportunités 43
- Anneau du joystick : Sprint, Protection (prend la menace d'un allié), Berserk, Charge (course rapide)
- Capacités de royaume actives : Moulinet (Renforcer, 3 pts), Tourniquet (Frapper, 14 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Botte de la toundra (Frapper, 14 pts)

## Le Lame-Double (The River)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 17, opportunités 52
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire), Charge (course rapide), Troisième arme, Rafale
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Moulinet (Renforcer, 3 pts), Tourniquet (Frapper, 14 pts), Second souffle (Renforcer, 10 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Botte de la lune d'hiver (Frapper, 14 pts)

## Gardien du Gué (The River)

- Roue :  (0 emplacements)
- Ronds automatiques : groupe 0, familier 0
- Coups d'arme 23, opportunités 61
- Anneau du joystick : Sprint, Garde (protège un allié du coup), Protection (prend la menace d'un allié), Interception (prend les coups d'un allié), Engagement (bloque presque tout un adversaire), Esprit du cerf (plus de vie)
- Capacités de royaume actives : Grêle de coups (Renforcer, 3 pts), Peau dure (Protéger, 3 pts), Second souffle (Renforcer, 10 pts), Cuirasse de foi (Protéger, 3 pts), Gueulante (Protéger, 14 pts), Croche-pied (Entraver, 10 pts), Corps-à-corps (Entraver, 14 pts), Trousse de secours (Soigner, 3 pts), Serrer les dents (Soigner, 14 pts), Lame brûlante (Renforcer, 3 pts), Lame givrée (Renforcer, 3 pts), Lame hantée (Renforcer, 3 pts), Tête froide (Protéger, 3 pts), Grand ménage (Protéger, 10 pts), Botte du sanglier (Frapper, 14 pts)
