# Le gros bouton au choix : ce qui change depuis ta dernière version

29 décembre 2026. Tout est dans le guide, chapitre 9.

| Aujourd'hui | Nouveau |
|---|---|
| Le gros bouton est écrit pour la classe : Soigner pour le Conteur, toujours | Le joueur choisit, dans Raccourcis : « En faire mon gros bouton » |
| Les 5 petits boutons suivent un ordre fixe, sans le gros | Même ordre. Le bouton choisi et le gros bouton de départ échangent leurs places |
| Rien à enregistrer | Un champ de plus par personnage, avec ses raccourcis : la famille choisie, ou rien |

**À coder**

1. Un champ `gros` par personnage (une des six familles, ou vide).
2. En combat : `const petits = ORDRE.filter((f) => f !== depart).map((f) => (f === choisi ? depart : f));`
3. Dans Raccourcis : le bouton, le message et « Annuler ».
4. Choisir un type de jeu pose aussi son `gros_bouton`.

**Fichiers du zip qui changent :** `GUIDE.md`, `code/jeu.js` (`gros`, `enGros`), `code/style.css`, `code/classes.js`, `donnees/classes.json` (`gros_bouton_de_depart` par classe, `gros_bouton` par type de jeu), captures 25 et 26, et celles de Raccourcis.

**Rien d'autre ne change :** ni sort, ni chiffre, ni place de l'éventail.
