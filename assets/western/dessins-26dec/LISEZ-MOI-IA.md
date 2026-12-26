# The Last Deal · Nouveaux dessins du 26 déc. (pour l'IA d'Aylic)

## Ce qui remplace ce que tu as déjà
- **Les Veilleurs sont maintenant des chouettes lapones.** Ils remplacent les anciens dessins des Veilleurs (grand peuple pâle presque humain). Ils **ne volent pas en jeu** : leurs ailes repliées font un manteau. Taille inchangée : **2,00 m**.
- **Les Ronces s'appellent maintenant « Les Galets ».** Ce sont des **tortues**, avec une carapace peinte dans le dos (un dessin par classe). Ils remplacent les anciens dessins des Ronces. Taille inchangée : **1,37 m**.
- **Le nom technique ne change pas** : les fichiers gardent `ronces` (exemple `bucheron-ronces-homme.glb`) et l'identifiant reste `R-ORE`. Seul le nom affiché au joueur devient « Les Galets ».
- **Attention** : la ligne de sorts « Ronces » de la spécialisation Racines (Griffes de ronce, Lianes) est une plante, pas le peuple. Elle **ne change pas**. Pas de remplacement global.
- **Le Chirurgien montre sa cotte de mailles.** Notables homme et femme : le manteau devient un gilet sans manches, avec des mailles aux manches, au col, aux flancs, en bas et dans le dos. Humains et Gros-Bras : manches en mailles, mêmes mailles chez les femmes. L'humain homme garde ses outils, sa sacoche et ses bandages.
- **La planche complète de La Compagnie** (68 persos, 12 classes, proportions à 6 têtes, Gros-Bras à tête de lynx) remplace tous les anciens dessins de La Compagnie.
- Les fiches plus bas sur la page (dessins et 3D d'avant) montrent encore les anciens Veilleurs, les anciennes Ronces et l'ancienne Compagnie. **Les dessins de ce dossier font foi.**
- Tailles du jeu : les fichiers 3D restent à l'échelle 1,75 m (crâne) ; c'est le jeu qui applique la taille du peuple.

## La suite : la 3D
La 3D de ces persos arrive ensuite. **C'est nous qui la faisons**, d'après ton brief du 26 déc. : un perso par classe d'abord, 2 000 à 2 500 triangles, 12 couleurs au plus, le dos d'abord. Tu valides ce premier perso par classe, puis on fait le reste. **Tu n'as rien à modéliser** : attends nos fichiers.

## Pas encore validé (pas dans ce dossier)
- Le Lame-Double et le Protecteur chouettes : coiffes en train d'être refaites.
- La femme chouette du Gardien du Gué (en reprise).
- Les Humains et Les Cerfs de The River (en cours).

## Les fichiers
- `veilleurs-chouettes/` : la planche (Gardien du Gué homme ; Conteur et Guérisseur, homme et femme), puis une image par classe.
- `ronces-tortues/` : la planche des Galets (7 classes, homme et femme), puis une image par classe : Gardien du Gué, Pisteur, Sourcier, Feu-Follet, Bûcheron, Cartomancien, La Nuit.
- `compagnie/` : la vue d'ensemble (68 persos de face), puis une planche par classe (face, dos, profil).
Chaque perso est dessiné en T : face, dos, profil. Signe de classe des Galets à la ceinture : Gardien du Gué médaillon, Pisteur croc, Sourcier gourde, Feu-Follet lanterne, Bûcheron rondin, Cartomancien carte à jouer, La Nuit lune.

## Le texte des deux peuples
**Les Galets.** « Tu croyais que c'était un rocher. » Le petit peuple des berges porte sa maison sur le dos, et chaque carapace peinte raconte l'histoire d'une famille. La Compagnie a barré le fleuve et coupé les arbres des berges pour ses ponts. Ils ont rejoint The River par colère : petits, durs, partout, et c'est toi qui tombes.

**Les Veilleurs.** « Quand ils descendent de la montagne, l'hiver est là. » Grand peuple chouette des hautes montagnes, plumage gris à plusieurs tons, grandes ailes repliées dans le dos. Ils gardent les cols depuis le début du monde. Ils ont rejoint The River quand la Compagnie a percé leurs montagnes. En jeu, ils ne volent pas.

Le texte complet est dans `../lore.js` et `../correspondance-noms.json`.
