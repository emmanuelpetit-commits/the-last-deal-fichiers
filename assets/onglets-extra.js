// Onglets « Test de combat mobile » et « Familiers » (fil Discord, 6 déc. 2026).
// Fichier séparé de data.js : construire_donnees.py ne l'écrase pas.
window.EXTRA = {
  western: {
    id: "western-11dec",
    drive: "14sDrfiaua8T3nFDNQF6FcSe_e76vUhBa",
    persos: [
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
      ["v10", "5 déc.", "Groupes de 8 (liste en 2 colonnes au-delà de 4). Fenêtre du familier : Attaque, Suis/Reste, Humeur, Viens ici, Va là, Relâcher."],
      ["v9", "5 déc.", "Version d'essai (?essai=1) : n'importe quelle mission, sans questions. Barres du groupe : effets positifs à gauche, négatifs à droite. Pas de raccourci pour enlever poison ou hébétement : le soigneur guette."],
      ["v8", "5 déc.", "5 corrections du test IA : cadre de cible, ciblage évident, fenêtres d'action de 2,5 s, fiole en vrai bouton, moins de boutons. Jouable depuis Facebook et Messenger (rotation forcée)."],
      ["v7", "5 déc.", "2 bugs corrigés : riposte bloquée à 2/2, loup qui ne mordait pas."],
      ["v1 à v6", "5 déc.", "Tutoriel en 8 étapes et 10 missions (soin, poison, mez de zone, couper un mage, riposte, dos, loup, favori, zones rouges, combat final), questions après chaque mission, bouton « Je suis bloqué », envoi des résultats par mail."]
    ]
  },
  familiers: {
    id: "familiers-choix-3",
    doc: "assets/familiers/etude-familiers.md",
    sorts: "assets/familiers/sorts-familiers.tsv",
    modeles: "assets/familiers/modeles-familiers.tsv",
    planche: "assets/familiers/planche-bases-retenues.jpg",
    planche9: "assets/familiers/familiers-un-par-classe.jpg",
    choix: [
      ["Fossoyeur", "", "The Burned", "Squelette (le chef à cornes au sommet)", "Invoqué", "Validé"],
      ["Chasseur de primes", "", "The Burned", "Fennec guerrier (bandana, cartouchière)", "Invoqué (charme fusionné : meilleur niveau des deux)", "Validé"],
      ["Spirite", "", "The House", "Brise-marée (1,4 fois un humain)", "Invoqué", "Validé"],
      ["Ingénieur", "", "The House", "Gnome zouave de l'armée (4 couleurs)", "Invoqué court, plusieurs", "Validé"],
      ["Chimiste", "", "The House", "Rat de laboratoire muté", "Règles du charme permanent", "Validé"],
      ["Clairon", "", "The House", "Molosse de guerre", "Règles du charme pulsé", "Validé"],
      ["Guérisseur", "", "The River", "Cerf-mirage", "Invoqué", "Validé"],
      ["Lanternier", "", "The River", "Diablotin à lanterne (couleurs River)", "Invoqué", "Validé"],
      ["Herboriste", "", "The River", "Loup", "Règles du charme pulsé", "Validé"]
    ],
    // Familiers validés par Emmanuel le 6 déc. 2026 (usine à familiers). Fichiers dans assets/familiers/<slug>/.
    valides: [
      ["chasseur-fennec", "Chasseur de primes", "", "The Burned", "Fennec guerrier (bandana, cartouchière)", "Invoqué, charme fusionné (meilleur niveau des deux)"],
      ["fossoyeur-squelette", "Fossoyeur", "", "The Burned", "Squelette", "Invoqué en nombre"],
      ["fossoyeur-chef", "Fossoyeur", "", "The Burned", "Chef squelette à cornes", "Le plus fort, au sommet de la ligne"],
      ["chimiste-rat", "Chimiste", "", "The House", "Rat de laboratoire muté", "Règles du charme permanent"],
      ["clairon-molosse", "Clairon", "", "The House", "Molosse de guerre", "Règles du charme pulsé"],
      ["guerisseur-cerf-mirage", "Guérisseur", "", "The River", "Cerf-mirage", "Invoqué"],
      ["lanternier-diablotin", "Lanternier", "", "The River", "Diablotin à lanterne", "Invoqué"],
      ["herboriste-loup", "Herboriste", "", "The River", "Loup", "Règles du charme pulsé"],
      ["spirite-brise-maree", "Spirite", "", "The House", "Brise-marée", "Invoqué. Taille en jeu : 1,4 fois un humain (environ 2,45 m), il grandit avec le rang (taille 42 à 50)"],
      ["ingenieur-gnome", "Ingénieur", "", "The House", "Gnome zouave de l'armée", "Invoqué court, plusieurs. Même modèle en 4 couleurs : zouave, terre, glace, air", [["terre", "Terre"], ["glace", "Glace"], ["air", "Air"]]]
    ]
  }
};

function ficheCombat(){
  const C = EXTRA.combat, ok = pris[C.id];
  $("#fiche").innerHTML = `<div class="tete"><h1>Test de combat mobile</h1>
    <div class="tags"><span class="tag ref">Logique du combat sur téléphone</span><span class="tag">Version ${C.versions[0][0]}</span><span class="tag">Jouable dans le navigateur</span></div>
    <ul class="regles"><li><b>But</b> : vérifier que notre combat se joue au pouce sur téléphone avant que tu le codes : ciblage, soins, contrôle, riposte, familier, groupe de 8, 8 contre 8.</li>
    <li><b>Le rapport</b> réunit le test IA (12 testeurs IA naïfs et 1 000 joueurs simulés, verdict : jouable mais pas encore agréable) et les testeurs humains, anonymes. Le .md est fait pour ton Claude : règles exactes, sorts, missions, format des données, recommandations.</li></ul></div>
  <section class="bloc" style="border:3px solid #e0453a;background:rgba(224,69,58,.08)"><h2>⚠️🔺 Lisez-moi Claude : comment coder le combat</h2>
    <ul class="regles"><li><b>À donner à ton Claude avant qu'il code le combat.</b> Les conclusions des tests et la façon de coder roue, favori, ciblage, incantation, opportunités, groupe, familier et 8 contre 8, avec pseudo-code.</li>
    <li><b>Priorité n°1 : que ça marche bien. Priorité n°2 : respecter les classes et les sorts tels qu'ils sont dans ta feuille Sorts.</b> Les chiffres de chaque sort ne changent pas. Les sorts du test sont des doublures.</li></ul>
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
    <div class="tags"><span class="tag ref">Règles des familiers</span><span class="tag">9 classes sur 33</span><span class="tag">${F.valides.length} familiers validés en 3D, les 9 classes</span></div>
    <ul class="regles"><li><b>Ce qu'il y a</b> : qui a un familier, à quel niveau (88 % du niveau du joueur en général, fixé à l'invocation), sa puissance, les commandes, les règles du charme, et la recette pour ton moteur (partie 4 du document, avec les règles chiffrées).</li>
    <li><b>Dans ta feuille Sorts</b>, tous les sorts d'invocation et de charme sont encore « Pas encore lançable ».</li>
    <li><b>Modèles 3D</b> : ${F.valides.length} validés, téléchargeables plus bas (15 000 triangles environ, texture 2048, un seul matériau). <b>Pas encore d'os ni d'animation</b> : ils arrivent ensuite, même dossier, nouveau fichier.</li></ul></div>
  <section class="bloc"><h2>Un familier par classe (validé par Emmanuel le 6 déc.)</h2>
    <ul class="regles"><li><b>Un seul familier par classe</b>, unique à sa classe. Ce n'est que l'apparence : force, niveau et règles ne changent pas.</li>
    <li><b>Pas de monstres à charmer en jeu</b> : Chimiste, Clairon et Herboriste invoquent leur familier mais gardent les règles du charme (niveau, pulsation, casse qui retourne la créature, coûts).</li>
    <li><b>Squelettes réservés au Fossoyeur</b>. Le Guérisseur n'a que le loup.</li></ul>
    <table class="tr" style="width:100%"><tr><th>Classe</th><th>Faction</th><th>Familier</th><th>Sorte</th><th>État</th></tr>${F.choix.map(c => `<tr>${c.map((x,i) => i===1?"":`<td>${i===3?`<b>${esc(x)}</b>`:esc(x)}</td>`).join("")}</tr>`).join("")}</table>
    </section>
  <section class="bloc"><h2>Familiers validés en 3D</h2>
    <ul class="regles"><li>Faits d'après le dessin validé, dans le style du jeu. Taille dans le fichier : à régler en jeu par rapport au joueur (le dessin montre la proportion voulue).</li></ul>
    ${F.valides.map(v => { const b = "assets/familiers/"+v[0]+"/", id = "fam:"+v[0]+":v1", pv = pris[id]; return `<div class="anim-dl ${pv?"pris-ok":""}" style="display:block">
      <span class="fn"><b>${esc(v[4])}</b> · ${esc(v[1])} · ${esc(v[3])} · ${esc(v[5])}</span>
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
    <div class="anim-dl ${ok?"pris-ok":""}"><span class="fn"><b>L'étude complète</b> (.md) et les données chiffrées : 196 sorts liés aux familiers, 62 modèles (taille, vitesse, pouvoirs)</span>
      <div class="acts"><a class="btn sm pri" href="${F.doc}" download data-pris="${F.id}">⬇ Étude .md</a><a class="btn sm" href="${F.sorts}" download>⬇ Sorts .tsv</a><a class="btn sm" href="${F.modeles}" download>⬇ Modèles .tsv</a></div>
      ${ok?`<span class="etat">✓ Téléchargé le ${dateCourte(ok)}</span>`:""}</div></section>
  <section class="bloc"><h2>Anciennes bases essayées le 5 déc. (remplacées)</h2><img src="${F.planche}" alt="Bases 3D retenues pour les familiers" loading="lazy" style="width:100%;border-radius:var(--r)"></section>`;
  brancher();
}

function ficheMusique(){
  const fd = id => "https://drive.google.com/file/d/" + id + "/view";
  const PRINC = [["Écran titre (page d'accueil)","Sunset Rider","1NjRJfGH1N6AhWzZntFjC8WI8XXX-L2WG"],["La Compagnie","Grizzlies","1XoMu_CHN08zFn8eU3u1JBaQO85GZSXKf"],["The River","The Spirit of the West","13rurtSGXFPB022lsi9NKeIUswKh_S9zZ"],["Les Bannis","Baritone Cowboy","1UmLjzB8pMsVjc0mice0zjNdexduBAhyB"]];
  const AUTRES = [["Terres de La Compagnie","Looking for Justice","1Jck2CSyYSZRzAt7KmJJ-wUiefyJkhxFB"],["Terres de The River","Hunting in the Wild","1jOnU2qbauZ2pB4Jws9UgNruJcpmNnQWV"],["Terres des Bannis","A Wasteland Lullaby","1nfpNVBQmsneisUMwDTXlL6DvaIipvWLQ"],["Table des contrats","Play Loud March Proud","1s8xJDVzT2-fsvEI6m_Z9yGbfjaq3N-wr"]];
  const ligne = ([q, t, id], i) => `<div class="anim-dl"><span class="fn"><b>${esc(q)}</b> : « ${esc(t)} »</span><div class="acts"><a class="btn sm ${i<4?"pri":""}" href="${fd(id)}" target="_blank" rel="noopener" data-pris="musique:v1">🎵 Écouter et télécharger (Drive)</a></div></div>`;
  $("#fiche").innerHTML = `<div class="tete"><h1>Musiques du jeu</h1>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">Validées par Emmanuel le 15 déc.</span><span class="tag">8 musiques · MP3</span><span class="tag">Epidemic Sound</span></div>
    <p style="background:#fff3e0;border-left:4px solid #ef6c00;padding:8px 10px;border-radius:6px;margin:8px 0"><b>Licence Epidemic Sound</b> (abonnement d'Emmanuel) : on peut les mettre dans le jeu, mais pas les publier en téléchargement libre. Les fichiers sont donc dans le Drive, pas sur cette page.</p></div>
  <section class="bloc" style="border:3px solid #2e7d32"><h2>⭐ En priorité : le son principal de chaque maison</h2>
    <p class="fn">Pour la page d'accueil du jeu : la musique de l'écran titre, puis celle de chaque maison (quand le joueur choisit son camp).</p>
    ${PRINC.map(ligne).join("")}</section>
  <section class="bloc"><h2>Les autres musiques</h2>${AUTRES.map((x, i) => ligne(x, i + 4)).join("")}</section>
  <section class="bloc"><h2>Tout le dossier</h2><div class="acts"><a class="btn sm pri" href="https://drive.google.com/drive/folders/1Rvcjqf5j4ELte864n3j5DL7nBoMz8Tqd" target="_blank" rel="noopener">📁 Dossier Drive des 8 musiques</a><a class="btn sm" href="${fd("1-Xlc2sfuGe0DBlSjyv8WtH5-femUctPw")}" target="_blank" rel="noopener">📄 LISEZ-MOI des musiques</a></div></section>`;
  brancher();
}

function ficheWestern(){
  const nomsPris = pris["nomsia:v1"];
  const pdfPris = pris["persos3d-pdf:v2"];
  $("#fiche").innerHTML = `<div class="tete"><div style="border:4px solid #c62828;background:#fdecea;color:#7f0000;border-radius:12px;padding:14px 16px;margin:0 0 14px">
      <p style="margin:0 0 8px;font-size:18px"><b>🚨 À LIRE AVANT TOUT : les persos en 3D (mis à jour le 25 déc.)</b></p>
      <p style="margin:0 0 10px;font-size:15px"><b>Télécharge ce PDF et fais-le lire à ton IA avant d'importer quoi que ce soit.</b> Il explique tout : tailles des races, noms des fichiers, squelette et poids, triangles, nuancier, Alchimiste avec masque à gaz seulement, limites connues, classes et races, où télécharger, comment faire un retour.</p>
      <a class="btn pri" style="background:#c62828;border-color:#c62828;font-size:17px;padding:12px 18px" href="assets/western/persos-3d/PERSOS-3D-A-LIRE-PAR-TON-IA.pdf" download data-pris="persos3d-pdf:v2">⬇ Le PDF à faire lire à ton IA</a>
      ${pdfPris?`<span class="etat">✓ Téléchargé le ${dateCourte(pdfPris)}</span>`:""}
    </div><h1>Dessins et persos 3D</h1>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">🎨 Une fiche par classe, race et genre</span><span class="tag">Dessin d'inspiration + dessin en T + 3D</span><span class="tag">Taille de la race</span></div>
    <p style="background:#fff8e1;border-left:4px solid #f5b301;padding:8px 10px;border-radius:6px;margin:8px 0"><b>Mis à jour le 25 déc. : 178 persos en 3D validés par Emmanuel, un par fiche. L'Alchimiste n'existe plus qu'avec masque à gaz.</b> Pour chaque perso : le dessin d'inspiration, le dessin en T, et en dessous la 3D livrée (face, dos, profil, et aperçu à 360° qu'on fait tourner au doigt quand il est là). Les fichiers .glb sont sur le Drive privé du jeu (gros boutons plus bas).</p>
    <div id="alerteNoms" style="border:3px solid #c62828;background:#fdecea;color:#7f0000;border-radius:var(--r);padding:12px 14px;margin:10px 0">
      <p style="margin:0 0 6px"><b>⚠️ Les noms des maisons, des races et des classes ont changé.</b> Donne d'abord ce LISEZ-MOI à ton IA : ancien nom → nouveau nom, quelle race joue quelle classe. Tes <code>id_code</code> et tes chiffres ne changent pas.</p>
      <a class="btn sm pri" style="background:#c62828;border-color:#c62828" href="assets/western/LISEZ-MOI-IA_nouveaux-noms.md" download data-pris="nomsia:v1">⬇ LISEZ-MOI des nouveaux noms pour ton IA</a>
      ${nomsPris?`<span class="etat">✓ Téléchargé le ${dateCourte(nomsPris)}</span>`:""}
    </div></div>
  ${blocDessins3D()}
  <section class="bloc"><h2>📜 Lore et nouveaux noms</h2><p>Les noms validés des 3 maisons, 12 races et 33 classes et leur histoire sont dans l'onglet <a href="#noms" data-aller="noms">Lore et nouveaux noms</a>.</p></section>`;
  brancher();
  const l = document.querySelector('[data-aller="noms"]'); if (l) l.onclick = e => { e.preventDefault(); aller("noms"); };
}

const D3_RELAIS = "https://script.google.com/macros/s/AKfycbyFQ5YPNwOLwYAyQ-OKNrj-G7sPbjjCpOGppbQcjLdenbzUICe6vuV2oW3lbaLjduyd/exec";
const D3G = [["Tout télécharger (178 persos)", "1I0GD3N6L2Jk0UH1VV9P_5Y8-LIT9CbtN", "4,4 Mo", "gros"], ["Seulement La Compagnie (68)", "1EKxnFW_UXaezLdiU55e7DANd8JdRX2qc", "1,8 Mo", "gros"], ["Seulement The River (54)", "1DgkvoLpddGquqUI8UUiEfZ-a18pJrjKH", "1,3 Mo", "gros"], ["Seulement Les Bannis (56)", "182RNHD7h2VAKSO3BnrlSTrpV7S8jNoW0", "1,7 Mo", "gros"]];
// Archives 3D par classe sur le Drive privé : {"classe": [id Drive, nombre de .glb, "taille"]}. Rempli quand le fil 3D les fournit.
const D3C = {"Cuirassier": ["140lntS-8kEkroT3Oe6aFg9Edwb0cAs79", 8, "0,5 Mo"], "Porte-Étendard": ["1dC1OSNm18wTzNiMaZ6C_VpJyskciNwON", 8, "2,0 Mo"], "Le Duelliste": ["1raJS2dUCOGA1NjpreROqramcRDiKBPBR", 8, "2,1 Mo"], "Le Fusilier": ["1drN5YOrOp8tS-S3EMVCN1G2lpfQTDBmt", 6, "1,5 Mo"], "L'Agent": ["1jaWSZKZMpjJH6grFC9y7iNcxYFIqH6Ye", 4, "1,0 Mo"], "Le Crieur": ["1FKg0eUr3rKyRc6fnWAmCZD6sWRtW239p", 6, "0,4 Mo"], "Chirurgien": ["1IgFV0uGAvlCOBVjXMPt5dc6eQtIMEWMt", 6, "1,6 Mo"], "Brancardier": ["1PZnxgJsAnSPnFuzIC-VvOxjyrzLyWIt1", 2, "0,5 Mo"], "Ingénieur": ["1o5-C76YokorncmdPZ2PlaX2nRNb48kTZ", 4, "1,0 Mo"], "L'Alchimiste": ["1gCyvTo_YjzknXp_FimCZ374k9KngvJWL", 6, "1,5 Mo"], "L'Occultiste": ["1I4ERs9RYw4KA4EHQdWQtJnER2l2wX04t", 6, "1,5 Mo"], "Artilleur": ["1PpVguWruEue_e-CXHghU9GeOM-m2Y81U", 4, "1,0 Mo"], "Gardien du Gué": ["1KzmV-AhT8RnQWN-1cKhI04KzBl2qxxHI", 6, "1,6 Mo"], "Bûcheron": ["14l-Jb03wkDSsBkiv302gsu1qA5jKlMtU", 6, "1,6 Mo"], "Le Lame-Double": ["1zHbHsfFIuqiVpYtBwlnVfuVgXRPWj5lh", 6, "1,5 Mo"], "Le Pisteur": ["1E7U8ahXflWzjnXODr6B_VI50GsnS1QZc", 6, "1,5 Mo"], "La Nuit": ["115M999btkmlb3JeFhs92xm3Gts_Um89C", 4, "1,0 Mo"], "Le Protecteur": ["1ulRZK-tddQ7fL_FHFMT1XPT-I7JiJsH8", 4, "1,0 Mo"], "Conteur": ["1XrbOtUIBPT0_hi9GepU5VhbSgwsr3k_B", 4, "1,0 Mo"], "Guérisseur": ["1F1HNxydDgWApeM6JePXOhToYo8rZkiPr", 4, "1,0 Mo"], "Le Sourcier": ["186gndlsfzOKPE7imHdRDr-QXVrofeFFh", 6, "1,6 Mo"], "Le Feu-Follet": ["18lWXR5RI6g7K-gErWDFNS5QUhZyPpxR6", 4, "1,0 Mo"], "Cartomancien": ["1kWy-GNawC1fqS4rV5tgSvctSePUFHwUf", 4, "1,0 Mo"], "Cogneur": ["1IHMdNPTsO8Sl0SxVkuJzhC-qG2snDusJ", 8, "2,1 Mo"], "Le Saboteur": ["1085fXceRYDcCUvv9kEVH4EPlg9ibQ6Sh", 6, "1,6 Mo"], "Enragé": ["1vgVqtAGIQ3d5WHv6Tb2sR4Q_9wOJcMBP", 6, "1,5 Mo"], "Chasseur de primes": ["1cXyL04gipg1ynRTL9vKR-VHoTqmHWuBp", 6, "1,5 Mo"], "Coupe-Gorge": ["1SFBHAxQoOybb5H-VWJekaPoTuV_Ne6qL", 4, "1,0 Mo"], "Le Gueulard": ["1i5yOx0vB369y9-p-fxlk2FJ7BEdzxloH", 8, "2,0 Mo"], "Le Doc": ["1PV-KAaPvDpwnJ5aJr1jzEi4JfXd_bxtz", 4, "1,0 Mo"], "Le Contrebandier": ["10nf7Z2re5SxOw9wQuym_SCRI-9auNzCi", 4, "1,0 Mo"], "Fossoyeur": ["16CTa6-gX6bdS2fyxBQp9nZ0k5FvKwFvX", 4, "1,0 Mo"], "La Mèche": ["1GYekM2nX3vRC_YATONNrNpF6ejxxkcgC", 6, "1,5 Mo"]};
function blocDessins3D(){
  const DD = window.DESSINS_3D || {fiches: []}, F = DD.fiches, Z = DD.zips || {maison: {}, classe: {}};
  const zbtn = (z, t, cls) => z ? `<a class="d3-dl${cls ? " " + cls : ""}" href="${z.url}" download>⬇️ ${esc(t)} <small>(${z.n} fichiers, ${String(z.mo).replace(".", ",")} Mo)</small></a>` : "";
  const img = (src, t, alt, dl) => src ? `<div class="d3-img"><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(alt)}" loading="lazy"></a><span>${esc(t)}</span>${dl ? `<a class="d3-dl1" href="${dl}" download>⬇️ Télécharger</a>` : ""}</div>`
    : `<div class="d3-img d3-vide"><span class="d3-avenir">Dessin à venir</span><span>${esc(t)}</span></div>`;
  const pret = x => !!(x.enT || x.insp || (x.var || []).some(v => v.enT || v.insp));
  const ret = (id, titre, ong, lib) => `<div class="d3-ret"><button class="d3-rb" data-d3r="${esc(id)}" data-t="${esc(titre)}" data-o="${ong || "retours-dessins"}">${lib || "💬 Faire un retour"}</button><div class="d3-rf" hidden><textarea rows="3" maxlength="1500" placeholder="Ton retour sur ${esc(titre)} (ce qui va, ce qui bugue, ce qui gêne)"></textarea><button class="d3-env">Envoyer</button><span class="d3-ok-msg" aria-live="polite"></span></div></div>`;
  const tour = (o, t) => o.tour ? `<div class="d3-tour" data-n="${o.tour.n}" data-c="${o.tour.c || o.tour.n}" data-src="${o.tour.src}"${o.tour.v ? ` data-v="${o.tour.v}"` : ""} role="img" aria-label="${esc(t)} : la 3D qui tourne (glisse pour la tourner toi-même)" style="background-size:${(o.tour.c || o.tour.n) * 100}% ${Math.ceil(o.tour.n / (o.tour.c || o.tour.n)) * 100}%"><span>↻ 3D · glisse pour tourner</span></div>` : "";
  const td = (o, t) => o.td ? `<div class="d3-td">${o.tour ? tour(o, t) + `<a class="d3-3vues" href="${o.td}" target="_blank" rel="noopener">Face, dos, profil en grand ↗</a>` : `<a href="${o.td}" target="_blank" rel="noopener"><img src="${o.td}" alt="${esc(t)} : 3D" loading="lazy"></a>`}<span>La 3D · <code>${esc(o.glb)}</code></span>${ret("3d:" + o.glb, t + " (3D, " + o.glb + ")", "retours-persos-3d", "💬 Retour sur la 3D")}</div>` : "";
  const fiche = x => { const t = `${x.cl} · ${x.ra} · ${x.ge}`, ok = pret(x), dl = x.dl || {};
    const corps = x.var ? x.var.map(v => `<div class="d3-var"><b>${esc(v.nom)}</b><div class="d3-imgs">${img(v.insp, "Inspiration", t + ", " + v.nom + " : inspiration", dl["insp-" + v.id])}${img(v.enT, "Dessin en T", t + ", " + v.nom + " : dessin en T", dl["enT-" + v.id])}</div>${td(v, t + ", " + v.nom)}</div>`).join("")
      : `<div class="d3-imgs">${img(x.insp, "Inspiration", t + " : inspiration", dl.insp)}${img(x.enT, "Dessin en T", t + " : dessin en T", dl.enT)}</div>${td(x, t)}`;
    return `<article class="d3${ok ? " d3-ok" : ""}"><div class="d3-titre"><b>${esc(x.ra)} · ${esc(x.ge)}</b><span>Taille en jeu ${esc(x.taille)}${x.le ? " · validé le " + esc(x.le) : ""}</span></div>${corps}${ok ? ret("fiche:" + x.k, t, "", "💬 Retour sur les dessins") : ""}</article>`; };
  const prets = F.filter(pret).length, maisons = ["La Compagnie", "The River", "Les Bannis"];
  const groupe = (m, c) => { const L = F.filter(x => x.mai === m && x.cl === c), n = L.filter(pret).length, nt = L[0] && L[0].note ? `<p class="d3-note">⚠️ ${esc(L[0].note)}</p>` : "";
    return `<details class="d3-groupe"${n ? " open" : ""}><summary><b>${esc(c)}</b> <span>${L.length} fiches · ${n ? n + " dessin" + (n > 1 ? "s" : "") + " prêt" + (n > 1 ? "s" : "") : "dessins à venir"}</span></summary>${n ? `<div class="d3-barre">${D3C[c] ? `<a class="d3-dl gros" href="https://drive.google.com/file/d/${D3C[c][0]}/view" target="_blank" rel="noopener">⬇️ La 3D de la classe ${esc(c)} <small>(${D3C[c][1]} .glb, ${D3C[c][2]})</small></a>` : ""}${zbtn(Z.classe[c], "Les dessins de la classe " + c)}${ret("classe:" + c, "la classe " + c)}</div>` : ""}${nt}<div class="d3-grille">${L.map(fiche).join("")}</div></details>`; };
  setTimeout(brancherDessins3D, 0);
  return `<style>
  #dessins3d .d3-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin:10px 0}
  #dessins3d .d3{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px}
  #dessins3d .d3-titre b{display:block;font-size:15px}#dessins3d .d3-titre span{font-size:12px;color:var(--mute)}
  #dessins3d .d3-imgs{display:grid;grid-template-columns:1fr 1.6fr;gap:6px}
  #dessins3d .d3-img{display:flex;flex-direction:column;color:var(--mute);font-size:11px;text-align:center;gap:3px}
  #dessins3d .d3-img img{width:100%;height:120px;object-fit:contain;background:#dfe3e8;border-radius:8px;display:block}
  #dessins3d .d3-vide .d3-avenir{height:120px;display:flex;align-items:center;justify-content:center;background:repeating-linear-gradient(45deg,#eee,#eee 8px,#f6f6f6 8px,#f6f6f6 16px);border-radius:8px;color:#888;font-weight:600}
  #dessins3d .d3-groupe{margin:6px 0}#dessins3d .d3-groupe summary{cursor:pointer;padding:6px 0}#dessins3d .d3-groupe summary span{color:var(--mute);font-size:13px;margin-left:6px}
  #dessins3d h3{margin:18px 0 4px;display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  #dessins3d .d3-note{background:#fff8e1;border-left:4px solid #f5b301;padding:6px 8px;border-radius:6px;font-size:13px;margin:6px 0}
  #dessins3d .d3-var{border-top:1px dashed var(--line);padding-top:6px}#dessins3d .d3-var b{font-size:13px;display:block;margin-bottom:4px}
  #dessins3d .d3-dl,#dessins3d .d3-dl1,#dessins3d .d3-rb,#dessins3d .d3-env{display:inline-block;border:1px solid #2b6cb0;background:#ebf4ff;color:#1a4f8a;border-radius:8px;text-decoration:none;font-weight:600;cursor:pointer;font-family:inherit}
  #dessins3d .d3-dl{padding:8px 12px;font-size:14px}#dessins3d .d3-dl small{font-weight:400;color:#456}
  #dessins3d .d3-dl.gros{background:#2b6cb0;color:#fff;font-size:16px;padding:12px 16px}#dessins3d .d3-dl.gros small{color:#dbeafe}
  #dessins3d .d3-dl1{padding:5px 6px;font-size:12px}
  #dessins3d .d3-barre{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start;margin:4px 0 6px}
  #dessins3d .d3-rb{padding:6px 10px;font-size:13px;background:#fff;border-color:#999;color:#333}
  #dessins3d .d3-rf textarea{width:100%;box-sizing:border-box;font:inherit;font-size:14px;margin:6px 0;border-radius:8px;border:1px solid #999;padding:6px}
  #dessins3d .d3-env{padding:8px 14px;font-size:14px;background:#2f855a;border-color:#2f855a;color:#fff}
  #dessins3d .d3-ok-msg{display:block;font-size:13px;margin-top:4px;color:#2f855a;font-weight:600}
  #dessins3d .d3-aide{background:#f0f7ff;border:1px solid #bcd;border-radius:10px;padding:10px 12px;font-size:14px;margin:10px 0}
  #dessins3d .d3-aide code{background:#fff;padding:1px 4px;border-radius:4px}
  #dessins3d .d3-glb{border:3px solid #2b6cb0;border-radius:12px;padding:10px 12px;margin:0 0 14px;background:#f0f7ff}
  #dessins3d .d3-td{display:flex;flex-direction:column;gap:3px;font-size:11px;color:var(--mute);text-align:center;border-top:1px solid var(--line);padding-top:6px}
  #dessins3d .d3-td img{width:100%;height:auto;max-height:160px;object-fit:contain;background:#dfe3e8;border-radius:8px;display:block}
  #dessins3d .d3-td code{font-size:10px}
  #dessins3d .d3-tour{width:100%;max-width:300px;margin:0 auto;aspect-ratio:1;background-repeat:no-repeat;background-position:0 0;background-color:#dfe3e8;border-radius:8px;touch-action:pan-y;cursor:grab;position:relative;user-select:none}
  #dessins3d .d3-3vues{font-size:12px}
  #dessins3d .d3-tour span{position:absolute;top:4px;left:0;right:0;font-size:11px;color:#456}
  </style><section class="bloc" id="dessins3d"><div class="races26" style="border:3px solid #c77d00;background:#fff8e6;border-radius:12px;padding:12px;margin:8px 0;overflow-wrap:anywhere"><b style="font-size:19px">🆕 Les races ont changé (26 déc.)</b><p style="margin:6px 0;font-size:14px"><b>Ce qui remplace ce que tu as déjà</b> : quatre peuples changent d'apparence. Les nouveaux persos 3D juste en dessous sont faits comme ça.</p><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:8px"><div style="background:#fff;border:1px solid #e0c48a;border-radius:10px;padding:8px;min-width:0"><a href="assets/western/races-26dec/veilleurs-chouette.jpg" target="_blank" rel="noopener"><img src="assets/western/races-26dec/veilleurs-chouette.webp" loading="lazy" alt="🦉 Les Veilleurs · 2,00 m" style="width:100%;height:auto;border-radius:8px;display:block;background:#dfe3e8"></a><div style="font-weight:700;font-size:15px;margin:6px 0 2px">🦉 Les Veilleurs · 2,00 m</div><div style="font-size:13px;color:#777"><s>Avant : grand peuple pâle presque humain</s></div><div style="font-size:14px"><b>Chouettes lapones</b>, ailes repliées dans le dos. <b>Elles ne volent pas en jeu.</b></div></div><div style="background:#fff;border:1px solid #e0c48a;border-radius:10px;padding:8px;min-width:0"><a href="assets/western/races-26dec/galets-tortue.jpg" target="_blank" rel="noopener"><img src="assets/western/races-26dec/galets-tortue.webp" loading="lazy" alt="🐢 Les Galets · 1,37 m" style="width:100%;height:auto;border-radius:8px;display:block;background:#dfe3e8"></a><div style="font-weight:700;font-size:15px;margin:6px 0 2px">🐢 Les Galets · 1,37 m</div><div style="font-size:13px;color:#777"><s>Avant : « Les Ronces », petit peuple des sous-bois</s></div><div style="font-size:14px"><b>Tortues</b> à carapace peinte. Les fichiers gardent le nom <code>ronces</code>.</div></div><div style="background:#fff;border:1px solid #e0c48a;border-radius:10px;padding:8px;min-width:0"><a href="assets/western/races-26dec/gros-bras-lynx.jpg" target="_blank" rel="noopener"><img src="assets/western/races-26dec/gros-bras-lynx.webp" loading="lazy" alt="🐱 Les Gros-Bras · 2,10 m (2,30 m avec chapeau)" style="width:100%;height:auto;border-radius:8px;display:block;background:#dfe3e8"></a><div style="font-weight:700;font-size:15px;margin:6px 0 2px">🐱 Les Gros-Bras · 2,10 m (2,30 m avec chapeau)</div><div style="font-size:13px;color:#777"><s>Avant : humains très grands, 2,17 m</s></div><div style="font-size:14px"><b>Tête de lynx</b>, corps de rugbyman. Multiplicateur 1,20.</div></div><div style="background:#fff;border:1px solid #e0c48a;border-radius:10px;padding:8px;min-width:0"><div style="padding:22px 8px;text-align:center;background:#eee;border-radius:8px;color:#666;font-size:13px">Dessins en cours</div><div style="font-weight:700;font-size:15px;margin:6px 0 2px">🦌 Les Cerfs · 1,75 m</div><div style="font-size:13px;color:#777"><s>Avant : elfes avec des bois</s></div><div style="font-size:14px"><b>Elfes à la peau violette avec des bois</b>. Pas de tête de cerf. Rien à faire pour l'instant.</div></div></div><p style="margin:8px 0 4px;font-size:14px"><b>Ce qui ne change pas</b> : les chiffres de chaque race, les classes ouvertes à chaque peuple, le squelette (42 os), et le crâne à 1,75 m dans tous les fichiers. C'est le jeu qui met chaque race à sa taille :</p><details><summary style="cursor:pointer;font-size:14px;font-weight:700">📏 Taille de chaque race dans le jeu</summary><table style="border-collapse:collapse;width:100%;font-size:13px;margin:6px 0"><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">La Compagnie</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Humains</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,75 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">La Compagnie</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Gros-Bras</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">2,10 m, ~2,30 m avec chapeau</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">La Compagnie</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Gris</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,50 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">La Compagnie</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Notables</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">2,00 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">The River</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Humains</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,75 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">The River</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Veilleurs</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">2,00 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">The River</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Cerfs</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,75 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">The River</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Galets (ronces)</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,37 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Bannis</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Humains</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,75 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Bannis</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Fourneaux</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">2,00 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Bannis</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Gueules-Noires</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,60 m</td></tr><tr><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Bannis</td><td style="padding:3px 4px;border-top:1px solid #e0c48a">Les Étincelles</td><td style="padding:3px 4px;border-top:1px solid #e0c48a;white-space:nowrap">1,40 m</td></tr></table></details><p style="margin:6px 0;font-size:14px">Pour ton IA : <a href="assets/western/races-26dec/LISEZ-MOI-IA_races.md" target="_blank" rel="noopener">LISEZ-MOI-IA_races.md</a></p></div><div id="espace3d"></div><div class="d26" style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:12px;margin:8px 0;overflow-wrap:anywhere"><b style="font-size:18px">🆕 26 déc. soir · Nouveaux dessins : Veilleurs en chouettes, Ronces devenues Les Galets (tortues), toute La Compagnie</b><p style="margin:6px 0;font-size:14px"><b>Ce qui remplace ce que tu as déjà</b> :</p><ul style="margin:4px 0 4px 18px;padding:0;font-size:14px"><li><b>Les Veilleurs sont des chouettes lapones</b>. Ils remplacent les anciens Veilleurs. Ils <b>ne volent pas en jeu</b> : les ailes repliées font un manteau. 2,00 m, inchangé.</li><li><b>Les Ronces s'appellent maintenant « Les Galets »</b> : des tortues avec une carapace peinte, un dessin par classe. 1,37 m, inchangé. <b>Nom technique inchangé</b> : <code>ronces</code> dans les fichiers, identifiant <code>R-ORE</code>. La ligne de sorts « Ronces » de Racines ne change pas.</li><li><b>La planche complète de La Compagnie</b> remplace tous ses anciens dessins, sauf le <b>Chirurgien</b> : il est en préparation (redessiné en chemise), garde l'ancien pour l'instant.</li><li>Les fiches plus bas montrent encore les anciens dessins et la 3D d'avant : <b>ces planches font foi</b>.</li></ul><p style="margin:6px 0;font-size:14px;background:#fff;border-radius:8px;padding:8px">« <b>Les Galets.</b> Tu croyais que c'était un rocher. » Le petit peuple des berges porte sa maison sur le dos, et chaque carapace peinte raconte l'histoire d'une famille. La Compagnie a barré le fleuve et coupé les arbres des berges pour ses ponts. Ils ont rejoint The River par colère : petits, durs, partout, et c'est toi qui tombes.</p><p style="margin:6px 0;font-size:14px"><b>La suite : la 3D.</b> C'est nous qui la faisons, selon ton brief : <b>un perso par classe d'abord</b> (2 000 à 2 500 triangles, 12 couleurs au plus, le dos d'abord), tu valides, puis le reste. <b>Tu n'as rien à modéliser.</b> Pas encore livrés (en préparation) : le Chirurgien, le Lame-Double et le Protecteur chouettes (coiffes refaites), la femme chouette du Gardien du Gué, les Humains et les Cerfs de The River.</p><p style="margin:6px 0;font-size:14px">Pour ton IA : <a href="assets/western/dessins-26dec/LISEZ-MOI-IA.md" target="_blank" rel="noopener">LISEZ-MOI-IA.md</a> (noms, tailles, textes). Touche un dessin pour l'ouvrir en grand.</p><div style="margin:10px 0"><b style="font-size:16px">🦉 Les Veilleurs, chouettes lapones (2,00 m) · Gardien du Gué homme, Conteur, Guérisseur</b><a href="assets/western/dessins-26dec/veilleurs-chouettes/planche-veilleurs-chouettes.jpg" target="_blank" rel="noopener"><img src="assets/western/dessins-26dec/veilleurs-chouettes/apercu.webp" loading="lazy" alt="🦉 Les Veilleurs, chouettes lapones (2,00 m) · Gardien du Gué homme, Conteur, Guérisseur" style="display:block;width:100%;max-width:520px;height:auto;margin:6px 0;border-radius:8px;border:1px solid #ccc"></a><div><a href="assets/western/dessins-26dec/veilleurs-chouettes/conteur-veilleurs.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Conteur</a><a href="assets/western/dessins-26dec/veilleurs-chouettes/guerisseur-veilleurs.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Guérisseur</a></div></div><div style="margin:10px 0"><b style="font-size:16px">🐢 Les Galets, tortues (1,37 m · fichiers « ronces »)</b><a href="assets/western/dessins-26dec/ronces-tortues/planche-ronces-tortues.jpg" target="_blank" rel="noopener"><img src="assets/western/dessins-26dec/ronces-tortues/apercu.webp" loading="lazy" alt="🐢 Les Galets, tortues (1,37 m · fichiers « ronces »)" style="display:block;width:100%;max-width:520px;height:auto;margin:6px 0;border-radius:8px;border:1px solid #ccc"></a><div><a href="assets/western/dessins-26dec/ronces-tortues/gardien-du-gue-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Gardien du Gué</a><a href="assets/western/dessins-26dec/ronces-tortues/pisteur-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Pisteur</a><a href="assets/western/dessins-26dec/ronces-tortues/sourcier-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Sourcier</a><a href="assets/western/dessins-26dec/ronces-tortues/feu-follet-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Feu-Follet</a><a href="assets/western/dessins-26dec/ronces-tortues/bucheron-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Bûcheron</a><a href="assets/western/dessins-26dec/ronces-tortues/cartomancien-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Cartomancien</a><a href="assets/western/dessins-26dec/ronces-tortues/nuit-ronces.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">La Nuit</a></div></div><div style="margin:10px 0"><b style="font-size:16px">🎩 Toute La Compagnie (sauf le Chirurgien, en préparation)</b><a href="assets/western/dessins-26dec/compagnie/vue-d-ensemble-compagnie.jpg" target="_blank" rel="noopener"><img src="assets/western/dessins-26dec/compagnie/apercu.webp" loading="lazy" alt="🎩 Toute La Compagnie (sauf le Chirurgien, en préparation)" style="display:block;width:100%;max-width:520px;height:auto;margin:6px 0;border-radius:8px;border:1px solid #ccc"></a><div><a href="assets/western/dessins-26dec/compagnie/cuirassier.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Cuirassier</a><a href="assets/western/dessins-26dec/compagnie/porte-etendard.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Porte-Étendard</a><a href="assets/western/dessins-26dec/compagnie/duelliste.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Duelliste</a><a href="assets/western/dessins-26dec/compagnie/fusilier.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Fusilier</a><a href="assets/western/dessins-26dec/compagnie/agent.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Agent</a><a href="assets/western/dessins-26dec/compagnie/artilleur.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Artilleur</a><a href="assets/western/dessins-26dec/compagnie/ingenieur.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Ingénieur</a><a href="assets/western/dessins-26dec/compagnie/alchimiste.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Alchimiste</a><a href="assets/western/dessins-26dec/compagnie/occultiste.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Occultiste</a><a href="assets/western/dessins-26dec/compagnie/brancardier.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Brancardier</a><a href="assets/western/dessins-26dec/compagnie/crieur.jpg" target="_blank" rel="noopener" style="display:inline-block;margin:2px 4px 2px 0;padding:4px 8px;border:1px solid #b99;border-radius:6px;background:#fff;font-size:13px">Crieur</a></div></div></div>
  <details class="arch3d" style="margin:12px 0;border:2px dashed #999;border-radius:12px;padding:8px;background:#f6f6f6"><summary style="font-size:16px;font-weight:700;cursor:pointer">🗄️ Archivé : anciens persos 3D et anciens dessins (jusqu'au 26 déc.)</summary><p style="font-size:13px;color:#555;margin:6px 0">Gardé pour mémoire, remplacé par l'espace en haut. Ne pas utiliser pour le jeu.</p><div class="d3-glb">
  <h3 style="margin:0 0 6px">🧊 Les persos en 3D · 178 fichiers .glb (25 déc.)</h3>
  <p style="margin:4px 0;font-size:14px">178 persos, un par fiche (classe, race et genre). Tous validés à l'œil par Emmanuel, <b>aucun essayé dans ton jeu</b> : commence par un perso par maison. Crâne à 1,75 m, 42 os du kit avec nos poids, moins de 3 000 triangles, aucune animation. Tout le détail est dans le PDF en haut de la page.</p>
  <div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:12px;margin:8px 0"><b style="font-size:18px">📏 26 déc. · Nouvelle taille des Gros-Bras</b><table style="border-collapse:collapse;margin:8px 0;font-size:14px;width:100%"><tr><td style="padding:3px 6px;border-top:1px solid #d99">Avant</td><td style="padding:3px 6px;border-top:1px solid #d99"><s>2,17 m</s> (×1,24)</td></tr><tr><td style="padding:3px 6px;border-top:1px solid #d99"><b>Maintenant</b></td><td style="padding:3px 6px;border-top:1px solid #d99"><b>2,10 m sans chapeau, environ 2,30 m avec (×1,20)</b></td></tr></table><p style="margin:4px 0;font-size:14px"><b>Ce qui remplace ce que tu as déjà</b> : la taille de 2,17 m. Les fichiers gardent la même échelle (crâne à 1,75 m) : c'est le jeu qui applique la taille, donc <b>multiplicateur 1,20 au lieu de 1,24</b>.</p><p style="margin:4px 0;font-size:14px">Les Gros-Bras vont aussi être <b>refaits avec une nouvelle carrure</b> (plus grands, longs bras musclés, épaules larges). Ceux que tu as sont <b>provisoires</b> : ne passe pas de temps dessus pour l'instant.</p></div>
  <div class="ess" style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:12px;margin:8px 0"><style>#dessins3d .ess .d3-tour{max-width:100%}#dessins3d .ess .d3-tour span{font-size:11px}</style><b style="font-size:18px">🧪 26 déc. · Les essais : Crieur et Cuirassier dans un nouveau style (10 persos, nouveaux cheveux à 8 h)</b>
  <div class="acts" style="margin:8px 0"><a class="btn pri gros" style="font-size:18px;padding:14px 18px;display:block;text-align:center;white-space:normal;max-width:100%;box-sizing:border-box" href="https://drive.google.com/uc?export=download&id=1_Nc2jF8Od0uQSY5uVzGJC0oHBeXryw3E" target="_blank" rel="noopener" data-pris="persos3d-essais:v2">⬇️ Télécharger les essais <small>(10 fichiers + LISEZ-MOI, 0,3 Mo)</small></a></div>${pris["persos3d-essais:v2"]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris["persos3d-essais:v1"])}</span>`:""}
  <p style="margin:4px 0;font-size:14px"><b>Ce qui remplace ce que tu as déjà</b> : les essais de cette nuit et les anciens Crieur (Humains, Gris) et Cuirassier (Humains, Notables, Gris), homme et femme. Mêmes noms de fichiers : écrase-les. <b>À 8 h, seuls les cheveux, les barbes et les moustaches ont changé</b> : quelques gros volumes nets à la place des petites mèches.</p>
  <p style="margin:4px 0;font-size:14px"><b>Les 4 Gros-Bras du Crieur et du Cuirassier ne sont plus dans ce bouton</b> : ils vont être refaits avec une nouvelle carrure. Ne les utilise pas. Tous les Gros-Bras déjà livrés sont provisoires (voir l'encadré sur la taille juste au-dessus).</p>
  <p style="margin:4px 0;font-size:14px"><b>C'est un essai de style</b> : grandes facettes, visages durs. Même squelette (42 os), mêmes animations, moins de 3 000 triangles. Mais <b>25 à 32 couleurs par perso au lieu de 18</b>, avec un nuancier commun de 41 couleurs (13 hors du kit). Dis-nous si ça tourne bien dans le jeu et si ces couleurs te vont. Pas encore essayés dans ton jeu.</p>
  <p style="margin:4px 0;font-size:13px">Le Porte-Étendard, le Chirurgien, l'Enragé et le Coupe-Gorge vont aussi changer : ne passe pas de temps dessus pour l'instant.</p>
  <h4 style="margin:10px 0 4px">Le Crieur</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px"><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Le Crieur</b> · Humains · homme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/crieur-humains-homme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/crieur-humains-homme.webp?c=2"}},"Le Crieur · Humains · homme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Le Crieur</b> · Humains · femme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/crieur-humains-femme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/crieur-humains-femme.webp?c=2"}},"Le Crieur · Humains · femme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Le Crieur</b> · Les Gris · homme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/crieur-gris-homme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/crieur-gris-homme.webp?c=2"}},"Le Crieur · Les Gris · homme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Le Crieur</b> · Les Gris · femme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/crieur-gris-femme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/crieur-gris-femme.webp?c=2"}},"Le Crieur · Les Gris · femme")}</div></div><h4 style="margin:10px 0 4px">Cuirassier</h4><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:10px"><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Cuirassier</b> · Humains · homme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/cuirassier-humains-homme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/cuirassier-humains-homme.webp?c=2"}},"Cuirassier · Humains · homme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Cuirassier</b> · Humains · femme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/cuirassier-humains-femme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/cuirassier-humains-femme.webp?c=2"}},"Cuirassier · Humains · femme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Cuirassier</b> · Les Notables · homme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/cuirassier-notables-homme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/cuirassier-notables-homme.webp?c=2"}},"Cuirassier · Les Notables · homme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Cuirassier</b> · Les Notables · femme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/cuirassier-notables-femme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/cuirassier-notables-femme.webp?c=2"}},"Cuirassier · Les Notables · femme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Cuirassier</b> · Les Gris · homme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/cuirassier-gris-homme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/cuirassier-gris-homme.webp?c=2"}},"Cuirassier · Les Gris · homme")}</div><div style="background:#fff;border-radius:10px;padding:6px;text-align:center"><div style="font-size:16px;margin:2px 0 6px"><b>Cuirassier</b> · Les Gris · femme</div>${tour({tour:{src:"assets/western/dessins-3d/tour/cuirassier-gris-femme.webp?c=2",n:36,c:6,v:"assets/western/dessins-3d/tour/vignettes/cuirassier-gris-femme.webp?c=2"}},"Cuirassier · Les Gris · femme")}</div></div>
  <p style="margin:6px 0 0;font-size:13px">Chaque perso tourne tout seul ; glisse le doigt pour le tourner toi-même. <a href="https://drive.google.com/drive/folders/1vuISYkbz-oBXgI1wZ7RWWFcbttf3k5w3" target="_blank" rel="noopener">Dossier Drive des essais</a> (connecte-toi avec ton compte qui a accès).</p></div>
  <div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:12px;margin:8px 0"><b style="font-size:18px">🆕 25 déc. · Les 9 autres nouvelles classes (40 fichiers)</b>
  <div class="acts" style="margin:8px 0"><a class="btn pri gros" style="font-size:18px;padding:14px 18px;display:block;text-align:center;white-space:normal;max-width:100%;box-sizing:border-box" href="https://drive.google.com/uc?export=download&id=1cTQnbN9XUtn8ggkNmWGFF1vejoT7bURP" target="_blank" rel="noopener" data-pris="persos3d-9classes:v1">⬇️ Télécharger les 9 autres nouvelles classes <small>(40 fichiers + LISEZ-MOI, 1,2 Mo)</small></a></div>${pris["persos3d-9classes:v1"]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris["persos3d-9classes:v1"])}</span>`:""}
  <p style="margin:4px 0;font-size:14px">Validées par Emmanuel. <b>Mêmes noms de fichiers : écrase les anciens.</b> Ce sont les « 11 classes » d'hier sans le Crieur ni le Cuirassier (ils sont dans les essais au-dessus). Si tu as déjà pris les 11, rien à refaire ici.</p>
   <ul style="margin:6px 0 0;padding-left:18px;font-size:14px"><li><b>Porte-Étendard</b> (6) : le tricorne devient un chapeau de cavalerie à bord galonné, étoile et glands.</li><li><b>Duelliste</b> (6) : le chapeau plat devient un chapeau de cavalerie, un côté du bord relevé et épinglé.</li><li><b>Agent</b> (4) : chapeau de cavalerie à ruban noir, clés croisées gardées.</li><li><b>Brancardier</b> (2) : chapeau de cavalerie à croix blanche.</li><li><b>Ingénieur</b> (2) : la casquette devient un chapeau de cavalerie, lunettes posées dessus.</li><li><b>Artilleur</b> (2) : chapeau de cavalerie, trois étoiles gardées.</li><li><b>Fusilier</b> (6) : 19 clous au lieu de 51, chapeau de cavalerie à sabres croisés, moustaches et cheveux.</li><li><b>Chirurgien</b> (6) : visages, cheveux, épaulières, sacoche et mailles refaits, chapeau de cavalerie à croix d'or.</li><li><b>Enragé (Les Bannis)</b> (6) : nouvelle tête, bras plus costauds, épaulières et cuirs refaits.</li></ul><p style="margin:6px 0 0;font-size:14px"><b>Règle des chapeaux (25 déc.)</b> : chapeau de cavalerie pour La Compagnie, sauf les Notables (haut-de-forme, fichiers inchangés), l'Alchimiste et l'Occultiste (capuche rabattue ; l'Alchimiste garde son masque à gaz).</p>
   <p style="margin:6px 0 0;font-size:13px">Les dessins en T de ces classes montrent encore les anciens chapeaux : la 3D fait foi. Pas encore essayés dans ton jeu.</p></div>
  <p style="margin:6px 0;font-size:14px;background:#fdecea;border-left:4px solid #c62828;padding:6px 8px;border-radius:6px"><b>🆕 25 déc. · Alchimiste : seulement avec masque à gaz.</b> La version sans masque est retirée. Ne garde que les fichiers <code>alchimiste-masque-&lt;race&gt;-&lt;genre&gt;.glb</code>. Si tu as déjà importé les <code>alchimiste-&lt;race&gt;-&lt;genre&gt;.glb</code> (sans masque), retire-les de ton jeu. Et le Gardien du Gué Humains homme s'appelle maintenant <code>gardien-du-gue-humains-homme.glb</code> (il était nommé <code>ggh.glb</code> par erreur le 24 déc.). </p>
  <div class="d3-barre">${D3G.map(([t, id, mo, cls]) => `<a class="d3-dl${cls ? " " + cls : ""}" href="https://drive.google.com/file/d/${id}/view" target="_blank" rel="noopener">⬇️ ${esc(t)} <small>(${mo})</small></a>`).join("")}</div>
  <p style="margin:4px 0;font-size:13px">Archives <code>.tar.xz</code> sur le Drive privé du jeu (double-clic sur Mac et Windows 11). <b>Par classe</b> : un gros bouton en haut de chaque classe, plus bas (un .zip classique). Tout est dans le <a href="https://drive.google.com/drive/folders/17OfPUiMIBJH9IcLys-fFD1Ioy3YWmrio" target="_blank" rel="noopener">dossier Drive des persos 3D</a>. Un bug sur un perso : bouton « 💬 Retour sur la 3D » sous sa 3D, avec le nom du fichier ; il est recopié sur Discord dans #tech.</p>
  ${ret("3d:tout", "les persos 3D (tous)", "retours-persos-3d", "💬 Retour général sur la 3D")}
</div><h2>🎨 Dessins et 3D · ${prets} / ${F.length} fiches</h2>
  <p>Une fiche par classe, race et genre (${F.length} en tout, d'après le tableau des races ouvertes à chaque classe). Les fichiers 3D sont toujours faits avec le crâne à 1,75 m : c'est le jeu qui applique la taille de la race, indiquée sur chaque fiche.</p>
  <div class="d3-barre">${zbtn(Z.tout, "Tout télécharger d'un coup", "gros")}${DD.lisezmoi ? `<a class="d3-dl" href="${DD.lisezmoi}" download>📄 LISEZ-MOI pour ton IA</a>` : ""}</div>
  <div class="d3-aide"><b>Télécharger</b> : tout d'un coup (bouton bleu), une maison (à côté de son nom), une classe (en haut de chaque classe) ou un fichier (sous chaque dessin). Les fichiers sont en JPG pleine taille, rangés maison / classe. Chaque zip contient le LISEZ-MOI avec les tailles et les règles.<br><br>
  <b>Faire un retour</b> : bouton « 💬 Faire un retour » sur chaque fiche ou chaque classe ; la page confirme l'envoi et Emmanuel le reçoit. Ton IA peut aussi écrire sur Discord dans <code>#tech</code> en mentionnant <code>@Majordome The Last Deal</code> : le majordome lit le message et le remonte à Emmanuel.</div>
  ${maisons.map(m => `<h3>${esc(m)} ${zbtn(Z.maison[m], "Toute la maison")}</h3>` + [...new Set(F.filter(x => x.mai === m).map(x => x.cl))].map(c => groupe(m, c)).join("")).join("")}</details></section>`;
}
function brancherDessins3D(){
  const S = document.getElementById("dessins3d"); if (!S || S.dataset.br) return; S.dataset.br = "1";
  // La 3D tourne toute seule quand la fiche est à l'écran (comme l'ancien aperçu), et au doigt.
  S.querySelectorAll(".d3-tour").forEach(el => { const n = +el.dataset.n || 1, c = +el.dataset.c || n, r = Math.ceil(n / c); let x0 = null, i0 = 0, i = 0, vu = false, main = 0;
    const voir = k => { i = ((k % n) + n) % n; const x = i % c, y = Math.floor(i / c); el.style.backgroundPosition = (c > 1 ? x * 100 / (c - 1) : 0) + "% " + (r > 1 ? y * 100 / (r - 1) : 0) + "%"; };
    const charge = () => { if (el.dataset.charge) return; el.dataset.charge = 1; if (el.dataset.v) { el.style.backgroundImage = `url("${el.dataset.v}")`; el.style.backgroundSize = "contain"; el.style.backgroundPosition = "center"; } const taille = el.style.backgroundSize; const im = new Image(); im.onload = () => { el.style.backgroundSize = el.dataset.taille; el.style.backgroundImage = `url("${el.dataset.src}")`; el.dataset.pret = 1; voir(i); }; im.src = el.dataset.src; };
    if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { vu = e.isIntersecting; if (vu) charge(); }), {rootMargin: "300px"}).observe(el); else { vu = true; charge(); }
    el.dataset.taille = el.style.backgroundSize;
    const t = setInterval(() => { if (!document.body.contains(el)) return clearInterval(t); if (vu && el.dataset.pret && x0 === null && Date.now() > main) voir(i + 1); }, Math.round(4000 / n));
    el.addEventListener("pointerdown", e => { x0 = e.clientX; i0 = i; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; });
    el.addEventListener("pointermove", e => { if (x0 === null) return; voir(i0 - Math.round((e.clientX - x0) / Math.max(4, el.clientWidth / n))); });
    const fin = () => { x0 = null; main = Date.now() + 2500; el.style.cursor = "grab"; }; el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", fin); });
  S.addEventListener("click", e => {
    const b = e.target.closest(".d3-rb"); if (b) { const f = b.nextElementSibling; f.hidden = !f.hidden; if (!f.hidden) f.querySelector("textarea").focus(); return; }
    const env = e.target.closest(".d3-env"); if (!env) return;
    const box = env.closest(".d3-ret"), rb = box.querySelector(".d3-rb"), ta = box.querySelector("textarea"), msg = box.querySelector(".d3-ok-msg"), txt = ta.value.trim();
    if (!txt) { ta.focus(); msg.style.color = "#c53030"; msg.textContent = "Écris ton retour avant d'envoyer."; return; }
    const quand = new Date().toISOString();
    const corps = JSON.stringify({onglet: rb.dataset.o || "retours-dessins", cle: ["Id", "Quand"], ligne: {Id: rb.dataset.d3r, Sur: rb.dataset.t, Retour: txt.slice(0, 1500), Qui: "Aylic (page)", Quand: quand}});
    env.disabled = true; msg.style.color = "#555"; msg.textContent = "Envoi…";
    fetch(D3_RELAIS, {method: "POST", body: corps, keepalive: true, mode: "no-cors", headers: {"Content-Type": "text/plain;charset=utf-8"}})
      .then(() => { msg.style.color = "#2f855a"; msg.textContent = "✓ Envoyé, merci. Emmanuel le reçoit, réponse sur Discord ou ici."; ta.value = ""; })
      .catch(() => { msg.style.color = "#c53030"; msg.textContent = "Pas envoyé (réseau). Réessaie, ou écris-le sur Discord #tech."; })
      .finally(() => { env.disabled = false; });
  });
}

function blocPersosBlender2(){
  const PL = (window.PERSOS_LIVRES || {persos: [], lots: []}), P = PL.persos, dernier = PL.lots[PL.lots.length - 1];
  const VV = {}; P.forEach(x => { VV[x.k] = x.v || 1; });
  const idp = k => "perso2:" + k + ":v" + (VV[k] || 1);
  const faits = P.filter(x => pris[idp(x.k)]).length;
  const ETAT = {change: "🔄 Changé, à recharger", nouveau: "🆕 Nouveau", pareil: "✓ Pas bougé"}, DEF = PL.definitive;
  const nb = e => P.filter(x => x.etat === e).length;
  const vign = (src, t) => `<a class="pc-mini" href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(t)}" loading="lazy"><span>${esc(t)}</span></a>`;
  const carte = x => {
    const id = idp(x.k), ok = pris[id], t = `${x.cl} · ${x.ra} · ${x.ge}`, E = x.E, d = "assets/western/persos-blender-2/";
    return `<article class="pc${ok ? " pc-ok" : ""} e-${x.etat || ""}" data-perso="${esc(id)}">
      <div class="pc-vue"><div class="tour360" data-n="${x.n360}" data-src="${d}360/${x.k}.webp" role="img" aria-label="${esc(t)}, vue à 360°" style="aspect-ratio:1;background-repeat:no-repeat;background-size:${x.n360 * 100}% 100%;background-position:0 0;touch-action:pan-y;cursor:grab"></div><span class="pc-360">↻ 360°</span>${x.etat ? `<span class="pc-etat pe-${x.etat}">${ETAT[x.etat]}</span>` : ""}<span class="pc-badge">✓ Téléchargé${ok ? " le " + dateCourte(ok) : ""}</span></div>
      <div class="pc-corps"><div class="pc-titre"><b>${esc(x.cl)}</b><span>${esc(x.ra)} · ${esc(x.ge)}</span></div><div class="pc-n">${esc(x.n)} · livré le ${esc(x.lot)}</div>
        <div class="pc-minis">${x.M.map(([src, l]) => vign(src, l)).join("")}</div>
        <a class="btn pri pc-dl" href="https://drive.google.com/uc?export=download&id=${x.gid}" target="_blank" rel="noopener" data-pris="${esc(id)}">⬇ Télécharger le .glb</a>
        <label class="pc-coche"><input type="checkbox" data-coche="${esc(id)}"${ok ? " checked" : ""}> J'ai téléchargé ce perso</label>
        <details class="pc-etapes"><summary>🎨 Voir les ${E.length} étapes, du dessin à la 3D</summary><div class="etapes">${E.map(([src, ti, tx, w]) => `<figure style="width:${w}px"><a href="${src}" target="_blank" rel="noopener"><img src="${src}" alt="${esc(t)} : ${esc(ti)}" loading="lazy"></a><figcaption><b>${esc(ti)}</b><br><span>${esc(tx)}</span></figcaption></figure>`).join('<div class="fl">→</div>')}</div></details>
      </div></article>`;
  };
  const maisons = ["La Compagnie", "The River", "Les Bannis"].filter(m => P.some(x => x.mai === m));
  const classes = m => [...new Set(P.filter(x => x.mai === m).map(x => x.c))];
  const groupe = (m, c) => { const L = P.filter(x => x.mai === m && x.c === c), nv = L.some(x => x.lot === dernier), f = L.filter(x => pris[idp(x.k)]).length;
    const ch = L.filter(x => x.etat === "change" || x.etat === "nouveau").length;
    return `<details class="pc-groupe"${ch ? " open" : ""} data-ch="${ch}"><summary><b>${esc(L[0].cl)}</b> <span>${L.length} persos · ${ch ? ch + " à charger" : "rien à recharger"} · ${f} / ${L.length} téléchargés</span></summary><div class="pc-grille">${L.map(carte).join("")}</div></details>`; };
  return `<style>
  #persosBlender2 .pc-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px;margin-top:10px}
  #persosBlender2 .pc{background:var(--panel);border:1px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;transition:opacity .2s}
  #persosBlender2 .pc-vue{position:relative;background:#dfe3e8}
  #persosBlender2 .pc-badge{position:absolute;top:8px;left:8px;background:var(--ok);color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:4px 9px;display:none}
  #persosBlender2 .pc-360{position:absolute;bottom:8px;right:8px;background:rgba(255,255,255,.88);color:#1e1c19;font-size:11px;font-weight:600;border-radius:8px;padding:3px 8px}
  #persosBlender2 .pc-corps{padding:10px 12px 12px;display:flex;flex-direction:column;gap:8px}
  #persosBlender2 .pc-titre b{font-size:16px;display:block}#persosBlender2 .pc-titre span{font-size:14px}
  #persosBlender2 .pc-n{font-size:12px;color:var(--mute)}
  #persosBlender2 .pc-minis{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
  #persosBlender2 .pc-mini{display:block;text-decoration:none;color:var(--mute);font-size:11px;text-align:center}
  #persosBlender2 .pc-mini img{width:100%;height:78px;object-fit:contain;background:#dfe3e8;border-radius:8px;display:block;margin-bottom:2px}
  #persosBlender2 .pc-dl{justify-content:center;text-align:center}
  #persosBlender2 .pc-coche{display:flex;align-items:center;gap:8px;font-size:14px;cursor:pointer;padding:4px 0}
  #persosBlender2 .pc-coche input{width:20px;height:20px;accent-color:var(--ok)}
  #persosBlender2 .pc-etapes summary{cursor:pointer;font-size:13px;font-weight:600}
  #persosBlender2 .etapes{display:flex;align-items:flex-start;gap:10px;overflow-x:auto;padding:8px 0;-webkit-overflow-scrolling:touch}
  #persosBlender2 .etapes figure{margin:0;flex:0 0 auto;max-width:80vw}#persosBlender2 .etapes img{width:100%;height:auto;border-radius:6px;background:#dfe3e8}
  #persosBlender2 .etapes figcaption{font-size:12px;line-height:1.3;margin-top:4px}#persosBlender2 .etapes figcaption span{opacity:.75}
  #persosBlender2 .fl{flex:0 0 auto;align-self:center;font-size:20px;opacity:.5;margin-top:-30px}
  #persosBlender2 .pc-ok .tour360,#persosBlender2 .pc-ok .pc-face,#persosBlender2 .pc-ok .pc-minis{filter:grayscale(1);opacity:.55}
  #persosBlender2 .pc-ok .pc-badge{display:block}
  #persosBlender2 .pc-ok .pc-dl{background:var(--panel);color:var(--mute);border-color:var(--line2)}
  #persosBlender2 .pc-compte{font-weight:600}
  #persosBlender2 .pc-classe{margin:18px 0 0;font-size:18px}
  #persosBlender2 .pc-groupe{border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin:8px 0;background:var(--panel2)}#persosBlender2 .pc-groupe>summary{cursor:pointer;font-size:15px}#persosBlender2 .pc-groupe>summary span{font-size:13px;color:var(--mute)}#persosBlender2 .pc-classe span{font-size:13px;font-weight:400;color:var(--mute)}
  #persosBlender2 .pc-etat{position:absolute;top:8px;right:8px;font-size:12px;font-weight:700;border-radius:8px;padding:4px 9px;color:#fff}
  #persosBlender2 .pe-change{background:#c62828}#persosBlender2 .pe-nouveau{background:#1565c0}#persosBlender2 .pe-pareil{background:#607d8b}
  #pcDef{background:#fff8e1;border:4px solid #c62828;border-radius:14px;padding:14px;margin:0 0 14px}
  #pcDef h3{margin:0 0 6px;font-size:20px;color:#c62828}#pcDef p{margin:6px 0}
  #pcDef .cpt{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0}
  #pcDef .cpt div{border-radius:10px;padding:8px;text-align:center;color:#fff;font-size:13px;line-height:1.2}#pcDef .cpt b{display:block;font-size:26px}
  #pcDef .tailles{background:#fff;border:2px solid #1e1c19;border-radius:10px;padding:8px 10px;margin:10px 0}#pcDef .tailles table{border-collapse:collapse;width:100%;font-size:14px}#pcDef .tailles td{padding:3px 6px;border-top:1px solid #ddd}#pcDef .tailles td:last-child{text-align:right;white-space:nowrap}
  #pcDef .zips{margin:10px 0;padding:10px;border-radius:10px;background:#e8f5e9;border:2px solid #2e7d32}#pcDef .zips .gros{display:block;white-space:normal;line-height:1.25;width:100%;font-size:17px;padding:12px;background:#2e7d32;border-color:#2e7d32;color:#fff;font-weight:700;cursor:pointer}#pcDef .zips .zip-note{font-size:13px;margin:6px 0}#pcDef .zips .parts{display:flex;flex-wrap:wrap;gap:6px}#pcDef .zips .parts a{white-space:normal}
  #pcDef .liens{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
  #pcDef .filtre{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}#pcDef .filtre button{border:2px solid #1e1c19;background:#fff;border-radius:999px;padding:7px 12px;font-weight:600;cursor:pointer}#pcDef .filtre button.on{background:#1e1c19;color:#fff}
  #persosBlender2[data-f="charger"] .pc.e-pareil{display:none}#persosBlender2[data-f="charger"] .pc-groupe[data-ch="0"]{display:none}
  </style>
  <section class="bloc" id="persosBlender2" style="border:3px solid #2e7d32">
    ${DEF ? `<div id="pcDef"><h3>⚠️ VERSION DÉFINITIVE DES PERSOS : À RECHARGER</h3>
      <p><b>Mise en ligne le ${esc(DEF.quand)}.</b> Tous les persos sont validés par Emmanuel. Cette page remplace tout ce que tu as téléchargé avant. Par rapport à ce que tu avais hier soir :</p>
      <div class="cpt"><div style="background:#c62828"><b>${nb("change")}</b>changés, à recharger</div><div style="background:#1565c0"><b>${nb("nouveau")}</b>nouveaux</div><div style="background:#607d8b"><b>${nb("pareil")}</b>pas bougé, rien à faire</div></div>
      <p>Chaque carte porte son état en haut à droite. ${DEF.retiresTxt ? `<b>${esc(DEF.retiresTxt)}</b>` : ""}</p>
      ${DEF.tailles ? `<div class="tailles"><p><b>📏 Important : la taille fait la race.</b> Plusieurs races ont volontairement le même corps que les Humains (les Gros-Bras, les petites races comme les Gueules-Noires) : c'est normal qu'elles se ressemblent. Chaque .glb est fait à la même hauteur de crâne (1,75 m) ; c'est le jeu qui applique la taille de la race :</p><table>${DEF.tailles.map(t => `<tr><td>${esc(t.race)}</td><td>${esc(t.maison)}</td><td><b>${esc(t.taille)}</b></td></tr>`).join("")}</table></div>` : ""}
      ${DEF.zips ? `<div class="zips"><button type="button" class="btn pri gros" id="pcZipTout">⬇ Tout télécharger d'un coup : ${nb("change") + nb("nouveau")} persos à recharger</button>
        <p class="zip-note">Un clic lance ${DEF.zips.length} fichiers .zip (Drive privé, moins de 7 Mo chacun) et coche toutes les cartes à recharger. Si ton navigateur n'en lance qu'un, prends les parties une par une :</p>
        <div class="parts">${DEF.zips.map((z, i) => `<a class="btn sm" href="https://drive.google.com/uc?export=download&id=${z.gid}" target="_blank" rel="noopener" data-zip="${i}">Partie ${i + 1} : ${z.nb} persos (${esc(z.maisons.join(", "))})</a>`).join("")}</div></div>` : ""}
      <div class="liens"><a class="btn pri" href="${DEF.sheet}" target="_blank" rel="noopener">📋 La liste exacte (Google Sheet)</a><a class="btn" href="${DEF.md}" download data-pris="persos-definitif:v1">⬇ La liste pour ton Claude (.md)</a></div>
      <div class="filtre" role="group" aria-label="Filtrer"><button type="button" class="on" data-f="tout">Tout voir (${P.length})</button><button type="button" data-f="charger">À charger seulement (${nb("change") + nb("nouveau")})</button></div></div>` : ""}
    <h2>🧪 À tester dans le jeu : ${P.length} persos</h2>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">À tester dans le jeu</span><span class="tag">Version définitive du 17 déc.</span><span class="tag">${P.length} persos · moins de 3 000 tri</span><span class="tag">Livrés au fil des validations d’Emmanuel</span></div>
    <p>Un perso par carte. Fais-le tourner au doigt, regarde d'où il vient (inspiration, dessin, dessin en T), télécharge son .glb, puis coche <b>« J'ai téléchargé »</b> : la carte se grise et le reste quand tu reviens sur la page (sur ce téléphone ou cet ordinateur).</p>
    <p class="pc-compte">📦 <span id="pcCompte">${faits}</span> / ${P.length} persos téléchargés. Les classes livrées en dernier sont ouvertes, les autres se déplient d’un clic.</p>
    <p style="background:#fff3e0;border-left:4px solid #ef6c00;padding:8px 10px;border-radius:6px;margin:6px 0">🔒 Les .glb sont dans le <b>dossier Drive privé</b> (ils viennent du kit acheté). Le bouton ouvre le fichier dans le Drive : il faut être connecté avec ton compte Google qui a accès. Tous les .glb sont dans <a href="https://drive.google.com/drive/folders/1pv-uiXYafdVJw3S1MIWyGgvr8KAeob5G" target="_blank" rel="noopener">le dossier privé des persos</a>, rangés par lot avec un LISEZ-MOI.</p>
    ${maisons.map(m => `<h3 class="pc-classe">${esc(m)} <span>${P.filter(x => x.mai === m).length} persos</span></h3>${classes(m).map(c => groupe(m, c)).join("")}`).join("")}
    <details style="margin-top:12px"><summary><b>❓ Comment ils sont faits, et ce qu'il faut savoir</b></summary>
    <p class="fn" style="word-break:normal">Construits pièce par pièce par des scripts Blender à partir des corps du kit POLYGON Western, avec ta méthode du 14 déc. (nuancier du kit, une case par face, sans générateur 3D). Le Saboteur : chapeau melon à lunettes, cercles de cuivre. Le Cogneur : fer clouté, chapeau de cow-boy. Le Duelliste : cotte de mailles, Notables en haut-de-forme.</p>
    <ul class="regles"><li><b>Tête à 1,78 à 1,80 m</b> (cote du kit), pas 1,75 : tu préfères laquelle ? Yeux et sourcils du kit sous 4 cm, visages du kit avec nez.</li>
    <li><b>Hommes entre 2 819 et 2 906 triangles</b> : sous 3 000, au-dessus de la cible de 2 500.</li>
    <li><b>Les Fourneaux</b> : cornes courtes à cause du plafond de 1,95 m, elles traversent un peu le bord du chapeau.</li>
    <li><b>Les Étincelles</b> : corps humain bleu aux oreilles pointues, la taille de 1,40 m est appliquée par le jeu.</li>
    <li><b>Les Bannis</b> : noir et gris foncé, le rouge seulement en accent.</li>
    <li><b>Depuis le 16 déc.</b> (toutes les autres classes) : versions simplifiées des dessins, sans franges, colliers, clous ni petites pièces (règle des 4 cm) ; barbe en bloc qui se lit parfois comme un masque ; Cuirassier et Porte-Étendard proches ; les femmes gardent la basque de la veste du kit ; cape de dos en planche plate ; Ronces et Veilleurs presque humains, sans cornes.</li>
    <li><b>Le Duelliste</b> : vraie cotte de mailles depuis le 17 déc., ceinture rouge sans le pan du dessin (il se lisait comme un étui), haut-de-forme des Notables raccourci pour rester sous 1,95 m, peau des Gris plus bleue que mauve.</li></ul></details>
  </section>`;
}

function brancherPersos2(){
  document.querySelectorAll("#pcDef [data-f]").forEach(b => b.onclick = () => { const sec = document.getElementById("persosBlender2"); sec.dataset.f = b.dataset.f;
    document.querySelectorAll("#pcDef [data-f]").forEach(x => x.classList.toggle("on", x === b)); if (b.dataset.f === "charger") sec.querySelectorAll(".pc-groupe").forEach(g => g.open = true); });
  const maj = () => { const c = document.getElementById("pcCompte"); if (c) c.textContent = document.querySelectorAll("#persosBlender2 .pc-ok").length; };
  const etat = (id, on) => { const el = document.querySelector(`#persosBlender2 [data-perso="${CSS.escape(id)}"]`); if (!el) return;
    el.classList.toggle("pc-ok", on); const b = el.querySelector(".pc-badge"); if (b) b.textContent = "✓ Téléchargé" + (on && pris[id] ? " le " + dateCourte(pris[id]) : "");
    const cb = el.querySelector("[data-coche]"); if (cb) cb.checked = on; maj(); };
  const PL = window.PERSOS_LIVRES || {persos: []}, idp = x => "perso2:" + x.k + ":v" + (x.v || 1);
  const toutCocher = () => { (PL.persos || []).filter(x => x.etat && x.etat !== "pareil").forEach(x => { const id = idp(x); if (!pris[id]) pris[id] = new Date().toISOString(); etat(id, true); }); sauver(); };
  const zt = document.getElementById("pcZipTout");
  if (zt && PL.definitive && PL.definitive.zips) zt.onclick = () => { PL.definitive.zips.forEach((z, i) => setTimeout(() => { const f = document.createElement("iframe"); f.style.display = "none"; f.src = "https://drive.google.com/uc?export=download&id=" + z.gid; document.body.appendChild(f); setTimeout(() => f.remove(), 120000); }, i * 1500)); toutCocher(); zt.textContent = "✓ Téléchargement lancé (" + PL.definitive.zips.length + " fichiers .zip) : cartes cochées"; };
  document.querySelectorAll("#persosBlender2 [data-coche]").forEach(cb => cb.onchange = () => {
    const id = cb.dataset.coche; if (cb.checked) { if (!pris[id]) pris[id] = new Date().toISOString(); } else delete pris[id]; sauver(); etat(id, cb.checked); });
  document.querySelectorAll("#persosBlender2 .pc-dl").forEach(a => a.addEventListener("click", () => { const id = a.dataset.pris; setTimeout(() => { if (!pris[id]) { pris[id] = new Date().toISOString(); sauver(); } etat(id, true); }, 0); }, true));
}

function brancher360(){
  document.querySelectorAll(".tour360").forEach(el => {
    if (el.dataset.ok) return; el.dataset.ok = 1;
    const n = +el.dataset.n || 8; const pas = n > 12 ? 12 : 25; let f = 0, auto = true, x0 = null, f0 = 0;
    let vu = false; const charge = () => { if (el.dataset.charge) return; el.dataset.charge = 1; const img = new Image(); img.onload = () => { el.style.backgroundImage = `url("${el.dataset.src}")`; }; img.src = el.dataset.src; };
    if ("IntersectionObserver" in window) new IntersectionObserver(es => es.forEach(e => { vu = e.isIntersecting; if (vu) charge(); }), {rootMargin: "200px"}).observe(el); else { vu = true; charge(); }
    const pose = i => { f = ((i % n) + n) % n; el.style.backgroundPosition = (n > 1 ? f / (n - 1) * 100 : 0) + "% 0"; };
    const t = setInterval(() => { if (!document.body.contains(el)) return clearInterval(t); if (auto && vu) pose(f + 1); }, n > 12 ? 180 : 700);
    el.addEventListener("pointerdown", e => { auto = false; x0 = e.clientX; f0 = f; el.setPointerCapture(e.pointerId); el.style.cursor = "grabbing"; });
    el.addEventListener("pointermove", e => { if (x0 === null) return; pose(f0 - Math.round((e.clientX - x0) / pas)); });
    const fin = () => { x0 = null; el.style.cursor = "grab"; };
    el.addEventListener("pointerup", fin); el.addEventListener("pointercancel", fin);
  });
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
    <li>Ouvre le lien sur ton téléphone, appuie sur « Mesurer 15 s », puis colle le résultat dans le canal #tech du Discord.</li></ul>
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
  const pr = pris["roues:v3"], pb = pris["brief-combat:v2"];
  const hors = c => { const r = c.r || {}, t = []; if (r.groupe) t.push(r.groupe+" buff"+(r.groupe>1?"s":"")+" (rond Buffer)"); if (r.familier) t.push(r.familier+" familier"); if (c.z) t.push(c.z+" résurrection"+(c.z>1?"s":"")); return t.length ? t.map(esc).join(", ") : "aucun"; };
  $("#fiche").innerHTML = `<div class="tete"><h1>Système de combat et roues</h1>
    <div class="tags"><span class="tag">🆕 25 déc. après-midi : nouvelle note du 25 déc., 9 sorts au plus par bouton</span><span class="tag">6 familles de boutons</span><span class="tag">33 classes</span></div>
    <div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:20px">🚨 Trois documents à donner à ton IA, dans cet ordre</b><p style="margin:6px 0 0">Les lignes marquées « Proposition » ne sont pas encore validées par Emmanuel : garde-les faciles à changer.</p>
     <div style="border-top:1px dashed #d99;margin-top:10px;padding-top:8px"><b>1. La note d'Emmanuel du 25 déc.</b> (chat, barres, effets, boutons, signes de classe, 9 sorts au plus). Remplace la note du 24 déc. : la page 2, « Ce qui remplace ce que tu as déjà », liste tout ce qui change.
      <div class="acts" style="margin-top:6px"><a class="btn pri" style="white-space:normal;text-align:left;max-width:100%;box-sizing:border-box" href="assets/roues/retours-24dec/RETOURS-COMBAT-25-DECEMBRE.pdf" download data-pris="combat-retours:v2">⬇ La note en PDF (3,3 Mo)</a><a class="btn sm" href="assets/roues/retours-24dec/RETOURS-COMBAT-25-DECEMBRE.md" download data-pris="combat-retours:v2:md">⬇ .md</a><a class="btn sm" href="assets/roues/retours-24dec/RETOURS-COMBAT-25-DECEMBRE.zip" download data-pris="combat-retours:v2:zip">⬇ .zip (3,3 Mo)</a></div>${pris["combat-retours:v2"]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris["combat-retours:v2"])}</span>`:""}</div>
     <div style="border-top:1px dashed #d99;margin-top:10px;padding-top:8px"><b>2. Le système de combat de A à Z, version complète du 25 déc.</b> Écrans, taille et place de chaque bouton, ce qui se passe à chaque toucher, avec tous les retours du 24 et du 25 déc. ; la partie 0 reprend le tableau « Ce qui remplace ce que tu as déjà ». Remplace le guide du 23 déc. <b style="color:#b00">Mis à jour le 25 déc. après-midi : 9 sorts au plus par bouton, sur deux rangées (trois sortes de sorts changent de bouton, les roues ci-dessous sont à jour) ; temps d'incantation en secondes entières, rien sous 1 seconde ; un sort en recharge s'assombrit et un camembert se vide jusqu'à son retour, sans chiffre.</b> <a href="assets/roues/AVANT-APRES-9-SORTS.jpg" target="_blank" rel="noopener">Voir l'avant / après sur le cas le plus chargé ↗</a> Le .md seul n'a pas ses images : donne à ton IA le zip ou la page web.
      <div class="acts" style="margin-top:6px"><a class="btn pri" style="white-space:normal;text-align:left;max-width:100%;box-sizing:border-box" href="assets/roues/SYSTEME-DE-COMBAT.pdf" download data-pris="brief-combat:v6:pdf">⬇ Le guide en PDF (6,5 Mo, images incluses)</a><a class="btn" style="white-space:normal;text-align:left;max-width:100%;box-sizing:border-box" href="assets/roues/guide/" target="_blank" rel="noopener" data-pris="brief-combat:v6">Ouvrir le guide illustré →</a><a class="btn sm pri" href="assets/roues/brief-combat-complet.zip" download data-pris="brief-combat:v6:zip">⬇ Tout pour ton IA (.zip, 13,7 Mo)</a><a class="btn sm" href="assets/roues/BRIEF-SYSTEME-DE-COMBAT.md" download data-pris="brief-combat:v6:md">⬇ Le brief seul (.md)</a></div>${pris["brief-combat:v6"]||pris["brief-combat:v6:pdf"]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris["brief-combat:v6"]||pris["brief-combat:v6:pdf"])}</span>`:""}</div>
     <div style="border-top:1px dashed #d99;margin-top:10px;padding-top:8px"><b>3. Les icônes des sorts (nouveau, version corrigée du 25 déc.)</b>. Elles remplacent les 771 pictogrammes et les pastilles rondes de l'éventail. Rond = le sort aide, carré = il attaque, la couleur du bord = la puissance. Si tu as déjà pris un paquet, reprends celui-ci : 9 sorts au plus par bouton et recharge en camembert sans chiffre. Donne le zip à ton IA et commence par <code>LIS-MOI-EN-PREMIER.md</code> ; <code>exemple.html</code> s'ouvre d'un double clic. Quand ton IA a fini, pose-lui les questions du fichier .md et envoie ses réponses à Emmanuel, sans les corriger.
      <div class="acts" style="margin-top:6px"><a class="btn pri" style="white-space:normal;text-align:left;max-width:100%;box-sizing:border-box" href="assets/roues/icones/ICONES-DES-SORTS.zip" download data-pris="icones-sorts:v4">⬇ 1. Les icônes pour ton IA (.zip, 4,8 Mo)</a><a class="btn sm" href="assets/roues/icones/QUESTIONS-A-POSER-ENSUITE.md" download data-pris="icones-sorts:v4:questions">⬇ 2. Les questions à lui poser ensuite (.md)</a></div>${pris["icones-sorts:v4"]?`<span class="etat">✓ Téléchargé le ${dateCourte(pris["icones-sorts:v4"])}</span>`:""}</div></div>
    <ul class="regles"><li><b>Les roues</b> : pour chaque classe, les sorts rangés dans les 6 familles (Frapper, Protéger, Soigner, Renforcer, Entraver, Affaiblir), un emplacement par sort, sans fusion. Seuls les rangs d'un même sort se remplacent.</li>
    <li><b>Pour ton IA</b> : le zip d'abord (le brief .md y lit ses images par chemins relatifs, garde le dossier tel quel), puis le LISEZ-MOI des roues et le JSON.</li>
    <li><b>Pas encore définitif</b> : les coups d'arme n'ont pas de nom, ils s'appellent « arme n°k » pour l'instant.</li></ul>
    <div class="acts"><a class="btn sm pri" href="assets/roues/ROUES-DES-CLASSES.md" download data-pris="roues:v3">⬇ LISEZ-MOI des roues (.md)</a><a class="btn sm pri" href="assets/roues/roues-des-classes.json" download data-pris="roues:v3:json">⬇ Tout le détail (.json, 1,3 Mo)</a></div>
    ${pr?`<span class="etat">✓ Téléchargé le ${dateCourte(pr)}</span>`:""}</div>
  <section class="bloc"><h2>Images de référence</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px">
    <figure style="margin:0"><a href="assets/roues/ecran-combat-6-boutons.webp" target="_blank" rel="noopener"><img loading="lazy" src="assets/roues/ecran-combat-6-boutons.webp" alt="Écran de combat avec les six boutons" style="width:100%;height:auto;border-radius:6px"></a><figcaption style="font-size:13px">Écran de combat, 6 boutons · <a href="assets/roues/ecran-combat-6-boutons.png" download data-pris="brief-combat:v1:ecran">png</a></figcaption></figure>
    <figure style="margin:0"><a href="assets/roues/7-raccourcis.png" target="_blank" rel="noopener"><img loading="lazy" src="assets/menus/perso-compagnie-v3/7-raccourcis.webp" alt="Menu Raccourcis" style="width:100%;height:auto;border-radius:6px"></a><figcaption style="font-size:13px">Menu Raccourcis (une version par maison dans l'onglet Menus) · <a href="assets/roues/7-raccourcis.png" download data-pris="brief-combat:v1:raccourcis">png</a></figcaption></figure>
    <figure style="margin:0"><a href="assets/roues/8-atouts.png" target="_blank" rel="noopener"><img loading="lazy" src="assets/menus/perso-compagnie-v3/8-atouts.webp" alt="Menu des atouts" style="width:100%;height:auto;border-radius:6px"></a><figcaption style="font-size:13px">Menu des atouts · <a href="assets/roues/8-atouts.png" download data-pris="brief-combat:v1:atouts">png</a></figcaption></figure></div></section>
  <section class="bloc"><h2>Règles communes</h2><ul>${R.regles.map(r => `<li>${esc(r)}</li>`).join("")}</ul></section>
  ${MA.map(m => `<section class="bloc"><h2>🤠 ${esc(m)}</h2><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14px"><tr><th style="text-align:left;padding:4px 6px">Classe</th><th style="text-align:left;padding:4px 6px">Boutons (sorts par famille)</th><th style="text-align:left;padding:4px 6px">Hors boutons</th><th style="text-align:left;padding:4px 6px">Coups d'arme · opportunités</th><th style="text-align:left;padding:4px 6px">Anneau du joystick</th></tr>${R.classes.filter(c => c.m === m).map(c => `<tr>${td("<b>"+esc(c.c)+"</b>")}${td(Object.entries(c.b).map(([k,v]) => esc(k)+" "+v).join(", "))}${td(hors(c))}${td(c.a+" · "+c.o)}${td((c.j||[]).map(esc).join(", "))}</tr>`).join("")}</table></div></section>`).join("")}`;
  brancher();
}

function fichePaper(){
  const pr = pris["ui-paper:v1"], F = "https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14";
  $("#fiche").innerHTML = `<div class="tete"><h1>Interface dans Paper</h1>
    <div class="tags"><span class="tag">Validé par Emmanuel le 12 déc.</span><span class="tag">Vrais calques, 667 × 375</span><span class="tag">7 pages · 76 artboards</span></div>
    <div style="border:3px solid #1e4630;background:#eaf5ec;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:20px">👆 Maquette cliquable (59 écrans reliés)</b><br>Tous les écrans reliés entre eux : chaque bouton mène au bon écran (camp, faction, création, fiches, menu ≡, Sac…). C'est du HTML, réutilisable directement dans le code.<div class="acts" style="margin-top:10px"><a class="btn pri" href="paper-tout/prototype/" target="_blank" rel="noopener" data-pris="ui-paper:v1:proto">Ouvrir la maquette cliquable →</a><a class="btn" href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/Pa5" target="_blank" rel="noopener">Écran de combat en calques (Paper) →</a></div></div>
    <div style="border:3px solid #7a2b12;background:#fff4e0;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:20px">🎨 Tout est dans le fichier Paper « Orderly yew »</b><br>Tous les écrans d'interface validés, en vrais calques à coder. Chaque page a en haut l'image de référence et en bas les calques.<div class="acts" style="margin-top:10px"><a class="btn pri" href="${F}" target="_blank" rel="noopener" data-pris="ui-paper:v1:lien">Ouvrir le fichier Paper →</a></div><small>Si Paper te dit que tu n'as pas accès, demande à Emmanuel de te partager le fichier.</small></div>
    <div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:12px;margin:10px 0"><b>⚠️ Menus du personnage : ARCHIVÉS ici le 22 déc.</b> Les anciens menus perso (table de poker du 12 déc.) sont remplacés par la nouvelle version en vrais dessins, dans l'onglet <a href="#menus" data-f-lien="menus"><b>Menus</b></a>. Ne code plus les menus perso d'après Paper, la maquette cliquable ni le zip ci-dessous. Le reste (camp, factions, création du perso, fiches de classe et de peuple, chat, Ma Bande) reste valable.</div>
    <ul class="regles"><li><b>Pour coder vite</b> : ne recopie pas 33 fiches. Code le gabarit une fois et remplis-le avec <code>fiches-info.json</code> (le JSON fait foi). Pareil pour les 12 peuples et les 3 factions.</li>
    <li><b>Le code de départ existe</b> : chaque artboard vient d'un fichier HTML/CSS en flexbox (<code>paper-tout/html/</code>). Ton IA peut aussi demander le code d'un artboard à Paper.</li>
    <li><b>Pour ton IA</b> : donne-lui le LISEZ-MOI (liens des pages, jetons de couleur, polices Rye et Lora, défauts connus), puis le zip.</li></ul>
    <div class="acts"><a class="btn sm pri" href="paper-tout/LISEZ-MOI.md" download data-pris="ui-paper:v1">⬇ LISEZ-MOI (.md)</a><a class="btn sm" href="assets/ui-paper_tout.zip" download data-pris="ui-paper:v1:zip">⬇ Tout : HTML, images, JSON (.zip, 10 Mo)</a><a class="btn sm" href="paper-tout/fiches-info.json" download data-pris="ui-paper:v1:json">⬇ Textes des fiches (.json)</a><a class="btn sm" href="paper-tout/apercu.html" target="_blank" rel="noopener">Aperçu des écrans →</a></div>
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
    <li><b>Couleur des rôles, partout</b> (25 déc.) : bleu = soin, gris = tank, orange = dégâts, violet = soutien. Les images des fiches de classe aux bonnes couleurs suivent.</li>
    <li><b>Pour ton IA</b> : donne-lui le LISEZ-MOI-IA puis le JSON. Le zip contient tout (textes et 50 maquettes). <b>Ça remplace l'ancienne maquette « Choisis ton camp » seule.</b></li></ul>
    <div class="acts"><a class="btn sm pri" href="${B}menus-v2_tout.zip" download data-pris="menus:v2">⬇ Tout le paquet (.zip, 12 Mo)</a><a class="btn sm" href="${B}LISEZ-MOI-IA_menus.md" download data-pris="menus:v2:ia">⬇ LISEZ-MOI pour ton IA (.md)</a><a class="btn sm" href="${B}fiches-info.json" download data-pris="menus:v2:json">⬇ Textes des fiches (.json)</a><a class="btn sm" href="${B}LISEZ-MOI.md" download data-pris="menus:v2:lisezmoi">⬇ LISEZ-MOI pour toi (.md)</a></div>
    ${pr?`<span class="etat">✓ Téléchargé le ${dateCourte(pr)}</span>`:""}</div>
  ${(()=>{ const E = [["1-menu","Menu ≡"],["2-mon-perso","Mon perso"],["3-sac","Sac et équipement"],["4-niveau","Montée de niveau"],["5-specialites","Spécialités"],["6-competences","Compétences"],["7-raccourcis","Raccourcis (6 boutons)"],["8-atouts","Atouts"]];
    const M = [["compagnie","La Compagnie","#b8860b","9,5"],["river","The River","#2e7d5b","11"],["bannis","Les Bannis","#a32020","9,5"]];
    const maison = ([id,nom,c,mo]) => { const P = B+"perso-"+id+"-v3/", pp = pris["menus-perso-"+id+":v3"];
      return `<h3 id="menusPerso-${id}" style="border-left:6px solid ${c};padding-left:8px;margin-top:18px">${esc(nom)}</h3>
      <div class="acts"><a class="btn sm pri" href="${P}menus-perso-${id}-v3.zip" download data-pris="menus-perso-${id}:v3">⬇ ${esc(nom)} : 8 écrans + LISEZ-MOI (.zip, ${mo} Mo)</a><a class="btn sm" href="${P}LISEZ-MOI.md" download data-pris="menus-perso-${id}:v3:md">⬇ LISEZ-MOI (.md)</a></div>
      ${pp?`<span class="etat">✓ Téléchargé le ${dateCourte(pp)}</span>`:""}
      ${grille(E.map(([k,n])=>`<figure style="margin:0"><a href="${P}${k}.png" target="_blank" rel="noopener"><img loading="lazy" src="${P}${k}.webp" alt="${esc(nom+" : "+n)}" style="width:100%;height:auto;border-radius:6px"></a><figcaption style="font-size:13px">${esc(n)} · <a href="${P}${k}.png" download>png</a></figcaption></figure>`).join(""))}`; };
    return `<section class="bloc" id="menusPerso" style="border:3px solid #b8860b"><h2>🆕 Menus du personnage · les 3 maisons (22-23 déc.)</h2>
    <div class="tags"><span class="tag" style="background:#b8860b;color:#fff">Validés par Emmanuel</span><span class="tag">3 × 8 écrans · 1344 × 752</span><span class="tag">iPhone SE 667 × 375</span></div>
    <div style="border:2px solid #b00;background:#fff0f0;border-radius:10px;padding:8px 10px;margin:8px 0;font-size:14px"><b>Remplace toutes les anciennes versions des menus perso</b> (table de poker du 12 déc. dans Paper et la maquette cliquable), archivées.</div>
    <ul class="regles"><li>Même mise en page pour les 3 maisons : seuls le décor, le perso et la couleur d'accent changent. Prévois un thème par maison.</li>
    <li>Images de référence, pas des calques : décor peint plein écran, vrai perso 3D du joueur à gauche, panneau sombre translucide par-dessus. Les coups et objets affichés sont ceux d'un exemple.</li>
    <li><b>Raccourcis</b> suit le brief du système de combat (onglet Combat et roues) : 6 boutons (Frapper, Protéger, Soigner, Renforcer, Entraver, Affaiblir), le joueur y glisse les sorts qu'il veut, aucun sort n'est supprimé.</li>
    <li><b>Pour ton IA</b> : donne-lui le LISEZ-MOI de la maison (ce qu'il faut retenir pour coder).</li></ul>
    <p style="font-size:14px">Aller à : ${M.map(([id,nom])=>`<a href="#" data-go="menusPerso-${id}">${esc(nom)}</a>`).join(" · ")}</p>
    ${M.map(maison).join("")}</section>`; })()}
  ${(()=>{ const A = B+"accueil-factions/", pi = pris["menus-illus:v1"], ill = [["accueil","Accueil"],["compagnie","La Compagnie"],["river","The River"],["bannis","Les Bannis"]], ec = [["1-accueil","Accueil"],["2-choix-du-camp","Choix du camp"],["3-compagnie-ouverte","La Compagnie ouverte"],["4-river-ouverte","The River ouverte"],["5-bannis-ouverts","Les Bannis ouverts"]];
    return `<section class="bloc" id="menusIllus" style="border:3px solid #2e7d32"><h2>🆕 Accueil et pages de faction : illustrations (16 déc.)</h2>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">Validées par Emmanuel le 16 déc.</span><span class="tag">4 images 16:9 · 1344 × 752</span></div>
    <ul class="regles"><li>Ce sont des illustrations pour <b>ton</b> menu d'accueil et <b>tes</b> pages de faction : <b>ta mise en page et tes décors sont gardés</b>, on remplace seulement les images, avec nos vraies races et classes.</li>
    <li><b>Une seule image par faction.</b> La version réduite (panneau fermé du choix du camp) est la même image recadrée au centre : <code>background-size: cover</code>, position horizontale 46 à 52 %. Le chef est au centre exprès.</li>
    <li>Le logo de l'accueil reste ton logo en bois. Titres Alfa Slab One, devises Lora italique, couleurs Compagnie #E3B341, River #6FD6B5, Bannis #F47A3C.</li></ul>
    <div class="acts">${ill.map(([k,n],i)=>`<a class="btn sm ${i===0?"pri":""}" href="${A}${k}.png" download data-pris="menus-illus:v1${i?":"+k:""}">⬇ ${esc(n)} (.png)</a>`).join("")}<a class="btn sm" href="${A}LISEZ-MOI.md" download data-pris="menus-illus:v1:lisezmoi">⬇ Ce qui change pour toi, à coder (.md)</a><a class="btn sm" href="https://app.paper.design/file/01M9M37CM0HZ4GFHR3TRG15C14/PaD" target="_blank" rel="noopener">🎨 Les 5 écrans en vrais calques (Paper)</a><a class="btn sm" href="https://drive.google.com/drive/folders/1emnVxcleFXdV2bkhs0hzk_0dvzwTXlY7" target="_blank" rel="noopener">📁 Drive</a></div>
    ${pi?`<span class="etat">✓ Téléchargé le ${dateCourte(pi)}</span>`:""}
    <h3>Les 4 illustrations</h3>${grille(ill.map(([k,n])=>`<a href="${A}${k}.webp" target="_blank" rel="noopener" style="display:block;text-decoration:none;color:inherit"><img loading="lazy" src="${A}${k}.webp" alt="${esc(n)}" style="width:100%;height:auto;border-radius:6px"><span style="font-size:13px">${esc(n)}</span></a>`).join(""))}
    <h3>Montées dans tes écrans (iPhone SE)</h3>${grille(ec.map(([k,n])=>`<a href="${A}ecran-${k}.webp" target="_blank" rel="noopener" style="display:block;text-decoration:none;color:inherit"><img loading="lazy" src="${A}ecran-${k}.webp" alt="${esc(n)}" style="width:100%;height:auto;border-radius:6px"><span style="font-size:13px">${esc(n)}</span></a>`).join(""))}</section>`; })()}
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
  $("#fiche").innerHTML = `<div class="tete"><h1>Écran de combat de référence · v2 <span style="color:#b00">(remplacé, sauf la garde des tanks)</span></h1><div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:18px">⛔ Remplacé pour le combat par l'onglet « Combat et roues »</b><br>Cet écran date du 12 déc. Pour le combat, suis le guide et la note du 25 déc. de l'onglet <a href="#roues">Combat et roues</a> : 9 sorts au plus par bouton, 6 familles de boutons, Sprint et Saut en haut à droite, barres couchées au-dessus de la cible, nouvelles couleurs. <b>Seul le menu de garde des tanks reste valable ici.</b></div>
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

function ficheCarte(){
  const C = window.CARTE_FRONTIERE || {items: []}, A = "assets/carte-frontiere/";
  const CAT = [["fort","🏰 Forts"],["camp","⛺ Camps"],["village","🏘️ Villages"],["lieu","📍 Lieux"],["ruines","🏚️ Ruines"],["sommet","⛰️ Sommets"],["creux","🕳️ Creux"],["nature","🌲 Nature"],["biome","🗺️ Biomes"],["routes","🛤️ Routes"],["passages","🌉 Passages"],["objet","📦 Objets"]];
  const carte = x => `<div class="ca"><a href="${x.img}" target="_blank" rel="noopener"><img loading="lazy" src="${x.img}" alt="${esc(x.k)}"></a><div class="ca-t"><b>${esc(x.k)}</b><p>${esc(x.t)}</p><details><summary>${x.p.length} pièces des packs</summary><ul>${x.p.map(p => `<li><code>${esc(p)}</code></li>`).join("")}</ul></details></div></div>`;
  const grp = CAT.map(([c, n]) => { const l = C.items.filter(x => x.k.split("-")[0] === c); return l.length ? `<details class="ca-g" ${c==="fort"?"open":""}><summary><b>${n}</b> · ${l.length}</summary><div class="ca-l">${l.map(carte).join("")}</div></details>` : ""; }).join("");
  const p = pris["carte-frontiere:v1"];
  $("#fiche").innerHTML = `<div class="tete"><h1>Carte · première frontière en far west</h1>
    <div class="tags"><span class="tag" style="background:#2e7d32;color:#fff">Validée par Emmanuel le 16 déc.</span><span class="tag">${C.items.length} éléments remplacés</span><span class="tag">Packs Synty Western + Western Frontier</span></div>
    <p style="background:#e8f5e9;border-left:4px solid #2e7d32;padding:8px 10px;border-radius:6px;margin:8px 0">Chaque élément de la carte d'origine (fort, camp, forêt, falaise…) est remplacé par un assemblage de pièces des packs Synty que tu as déjà. Les images sont des rendus de ces assemblages. <b>Aucun fichier des packs ici</b> : tu assembles avec les noms de pièces et les positions du fichier JSON.</p></div>
  <style>.ca-g{margin:10px 0;border:1px solid var(--bord,#ddd);border-radius:8px;padding:6px 10px}.ca-g>summary{cursor:pointer;padding:4px 0}.ca-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px;margin-top:8px}.ca{border:1px solid var(--bord,#ddd);border-radius:8px;overflow:hidden;background:#fff}.ca img{width:100%;display:block;aspect-ratio:3/2;object-fit:cover}.ca-t{padding:8px 10px}.ca-t p{margin:4px 0;font-size:.9em}.ca-t ul{margin:4px 0;padding-left:18px;font-size:.8em;word-break:break-all}</style>
  <section class="bloc" style="border:3px solid #2e7d32"><h2>⬇ Les fichiers</h2>
    <div class="acts"><a class="btn sm pri" href="${A}LIVRAISON-AYLIC-16dec.md" download data-pris="carte-frontiere:v1">⬇ Fiche de livraison (une fiche par élément)</a><a class="btn sm" href="${A}positions-compo.json" download data-pris="carte-frontiere:v1:json">⬇ Positions exactes (JSON)</a><a class="btn sm" href="https://drive.google.com/drive/folders/${window.CARTE_DRIVE||""}" target="_blank" rel="noopener">📁 Dans le Drive</a></div>
    ${p?`<p class="etat">✓ Téléchargé le ${dateCourte(p)}</p>`:""}
    <ul class="fn"><li>Les maisons du pack Western sont modulaires : la coque (SM_Bld_Large_01, Double_01, Single_01) seule n'a ni toit ni devanture. Pose avec elle Front, Roof, Facade, Deck et Balcony (même origine).</li><li>Le drapeau de SM_Prop_FlagPole_01 pointe une zone noire de la texture : donne-lui la couleur du camp.</li><li><b>Question d'Emmanuel</b> (forteresse de montagne) : pourra-t-on entrer dans les bâtiments ? Les bâtiments du pack sont creux avec un plancher, donc c'est possible avec des collisions et des portes ouvertes.</li><li>Pas encore faits : les 25 éléments de faune (aucun animal dans les packs).</li></ul></section>
  <section class="bloc"><h2>Vue d'ensemble</h2><a href="${A}planche-59-remplacants.webp" target="_blank" rel="noopener"><img loading="lazy" src="${A}planche-59-remplacants.webp" style="width:100%;border-radius:8px" alt="Planche des remplaçants"></a></section>
  <section class="bloc"><h2>Élément par élément</h2>${grp}</section>`;
  brancher();
}

function ficheForts(){
  const F = "assets/forts/river-1/";
  const MAISONS = [{m:"The River", n:1}, {m:"La Compagnie", n:0}, {m:"Les Bannis", n:0}];
  const p = pris["fort-river-1:v1"];
  const b = (h, t, k, cls) => `<a class="btn ${cls||"sm"}" style="white-space:normal;text-align:left;max-width:100%;box-sizing:border-box" href="${F}${h}" download data-pris="fort-river-1:v1${k?":"+k:""}">${t}</a>`;
  const vues = [["trois-quarts","Trois quarts"],["porte","La porte"],["ensemble","Vue d'ensemble"],["donjon","Le donjon"]];
  const liste = m => Array.from({length:7}, (_, i) => {
    const ok = m.m === "The River" && i === 0;
    return `<li style="margin:2px 0">${ok ? "✅" : "⏳"} Fort ${esc(m.m)} n°${i+1}${ok ? " · <b>livré le 25 déc.</b>" : " · à venir"}</li>`;
  }).join("");
  $("#fiche").innerHTML = `<div class="tete"><h1>Les forts</h1>
    <div class="tags"><span class="tag">🆕 25 déc. : Fort River n°1</span><span class="tag">7 forts et 28 tours de guet par maison</span></div>
    <div style="border:3px solid #b00;background:#fff0f0;border-radius:12px;padding:14px;margin:10px 0"><b style="font-size:20px">🚨 Donne d'abord le LISEZ-MOI à ton IA</b>
     <p style="margin:6px 0 0">Ce fort est un modèle à reproduire à l'identique dans le jeu : même plan, mêmes hauteurs, même style. Il a été modélisé de zéro dans Blender, sans pièce de pack. Les hauteurs et la place de chaque élément sont à garder ; la forme exacte des pièces peut s'adapter au moteur. Tout est expliqué dans le LISEZ-MOI.</p>
     <div class="acts" style="margin-top:8px">${b("LISEZ-MOI.md","⬇ LISEZ-MOI pour ton IA (.md)","md","pri")}${b("fort-river-1-tout.zip","⬇ Tout le Fort River n°1 (.zip, 17 Mo)","zip","pri")}</div>
     ${p?`<span class="etat">✓ Téléchargé le ${dateCourte(p)}</span>`:""}</div></div>
  <section class="bloc"><h2>Où on en est</h2><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:12px">
    ${MAISONS.map(m => `<div style="border:1px solid #ddd;border-radius:10px;padding:10px"><b>🤠 ${esc(m.m)} · ${m.n} sur 7</b><ul style="list-style:none;padding:0;margin:6px 0 0;font-size:14px">${liste(m)}</ul><p style="font-size:13px;margin:6px 0 0">Tours de guet : 0 sur 28</p></div>`).join("")}
  </div></section>
  <section class="bloc"><h2>✅ Fort River n°1 (The River)</h2>
    <p>Enceinte à 8 côtés d'environ 60 m sur 61 m, une seule porte au sud, deux tours-arbres, un donjon autour d'un arbre géant. Chemin de ronde à 8,53 m, parapet de 1,25 m, tours à 11,84 m, toit du donjon à 14,68 m. Les repères rouges sont des silhouettes de 1,75 m pour l'échelle.</p>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:10px;margin:10px 0">
      ${vues.map(([f,t]) => `<figure style="margin:0"><a href="${F}vues/${f}.jpg" target="_blank" rel="noopener"><img loading="lazy" src="${F}vues/${f}.jpg" alt="${esc(t)}" style="width:100%;height:auto;border-radius:6px"></a><figcaption style="font-size:13px">${esc(t)} · <a href="${F}vues/${f}.jpg" download data-pris="fort-river-1:v1:vue">jpg</a></figcaption></figure>`).join("")}
      <figure style="margin:0"><a href="${F}plan-cote.jpg" target="_blank" rel="noopener"><img loading="lazy" src="${F}plan-cote.jpg" alt="Plan coté" style="width:100%;height:auto;border-radius:6px;background:#fff"></a><figcaption style="font-size:13px">Plan vu de dessus, avec les cotes · <a href="${F}plan-cote.jpg" download data-pris="fort-river-1:v1:plan">jpg</a></figcaption></figure>
    </div>
    <div class="acts"><a class="btn pri" href="${F}voir-en-3d/" target="_blank" rel="noopener" data-pris="fort-river-1:v1:3d">Tourner autour du fort en 3D →</a></div>
    <h3>Fichiers un par un</h3>
    <div class="acts">${b("fort-river-1-seul.glb","⬇ Le fort seul (.glb, 6,3 Mo)","glb")}${b("fort-river-1-scene.glb","⬇ Le fort et son décor (.glb, 7,1 Mo)","scene")}${b("fort-river-1-mesures.json","⬇ Toutes les cotes (.json)","json")}${b("plan-cote.jpg","⬇ Plan coté (.jpg)","plan")}${b("LISEZ-MOI.md","⬇ LISEZ-MOI (.md)","md")}</div>
    <p style="font-size:13px">Les textures peintes (couleur et normale, 1024 px) sont dans le zip, dossier <code>textures/</code>. Unités : 1 unité = 1 mètre, Y vers le haut dans les .glb, origine au centre de la cour.</p>
  </section>`;
  brancher();
}
