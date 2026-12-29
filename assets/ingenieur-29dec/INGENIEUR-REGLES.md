# L'Ingénieur : ses automates sont des sorts

Pour l'IA qui code le jeu. 29 décembre 2026, **version 2**. Ce fichier se lit seul. Les chiffres sont dans `donnees/automates-ingenieur.json`, les règles testées dans `code/automates.js`.

**Trois étiquettes.** Sans étiquette : décidé, à coder tel quel. **[PROPOSITION]** : notre idée, tu peux faire autrement si c'est plus simple. **[À RÉGLER]** : on ne sait pas, demande à Emmanuel avant de figer.

Ne change aucun chiffre d'équilibre (durées, dégâts, chances, coûts, maximum).

## 1. En une phrase

L'Ingénieur vise un ennemi, appuie sur **Frapper**, incante 3 s, et un petit automate de laiton part attaquer cet ennemi tout seul. Il disparaît au bout de quelques secondes. L'Ingénieur recommence aussitôt, et ils s'empilent.

![L'écran de combat de l'Ingénieur avec six automates en vie](images/I0-couverture.jpg)

- Les automates **sont des familiers** : un corps, de la vie, un niveau, on peut les tuer.
- Ils **se lancent comme des sorts** : dans l'éventail de Frapper, avec les autres sorts d'attaque.
- L'Ingénieur n'a **ni bouton Familier, ni ordres, ni fenêtre de familier**.

## 2. Son style de jeu

Un mage fragile qui reste loin et ne s'arrête jamais de lancer. Il fait ses dégâts à deux : ses jets à lui, et ses automates qui tapent pendant ce temps. Il gêne aussi : ralentir, étourdir, clouer au sol, endormir une zone, couper les incantations d'en face. Il a peu de vie : si on l'atteint, il est en danger.

| Bouton | Ses sorts |
|---|---|
| Frapper (gros bouton) | Automate de remblai, Jet de saumure, Automate à glace, Purge frigorifique, Automate à vapeur, Jet de vapeur |
| Protéger | Plaque de tôle, Tôle de fortune, Pare-éclats, Casemate |
| Renforcer | Pleine vapeur (tout le groupe court plus vite) |
| Entraver | Prise de glace, Nappe de givre, Coup de sifflet |
| Affaiblir | Sable dans les rouages |
| Buffer | Surpression, Sacs de sable, Lest de plomb, Gabion |
| Geste éclair | le prochain sort part tout de suite |

Le joueur n'a que les sorts et les rangs de ses spécialités. Quand il change ses points, l'éventail et le menu Raccourcis changent avec.

## 3. Les trois automates

| | Automate de remblai | Automate à glace | Automate à vapeur |
|---|---|---|---|
| Surnom | le cogneur | le guetteur | le rapide |
| Spécialité | Blindage | Froid | Vapeur |
| Modèle (que tu as déjà) | `familier-ingenieur-automate-cogneur.glb` | `familier-ingenieur-automate-guetteur.glb` | `familier-ingenieur-automate-vapeur.glb` |
| Ce qu'il fait | court et tape au corps à corps | s'arrête à 34 m de la cible et tire en boucle | court, tape, et tente d'étourdir en même temps |
| Son sort à lui | aucun | froid : 159 dégâts au niveau 44 (159 x niveau / 44), et ralentit de 35 % pendant 30 s ; incantation 3 s | étourdit 3 s ; 1 chance sur 4 ; un essai toutes les 2,5 s, le premier tout de suite ; sans incantation ; à moins de 31 m |
| Il reste | 30 s, puis 60 s à partir du rang V | 25 s | 20 s |
| Vitesse | 1,4 à 2,9 fois un joueur, selon le rang | celle d'un joueur (1,05) | 1,6 fois un joueur |
| À quoi il sert | durer, occuper, gêner | dégâts et ralentir, de loin | attraper et bloquer |

![Les trois automates au travail](images/I2-les-trois.jpg)

Les trois ensemble : un joueur qui a mis des points dans une seule spécialité en a surtout un bon ; les deux autres restent à un rang bas.

**Rangs.** Le niveau dans le tableau est le niveau de la spécialité qui donne le rang.

| Rang | Remblai : niveau, durée | Glace : niveau, durée | Vapeur : niveau, durée | Niveau maximum de l'automate |
|---|---|---|---|---|
| I | 1, 30 s | 1, 25 s | 1, 20 s | 10 |
| II | 7, 30 s | 7, 25 s | 7, 20 s | 15 |
| III | 12, 30 s | 13, 25 s | 12, 20 s | 25 |
| IV | 20, 30 s | 18, 25 s | 20, 20 s | 37 |
| V | 32, 60 s | 25, 25 s | 32, 20 s | 50 |
| VI | 40, 60 s | 32, 25 s | pas de rang VI | 50 |
| VII | 48, 60 s | 40, 25 s | pas de rang VII | 50 |

**Niveau de l'automate** : 88 % du niveau de l'Ingénieur, arrondi en dessous, au moins 1, au plus le maximum du rang. Il est fixé quand il apparaît.

| Niveau du joueur | 5 | 10 | 15 | 20 | 25 | 30 | 35 | 40 | 45 | 50 |
|---|---|---|---|---|---|---|---|---|---|---|
| Niveau de l'automate | 4 | 8 | 13 | 17 | 22 | 26 | 30 | 35 | 39 | 44 |

**Caractéristiques** : force, constitution, dextérité, rapidité et intelligence valent 30, plus 1 par niveau de l'automate. Vie, coups, toucher : comme un personnage non joueur de ce niveau. Il apparaît avec toute sa vie. Il n'esquive pas et ne pare pas. **[À RÉGLER]** les dégâts de ses coups au corps à corps : prends la formule de tes personnages non joueurs, puis on regarde en jeu.

## 4. Un lancer, image par image

![Un lancer en huit images](images/I1-un-lancer.jpg)

1. **Viser.** Le barillet, ou Cibler. Rien de spécial.
2. **Appuyer sur Frapper.** Appui court : le favori. Appui long : l'éventail des six sorts. Un automate peut être le favori, donc le dessin du gros bouton.
3. **Vérifier**, avant d'incanter : une cible ennemie vivante, à 50 m au plus, en vue, devant le joueur, assez de magie, moins de 16 automates en vie. Si un point manque : refus tout de suite, rien n'est payé.
4. **Incanter 3 s.** La barre d'incantation habituelle, avec le trait à la moitié. Aucun automate visible, aucune magie payée.
5. **Fin de l'incantation.** Dans cet ordre : la magie est payée, l'automate naît, le compteur monte de 1. La cible **ne résiste jamais** à l'envoi.
6. **Il apparaît** à 1,6 m devant l'Ingénieur, tourné comme lui, dans un petit nuage. Si la place est inaccessible (mur, vide) : à la place de l'Ingénieur.
7. **Il attaque tout de suite**, tout seul, la cible du lancer. L'Ingénieur peut déjà lancer autre chose : pas de recharge.
8. **Il disparaît** : temps fini, cible morte, ou lui-même tué. Un petit nuage, aucun corps au sol, rien à ramasser.

**Magie** : 15 % de la magie maximum au rang I, 12 % à tous les autres rangs. Une barre pleine donne donc 8 automates.

![Le rythme : les automates s'empilent](images/I6-le-rythme.jpg)

![Les distances](images/I7-les-distances.jpg)

## 5. Plusieurs à la fois

- **16 en vie au maximum par Ingénieur**, les trois types ensemble. Deux Ingénieurs ont chacun leurs 16.
- Le compteur descend dès qu'un automate part, quelle que soit la cause.
- Le 17e est **refusé au début**, avant l'incantation : ni temps ni magie perdus.
- Ils peuvent viser des ennemis différents : chacun garde la cible du moment où il a été lancé. Changer de cible ne change rien pour ceux qui sont déjà partis.
- **[PROPOSITION]** le nombre d'automates en vie s'affiche en petit rond blanc sur le bouton Frapper, et rien s'il n'y en a pas. À 16, les trois sorts d'automate sont grisés et le message dit « 16 automates : attends qu'un parte ». Les trois jets restent allumés.

## 6. Ce qu'il fait tout seul

- Il ne connaît **qu'une cible**. Il n'en change jamais, même si on le frappe.
- Si sa cible devient **furtive**, il **s'arrête sur place** et attend la fin de son temps (chapitre 7).
- Il n'obéit à **aucun ordre**. Le bouton Attaquer / Arrêter du joueur ne le concerne pas.
- Il **ne défend pas** l'Ingénieur et ne le suit pas.
- Il ne peut être **ni endormi, ni cloué au sol**. Il peut être étourdi et ralenti.
- Le guetteur tire tant que la cible est à portée. Si elle est au contact, il tape au lieu de tirer. Si on le frappe pendant son tir, le tir peut être coupé, comme pour un mage.
- Ses coups et ses tirs comptent comme ceux de l'Ingénieur : l'expérience, les points de renom et la mort de l'ennemi lui reviennent.
- Ses coups gênent les incantations comme tous les coups : avant la moitié, le sort de l'ennemi est coupé ; après, il part.

## 7. Comment il meurt, et les cas limites

![Comment un automate disparaît](images/I3-les-fins.jpg)

![Quand rien ne part](images/I4-les-refus.jpg)

| Il se passe | Résultat |
|---|---|
| Son temps est fini | il disparaît |
| Sa cible meurt | il disparaît tout de suite, il ne passe pas au voisin |
| La cible meurt pendant l'incantation | le sort s'arrête, rien n'est payé |
| Un ennemi le frappe jusqu'à 0 | il est détruit, le compteur descend |
| Une attaque de zone passe | elle touche chaque automate dans la zone |
| L'Ingénieur bouge pendant l'incantation | le sort est annulé, rien n'est payé |
| L'Ingénieur est frappé avant la moitié de l'incantation | le sort est coupé, rien n'est payé |
| L'Ingénieur est frappé après la moitié | le sort part quand même |
| L'Ingénieur bouge après le lancer | l'automate continue |
| La cible s'éloigne | il la suit, jusqu'à 125 m. **[PROPOSITION]** au-delà, il disparaît |
| La cible passe derrière un mur | il fait le tour. Le guetteur s'approche jusqu'à la voir |
| La cible est endormie | le premier coup la réveille, même raté. Un tir ou un étourdissement aussi |
| La cible est clouée au sol | même règle que pour tes propres coups |
| L'Ingénieur est endormi ou étourdi | il ne lance plus, mais ses automates continuent |
| La cible a une bulle | elle arrête un coup d'automate comme un coup normal |
| Un automate ennemi t'attaque | tu peux le viser. **[PROPOSITION]** il vient après les joueurs et les monstres dans le barillet |
| La cible devient furtive (Se cacher) | ses automates **s'arrêtent sur place**, puis disparaissent à la fin de leur temps |
| L'Ingénieur meurt | ses automates continuent d'attaquer et **finissent leur temps** |
| L'Ingénieur se déconnecte ou change de lieu | **[PROPOSITION]** ses automates disparaissent |

### La cible devient furtive

![La cible devient furtive : les automates s'arrêtent, puis partent à la fin de leur temps](images/I8-la-cible-se-cache.jpg)

Décidé : ils s'arrêtent, ils n'attaquent plus, et ils disparaissent seulement à la fin de leur temps. Leur durée ne change pas.

Les détails **[PROPOSITION]** :

- ils s'arrêtent là où ils étaient quand ils l'ont perdue. Ils ne la suivent pas, ne se tournent pas vers elle, ne la montrent pas ;
- le téléphone reçoit seulement « cet automate attend ». **Le serveur n'envoie jamais la place d'un ennemi furtif** ;
- un tir de guetteur commencé est annulé, et l'automate à vapeur ne tente plus d'étourdir ;
- ils comptent toujours dans les 16, et on peut toujours les casser ;
- si elle redevient visible, en vue et à moins de 50 m d'eux, ils reprennent l'attaque pour le temps qui leur reste ;
- si elle meurt en étant furtive, ils disparaissent, comme d'habitude ;
- si elle devient furtive pendant l'incantation, le sort s'arrête et rien n'est payé.

### La cible dort

**[PROPOSITION]** si la cible dort, le jeu prévient comme pour un vrai familier : « Attention : cet ennemi dort ».

## 8. Un automate ou un vrai familier

| | Automates de l'Ingénieur | Vrais familiers (Fossoyeur, Occultiste...) |
|---|---|---|
| Bouton | Frapper, dans l'éventail | bouton Familier |
| Il faut | un ennemi visé | rien, avant le combat |
| Combien | jusqu'à 16 | 1 |
| Combien de temps | 20 à 60 s | jusqu'à sa mort ou son renvoi |
| Ordres | aucun | les 7 du panneau : Suis-moi, Reste ici, Va là, Renvoyer, Agressif, Défensif, Passif |
| Change de cible | jamais | oui |
| Défend son maître | non | oui, selon l'ordre |
| Fin du combat | ils partent avec leur cible | il reste |
| Vie affichée | petite barre au-dessus de lui, s'il est blessé **[PROPOSITION]** | sur le bouton Familier |

## 9. Trois combats types

![En groupe](images/I5-en-groupe.jpg)

**Seul contre un monstre.** Il ouvre de loin : Purge frigorifique (ralentit), un guetteur, deux cogneurs. Le monstre arrive au ralenti avec trois automates sur lui. Un automate à vapeur au contact, pour une chance de l'étourdir. S'il touche l'Ingénieur : Prise de glace, il recule, et il recommence.

**En groupe contre un gros monstre.** Le tank le tient, l'Ingénieur reste derrière et lance sans arrêt : cogneurs d'abord (ils durent 60 s), guetteurs ensuite, un jet à lui entre deux. Il surveille sa magie : une barre pleine, c'est 8 automates.

**Contre des joueurs.** Tous sur le même mage ou soigneur : les coups répétés coupent ses incantations, les automates à vapeur cherchent l'étourdissement, le guetteur ralentit. En face, on se défend en courant hors de vue, en cassant les automates avec une attaque de zone, ou en allant droit sur l'Ingénieur.

## 10. Animations, vitesse et effets

- Chaque modèle a `Idle`, `Walk`, `Attack`, jouées sur place. `Walk` quand il se déplace, `Attack` pour un coup ou un tir, `Idle` entre deux.
- **La vitesse en jeu vient de `vitesse_fois_joueur`** (fichier de données), multipliée par la vitesse de course de base d'un joueur. Les 0,34 à 0,60 m/s de `FAMILIERS.md` sont seulement l'allure où les pieds ne glissent pas.
- Ils vont donc beaucoup plus vite que leurs pieds. **[PROPOSITION]** jouer `Walk` 3 fois plus vite au plus et accepter que ça glisse : ils sont petits, avec un peu de poussière derrière.
- **[PROPOSITION]** taille : 60 % du modèle au rang I, 100 % au dernier rang.
- **[PROPOSITION]** apparition et disparition : un nuage de vapeur de 0,3 s. Tir du guetteur : un trait de glace. Étourdissement : l'effet étourdi déjà prévu.
- **[PROPOSITION]** les automates ennemis ont un contour rouge léger, pour qu'on sache lesquels sont à qui.

## 11. Tenir sur un téléphone

Quatre Ingénieurs, c'est jusqu'à 64 automates. **[PROPOSITION]**, à mesurer sur un vrai téléphone :

- un seul dessin groupé par type (`InstancedMesh`), avec les animations préparées à l'avance ;
- des automates réutilisés, jamais créés ni détruits en plein combat ;
- pas d'ombre portée, un simple rond sombre sous eux ;
- les nuages et les traits de glace limités à 8 à la fois ;
- loin de la caméra, animation à moitié de cadence ;
- si ça rame, on retire des effets, **jamais des automates** : un joueur doit voir tout ce qui l'attaque.

## 12. Serveur et téléphone

Le serveur décide de tout : naissance, cible, coups, étourdissement, mort. Le téléphone affiche. À notre dernier relevé, le serveur n'envoyait encore aucune action d'automate pour l'Ingénieur.

Messages **[PROPOSITION]** : `automate-nait {id, type, rang, niveau, maitre, cible, x, y, z, finA}`, `automate-attend {id}` et `automate-reprend {id}` (cible furtive), `automate-part {id, cause: temps | cible | casse}`, et le déplacement, la vie et les coups par les messages que tu as déjà pour les personnages non joueurs.

`code/automates.js` contient les refus, la naissance, le nettoyage, l'attente quand la cible est furtive et les essais d'étourdissement, sans rendu ni réseau. Test : `node code/automates.test.mjs`.

## 13. Les dessins des sorts

Jusqu'ici, les trois sorts partageaient le même dessin, dans un rond. Or un sort d'attaque est dans un carré arrondi. Trois nouveaux dessins, d'après tes modèles 3D, validés par Emmanuel : `icones-sorts/icones/automate-{cogneur,guetteur,vapeur}-{1..5}.webp`, `objets/` pour le gros bouton, `effets/`. Copie-les dans ton dossier `icones-sorts/` et remplace les trois lignes de `table.json` par celles de `donnees/table-lignes-a-remplacer.json`.

## 14. Ce qui remplace ce que tu as déjà

| Fichier | Il dit | Maintenant |
|---|---|---|
| `roues-des-classes.json` (zip du combat) | Automate à vapeur : 30 s, puis 60 s | **20 s à tous les rangs.** C'était une erreur de notre part. Bloc corrigé : `donnees/ingenieur-roue-corrigee.json` |
| `FAMILIERS.md` et `familiers.json` | les automates restent « 25 à 60 s » | **20 à 60 s** |
| `table.json` (icônes) | un seul dessin `automate`, rond | trois dessins, carrés (chapitre 13) |
| Combat de A à Z, chapitre 16, ligne Ingénieur | trois phrases | ce fichier donne le détail. Rien ne se contredit |

Tout le reste du combat (barillet, éventail, incantation, groupe) ne change pas.

## 15. C'est fini quand

- [ ] Les trois sorts d'automate sont dans l'éventail de Frapper, et l'Ingénieur n'a pas de bouton Familier.
- [ ] Un automate peut être le favori et s'affiche sur le gros bouton.
- [ ] Sans cible, trop loin, sans vue, sans magie ou avec 16 en vie : refus avant l'incantation, rien n'est payé.
- [ ] La magie part à la fin des 3 s, pas avant. Un sort coupé ne coûte rien.
- [ ] L'automate apparaît à 1,6 m devant, et attaque sans attendre.
- [ ] Je lance un automate sur A, puis je vise B : le premier reste sur A.
- [ ] A devient furtif : ses automates s'arrêtent où ils sont, n'attaquent plus, et partent à la fin de leur temps. Rien à l'écran ne montre où est A.
- [ ] A redevient visible à portée : ils reprennent l'attaque, sans temps en plus.
- [ ] Je meurs : mes automates continuent et partent à la fin de leur temps.
- [ ] A meurt : tous ses automates partent dans la seconde, ceux de B restent.
- [ ] Durées au chronomètre : vapeur 20 s, glace 25 s, remblai 30 s (rangs I à IV) et 60 s (rangs V à VII).
- [ ] Automate à vapeur : 8 essais en 20 s, environ 2 réussis.
- [ ] Le guetteur tire à 34 m, tape au contact, et ralentit de 35 % pendant 30 s.
- [ ] On ne peut ni l'endormir ni le clouer au sol. On peut le tuer.
- [ ] Un coup d'automate réveille un ennemi endormi et coupe une incantation avant la moitié.
- [ ] Le compteur est juste après chaque départ, y compris quand quatre partent d'un coup.
- [ ] 16 automates à l'écran sur un iPhone SE : le combat reste jouable.
- [ ] `node code/automates.test.mjs` affiche « tout est bon ».

## 16. À régler avec Emmanuel

Un seul point : les dégâts des coups au corps à corps, à voir en jeu.

## 17. Ce qui change depuis la version 1 de ce fichier

| Sujet | Version 1 | Version 2 |
|---|---|---|
| La cible devient furtive | à régler, on proposait : ils disparaissent | **décidé** : ils s'arrêtent sur place et partent à la fin de leur temps |
| L'Ingénieur meurt | à régler | **décidé** : ses automates finissent leur temps |
| Les trois dessins de sorts | proposition | **décidé** |
| `code/automates.js` | sans la cible furtive | fonctions `tour` et `essaiVapeur` à jour, tests ajoutés |
