# The Last Deal · Dessins des persos pour la 3D (pour l'IA d'Aylic)

Mis à jour le 26 déc. 2026. Page : https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/#western

## Ce qui remplace ce que tu as déjà (26 déc.)
- **Les Ronces s'appellent maintenant « Les Galets »** : des tortues à carapace peinte. Nom technique inchangé : `ronces` dans les fichiers, identifiant `R-ORE`. La ligne de sorts « Ronces » de Racines ne change pas.
- **Les Veilleurs sont des chouettes lapones.** Ils ne volent pas en jeu (les ailes font un manteau). Tailles inchangées : Veilleurs 2,00 m, Galets 1,37 m.
- **Nouveaux dessins** (chouettes, tortues, planche complète de La Compagnie sans le Chirurgien, en préparation) : `assets/western/dessins-26dec/LISEZ-MOI-IA.md`. Ils remplacent les anciens dessins.
- **Taille des Gros-Bras : 2,10 m sans chapeau, environ 2,30 m avec.** Remplace 2,17 m. Les fichiers 3D gardent la même échelle (crâne à 1,75 m) : le jeu applique la taille, donc **multiplicateur 1,20 au lieu de 1,24**.
- Les Gros-Bras vont être refaits avec une nouvelle carrure (plus grands, longs bras musclés, épaules larges). Ceux que tu as sont **provisoires**.

## Qui fait quoi
- Aylic modélise les persos en 3D. Nous fournissons les dessins.
- Une fiche par classe, race et genre (178 en tout). Chaque fiche a :
  - le dessin d'inspiration de la race (homme et femme sur la même image) ;
  - le dessin en T (face, dos, profil) du perso.
- Seuls les dessins validés par Emmanuel sont livrés. Les autres fiches disent « dessin à venir ».

## Noms des fichiers
`<maison>/<classe>/<classe>-<race>-<homme|femme>-inspiration.jpg` et `...-dessin-en-T.jpg`.
Alchimiste : seulement `...-avec-masque-...` (la version sans masque n'existe plus depuis le 25 déc.).

## Règles à respecter en 3D
- **Taille** : la taille fait la race. Les dessins sont tous à la même échelle ; appliquer la taille de la race en jeu :

| Race | Taille |
|---|---|
| Humains | 1,75 m |
| Les Gros-Bras | 2,10 m sans chapeau, environ 2,30 m avec (×1,20 par rapport aux humains) |
| Les Notables | 2,00 m |
| Les Gris | 1,50 m |
| Les Veilleurs | 2,00 m |
| Les Cerfs | 1,75 m |
| Les Galets (fichiers : ronces) | 1,37 m |
| Les Fourneaux | 2,00 m |
| Les Gueules-Noires | 1,60 m |
| Les Étincelles | 1,40 m |

- **Couleurs par maison (stricte)** : rouge seulement chez Les Bannis, vert seulement chez The River, jaune seulement chez La Compagnie.
- **Armure** : chaque classe a son type d'armure (plates, mailles, écailles, cuir clouté, cuir renforcé, cuir ou tissu), visible sur le dessin. Une cotte de mailles reste une cotte de mailles en 3D, pas un tissu gris.
- **Alchimiste** : une seule version, AVEC masque à gaz (décision d'Emmanuel du 25 déc.). La version sans masque est retirée : si tu l'as déjà, supprime-la.
- Persos sans arme ni bouclier (les armes sont des objets à part), pas de holster.
- Seuls Les Cerfs ont des bois ; Les Fourneaux ont des cornes. Aucune oreille ne dépasse d'une capuche.
- Pas de torse nu.
- Seules les combinaisons classe × race de ce lot existent.

## Faire un retour
- Sur la page : bouton « 💬 Retour » sur chaque fiche ou chaque classe. La page confirme l'envoi ; Emmanuel le reçoit.
- Ou sur Discord, dans #tech, en mentionnant le majordome (@Majordome The Last Deal) : il ne lit que les messages qui le mentionnent. Il remonte l'info à Emmanuel.
