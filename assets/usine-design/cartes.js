// Usine à design : une carte = faction + race + classe, 4 héros (2 hommes, 2 femmes) À VOTER (pas validés).
// Ajouter un lot = un dossier assets/usine-design/<id>/ (d1.webp..d4.webp) + une entrée ici. Même orthographe partout (filtres).
window.USINE = {
  suivi: "https://claude.ai/artifact/TSHiZH9fEeKfgB2yMjsVWA#usine-design",
  cartes: [
    {id:"house-ecaille-homme-cuirassier", faction:"The House", race:"Écaillé", classe:"Cuirassier", enCours:"2 héroïnes en cours de dessin (chaque carte aura 2 hommes et 2 femmes)", lot:"Lot pilote, 10 déc.",
     note:"Face et dos de chaque héros (le dos sert ensuite à la 3D), dans le style des persos low poly validés. Défaut connu : sur Rook, la crinière cache une corne de face.",
     designs:[
      {id:"d1", sexe:"Homme", heros:"Old Brimstone", phrase:"Le vieux colonel qui a tout vu : il ne recule jamais, il encaisse pour les autres.", legende:"Corne gauche cassée, favoris blancs, cuirasse sur long manteau, écharpe rouge, grand bouclier rond, sabre droit"},
      {id:"d2", sexe:"Homme", heros:"Rook Vermillion", phrase:"La jeune tête brûlée : il fonce le premier et réfléchit après.", legende:"Casque à crête et crinière rouge, cornes vers l'arrière, veste courte, bouclier en amande, sabre courbe"},
     ]}
  ]
};
