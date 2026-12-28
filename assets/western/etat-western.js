// « Où on en est » : les vraies tâches du Western v2, par personne. Mis à jour à la main à chaque changement.
// [id, qui, tâche, statut, détail] ; CHOIX[id] = boutons de résolution (sinon bouton « Fait ») ; statut : a_decider | a_faire | en_cours | en_pause | a_tester | fait
window.ETAT_W = {
  maj: "2026-12-25T16:10:00Z",
  badge: "10 tâches ouvertes",
  qui: {emmanuel: "Emmanuel décide", claude: "Claude fabrique", aylic: "Aylic teste"},
  items: [
    ["veilleur", "emmanuel", "Trancher le doublon « Veilleur »", "fait", "Tranché le 11 déc. : la classe devient Le Protecteur."],
    ["races-figees", "emmanuel", "Figer la liste des races", "a_decider", "Les 12 noms sont validés et les 178 persos 3D sont faits sur ces races. Dis si la liste est définitive."],
    ["cornes-bois", "emmanuel", "Qui porte des cornes ou des bois ?", "fait", "Seuls Les Cerfs ont des bois. Les Fourneaux gardent leurs cornes."],
    ["synty-fichiers", "emmanuel", "Mettre les 2 gros fichiers du pack Western sur le Drive", "fait", "Dans le dossier « Synty POLYGON Western »."],
    ["persos-3d", "claude", "Faire les 178 persos en 3D d'après les dessins validés", "fait", "Nouvelle livraison le 28 déc. : 178 persos sur les nouveaux peuples (3 factions, 12 peuples, 33 classes), qui remplacent tous les anciens. Onglet « Dessins et 3D des persos » : dessin d'inspiration, dessin en T, 3D qui tourne, téléchargement par perso, classe, peuple ou faction (Drive privé)."],
    ["persos-retouches", "claude", "Une tenue par classe pour tous les peuples", "fait", "Appliqué aux 178 persos du 28 déc. : même tenue pour tous les peuples d'une classe, haut-de-forme des lynx et chapeau en carapace des tortues. Détails dans le LISEZ-MOI de l'onglet."],
    ["persos-aylic", "aylic", "Mettre les 178 persos 3D dans le jeu, en urgence, et faire tes retours", "a_tester", "Donne d'abord le LISEZ-MOI de l'onglet « Dessins et 3D des persos » à ton IA. Une question y attend ta réponse : garder le chapeau des lynx et des tortues sous l'armure ? Un souci : bouton « Faire un retour » de l'onglet, ou #tech sur Discord."],
    ["combat", "aylic", "Brancher le système de combat", "a_faire", "Onglet « Combat et roues », dans l'ordre : la note du 25 déc., le guide complet, les icônes. 6 familles de boutons, 9 sorts au plus par bouton (deux rangées), recharge en camembert sans chiffre, temps d'incantation en secondes entières, ciblage au pouce droit (le barillet), couleurs des rôles : bleu soin, gris tank, orange dégâts, violet soutien."],
    ["combat-suite", "claude", "Préparer la suite du combat : icônes toutes différentes et barillet", "en_cours", "Une icône différente pour chaque sort d'un même bouton, gros boutons « pastille » (le sort en grand, le signe de la famille dans un petit rond dessous). Arrive après la relecture d'Emmanuel."],
    ["ecran-combat", "aylic", "Écran de combat du 12 déc.", "fait", "Remplacé par l'onglet « Combat et roues ». Seul le menu de garde des tanks reste valable."],
    ["forts", "aylic", "Reproduire le Fort River n°1 dans le jeu", "a_faire", "Onglet « Les forts » : modèle à reproduire à l'identique (plan, hauteurs, style). C'est le 1er fort sur 7 de The River."],
    ["forts-suite", "claude", "Faire les autres forts et les tours de guet", "a_faire", "7 forts et 28 tours de guet par maison. Fait : 1 fort sur 21."],
    ["menus-paper", "aylic", "Construire les menus à partir de Paper", "a_faire", "Onglets « Menus » et « Interface dans Paper ». Mis à jour le 25 déc. : 9 places par bouton dans Raccourcis et nouvelles couleurs des rôles. Les fiches de classe redessinées à ces couleurs arrivent."],
    ["musiques", "aylic", "Mettre les sons principaux des 3 maisons sur la page d'accueil du jeu", "a_faire", "Onglet « Musiques » (fichiers dans le Drive, licence Epidemic Sound)."],
    ["noms-ia", "aylic", "Donner le LISEZ-MOI des nouveaux noms à ton IA", "a_faire", "Onglet « Lore et nouveaux noms »."],
    ["decor", "claude", "Lancer le décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert."],
    ["tailles-races", "claude", "Recaler les tailles des races", "fait", "Le jeu applique la taille de chaque race (règle d'Aylic du 14 déc.)."]
  ]
};
// Boutons de résolution d'Emmanuel. Une réponse = une ligne dans l'onglet « decisions » du tableur caché.
// "classes" = liste déroulante des 33 classes (window.CLASSES).
window.ETAT_W.choix = {
  "races-figees": ["Je fige la liste des 12 races", ["Pas encore, des races vont changer", "cours"]]
};
