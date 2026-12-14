// Onglets « Test de combat mobile » et « Familiers » (fil Discord, 6 déc. 2026).
// Fichier séparé de data.js : construire_donnees.py ne l'écrase pas.
window.EXTRA = {
  western: {
    id: "western-11dec",
    drive: "14sDrfiaua8T3nFDNQF6FcSe_e76vUhBa", driveV7: "1IWTCtSW_vGWdk5Zf2ZvG6wSxFsrLIMEd",
    persos: [
      // {k, nom, tri, drive, glbs, lisez, note} ; {maison} = titre de groupe
      {maison:"La Compagnie"},
      {k:"cuirassier-humains", nom:"Cuirassier · Humains (La Compagnie) · homme et femme", tri:"≈ 2 190", drive:"18Ou8G6YRSjBDL6HwIkBxQ9RdEOYsRyLu", statut:"validé par Emmanuel le 11 déc.", anim:"Sans squelette ni animation",
       glbs:[["cuirassier-humains-homme.glb","Homme .glb (2 192 tri)",":homme"],["cuirassier-humains-femme.glb","Femme .glb (2 186 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cuirassier-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Premier visuel de classe validé. Les corps sont livrés SANS arme : les armes seront des objets à part, accrochés à l'os de la main, et une même arme sert à toutes les races (seule l'échelle change). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cuirassier-gros-bras", nom:"Cuirassier · Les Gros-Bras (La Compagnie) · homme et femme", tri:"≈ 2 080 à 2 240", drive:"1amkmrN9LqhteP8syyUffDXuZiJiQcfy1", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cuirassier-gros-bras-homme.glb","Homme .glb (2 080 tri)",":homme"],["cuirassier-gros-bras-femme.glb","Femme .glb (2 238 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cuirassier-gros-bras.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race costaude de 2,17 m, sans cornes. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même arme pour toutes les races (seule l'échelle change). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cuirassier-notables", nom:"Cuirassier · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 120 à 2 190", drive:"1Km0DkwX0nMv958cvVtHlgeo4C395ZjNd", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cuirassier-notables-homme.glb","Homme .glb (2 119 tri)",":homme"],["cuirassier-notables-femme.glb","Femme .glb (2 187 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cuirassier-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir, c'est ce qui les distingue des Humains. Livrés SANS arme : l'arme est un objet à part, accroché à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cuirassier-gris", nom:"Cuirassier · Les Gris (La Compagnie) · homme et femme", tri:"≈ 1 930 à 1 960", drive:"1MxuVaMLKy5HdRxGmgxX39R3BI1onqrqP", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cuirassier-gris-homme.glb","Homme .glb (1 956 tri)",":homme"],["cuirassier-gris-femme.glb","Femme .glb (1 926 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cuirassier-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petite race : la taille se règle par l'échelle dans le jeu. Taille de la race : 1,50 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"porte-etendard-humains", nom:"Porte-Étendard · Humains (La Compagnie) · homme et femme", tri:"≈ 2 160 à 2 220", drive:"1f7hAJkKbYTOa0SiTRFaw5VuRF347N-4t", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["porte-etendard-humains-homme.glb","Homme .glb (2 217 tri)",":homme"],["porte-etendard-humains-femme.glb","Femme .glb (2 157 tri)",":femme"]], lisez:"LISEZ-MOI-IA_porte-etendard-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livré sans drapeau : le drapeau est un objet à part, comme les armes. Taille de la race : 1,75 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"porte-etendard-gris", nom:"Porte-Étendard · Les Gris (La Compagnie) · homme et femme", tri:"≈ 2 084 à 2 106", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["porte-etendard-gris-homme.glb","Homme .glb (2 084 tri)",":homme"],["porte-etendard-gris-femme.glb","Femme .glb (2 106 tri)",":femme"]], lisez:"LISEZ-MOI-IA_porte-etendard-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"porte-etendard-gros-bras", nom:"Porte-Étendard · Les Gros-Bras (La Compagnie) · homme et femme", tri:"≈ 1 980 à 2 111", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["porte-etendard-gros-bras-homme.glb","Homme .glb (1 980 tri)",":homme"],["porte-etendard-gros-bras-femme.glb","Femme .glb (2 111 tri)",":femme"]], lisez:"LISEZ-MOI-IA_porte-etendard-gros-bras.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race costaude de 2,17 m, sans cornes. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"porte-etendard-notables", nom:"Porte-Étendard · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 040 à 2 097", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["porte-etendard-notables-homme.glb","Homme .glb (2 040 tri)",":homme"],["porte-etendard-notables-femme.glb","Femme .glb (2 097 tri)",":femme"]], lisez:"LISEZ-MOI-IA_porte-etendard-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"duelliste-humains", nom:"Le Duelliste · Humains (La Compagnie) · homme et femme", tri:"≈ 2 088 à 2 108", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["duelliste-humains-homme.glb","Homme .glb (2 088 tri)",":homme"],["duelliste-humains-femme.glb","Femme .glb (2 108 tri)",":femme"]], lisez:"LISEZ-MOI-IA_duelliste-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"duelliste-gris", nom:"Le Duelliste · Les Gris (La Compagnie) · homme et femme", tri:"≈ 2 079 à 2 079", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["duelliste-gris-homme.glb","Homme .glb (2 079 tri)",":homme"],["duelliste-gris-femme.glb","Femme .glb (2 079 tri)",":femme"]], lisez:"LISEZ-MOI-IA_duelliste-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"duelliste-gros-bras", nom:"Le Duelliste · Les Gros-Bras (La Compagnie) · homme et femme", tri:"≈ 2 094 à 2 176", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["duelliste-gros-bras-homme.glb","Homme .glb (2 094 tri)",":homme"],["duelliste-gros-bras-femme.glb","Femme .glb (2 176 tri)",":femme"]], lisez:"LISEZ-MOI-IA_duelliste-gros-bras.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race costaude de 2,17 m, sans cornes. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"duelliste-notables", nom:"Le Duelliste · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 101 à 2 249", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["duelliste-notables-homme.glb","Homme .glb (2 101 tri)",":homme"],["duelliste-notables-femme.glb","Femme .glb (2 249 tri)",":femme"]], lisez:"LISEZ-MOI-IA_duelliste-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"fusilier-humains", nom:"Le Fusilier · Humains (La Compagnie) · homme et femme", tri:"≈ 2 110 à 2 295", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["fusilier-humains-homme.glb","Homme .glb (2 295 tri)",":homme"],["fusilier-humains-femme.glb","Femme .glb (2 110 tri)",":femme"]], lisez:"LISEZ-MOI-IA_fusilier-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"fusilier-gris", nom:"Le Fusilier · Les Gris (La Compagnie) · homme et femme", tri:"≈ 2 071 à 2 102", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["fusilier-gris-homme.glb","Homme .glb (2 071 tri)",":homme"],["fusilier-gris-femme.glb","Femme .glb (2 102 tri)",":femme"]], lisez:"LISEZ-MOI-IA_fusilier-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"fusilier-gros-bras", nom:"Le Fusilier · Les Gros-Bras (La Compagnie) · homme et femme", tri:"≈ 2 121 à 2 165", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["fusilier-gros-bras-homme.glb","Homme .glb (2 165 tri)",":homme"],["fusilier-gros-bras-femme.glb","Femme .glb (2 121 tri)",":femme"]], lisez:"LISEZ-MOI-IA_fusilier-gros-bras.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race costaude de 2,17 m, sans cornes. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"agent-humains", nom:"L'Agent · Humains (La Compagnie) · homme et femme", tri:"≈ 1 950 à 2 179", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["agent-humains-homme.glb","Homme .glb (1 950 tri)",":homme"],["agent-humains-femme.glb","Femme .glb (2 179 tri)",":femme"]], lisez:"LISEZ-MOI-IA_agent-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"agent-gris", nom:"L'Agent · Les Gris (La Compagnie) · homme et femme", tri:"≈ 1 954 à 1 972", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["agent-gris-homme.glb","Homme .glb (1 972 tri)",":homme"],["agent-gris-femme.glb","Femme .glb (1 954 tri)",":femme"]], lisez:"LISEZ-MOI-IA_agent-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"artilleur-humains", nom:"Artilleur · Humains (La Compagnie) · homme et femme", tri:"≈ 1 974 à 2 158", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["artilleur-humains-homme.glb","Homme .glb (2 158 tri)",":homme"],["artilleur-humains-femme.glb","Femme .glb (1 974 tri)",":femme"]], lisez:"LISEZ-MOI-IA_artilleur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : Le chignon de la femme est un peu aplati en 3D. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"artilleur-notables", nom:"Artilleur · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 004 à 2 009", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["artilleur-notables-homme.glb","Homme .glb (2 009 tri)",":homme"],["artilleur-notables-femme.glb","Femme .glb (2 004 tri)",":femme"]], lisez:"LISEZ-MOI-IA_artilleur-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"ingenieur-humains", nom:"Ingénieur · Humains (La Compagnie) · homme et femme", tri:"≈ 2 079 à 2 102", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["ingenieur-humains-homme.glb","Homme .glb (2 079 tri)",":homme"],["ingenieur-humains-femme.glb","Femme .glb (2 102 tri)",":femme"]], lisez:"LISEZ-MOI-IA_ingenieur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : La queue de cheval de la femme est un peu décollée de profil. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"ingenieur-notables", nom:"Ingénieur · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 082 à 2 262", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["ingenieur-notables-homme.glb","Homme .glb (2 082 tri)",":homme"],["ingenieur-notables-femme.glb","Femme .glb (2 262 tri)",":femme"]], lisez:"LISEZ-MOI-IA_ingenieur-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"alchimiste-humains", nom:"L'Alchimiste · Humains (La Compagnie) · homme et femme", tri:"≈ 2 062 à 2 222", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["alchimiste-humains-homme.glb","Homme .glb (2 222 tri)",":homme"],["alchimiste-humains-femme.glb","Femme .glb (2 062 tri)",":femme"]], lisez:"LISEZ-MOI-IA_alchimiste-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : Les fioles de la femme dépassent un peu de profil. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"alchimiste-gris", nom:"L'Alchimiste · Les Gris (La Compagnie) · homme et femme", tri:"≈ 2 058 à 2 140", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["alchimiste-gris-homme.glb","Homme .glb (2 058 tri)",":homme"],["alchimiste-gris-femme.glb","Femme .glb (2 140 tri)",":femme"]], lisez:"LISEZ-MOI-IA_alchimiste-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : Les fioles ressortent un peu de profil. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"alchimiste-notables", nom:"L'Alchimiste · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 075 à 2 106", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["alchimiste-notables-homme.glb","Homme .glb (2 075 tri)",":homme"],["alchimiste-notables-femme.glb","Femme .glb (2 106 tri)",":femme"]], lisez:"LISEZ-MOI-IA_alchimiste-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Petit défaut connu : Les fioles ressortent un peu de profil. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"occultiste-humains", nom:"L'Occultiste · Humains (La Compagnie) · homme et femme", tri:"≈ 2 174 à 2 181", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["occultiste-humains-homme.glb","Homme .glb (2 181 tri)",":homme"],["occultiste-humains-femme.glb","Femme .glb (2 174 tri)",":femme"]], lisez:"LISEZ-MOI-IA_occultiste-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"occultiste-gris", nom:"L'Occultiste · Les Gris (La Compagnie) · homme et femme", tri:"≈ 1 794 à 2 040", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["occultiste-gris-homme.glb","Homme .glb (2 040 tri)",":homme"],["occultiste-gris-femme.glb","Femme .glb (1 794 tri)",":femme"]], lisez:"LISEZ-MOI-IA_occultiste-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"occultiste-notables", nom:"L'Occultiste · Les Notables (La Compagnie) · homme et femme", tri:"≈ 1 991 à 2 097", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["occultiste-notables-homme.glb","Homme .glb (2 097 tri)",":homme"],["occultiste-notables-femme.glb","Femme .glb (1 991 tri)",":femme"]], lisez:"LISEZ-MOI-IA_occultiste-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"chirurgien-humains", nom:"Chirurgien · Humains (La Compagnie) · homme et femme", tri:"≈ 2 113 à 2 170", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["chirurgien-humains-homme.glb","Homme .glb (2 170 tri)",":homme"],["chirurgien-humains-femme.glb","Femme .glb (2 113 tri)",":femme"]], lisez:"LISEZ-MOI-IA_chirurgien-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"chirurgien-gros-bras", nom:"Chirurgien · Les Gros-Bras (La Compagnie) · homme et femme", tri:"≈ 2 002 à 2 192", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["chirurgien-gros-bras-homme.glb","Homme .glb (2 002 tri)",":homme"],["chirurgien-gros-bras-femme.glb","Femme .glb (2 192 tri)",":femme"]], lisez:"LISEZ-MOI-IA_chirurgien-gros-bras.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race costaude de 2,17 m, sans cornes. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"chirurgien-notables", nom:"Chirurgien · Les Notables (La Compagnie) · homme et femme", tri:"≈ 2 144 à 2 262", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["chirurgien-notables-homme.glb","Homme .glb (2 144 tri)",":homme"],["chirurgien-notables-femme.glb","Femme .glb (2 262 tri)",":femme"]], lisez:"LISEZ-MOI-IA_chirurgien-notables.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Notables gardent toujours leur haut-de-forme noir. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"brancardier-humains", nom:"Brancardier · Humains (La Compagnie) · homme et femme", tri:"≈ 2 152 à 2 166", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["brancardier-humains-homme.glb","Homme .glb (2 152 tri)",":homme"],["brancardier-humains-femme.glb","Femme .glb (2 166 tri)",":femme"]], lisez:"LISEZ-MOI-IA_brancardier-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"crieur-humains", nom:"Le Crieur · Humains (La Compagnie) · homme et femme", tri:"≈ 2 073 à 2 166", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["crieur-humains-homme.glb","Homme .glb (2 073 tri)",":homme"],["crieur-humains-femme.glb","Femme .glb (2 166 tri)",":femme"]], lisez:"LISEZ-MOI-IA_crieur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"crieur-gris", nom:"Le Crieur · Les Gris (La Compagnie) · homme et femme", tri:"≈ 2 089 à 2 108", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["crieur-gris-homme.glb","Homme .glb (2 089 tri)",":homme"],["crieur-gris-femme.glb","Femme .glb (2 108 tri)",":femme"]], lisez:"LISEZ-MOI-IA_crieur-gris.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"crieur-gros-bras", nom:"Le Crieur · Les Gros-Bras (La Compagnie) · homme et femme", tri:"≈ 2 006 à 2 034", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["crieur-gros-bras-homme.glb","Homme .glb (2 034 tri)",":homme"],["crieur-gros-bras-femme.glb","Femme .glb (2 006 tri)",":femme"]], lisez:"LISEZ-MOI-IA_crieur-gros-bras.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race costaude de 2,17 m, sans cornes. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {maison:"The River"},
      {k:"gardien-du-gue-humains", nom:"Gardien du Gué · Humains (The River) · homme et femme", tri:"≈ 1 930 à 2 090", drive:"18PQP0U1PVRDNeY9UzlAK8ftBCFO5C5cr", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gardien-du-gue-humains-homme.glb","Homme .glb (1 934 tri)",":homme"],["gardien-du-gue-humains-femme.glb","Femme .glb (2 093 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gardien-du-gue-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Armure en écailles de dragon (règle d'Emmanuel pour toute la classe). Taille de la race : 1,75 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"gardien-du-gue-ronces", nom:"Gardien du Gué · Les Ronces (The River) · homme et femme", tri:"≈ 1 840 à 2 150", drive:"1NAiM3zjMPAn-0eeW3EPfrEzHbLfCAXdF", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gardien-du-gue-ronces-homme.glb","Homme .glb (1 845 tri)",":homme"],["gardien-du-gue-ronces-femme.glb","Femme .glb (2 147 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gardien-du-gue-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Armure en écailles de dragon. Chapeau River avec feuilles à plat et plume, pas de bois. Taille de la race : 1,37 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"gardien-du-gue-veilleurs", nom:"Gardien du Gué · Les Veilleurs (The River) · homme et femme", tri:"≈ 2 330 à 2 380", drive:"16f4akCYsAtWbmu1G2gCbut9xuD40PizJ", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gardien-du-gue-veilleurs-homme.glb","Homme .glb (2 333 tri)",":homme"],["gardien-du-gue-veilleurs-femme.glb","Femme .glb (2 379 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gardien-du-gue-veilleurs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Armure en écailles de dragon. Chapeau River, PAS de bois (seuls Les Cerfs en ont). Taille de la race : 2,00 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"bucheron-humains", nom:"Bûcheron · Humains (The River) · homme et femme", tri:"≈ 2 197 à 2 197", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["bucheron-humains-homme.glb","Homme .glb (2 197 tri)",":homme"],["bucheron-humains-femme.glb","Femme .glb (2 197 tri)",":femme"]], lisez:"LISEZ-MOI-IA_bucheron-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"bucheron-cerfs", nom:"Bûcheron · Les Cerfs (The River) · homme et femme", tri:"≈ 1 966 à 2 277", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["bucheron-cerfs-homme.glb","Homme .glb (1 966 tri)",":homme"],["bucheron-cerfs-femme.glb","Femme .glb (2 277 tri)",":femme"]], lisez:"LISEZ-MOI-IA_bucheron-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"bucheron-ronces", nom:"Bûcheron · Les Ronces (The River) · homme et femme", tri:"≈ 2 006 à 2 304", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["bucheron-ronces-homme.glb","Homme .glb (2 006 tri)",":homme"],["bucheron-ronces-femme.glb","Femme .glb (2 304 tri)",":femme"]], lisez:"LISEZ-MOI-IA_bucheron-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River avec feuilles à plat, pas de bois. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"lame-double-humains", nom:"Le Lame-Double · Humains (The River) · homme et femme", tri:"≈ 2 194 à 2 298", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["lame-double-humains-homme.glb","Homme .glb (2 194 tri)",":homme"],["lame-double-humains-femme.glb","Femme .glb (2 298 tri)",":femme"]], lisez:"LISEZ-MOI-IA_lame-double-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : La plume de l'homme sort un peu bizarre de 3/4. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"lame-double-cerfs", nom:"Le Lame-Double · Les Cerfs (The River) · homme et femme", tri:"≈ 2 023 à 2 039", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["lame-double-cerfs-homme.glb","Homme .glb (2 023 tri)",":homme"],["lame-double-cerfs-femme.glb","Femme .glb (2 039 tri)",":femme"]], lisez:"LISEZ-MOI-IA_lame-double-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"lame-double-veilleurs", nom:"Le Lame-Double · Les Veilleurs (The River) · homme et femme", tri:"≈ 2 023 à 2 303", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["lame-double-veilleurs-homme.glb","Homme .glb (2 023 tri)",":homme"],["lame-double-veilleurs-femme.glb","Femme .glb (2 303 tri)",":femme"]], lisez:"LISEZ-MOI-IA_lame-double-veilleurs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River, PAS de bois (seuls Les Cerfs en ont). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"pisteur-humains", nom:"Le Pisteur · Humains (The River) · homme et femme", tri:"≈ 1 999 à 2 321", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["pisteur-humains-homme.glb","Homme .glb (1 999 tri)",":homme"],["pisteur-humains-femme.glb","Femme .glb (2 321 tri)",":femme"]], lisez:"LISEZ-MOI-IA_pisteur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"pisteur-cerfs", nom:"Le Pisteur · Les Cerfs (The River) · homme et femme", tri:"≈ 2 039 à 2 087", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["pisteur-cerfs-homme.glb","Homme .glb (2 087 tri)",":homme"],["pisteur-cerfs-femme.glb","Femme .glb (2 039 tri)",":femme"]], lisez:"LISEZ-MOI-IA_pisteur-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"pisteur-ronces", nom:"Le Pisteur · Les Ronces (The River) · homme et femme", tri:"≈ 1 983 à 2 085", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["pisteur-ronces-homme.glb","Homme .glb (2 085 tri)",":homme"],["pisteur-ronces-femme.glb","Femme .glb (1 983 tri)",":femme"]], lisez:"LISEZ-MOI-IA_pisteur-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River avec feuilles à plat, pas de bois. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"nuit-cerfs", nom:"La Nuit · Les Cerfs (The River) · homme et femme", tri:"≈ 1 873 à 2 102", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["nuit-cerfs-homme.glb","Homme .glb (2 102 tri)",":homme"],["nuit-cerfs-femme.glb","Femme .glb (1 873 tri)",":femme"]], lisez:"LISEZ-MOI-IA_nuit-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Petit défaut connu : Forme un peu bizarre près des bois, vue de profil. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"nuit-ronces", nom:"La Nuit · Les Ronces (The River) · homme et femme", tri:"≈ 1 798 à 1 866", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["nuit-ronces-homme.glb","Homme .glb (1 798 tri)",":homme"],["nuit-ronces-femme.glb","Femme .glb (1 866 tri)",":femme"]], lisez:"LISEZ-MOI-IA_nuit-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River avec feuilles à plat, pas de bois. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cartomancien-cerfs", nom:"Cartomancien · Les Cerfs (The River) · homme et femme", tri:"≈ 2 138 à 2 315", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cartomancien-cerfs-homme.glb","Homme .glb (2 138 tri)",":homme"],["cartomancien-cerfs-femme.glb","Femme .glb (2 315 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cartomancien-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cartomancien-ronces", nom:"Cartomancien · Les Ronces (The River) · homme et femme", tri:"≈ 2 120 à 2 280", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cartomancien-ronces-homme.glb","Homme .glb (2 120 tri)",":homme"],["cartomancien-ronces-femme.glb","Femme .glb (2 280 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cartomancien-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River avec feuilles à plat, pas de bois. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"feu-follet-cerfs", nom:"Le Feu-Follet · Les Cerfs (The River) · homme et femme", tri:"≈ 1 883 à 2 044", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["feu-follet-cerfs-homme.glb","Homme .glb (1 883 tri)",":homme"],["feu-follet-cerfs-femme.glb","Femme .glb (2 044 tri)",":femme"]], lisez:"LISEZ-MOI-IA_feu-follet-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"feu-follet-ronces", nom:"Le Feu-Follet · Les Ronces (The River) · homme et femme", tri:"≈ 1 932 à 2 066", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["feu-follet-ronces-homme.glb","Homme .glb (1 932 tri)",":homme"],["feu-follet-ronces-femme.glb","Femme .glb (2 066 tri)",":femme"]], lisez:"LISEZ-MOI-IA_feu-follet-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River avec feuilles à plat, pas de bois. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"sourcier-humains", nom:"Le Sourcier · Humains (The River) · homme et femme", tri:"≈ 1 910 à 2 023", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["sourcier-humains-homme.glb","Homme .glb (2 023 tri)",":homme"],["sourcier-humains-femme.glb","Femme .glb (1 910 tri)",":femme"]], lisez:"LISEZ-MOI-IA_sourcier-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"sourcier-cerfs", nom:"Le Sourcier · Les Cerfs (The River) · homme et femme", tri:"≈ 2 246 à 2 285", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["sourcier-cerfs-homme.glb","Homme .glb (2 246 tri)",":homme"],["sourcier-cerfs-femme.glb","Femme .glb (2 285 tri)",":femme"]], lisez:"LISEZ-MOI-IA_sourcier-cerfs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Les Cerfs sont la seule race avec des bois : sans chapeau, bandeau et plume. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"sourcier-ronces", nom:"Le Sourcier · Les Ronces (The River) · homme et femme", tri:"≈ 2 082 à 2 116", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["sourcier-ronces-homme.glb","Homme .glb (2 116 tri)",":homme"],["sourcier-ronces-femme.glb","Femme .glb (2 082 tri)",":femme"]], lisez:"LISEZ-MOI-IA_sourcier-ronces.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River avec feuilles à plat, pas de bois. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"guerisseur-humains", nom:"Guérisseur · Humains (The River) · homme et femme", tri:"≈ 2 082 à 2 161", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["guerisseur-humains-homme.glb","Homme .glb (2 161 tri)",":homme"],["guerisseur-humains-femme.glb","Femme .glb (2 082 tri)",":femme"]], lisez:"LISEZ-MOI-IA_guerisseur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"guerisseur-veilleurs", nom:"Guérisseur · Les Veilleurs (The River) · homme et femme", tri:"≈ 1 946 à 2 066", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["guerisseur-veilleurs-homme.glb","Homme .glb (2 066 tri)",":homme"],["guerisseur-veilleurs-femme.glb","Femme .glb (1 946 tri)",":femme"]], lisez:"LISEZ-MOI-IA_guerisseur-veilleurs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River, PAS de bois (seuls Les Cerfs en ont). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"conteur-humains", nom:"Conteur · Humains (The River) · homme et femme", tri:"≈ 1 849 à 2 011", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["conteur-humains-homme.glb","Homme .glb (1 849 tri)",":homme"],["conteur-humains-femme.glb","Femme .glb (2 011 tri)",":femme"]], lisez:"LISEZ-MOI-IA_conteur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"conteur-veilleurs", nom:"Conteur · Les Veilleurs (The River) · homme et femme", tri:"≈ 2 266 à 2 345", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["conteur-veilleurs-homme.glb","Homme .glb (2 266 tri)",":homme"],["conteur-veilleurs-femme.glb","Femme .glb (2 345 tri)",":femme"]], lisez:"LISEZ-MOI-IA_conteur-veilleurs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River, PAS de bois (seuls Les Cerfs en ont). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"protecteur-humains", nom:"Le Protecteur · Humains (The River) · homme et femme", tri:"≈ 2 314 à 2 349", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["protecteur-humains-homme.glb","Homme .glb (2 314 tri)",":homme"],["protecteur-humains-femme.glb","Femme .glb (2 349 tri)",":femme"]], lisez:"LISEZ-MOI-IA_protecteur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"protecteur-veilleurs", nom:"Le Protecteur · Les Veilleurs (The River) · homme et femme", tri:"≈ 2 004 à 2 095", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["protecteur-veilleurs-homme.glb","Homme .glb (2 004 tri)",":homme"],["protecteur-veilleurs-femme.glb","Femme .glb (2 095 tri)",":femme"]], lisez:"LISEZ-MOI-IA_protecteur-veilleurs.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Chapeau River, PAS de bois (seuls Les Cerfs en ont). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {maison:"Les Bannis"},
      {k:"cogneur-humains", nom:"Cogneur · Humains (Les Bannis) · homme et femme", tri:"≈ 1 980 à 2 000", drive:"1j-qbbNQyrMVwxkRFhy-5RLr0iJw0rQLW", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cogneur-humains-homme.glb","Homme .glb (1 982 tri)",":homme"],["cogneur-humains-femme.glb","Femme .glb (2 001 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cogneur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Taille de la race : 1,75 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cogneur-gueules-noires", nom:"Cogneur · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 2 030 à 2 160", drive:"1EdF4b_CbI2y-LCuSOiD5NM-nKCNsayHR", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cogneur-gueules-noires-homme.glb","Homme .glb (2 157 tri)",":homme"],["cogneur-gueules-noires-femme.glb","Femme .glb (2 031 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cogneur-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Race trapue des mines (base Nain). Taille de la race : 1,60 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cogneur-fourneaux", nom:"Cogneur · Les Fourneaux (Les Bannis) · homme et femme", tri:"≈ 2 040 à 2 060", drive:"1tblagWL0KVL0BYLNBfjLo11wvBqt6IWw", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cogneur-fourneaux-homme.glb","Homme .glb (2 062 tri)",":homme"],["cogneur-fourneaux-femme.glb","Femme .glb (2 041 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cogneur-fourneaux.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Grande race costaude, SANS cornes (seuls Les Cerfs ont des bois). Taille de la race : 2,00 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"cogneur-etincelles", nom:"Cogneur · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 2 100 à 2 130", drive:"1BFjvFQsSGuEVC7c0eTvnr0HqNavvRpDL", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["cogneur-etincelles-homme.glb","Homme .glb (2 134 tri)",":homme"],["cogneur-etincelles-femme.glb","Femme .glb (2 103 tri)",":femme"]], lisez:"LISEZ-MOI-IA_cogneur-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petite race, SANS cornes (seuls Les Cerfs ont des bois). Taille de la race : 1,40 m, à régler par l'échelle. Livrés SANS arme : les armes sont des objets à part, accrochés à l'os de la main, la même pour toutes les races. Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"saboteur-humains", nom:"Le Saboteur · Humains (Les Bannis) · homme et femme", tri:"≈ 2 142 à 2 236", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["saboteur-humains-homme.glb","Homme .glb (2 142 tri)",":homme"],["saboteur-humains-femme.glb","Femme .glb (2 236 tri)",":femme"]], lisez:"LISEZ-MOI-IA_saboteur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"saboteur-fourneaux", nom:"Le Saboteur · Les Fourneaux (Les Bannis) · homme et femme", tri:"≈ 1 919 à 2 166", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["saboteur-fourneaux-homme.glb","Homme .glb (1 919 tri)",":homme"],["saboteur-fourneaux-femme.glb","Femme .glb (2 166 tri)",":femme"]], lisez:"LISEZ-MOI-IA_saboteur-fourneaux.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"saboteur-gueules-noires", nom:"Le Saboteur · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 2 138 à 2 162", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["saboteur-gueules-noires-homme.glb","Homme .glb (2 138 tri)",":homme"],["saboteur-gueules-noires-femme.glb","Femme .glb (2 162 tri)",":femme"]], lisez:"LISEZ-MOI-IA_saboteur-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"enrage-humains", nom:"Enragé · Humains (Les Bannis) · homme et femme", tri:"≈ 2 155 à 2 203", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["enrage-humains-homme.glb","Homme .glb (2 155 tri)",":homme"],["enrage-humains-femme.glb","Femme .glb (2 203 tri)",":femme"]], lisez:"LISEZ-MOI-IA_enrage-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"enrage-fourneaux", nom:"Enragé · Les Fourneaux (Les Bannis) · homme et femme", tri:"≈ 2 212 à 2 251", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["enrage-fourneaux-homme.glb","Homme .glb (2 251 tri)",":homme"],["enrage-fourneaux-femme.glb","Femme .glb (2 212 tri)",":femme"]], lisez:"LISEZ-MOI-IA_enrage-fourneaux.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"enrage-gueules-noires", nom:"Enragé · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 2 205 à 2 292", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["enrage-gueules-noires-homme.glb","Homme .glb (2 292 tri)",":homme"],["enrage-gueules-noires-femme.glb","Femme .glb (2 205 tri)",":femme"]], lisez:"LISEZ-MOI-IA_enrage-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"chasseur-de-primes-humains", nom:"Chasseur de primes · Humains (Les Bannis) · homme et femme", tri:"≈ 2 023 à 2 110", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["chasseur-de-primes-humains-homme.glb","Homme .glb (2 110 tri)",":homme"],["chasseur-de-primes-humains-femme.glb","Femme .glb (2 023 tri)",":femme"]], lisez:"LISEZ-MOI-IA_chasseur-de-primes-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"chasseur-de-primes-gueules-noires", nom:"Chasseur de primes · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 2 212 à 2 227", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["chasseur-de-primes-gueules-noires-homme.glb","Homme .glb (2 212 tri)",":homme"],["chasseur-de-primes-gueules-noires-femme.glb","Femme .glb (2 227 tri)",":femme"]], lisez:"LISEZ-MOI-IA_chasseur-de-primes-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : Chapeau un peu pointu façon sorcière (vient du dessin). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"chasseur-de-primes-etincelles", nom:"Chasseur de primes · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 2 026 à 2 075", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["chasseur-de-primes-etincelles-homme.glb","Homme .glb (2 075 tri)",":homme"],["chasseur-de-primes-etincelles-femme.glb","Femme .glb (2 026 tri)",":femme"]], lisez:"LISEZ-MOI-IA_chasseur-de-primes-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Petit défaut connu : Chapeau pointu façon sorcière (vient du dessin). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"coupe-gorge-humains", nom:"Coupe-Gorge · Humains (Les Bannis) · homme et femme", tri:"≈ 2 118 à 2 237", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["coupe-gorge-humains-homme.glb","Homme .glb (2 118 tri)",":homme"],["coupe-gorge-humains-femme.glb","Femme .glb (2 237 tri)",":femme"]], lisez:"LISEZ-MOI-IA_coupe-gorge-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"coupe-gorge-etincelles", nom:"Coupe-Gorge · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 2 135 à 2 229", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["coupe-gorge-etincelles-homme.glb","Homme .glb (2 135 tri)",":homme"],["coupe-gorge-etincelles-femme.glb","Femme .glb (2 229 tri)",":femme"]], lisez:"LISEZ-MOI-IA_coupe-gorge-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"doc-humains", nom:"Le Doc · Humains (Les Bannis) · homme et femme", tri:"≈ 2 212 à 2 226", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["doc-humains-homme.glb","Homme .glb (2 226 tri)",":homme"],["doc-humains-femme.glb","Femme .glb (2 212 tri)",":femme"]], lisez:"LISEZ-MOI-IA_doc-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"doc-gueules-noires", nom:"Le Doc · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 1 978 à 2 079", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["doc-gueules-noires-homme.glb","Homme .glb (1 978 tri)",":homme"],["doc-gueules-noires-femme.glb","Femme .glb (2 079 tri)",":femme"]], lisez:"LISEZ-MOI-IA_doc-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : Chapeau de la femme un peu pointu façon sorcière. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"contrebandier-fourneaux", nom:"Le Contrebandier · Les Fourneaux (Les Bannis) · homme et femme", tri:"≈ 1 937 à 2 151", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["contrebandier-fourneaux-homme.glb","Homme .glb (2 151 tri)",":homme"],["contrebandier-fourneaux-femme.glb","Femme .glb (1 937 tri)",":femme"]], lisez:"LISEZ-MOI-IA_contrebandier-fourneaux.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Petit défaut connu : Le sac à dos de la vue de côté n'est pas dans la 3D. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"contrebandier-etincelles", nom:"Le Contrebandier · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 1 864 à 2 001", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["contrebandier-etincelles-homme.glb","Homme .glb (2 001 tri)",":homme"],["contrebandier-etincelles-femme.glb","Femme .glb (1 864 tri)",":femme"]], lisez:"LISEZ-MOI-IA_contrebandier-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Petit défaut connu : Le sac à dos de la vue de côté n'est pas dans la 3D. Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"gueulard-humains", nom:"Le Gueulard · Humains (Les Bannis) · homme et femme", tri:"≈ 2 004 à 2 062", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gueulard-humains-homme.glb","Homme .glb (2 004 tri)",":homme"],["gueulard-humains-femme.glb","Femme .glb (2 062 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gueulard-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"gueulard-fourneaux", nom:"Le Gueulard · Les Fourneaux (Les Bannis) · homme et femme", tri:"≈ 2 088 à 2 118", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gueulard-fourneaux-homme.glb","Homme .glb (2 118 tri)",":homme"],["gueulard-fourneaux-femme.glb","Femme .glb (2 088 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gueulard-fourneaux.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"gueulard-gueules-noires", nom:"Le Gueulard · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 2 179 à 2 197", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gueulard-gueules-noires-homme.glb","Homme .glb (2 197 tri)",":homme"],["gueulard-gueules-noires-femme.glb","Femme .glb (2 179 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gueulard-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"gueulard-etincelles", nom:"Le Gueulard · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 2 093 à 2 171", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["gueulard-etincelles-homme.glb","Homme .glb (2 171 tri)",":homme"],["gueulard-etincelles-femme.glb","Femme .glb (2 093 tri)",":femme"]], lisez:"LISEZ-MOI-IA_gueulard-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"meche-humains", nom:"La Mèche · Humains (Les Bannis) · homme et femme", tri:"≈ 1 897 à 2 227", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["meche-humains-homme.glb","Homme .glb (1 897 tri)",":homme"],["meche-humains-femme.glb","Femme .glb (2 227 tri)",":femme"]], lisez:"LISEZ-MOI-IA_meche-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"meche-gueules-noires", nom:"La Mèche · Les Gueules-Noires (Les Bannis) · homme et femme", tri:"≈ 2 183 à 2 234", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["meche-gueules-noires-homme.glb","Homme .glb (2 234 tri)",":homme"],["meche-gueules-noires-femme.glb","Femme .glb (2 183 tri)",":femme"]], lisez:"LISEZ-MOI-IA_meche-gueules-noires.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"meche-etincelles", nom:"La Mèche · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 2 017 à 2 179", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["meche-etincelles-homme.glb","Homme .glb (2 179 tri)",":homme"],["meche-etincelles-femme.glb","Femme .glb (2 017 tri)",":femme"]], lisez:"LISEZ-MOI-IA_meche-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"fossoyeur-humains", nom:"Fossoyeur · Humains (Les Bannis) · homme et femme", tri:"≈ 2 054 à 2 341", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["fossoyeur-humains-homme.glb","Homme .glb (2 341 tri)",":homme"],["fossoyeur-humains-femme.glb","Femme .glb (2 054 tri)",":femme"]], lisez:"LISEZ-MOI-IA_fossoyeur-humains.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"Petit défaut connu : Le chapeau de la femme est un peu pointu (vient du dessin). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."},
      {k:"fossoyeur-etincelles", nom:"Fossoyeur · Les Étincelles (Les Bannis) · homme et femme", tri:"≈ 2 097 à 2 166", drive:"1WVF7ZvqQ2mMCiLcI15bvbYSgjgu6h0JV", statut:"validé par Emmanuel le 12 déc.", anim:"Sans squelette ni animation",
       glbs:[["fossoyeur-etincelles-homme.glb","Homme .glb (2 097 tri)",":homme"],["fossoyeur-etincelles-femme.glb","Femme .glb (2 166 tri)",":femme"]], lisez:"LISEZ-MOI-IA_fossoyeur-etincelles.md",
       renduNote:"", plancheTitre:"Dessins face et dos (homme puis femme)",
       note:"SANS cornes (seuls Les Cerfs ont des bois). Livrés SANS arme (armes à part sur l'os de la main). Pose en T, regarde vers +X, compressé meshopt. Squelette et animations à venir."}
    ]
  },
  lowpoly: {
    id: "lowpoly-10dec",
    banc: "https://claude.ai/artifact/2z58F85DKBDCcNpzPR6Cru?sk=wx6KiJ3y7NPKYiECfPMlDQ",
    persos: [
      // [dossier, nom, triangles proche, triangles loin, id Drive, note, glb proche, glb loin]
      ["ramure-kit", "Ramure, style kit (style retenu pour nos races)", "1 994", "1 000", "1gmgukxE9zHZ3_y6jRY-7lgHaRyJetNK7", "Taillée à la serpe, visage peint à plat. C'est elle qui tourne dans le banc d'essai. Défaut connu : à la mort, les bois passent sous le sol.", "ramure_kit_1994tri.glb", "ramure_kit_loin_1000tri.glb"],
      ["ecaille-kit", "Écaillé, style kit", "1 995", "1 539", "1Guevo9JKr7NafV4ZkJXwT7F6MzmWCNYV", "Même style que la Ramure kit. Défaut connu : à la mort, les cornes et la queue passent sous le sol.", "ecaille_kit_1995tri.glb", "ecaille_kit_loin_1539tri.glb"],
      ["ramure-couteau", "Ramure « Couteau »", "1 994", "1 300", "1VibmU9hvNI7hiTEFwH91UBefJiVSLO9l", "Autre style essayé, validé.", "ramure_couteau_1994tri.glb", "ramure_couteau_loin_1300tri.glb"],
      ["ramure-figurine", "Ramure « Figurine »", "1 994", "1 214", "1AFoAgha5xU1HluGx23qAmWa0KbFCaI3B", "Style plus simple, validé.", "ramure_figurine_1994tri.glb", "ramure_figurine_loin_1214tri.glb"]
    ]
  },
  combat: {
    id: "combat-v13-rapport-3",
    lien: "test-combat/",
    essai: "test-combat/?essai=1",
    rapport: "assets/combat/rapport-test-combat-mobile.pdf",
    md: "assets/combat/UX-combat-mobile_pour-le-Claude-d-Aylic.md",
    coder: "assets/combat/CODER-le-combat-mobile_pour-le-Claude-d-Aylic.md",
    idCoder: "combat-coder-v1",
    image: "assets/combat/apercu-missions.png",
    versions: [
      ["v13", "7 déc.", "Toucher à moins de 45 points d'un personnage le cible (une testeuse ratait les corps). Correction : les sorts du 8 contre 8 n'apparaissent plus dans les roues des missions normales. Rapport : 3 testeurs humains (anonymes)."],
      ["v12", "6 déc.", "Bouton 🎯 Cibler dans l'anneau du joystick : ennemi le plus proche, puis le suivant à chaque appui (30 m max). Cadre de cible en bas au milieu, plus gros, bord rouge si ennemi, distance et barre de vie."],
      ["v11", "5 déc.", "8 contre 8 en dernier exercice : 2 tanks, 2 DPS, 2 soutiens, 1 soigneur principal, 1 soigneur-soutien par camp. Le joueur choisit son rôle et ne voit que les sorts de sa classe ; l'IA tient les 7 autres places."],
      ["v10", "5 déc.", "Groupes de 8 (liste en 2 colonnes au-delà de 4). Fenêtre du familier façon DAoC : Attaque, Suis/Reste, Humeur, Viens ici, Va là, Relâcher."],
      ["v9", "5 déc.", "Version d'essai (?essai=1) : n'importe quelle mission, sans questions. Barres du groupe : effets positifs à gauche, négatifs à droite. Pas de raccourci pour enlever poison ou hébétement : le soigneur guette."],
      ["v8", "5 déc.", "5 corrections du test IA : cadre de cible, ciblage évident, fenêtres d'action de 2,5 s, fiole en vrai bouton, moins de boutons. Jouable depuis Facebook et Messenger (rotation forcée)."],
      ["v7", "5 déc.", "2 bugs corrigés : riposte bloquée à 2/2, loup qui ne mordait pas."],
      ["v1 à v6", "5 déc.", "Tutoriel en 8 étapes et 10 missions (soin, poison, mez de zone, couper un mage, riposte, dos, loup, favori, zones rouges, combat final), questions après chaque mission, bouton « Je suis bloqué », envoi des résultats par mail."]
    ]
  },
  familiers: {
    id: "familiers-choix-3",
    doc: "assets/familiers/familiers-daoc-et-the-last-deal.md",
    sorts: "assets/familiers/sorts-familiers-opendaoc.tsv",
    modeles: "assets/familiers/modeles-familiers-opendaoc.tsv",
    planche: "assets/familiers/planche-bases-retenues.jpg",
    planche9: "assets/familiers/familiers-un-par-classe.jpg",
    choix: [
      ["Fossoyeur", "Spiritmaster", "The Burned", "Squelette (le chef à cornes au sommet)", "Invoqué", "Validé"],
      ["Chasseur de primes", "Hunter", "The Burned", "Fennec guerrier (bandana, cartouchière)", "Invoqué (charme fusionné : meilleur niveau des deux)", "Validé"],
      ["Spirite", "Cabalist", "The House", "Brise-marée (1,4 fois un humain, comme le simulacre DAoC)", "Invoqué", "Validé"],
      ["Ingénieur", "Theurgist", "The House", "Gnome zouave de l'armée (4 couleurs)", "Invoqué court, plusieurs", "Validé"],
      ["Chimiste", "Sorcerer", "The House", "Rat de laboratoire muté", "Règles du charme permanent", "Validé"],
      ["Clairon", "Minstrel", "The House", "Molosse de guerre", "Règles du charme pulsé", "Validé"],
      ["Guérisseur", "Druid", "The River", "Cerf-mirage", "Invoqué", "Validé"],
      ["Lanternier", "Enchanter", "The River", "Diablotin à lanterne (couleurs River)", "Invoqué", "Validé"],
      ["Herboriste", "Mentalist", "The River", "Loup", "Règles du charme pulsé", "Validé"]
    ],
    // Familiers validés par Emmanuel le 6 déc. 2026 (usine à familiers). Fichiers dans assets/familiers/<slug>/.
    valides: [
      ["chasseur-fennec", "Chasseur de primes", "Hunter", "The Burned", "Fennec guerrier (bandana, cartouchière)", "Invoqué, charme fusionné (meilleur niveau des deux)"],
      ["fossoyeur-squelette", "Fossoyeur", "Spiritmaster", "The Burned", "Squelette", "Invoqué en nombre"],
      ["fossoyeur-chef", "Fossoyeur", "Spiritmaster", "The Burned", "Chef squelette à cornes", "Le plus fort, au sommet de la ligne"],
      ["chimiste-rat", "Chimiste", "Sorcerer", "The House", "Rat de laboratoire muté", "Règles du charme permanent"],
      ["clairon-molosse", "Clairon", "Minstrel", "The House", "Molosse de guerre", "Règles du charme pulsé"],
      ["guerisseur-cerf-mirage", "Guérisseur", "Druid", "The River", "Cerf-mirage", "Invoqué"],
      ["lanternier-diablotin", "Lanternier", "Enchanter", "The River", "Diablotin à lanterne", "Invoqué"],
      ["herboriste-loup", "Herboriste", "Mentalist", "The River", "Loup", "Règles du charme pulsé"],
      ["spirite-brise-maree", "Spirite", "Cabalist", "The House", "Brise-marée", "Invoqué. Taille en jeu : 1,4 fois un humain (environ 2,45 m), comme le simulacre DAoC qui grandit avec le rang (OpenDAoC npctemplate : size 42 à 50)"],
      ["ingenieur-gnome", "Ingénieur", "Theurgist", "The House", "Gnome zouave de l'armée", "Invoqué court, plusieurs. Même modèle en 4 couleurs : zouave, terre, glace, air (les 3 élémentaires du Theurgist dans DAoC)", [["terre", "Terre"], ["glace", "Glace"], ["air", "Air"]]]
    ]
  }
};

function ficheCombat(){
  const C = EXTRA.combat, ok = pris[C.id];
  $("#fiche").innerHTML = `<div class="tete"><h1>Test de combat mobile</h1>
    <div class="tags"><span class="tag daoc">Logique du combat sur téléphone</span><span class="tag">Version ${C.versions[0][0]}</span><span class="tag">Jouable dans le navigateur</span></div>
    <ul class="regles"><li><b>But</b> : vérifier que le combat de DAoC se joue au pouce sur téléphone avant que tu le codes : ciblage, soins, contrôle, riposte, familier, groupe de 8, 8 contre 8.</li>
    <li><b>Le rapport</b> réunit le test IA (12 testeurs IA naïfs et 1 000 joueurs simulés, verdict : jouable mais pas encore agréable) et les testeurs humains, anonymes. Le .md est fait pour ton Claude : règles exactes, sorts, missions, format des données, recommandations.</li></ul></div>
  <section class="bloc" style="border:3px solid #e0453a;background:rgba(224,69,58,.08)"><h2>⚠️🔺 Lisez-moi Claude : comment coder le combat</h2>
    <ul class="regles"><li><b>À donner à ton Claude avant qu'il code le combat.</b> Les conclusions des tests et la façon de coder roue, favori, ciblage, incantation, opportunités, groupe, familier et 8 contre 8, avec pseudo-code.</li>
    <li><b>Priorité n°1 : que ça marche bien. Priorité n°2 : respecter les classes et les sorts de DAoC.</b> Le nom et l'icône sont ceux de The Last Deal, mais derrière chaque sort est le sort DAoC (données OpenDAoC). Les sorts du test sont des doublures.</li></ul>
    <div class="anim-dl ${pris[C.idCoder]?"pris-ok":""}"><span class="fn"><b>CODER le combat mobile</b> (.md pour ton Claude)</span><div class="acts"><a class="btn sm pri" href="${C.coder}" download data-pris="${C.idCoder}">⬇ Lisez-moi Claude .md</a></div>
      ${pris[C.idCoder]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris[C.idCoder])}</span>`:""}</div></section>
  <section class="bloc"><h2>Jouer</h2>
    <div class="anim-dl"><span class="fn"><b>Le test</b> · tutoriel puis missions, questions après chaque mission</span><div class="acts"><a class="btn sm pri" href="${C.lien}" target="_blank" rel="noopener">▶ Jouer</a><a class="btn sm" href="${C.essai}" target="_blank" rel="noopener">Version d'essai</a></div></div>
    <img src="${C.image}" alt="Aperçu des missions du test" loading="lazy" style="width:100%;border-radius:var(--r);margin-top:12px"></section>
  <section class="bloc"><h2>À télécharger</h2>
    <div class="anim-dl ${ok?"pris-ok":""}"><span class="fn"><b>Rapport du test</b> (PDF, à lire) et <b>fichier pour ton Claude</b> (.md)</span>
      <div class="acts"><a class="btn sm pri" href="${C.rapport}" download data-pris="${C.id}">⬇ Rapport PDF</a><a class="btn sm" href="${C.md}" download>⬇ Fichier .md</a></div>
      ${ok?`<span class="etat">✓ Téléchargé le ${dateCourte(ok)}</span>`:""}</div></section>
  <section class="bloc"><h2>Ce qui a été livré, version par version</h2>
    <ul class="regles">${C.versions.map(v => `<li><b>${esc(v[0])}</b> (${esc(v[1])}) : ${esc(v[2])}</li>`).join("")}</ul></section>`;
}

function ficheFamiliers(){
  const F = EXTRA.familiers, ok = pris[F.id];
  $("#fiche").innerHTML = `<div class="tete"><h1>Familiers</h1>
    <div class="tags"><span class="tag daoc">D'après DAoC et le code d'OpenDAoC</span><span class="tag">9 classes sur 33</span><span class="tag">${F.valides.length} familiers validés en 3D, les 9 classes</span></div>
    <ul class="regles"><li><b>Ce qu'il y a</b> : qui a un familier, à quel niveau (88 % du niveau du joueur en général, fixé à l'invocation), sa puissance, les commandes, les règles du charme, et la recette pour ton moteur (partie 4 du document, fichiers et lignes d'OpenDAoC cités).</li>
    <li><b>Dans ta feuille Sorts</b>, tous les sorts d'invocation et de charme sont encore « Pas encore lançable ».</li>
    <li><b>Modèles 3D</b> : ${F.valides.length} validés, téléchargeables plus bas (15 000 triangles environ, texture 2048, un seul matériau). <b>Pas encore d'os ni d'animation</b> : ils arrivent ensuite, même dossier, nouveau fichier.</li></ul></div>
  <section class="bloc"><h2>Un familier par classe (validé par Emmanuel le 6 déc.)</h2>
    <ul class="regles"><li><b>Un seul familier par classe</b>, unique à sa classe. Ce n'est que l'apparence : force, niveau et règles viennent de DAoC.</li>
    <li><b>Pas de monstres à charmer en jeu</b> : Chimiste, Clairon et Herboriste invoquent leur familier mais gardent les règles du charme DAoC (niveau, pulsation, casse qui retourne la créature, coûts).</li>
    <li><b>Squelettes réservés au Fossoyeur</b>. Le Guérisseur n'a que le loup (DAoC tirait au hasard loup, lynx, ours ou esprit).</li></ul>
    <table class="tr" style="width:100%"><tr><th>Classe</th><th>DAoC</th><th>Faction</th><th>Familier</th><th>Sorte</th><th>État</th></tr>${F.choix.map(c => `<tr>${c.map((x,i) => `<td>${i===3?`<b>${esc(x)}</b>`:esc(x)}</td>`).join("")}</tr>`).join("")}</table>
    </section>
  <section class="bloc"><h2>Familiers validés en 3D</h2>
    <ul class="regles"><li>Faits d'après le dessin validé, dans le style du jeu. Taille dans le fichier : à régler en jeu par rapport au joueur (le dessin montre la proportion voulue).</li></ul>
    ${F.valides.map(v => { const b = "assets/familiers/"+v[0]+"/", id = "fam:"+v[0]+":v1", pv = pris[id]; return `<div class="anim-dl ${pv?"pris-ok":""}" style="display:block">
      <span class="fn"><b>${esc(v[4])}</b> · ${esc(v[1])} (${esc(v[2])}) · ${esc(v[3])} · ${esc(v[5])}</span>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:8px 0">
        <img src="${b}dessin.webp" alt="Dessin validé" loading="lazy" style="width:100%;border-radius:var(--r)">
        <img src="${b}3d.webp" alt="Rendu 3D" loading="lazy" style="width:100%;border-radius:var(--r)">
        <video src="${b}tourne.mp4" muted loop autoplay playsinline style="width:100%;border-radius:var(--r)"></video></div>
      <div class="acts"><button class="btn sm" data-3d="${b}${v[0]}.glb" data-t="${esc(v[4])}">Voir en 3D</button><a class="btn sm pri" href="${b}${v[0]}.glb" download data-pris="${id}">⬇ Télécharger .glb</a>${(v[6]||[]).map(c => `<a class="btn sm" href="${b}${v[0]}-${c[0]}.glb" download>⬇ ${esc(c[1])}</a>`).join("")}</div>
      ${pv?`<span class="etat">✓ Téléchargé le ${dateCourte(pv)}</span>`:""}</div>`; }).join("")}</section>
  <section class="bloc"><h2>Le premier choix du 6 déc. (avant les dessins)</h2>
    <img src="${F.planche9}" alt="Les 9 familiers du premier choix" loading="lazy" style="width:100%;border-radius:var(--r)">
    <p class="fn">Remplacé par le tableau du haut. Les fichiers 3D du kit Bestiaire ne sont pas sur cette page (licence).</p></section>
  <section class="bloc"><h2>À télécharger</h2>
    <div class="anim-dl ${ok?"pris-ok":""}"><span class="fn"><b>L'étude complète</b> (.md) et les données extraites d'OpenDAoC : 196 sorts liés aux familiers, 62 modèles (taille, vitesse, pouvoirs)</span>
      <div class="acts"><a class="btn sm pri" href="${F.doc}" download data-pris="${F.id}">⬇ Étude .md</a><a class="btn sm" href="${F.sorts}" download>⬇ Sorts .tsv</a><a class="btn sm" href="${F.modeles}" download>⬇ Modèles .tsv</a></div>
      ${ok?`<span class="etat">✓ Téléchargé le ${dateCourte(ok)}</span>`:""}</div></section>
  <section class="bloc"><h2>Anciennes bases essayées le 5 déc. (remplacées)</h2><img src="${F.planche}" alt="Bases 3D retenues pour les familiers" loading="lazy" style="width:100%;border-radius:var(--r)"></section>`;
  brancher();
}

function ficheWestern(){
  const W = EXTRA.western;
  const vis = W.persos.filter(p => p.k);
  const nomsPris = pris["nomsia:v1"];
  $("#fiche").innerHTML = `<div class="tete"><h1>Western v2 · visuels de classe</h1>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">🧪 Nouveau : Gardien du Gué v7 à tester</span><span class="tag">${vis.length} visuels du 12 déc. (ancienne direction)</span><span class="tag">Homme et femme, sans arme</span><span class="tag">Base : packs Synty</span></div>
    <div id="alerteNoms" style="border:3px solid #c62828;background:#fdecea;color:#7f0000;border-radius:var(--r);padding:12px 14px;margin:10px 0">
      <p style="margin:0 0 6px;font-size:18px"><b>⚠️🔺 À LIRE AVANT DE TÉLÉCHARGER LES NOUVEAUX PERSOS</b></p>
      <p style="margin:0 0 6px"><b>Les noms des maisons, des races et des classes ont changé.</b> Les fichiers ci-dessous portent les NOUVEAUX noms. Donne d'abord ce LISEZ-MOI à ton IA, sinon elle va se tromper de race ou de classe en les branchant dans ton moteur.</p>
      <p style="margin:0 0 8px">Dedans : ancien nom → nouveau nom (3 maisons, 12 races, 33 classes), quelle race peut jouer quelle classe, et comment brancher les fichiers. Tes <code>id_code</code> et tes chiffres ne changent pas.</p>
      <a class="btn sm pri" style="background:#c62828;border-color:#c62828" href="assets/western/LISEZ-MOI-IA_nouveaux-noms.md" download data-pris="nomsia:v1">⬇ LISEZ-MOI des nouveaux noms pour ton IA</a>
      ${nomsPris?`<span class="etat">✓ Téléchargé le ${dateCourte(nomsPris)}</span>`:""}
    </div>
    ${blocGardienV7()}
    ${blocPersosBlender1()}
    <h2 style="margin:22px 0 4px">🗄️ Visuels de classe du 12 déc. (ancienne direction)</h2>
    <p style="background:#fff3e0;border-left:4px solid #ef6c00;padding:8px 10px;border-radius:6px;margin:6px 0"><b>Ces ${vis.length} visuels ne sont plus la référence finale.</b> Ils restent téléchargeables pour tes tests de foule et de moteur, mais les tenues vont changer avec la nouvelle direction ci-dessus.</p>
    <ul class="regles"><li><b>Ce que c'est</b> : un visuel par classe, décliné sur chaque race qui peut la jouer. Chaque maison se reconnaît de loin (La Compagnie bleu marine et rouge, The River vert sapin, Les Bannis noir et foulard rouge).</li>
    <li><b>Ce qu'on te demande</b> : est-ce que ce poids (environ 2 000 triangles) tourne bien dans ton moteur, en foule ? Mets tes mesures et ton avis dans #classes sur Discord.</li>
    <li><b>Pas d'arme sur les corps</b> : les armes sont des objets à part, accrochés à l'os de la main. Les revolvers restent l'arme à feu du jeu.</li>
    <li><b>Pour ton IA</b> : chaque visuel a aussi son LISEZ-MOI (format, orientation, taille de la race).</li></ul>
    <div class="acts"><a class="btn sm" href="https://drive.google.com/drive/folders/${W.drive}" target="_blank" rel="noopener">📁 Dossier Drive Western v2</a></div></div>
  ${W.persos.map(p => { if (!p.k) return `<h2 style="margin:18px 0 4px">🤠 ${esc(p.maison)}</h2>`; const b = "assets/western/" + p.k + "/"; const id = "western:" + p.k + ":" + (p.v||"v1"); const glbs = p.glbs || [[p.glb, `Modèle jeu .glb (${p.tri} tri)`, ""]]; return `<section class="bloc"><h2>${esc(p.nom)}</h2>
    <div class="tags"><span class="tag">${esc(p.tri)} triangles</span><span class="tag">${esc(p.anim||"Sans animation")}</span><span class="tag">Statut : ${esc(p.statut||"à tester")}</span></div>
    <p class="fn">${esc(p.note)}</p>
    <img src="${b}rendu.webp" alt="${esc(p.nom)}" loading="lazy" style="width:100%;border-radius:var(--r);margin:8px 0">
    ${p.renduNote===""?"":`<p class="fn">${esc(p.renduNote||"Rendu de la version très détaillée (vitrine, pas pour le jeu). Le fichier à tester est la version jeu ci-dessous.")}</p>`}
    <details><summary>${esc(p.plancheTitre||"Les 3 tenues essayées")}</summary><img src="${b}planche.webp" alt="${esc(p.plancheTitre||"planche")}" loading="lazy" style="width:100%;border-radius:var(--r);margin-top:8px"></details>
    <div class="acts" style="margin-top:8px">${glbs.map(([f, lib, suf]) => `<a class="btn sm pri" href="${b}${f}" download data-pris="${id}${suf}">⬇ ${esc(lib)}</a>`).join("")}<a class="btn sm pri" href="${b}${p.lisez}" download>⬇ LISEZ-MOI pour ton IA</a>${glbs.map(([f, lib]) => `<button class="btn sm" data-3d="${b}${f}" data-t="${esc(p.nom)}">Voir en 3D${glbs.length>1?" · "+esc(lib.split(" ")[0]):""}</button>`).join("")}${p.drive?`<a class="btn sm" href="https://drive.google.com/drive/folders/${p.drive}" target="_blank" rel="noopener">📁 Dossier Drive</a>`:""}</div>
    ${pris[id]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris[id])}</span>`:""}</section>`; }).join("")}
  <section class="bloc"><h2>📜 Lore et nouveaux noms</h2><p>Les noms validés des 3 maisons, 12 races et 33 classes, leur histoire et le tableau ancien nom → nouveau nom pour ton code sont dans l'onglet <a href="#noms" data-aller="noms">Lore et nouveaux noms</a>.</p></section>`;
  brancher();
  const l = document.querySelector('[data-aller="noms"]'); if (l) l.onclick = e => { e.preventDefault(); aller("noms"); };
}

function blocPersosBlender1(){
  const d = "assets/western/persos-blender-1/";
  const P = [["gardien-du-gue-cerfs-homme","Gardien du Gué · Les Cerfs · homme","2 792 tri · 17 couleurs"],["gardien-du-gue-cerfs-femme","Gardien du Gué · Les Cerfs · femme","2 430 tri · 18 couleurs"],["duelliste-gros-bras-homme","Le Duelliste · Les Gros-Bras · homme","2 706 tri · 13 couleurs"],["duelliste-gros-bras-femme","Le Duelliste · Les Gros-Bras · femme","2 370 tri · 14 couleurs"],["duelliste-humains-homme","Le Duelliste · Humains · homme (bonus)","2 692 tri · 13 couleurs"],["duelliste-humains-femme","Le Duelliste · Humains · femme (bonus)","2 320 tri · 14 couleurs"]];
  return `<section class="bloc" id="persosBlender1" style="border:3px solid #2e7d32">
    <h2>🧪 À tester dans le jeu : persos construits dans Blender, essai 1 (14 déc.)</h2>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">À tester dans le jeu</span><span class="tag">Ta méthode du 14 déc.</span><span class="tag">6 persos · 2 320 à 2 792 tri</span><span class="tag">1 matériau · nuancier du kit · une case par face</span></div>
    <p class="fn">Construits pièce par pièce par des scripts Blender à partir des corps du kit POLYGON Western, sans générateur 3D. Contrôles passés sur chaque fichier : 1 maillage, 1 matériau, 1 image, une case du nuancier par face, moins de 3 000 triangles, pieds à zéro, envergure 2,05 m, ni squelette, ni animation, ni arme.</p>
    <p style="background:#fff3e0;border-left:4px solid #ef6c00;padding:8px 10px;border-radius:6px;margin:6px 0"><b>🔒 Les .glb ne sont pas sur cette page</b> : ils dérivent du kit acheté, donc ils sont dans un dossier Drive privé (toi seul y as accès) et dans le canal Discord #livraisons. Ici, seulement les images.</p>
    <div class="acts"><a class="btn sm pri" href="https://drive.google.com/drive/folders/1pv-uiXYafdVJw3S1MIWyGgvr8KAeob5G" target="_blank" rel="noopener">🔒 Dossier Drive privé (zip + LISEZ-MOI)</a></div>
    <ul class="regles"><li><b>Tête à 1,79 ou 1,80 m</b> (1,76 pour les Gros-Bras), pas 1,75 : c'est la hauteur des corps du kit, non écrasée. Tu préfères 1,75 ou la valeur du kit ?</li>
    <li><b>Hommes entre 2 692 et 2 792 triangles</b> : sous ta limite de 3 000, au-dessus de la cible de 2 500.</li>
    <li><b>Gardien du Gué pour Les Cerfs</b> : ce couple n'est pas dans le tableau races x classes, Emmanuel l'a voulu pour tester une race difficile.</li>
    <li><b>Têtes du kit</b> (avec nez), pas la tête en boîte. Tête et chapeau des hommes autour de 17 à 18 % des triangles, sous ta fourchette de 20 à 28 %.</li>
    <li><b>Les Bannis</b> : la dominante rouge est refusée par Emmanuel. Ce sera noir et gris foncé, rouge en accent.</li>
    <li><b>Duelliste homme à 13 couleurs</b>, une sous ta fourchette de 14 à 18.</li>
    <li><b>Quand le squelette est attaché</b>, envoie tes captures, surtout des épaules des Gros-Bras et de la jupe de plaques du Gardien.</li></ul>
    ${P.map(([k, t, n]) => `<details><summary>${esc(t)} · ${esc(n)}</summary><img src="${d}${k}.webp" alt="${esc(t)}" loading="lazy" style="width:100%;border-radius:var(--r);margin-top:8px"></details>`).join("")}
  </section>`;
}

function blocGardienV7(){
  const b = "assets/western/gardien-v7/", id = "gardien:v7", d = "assets/western/direction-14dec/";
  return `<section class="bloc" id="gardienV7" style="border:3px solid #2e7d32">
    <h2>🧪 À tester dans le jeu : Gardien du Gué v7 (14 déc.)</h2>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">À tester dans le jeu</span><span class="tag">The River · tank · Humains homme</span><span class="tag">2 000 triangles</span><span class="tag">Sans arme, sans squelette</span></div>
    <p class="fn">Premier modèle 3D de la nouvelle direction des maisons, validé par Emmanuel le 14 déc. 1,95 m avec le chapeau, envergure 2,05 m, bras 1,36 m, pieds écartés de 34 cm, entrejambe 0,81 m (ton guide : 0,85). Un seul matériau, couleurs dans une petite image réduite à 17 teintes à plat.</p>
    <img src="${b}planche.webp" alt="Gardien du Gué v7" loading="lazy" style="width:100%;border-radius:var(--r);margin:8px 0">
    <ul class="regles"><li><b>Limites connues</b> : couleurs dans une image et pas une par face, écailles peintes et pas en relief, mains en poings, ni squelette ni animation.</li>
    <li><b>Ce qu'on te demande</b> : 1) est-ce qu'il se charge et tourne bien, en foule ? 2) est-ce que le rendu te va ? 3) qu'est-ce qu'il te faut pour l'animer ?</li>
    <li style="color:#7f0000"><b>❓ Question ouverte</b> : l'outil 3D tient les tailles mais ne sait pas faire « une couleur par face » sans abîmer le visage et les écailles. Ton moteur peut-il accepter une petite image de couleurs à plat au lieu d'une couleur par face, et environ 5 000 triangles au lieu de 2 000 si besoin ?</li></ul>
    <div class="acts" style="margin-top:8px"><a class="btn sm pri" href="${b}gardien-du-gue_humains_v7_2000tri.glb" download data-pris="${id}">⬇ Modèle .glb (2 000 tri)</a><a class="btn sm pri" href="${b}LISEZ-MOI.md" download>⬇ LISEZ-MOI</a><a class="btn sm pri" href="${b}LISEZ-MOI-IA_gardien-v7.md" download>⬇ LISEZ-MOI pour ton IA</a><button class="btn sm" data-3d="${b}gardien-du-gue_humains_v7_2000tri.glb" data-t="Gardien du Gué v7">Voir en 3D</button>${EXTRA.western.driveV7?`<a class="btn sm" href="https://drive.google.com/drive/folders/${EXTRA.western.driveV7}" target="_blank" rel="noopener">📁 Dossier Drive</a>`:""}</div>
    ${pris[id]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris[id])}</span>`:""}
    <h3 style="margin:16px 0 4px">🧭 La nouvelle direction des maisons (dessins, pas encore en 3D)</h3>
    <ul class="regles"><li><b>La Compagnie</b> : cavalerie de l'armée, années 1870.</li>
    <li><b>The River</b> : une alliance de peuples de la rivière, une culture par classe, liée par le vert forêt, les perles turquoise et un pendentif en pierre.</li>
    <li><b>Les Bannis</b> : un mélange de mineur, bagnards (rayures gris foncé et noir), médecins, une coupeuse de télégraphe, une bagarreuse de saloon et un chef bandit au sombrero doré.</li>
    <li>Même code de rôle dans les 3 maisons : tank le plus large, soin en blanc, soutien en cape or, mage en long manteau violet, furtif le plus sombre et visage couvert, combat avec une écharpe rouge. Pas de torse nu.</li></ul>
    <details><summary>The River : planche de direction (11 classes)</summary><img src="${d}river-mixte.webp" alt="The River, nouvelle direction" loading="lazy" style="width:100%;border-radius:var(--r);margin-top:8px"><p class="fn">1 Gardien du Gué · 2 Protecteur · 3 Bûcheron · 4 Lame-Double · 5 Pisteur · 6 La Nuit · 7 Conteur · 8 Guérisseur · 9 Sourcier · 10 Feu-Follet · 11 Cartomancien</p></details>
    <details><summary>Les Bannis : planche de direction (10 classes)</summary><img src="${d}bannis-final.webp" alt="Les Bannis, nouvelle direction" loading="lazy" style="width:100%;border-radius:var(--r);margin-top:8px"><p class="fn">1 Cogneur · 2 Saboteur · 3 Enragé · 4 Chasseur de primes · 5 Coupe-Gorge · 6 Gueulard · 7 Le Doc · 8 Contrebandier · 9 Fossoyeur · 10 La Mèche</p></details>
  </section>`;
}

function ficheNoms(){
  const N = window.NOMS || {maisons:[],races:[],classes:[]};
  const FAC = {}; N.maisons.forEach(m => FAC[m.id_code] = m.nouveau_nom);
  const td = x => `<td style="padding:4px 6px;border-bottom:1px solid #ddd;vertical-align:top">${x}</td>`;
  const tab = (tete, lignes) => `<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14px"><tr>${tete.map(t => `<th style="text-align:left;padding:4px 6px;border-bottom:2px solid #999">${t}</th>`).join("")}</tr>${lignes.join("")}</table></div>`;
  $("#fiche").innerHTML = `<div class="tete"><h1>Lore et nouveaux noms</h1>
    <div class="tags"><span class="tag">Validés par Emmanuel le 11 déc.</span><span class="tag">3 maisons · 12 races · 33 classes</span><span class="tag">Visuels pas encore validés</span></div>
    <ul class="regles"><li><b>Ce qui change</b> : seulement les noms affichés et l'histoire. Les identifiants de ton code (<code>id_code</code>) et les chiffres de chaque race et classe ne changent pas.</li>
    <li><b>Pour ton IA</b> : télécharge le tableau de correspondance (JSON pour le code, Markdown pour le lire) et le lore.</li>
    ${N.a_trancher.length?`<li><b>À trancher</b> : ${N.a_trancher.map(esc).join(" ")}</li>`:""}</ul>
    <div class="acts"><a class="btn sm pri" href="assets/western/correspondance-noms.json" download data-pris="noms:v2">⬇ Correspondances .json (pour le code)</a><a class="btn sm pri" href="assets/western/correspondance-noms.md" download>⬇ Correspondances .md (à lire)</a><a class="btn sm pri" style="background:#c62828;border-color:#c62828" href="assets/western/LISEZ-MOI-IA_nouveaux-noms.md" download>⬇ LISEZ-MOI nouveaux noms pour ton IA</a><a class="btn sm" href="assets/western/lore.js" download>⬇ Lore (.js)</a></div></div>
  <section class="bloc"><h2>🔁 Maisons</h2>${tab(["id_code","Ancien nom","Nouveau nom"], N.maisons.map(m => `<tr>${td(`<code>${esc(m.id_code)}</code>`)}${td(esc(m.ancien_nom))}${td(`<b>${esc(m.nouveau_nom)}</b>`)}</tr>`))}</section>
  <section class="bloc"><h2>🔁 Races (12)</h2>${tab(["id_code","Maison","Ancien nom","Nouveau nom"], N.races.map(r => `<tr>${td(`<code>${esc(r.id_code)}</code>`)}${td(esc(FAC[r.maison]))}${td(esc(r.ancien_nom))}${td(`<b>${esc(r.nouveau_nom)}</b>`)}</tr>`))}</section>
  <section class="bloc"><h2>🔁 Classes (33)</h2>${tab(["n°","Maison","Ancien nom","Nouveau nom"], N.classes.map(c => `<tr>${td(c.num)}${td(esc(FAC[c.maison]))}${td(esc(c.ancien_nom))}${td(`<b>${esc(c.nouveau_nom)}</b>${c.a_trancher?' <span class="mini" style="background:#f5b301;color:#222">à trancher</span>':""}${c.change?"":' <span style="opacity:.6">(inchangé)</span>'}`)}</tr>`))}</section>
  ${blocLore()}`;
  brancher();
}

function blocLore(){
  const L = window.LORE || []; if (!L.length) return "";
  const maisons = L.filter(e => e.type === "maison");
  const carte = e => `<details style="border:1px solid var(--bord,#ddd);border-radius:var(--r);padding:8px 10px;margin:6px 0"><summary><b>${esc(e.nom)}</b> · <i>${esc(e.accroche)}</i></summary>
    <p style="margin:6px 0;line-height:1.45"><b>D'où ils viennent</b> : ${esc(e.origine)}</p><p style="margin:6px 0;line-height:1.45"><b>Pourquoi ce camp</b> : ${esc(e.pourquoi_ce_camp)}</p><p style="margin:6px 0;line-height:1.45"><b>Ce que tu choisis</b> : ${esc(e.en_jeu)}</p></details>`;
  return `<section class="bloc"><h2>📜 Les 3 maisons, leurs 12 races et leurs 33 classes (noms et lore validés le 11 déc.)</h2>
    <ul class="regles"><li>Les <b>noms</b> et le <b>lore</b> sont validés par Emmanuel. Les <b>visuels</b> ne le sont pas encore : les modèles 3D arrivent race par race.</li><li>Les chiffres de chaque race ne changent pas, seuls le nom, l'histoire et l'apparence changent.</li></ul>
    ${maisons.map(m => { const cl = (window.CLASSES||{})[m.id] || []; return `<h3 style="margin:14px 0 4px">${esc(m.nom)}</h3>${carte(m)}${L.filter(e => e.maison === m.id).map(carte).join("")}${cl.length?`<p style="margin:8px 0;line-height:1.5"><b>Ses ${cl.length} classes (noms validés le 11 déc.)</b> : ${cl.map(x => esc(x.replace("(nom à confirmer)","(à trancher)"))).join(" · ")}</p>`:""}`; }).join("")}</section>`;
}

function ficheLowpoly(){
  const L = EXTRA.lowpoly;
  $("#fiche").innerHTML = `<div class="tete"><h1>Persos low poly · foule mobile</h1>
    <div class="tags"><span class="tag">Validés par Emmanuel le 10 déc.</span><span class="tag">${L.persos.length} personnages</span><span class="tag">Environ 2 000 triangles, 9 animations</span></div>
    <ul class="regles"><li><b>But</b> : savoir si ton moteur tient 400 personnages à l'écran sur téléphone avec des modèles d'environ 2 000 triangles (une version proche et une version de loin, 9 animations chacun).</li>
    <li><b>Télécharge directement</b> les deux .glb de chaque personnage (proche et loin, les 9 animations sont dedans). Le dossier Drive garde en plus les planches et le LISEZ-MOI.</li></ul></div>
  <section class="bloc" style="border:3px solid #e0453a;background:rgba(224,69,58,.08)"><h2>📱 Le banc d'essai : à mesurer sur ton téléphone</h2>
    <ul class="regles"><li>Il affiche la Ramure style kit, 400 personnages par défaut.</li>
    <li>Ouvre le lien sur ton téléphone, appuie sur « Mesurer 15 s », puis colle le résultat dans le canal #moteur-et-perfs du Discord.</li></ul>
    <div class="acts"><a class="btn sm pri" href="${L.banc}" target="_blank" rel="noopener">▶ Ouvrir le banc d'essai</a></div></section>
  ${L.persos.map(p => { const b = "assets/lowpoly/" + p[0] + "/"; return `<section class="bloc"><h2>${esc(p[1])}</h2>
    <div class="tags"><span class="tag">Proche : ${esc(p[2])} triangles</span><span class="tag">Loin : ${esc(p[3])} triangles</span><span class="tag">9 animations</span></div>
    <p class="fn">${esc(p[5])}</p>
    <img src="${b}vues.webp" alt="${esc(p[1])} : vues de tour" loading="lazy" style="width:100%;border-radius:var(--r);margin:8px 0">
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px"><img src="${b}animations.webp" alt="Animations" loading="lazy" style="width:100%;border-radius:var(--r)"><img src="${b}loin.webp" alt="Version de loin" loading="lazy" style="width:100%;border-radius:var(--r)"></div>
    <div class="acts" style="margin-top:8px"><a class="btn sm pri" href="${b}${p[6]}" download data-pris="lowpoly:${p[0]}:proche:v1">⬇ Modèle proche .glb (${esc(p[2])} tri)</a><a class="btn sm pri" href="${b}${p[7]}" download data-pris="lowpoly:${p[0]}:loin:v1">⬇ Modèle de loin .glb (${esc(p[3])} tri)</a><button class="btn sm" data-3d="${b}${p[6]}" data-t="${esc(p[1])}">Voir en 3D</button><a class="btn sm" href="https://drive.google.com/drive/folders/${p[4]}" target="_blank" rel="noopener">📁 Dossier Drive (planches, LISEZ-MOI)</a></div>
    ${pris["lowpoly:"+p[0]+":proche:v1"]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris["lowpoly:"+p[0]+":proche:v1"])}</span>`:""}</section>`; }).join("")}`;
  brancher();
}

// ---- Usine à design (10 déc.) : 4 héros par race + classe, à voter. Vote = ligne dans le tableur caché (onglet usine-design),
// même format que la page de suivi : {id,titre,quand,action:"vote",design,qui,note}. Le vote d'Aylic est aussi gardé dans son navigateur.
const UD_RELAIS = "https://script.google.com/macros/s/AKfycbyFQ5YPNwOLwYAyQ-OKNrj-G7sPbjjCpOGppbQcjLdenbzUICe6vuV2oW3lbaLjduyd/exec";
let udF = {faction:"", race:"", classe:""};
function udVotes(){ try { return JSON.parse(localStorage.getItem("ud-votes-aylic") || "{}") || {}; } catch(e){ return {}; } }
function udQui(){
  let q = null; try { q = localStorage.getItem("tld-qui"); } catch(e){}
  if (!q) { q = (prompt("Qui vote ? (ton prénom)", "Aylic") || "").trim().slice(0,30); if (q) try { localStorage.setItem("tld-qui", q); } catch(e){} }
  return q;
}
function udTitre(c){ return `${c.race}${c.sexe?" "+c.sexe.toLowerCase():""} · ${c.classe}`; }
function ficheUsine(){
  const U = window.USINE || {cartes:[]}, V = udVotes();
  const val = k => [...new Set(U.cartes.map(c => c[k]))].sort();
  const sel = (k, lib) => `<label style="display:inline-flex;gap:6px;align-items:center;margin:0 10px 6px 0">${lib} <select data-udf="${k}"><option value="">Toutes</option>${val(k).map(v => `<option${udF[k]===v?" selected":""}>${esc(v)}</option>`).join("")}</select></label>`;
  const C = U.cartes.filter(c => (!udF.faction||c.faction===udF.faction) && (!udF.race||c.race===udF.race) && (!udF.classe||c.classe===udF.classe));
  $("#fiche").innerHTML = `<div class="tete"><h1>Usine à design · ABANDONNÉE</h1>
    <div class="tags"><span class="tag" style="background:#c62828;color:#fff">Abandonnée par Emmanuel le 11 déc. · rien à voter ni à intégrer</span><span class="tag">${U.cartes.length?U.cartes.length+" carte"+(U.cartes.length>1?"s":"")+" sur 89 combinaisons":"Premiers héros en cours"}</span><span class="tag">Dessins seulement, pas de 3D</span></div>
    <ul class="regles"><li><b>Le principe</b> : dans le jeu, le joueur choisit sa classe, puis sa race, puis <b>un des 4 héros</b> (2 hommes et 2 femmes). Chaque héros a son nom, son allure et son caractère (plus tard ses compétences et ses skins).</li>
    <li><b>Ce qu'on te demande</b> : vote pour ton héros préféré sur chaque carte (un vote par carte, tu peux changer). Rien n'est à intégrer pour l'instant : la 3D sera faite seulement sur les héros retenus.</li>
    <li>Ton vote part dans le tableur du projet. Pour voir tous les votes et écrire un retour : <a href="${U.suivi}" target="_blank" rel="noopener">page de suivi, onglet Usine à design</a> (choisis « Aylic » en haut).</li></ul></div>
  ${U.cartes.length?`<section class="bloc"><h2 style="margin-top:0">Filtres</h2>${sel("faction","Faction")}${sel("race","Race")}${sel("classe","Classe")}</section>`:""}
  ${C.length ? C.map(c => `<section class="bloc"><h2>${esc(udTitre(c))} <span class="mini" style="background:#f5b301;color:#222">à voter</span></h2>
    <div class="tags"><span class="tag">${esc(c.faction)}</span><span class="tag">${esc(c.lot)}</span></div>
    ${c.note?`<p class="fn">${esc(c.note)}</p>`:""}
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:8px">${c.designs.map(d => { const moi = V[c.id]===d.id; return `<figure style="margin:0;border:2px solid ${moi?"#2e9d5b":"transparent"};border-radius:var(--r);padding:4px">
      <a href="assets/usine-design/${c.id}/${d.id}.webp" target="_blank" rel="noopener"><img src="assets/usine-design/${c.id}/${d.id}.webp" alt="${esc(d.heros)} : face et dos" loading="lazy" style="width:100%;border-radius:var(--r);background:#fff"></a>
      <figcaption><b>${esc(d.heros)}</b>${d.sexe?` <small>(${esc(d.sexe.toLowerCase())})</small>`:""}<br><i>« ${esc(d.phrase)} »</i><br><small>${esc(d.legende)}</small></figcaption>
      <div class="acts" style="margin-top:6px"><button class="btn sm${moi?"":" pri"}" data-udvote="${esc(c.id)}" data-d="${esc(d.id)}">${moi?"✓ Mon vote":"👍 Je vote pour lui"}</button></div></figure>`; }).join("")}${c.enCours?`<figure style="margin:0;border:2px dashed #999;border-radius:var(--r);padding:16px;display:flex;align-items:center;justify-content:center;text-align:center;min-height:160px"><figcaption>✏️ ${esc(c.enCours)}</figcaption></figure>`:""}</div></section>`).join("") : `<section class="bloc"><p>${U.cartes.length?"Aucune carte pour ces filtres.":"✏️ "+esc(U.enCours||"Premiers héros en cours.")}</p></section>`}`;
  document.querySelectorAll("[data-udf]").forEach(s => s.onchange = () => { udF[s.dataset.udf] = s.value; ficheUsine(); });
  document.querySelectorAll("[data-udvote]").forEach(b => b.onclick = () => {
    const c = U.cartes.find(x => x.id === b.dataset.udvote), q = udQui(); if (!c || !q) return;
    const V2 = udVotes(); V2[c.id] = b.dataset.d; try { localStorage.setItem("ud-votes-aylic", JSON.stringify(V2)); } catch(e){}
    const quand = new Date().toISOString();
    try { fetch(UD_RELAIS, {method:"POST", mode:"no-cors", keepalive:true, headers:{"Content-Type":"text/plain;charset=utf-8"},
      body: JSON.stringify({onglet:"usine-design", cle:["id","quand"], ligne:{id:c.id, titre:udTitre(c), quand, action:"vote", design:b.dataset.d, qui:q, note:"depuis la page d'Aylic"}})}).catch(()=>{}); } catch(e){}
    ficheUsine();
  });
}

function ficheRoues(){
  const R = window.ROUES || {regles:[], classes:[]};
  const MA = ["La Compagnie","The River","Les Bannis"];
  const td = x => `<td style="padding:4px 6px;border-bottom:1px solid #ddd;vertical-align:top">${x}</td>`;
  const pr = pris["roues:v1"];
  $("#fiche").innerHTML = `<div class="tete"><h1>Roues des classes</h1>
    <div class="tags"><span class="tag">Validées par Emmanuel le 12 déc.</span><span class="tag">33 classes</span><span class="tag">Nouveaux noms des classes</span></div>
    <ul class="regles"><li><b>Ce que c'est</b> : pour chaque classe, ce qu'il y a dans la roue de combat (boutons, sorts par rang, coups d'arme, opportunités, capacités de royaume avec leurs noms du jeu, animations). C'est la roue du test de combat v13.</li>
    <li><b>Pour ton IA</b> : donne-lui d'abord le LISEZ-MOI <code>ROUES-DES-CLASSES.md</code> (règles communes + résumé par classe), puis le JSON (tout le détail). Les classes portent les nouveaux noms : si ce n'est pas fait, donne-lui aussi le <a href="assets/western/LISEZ-MOI-IA_nouveaux-noms.md" download>LISEZ-MOI des nouveaux noms</a>.</li>
    <li><b>Pas encore définitif</b> : les coups d'arme n'ont pas de nom, ils s'appellent « arme n°k » pour l'instant.</li></ul>
    <div class="acts"><a class="btn sm pri" href="assets/roues/ROUES-DES-CLASSES.md" download data-pris="roues:v1">⬇ LISEZ-MOI des roues pour ton IA (.md)</a><a class="btn sm pri" href="assets/roues/roues-des-classes.json" download data-pris="roues:v1:json">⬇ Tout le détail (.json, 1,4 Mo)</a></div>
    ${pr?`<span class="etat">✓ Téléchargé le ${dateCourte(pr)}</span>`:""}</div>
  <section class="bloc"><h2>Règles communes</h2><ul>${R.regles.map(r => `<li>${esc(r)}</li>`).join("")}</ul></section>
  ${MA.map(m => `<section class="bloc"><h2>🤠 ${esc(m)}</h2><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14px"><tr><th style="text-align:left;padding:4px 6px">Classe</th><th style="text-align:left;padding:4px 6px">Boutons de la roue</th><th style="text-align:left;padding:4px 6px">Coups d'arme · opportunités</th><th style="text-align:left;padding:4px 6px">Anneau du joystick</th></tr>${R.classes.filter(c => c.m === m).map(c => `<tr>${td("<b>"+esc(c.c)+"</b>")}${td(Object.entries(c.b).map(([k,v]) => esc(k)+" "+v).join(", "))}${td(c.a+" · "+c.o)}${td(c.j.map(esc).join(", "))}</tr>`).join("")}</table></div></section>`).join("")}`;
  brancher();
}

function fichePaper(){
  const pr = pris["ui-paper:v1"], F = "https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14";
  $("#fiche").innerHTML = `<div class="tete"><h1>Interface dans Paper</h1>
    <div class="tags"><span class="tag">Validé par Emmanuel le 12 déc.</span><span class="tag">Vrais calques, 667 × 375</span><span class="tag">7 pages · 76 artboards</span></div>
    <div style="border:3px solid #1e4630;background:#eaf5ec;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:20px">👆 Maquette cliquable (59 écrans reliés)</b><br>Tous les écrans reliés entre eux : chaque bouton mène au bon écran (camp, faction, création, fiches, menu ≡, Sac…). C'est du HTML, réutilisable directement dans le code.<div class="acts" style="margin-top:10px"><a class="btn pri" href="paper-tout/prototype/" target="_blank" rel="noopener" data-pris="ui-paper:v1:proto">Ouvrir la maquette cliquable →</a><a class="btn" href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa5" target="_blank" rel="noopener">Écran de combat en calques (Paper) →</a></div></div>
    <div style="border:3px solid #7a2b12;background:#fff4e0;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:20px">🎨 Tout est dans le fichier Paper « Orderly yew »</b><br>Tous les écrans d'interface validés, en vrais calques à coder. Chaque page a en haut l'image de référence et en bas les calques.<div class="acts" style="margin-top:10px"><a class="btn pri" href="${F}" target="_blank" rel="noopener" data-pris="ui-paper:v1:lien">Ouvrir le fichier Paper →</a></div><small>Si Paper te dit que tu n'as pas accès, demande à Emmanuel de te partager le fichier.</small></div>
    <div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:12px;margin:10px 0"><b>⚠️ Ce qui est nouveau</b> : les <b>8 menus perso</b> sont nouveaux. Le reste (camp, factions, création du perso, fiches de classe et de peuple) est déjà dans l'onglet Menus (v2), mais il est maintenant <b>en calques à coder</b>.</div>
    <ul class="regles"><li><b>Pour coder vite</b> : ne recopie pas 33 fiches. Code le gabarit une fois et remplis-le avec <code>fiches-info.json</code> (le JSON fait foi). Pareil pour les 12 peuples et les 3 factions.</li>
    <li><b>Le code de départ existe</b> : chaque artboard vient d'un fichier HTML/CSS en flexbox (<code>paper-tout/html/</code> et <code>paper-menus-perso/html/</code>). Ton IA peut aussi demander le code d'un artboard à Paper.</li>
    <li><b>Pour ton IA</b> : donne-lui le LISEZ-MOI (liens des pages, jetons de couleur, polices Rye et Lora, défauts connus), puis le zip.</li></ul>
    <div class="acts"><a class="btn sm pri" href="paper-tout/LISEZ-MOI.md" download data-pris="ui-paper:v1">⬇ LISEZ-MOI (.md)</a><a class="btn sm" href="assets/ui-paper_tout.zip" download data-pris="ui-paper:v1:zip">⬇ Tout : HTML, images, JSON (.zip, 10 Mo)</a><a class="btn sm" href="paper-tout/fiches-info.json" download data-pris="ui-paper:v1:json">⬇ Textes des fiches (.json)</a><a class="btn sm" href="paper-tout/apercu.html" target="_blank" rel="noopener">Aperçu des écrans →</a><a class="btn sm" href="paper-menus-perso/apercu.html" target="_blank" rel="noopener">Aperçu des menus perso →</a></div>
    ${pr?`<span class="etat">✓ Téléchargé le ${dateCourte(pr)}</span>`:""}</div>
  <section class="bloc"><h2>💬 Chat et Ma Bande <span class="mini new">nouveau · validé le 12 déc.</span></h2>
    <ul class="regles"><li><b>Chat en jeu</b> : 3 états (fermé = petit bouton, aperçu = 3 dernières lignes, grand ouvert), filtres Tout / Groupe / Bande / Maison / Privé (une couleur par canal), onglet Bande.</li>
    <li><b>Ma Bande</b> (la guilde) : membres avec rang et niveau, mot du chef, inviter, chat et vocal de la Bande, rangs et droits, coffre, événements, quitter.</li>
    <li><b>Où coder</b> : HTML de départ dans <code>paper-tout/html/chat/</code> (6 écrans), section « Chat et Ma Bande » du LISEZ-MOI.</li></ul>
    <div class="acts"><a class="btn pri" href="paper-tout/prototype/#chat-apercu" target="_blank" rel="noopener" data-pris="chatbande:v1">Essayer dans la maquette cliquable →</a><a class="btn" href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa5" target="_blank" rel="noopener">Paper page 1 : combat + chat →</a><a class="btn" href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa4" target="_blank" rel="noopener">Paper page 6 : Ma Bande →</a></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin-top:10px"><figure style="margin:0"><img loading="lazy" src="assets/chat-bande/1-chat-ferme.webp" alt="Chat fermé" style="width:100%;height:auto;border-radius:6px"><figcaption style="font-size:13px">Chat fermé · <a href="assets/chat-bande/1-chat-ferme.png" download data-pris="chatbande:v1:1-chat-ferme">png</a></figcaption></figure><figure style="margin:0"><img loading="lazy" src="assets/chat-bande/2-chat-apercu.webp" alt="Chat en aperçu" style="width:100%;height:auto;border-radius:6px"><figcaption style="font-size:13px">Chat en aperçu · <a href="assets/chat-bande/2-chat-apercu.png" download data-pris="chatbande:v1:2-chat-apercu">png</a></figcaption></figure><figure style="margin:0"><img loading="lazy" src="assets/chat-bande/3-chat-ouvert.webp" alt="Chat grand ouvert" style="width:100%;height:auto;border-radius:6px"><figcaption style="font-size:13px">Chat grand ouvert · <a href="assets/chat-bande/3-chat-ouvert.png" download data-pris="chatbande:v1:3-chat-ouvert">png</a></figcaption></figure><figure style="margin:0"><img loading="lazy" src="assets/chat-bande/4-ma-bande.webp" alt="Ma Bande" style="width:100%;height:auto;border-radius:6px"><figcaption style="font-size:13px">Ma Bande · <a href="assets/chat-bande/4-ma-bande.png" download data-pris="chatbande:v1:4-ma-bande">png</a></figcaption></figure></div></section>
  <section class="bloc"><h2>Les pages du fichier Paper</h2><ul class="regles"><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/PaA" target="_blank" rel="noopener"><b>0 · LISEZ-MOI</b></a> : ce mode d'emploi</li><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa5" target="_blank" rel="noopener"><b>1 · Écran de combat</b></a> : référence v2 + garde des tanks</li><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa6" target="_blank" rel="noopener"><b>2 · Choix du camp et factions</b></a> : 1 écran + 1 gabarit faction</li><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa7" target="_blank" rel="noopener"><b>3 · Création du perso</b></a> : 1 écran</li><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa8" target="_blank" rel="noopener"><b>4 · 33 fiches de classe</b></a> : 1 seul gabarit, rempli par le JSON</li><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa9" target="_blank" rel="noopener"><b>5 · 12 fiches de peuple</b></a> : 1 seul gabarit, rempli par le JSON</li><li><a href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa4" target="_blank" rel="noopener"><b>6 · 8 menus perso</b></a> : nouveau : menu ≡, Mon perso, Sac, Montée de niveau, Spécialités, Compétences, Raccourcis, Atouts</li></ul></section>`;
  brancher();
}
function ficheMenus(){
  const pr = pris["menus:v2"], B = "assets/menus/";
  const vign = (src, t) => `<a href="${B}${src}" target="_blank" rel="noopener" style="display:block;text-decoration:none;color:inherit"><img loading="lazy" src="${B}${src}" alt="${esc(t)}" style="width:100%;height:auto;border-radius:6px"><span style="font-size:13px">${esc(t)}</span></a>`;
  const grille = h => `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px">${h}</div>`;
  $("#fiche").innerHTML = `<div class="tete"><h1>Menus du jeu · v2</h1>
    <div class="tags"><span class="tag">Validé par Emmanuel le 12 déc.</span><span class="tag">Même style que l'écran de combat</span><span class="tag">iPhone SE 667 × 375</span><span class="tag">3 camps · 33 classes · 12 peuples</span></div>
    <ul class="regles"><li><b>Le parcours</b> : choix du camp (bouton « i » sur chaque affiche) → page de la faction → création du perso (« i » sur le peuple et sur la classe) → fiche de classe ou fiche de peuple. « Retour » ramène toujours à l'écran d'avant.</li>
    <li><b>Les textes qui font foi sont dans <code>fiches-info.json</code></b>, pas sur les images : ce sont des maquettes, l'IA a parfois raté un accent ou un point de jauge.</li>
    <li><b>Couleur des rôles, partout</b> : bleu = tank, rouge = dégâts, vert = soin, doré = soutien.</li>
    <li><b>Pour ton IA</b> : donne-lui le LISEZ-MOI-IA puis le JSON. Le zip contient tout (textes et 50 maquettes). <b>Ça remplace l'ancienne maquette « Choisis ton camp » seule.</b></li></ul>
    <div class="acts"><a class="btn sm pri" href="${B}menus-v2_tout.zip" download data-pris="menus:v2">⬇ Tout le paquet (.zip, 12 Mo)</a><a class="btn sm" href="${B}LISEZ-MOI-IA_menus.md" download data-pris="menus:v2:ia">⬇ LISEZ-MOI pour ton IA (.md)</a><a class="btn sm" href="${B}fiches-info.json" download data-pris="menus:v2:json">⬇ Textes des fiches (.json)</a><a class="btn sm" href="${B}LISEZ-MOI.md" download data-pris="menus:v2:lisezmoi">⬇ LISEZ-MOI pour toi (.md)</a></div>
    ${pr?`<span class="etat">✓ Téléchargé le ${dateCourte(pr)}</span>`:""}</div>
  <section class="bloc"><h2>1 · Choisis ton camp</h2><img src="${B}img/1-choix-camp.webp" alt="Choix du camp" style="width:100%;height:auto;border-radius:8px"></section>
  <section class="bloc"><h2>2 · Pages des factions (bouton « i »)</h2>${grille(vign("img/2-faction-la-compagnie.webp","La Compagnie")+vign("img/2-faction-the-river.webp","The River")+vign("img/2-faction-les-bannis.webp","Les Bannis"))}</section>
  <section class="bloc"><h2>3 · Création du perso</h2><img src="${B}img/3-creation-perso.webp" alt="Création du perso" style="width:100%;height:auto;border-radius:8px"></section>
  <section class="bloc" id="menusClasses"><h2>4 · Fiches de classe (33)</h2><p>Chargement…</p></section>
  <section class="bloc" id="menusPeuples"><h2>5 · Fiches de peuple (12)</h2><p>Chargement…</p></section>`;
  brancher();
  fetch(B+"fiches-info.json").then(r=>r.json()).then(d=>{
    const parMaison = (arr, f) => ["La Compagnie","The River","Les Bannis"].map(m => { const l = arr.filter(x=>x.maison===m); return l.length?`<h3>${esc(m)}</h3>`+grille(l.map(f).join("")):""; }).join("");
    $("#menusClasses").innerHTML = `<h2>4 · Fiches de classe (${d.classes.length})</h2><p>Touche une fiche pour l'ouvrir en grand.</p>` + parMaison(d.classes, c => vign(c.image, `${c.nom} · ${c.role}`));
    $("#menusPeuples").innerHTML = `<h2>5 · Fiches de peuple (${d.races.length})</h2>` + parMaison(d.races, r => vign(r.image, `${r.nom} · ${r.taille}`));
  }).catch(()=>{ $("#menusClasses").innerHTML = "<h2>4 · Fiches de classe</h2><p>Les fiches sont dans le zip.</p>"; $("#menusPeuples").innerHTML = ""; });
}
function ficheEcran(){
  const pr = pris["ecran:v2"];
  $("#fiche").innerHTML = `<div class="tete"><h1>Écran de combat de référence · v2</h1>
    <div class="tags"><span class="tag">Validé par Emmanuel le 12 déc.</span><span class="tag">iPhone SE 667 × 375</span><span class="tag">Icônes « avis de recherche »</span></div>
    <ul class="regles"><li><b>Ce que c'est</b> : l'écran le plus chargé possible, montré en état caché (furtif). C'est la cible pour l'interface de combat sur téléphone. <b>Il remplace la v1.</b></li>
    <li><b>Pour ton IA</b> : donne-lui le LISEZ-MOI v2 (ce qui change, ce qui reste, mesures, légende des états), puis les deux images.</li>
    <li><b>Nouveau</b> : icônes « avis de recherche » ; plus de gros bouton familier (petit rond doré sur sa ligne, qui grossit seulement s'il faut relancer) ; Frapper en gros dans le coin et les 4 autres en arc (dans le jeu, plus gros que sur l'image) ; cible sur une ligne fine avec une seule barre de vie ; rôle = petit carré de couleur avec un logo ; Sprint, Se cacher et Cibler au-dessus du joystick ; caché = bords violets, perso transparent, badge FURTIF ; garde des tanks par un petit menu sur la ligne de l'allié.</li></ul>
    <div style="border:3px solid #7a2b12;background:#fff4e0;border-radius:12px;padding:12px;margin:10px 0"><b style="font-size:18px">🧭 Commence par la visite guidée</b><br>Chaque zone de l'écran est expliquée avec son image : groupe, familier, tes barres, furtif, boutons, cible, garde des tanks, roue, QTE.<div class="acts" style="margin-top:8px"><a class="btn pri" href="visite/" target="_blank" rel="noopener" data-pris="visite:v1">Ouvrir la visite guidée →</a><a class="btn" href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa2" target="_blank" rel="noopener">La même visite dans Paper →</a></div></div>
    <div class="acts"><a class="btn sm pri" href="assets/ecran/LISEZ-MOI-IA_ecran-combat-v2.md" download data-pris="ecran:v2">⬇ LISEZ-MOI v2 pour ton IA (.md)</a><a class="btn sm" href="assets/ecran/ecran-combat-reference-v2.png" download data-pris="ecran:v2:png">⬇ Écran de référence (.png)</a><a class="btn sm" href="assets/ecran/ecran-combat-garde-tank.png" download data-pris="ecran:v2:garde">⬇ Menu de garde des tanks (.png)</a></div>
    ${pr?`<span class="etat">✓ Téléchargé le ${dateCourte(pr)}</span>`:""}</div>
  <section class="bloc"><h2>L'écran de référence</h2><img src="assets/ecran/ecran-combat-reference-v2.webp" alt="Écran de combat de référence v2" style="width:100%;height:auto;border-radius:8px"></section>
  <section class="bloc"><h2>Garde des tanks</h2><p>Le tank touche un allié dans la liste du groupe et choisit Garder, Intercepter ou Protéger. Seul ce petit menu compte sur cette image, le reste est l'ancienne disposition.</p><img src="assets/ecran/ecran-combat-garde-tank.webp" alt="Menu de garde des tanks" style="width:100%;height:auto;border-radius:8px"></section>`;
  brancher();
}
