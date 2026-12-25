> ⚠️ 22 déc. 2026 : les menus perso de ce fichier (et de la maquette cliquable) sont ARCHIVÉS. Nouvelle version : onglet Menus de la page, `assets/menus/perso-compagnie-v3/`.

# Interface du jeu dans Paper : mode d'emploi pour Aylic

Id : `ui-paper:v1` (12 déc. 2026). Tout ce qui est ici a été validé par Emmanuel dans la Factory UI.

## En deux phrases

Tous les écrans d'interface validés sont dans le Paper **« Orderly yew »**, en vrais calques, au format **667×375**, c'est-à-dire un iPhone SE en paysage, le plus petit écran visé. Chaque page Paper a en haut l'image de référence du style et en bas les calques à coder.

Lien du fichier : https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14

## Maquette cliquable (commence par là)

Ouvre https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/paper-tout/prototype/ : les 64 écrans sont reliés, chaque bouton mène au bon écran (camp, factions, création, fiches classe et peuple, combat, menu ≡ et les 8 menus perso). Coche « montrer ce qui est cliquable » pour voir les zones. Le fichier `prototype/index.html` contient la carte de navigation (objet NAV : pour chaque écran, quel calque mène où). Les noms des calques sont les mêmes que dans Paper, donc tu peux brancher ton routeur directement dessus.

L'écran de combat existe aussi en calques (`html/combat.html`, page 1 de Paper) : le monde du jeu est une seule image à remplacer par ta vraie scène, tout le reste (barres, boutons, groupe, cible, incantation) est en calques séparés.

## Brancher dans ton jeu three.js

L'interface se pose en surcouche HTML/CSS au-dessus du canvas three.js : un `div#ui` en `position:absolute; inset:0`, avec `pointer-events:none` sur le conteneur et `pointer-events:auto` sur les boutons, pour que le joystick et la caméra restent jouables derrière. Le canvas affiche le monde, et le HTML affiche tout le reste.

- **Écrans** : reprends le HTML de `html/*.html` (ou « copier en code » dans Paper). Chaque bouton a un `data-name` identique au nom de son calque dans Paper.
- **Navigation** : l'objet `NAV` de `prototype/index.html` dit, pour chaque écran, quel bouton mène où. Tu peux le reprendre tel quel comme routeur, en affichant une `<section>` à la fois.
- **Combat** : dans `html/combat.html`, supprime le calque « Image du monde (à remplacer par le jeu) ». Le canvas three.js prend sa place, et les barres, boutons et cible restent en HTML par-dessus. Il te reste à brancher les valeurs (vie, mana, recharges) sur l'état du jeu.
- **Couleurs et polices** : ce sont les variables CSS `--papier`, `--rouge`, etc., listées plus bas, avec les polices Rye et Lora. Mets-les une seule fois dans `:root`.
- **Taille** : tout est mesuré pour 667×375, iPhone SE en paysage. Pour les autres écrans, mets à l'échelle le conteneur `#ui` (`transform: scale(...)`) plutôt que de tout recalculer.

## Chat et Ma Bande (validés le 12 déc.)

Le chat a 3 états, plus les filtres. Calques dans `html/chat/`, page 1 de Paper, et dans la maquette cliquable (bouton bulle de l'écran de combat).

1. **Fermé** (`chat-1-ferme.html`, c'est l'écran de combat lui-même). Un rond bulle à côté du ≡ avec la « Pastille non lus » (nombre de messages pas lus). À côté, le « Bouton Micro (vocal) » : lueur verte quand tu es dans le vocal, barré quand il est coupé. Le vocal est le moyen principal de parler en combat.
2. **Aperçu** (`chat-2-apercu.html`). Un toucher sur la bulle affiche un bandeau semi-transparent en haut au centre. Il montre les 3 derniers messages des AUTRES joueurs (pas les tiens), avec l'étiquette du canal, et qui parle dans le vocal. En dessous : 3 réponses en un toucher (OK !, Aide-moi, J'arrive), le micro à maintenir pour parler, le clavier et Agrandir. Le combat reste jouable. Règle proposée : le bandeau se referme seul après 8 s sans nouveau message, et se rouvre à chaque nouveau message de Groupe ou de Privé.
3. **Grand ouvert** (`chat-3-ouvert.html`). Il s'ouvre avec le clavier, Agrandir ou un toucher sur l'aperçu. Le panneau prend la moitié gauche (300 px) et cache le groupe, les barres et le joystick. Les boutons d'action et la cible restent à droite, donc tu peux encore frapper ou soigner pendant que tu écris. On y trouve les onglets Tout, Groupe, Bande, Maison et Privé, la barre vocale, les messages avec l'heure, les réponses rapides, le choix du canal d'envoi, le champ texte, le micro et Envoyer. La croix referme le chat.
4. **Filtres** (`chat-4-filtres.html`). Un interrupteur par canal, les bulles au-dessus des têtes, le masquage des gros mots, l'option « en combat : seulement groupe et privé » et les joueurs ignorés.
5. **Onglet Bande** (`chat-5-bande-onglet.html`) : seulement les messages de la Bande.

Couleurs des canaux : Groupe `--bleu`, Bande `--vert`, Maison (ta faction) `--rouge`, Privé `--violet`, Système en gris italique.

**Ma Bande** (`ma-bande.html`), c'est la guilde. Elle s'ouvre par la porte « Bande » du menu ≡ et contient :
- le blason, le nom, la Maison, le nombre de membres et ton rang ;
- les membres, avec un point vert pour ceux en ligne et leur rang (Chef, Lieutenant, Membre, Recrue) ;
- le mot du chef et le prochain événement, avec le bouton « Je viens » ;
- 6 actions : inviter, chat de la Bande (qui ouvre l'onglet Bande), vocal de la Bande, rangs et droits, coffre, événements ;
- « Quitter la Bande » en rouge.

Les noms et les messages sont des exemples.

## Les pages du fichier Paper

| Page | Contenu | À coder comme |
|---|---|---|
| [0 · LISEZ-MOI Aylic](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/PaA) | ce texte | rien |
| [1 · Écran de combat](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa5) | référence v2 et garde des tanks (images) | déjà décrit dans la visite guidée (`visite/`) et le test v13 |
| [2 · Choix du camp et factions](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa6) | choix du camp + 3 pages de faction | 1 écran + 1 gabarit « faction » rempli 3 fois |
| [3 · Création du perso](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa7) | peuple, corps, classe, nom, perso au centre | 1 écran |
| [4 · Fiches de classe (33)](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa8) | une ligne par maison | **1 seul gabarit**, rempli avec les données de chaque classe |
| [5 · Fiches de peuple (12)](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa9) | une ligne par maison | **1 seul gabarit**, rempli avec les données de chaque peuple |
| [6 · Menus perso](https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa4) | menu ≡, Mon perso, Sac, Montée de niveau, Spécialités, Compétences, Raccourcis, Atouts | 8 écrans |

## Comment le coder vite

1. **Ne recopie pas 33 fiches de classe.** Code le gabarit une fois, puis remplis-le avec `fiches-info.json`. Les 33 artboards de Paper ne servent qu'à vérifier le rendu de chaque classe. Même chose pour les 12 peuples et les 3 factions.
2. **Les textes de `fiches-info.json` font foi.** Si un accent ou un point de jauge diffère sur une image, c'est le JSON qui a raison.
3. **Le code de départ existe déjà.** Chaque artboard vient d'un fichier HTML/CSS (flexbox, styles en ligne, `data-name` = nom du calque) :
   - `paper-tout/html/*.html` : camp, factions, création, classes, peuples ;
   - ~~`paper-menus-perso/html/*.html` : les 8 menus perso.~~ ARCHIVÉ le 22 déc. : remplacé par les menus perso en vrais dessins (onglet Menus de la page, `assets/menus/perso-compagnie-v3/`).

   Tu peux aussi demander le code d'un artboard directement à Paper, par exemple avec l'outil `get_jsx` de son serveur MCP si ton IA y est branchée (export JSX ou Tailwind).
4. **Taille.** Tout est mesuré à 667×375. Sur un plus grand écran, on agrandit à l'échelle et on ne rajoute rien. Les zones à toucher font au moins 20 px à cette taille.

## Défauts connus

- Les icônes en emoji sont provisoires, ainsi que la pastille rouge dessinée sur l'enclume du menu ≡.
- Sur l'image du perso 3D, une fine bande claire apparaît sous le socle. En jeu, c'est le modèle 3D, donc elle n'y sera pas.
- Sur quelques illustrations de classe, il reste un bout de jeton de poker en bas à gauche, qui vient de la découpe de la maquette.
- Dans le Sac et les Raccourcis, il reste quelques `margin` négatifs ou `auto` : en code, remplace-les par du flex et du gap.
- Les couleurs sont des variables CSS (`var(--rouge)` etc.), sauf trois teintes secondaires : #7A6A55 (texte grisé), #2A1A10 (fond de barre) et #BDB3A0 (carte verrouillée).

## Jetons de design

| Nom | Couleur | Usage |
|---|---|---|
| feutre | #1E4630 | fond de table (écran) |
| bois | #6B3A1E | cadres, bordures |
| bois-fonce | #3B2010 | traits, contours de boutons |
| papier | #F3E6C8 | panneaux |
| papier-fonce | #E6D3A8 | blocs dans les panneaux, cases |
| encre | #3B2A1A | texte |
| or | #E3B341 | sélection, compteurs, favori |
| rouge | #A8322A | bouton principal (Choisir, Valider…), rôle dégâts, maison Les Bannis |
| bleu | #2D4F8A | rôle tank, maison La Compagnie |
| vert | #3D7A3A | rôle soin, maison The River |
| violet | #6A3D8A | Entraver, incantation |

Il y a deux polices, toutes deux libres (licence OFL) : **Rye** pour les titres et **Lora** pour le texte.

Couleurs de rôle, partout dans le jeu (choix d'Emmanuel du 25 déc.) : bleu = soin, gris = tank, orange = dégâts, violet = soutien. Elles s'affichent en pastille, sans mot.

## Images

- `paper-tout/img/classes/`, `races/`, `factions/` et `affiche-*.jpg` sont les illustrations découpées dans les maquettes validées.
- **Le perso du joueur est toujours le vrai perso du jeu**, c'est-à-dire son modèle 3D avec son skin, jamais un dessin. C'est une règle d'Emmanuel : les skins seront vendus, donc le joueur doit voir le sien. Dans Mon perso, le Sac et la Création, l'image du Cuirassier est seulement un exemple. En jeu, c'est le modèle 3D, rendu en direct et au repos. Dans la Création, on peut le tourner au doigt. Le portrait rond du menu ≡ est un rendu de ce même modèle.
- Les emoji dans les menus perso (objets, carac, emplacements) sont **provisoires**. On les remplacera par les icônes western, le jeu « avis de recherche » choisi pour l'écran de combat.
- Le dossier `img/ref/` contient les images de référence de style, qui sont aussi la ligne du haut de chaque page Paper.

## Ce que fait chaque menu perso

- **Menu ≡** : il s'ouvre pendant la partie. On y voit le portrait, la classe, le niveau et l'expérience, puis 10 portes. La pastille rouge sur Spécialités indique le nombre de points pas encore dépensés.
- **Mon perso** : 5 caractéristiques, chacune avec une phrase qui dit à quoi elle sert, la vie, l'endurance, la magie et 9 résistances. Le bouton « i » ouvre l'explication.
- **Sac** : les emplacements d'équipement autour du perso et un sac de 40 cases. Toucher un objet ouvre sa fiche, avec une comparaison en vert ou en rouge par rapport à l'objet porté, et les boutons Équiper et Jeter.
- **Montée de niveau** : une fenêtre par-dessus le jeu qui indique ce qu'on gagne. « Dépenser mes points » ouvre Spécialités.
- **Spécialités** : 3 builds tout faits (une à fond, deux égales, trois égales), puis un curseur par ligne. Le coût d'un niveau est le numéro du niveau suivant, et on ne peut jamais tout monter. Les règles sont dans `roues-des-classes.json` (onglet Roues).
- **Compétences** : le livre de toutes les compétences, avec une phrase par compétence. Celles qui ne sont pas encore apprises sont grisées avec leur niveau. La fiche de droite indique quand l'utiliser, le coût et le bouton de la roue où elle va.
- **Raccourcis** : on glisse une compétence de la réserve vers un bouton de la roue. Il y a 9 places au plus par bouton, sur deux rangées. Un appui court lance le favori (★), un appui long ouvre l'éventail.
- **Atouts** : capacités spéciales, payées en points de renom. L'onglet « À activer » les met dans le bouton de leur effet (★), l'onglet « Toujours actifs » contient les passifs.

## Pour ton IA (à copier tel quel)

> Projet The Last Deal, interface mobile en paysage, référence 667×375. La source des écrans est le fichier Paper « Orderly yew » (pages 1 à 6) et les fichiers HTML `paper-tout/html` et `paper-menus-perso/html`. Les textes et les données viennent de `fiches-info.json`, qui fait foi. Fiche de classe, fiche de peuple et page de faction sont chacune un seul composant rempli par les données. Utilise les jetons de couleur et les polices Rye et Lora décrits dans ce LISEZ-MOI. Le perso du joueur est toujours son modèle 3D en jeu, jamais une image fixe. Les emoji sont des icônes provisoires. Rien n'affiche d'arme sur le perso dans les menus.

## Fichiers

- `fiches-info.json` : les textes et les données de 3 factions, 33 classes et 12 peuples.
- `plan-paper.json` : la liste des pages et des artboards de Paper, avec le fichier source de chacun.
- `gen2.py` (et `../paper-menus-perso/gen.py`) : le script qui fabrique les HTML. Si un texte change dans le JSON, on relance le script, puis on réécrit dans Paper.
