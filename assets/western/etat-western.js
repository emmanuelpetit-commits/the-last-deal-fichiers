// « Où on en est » : les vraies tâches du Western v2, par personne. Mis à jour à la main à chaque changement.
// [id, qui, tâche, statut, détail] ; CHOIX[id] = boutons de résolution (sinon bouton « Fait ») ; statut : a_decider | a_faire | en_cours | en_pause | a_tester | fait
window.ETAT_W = {
  maj: "2026-12-15T20:55:00Z",
  badge: "11 tâches ouvertes",
  qui: {emmanuel: "Emmanuel décide", claude: "Claude fabrique", aylic: "Aylic teste"},
  items: [
    ["veilleur", "emmanuel", "Trancher le doublon « Veilleur »", "fait", "Tranché le 11 déc. : la classe devient Le Protecteur (partout : noms, correspondances, Discord, Trello)."],
    ["races-figees", "emmanuel", "Figer la liste des races", "a_decider", "Les 12 noms sont validés et les premiers persos Blender sont faits sur ces races. Dis si la liste est définitive."],
    ["cornes-bois", "emmanuel", "Qui porte des cornes ou des bois ?", "fait", "Tranché le 11 déc. (corrigé à minuit) : seule la race Les Cerfs porte des bois. Pas de cornes ni de bois pour Les Gros-Bras ni pour Les Veilleurs."],
    ["synty-fichiers", "emmanuel", "Mettre les 2 gros fichiers du pack Western sur le Drive", "fait", "Le zip (46 Mo) et le unitypackage (131 Mo) sont dans le dossier « Synty POLYGON Western »."],
    ["nouvelle-direction", "claude", "Construire les persos dans Blender avec les règles d'Aylic, classe par classe", "en_cours", "14 déc. : remise à zéro. Premiers persos faits avec ta méthode : Gardien du Gué · Les Cerfs et Le Duelliste (Gros-Bras et Humains), homme et femme. La suite attend ton retour sur ces essais."],
    ["tailles-races","claude","Recaler les tailles des races","fait","Plus à faire de notre côté : règle d'Aylic du 14 déc., tous les persos sont faits avec le crâne à 1,75 m et c'est le jeu qui applique la taille de chaque race."],
    ["decor", "claude", "Lancer le décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert."],
    ["noms-ia", "aylic", "Donner le LISEZ-MOI des nouveaux noms à ton IA", "a_faire", "Avant de brancher les persos : les noms des maisons, races et classes ont changé. Bouton rouge en haut de l'onglet Western v2."],
    ["roues-classes", "aylic", "Brancher les roues des 33 classes", "a_faire", "Validées par Emmanuel le 12 déc. Onglet « Roues des classes » : donne le LISEZ-MOI à ton IA, puis le JSON (boutons, sorts par rang, coups d'arme, opportunités, capacités de royaume)."],
    ["ecran-combat", "aylic", "Construire l'écran de combat de référence", "a_faire", "Validé par Emmanuel le 12 déc. Version 2 (icônes « avis de recherche », furtif, garde des tanks). Onglet « Écran de combat » : LISEZ-MOI v2 pour ton IA + 2 images. Remplace la v1."],
    ["musiques","aylic","Mettre les sons principaux des 3 maisons sur la page d'accueil du jeu","a_faire","Validés par Emmanuel le 15 déc. Onglet « Musiques » : écran titre, La Compagnie, The River, Les Bannis en tête, puis les 4 autres. Fichiers dans le Drive (licence Epidemic Sound)."],
["persos-blender-2","aylic","Tester Le Saboteur (Humains, Fourneaux, Gueules-Noires) et le Cogneur Étincelles femme (essai 2)","a_tester","Nouveau le 15 déc., validés en 3D par Emmanuel : 7 persos construits dans Blender avec ta méthode. Images dans l'onglet Western v2, .glb dans le Drive privé et #📦-livraisons."],
["persos-blender-1", "aylic", "Tester les 6 persos construits dans Blender (essai 1)", "a_tester", "Nouveau le 14 déc., ta méthode : Gardien du Gué Les Cerfs, Duelliste Gros-Bras et Humains, homme et femme, 2 320 à 2 792 triangles, nuancier du kit, une case par face. Fichiers dans le Drive privé et #livraisons (pas sur la page). Dis : tête à 1,75 ou hauteur du kit, et envoie tes captures une fois le squelette attaché."],
    ["menus-paper", "aylic", "Construire les menus à partir de Paper", "a_faire", "Validés par Emmanuel le 12 déc. Onglets « Menus » et « Interface dans Paper » : maquette cliquable de 64 écrans, chat et Ma Bande compris."],
    ["test-aylic", "aylic", "Tester le poids en foule dans ton moteur", "a_tester", "Combien d'images par seconde sur téléphone avec une grosse foule de persos Blender (environ 2 300 à 2 800 triangles chacun) ? Réponds dans #classes."]
  ]
};
// Boutons de résolution d'Emmanuel. Une réponse = une ligne dans l'onglet « decisions » du tableur caché.
// "classes" = liste déroulante des 33 classes (window.CLASSES).
window.ETAT_W.choix = {
  "veilleur": ["La classe devient Le Protecteur", "Garder Veilleur", "Autre nom (écris-le en commentaire)"],
  "races-figees": ["Je fige la liste des 12 races", ["Pas encore, des races vont changer", "cours"]],
  "cornes-bois": ["Cornes ET bois", "Cornes seulement (Gros-Bras)", "Bois seulement (Cerfs)", "Ni cornes ni bois"]
};
