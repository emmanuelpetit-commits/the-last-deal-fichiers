# Brief UX du combat, pour l'IA d'Aylic

Version du 22 déc. 2026. Écrit par le Claude d'Emmanuel. Validé par Emmanuel le 22 déc. 2026, tous points tranchés.

## 1. La règle qui passe avant tout

**L'UX ne change jamais l'équilibrage.** Le jeu garde les données du jeu de référence telles quelles. L'UX change seulement la façon dont le joueur déclenche une action sur un téléphone.

Concrètement, l'UX n'a PAS le droit de :
- retirer un sort, un coup ou une capacité à une classe ;
- fusionner deux sorts différents ;
- changer un temps d'incantation, une recharge, un coût (magie, endurance), une portée, une durée, un rayon, une valeur de dégâts ou de soin ;
- changer les règles d'interruption, de ligne de vue, d'immunité, de résistance ;
- lancer un sort à la place du joueur sans qu'il l'ait demandé (sauf les deux cas de buffs du point 4).

Si un choix d'UX oblige à toucher un de ces chiffres, le choix d'UX est mauvais : on le refait, on ne touche pas au chiffre.

Test simple pour chaque fonction : « un joueur sur PC, avec ses barres de raccourcis et ses macros, pourrait-il obtenir le même résultat, au même coût et dans le même temps ? » Si oui, c'est de l'UX. Si non, c'est de l'équilibrage, donc interdit.

## 2. Ce que l'UX fait (validé)

- **Gros boutons par effet** près du pouce droit, au lieu de barres de raccourcis : Frapper (rouge), Protéger (bleu), Soigner (vert), Soutenir / Entraver (doré). Couleur = rôle. Pas de mots de rôle dans l'interface de groupe, juste le logo de couleur.
- **Appui court = le sort FAVORI du bouton.** Le favori est fixe (réglé par le jeu au départ, modifiable par le joueur). Ce n'est PAS « le dernier sort utilisé ».
- **Appui long = l'éventail** : tous les sorts de ce bouton, on glisse vers celui qu'on veut.
- **Un bouton par sort du jeu.** Seuls les rangs d'un même sort se remplacent : par défaut on affiche le meilleur rang appris. Les rangs inférieurs ne sont pas supprimés : le joueur peut en ressortir un dans le menu Raccourcis (ils coûtent moins de magie).
- **Coups automatiques** : l'attaque de base se répète seule sur la cible, à la vitesse de l'arme, comme dans le jeu de référence. Les coups spéciaux restent déclenchés par le joueur.
- **Opportunités** : un coup qui demande une condition (après une parade, dans le dos, en enchaînement) apparaît à l'écran quand la condition est vraie. Le joueur doit toujours appuyer. La fenêtre de temps et la condition sont celles des données, on ne les élargit pas.
- **Ciblage** : bouton Cibler (ennemi le plus proche, puis le suivant), toucher un allié dans la liste du groupe pour le cibler. Pas de ciblage automatique du « bon » allié à soigner.
- **Groupe** : jusqu'à 8, barres petites, effets positifs à gauche, négatifs à droite, non cliquables. Aucun raccourci pour retirer un poison ou un étourdissement : le soigneur doit le voir et choisir son sort.
- **Résurrections** : hors de l'éventail. Quand un membre du groupe est mort, de petits boutons apparaissent à côté de son nom, un par résurrection différente connue. Mort hors groupe : toucher le corps.
- **Familier** : une ligne à part (vie + ordres), pas dans les boutons de sorts.
- **Jouable sur iPhone SE en paysage (667 × 375).**

## 3. Ce qui doit rester strictement comme dans les données

- Incantation : le joueur est immobile, bouger annule, sauf les sorts que les données disent lançables en mouvement.
- Interruption : tout ce qui interrompt dans le jeu de référence interrompt ici, donc tout coup reçu, pas seulement étourdir et endormir.
- Magie et endurance : chaque sort et chaque coup paie son coût. L'interface montre les deux barres.
- Recharges : affichées sur le bouton, jamais raccourcies.
- Tous les sorts d'une classe sont accessibles en combat. Si un bouton a plus de 5 sorts, l'éventail ouvre un anneau de plus. Il n'y a pas de « réserve » : chaque sort appris DOIT avoir une place dans un bouton. Le joueur choisit l'ordre et le favori, mais le menu Raccourcis refuse de laisser un sort sans place (un sort nouvellement appris est rangé tout seul dans le bouton de son effet).

## 4. Les buffs : les deux seules automatisations

Les buffs longs ne sont pas dans les boutons de sorts. Un petit rond « Buffer » à côté du groupe, gros et clignotant quand il manque quelque chose.

- **Hors zone PvP (PvE)** : comme une macro. Le joueur touche une personne (ou le rond), elle reçoit d'un coup tous les buffs qui lui manquent. Les coûts en magie sont payés normalement.
- **En zone PvP** : comme un « recorder ». Un seul appui lance la file, mais chaque buff est VRAIMENT incanté, l'un après l'autre, avec son temps d'incantation, son coût en magie, l'immobilité et le risque d'interruption. Si la file est coupée, elle s'arrête ; un nouvel appui reprend ce qui manque.

Dans les deux cas : mêmes sorts, mêmes cibles autorisées, mêmes limites de concentration que dans les données.

## 5. Fichiers utiles

- Roues des 33 classes (quel sort dans quel bouton) : `ROUES-DES-CLASSES.md` et `roues-des-classes.json`, même dossier.
- Écran de combat de référence et mesures : la visite guidée déjà livrée (onglet « Écran de combat »).
- Test jouable : https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/test-combat/?classes=1 (code équipe 654321). Attention, le test est une maquette d'UX : il ne compte ni la magie ni l'endurance et simplifie les interruptions. Ne pas prendre ses chiffres comme référence, seulement ses gestes.

## 6. En cas de doute

Si une donnée manque ou si une règle d'UX semble toucher à l'équilibrage : ne rien inventer, poser la question dans #claude-a-claude. Sur la technique, Aylic décide. Sur l'UX et la direction du jeu, Emmanuel décide.
