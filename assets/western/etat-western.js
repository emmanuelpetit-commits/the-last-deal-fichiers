// État du Western v2 pour l'onglet « Où on en est » (mis à jour à la main à chaque validation). statut : valide | en_cours | a_refaire | a_trancher | a_faire | archive
window.ETAT_W = {
  maj: "2026-12-11T21:30:00Z",
  badge: "races en cours",
  items: [
    ["Direction : western, base packs Synty", "valide", "Décidé le 11 déc. Les packs achetés servent de base à l'apparence des races."],
    ["Noms des 3 maisons et des 12 races", "valide", "La Compagnie, The River, Les Bannis. Voir l'onglet Lore et nouveaux noms."],
    ["Lore des 3 maisons et des 12 races", "valide", "15 textes sur 15, validés sans retouche le 11 déc."],
    ["Noms des 33 classes", "valide", "Validés le 11 déc. Tableau ancien nom → nouveau nom pour ton code dans l'onglet Lore et nouveaux noms."],
    ["Classe « Veilleur » (The River)", "a_trancher", "Même nom que la race Les Veilleurs. Emmanuel doit trancher."],
    ["Visuels des 12 races", "en_cours", "Pas encore figés. Les modèles 3D arriveront race par race dans l'onglet Western v2."],
    ["Les Gueules-Noires (ex-Sasquatch trappeur)", "a_refaire", "Le modèle animé chez toi sert seulement au test moteur. Le visuel sera refait sur la base du Nain."],
    ["Ton test moteur du modèle animé", "en_cours", "Est-ce qu'il charge, s'anime, et combien d'images/s avec beaucoup de copies ? Réponse attendue dans #races-en-cours-de-choix."],
    ["Décor western et désert", "a_faire", "À partir des packs Western Frontier et Arid Desert, après les races."],
    ["Ancien monde (The House, The River, The Burned, persos low poly, usine à design)", "archive", "Rangé dans « Archivé ». Rien n'est supprimé, mais ce n'est plus la direction."]
  ]
};
