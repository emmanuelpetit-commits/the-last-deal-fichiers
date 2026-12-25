# LISEZ-MOI pour l'IA : menus du jeu (id menus:v2)

Ce dossier décrit 5 écrans de menu d'un jeu mobile western en paysage, à coder dans le style des maquettes. Il remplace menus:v1 (ancienne maquette du choix du camp seule).

## Règles générales

- Cible : iPhone SE en paysage, 667 × 375 points. Tout doit être lisible et touchable à cette taille (zones de toucher d'au moins 44 points).
- Les images de `img/` sont des maquettes de style. **Les textes viennent de `fiches-info.json`**, jamais de l'image. En cas d'écart (accent, nombre de points d'une jauge, couleur d'un badge), le JSON gagne.
- Style : fond de table de poker verte, cadre en bois, panneaux en papier crème, titres en police western épaisse, boutons rouges pour l'action principale. Même style que l'écran de combat (id ecran:v2).
- Couleur des rôles (badge rond devant le nom de classe) : bleu = Soin, gris = Tank, orange = Dégâts, violet = Soutien (choix d'Emmanuel du 25 déc., remplace l'ancien bleu tank / rouge / vert / doré ; les images des fiches seront refaites). Champ `couleur_role` dans le JSON.
- Bouton « i » : petit rond en bois gravé. Il ouvre une fiche par-dessus l'écran, avec « ‹ RETOUR » en haut à gauche pour la fermer.

## Écrans et navigation

1. `choix_camp` (img/1-choix-camp.webp) : 3 affiches (La Compagnie, The River, Les Bannis). Toucher l'affiche = choisir le camp. Toucher le « i » = ouvrir la page de faction.
2. `page_faction` (img/2-faction-<camp>.webp) : données dans `factions[]` (devise, origine, pourquoi_ce_camp, en_jeu, peuples, classes). Le gros bouton « REJOINDRE <CAMP> » = choisir ce camp et passer à la création.
3. `creation_perso` (img/3-creation-perso.webp) : colonne gauche peuples du camp (nom + taille) et corps (Homme / Femme), centre le perso 3D qui tourne, droite les classes du camp. Une classe absente de `races[].classes_possibles` du peuple choisi doit être grisée. Le peuple choisi a un « i » (ouvre la fiche de peuple) et le panneau sous le perso montre `races[].accroche` + « En savoir plus ›». La classe choisie a un panneau avec badge, nom, rôle, devise, un « i » et « En savoir plus ›» (ouvrent la fiche de classe). Bouton « ENTRER DANS LA PARTIE ».
4. `fiche_classe` (img/classes/<slug>.webp) : données dans `classes[]` : nom, role, couleur_role, devise, difficulte, ton_jeu, en_groupe (3 puces), en_solo (2 puces), jauges (encaisser, degats, aider_le_groupe, distance, de 1 à 5, dessinées en 5 points), specialisations (4 libellés « Nom : effet », chacun dans un rond en bois avec une icône), bouton « CHOISIR <NOM> » qui sélectionne la classe et ferme la fiche.
5. `fiche_race` (img/races/<slug>-<camp>.webp) : données dans `races[]` : nom, maison, taille, accroche, fiche_courte (d_ou_ils_viennent, pourquoi_ce_camp, en_jeu : textes courts à afficher), classes_possibles (étiquettes), règle de taille (le peuple dessiné à côté d'une silhouette humaine de 1,75 m). `lore_complet` contient le texte long validé, pour un écran « Lire la suite » si tu en veux un. Bouton « CHOISIR CE PEUPLE » qui sélectionne le peuple et ferme la fiche.

## Règles de dessin à respecter si tu refais des images

- Seuls Les Cerfs ont des bois de cerf. Aucun autre peuple n'a de bois ni de cornes (Fourneaux et Étincelles compris).
- Les Notables portent toujours un haut-de-forme noir.
- Tenues : La Compagnie bleu marine et rouge, gants blancs, képi. The River vert sapin à franges, grand chapeau plat à plume. Les Bannis noir et rouge, foulard rouge sur le nez, chapeau cabossé.

## Fichiers

- `fiches-info.json` : `factions` (3), `classes` (33), `races` (12), `ecrans` (chemins des maquettes).
- `img/` : 5 écrans + 33 fiches de classe + 12 fiches de peuple, en webp.
