# Roues des 33 classes, version du 25 décembre 2026

À destination de l'IA qui code le combat. Remplace la version du 12 décembre (4 boutons, 5 sorts au plus, réserve, sorts fusionnés) : tout cela est périmé.

Le comportement des boutons est décrit dans `BRIEF-SYSTEME-DE-COMBAT.md`. Ici : quel sort va où. Le détail complet est dans `roues-des-classes.json`.

## Règles

- Six familles de boutons, toujours les mêmes : Frapper, Protéger, Soigner, Renforcer, Entraver, Affaiblir. Une classe n'affiche que les boutons qu'elle remplit.
- Un emplacement par sort. Deux sorts différents ne sont jamais fusionnés, même proches (version une cible et version de zone, par exemple).
- Seuls les rangs d'un même sort se remplacent : le meilleur rang appris s'affiche par défaut, les rangs inférieurs restent récupérables dans le menu Raccourcis.
- Les boutons sont des raccourcis. Au départ le jeu y range les sorts appris, 9 au plus par bouton, sauf les opportunités ; le joueur en enlève et en ajoute. Un sort qui n'est pas sur un bouton reste dans le menu, il n'est jamais supprimé.
- 9 sorts au plus par bouton, sur deux rangées. Les listes de ce fichier montrent TOUS les sorts d'une famille, elles peuvent donc dépasser 9. Les 9 du départ sont choisis par `sortsParDefaut` (fichier `raccourcis.js` du paquet « Les icônes des sorts ») parmi les sorts appris.
- Trois sortes de sorts changent de famille pour alléger les boutons pleins : enlever un poison, une maladie, un sommeil ou un aveuglement va dans Protéger ; Venin de crotale va dans Affaiblir ; des dégâts qui ralentissent plusieurs ennemis vont dans Entraver.
- Appui court = le favori (fixe, choisi par le joueur). Appui long = l'éventail.
- Les buffs longs ne sont pas dans les boutons : rond « Buffer » à côté du groupe.
- Le rond Buffer ne pose que les buffs utiles à la classe de la personne touchée (`buffs_utiles`), dans l'ordre de la liste, parmi ceux que je connais et qui lui manquent.
- Le familier n'est pas dans les boutons : sa ligne et son rond, sous le groupe.
- Les résurrections ne sont pas dans les boutons : mini-boutons à côté du nom du mort, ou en touchant le corps.
- Les opportunités (coups d'arme à condition) apparaissent à l'écran seulement quand elles sont jouables, à la place du bouton Frapper, le temps de leur fenêtre. Elles ne se mettent ni en raccourci ni en favori. Condition et fenêtre viennent du moteur.
- Cibler n'est plus autour du joystick : c'est le barillet, un croissant collé au bouton principal, sous le pouce droit, pour toutes les classes.
- Sprint et Saut sont en haut à droite, pas autour du joystick : on doit pouvoir diriger en même temps.
- Soins et buffs marchent sur tout allié de ma maison, même hors du groupe : sa ligne et son rond Buffer s'affichent quand on le touche.
- Atouts : aucun passif dans les boutons. Un atout actif acheté va dans le bouton de son effet.
- Ces fichiers disent OÙ va chaque sort. Pour les chiffres, le moteur fait foi : en cas d'écart, garder le moteur et le signaler.

## Lire le JSON

- `boutons` : les six familles, avec un objet par sort et ses `rangs`. Une liste vide = bouton absent pour cette classe, sauf Frapper qui reçoit aussi `coups_d_arme`.
- `rond_buffer`, `rond_familier`, `resurrections` : hors des boutons.
- `buffs_utiles.par_classe` : pour chaque classe **touchée**, les types de buffs à lui poser. `type_de_buff` dans `rond_buffer` fait le lien.
- `coups_d_arme` : coups sans condition, dans Frapper. `opportunites` : coups à condition.
- `atouts` : capacités actives achetées en points de renom, `va_dans` dit où.
- `proposition` : rangement proposé par nous, pas encore validé (les 3 automates de l'Ingénieur).
- Les coups d'arme n'ont pas encore de nom définitif : « arme n°k ».

## Les 33 classes

| Classe | Maison | Frapper | Protéger | Soigner | Renforcer | Entraver | Affaiblir | Buffer | Familier | Résurr. | Coups | Opport. |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ingénieur | La Compagnie | 6 | 4 | 0 | 1 | 3 | 1 | 4 | 0 | 0 | 0 | 0 |
| L'Alchimiste | La Compagnie | 5 | 3 | 0 | 1 | 5 | 9 | 4 | 1 | 0 | 0 | 0 |
| L'Occultiste | La Compagnie | 4 | 1 | 1 | 0 | 2 | 8 | 2 | 11 | 0 | 0 | 0 |
| Artilleur | La Compagnie | 11 | 1 | 0 | 0 | 3 | 0 | 4 | 0 | 0 | 0 | 0 |
| Porte-Étendard | La Compagnie | 0 | 10 | 1 | 2 | 1 | 0 | 0 | 0 | 1 | 18 | 50 |
| Chirurgien | La Compagnie | 4 | 0 | 10 | 0 | 2 | 0 | 15 | 0 | 3 | 0 | 0 |
| Brancardier | La Compagnie | 0 | 2 | 6 | 2 | 1 | 0 | 11 | 0 | 2 | 5 | 10 |
| Le Crieur | La Compagnie | 2 | 2 | 0 | 3 | 5 | 0 | 0 | 1 | 0 | 9 | 21 |
| L'Agent | La Compagnie | 0 | 0 | 0 | 2 | 3 | 6 | 0 | 0 | 0 | 14 | 46 |
| Conteur | The River | 1 | 14 | 5 | 4 | 5 | 2 | 4 | 0 | 2 | 8 | 22 |
| Le Feu-Follet | The River | 3 | 1 | 0 | 1 | 1 | 6 | 4 | 7 | 0 | 0 | 0 |
| Guérisseur | The River | 1 | 1 | 8 | 0 | 4 | 0 | 13 | 1 | 2 | 0 | 0 |
| Le Sourcier | The River | 6 | 2 | 3 | 0 | 3 | 0 | 4 | 1 | 0 | 0 | 0 |
| La Nuit | The River | 2 | 0 | 0 | 2 | 3 | 6 | 0 | 0 | 0 | 12 | 48 |
| Le Protecteur | The River | 0 | 4 | 3 | 3 | 0 | 0 | 10 | 0 | 1 | 8 | 22 |
| Le Pisteur | The River | 0 | 0 | 0 | 1 | 0 | 0 | 4 | 0 | 0 | 11 | 34 |
| Cartomancien | The River | 9 | 1 | 0 | 0 | 3 | 10 | 3 | 0 | 0 | 0 | 0 |
| Bûcheron | The River | 1 | 0 | 0 | 0 | 1 | 3 | 1 | 0 | 0 | 18 | 51 |
| Le Doc | Les Bannis | 0 | 4 | 11 | 2 | 9 | 3 | 12 | 0 | 4 | 0 | 0 |
| Le Contrebandier | Les Bannis | 4 | 0 | 4 | 2 | 2 | 3 | 13 | 0 | 2 | 0 | 0 |
| Le Gueulard | Les Bannis | 2 | 12 | 0 | 3 | 2 | 0 | 0 | 0 | 0 | 13 | 32 |
| Chasseur de primes | Les Bannis | 0 | 0 | 0 | 1 | 0 | 0 | 2 | 4 | 0 | 10 | 20 |
| Fossoyeur | Les Bannis | 3 | 3 | 1 | 0 | 3 | 8 | 2 | 8 | 1 | 0 | 0 |
| La Mèche | Les Bannis | 8 | 4 | 0 | 1 | 3 | 7 | 3 | 0 | 0 | 0 | 0 |
| Coupe-Gorge | Les Bannis | 0 | 0 | 0 | 2 | 3 | 6 | 0 | 0 | 0 | 14 | 46 |
| Le Saboteur | Les Bannis | 4 | 0 | 0 | 0 | 0 | 0 | 2 | 0 | 0 | 15 | 39 |
| Cuirassier | La Compagnie | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 24 | 60 |
| Le Fusilier | La Compagnie | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 11 | 28 |
| Le Duelliste | La Compagnie | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 19 | 50 |
| Cogneur | Les Bannis | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 15 | 39 |
| Enragé | Les Bannis | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 17 | 43 |
| Le Lame-Double | The River | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 17 | 52 |
| Gardien du Gué | The River | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 23 | 61 |

## Quels buffs pour quelle classe

À lire par la classe de la personne **touchée**. L'ordre compte : c'est l'ordre de pose.

| Classe touchée | Essentiels | En plus | Jamais |
|---|---|---|---|
| Ingénieur | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| L'Alchimiste | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| L'Occultiste | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Artilleur | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Porte-Étendard | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Chirurgien | Dextérité, Dextérité et rapidité, Récupération de magie, Constitution | Armure +, Armure, Force et constitution, Récupération de vie | Force, Acuité (puissance magique), Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Brancardier | Constitution, Dextérité et rapidité, Dextérité, Récupération de magie, Vitesse d'attaque | Armure +, Armure, Force et constitution, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Force, Acuité (puissance magique) |
| Le Crieur | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Récupération de magie, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| L'Agent | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Conteur | Force et constitution, Constitution, Dextérité et rapidité, Dextérité, Force, Récupération de magie, Vitesse d'attaque | Armure +, Armure, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| Le Feu-Follet | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Guérisseur | Dextérité, Dextérité et rapidité, Récupération de magie, Constitution | Armure +, Armure, Force et constitution, Récupération de vie | Force, Acuité (puissance magique), Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Le Sourcier | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| La Nuit | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Récupération de magie, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| Le Protecteur | Force et constitution, Constitution, Dextérité et rapidité, Dextérité, Force, Récupération de magie, Vitesse d'attaque | Armure +, Armure, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| Le Pisteur | Dextérité et rapidité, Dextérité, Constitution, Dégâts ajoutés | Armure +, Armure, Force et constitution, Force, Récupération d'endurance, Récupération de vie | Acuité (puissance magique), Vitesse d'attaque, Épines, Récupération de magie |
| Cartomancien | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Bûcheron | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Récupération de magie, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| Le Doc | Dextérité, Dextérité et rapidité, Récupération de magie, Constitution | Armure +, Armure, Force et constitution, Récupération de vie | Force, Acuité (puissance magique), Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Le Contrebandier | Dextérité, Dextérité et rapidité, Récupération de magie, Constitution | Armure +, Armure, Force et constitution, Récupération de vie | Force, Acuité (puissance magique), Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Le Gueulard | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Récupération de magie, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| Chasseur de primes | Dextérité et rapidité, Dextérité, Constitution, Dégâts ajoutés | Armure +, Armure, Force et constitution, Force, Récupération d'endurance, Récupération de vie | Acuité (puissance magique), Vitesse d'attaque, Épines, Récupération de magie |
| Fossoyeur | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| La Mèche | Acuité (puissance magique), Dextérité, Dextérité et rapidité, Récupération de magie | Armure +, Armure, Récupération de vie | Force, Constitution, Force et constitution, Vitesse d'attaque, Dégâts ajoutés, Épines, Récupération d'endurance |
| Coupe-Gorge | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Le Saboteur | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Récupération de magie, Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique) |
| Cuirassier | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Le Fusilier | Dextérité et rapidité, Dextérité, Constitution, Dégâts ajoutés | Armure +, Armure, Force et constitution, Force, Récupération d'endurance, Récupération de vie | Acuité (puissance magique), Vitesse d'attaque, Épines, Récupération de magie |
| Le Duelliste | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Cogneur | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Enragé | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Le Lame-Double | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |
| Gardien du Gué | Force et constitution, Constitution, Force, Dextérité et rapidité, Dextérité, Vitesse d'attaque, Armure +, Armure | Dégâts ajoutés, Récupération d'endurance, Épines, Récupération de vie | Acuité (puissance magique), Récupération de magie |

### Ce que chaque classe sait poser sur un allié

| Classe qui buffe | Ses buffs, avec la concentration au dernier rang |
|---|---|
| Ingénieur | Vitesse d'attaque : Surpression, Dégâts ajoutés : Lest de plomb |
| L'Alchimiste | Récupération de magie : Teinture de coca |
| Artilleur | Épines : Blindage brûlant, Dégâts ajoutés : Lest de plomb |
| Chirurgien | Armure : Bandes de cuir (15), Force : Fortifiant de l'intendance (19), Constitution : Huile de foie de morue (16), Dextérité : Café noir (18), Force et constitution : Ration renforcée (33), Armure + : Bandage serré (32), Dextérité et rapidité : Piqûre d'éveil (37), Récupération de vie : Convalescence (16), Acuité (puissance magique) : Flacon de sels (15) |
| Brancardier | Armure : Bandes de cuir (15), Force : Fortifiant de l'intendance (19), Constitution : Huile de foie de morue (16), Dextérité : Café noir (18) |
| Conteur | Armure : Peau d'écorce (16), Force : Force du chêne (19), Constitution : Souche du chêne (16), Dextérité : Souplesse de la loutre (18) |
| Le Feu-Follet | Dégâts ajoutés : Armes luisantes, Épines : Couronne de lune |
| Guérisseur | Épines : Peau d'épines (7), Vitesse d'attaque : Élan du chasseur (19), Force et constitution : Force du tronc (32), Dextérité et rapidité : Danse du vent (36), Acuité (puissance magique) : Œil du hibou (15), Armure : Peau d'écorce (16), Force : Force du chêne (19), Constitution : Souche du chêne (16), Dextérité : Souplesse de la loutre (18) |
| Le Sourcier | Récupération de magie : Infusion de sauge, Épines : Couronne de lune |
| Le Protecteur | Armure : Peau d'écorce (16), Force : Force du chêne (19), Constitution : Souche du chêne (16), Dextérité : Souplesse de la loutre (18) |
| Cartomancien | Épines : Couronne de lune |
| Le Doc | Armure : Cuir tanné (15), Force : Remontant (16), Constitution : Cordial (17), Dextérité : Dégourdissant (18), Vitesse d'attaque : Sirop nerveux (19), Récupération de magie : Gouttes de clarté (32) |
| Le Contrebandier | Armure : Cuir tanné (15), Force : Remontant (16), Constitution : Cordial (17), Dextérité : Dégourdissant (18), Dégâts ajoutés : Gnôle qui cogne, Force et constitution : Coup de raide (33), Récupération d'endurance : Petite goutte (5), Dextérité et rapidité : Eau-de-vie claire (34), Acuité (puissance magique) : Esprit-de-vin (15), Épines : Croûte de levure (16) |
| La Mèche | Dégâts ajoutés : Poudre sur les lames |
