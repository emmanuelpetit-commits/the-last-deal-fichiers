# Écran de combat de référence, version 2 (validée par Emmanuel le 12 déc. 2026)

> **⛔ Remplacé pour le combat par l'onglet « Combat et roues » de la page (guide et note du 25 déc.)** : 9 sorts au plus par bouton, 6 familles de boutons, Sprint et Saut en haut à droite, barres couchées au-dessus de la cible, nouvelles couleurs. **Seul le menu de garde des tanks reste valable ici.**


À donner à ton IA avant de coder l'interface de combat sur téléphone. **Cette version remplace la version 1** : si ton IA a déjà la v1, dis-lui que tout ce qui suit prime.

## Fichiers
- `ecran-combat-reference-v2.png` : LA référence. L'écran le plus chargé possible, montré en état caché (furtif). Papier crème, boutons ronds en bois, icônes « avis de recherche ».
- `ecran-combat-garde-tank.png` : ne sert QUE pour le petit menu de garde des tanks (sur la ligne de Bob). Le reste de cette image est l'ancienne disposition : ignore-le.
- Tout doit tenir et rester jouable sur 667 × 375 points (iPhone SE couché). Si c'est lisible là, c'est lisible partout.

## Ce qui a changé depuis la v1
1. **Icônes** : jeu « avis de recherche » (gravure western dans un disque de couleur). Les couleurs des boutons ne changent pas.
2. **Plus de gros bouton Familier** dans les actions. Un petit rond doré au bout de la ligne du familier sert à « Buffer mon groupe » ou à « Rappeler mon familier ». Il reste petit tant que tout va bien. Il grossit et clignote seulement quand il faut relancer (un buff a sauté, le familier est mort ou pas appelé). Les ordres du familier passent par sa ligne, pas par la roue.
3. **Boutons d'action** : Frapper est le gros bouton dans le coin bas droit, et les 4 autres l'entourent en arc, à portée de pouce. **Attention** : sur l'image, les 4 boutons autour sont dessinés trop petits. Dans le jeu, ils gardent une grande taille (comme Frapper ou presque).
4. **Cible** : une seule ligne fine en bas au centre, avec le nom (ou « Inconnu »), UNE barre de vie et les états négatifs avec leur temps. La barre violette d'incantation n'apparaît que quand la cible incante. Pas de portrait.
5. **Rôle des membres du groupe** : un petit carré de couleur avec un logo, sans mot, devant chaque nom. Bleu + bouclier = tank, vert + croix = soin, doré + clairon = soutien, rouge + lames = dégâts. Ce sont les mêmes couleurs que les boutons. La place gagnée sert aux buffs et aux debuffs.
6. **3 petits boutons en arc au-dessus du joystick** : Sprint (cheval), Se cacher (chapeau rabattu, seulement pour les classes furtives) et Cibler.
7. **Caché (furtif)** : le bouton Se cacher s'allume en violet. Les bords de l'écran passent en violet, mon perso devient à moitié transparent et un badge « FURTIF » s'affiche en haut au centre. Un allié caché a l'icône 👻 sur sa ligne de groupe. On ne sprinte pas caché, et la première attaque fait sortir de l'ombre.
8. **Garde des tanks** : un tank touche un allié dans la liste du groupe, et un petit menu s'ouvre à côté de sa ligne avec trois choix. **Garder** bloque des coups à sa place, **Intercepter** prend un coup à sa place, **Protéger** attire les ennemis sur soi. Il n'y a pas de gros bouton pour ça. L'allié gardé porte l'icône de garde 🤝 ou d'interception 🧱 sur sa ligne, et moi aussi si quelqu'un me garde.

## Ce qui ne change pas (v1)
- **Groupe** en haut à gauche, sous le menu. Je ne suis PAS dans la liste. Buffs à gauche de chaque barre, debuffs à droite. Un mort est grisé avec 💀. Celui que je cible a un cadre doré.
- **Mes barres debout** à gauche, sous le familier : vie (rouge), mana (bleue), endurance (jaune). Mes états sont juste en dessous.
- **Potions** collées au bout de ma barre de vie (rouge) et de ma barre de mana (bleue). Un appui = boire. Le chiffre dit combien il en reste, l'ombre qui tourne montre la recharge.
- **Mon incantation** : une barre orange au-dessus de la ligne de cible, avec le nom du sort. Emmanuel tient à la voir.
- **Mission** dans le coin haut droit.

## Place prise (mesurée sur la v1 à 667 × 375, ordre de grandeur)
| Bloc | % écran |
|---|---|
| Groupe (7 autres, 2 colonnes) | ~5 % (un peu moins en v2 sans les mots) |
| Familier | ~1 % |
| Mes barres debout + potions | ~2,6 % |
| Ligne de cible | ~2 % (plus fine qu'en v1) |
| Mon incantation | ~0,8 % |
Total hors boutons ronds : environ 13 à 15 %. Le centre reste libre pour voir le combat.

## Légende des états (icônes provisoires)
- Négatifs : 💤 hébété (ne bouge plus, cassé par un coup), 💫 étourdi, ⛓️ enraciné, 🐌 ralenti, ☠️ poison ou dégâts dans le temps.
- Positifs : 🛡️ protégé, 👻 caché, 🤝 gardé, 🧱 intercepté, 💪 renforcé, 👟 rapide.
- Les autres états des sorts (silence, maladie, vue brouillée, immunité après un « hébété ») prennent la même place, avec la même règle : négatif en gros, positif en petit.

## Liens avec le reste
- Le contenu des boutons par classe est dans l'onglet « Roues des classes » (ROUES-DES-CLASSES.md).
- Les noms des classes et des races sont dans LISEZ-MOI-IA_nouveaux-noms.md (onglet Western v2).
