// « Où on en est » : les vraies tâches du Western v2, par personne. Mis à jour à la main à chaque changement.
// [id, qui, tâche, statut, détail] ; CHOIX[id] = boutons de résolution (sinon bouton « Fait ») ; statut : a_decider | a_faire | en_cours | en_pause | a_tester | fait
window.ETAT_W = {
  maj: "2026-12-14T23:10:00Z",
  badge: "13 tâches ouvertes",
  qui: {emmanuel: "Emmanuel décide", claude: "Claude fabrique", aylic: "Aylic teste"},
  items: [
    ["veilleur", "emmanuel", "Trancher le doublon « Veilleur »", "fait", "Tranché le 11 déc. : la classe devient Le Protecteur (partout : noms, correspondances, Discord, Trello)."],
    ["races-figees", "emmanuel", "Figer la liste des races", "a_decider", "Les 12 noms sont validés et les visuels de classe avancent déjà sur ces 12 races. Dis si la liste est définitive."],
    ["cornes-bois", "emmanuel", "Qui porte des cornes ou des bois ?", "fait", "Tranché le 11 déc. (corrigé à minuit) : seule la race Les Cerfs porte des bois. Pas de cornes ni de bois pour Les Gros-Bras ni pour Les Veilleurs."],
    ["synty-fichiers", "emmanuel", "Mettre les 2 gros fichiers du pack Western sur le Drive", "fait", "Le zip (46 Mo) et le unitypackage (131 Mo) sont dans le dossier « Synty POLYGON Western »."],
    ["gueules-noires-nain", "claude", "Refaire Les Gueules-Noires sur la base du Nain", "fait", "Fait avec le visuel Cogneur · Les Gueules-Noires (validé le 12 déc.)."],
    ["onze-races", "claude", "Faire les visuels de classe de toutes les races", "fait", "Les 89 visuels du 12 déc. sont livrés. Ils ne sont plus la référence finale : voir la nouvelle direction des maisons."],
    ["nouvelle-direction", "claude", "Nouvelle direction des 3 maisons, puis la 3D classe par classe", "en_cours", "14 déc. : dessins The River (alliance de peuples de la rivière) et Les Bannis (mineur, bagnards, médecins, saloon, sombrero) choisis par Emmanuel, La Compagnie en cavalerie. Premier modèle 3D : le Gardien du Gué v7, à tester par Aylic."],
    ["hommes-ronces-cerfs", "claude", "Dessiner les versions homme des Ronces et des Cerfs", "fait", "Chaque visuel de classe a maintenant un homme et une femme (ex. Gardien du Gué · Les Ronces)."],
    ["planche-races", "claude", "Corriger la planche des races", "a_faire", "L'humaine de The River apparaît en double chez les hommes."],
    ["tailles-races", "claude", "Recaler les tailles des races", "a_faire", "Tranché : Les Gros-Bras font 2,17 m (fichiers pour le code corrigés le 12 déc.). Reste à vérifier l'échelle des modèles quand les squelettes arriveront."],
    ["decor", "claude", "Lancer le décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert."],
    ["noms-ia", "aylic", "Donner le LISEZ-MOI des nouveaux noms à ton IA", "a_faire", "Avant de brancher les visuels de classe : les noms des maisons, races et classes ont changé. Bouton rouge en haut de l'onglet Western v2."],
    ["roues-classes", "aylic", "Brancher les roues des 33 classes", "a_faire", "Validées par Emmanuel le 12 déc. Onglet « Roues des classes » : donne le LISEZ-MOI à ton IA, puis le JSON (boutons, sorts par rang, coups d'arme, opportunités, capacités de royaume)."],
    ["ecran-combat", "aylic", "Construire l'écran de combat de référence", "a_faire", "Validé par Emmanuel le 12 déc. Version 2 (icônes « avis de recherche », furtif, garde des tanks). Onglet « Écran de combat » : LISEZ-MOI v2 pour ton IA + 2 images. Remplace la v1."],
    ["persos-blender-1", "aylic", "Tester les 6 persos construits dans Blender (essai 1)", "a_tester", "Nouveau le 14 déc., ta méthode : Gardien du Gué Les Cerfs, Duelliste Gros-Bras et Humains, homme et femme, 2 344 à 2 790 triangles, nuancier du kit, une case par face. Fichiers dans le Drive privé et #livraisons (pas sur la page). Dis : tête à 1,75 ou hauteur du kit, et envoie tes captures une fois le squelette attaché."],
    ["gardien-v7", "aylic", "Tester le Gardien du Gué v7 dans le jeu", "a_tester", "Nouveau le 14 déc. En haut de l'onglet Western v2 : 1,95 m, 2 000 triangles, couleurs dans une petite image à 17 teintes à plat. Dis s'il tourne, si le rendu te va, ce qu'il te faut pour l'animer, et si ton moteur accepte une image de couleurs à plat au lieu d'une couleur par face (et environ 5 000 triangles si besoin)."],
    ["menus-paper", "aylic", "Construire les menus à partir de Paper", "a_faire", "Validés par Emmanuel le 12 déc. Onglets « Menus » et « Interface dans Paper » : maquette cliquable de 64 écrans, chat et Ma Bande compris."],
    ["cuirassier-humains", "aylic", "Tester les 89 visuels de classe du 12 déc. en foule", "a_tester", "Ancienne direction : les tenues vont changer, mais les 178 modèles (2 000 triangles, sans arme, pose T) restent utiles pour mesurer le moteur. Dis s'ils chargent bien."],
    ["test-aylic", "aylic", "Tester le poids en foule dans ton moteur", "a_tester", "Combien d'images par seconde sur téléphone avec une grosse foule de visuels de classe (environ 2 000 triangles chacun) ? Réponds dans #classes."]
  ]
};
// Boutons de résolution d'Emmanuel. Une réponse = une ligne dans l'onglet « decisions » du tableur caché.
// "classes" = liste déroulante des 33 classes (window.CLASSES).
window.ETAT_W.choix = {
  "veilleur": ["La classe devient Le Protecteur", "Garder Veilleur", "Autre nom (écris-le en commentaire)"],
  "races-figees": ["Je fige la liste des 12 races", ["Pas encore, des races vont changer", "cours"]],
  "cornes-bois": ["Cornes ET bois", "Cornes seulement (Gros-Bras)", "Bois seulement (Cerfs)", "Ni cornes ni bois"]
};
