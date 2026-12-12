// « Où on en est » : les vraies tâches du Western v2, par personne. Mis à jour à la main à chaque changement.
// [id, qui, tâche, statut, détail] ; CHOIX[id] = boutons de résolution (sinon bouton « Fait ») ; statut : a_decider | a_faire | en_cours | en_pause | a_tester | fait
window.ETAT_W = {
  maj: "2026-12-12T02:45:00Z",
  badge: "10 tâches ouvertes",
  qui: {emmanuel: "Emmanuel décide", claude: "Claude fabrique", aylic: "Aylic teste"},
  items: [
    ["veilleur", "emmanuel", "Trancher le doublon « Veilleur »", "fait", "Tranché le 11 déc. : la classe devient Le Protecteur (partout : noms, correspondances, Discord, Trello)."],
    ["races-figees", "emmanuel", "Figer la liste des races", "a_decider", "Les 12 noms sont validés et les visuels de classe avancent déjà sur ces 12 races. Dis si la liste est définitive."],
    ["cornes-bois", "emmanuel", "Qui porte des cornes ou des bois ?", "fait", "Tranché le 11 déc. (corrigé à minuit) : seule la race Les Cerfs porte des bois. Pas de cornes ni de bois pour Les Gros-Bras ni pour Les Veilleurs."],
    ["synty-fichiers", "emmanuel", "Mettre les 2 gros fichiers du pack Western sur le Drive", "fait", "Le zip (46 Mo) et le unitypackage (131 Mo) sont dans le dossier « Synty POLYGON Western »."],
    ["gueules-noires-nain", "claude", "Refaire Les Gueules-Noires sur la base du Nain", "fait", "Fait avec le visuel Cogneur · Les Gueules-Noires (validé le 12 déc.). L'ancien essai Sasquatch trappeur est archivé."],
    ["onze-races", "claude", "Faire les visuels de classe de toutes les races", "en_cours", "12 visuels validés et livrés (homme et femme, sans arme). Les autres dessins validés passent en 3D dans l'usine des visuels de classe, un par un."],
    ["hommes-ronces-cerfs", "claude", "Dessiner les versions homme des Ronces et des Cerfs", "fait", "Chaque visuel de classe a maintenant un homme et une femme (ex. Gardien du Gué · Les Ronces)."],
    ["planche-races", "claude", "Corriger la planche des races", "a_faire", "L'humaine de The River apparaît en double chez les hommes."],
    ["tailles-races", "claude", "Recaler les tailles des races", "a_faire", "Tranché : Les Gros-Bras font 2,17 m (fichiers pour le code corrigés le 12 déc.). Reste à vérifier l'échelle des modèles quand les squelettes arriveront."],
    ["decor", "claude", "Lancer le décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert."],
    ["noms-ia", "aylic", "Donner le LISEZ-MOI des nouveaux noms à ton IA", "a_faire", "Avant de brancher les visuels de classe : les noms des maisons, races et classes ont changé. Bouton rouge en haut de l'onglet Western v2."],
    ["roues-classes", "aylic", "Brancher les roues des 33 classes", "a_faire", "Validées par Emmanuel le 12 déc. Onglet « Roues des classes » : donne le LISEZ-MOI à ton IA, puis le JSON (boutons, sorts par rang, coups d'arme, opportunités, capacités de royaume)."],
    ["ecran-combat", "aylic", "Construire l'écran de combat de référence", "a_faire", "Validé par Emmanuel le 12 déc. Onglet « Écran de combat » : LISEZ-MOI pour ton IA + image habillée + gabarit 667 × 375. Les icônes des boutons vont encore changer (jeu western à venir)."],
    ["cuirassier-humains", "aylic", "Récupérer les 12 visuels de classe (homme et femme)", "a_tester", "Validés par Emmanuel le 11 et le 12 déc. Onglet Western v2 : Cuirassier x4, Porte-Étendard, Gardien du Gué x3, Cogneur x4. 24 modèles sans arme, en pose T, sans squelette. Dis s'ils chargent bien dans ton moteur."],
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
