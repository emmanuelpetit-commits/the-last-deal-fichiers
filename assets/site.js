/* The Last Deal · page des fichiers pour le jeu (refaite le 28 déc. 2026).
   Deux grandes entrées (persos et familiers), les autres livraisons repliées dessous. Les réponses (retours, tâches) partent dans le tableur caché du projet, comme avant. */
(function () {
  const RELAIS = "https://script.google.com/macros/s/AKfycbyFQ5YPNwOLwYAyQ-OKNrj-G7sPbjjCpOGppbQcjLdenbzUICe6vuV2oW3lbaLjduyd/exec";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const drive = id => "https://drive.google.com/file/d/" + id + "/view";
  const $ = s => document.querySelector(s);
  const E = "assets/ecrans-28dec/";

  const ONGLETS = [
    ["persos", "Persos 3D"],
    ["familiers", "Familiers 3D"],
    ["combat", "Le combat de A à Z"],
    ["ecrans", "Écrans de choix et noms"],
    ["menus", "Menus et interface"],
    ["forts", "Les forts"],
    ["carte", "Carte"],
    ["musiques", "Musiques"],
    ["suivi", "Où on en est"]
  ];
  const GRANDS = { persos: "Les 178 persos du 28 déc.", familiers: "Les 11 familiers du 29 déc.", combat: "Essaie d'abord, puis donne le PDF et le zip à ton IA. Et l'Ingénieur, classe à part (29 déc.)" };
  const ANCIENS = { western: "persos", noms: "ecrans" };

  function envoyer(onglet, ligne) {
    const corps = JSON.stringify({ onglet, cle: ["Id", "Quand"], ligne: Object.assign(ligne, { Quand: new Date().toISOString() }) });
    return fetch(RELAIS, { method: "POST", body: corps, keepalive: true, mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" } });
  }
  function qui() { let q = ""; try { q = localStorage.getItem("tld-qui") || ""; } catch (e) {} return q || "Aylic (page)"; }

  // Un bloc « Faire un retour » : le texte part dans l'onglet du tableur indiqué.
  function retour(id, sur, onglet, libelle) {
    return `<div class="ret" data-id="${esc(id)}" data-sur="${esc(sur)}" data-o="${esc(onglet)}">
      <button class="ouvre">${esc(libelle || "💬 Faire un retour")}</button>
      <div hidden><textarea rows="3" maxlength="1500" placeholder="Ton retour (ce qui va, ce qui coince)"></textarea>
      <button class="env">Envoyer</button><span class="msg" aria-live="polite"></span></div></div>`;
  }
  document.addEventListener("click", e => {
    const o = e.target.closest(".ret .ouvre");
    if (o) { const d = o.nextElementSibling; d.hidden = !d.hidden; if (!d.hidden) d.querySelector("textarea").focus(); return; }
    const b = e.target.closest(".ret .env"); if (!b) return;
    const box = b.closest(".ret"), ta = box.querySelector("textarea"), msg = box.querySelector(".msg"), txt = ta.value.trim();
    if (!txt) { ta.focus(); msg.textContent = "Écris ton retour avant d'envoyer."; return; }
    b.disabled = true; msg.textContent = "Envoi…";
    envoyer(box.dataset.o, { Id: box.dataset.id, Sur: box.dataset.sur, Retour: txt.slice(0, 1500), Qui: qui() })
      .then(() => { msg.textContent = "✓ Envoyé, merci. Emmanuel le reçoit."; ta.value = ""; })
      .catch(() => { msg.textContent = "Pas envoyé (réseau). Réessaie, ou écris-le sur Discord dans #tech."; })
      .finally(() => { b.disabled = false; });
  });

  // ---------- Persos 3D ----------
  function persos() {
    return `<h1>Les 178 persos en 3D</h1>
      <div class="alerte nouveau" id="maj-30dec"><p><b>🆕 21 personnages mis à jour le 30 déc. (gueule fermée)</b></p>
        <div class="acts"><a class="btn pri" href="https://drive.google.com/file/d/1kBVT2eCWjjVoOD7MlHOasJ8s5BWNeHIL/view" target="_blank" rel="noopener" data-pris="persos3d-21:30dec">⬇️ Les 21 nouveaux fichiers d'un coup (zip, Drive privé)</a><a class="btn" href="https://drive.google.com/drive/folders/1k4ugIsUM6wu1t8ZMTmjQeLs_dsspuq_B" target="_blank" rel="noopener">Les 11 ours, un par un</a><a class="btn" href="https://drive.google.com/drive/folders/1lmwS0CcmBy66WKGc-D4YNXSkIw13WEqF" target="_blank" rel="noopener">Les 10 crocodiles, un par un</a></div>
        <p>Seule la tête change : même squelette de 42 os, mêmes noms de fichiers, rien à refaire sur les animations. Les ours n'ont plus de crocs ; les crocodiles gardent leurs dents, gueule fermée. Les nouveaux .glb sont dans les mêmes dossiers du Drive privé, et les zips concernés sont refaits.</p>
        <ul><li><b>11 ours de La Vieille Garde</b> (La Compagnie) : Chirurgien, Crieur, Duelliste, Fusilier et Porte-Étendard en femme et en homme, Cuirassier femme.</li>
        <li><b>10 crocodiles des Dents-de-Scie</b> (Les Bannis) : Cogneur, Contrebandier, Enragé, Gueulard et Saboteur, en femme et en homme.</li></ul>
        <p>Leurs 21 fiches ci-dessous ont déjà leur nouvel aperçu.</p></div>
      <div class="note" id="peau-31dec"><p><b>💡 Proposition (31 déc.) : des persos plus beaux sans un triangle de plus</b></p>
        <p>Un essai de texture peinte, d'ombres et de lumière sur le même modèle. C'est une proposition : rien à recoder, les 178 persos livrés restent valables. Une seule question : est-ce faisable maintenant, et quel palier (A, B, la lumière seule, ou rien) ? Le plus simple : donne le .md à ton IA, elle répond aux dix questions de la partie 8.</p>
        <div class="acts"><a class="btn pri" href="assets/essai-peau-31dec/PERSOS-PLUS-BEAUX-31-DECEMBRE.pdf" target="_blank" rel="noopener" data-pris="peau:31dec-pdf">📄 Le PDF</a><a class="btn pri" href="assets/essai-peau-31dec/A-DONNER-A-TON-IA.md" download data-pris="peau:31dec-md">⬇️ Le .md pour ton IA</a><a class="btn" href="assets/essai-peau-31dec/POUR-TON-IA.zip" download data-pris="peau:31dec-zip">⬇️ Le zip (md, code, images)</a></div>
        <p><a href="assets/essai-peau-31dec/images/1-aujourdhui-et-B.jpg" target="_blank" rel="noopener"><img src="assets/essai-peau-31dec/images/1-aujourdhui-et-B.jpg" alt="Aujourd'hui et palier B" loading="lazy" style="max-width:100%;border-radius:8px"></a></p></div>
      <div class="alerte"><p><b>À lire d'abord : ces 178 persos du 28 déc. remplacent tous les anciens.</b></p>
        <p>Donne ce LISEZ-MOI à ton IA avant d'importer. Il dit ce qui remplace ce que tu as déjà, les noms des peuples (nom affiché, nom d'avant, clé dans les fichiers), l'échange des classes entre Les Grands-Bois et Les Veilleurs, nos choix de style, une question sur les chapeaux, et la liste des 178 fichiers.</p>
        <div class="acts"><a class="btn pri" href="assets/western/persos3d/LISEZ-MOI-IA_persos-3d-28dec.md" download data-pris="persos3d-md:28dec">⬇️ Le LISEZ-MOI pour ton IA</a><a class="btn pri" href="assets/western/persos3d/CORRESPONDANCE-peuples-classes-28dec.md" download data-pris="persos3d-corresp:28dec">⬇️ Anciens et nouveaux noms des peuples et des classes (pour ton IA)</a></div>
        <p>Les écrans de choix du perso ont aussi leur fichier pour ton IA, dans l'onglet <a href="#ecrans">Écrans de choix et noms</a>.</p></div>
      <div class="note"><b>Emmanuel te demande de les mettre dans le jeu en urgence, pour voir si ça marche bien.</b> Pour chaque perso : le dessin d'inspiration de sa classe, son dessin en T, sa 3D qui tourne, et le bouton pour télécharger son .glb.</div>
      <div id="espace3d"></div>
      ${retour("3d:28dec", "les persos 3D du 28 déc.", "retours-persos-3d", "💬 Faire un retour sur les persos 3D")}`;
  }

  // ---------- Familiers 3D ----------
  function familiers() {
    return `<h1>Les 11 familiers en 3D</h1>
      <div class="alerte nouveau" id="refonte-31dec"><p><b>🚧 En cours de refonte, plus far west : dessins à valider (31 déc.)</b></p>
        <p>Les 9 familiers ont été redessinés pour coller au far west. Seul le Spectre à la lanterne ne change pas. Dis-nous si la direction te va : la 3D ne sera lancée qu'après ta réponse. Si c'est oui, ces dessins remplaceront 10 des 11 modèles ci-dessous (tous sauf le Spectre). En attendant, n'intègre pas ces anciens modèles, sauf le Spectre. Les règles de jeu des familiers ne changent pas.</p>
        <div class="acts"><a class="btn pri" href="assets/familiers-far-west-31dec/familiers-far-west.pdf" target="_blank" rel="noopener" data-pris="familiers-fw:31dec">📄 Les 9 nouveaux familiers (PDF)</a></div>
        <p><a href="assets/familiers-far-west-31dec/les-9-familiers.jpg" target="_blank" rel="noopener"><img src="assets/familiers-far-west-31dec/les-9-familiers.jpg" alt="Les 9 familiers far west" loading="lazy" style="max-width:100%;border-radius:8px"></a></p></div>
      <div id="familiers3d"></div>
      ${retour("familiers:29dec", "les familiers 3D du 29 déc.", "retours-persos-3d", "💬 Faire un retour sur les familiers")}`;
  }

  // ---------- Écrans de choix du perso et noms ----------
  const PEUPLES_IMG = {
    compagnie: [["humains", "Humains"], ["ours", "La Vieille Garde"], ["lynx", "Les Hauts-de-Forme"], ["crotales", "Les Sang-Froid"]],
    river: [["humains", "Humains"], ["cerfs", "Les Grands-Bois"], ["chouettes", "Les Veilleurs"], ["tortues", "Les Galets"]],
    bannis: [["humains", "Humains"], ["crocodiles", "Les Dents-de-Scie"], ["loups", "Les Frères-de-Lune"], ["ratons", "Les Têtes-Brûlées"]]
  };
  const MAISON = { compagnie: "La Compagnie", river: "The River", bannis: "Les Bannis" };
  const fig = (n, t) => `<figure><a href="${E}img/${n}.jpg" target="_blank" rel="noopener"><img src="${E}img/${n}-mini.jpg" loading="lazy" decoding="async" alt="${esc(t)}"></a><figcaption>${esc(t)}</figcaption></figure>`;
  function tableau(T) {
    return `<div class="tab-wrap"><table><thead><tr>${T.tete.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${T.lignes.map(l => `<tr>${l.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  }
  function ecrans() {
    const N = window.NOMS28 || { peuples: { tete: [], lignes: [] }, classes: { tete: [], lignes: [] } };
    const classes = (window.LIVRAISON3D ? [...new Map(window.LIVRAISON3D.persos.map(p => [p.classe, p])).values()] : [])
      .map(p => ({ nom: p.classe, f: "choix-" + p.k.replace(/-(humains|etincelles|gueules-noires|fourneaux|gris|notables|gros-bras|cerfs|galets|veilleurs)-(homme|femme)$/, "").replace(/^meche$/, "la-meche").replace(/^nuit$/, "la-nuit") }))
      .sort((a, b) => a.nom.localeCompare(b.nom, "fr"));
    return `<h1>Les écrans de choix du perso</h1>
      <div class="alerte"><p><b>À lire d'abord : ces écrans du 28 déc. remplacent les écrans de choix du jeu.</b></p>
        <p>Refaits avec les nouveaux peuples, les nouveaux dessins, et une histoire pour chaque maison, chaque peuple et chaque classe. Donne <code>A-DONNER-A-TON-IA.md</code> à ton IA : il a le tableau des anciens et des nouveaux noms, ce qui remplace ce que tu as déjà, et tous les textes.</p>
        <div class="acts"><a class="btn pri" href="${E}A-DONNER-A-TON-IA.md" download data-pris="ecrans28:md">⬇️ A-DONNER-A-TON-IA.md</a></div></div>
      <div class="acts">
        <a class="btn" href="${E}les-ecrans-du-debut.pdf" target="_blank" rel="noopener" data-pris="ecrans28:debut">📄 Les écrans du début (PDF, 6 Mo)</a>
        <a class="btn" href="${E}les-33-classes.pdf" target="_blank" rel="noopener" data-pris="ecrans28:classes">📄 Les 33 classes (PDF, 10 Mo)</a>
        <a class="btn" href="${E}ecrans-choix-du-perso.zip" download data-pris="ecrans28:zip">⬇️ Images, textes et écrans HTML (zip, 9 Mo)</a></div>
      <p class="petit">Touche un écran pour l'ouvrir en grand.</p>
      <h2>Le début : écran titre et trois maisons</h2>
      <div class="galerie">${fig("debut-titre", "Écran titre")}${["compagnie", "river", "bannis"].map(m => fig("debut-" + m, MAISON[m])).join("")}</div>
      ${["compagnie", "river", "bannis"].map(m => `<h2>${MAISON[m]} : ses peuples</h2><div class="galerie">${fig(m + "-1-peuples", "Choix du peuple")}${PEUPLES_IMG[m].map(([f, t]) => fig(m + "-" + f, t)).join("")}</div>`).join("")}
      <h2>Le choix de la classe (33)</h2>
      <div class="galerie">${classes.map(c => fig(c.f, c.nom)).join("")}</div>
      <h2 id="noms">Le tableau des noms : les peuples</h2>
      <p>Le nom affiché change, les clés ne changent pas. Attention à The River : par rapport à nos envois d'avant, Les Grands-Bois (cerfs) et Les Veilleurs (chouettes) échangent leurs classes ; dans le jeu, garde les clés et leurs listes de classes, change seulement le nom affiché.</p>
      ${tableau(N.peuples)}
      <h2>Le tableau des noms : les classes</h2>
      <p>Les 33 classes gardent leur nom actuel. L'ancien nom est là parce que la clé du jeu l'utilise encore. Aucune clé ne change.</p>
      ${tableau(N.classes)}
      ${retour("ecrans:28dec", "les écrans de choix du perso du 28 déc.", "retours-dessins", "💬 Faire un retour sur ces écrans")}`;
  }

  // ---------- Menus et interface ----------
  function menus() {
    const M = "assets/menus-28dec/", L = window.MENUS28 || [];
    if (!L.length) return `<h1>Menus et interface</h1><p>Rien de livré pour l'instant.</p>`;
    return `<h1>Menus et interface</h1>
      <p>Les écrans du jeu (menus du perso, interface) à reproduire. Chaque livraison a une version à essayer, des captures et un paquet complet pour ton IA, qui explique tout comme si elle ne connaissait pas le jeu.</p>` +
      L.map(l => `<section class="bloc" id="${esc(l.id)}">
        <h2>${esc(l.titre)} <span class="petit">· ${esc(l.date)}</span></h2>
        ${l.nouveau ? `<div class="alerte nouveau"><p><b>🆕 ${esc(l.nouveau.titre)}</b></p><ul>${l.nouveau.points.map(t => `<li>${t}</li>`).join("")}</ul>
          <div class="galerie">${l.nouveau.captures.map(([f, t]) => `<figure><a href="${M}img/${f}.jpg" target="_blank" rel="noopener"><img src="${M}img/${f}-mini.jpg" loading="lazy" decoding="async" alt="${esc(t)}"></a><figcaption>${esc(t)}</figcaption></figure>`).join("")}</div></div>` : ""}
        <div class="alerte"><p><b>Ce qui remplace :</b> ${esc(l.remplace)}</p>
          <p>${esc(l.texte)} ${l.ia.length ? "Donne d'abord le zip à ton IA : il explique tout, comme si elle ne connaissait pas le jeu." : "Le paquet pour ton IA arrive ici très bientôt."}</p>
          <div class="acts"><a class="btn pri" href="${esc(l.essai)}" target="_blank" rel="noopener">▶️ Essayer les écrans</a>${l.ia.map(([p, t]) => `<a class="btn pri" href="${M}${esc(l.id)}/${esc(p)}" download data-pris="menus:${esc(l.id)}:${esc(p)}">⬇️ ${esc(t)}</a>`).join("")}</div></div>
        <div class="galerie">${l.captures.map(([f, t]) => `<figure><a href="${M}img/${f}.jpg" target="_blank" rel="noopener"><img src="${M}img/${f}-mini.jpg" loading="lazy" decoding="async" alt="${esc(t)}"></a><figcaption>${esc(t)}</figcaption></figure>`).join("")}</div>
        ${l.autres.length ? `<h3>Fichiers un par un</h3><div class="acts">${l.autres.map(([p, t]) => `<a class="btn" href="${M}${esc(l.id)}/${esc(p)}" download>${esc(t)}</a>`).join("")}</div>` : ""}
        ${retour("menus:" + l.id, l.titre, "retours-dessins", "💬 Faire un retour sur ces écrans")}
      </section>`).join("");
  }

  // ---------- Le combat de A à Z ----------
  function combat() {
    const C = "assets/combat-29dec/", ESSAI = "essai-combat/", I = "assets/ingenieur-29dec/";
    return `<h1>Le combat de A à Z</h1>
      <p>Version du 29 décembre 2026. Tout le combat dans un seul PDF et un seul zip : l'écran, les gestes, les boutons, les sorts des 33 classes, le groupe, le familier.</p>
      <div class="alerte"><p><b>Ce qui remplace :</b> tous les documents de combat que tu as déjà (PDF, icônes, roues, brief du 23 déc., PDF du 25 déc.). Les fichiers de roues du 25 déc. avaient des erreurs de chiffres : prends seulement ceux-ci.</p>
        <ol>
          <li><b>Essaie d'abord, 2 minutes sur ton téléphone</b>, couché, avec Vincent. Dites dans #système-de-combat ce qui va et ce qui gêne.</li>
          <li><b>Si ça vous va, on met le combat du PDF dans le jeu, de A à Z.</b></li>
          <li><b>Pour ton IA :</b> donne-lui le PDF et le zip ensemble, dans une conversation neuve. La page 1 du PDF lui dit par où commencer. Le code des gestes est déjà écrit et testé dans le zip.</li>
          <li>Ce qui porte « proposition » n'est pas encore tranché par Emmanuel. Une question ? Pose-la dans #système-de-combat.</li>
        </ol>
        <p><b>Mis à jour le 29 déc. au soir :</b> les automates de l'Ingénieur se lancent depuis le bouton de sorts Frapper, comme des sorts, et pas depuis un bouton Familier (chapitre 16). Reprends le PDF et le zip ci-dessous, ils remplacent ceux du matin.</p>
        <p><b>Corrigé le 29 déc. dans la nuit :</b> l'Automate à vapeur dure 20 s à tous les rangs, pas 30 puis 60. C'est corrigé dans roues-des-classes.json du zip.</p>
        <div class="acts"><a class="btn pri" href="${ESSAI}" target="_blank" rel="noopener">▶️ Essayer le combat</a><a class="btn pri" href="${C}LE-COMBAT-DE-A-A-Z.pdf?v=29dec-nuit" download data-pris="combat:pdf">⬇️ Le PDF (pour ton IA et pour toi)</a><a class="btn pri" href="${C}IMAGES-ET-CODE.zip?v=29dec-v2" download data-pris="combat:zip">⬇️ Le zip : images et code (pour ton IA)</a></div></div>
      <div class="galerie"><figure><a href="${C}essai.jpg" target="_blank" rel="noopener"><img src="${C}essai-mini.jpg" loading="lazy" decoding="async" alt="L'essai du combat sur téléphone"></a><figcaption>L'essai, sur téléphone couché</figcaption></figure></div>
      <h2 id="ingenieur">Classe à part : l'Ingénieur</h2>
      <div class="alerte"><p><b>Ce qui remplace :</b> pour l'Ingénieur, ces fichiers précisent le PDF du combat. Ses automates restent des familiers, mais se lancent comme des sorts : depuis Frapper, sur un ennemi. Pas de bouton Familier, pas d'ordres, 16 en vie au maximum. L'Automate à vapeur dure 20 s.</p>
        <ol>
          <li><b>Pour vous :</b> le PDF, 6 pages, surtout des images.</li>
          <li><b>Pour vos IA :</b> donnez-leur le zip. Elles commencent par INGENIEUR-REGLES.md (aussi téléchargeable seul).</li>
          <li><b>Version 2 du 29 déc. au soir</b>, elle remplace les fichiers d'avant : cible devenue furtive, les automates s'arrêtent sur place et disparaissent à la fin de leur temps ; l'Ingénieur meurt, ses automates finissent leur temps ; les trois nouveaux dessins de sorts sont validés.</li>
          <li>Un seul point à régler, en jouant : la force de leurs coups au corps à corps. Dites-le dans #spécificité-classe.</li>
        </ol>
        <div class="acts"><a class="btn pri" href="${I}INGENIEUR.pdf?v=29dec-v2" download data-pris="ingenieur:pdf">⬇️ Le PDF de l'Ingénieur</a><a class="btn pri" href="${I}INGENIEUR.zip?v=29dec-v2" download data-pris="ingenieur:zip">⬇️ Le zip pour vos IA</a><a class="btn" href="${I}INGENIEUR-REGLES.md?v=29dec-v2" download data-pris="ingenieur:md">⬇️ INGENIEUR-REGLES.md</a></div></div>
      <div class="galerie">${[["I0-couverture", "Son écran de combat, six automates en vie"], ["I1-un-lancer", "Un lancer, pas à pas"], ["I2-les-trois", "Les trois automates"], ["I8-la-cible-se-cache", "La cible devient furtive"]].map(([f, t]) => `<figure><a href="${I}${f}.jpg" target="_blank" rel="noopener"><img src="${I}${f}-mini.jpg" loading="lazy" decoding="async" alt="${esc(t)}"></a><figcaption>${esc(t)}</figcaption></figure>`).join("")}</div>
      ${retour("combat:29dec", "le combat de A à Z", "retours-dessins", "💬 Faire un retour sur le combat")}`;
  }

  // ---------- Les forts ----------
  function forts() {
    const F = "assets/forts/river-1/";
    const vues = [["trois-quarts", "Trois quarts"], ["porte", "La porte"], ["ensemble", "Vue d'ensemble"], ["donjon", "Le donjon"]];
    return `<h1>Les forts</h1>
      <p>7 forts et 28 tours de guet par maison. Livré : 1 fort sur 21, le Fort River n°1. Les suivants arrivent ici un par un.</p>
      <div class="alerte"><p><b>Fort River n°1 (The River) : donne d'abord le LISEZ-MOI à ton IA.</b></p>
        <p>Ce fort est un modèle à reproduire à l'identique dans le jeu : même plan, mêmes hauteurs, même style. Il a été modélisé de zéro dans Blender, sans pièce de pack. La forme exacte des pièces peut s'adapter au moteur.</p>
        <div class="acts"><a class="btn pri" href="${F}LISEZ-MOI.md" download data-pris="fort-river-1:md">⬇️ LISEZ-MOI pour ton IA</a><a class="btn pri" href="${F}fort-river-1-tout.zip" download data-pris="fort-river-1:zip">⬇️ Tout le fort (zip, 17 Mo)</a></div></div>
      <p>Enceinte à 8 côtés d'environ 60 m sur 61 m, une seule porte au sud, deux tours-arbres, un donjon autour d'un arbre géant. Chemin de ronde à 8,53 m, parapet de 1,25 m, tours à 11,84 m, toit du donjon à 14,68 m. Les repères rouges sont des silhouettes de 1,75 m pour l'échelle.</p>
      <div class="galerie">${vues.map(([f, t]) => `<figure><a href="${F}vues/${f}.jpg" target="_blank" rel="noopener"><img src="${F}vues/${f}.jpg" loading="lazy" decoding="async" alt="${esc(t)}"></a><figcaption>${esc(t)}</figcaption></figure>`).join("")}
        <figure><a href="${F}plan-cote.jpg" target="_blank" rel="noopener"><img src="${F}plan-cote.jpg" loading="lazy" decoding="async" alt="Plan vu de dessus, avec les cotes"></a><figcaption>Plan vu de dessus, avec les cotes</figcaption></figure></div>
      <div class="acts"><a class="btn" href="${F}voir-en-3d/" target="_blank" rel="noopener">Tourner autour du fort en 3D →</a></div>
      <h3>Fichiers un par un</h3>
      <div class="acts"><a class="btn" href="${F}fort-river-1-seul.glb" download>Le fort seul (.glb, 6,3 Mo)</a><a class="btn" href="${F}fort-river-1-scene.glb" download>Le fort et son décor (.glb, 7,1 Mo)</a><a class="btn" href="${F}fort-river-1-mesures.json" download>Toutes les cotes (.json)</a><a class="btn" href="${F}plan-cote.jpg" download>Plan coté (.jpg)</a></div>
      <p class="petit">Les textures peintes (couleur et normale, 1024 px) sont dans le zip, dossier textures/. 1 unité = 1 mètre, Y vers le haut, origine au centre de la cour.</p>
      ${retour("forts:river-1", "le Fort River n°1", "retours-dessins", "💬 Faire un retour sur ce fort")}`;
  }

  // ---------- Carte ----------
  function carte() {
    const C = "assets/carte-frontiere/";
    return `<h1>Carte : la première frontière en far west</h1>
      <p>Validée par Emmanuel. 59 éléments de la carte d'origine (forts, camps, forêts, falaises…) sont remplacés chacun par un assemblage de pièces des packs Synty Western et Western Frontier que tu as déjà. Les images sont des rendus de ces assemblages. Aucun fichier des packs ici : tu assembles avec les noms de pièces et les positions du fichier JSON.</p>
      <div class="acts"><a class="btn pri" href="${C}LIVRAISON-AYLIC-16dec.md" download data-pris="carte:md">⬇️ Fiche de livraison (une fiche par élément)</a><a class="btn pri" href="${C}positions-compo.json" download data-pris="carte:json">⬇️ Positions exactes (JSON)</a><a class="btn" href="https://drive.google.com/drive/folders/1f5MMzjgRTdOYXtYVzKOREbZ0khx7ZSwu" target="_blank" rel="noopener">📁 Dans le Drive</a></div>
      <div class="note"><ul style="margin:0;padding-left:18px">
        <li>Les maisons du pack Western sont modulaires : la coque seule (SM_Bld_Large_01, Double_01, Single_01) n'a ni toit ni devanture. Pose avec elle Front, Roof, Facade, Deck et Balcony (même origine).</li>
        <li>Le drapeau de SM_Prop_FlagPole_01 pointe une zone noire de la texture : donne-lui la couleur du camp.</li>
        <li>Pas encore faits : les 25 éléments de faune (aucun animal dans les packs).</li></ul></div>
      <h2>Vue d'ensemble</h2>
      <figure class="carte" style="margin:0"><a href="${C}planche-59-remplacants.webp" target="_blank" rel="noopener"><img src="${C}planche-59-remplacants.webp" loading="lazy" decoding="async" alt="Les 59 éléments remplacés"></a></figure>
      ${retour("carte:frontiere", "la carte de la frontière", "retours-dessins", "💬 Faire un retour sur la carte")}`;
  }

  // ---------- Musiques ----------
  function musiques() {
    const PRINC = [["Écran titre (page d'accueil)", "Sunset Rider", "1NjRJfGH1N6AhWzZntFjC8WI8XXX-L2WG"], ["La Compagnie", "Grizzlies", "1XoMu_CHN08zFn8eU3u1JBaQO85GZSXKf"], ["The River", "The Spirit of the West", "13rurtSGXFPB022lsi9NKeIUswKh_S9zZ"], ["Les Bannis", "Baritone Cowboy", "1UmLjzB8pMsVjc0mice0zjNdexduBAhyB"]];
    const AUTRES = [["Terres de La Compagnie", "Looking for Justice", "1Jck2CSyYSZRzAt7KmJJ-wUiefyJkhxFB"], ["Terres de The River", "Hunting in the Wild", "1jOnU2qbauZ2pB4Jws9UgNruJcpmNnQWV"], ["Terres des Bannis", "A Wasteland Lullaby", "1nfpNVBQmsneisUMwDTXlL6DvaIipvWLQ"], ["Table des contrats", "Play Loud March Proud", "1s8xJDVzT2-fsvEI6m_Z9yGbfjaq3N-wr"]];
    const li = ([q, t, id], pri) => `<li><b>${esc(q)}</b> : « ${esc(t)} » <a class="btn${pri ? " pri" : ""}" href="${drive(id)}" target="_blank" rel="noopener" data-pris="musique:v1">🎵 Écouter et télécharger</a></li>`;
    return `<h1>Musiques du jeu</h1>
      <p>8 musiques validées par Emmanuel. Licence Epidemic Sound (abonnement d'Emmanuel) : on peut les mettre dans le jeu, mais pas les publier en téléchargement libre. Les fichiers sont donc dans le Drive, pas sur cette page.</p>
      <h2>En priorité : le son principal de chaque maison</h2>
      <p>Pour la page d'accueil du jeu : la musique de l'écran titre, puis celle de chaque maison quand le joueur choisit son camp.</p>
      <ul class="taches">${PRINC.map(x => li(x, true)).join("")}</ul>
      <h2>Les autres musiques</h2>
      <ul class="taches">${AUTRES.map(x => li(x, false)).join("")}</ul>
      <div class="acts"><a class="btn" href="https://drive.google.com/drive/folders/1Rvcjqf5j4ELte864n3j5DL7nBoMz8Tqd" target="_blank" rel="noopener">📁 Dossier Drive des 8 musiques</a><a class="btn" href="${drive("1-Xlc2sfuGe0DBlSjyv8WtH5-femUctPw")}" target="_blank" rel="noopener">📄 LISEZ-MOI des musiques</a></div>`;
  }

  // ---------- Où on en est ----------
  const TACHES = [
    ["persos-3d-28dec", "Aylic", "Mettre les 178 persos 3D dans le jeu, en urgence", "Onglet « Persos 3D ». Donne d'abord le LISEZ-MOI à ton IA. Une question t'y attend : les lynx et les tortues peuvent-ils garder leur chapeau même sous l'armure ?"],
    ["ecrans-28dec", "Aylic", "Mettre les écrans de choix du perso dans le jeu", "Onglet « Écrans de choix et noms » : écran titre, trois maisons, douze peuples, 33 classes, avec le tableau des anciens et des nouveaux noms."],
    ["fort-river-1", "Aylic", "Reproduire le Fort River n°1 dans le jeu", "Onglet « Les forts » : modèle à reproduire à l'identique (plan, hauteurs, style)."],
    ["musiques", "Aylic", "Mettre les sons principaux des 3 maisons sur la page d'accueil du jeu", "Onglet « Musiques » (fichiers dans le Drive)."],
    ["combat-29dec", "Aylic", "Essayer le combat, puis le mettre dans le jeu de A à Z", "Onglet « Le combat de A à Z » : essaie d'abord sur ton téléphone avec Vincent, dites dans #système-de-combat ce qui va et ce qui gêne. Si ça vous va, donne le PDF et le zip à ton IA, ensemble."],
    ["forts-suite", "Claude", "Faire les autres forts et les tours de guet", "7 forts et 28 tours de guet par maison. Fait : 1 fort sur 21."]
  ];
  function suivi() {
    return `<h1>Où on en est</h1>
      <p>À jour le 28 déc. 2026. Pour chaque tâche, tu peux dire que c'est fait ou qu'il y a un souci : ta réponse part à Emmanuel.</p>
      <ul class="taches">${TACHES.map(([id, pour, t, d]) => `<li><span class="qui">${esc(pour)}</span><b>${esc(t)}</b><p class="petit">${esc(d)}</p>
        ${pour === "Aylic" ? retour("tache:" + id, t, "decisions", "Répondre (c'est fait, ou un souci)") : ""}</li>`).join("")}</ul>`;
  }

  const RENDU = { persos, familiers, combat, ecrans, menus, forts, carte, musiques, suivi };
  function onglet() {
    let f = location.hash.replace("#", "").split("/")[0];
    f = ANCIENS[f] || f;
    return RENDU[f] ? f : "persos";
  }
  function tout() {
    const f = onglet();
    const lien = ([k, t]) => `<a href="#${k}"${k === f ? ' aria-current="page"' : ""}>${esc(t)}</a>`;
    const grands = ONGLETS.filter(o => GRANDS[o[0]]), autres = ONGLETS.filter(o => !GRANDS[o[0]]);
    const ouvert = autres.some(o => o[0] === f);
    $("#nav").innerHTML = `<div class="grands">${grands.map(([k, t]) => `<a class="grand" href="#${k}"${k === f ? ' aria-current="page"' : ""}><b>${esc(t)}</b><span>${esc(GRANDS[k])}</span></a>`).join("")}</div>
      <details class="autres"${ouvert ? " open" : ""}><summary>Autres livraisons (${autres.length})</summary><div class="liens">${autres.map(lien).join("")}</div></details>`;
    $("#page").innerHTML = RENDU[f]();
    if (f === "persos" && window.Espace3D) window.Espace3D.rendre(document.getElementById("espace3d"));
    if (f === "familiers" && window.Familiers3D) window.Familiers3D.rendre(document.getElementById("familiers3d"));
    document.title = "The Last Deal · " + (ONGLETS.find(o => o[0] === f) || ["", ""])[1];
  }
  window.addEventListener("hashchange", () => { tout(); window.scrollTo(0, 0); });
  tout();
})();
