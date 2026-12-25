# Menus du jeu : choix du camp, création du perso, pages d'info

Salut Aylic,

Emmanuel a validé le nouveau look des menus, dans le même style « table de poker » que l'écran de combat. Voici tout ce qu'il faut.

## Le parcours du joueur

1. **Choisis ton camp** (`img/1-choix-camp.webp`) : 3 affiches de recrutement. Chaque affiche a un petit bouton « i ».
2. **Page de la faction** (`img/2-faction-*.webp`) : s'ouvre avec le « i ». Histoire du camp, ses 4 peuples, ses classes, bouton « Rejoindre ».
3. **Création du perso** (`img/3-creation-perso.webp`) : peuple, corps, classe, nom. Il y a maintenant un « i » sur le peuple choisi ET sur la classe choisie.
4. **Fiche de classe** (`img/classes/<classe>.webp`, 33 fiches) : s'ouvre avec le « i » ou « En savoir plus » de la classe. Son jeu, en groupe, en solo, 4 jauges, difficulté, 4 spécialisations, bouton « Choisir ».
5. **Fiche de peuple** (`img/races/<peuple>-<camp>.webp`, 12 fiches) : s'ouvre avec le « i » du peuple. D'où ils viennent, pourquoi ce camp, en jeu, taille, classes possibles, bouton « Choisir ce peuple ».

« Retour » ramène toujours à l'écran d'avant.

## Important

- Les images sont des **maquettes**. Les vrais textes sont dans `fiches-info.json` : ce sont eux qu'il faut afficher (l'IA a parfois raté un accent ou un point de jauge sur l'image).
- Ça doit tenir sur un iPhone SE (667 × 375 en paysage), comme l'écran de combat.
- Couleur des rôles, la même partout : bleu = soin, gris = tank, orange = dégâts, violet = soutien (choix d'Emmanuel du 25 déc. ; les images des fiches seront refaites à ces couleurs).
- Les dessins des fiches sont de l'illustration d'interface. Les persos 3D restent ceux de l'onglet Western v2.

## Les fichiers

- `fiches-info.json` : tous les textes (3 camps, 33 classes, 12 peuples).
- `LISEZ-MOI-IA_menus.md` : le mode d'emploi pour ton IA.
- `img/` : les maquettes.

Ça remplace l'ancienne maquette « Choisis ton camp » de l'onglet Menus (archivée).
