// « Où on en est » : les vraies tâches du Western v2, par personne. Mis à jour à la main à chaque changement.
// [id, qui, tâche, statut, détail] ; CHOIX[id] = boutons de résolution (sinon bouton « Fait ») ; statut : a_decider | a_faire | en_cours | en_pause | a_tester | fait
window.ETAT_W = {
  maj: "2026-12-11T21:45:00Z",
  badge: "13 tâches ouvertes",
  qui: {emmanuel: "Emmanuel décide", claude: "Claude fabrique", aylic: "Aylic teste"},
  items: [
    ["veilleur", "emmanuel", "Trancher le doublon « Veilleur »", "a_decider", "La classe Veilleur (The River) et la race Les Veilleurs ont le même nom. Proposition : la classe devient Le Protecteur."],
    ["races-figees", "emmanuel", "Figer la liste des races", "a_decider", "Tant qu'elle n'est pas figée, les héros par classe restent en pause."],
    ["armures-visuel", "emmanuel", "Choisir le visuel des armures", "a_decider", "Peinture qui change à chaque palier, ou peinture plus une tenue spéciale au palier épique."],
    ["cornes-bois", "emmanuel", "Cornes pour les Gros-Bras, bois pour les Veilleurs ?", "a_decider", "Oui ou non pour chacun, avant de lancer leur 3D."],
    ["classe-apres-cuirassier", "emmanuel", "Choisir la classe à faire après le Cuirassier (héros par classe)", "en_pause", "Attend que la liste des races soit figée."],
    ["synty-fichiers", "emmanuel", "Mettre les 2 gros fichiers du pack Western sur le Drive", "fait", "Le zip (46 Mo) et le unitypackage (131 Mo) sont dans le dossier « Synty POLYGON Western »."],
    ["gueules-noires-nain", "claude", "Refaire Les Gueules-Noires en 3D jeu sur la base du Nain", "a_faire", "Environ 2 000 triangles, squelette et animations, puis contrôle sous 8 angles avant de te le montrer."],
    ["onze-races", "claude", "Faire les 11 autres races avec la même méthode", "a_faire", "Une race à la fois, chacune validée par Emmanuel avant d'arriver dans l'onglet Western v2."],
    ["hommes-ronces-cerfs", "claude", "Dessiner les versions homme des Ronces et des Cerfs", "a_faire", "Il n'y a que les femmes pour l'instant."],
    ["planche-races", "claude", "Corriger la planche des races", "a_faire", "L'humaine de The River apparaît en double chez les hommes."],
    ["tailles-races", "claude", "Recaler les tailles des races", "a_faire", "Suivre le tableau validé (Gros-Bras 2,17 m, etc.) dans les modèles et dans les fichiers pour le code."],
    ["usine-design", "claude", "Reprendre l'usine à design (héros par classe)", "en_pause", "Reprend dès que la liste des races est figée."],
    ["decor", "claude", "Lancer le décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert."],
    ["test-aylic", "aylic", "Tester le modèle animé dans ton moteur", "a_tester", "Est-ce qu'il charge et s'anime ? Combien d'images par seconde sur téléphone avec une grosse foule ? Réponds dans #races-en-cours-de-choix."]
  ]
};
// Boutons de résolution d'Emmanuel. Une réponse = une ligne dans l'onglet « decisions » du tableur caché.
// "classes" = liste déroulante des 33 classes (window.CLASSES).
window.ETAT_W.choix = {
  "veilleur": ["La classe devient Le Protecteur", "Garder Veilleur", "Autre nom (écris-le en commentaire)"],
  "races-figees": ["Je fige la liste des 12 races", "Pas encore, des races vont changer"],
  "armures-visuel": ["Peinture qui change à chaque palier", "Peinture + tenue spéciale au palier épique"],
  "cornes-bois": ["Cornes ET bois", "Cornes seulement (Gros-Bras)", "Bois seulement (Veilleurs)", "Ni cornes ni bois"],
  "classe-apres-cuirassier": "classes"
};
