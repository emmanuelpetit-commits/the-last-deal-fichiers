# Les familiers de The Last Deal · livraison du 29 déc. 2026

À destination de l'IA d'Aylic. Ce fichier se lit seul, sans connaître le jeu.

## En bref
- 11 modèles 3D : un familier pour chacune des 9 classes qui invoquent, et 3 automates pour l'Ingénieur (un par famille de sorts).
- Chaque modèle fait moins de 3 000 triangles, 12 couleurs au plus, couleurs unies sans texture ni transparence.
- Les fichiers .glb sont dans `familiers-3d-tout.zip`, ou un zip par maison (`familiers-3d-bannis.zip`, `familiers-3d-compagnie.zip`, `familiers-3d-river.zip`), sur le Drive privé seulement.
- Pour chaque familier : `images/…-inspiration.jpg` (l'idée de départ), `images/…-dessin-en-T.jpg` (le dessin pour la 3D), `images/…-apercu.jpg` (la 3D finale, face, trois-quarts, dos), `images/…-tourne.gif` (la 3D qui tourne). `familiers.json` donne tout cela par familier.
- L'inspiration montre l'idée. Le dessin en T et la 3D font foi quand ils diffèrent (exemple : le Masque n'a pas de cornes).
- Le Mannequin : la tête a changé (tête de couturier en toile). Suis la 3D, pas les dessins.
- **Mis à jour le 29 déc. au soir** : les 3 automates de l'Ingénieur se lancent depuis le bouton de sorts Frapper, pas depuis un bouton Familier (voir « Les trois automates de l'Ingénieur »). Les vitesses en m/s sont l'allure où les pieds ne glissent pas, pas la vitesse en jeu (voir « Squelettes et animations »). Ce fichier remplace celui du matin.

## Décidé et proposé
- DÉCIDÉ par Emmanuel : quel familier va avec quelle classe, leur allure, les trois automates de l'Ingénieur, et que ces automates se lancent depuis Frapper comme des sorts.
- PROPOSÉ par nous, à régler par toi : la taille en jeu, le rôle en une ligne, le lien avec le sort de ta feuille.

## Le tableau
| Fichier | Familier | Classe (clé) | Maison (clé) | Peuples qui jouent la classe (clés) | Triangles | Hauteur du fichier | Sort qui le fait apparaître (test de combat) |
|---|---|---|---|---|---|---|---|
| `familier-fossoyeur-spectre-a-la-lanterne.glb` | Le Spectre à la lanterne | Fossoyeur (`fossoyeur`) | Les Bannis (`bannis`) | Humains (`humains`), Les Têtes-Brûlées (`etincelles`) | 1878 | 1.95 m | Déterré |
| `familier-chasseur-de-primes-piege-vivant.glb` | Le Piège vivant | Chasseur de primes (`chasseur-de-primes`) | Les Bannis (`bannis`) | Humains (`humains`), Les Frères-de-Lune (`gueules-noires`), Les Têtes-Brûlées (`etincelles`) | 2866 | 1.03 m | Chien de traque |
| `familier-occultiste-mannequin.glb` | Le Mannequin | Occultiste (`occultiste`) | La Compagnie (`compagnie`) | Humains (`humains`), Les Hauts-de-Forme (`notables`), Les Sang-Froid (`gris`) | 2962 | 1.9 m | Apparition |
| `familier-ingenieur-automate-vapeur.glb` | Automate à vapeur | Ingénieur (`ingenieur`) | La Compagnie (`compagnie`) | Humains (`humains`), Les Hauts-de-Forme (`notables`) | 2164 | 0.86 m | Automate à vapeur |
| `familier-ingenieur-automate-guetteur.glb` | Automate guetteur | Ingénieur (`ingenieur`) | La Compagnie (`compagnie`) | Humains (`humains`), Les Hauts-de-Forme (`notables`) | 2418 | 1.27 m | Automate à glace |
| `familier-ingenieur-automate-cogneur.glb` | Automate cogneur | Ingénieur (`ingenieur`) | La Compagnie (`compagnie`) | Humains (`humains`), Les Hauts-de-Forme (`notables`) | 2476 | 0.93 m | Automate de remblai |
| `familier-alchimiste-esprit-des-vapeurs.glb` | L'Esprit des vapeurs | Alchimiste (`alchimiste`) | La Compagnie (`compagnie`) | Humains (`humains`), Les Hauts-de-Forme (`notables`), Les Sang-Froid (`gris`) | 2382 | 1.9 m | Suggestion |
| `familier-crieur-echo-de-cuivre.glb` | L'Écho de cuivre | Crieur (`crieur`) | La Compagnie (`compagnie`) | Humains (`humains`), La Vieille Garde (`gros-bras`), Les Sang-Froid (`gris`) | 2664 | 1.2 m | Appel du clairon |
| `familier-guerisseur-bison-mirage.glb` | Le Bison-mirage | Guérisseur (`guerisseur`) | The River (`river`) | Humains (`humains`), Les Grands-Bois (`cerfs`) | 2580 | 1.92 m | Esprit du sous-bois |
| `familier-feu-follet-esprit-de-saule.glb` | L'Esprit de saule | Feu-Follet (`feu-follet`) | The River (`river`) | Les Galets (`galets`), Les Veilleurs (`veilleurs`) | 2734 | 1.77 m | Feu follet |
| `familier-sourcier-masque-flottant.glb` | Le Masque flottant | Sourcier (`sourcier`) | The River (`river`) | Humains (`humains`), Les Galets (`galets`), Les Veilleurs (`veilleurs`) | 2498 | 1.73 m | Ami imaginaire |

Les clés de classes et de peuples sont celles des fichiers des persos (voir CORRESPONDANCE-peuples-classes-28dec.md, livré le 28 déc.). Exemple : `gueules-noires` = Les Frères-de-Lune, `etincelles` = Les Têtes-Brûlées, `notables` = Les Hauts-de-Forme.

## Rôle de chacun (PROPOSÉ)
- **Le Spectre à la lanterne** (Fossoyeur) : Invoqué en permanence, se bat au contact aux côtés du Fossoyeur.
- **Le Piège vivant** (Chasseur de primes) : Invoqué en permanence, mord et retient la cible du Chasseur.
- **Le Mannequin** (Occultiste) : Invoqué en permanence, encaisse et frappe pour l'Occultiste, qui le renforce.
- **Automate à vapeur** (Ingénieur) : Invoqué pour peu de temps. Le rapide : petit, file au contact.
- **Automate guetteur** (Ingénieur) : Invoqué pour peu de temps. Le froid : grand et fin, tire de loin.
- **Automate cogneur** (Ingénieur) : Invoqué pour peu de temps. Le lourd : trapu, encaisse.
- **L'Esprit des vapeurs** (Alchimiste) : Apparaît avec les règles du charme : l'Alchimiste le garde sous son contrôle.
- **L'Écho de cuivre** (Crieur) : Apparaît avec les règles du charme, tenu par le chant du Crieur. Il flotte, c'est un objet.
- **Le Bison-mirage** (Guérisseur) : Invoqué en permanence, grosse bête qui encaisse devant le Guérisseur.
- **L'Esprit de saule** (Feu-Follet) : Invoqué en permanence, se bat aux côtés du Feu-Follet.
- **Le Masque flottant** (Sourcier) : Apparaît avec les règles du charme : le Sourcier le garde sous son contrôle.

## Les trois automates de l'Ingénieur
L'Ingénieur a trois familles de sorts, chacune avec son sort d'automate. Un modèle par sort :
- `familier-ingenieur-automate-cogneur.glb` : sort « Automate de remblai » (famille Blindage). Trapu, lourd, frappe fort.
- `familier-ingenieur-automate-guetteur.glb` : sort « Automate à glace » (famille Froid). Grand et fin, tire de loin.
- `familier-ingenieur-automate-vapeur.glb` : sort « Automate à vapeur » (famille Vapeur). Petit et rapide.

**Comment ils se lancent (décidé par Emmanuel le 29 déc.) :** ce sont des familiers, mais ils se lancent depuis le bouton de sorts Frapper, sur un ennemi. Pas de bouton Familier, pas d'ordres. Chaque appui en envoie un de plus, 16 au maximum. Ils ont de la vie, on peut les tuer. Ils disparaissent à la fin de leur durée (25 à 60 s selon le sort, voir roues-des-classes.json dans le zip du combat) ou quand leur cible meurt.

La vapeur blanche au-dessus des cheminées flotte, c'est voulu.

## Squelettes et animations
- Bipèdes (Spectre, Mannequin, Esprit des vapeurs, Esprit de saule, Masque flottant) : le squelette des persos (42 os, mêmes noms), sans animation dans le fichier. Ils jouent les animations des persos que tu as déjà.
- Bêtes et objets (Piège vivant, Bison-mirage, Écho de cuivre, 3 automates) : un squelette à eux (12 à 20 os), avec trois animations dans le fichier : `Idle`, `Walk`, `Attack` (24 images par seconde ; l'Écho à 30). La marche est jouée sur place : c'est le jeu qui les fait avancer. Les chiffres suivants sont l'allure où les pieds ne glissent pas avec l'animation à vitesse normale, pas la vitesse en jeu : Piège 0,33 m/s, Bison 0,35 m/s, automates 0,51 (vapeur), 0,60 (guetteur), 0,34 (cogneur) m/s. En jeu, ils doivent courir pour atteindre leur cible : accélère l'animation Walk. La vitesse exacte est celle du moteur.
- Contrôlé : aucune pièce qui flotte sans le vouloir, rien sous le sol, aucune face à l'envers.

## Ceux qui flottent
Le Spectre, l'Esprit des vapeurs et le Masque flottant n'ont pas de jambes : le bas de leur corps finit en fumée ou en voile. Avec les animations accroupies des persos (attaque basse), ce bas descend presque jusqu'au sol. Deux choix, à toi de voir : des animations à eux, ou les remonter de +0,08 m en jeu.

## Tailles en jeu (PROPOSÉ)
Les fichiers sont à la taille où nous les voyons à côté d'un perso (crâne des persos à 1,75 m). Proposition : les garder tels quels (facteur 1). Bipèdes autour de 1,8 à 1,95 m, automates 0,86 à 1,27 m, Piège 1,03 m, Écho 1,20 m, Bison 1,92 m aux cornes. Tu règles l'échelle comme pour les persos.

## Ce qui remplace ce que tu as déjà
| Sujet | Avant | Maintenant | À faire |
|---|---|---|---|
| Familiers | Aucun modèle de familier n'a été livré comme définitif. Les essais de décembre (squelette, loup, renard, molosse, taureau) ne sont plus d'actualité. | Ces 11 modèles. | Les brancher sur les sorts qui font apparaître un familier, pour les 9 classes. |
| Lien avec ta feuille de sorts | Les noms de sorts ci-dessus viennent de notre test de combat. | Même chose. | Si ta feuille a d'autres noms, à relier par toi. |
| Charme | Chez l'Alchimiste, le Crieur et le Sourcier, le sort contrôle une créature. | Ces trois classes ont aussi leur familier, qui apparaît avec les mêmes règles de contrôle (Emmanuel, 28 déc.). | Faire apparaître ce familier quand le sort réussit. |
