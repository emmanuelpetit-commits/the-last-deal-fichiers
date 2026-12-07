# Choisir les musiques (page à partager)

Page publique : https://emmanuelpetit-commits.github.io/the-last-deal-fichiers/musique/

- Les extraits sont lus directement depuis les aperçus Epidemic Sound (aucun fichier audio dans le dépôt).
- `musique.json` : les cases (slots), les pistes proposées, les choix de chacun (`choix`), le numéro de tour (`tour`) et `vote` (true = on ne montre que les pistes choisies par quelqu'un, pour le revote).
- Pour ajouter les choix d'une personne : ajouter `{"qui": "Prénom", "choix": {...}}` dans `choix` (le texte collé dans Discord contient une ligne CODE: en base64 avec ces données).
- Pour un nouveau tour : augmenter `tour` (les choix gardés sur les téléphones sont remis à zéro si `vote` est true).
- `montrer` : false = on ne montre les choix de personne (pour ne pas influencer). Les choix déjà faits ne sont PAS dans le fichier public tant que montrer est false (ils sont gardés côté Claude).
- Enregistrement (demande d'Emmanuel du 7 déc. 16:50) : chaque choix part tout seul dans le Google Sheet « The Last Deal · Choix des musiques (réponses) » par le script `le backend Google du projet (script privé)` (Apps Script du Sheet, Application Web). Mettre l'URL /exec dans `envoi` de musique.json. Tant que `envoi` est vide, la page propose la copie pour Discord. Lien admin en bas = `admin`.
