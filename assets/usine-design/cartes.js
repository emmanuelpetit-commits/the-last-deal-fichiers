// Usine à design : une carte = faction + race + classe, 4 héros (2 hommes, 2 femmes), À VOTER (pas validés).
// Ajouter un lot SEULEMENT après qu'Emmanuel l'a vu : un dossier assets/usine-design/<id>/ (d1.webp..d4.webp) + une entrée ici.
// Champs : {id, faction, race, classe, lot, note, enCours, designs:[{id, sexe, heros, phrase, legende}]}. Même orthographe partout (filtres).
window.USINE = {
  suivi: "https://claude.ai/artifact/TSHiZH9fEeKfgB2yMjsVWA#usine-design",
  enCours: "Les premiers héros sont en cours de dessin. Ils apparaîtront ici dès qu'Emmanuel les aura vus.",
  cartes: []
};
