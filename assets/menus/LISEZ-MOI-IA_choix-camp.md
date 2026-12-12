# Écran « Choisis ton camp » : maquette validée (12 déc. 2026)

À destination de l'IA d'Aylic. Validé par Emmanuel le 12 déc. 2026.
C'est une **maquette** : elle montre le style et la disposition. L'habillage final sera découpé en pièces séparées (cadres, boutons, affiches) et livré plus tard. Pour l'instant, reproduis la disposition avec ce que tu as.

Fichiers :
- `choix-camp-maquette.png` : la cible.
- `choix-camp-avant.jpg` : l'écran actuel du jeu, pour comparer.

## Ce qui change par rapport à l'écran actuel

1. **Même style que l'écran de combat** : on est sur une table de poker de saloon (tapis vert, bord en bois, jetons, lampe à pétrole, verre), avec des panneaux en papier crème cloués et un gros bouton rouge en bois.
2. **Le titre passe en français** : « CHOISIS TON CAMP », sur une petite planche en haut à gauche. Le bouton menu (trois traits) est juste à sa gauche.
3. **Chaque maison est une carte qui devient une affiche de recrutement**. Un personnage de la faction montre le joueur du doigt, avec deux lignes de texte :
   - **La Compagnie** (bandeau bleu, logo bâtiment) : « La Compagnie a besoin de toi ! » / « Une solde chaque samedi. »
   - **Les Bannis** (bandeau rouge, logo flamme) : « Toi. Oui, toi. » / « Ici, personne ne te jugera. »
   - **The River** (bandeau vert, logo vagues) : « La terre t'appelle. » / « Viens la défendre. »
   La carte choisie est au centre, plus grande, avec un liseré doré. Les deux autres sont penchées derrière, de chaque côté, comme aujourd'hui.
4. **Panneau de droite** (papier crème) pour la maison choisie :
   - le nom en gros ;
   - l'accroche entre guillemets. Pour La Compagnie : « L'ordre, le progrès et un salaire chaque samedi. » (l'image écrit « progrés » par erreur, le bon texte prend un è) ;
   - un petit dessin de la ville de la maison ;
   - « PEUPLES » puis une pastille par race. Pour La Compagnie : Humains, Les Gros-Bras, Les Gris, Les Notables ;
   - le nombre de classes et le compte par rôle, avec une icône par rôle : bouclier = tank, épées croisées = dégâts, croix verte = soin, clairon = soutien. Pour La Compagnie : 12 classes, 2 tanks, 7 dégâts, 2 soins, 1 soutien.
5. **Gros bouton rouge en bois** en bas à droite : « REJOINDRE LA COMPAGNIE » (le nom suit la maison choisie).

## Les textes des 3 maisons

Prends les noms, les races et les rôles des classes dans `correspondance-noms.json` (onglet « Lore et nouveaux noms » de ta page). Ne recopie pas les comptes de l'image à la main : calcule-les depuis le fichier. Pour La Compagnie, tu dois retrouver 2 / 7 / 2 / 1.

## Contraintes

- Doit rester lisible sur **iPhone SE** (667 × 375 en paysage). Les phrases des affiches sont courtes exprès.
- L'écran de création du personnage suivra dans le même style, une fois validé par Emmanuel.
