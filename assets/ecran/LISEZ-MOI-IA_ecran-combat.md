# Écran de combat de référence (validé par Emmanuel le 12 déc. 2026)

À donner à ton IA avant de coder l'interface de combat sur téléphone.

## Fichiers
- `ecran-combat-reference.png` : l'écran le plus chargé possible, habillé (papier crème, boutons ronds en bois de couleur). C'est la cible visuelle.
- `ecran-combat-gabarit-667x375.png` : le même écran sorti du test de combat v13, à 667 × 375 points (iPhone SE couché ; image en 1334 × 750 pixels, écran Retina x2). C'est la cible de mise en page.
- Tout doit tenir et rester jouable sur 667 × 375. Si c'est lisible là, c'est lisible partout.

## Ce qui est validé
- Style : papier crème façon affiche, boutons ronds en bois avec un disque de couleur.
- Mes barres (vie, mana, endurance) sont **debout**, à gauche sous le groupe. Il n'y a pas de version couchée.
- Tous les blocs, leur place et les règles ci-dessous.

## Pas encore définitif
- **Les dessins des icônes d'action** (les symboles dans les boutons ronds) vont être remplacés par un jeu d'icônes western. Les couleurs des boutons restent. Le jeu choisi arrivera sur cette page avec un nouvel avertissement. En attendant, code les boutons pour que l'icône soit une simple image qu'on remplace.
- Les icônes d'état (emoji) sont provisoires. Leur place et leur taille sont validées.

## Disposition (de haut en bas, de gauche à droite)
| Bloc | Place | Taille mesurée sur 667 × 375 | % écran |
|---|---|---|---|
| Menu | coin haut gauche | | |
| Groupe (7 autres, 2 colonnes) | haut gauche, sous le menu | 232 × 55 | 5,1 % |
| Familier (barre, état, attaque, humeur) | sous le groupe | 111 × 20 | 0,9 % |
| Mes barres debout + potions | à gauche, sous le familier | 69 × 94 | 2,6 % |
| Mission | coin haut droit | | 1,8 % avec le menu |
| Mon incantation | barre orange au-dessus du cadre de cible | 110 × 18 | 0,8 % |
| Cadre de cible | bas au centre | 184 × 52 | 3,8 % |
| Joystick + 2 petits boutons | bas gauche | | |
| Roue d'actions (boutons ronds) | droite | | |

Total hors boutons ronds : environ 15 % de l'écran. Le centre reste libre pour voir le combat.

## Règles
1. **Groupe** : je ne suis PAS dans la liste (mes barres sont à part). Chaque membre : nom, barre de vie, **buffs à gauche de la barre, debuffs à droite**. Un mort est grisé avec 💀. Le membre que je cible a un cadre doré.
2. **Mes barres** : vie (rouge), mana (bleue), endurance (jaune), debout côte à côte, avec mes états juste en dessous (protégé, furtif, poison...).
3. **Potions** : collées au bout de ma barre de vie (potion rouge) et de ma barre de mana (potion bleue). Un appui = boire. Le chiffre = combien il en reste, l'ombre qui tourne = la recharge.
4. **Cadre de cible** : nom de la cible, ou « Inconnu » si on ne la connaît pas, et la distance. Sa vie, son incantation en violet. **Ses états négatifs en gros avec le temps restant** (ex. hébété 8 s, ralenti 4 s, poison), ses états positifs en petit à droite. **Pas de portrait.**
5. **Mon incantation** : barre orange au-dessus du cadre de cible, avec le nom du sort.

## Légende des états (icônes provisoires)
- Négatifs : 💤 hébété (ne bouge plus, cassé par un coup), 💫 étourdi, ⛓️ enraciné, 🐌 ralenti, ☠️ poison ou dégâts dans le temps.
- Positifs : 🛡️ protégé (bulle, ou un allié qui te garde), 👻 furtif, 💪 renforcé, 👟 rapide.
- D'autres états existent dans les sorts des classes (silence, maladie, vue brouillée, immunité après un « hébété »). Ils prennent la même place, avec la même règle (négatif en gros, positif en petit).

## Liens avec le reste
- Les boutons de la roue et leur contenu par classe : onglet « Roues des classes » (ROUES-DES-CLASSES.md).
- Les noms des classes et des races : LISEZ-MOI-IA_nouveaux-noms.md (onglet Western v2).
