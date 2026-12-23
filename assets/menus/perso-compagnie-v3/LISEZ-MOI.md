# Menus du personnage, La Compagnie (version du 22 déc. 2026)

8 écrans validés par Emmanuel. Ils REMPLACENT toutes les versions d'avant (table de poker du 12 déc., « style d'Aylic » du 16 déc.), qui sont archivées.

| Fichier | Écran |
|---|---|
| 1-menu.png | Menu ≡, 10 portes |
| 2-mon-perso.png | Mon perso : caractéristiques, résistances |
| 3-sac.png | Sac et équipement |
| 4-niveau.png | Montée de niveau |
| 5-specialites.png | Spécialités : répartir les points |
| 6-competences.png | Compétences : la liste des coups et sorts appris |
| 7-raccourcis.png | Raccourcis : ranger ses sorts dans les 6 boutons |
| 8-atouts.png | Atouts (capacités achetées en points de renom) |

## Ce qu'il faut retenir pour coder

- Ce sont des images de référence, pas des calques. Décor peint plein écran, perso du joueur en pied à gauche, un panneau sombre translucide par-dessus. Le perso affiché est le vrai perso 3D du joueur.
- Format de base : paysage 667 × 375 (iPhone SE).
- Écran Raccourcis, conforme au brief UX du combat :
  - à gauche « Tous mes sorts » : tout ce que le joueur a appris, filtrable par famille ;
  - à droite les 6 boutons : Frapper, Protéger, Soigner, Renforcer, Entraver, Affaiblir ;
  - le joueur glisse un sort sur un bouton. Il met à l'écran seulement ceux qu'il veut. Un sort pas posé reste dans la liste, jamais supprimé ;
  - la coche = déjà posé sur un bouton ; l'étoile sur le premier rond = le favori (appui court) ; appui long = l'éventail.
- Couleurs des boutons : rouge Frapper, bleu Protéger, vert Soigner, doré Renforcer. Turquoise Entraver et violet Affaiblir sont une proposition, pas encore fixée.
- Un thème par maison, même mise en page : La Compagnie (accent or, camp militaire au crépuscule), The River (accent turquoise #6FD6B5, marais de nuit), Les Bannis (accent orange #F47A3C, désert au couchant). Seuls changent le décor, le perso et la couleur d'accent. Les 6 couleurs des boutons de sorts restent les mêmes partout.
- Les spécialités, les coups et les objets affichés sont ceux d'un exemple, le Cuirassier, dans les trois maisons. Ne pas les recopier : en jeu ils viennent de la classe du joueur.
