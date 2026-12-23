# Roues des 33 classes, version du 23 décembre 2026

À destination de l'IA qui code le combat. Remplace la version du 12 décembre (4 boutons, 5 sorts au plus, réserve, sorts fusionnés) : tout cela est périmé.

Le comportement des boutons est décrit dans `BRIEF-SYSTEME-DE-COMBAT.md`. Ici : quel sort va où. Le détail complet est dans `roues-des-classes.json`.

## Règles

- Six familles de boutons, toujours les mêmes : Frapper, Protéger, Soigner, Renforcer, Entraver, Affaiblir. Une classe n'affiche que les boutons qu'elle remplit.
- Un emplacement par sort. Deux sorts différents ne sont jamais fusionnés, même proches (version une cible et version de zone, par exemple).
- Seuls les rangs d'un même sort se remplacent : le meilleur rang appris s'affiche par défaut, les rangs inférieurs restent récupérables dans le menu Raccourcis.
- Les boutons sont des raccourcis. Au départ le jeu y range tous les sorts appris ; le joueur enlève ceux qu'il ne veut pas voir. Un sort enlevé reste dans le menu, il n'est jamais supprimé.
- Aucune limite de nombre par bouton. Au-delà de 5 sorts, l'éventail ouvre un anneau de plus.
- Appui court = le favori (fixe, choisi par le joueur). Appui long = l'éventail.
- Les buffs longs ne sont pas dans les boutons : rond « Buffer » à côté du groupe.
- Le familier n'est pas dans les boutons : sa ligne et son rond, sous le groupe.
- Les résurrections ne sont pas dans les boutons : mini-boutons à côté du nom du mort, ou en touchant le corps.
- Les opportunités (coups d'arme à condition) apparaissent à la place du bouton Frapper le temps de leur fenêtre. Condition et fenêtre viennent du moteur.
- Atouts : aucun passif dans les boutons. Un atout actif acheté va dans le bouton de son effet.
- Ces fichiers disent OÙ va chaque sort. Pour les chiffres, le moteur fait foi : en cas d'écart, garder le moteur et le signaler.

## Lire le JSON

- `boutons` : les six familles, avec un objet par sort et ses `rangs`. Une liste vide = bouton absent pour cette classe, sauf Frapper qui reçoit aussi `coups_d_arme`.
- `rond_buffer`, `rond_familier`, `resurrections` : hors des boutons.
- `coups_d_arme` : coups sans condition, dans Frapper. `opportunites` : coups à condition.
- `atouts` : capacités actives achetées en points de renom, `va_dans` dit où.
- `proposition` : rangement proposé par nous, pas encore validé (les 3 automates de l'Ingénieur).
- Les coups d'arme n'ont pas encore de nom définitif : « arme n°k ».

## Les 33 classes

| Classe | Maison | Frapper | Protéger | Soigner | Renforcer | Entraver | Affaiblir | Buffer | Familier | Résurr. | Coups | Opport. |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ingénieur | La Compagnie | 6 | 4 | 0 | 1 | 3 | 1 | 4 | 0 | 0 | 0 | 0 |
| L'Alchimiste | La Compagnie | 5 | 2 | 1 | 1 | 5 | 9 | 4 | 1 | 0 | 0 | 0 |
| L'Occultiste | La Compagnie | 4 | 1 | 1 | 0 | 2 | 8 | 2 | 11 | 0 | 0 | 0 |
| Artilleur | La Compagnie | 12 | 1 | 0 | 0 | 2 | 0 | 4 | 0 | 0 | 0 | 0 |
| Porte-Étendard | La Compagnie | 0 | 10 | 1 | 2 | 1 | 0 | 0 | 0 | 1 | 18 | 50 |
| Chirurgien | La Compagnie | 4 | 0 | 10 | 0 | 2 | 0 | 15 | 0 | 3 | 0 | 0 |
| Brancardier | La Compagnie | 0 | 0 | 8 | 2 | 1 | 0 | 11 | 0 | 2 | 5 | 10 |
| Le Crieur | La Compagnie | 2 | 1 | 1 | 3 | 5 | 0 | 0 | 1 | 0 | 9 | 21 |
| L'Agent | La Compagnie | 1 | 0 | 0 | 2 | 3 | 5 | 0 | 0 | 0 | 14 | 46 |
| Conteur | The River | 1 | 12 | 7 | 4 | 5 | 2 | 4 | 0 | 2 | 8 | 22 |
| Le Feu-Follet | The River | 3 | 1 | 0 | 1 | 1 | 6 | 4 | 7 | 0 | 0 | 0 |
| Guérisseur | The River | 1 | 0 | 9 | 0 | 4 | 0 | 13 | 1 | 2 | 0 | 0 |
| Le Sourcier | The River | 6 | 1 | 4 | 0 | 3 | 0 | 4 | 1 | 0 | 0 | 0 |
| La Nuit | The River | 3 | 0 | 0 | 2 | 3 | 5 | 0 | 0 | 0 | 12 | 48 |
| Le Protecteur | The River | 0 | 4 | 3 | 3 | 0 | 0 | 10 | 0 | 1 | 8 | 22 |
| Le Pisteur | The River | 0 | 0 | 0 | 1 | 0 | 0 | 4 | 0 | 0 | 11 | 34 |
| Cartomancien | The River | 10 | 1 | 0 | 0 | 2 | 10 | 3 | 0 | 0 | 0 | 0 |
| Bûcheron | The River | 1 | 0 | 0 | 0 | 1 | 3 | 1 | 0 | 0 | 18 | 51 |
| Le Doc | Les Bannis | 0 | 0 | 15 | 2 | 9 | 3 | 12 | 0 | 4 | 0 | 0 |
| Le Contrebandier | Les Bannis | 4 | 0 | 4 | 2 | 2 | 3 | 13 | 0 | 2 | 0 | 0 |
| Le Gueulard | Les Bannis | 2 | 12 | 0 | 3 | 2 | 0 | 0 | 0 | 0 | 13 | 32 |
| Chasseur de primes | Les Bannis | 0 | 0 | 0 | 1 | 0 | 0 | 2 | 4 | 0 | 10 | 20 |
| Fossoyeur | Les Bannis | 3 | 2 | 2 | 0 | 3 | 8 | 2 | 8 | 1 | 0 | 0 |
| La Mèche | Les Bannis | 9 | 4 | 0 | 1 | 2 | 7 | 3 | 0 | 0 | 0 | 0 |
| Coupe-Gorge | Les Bannis | 1 | 0 | 0 | 2 | 3 | 5 | 0 | 0 | 0 | 14 | 46 |
| Le Saboteur | Les Bannis | 4 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 15 | 39 |
| Cuirassier | La Compagnie | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 24 | 60 |
| Le Fusilier | La Compagnie | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 28 |
| Le Duelliste | La Compagnie | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 19 | 50 |
| Cogneur | Les Bannis | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 39 |
| Enragé | Les Bannis | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 17 | 43 |
| Le Lame-Double | The River | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 17 | 52 |
| Gardien du Gué | The River | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 23 | 61 |
