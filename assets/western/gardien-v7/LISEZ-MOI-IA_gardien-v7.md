# LISEZ-MOI pour l'IA d'Aylic : Gardien du Gué v7 (id gardien:v7)

Statut : **essai à tester dans le jeu**, pas une version finale. Ne pas remplacer en masse les visuels de classe existants avec ce fichier.

## Identité
- Maison : The River (id_code de maison inchangé, voir LISEZ-MOI-IA_nouveaux-noms.md).
- Classe : Gardien du Gué (rôle tank).
- Race : Humains, homme.
- Fichier : `gardien-du-gue_humains_v7_2000tri.glb`.

## Format
- glTF binaire (.glb), un seul maillage, un seul matériau, 2 000 triangles.
- Unités : mètres, axe Y vers le haut (glTF standard). Hauteur totale 1,95 m avec le chapeau. Origine au sol, centrée entre les pieds.
- Couleur : texture de base (baseColor) avec 17 couleurs unies, sans dégradé. Pas de normal map, pas de rugosité. À afficher en matériau non éclairé ou en lambert simple, filtrage « nearest » conseillé pour garder les aplats nets.
- Pose : en T, bras légèrement descendus, mains fermées (poings).
- Pas de squelette, pas d'animation, pas d'arme. Les armes restent des objets séparés accrochés à l'os de la main.

## Cotes (à comparer au guide d'Aylic, homme)
- Envergure 2,05 m, bras 1,36 m, écart des pieds 34 cm, entrejambe 0,81 m (guide 0,85).

## Écarts connus par rapport aux consignes d'Aylic
- Couleurs en texture UV au lieu d'une couleur par face.
- Écailles d'armure peintes, pas en volume.
- Mains en poings, doigts non séparés.

## Ce qu'il faut renvoyer à Emmanuel
- Chargement et performance en foule (images par seconde, nombre de persos affichés).
- Avis sur le rendu.
- Besoins pour l'animation (squelette attendu, pose de référence, format).
- Réponse à la question : texture de couleurs à plat acceptée ou non, plafond de triangles accepté.
