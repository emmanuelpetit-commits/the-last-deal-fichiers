// Onglets « Test de combat mobile » et « Familiers » (fil Discord, 6 déc. 2026).
// Fichier séparé de data.js : construire_donnees.py ne l'écrase pas.
window.EXTRA = {
  combat: {
    id: "combat-v12-rapport-1",
    lien: "test-combat/",
    essai: "test-combat/?essai=1",
    rapport: "assets/combat/rapport-test-combat-mobile.pdf",
    md: "assets/combat/UX-combat-mobile_pour-le-Claude-d-Aylic.md",
    image: "assets/combat/apercu-missions.png",
    versions: [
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
    id: "familiers-etude-1",
    doc: "assets/familiers/familiers-daoc-et-the-last-deal.md",
    sorts: "assets/familiers/sorts-familiers-opendaoc.tsv",
    modeles: "assets/familiers/modeles-familiers-opendaoc.tsv",
    planche: "assets/familiers/planche-bases-retenues.jpg",
    classes: [
      ["Invoqué permanent", "Spirite, Fossoyeur, Lanternier, Guérisseur, Chasseur de primes"],
      ["Invoqué court (20 à 60 s, 16 max)", "Ingénieur"],
      ["Monstre charmé", "Chimiste (permanent), Clairon et Herboriste (pulsé), Chasseur de primes (animaux, insectes)"]
    ]
  }
};

function ficheCombat(){
  const C = EXTRA.combat, ok = pris[C.id];
  $("#fiche").innerHTML = `<div class="tete"><h1>Test de combat mobile</h1>
    <div class="tags"><span class="tag daoc">Logique du combat sur téléphone</span><span class="tag">Version ${C.versions[0][0]}</span><span class="tag">Jouable dans le navigateur</span></div>
    <ul class="regles"><li><b>But</b> : vérifier que le combat de DAoC se joue au pouce sur téléphone avant que tu le codes : ciblage, soins, contrôle, riposte, familier, groupe de 8, 8 contre 8.</li>
    <li><b>Le rapport</b> réunit le test IA (12 testeurs IA naïfs et 1 000 joueurs simulés, verdict : jouable mais pas encore agréable) et les testeurs humains, anonymes. Le .md est fait pour ton Claude : règles exactes, sorts, missions, format des données, recommandations.</li></ul></div>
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
    <div class="tags"><span class="tag daoc">D'après DAoC et le code d'OpenDAoC</span><span class="tag">9 classes sur 33</span><span class="tag">Rien dans le moteur pour l'instant</span></div>
    <ul class="regles"><li><b>Ce qu'il y a</b> : qui a un familier, à quel niveau (88 % du niveau du joueur en général, fixé à l'invocation), sa puissance, les commandes, les règles du charme, et la recette pour ton moteur (partie 4 du document, fichiers et lignes d'OpenDAoC cités).</li>
    <li><b>Dans ta feuille Sorts</b>, tous les sorts d'invocation et de charme sont encore « Pas encore lançable ».</li>
    <li><b>Les modèles 3D ne sont pas encore validés</b> : la planche plus bas montre les bases libres de droits retenues pour essai.</li></ul></div>
  <section class="bloc"><h2>Qui a un familier</h2><ul class="regles">${F.classes.map(c => `<li><b>${esc(c[0])}</b> : ${esc(c[1])}</li>`).join("")}</ul></section>
  <section class="bloc"><h2>À télécharger</h2>
    <div class="anim-dl ${ok?"pris-ok":""}"><span class="fn"><b>L'étude complète</b> (.md) et les données extraites d'OpenDAoC : 196 sorts liés aux familiers, 62 modèles (taille, vitesse, pouvoirs)</span>
      <div class="acts"><a class="btn sm pri" href="${F.doc}" download data-pris="${F.id}">⬇ Étude .md</a><a class="btn sm" href="${F.sorts}" download>⬇ Sorts .tsv</a><a class="btn sm" href="${F.modeles}" download>⬇ Modèles .tsv</a></div>
      ${ok?`<span class="etat">✓ Téléchargé le ${dateCourte(ok)}</span>`:""}</div></section>
  <section class="bloc"><h2>Bases 3D à l'essai (pas validées)</h2><img src="${F.planche}" alt="Bases 3D retenues pour les familiers" loading="lazy" style="width:100%;border-radius:var(--r)"></section>`;
}
