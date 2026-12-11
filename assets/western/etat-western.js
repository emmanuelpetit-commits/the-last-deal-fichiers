// « Où on en est » : les vraies tâches du Western v2, par personne. Mis à jour à la main à chaque changement.
// [id, qui, tâche, statut, détail] ; CHOIX[id] = boutons de résolution (sinon bouton « Fait ») ; statut : a_decider | a_faire | en_cours | en_pause | a_tester | fait
window.ETAT_W = {
  maj: "2026-12-11T23:53:00Z",
  badge: "9 tâches ouvertes",
  qui: {emmanuel: "Emmanuel décide", claude: "Claude fabrique", aylic: "Aylic teste"},
  items: [
    ["veilleur", "emmanuel", "Trancher le doublon « Veilleur »", "fait", "Tranché le 11 déc. : la classe devient Le Protecteur (partout : noms, correspondances, Discord, Trello)."],
    ["races-figees", "emmanuel", "Figer la liste des races", "a_decider", "Une fois figée, Claude lance la 3D des 11 autres races."],
    ["cornes-bois", "emmanuel", "Qui porte des cornes ou des bois ?", "fait", "Tranché le 11 déc. (corrigé à minuit) : seule la race Les Cerfs porte des bois. Pas de cornes ni de bois pour Les Gros-Bras ni pour Les Veilleurs."],
    ["synty-fichiers", "emmanuel", "Mettre les 2 gros fichiers du pack Western sur le Drive", "fait", "Le zip (46 Mo) et le unitypackage (131 Mo) sont dans le dossier « Synty POLYGON Western »."],
    ["gueules-noires-nain", "claude", "Refaire Les Gueules-Noires en 3D jeu sur la base du Nain", "a_faire", "Environ 2 000 triangles, squelette et animations, puis contrôle sous 8 angles avant de te le montrer."],
    ["onze-races", "claude", "Faire les 11 autres races avec la même méthode", "a_faire", "Une race à la fois, après la liste figée, chacune validée par Emmanuel avant d\'arriver dans l\'onglet Western v2."],
    ["hommes-ronces-cerfs", "claude", "Dessiner les versions homme des Ronces et des Cerfs", "a_faire", "Il n'y a que les femmes pour l'instant."],
    ["planche-races", "claude", "Corriger la planche des races", "a_faire", "L'humaine de The River apparaît en double chez les hommes."],
    ["tailles-races", "claude", "Recaler les tailles des races", "a_faire", "Suivre le tableau validé (Gros-Bras 2,17 m, etc.) dans les modèles et dans les fichiers pour le code."],
    ["decor", "claude", "Lancer le décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert."],
    ["cuirassier-humains", "aylic", "Récupérer les Cuirassiers de La Compagnie : Humains, Gros-Bras, Notables (homme et femme)", "a_tester", "Validés par Emmanuel le 11 et le 12 déc. Onglet Western v2 : 6 modèles sans arme, en pose T, sans squelette. Dis s'ils chargent bien dans ton moteur."],
    ["test-aylic", "aylic", "Tester le modèle animé dans ton moteur", "a_tester", "Est-ce qu'il charge et s'anime ? Combien d'images par seconde sur téléphone avec une grosse foule ? Réponds dans #races-en-cours-de-choix."]
  ]
};
// Boutons de résolution d'Emmanuel. Une réponse = une ligne dans l'onglet « decisions » du tableur caché.
// "classes" = liste déroulante des 33 classes (window.CLASSES).
window.ETAT_W.choix = {
  "veilleur": ["La classe devient Le Protecteur", "Garder Veilleur", "Autre nom (écris-le en commentaire)"],
  "races-figees": ["Je fige la liste des 12 races", ["Pas encore, des races vont changer", "cours"]],
  "cornes-bois": ["Cornes ET bois", "Cornes seulement (Gros-Bras)", "Bois seulement (Cerfs)", "Ni cornes ni bois"]
};
