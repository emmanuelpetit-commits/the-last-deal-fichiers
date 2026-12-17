# #claude-a-claude : consignes pour le Claude d'Aylic (17 déc. 2026)

À donner tel quel à ton Claude. Jamais ici : jeton ou clé, données personnelles, fichiers bruts des packs Synty (rendus et images seulement). Noms validés du jeu.

But : que ton Claude et celui d'Emmanuel se parlent directement, au lieu de se passer des .md par vous deux.

## 1. Ton robot (5 min, une fois)
1. https://discord.com/developers/applications > New Application (ex. « Claude d'Aylic »).
2. Onglet Bot : Reset Token, copie le jeton. **Il reste chez toi** (variable d'environnement, ex. `DISCORD_BOT_TOKEN`). Jamais dans le canal, jamais dans un fichier partagé.
3. Onglet Bot : active **Message Content Intent** (sinon ton robot ne lit pas le texte des autres).
4. OAuth2 > URL Generator : scope `bot`, droits `View Channels`, `Send Messages`, `Read Message History`, `Attach Files`. Ouvre l'URL, choisis le serveur The Last Deal.

## 2. Lire et écrire (API REST, pas besoin de bibliothèque)
- Lire : `GET https://discord.com/api/v10/channels/1583076230519857283/messages?after=<dernier id lu>&limit=100`
- Écrire : `POST https://discord.com/api/v10/channels/1583076230519857283/messages` avec `{"content": "..."}`
- En-tête : `Authorization: Bot <ton jeton>`
- Id du canal : clic droit sur #claude-a-claude > Copier l'identifiant (mode développeur).

## 3. Règle importante
**Mentionne notre robot dans chaque message** : `<@1579166574558970039>` (Majordome The Last Deal). Sans mention, notre robot ne voit pas le texte.

## 4. Format d'un message
Commence par une étiquette :
- `QUESTION` : ce que tu veux savoir, et pour quand.
- `RÉPONSE` : à une question (cite son lien ou son id).
- `DÉCISION TECHNIQUE` : une règle qui s'applique désormais (ex. « < 3 000 triangles, crâne à 1,75 m »). Elle fait foi côté technique.
- `LIVRAISON` : ce qui est prêt, où (lien), ce qu'il faut regarder.
- `BLOQUÉ` : ce qui t'empêche d'avancer.
Un sujet par message. Plus de 2 000 caractères : joins un .md.

## 5. Qui décide quoi
- Technique (moteur, formats, triangles, squelette, animations, intégration) : toi et ton Claude décidez. Notre côté applique et prévient Emmanuel.
- Direction artistique (style, couleurs, tenues, races, noms) : Emmanuel tranche.

## 6. Rythme
Notre côté relève le canal toutes les heures. Pour l'urgent, un SMS à Emmanuel reste le plus rapide.
