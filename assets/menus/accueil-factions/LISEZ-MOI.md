# Accueil et choix du camp : nouvelles illustrations (16 déc. 2026)

Aylic, ton menu d'accueil et ton choix du camp sont validés tels quels par Emmanuel : la mise en page, les panneaux qui s'ouvrent, les titres, les boutons, les décors. On ne touche à rien de tout ça.

La seule chose qui change : l'image derrière. Aujourd'hui tu montres les personnages du kit de base. On te donne à la place 4 illustrations dessinées, avec les vrais peuples et les vraies classes du jeu.

Paper (vrais calques, 667×375) : https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/PaD

## Ce que tu gardes

- Ta structure : écran titre, puis 3 panneaux verticaux, puis un panneau ouvert et les 2 autres en bandes fines.
- Ton logo en bois « THE LAST DEAL ». Dans Paper, le titre est un simple texte posé là comme repère.
- Tes textes : noms, devises, « Rejoindre … », « Son histoire », « Touche l'écran pour jouer ».
- Tes particules (poussière, lucioles, braises) par-dessus l'image.

## Ce que tu changes

Tu remplaces la scène 3D de chaque écran par une image fixe.

| Écran | Image | Qui est dessus |
|---|---|---|
| Titre | `accueil.png` | De dos, un par faction : Cuirassier (Les Gros-Bras), Feu-Follet (Les Cerfs), Chasseur de primes (Humains) |
| La Compagnie | `compagnie.png` | Chirurgien (Humains), Cuirassier (Les Gros-Bras) au centre, L'Occultiste (Les Gris), Le Crieur (Humains) |
| The River | `river.png` | Le Feu-Follet (Les Cerfs), Le Protecteur (Les Veilleurs) au centre, Bûcheron (Les Ronces), Conteur (Humains) |
| Les Bannis | `bannis.png` | Le Gueulard (Les Fourneaux), Chasseur de primes (Humains) au centre, Le Doc (Les Gueules-Noires), La Mèche (Les Étincelles) |

Les 4 fichiers font 1344×752 (16:9). Si tu veux plus grand, dis-le, on les agrandit.

## Le point qui te fait gagner du temps

Une seule image par faction sert aux 3 états. Le chef est dessiné au centre exprès.

```css
.panneau { background-size: cover; }
.panneau.ouvert  { background-position: center; }
.panneau.reduit  { background-position: 50% center; }  /* 1/3 de l'écran */
.panneau.bande   { background-position: 50% center; }  /* bande de 54 px */
```

Réglage fin relevé dans Paper : 52 % pour La Compagnie et Les Bannis, 46 % pour The River.

Par-dessus l'image :

- Panneau ouvert ou réduit : `linear-gradient(180deg, rgba(18,12,8,0) 40%, rgba(18,12,8,.9) 100%)` pour que le texte du bas reste lisible.
- Bande fermée : un voile uni `rgba(18,12,8,.45)`.
- Écran titre : `linear-gradient(180deg, rgba(26,14,8,0) 55%, rgba(26,14,8,.75) 100%)`.

## Mesures relevées dans Paper (écran 667×375)

| Élément | Valeur |
|---|---|
| Séparation entre panneaux | 2 px, fond `#120C08` |
| Bande fermée | 54 px de large |
| Nom de faction, panneau ouvert | Alfa Slab One 40 px |
| Nom de faction, panneau réduit | Alfa Slab One 22 px, couleur `#F6E7CB` |
| Devise | Lora italique 13 px (12 px en réduit), `#E9DCC3` |
| Bouton Rejoindre | 44 px de haut, coins 4 px, texte Alfa Slab One 15 px `#1A120C` |
| Couleur La Compagnie | `#E3B341` |
| Couleur The River | `#6FD6B5` |
| Couleur Les Bannis | `#F47A3C` |
| Marge du bloc de texte | 28 px à gauche, 20 px en bas |

Les polices sont celles de Paper. Si les tiennes sont déjà en place, garde-les : l'important est l'image.

## Ce qu'on sait d'imparfait

- Le Gueulard des Bannis a de petites cornes sous son sombrero. La règle des cornes pour Les Fourneaux n'est pas tranchée.
- Le Protecteur de The River porte une armure d'écailles grises.
- Les personnages sont des dessins d'ambiance, pas les modèles du jeu. C'est voulu : ils donnent envie sans promettre un modèle exact.
- Vérifié sur des captures à 667×375 seulement, pas sur un vrai téléphone ni sur un écran plus large (19,5:9). Sur un écran plus large, `cover` rognera le haut et le bas.

## Pas encore prêt

Les menus du personnage (menu ≡, Mon perso, Sac, etc.) sont en cours de refonte dans ce même style. Ils ne sont pas validés : ne les code pas encore.
