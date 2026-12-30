/* Persos 3D pour Aylic (livraison du 28 déc. 2026).
   Données : window.LIVRAISON3D (livraison.js). Aucun fichier 3D sur la page : l'aperçu est une planche d'images (tour.jpg).
   Chaque fiche montre tout de suite une image fixe (face.jpg) ; la planche qui tourne la remplace quand elle est chargée. */
(function () {
  const MAISONS = ["La Compagnie", "The River", "Les Bannis"];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const st = { maison: "", peuple: "", classe: "" };
  const zip = (id, txt, pri) => id
    ? `<a class="btn${pri ? " pri" : ""}" href="https://drive.google.com/uc?export=download&id=${esc(id)}" target="_blank" rel="noopener" data-pris="zip:${esc(id)}">⬇️ ${esc(txt)}</a>`
    : "";

  function fiche(p) {
    const des = [["insp", "Dessin d'inspiration de la classe"], ["enT", "Dessin en T"]].filter(([k]) => p[k])
      .map(([k, t]) => `<a class="e3-des" href="${esc(p[k])}" target="_blank" rel="noopener"><img src="${esc(p[k + "_mini"] || p[k])}" loading="lazy" decoding="async" alt="${esc(t)} : ${esc(p.classe)}, ${esc(p.peuple)}, ${esc(p.genre)}"><span>${esc(t)}</span></a>`).join("");
    return `<article class="carte e3-fiche" data-k="${esc(p.k)}" data-t="${esc(p.classe + " · " + p.peuple + " · " + p.genre)}">
      <h4>${esc(p.classe)} · ${esc(p.peuple)} · ${esc(p.genre)}</h4>
      <p class="petit">${esc(p.maison)} · <code>${esc(p.k)}.glb</code></p>
      <div class="e3-dess">${des}</div>
      <div class="e3-v" data-r="${esc(p.rendus)}" data-cb="${esc(p.cb || "")}" role="img" aria-label="Aperçu 3D qui tourne : ${esc(p.classe)}, ${esc(p.peuple)}, ${esc(p.genre)}">
        <img class="e3-poster" src="${esc(p.face)}" alt="" loading="lazy" decoding="async"></div>
      <p class="petit" style="text-align:center;margin:0">La 3D tourne seule ; glisse le doigt pour la tourner toi-même.</p>
      <div class="acts">${zip(p.drive, "Ce perso (.glb)", true)}<a class="btn" href="${esc(p.enT)}" download>Dessin en T</a>${p.insp ? `<a class="btn" href="${esc(p.insp)}" download>Dessin d'inspiration</a>` : ""}</div>
    </article>`;
  }

  function vue(D) {
    const P = D.persos;
    const f = P.filter(p => (!st.maison || p.maison === st.maison) && (!st.peuple || p.peuple === st.peuple) && (!st.classe || p.classe === st.classe));
    const base = P.filter(p => !st.maison || p.maison === st.maison);
    const peuples = [...new Set(base.map(p => p.peuple))];
    const classes = [...new Set(base.filter(p => !st.peuple || p.peuple === st.peuple).map(p => p.classe))].sort((a, b) => a.localeCompare(b, "fr"));
    const ch = (cle, v, t) => `<button class="puce${st[cle] === v ? " on" : ""}" data-f="${cle}" data-v="${esc(v)}" aria-pressed="${st[cle] === v}">${esc(t)}</button>`;
    const Z = D.zips || {};
    const cpt = MAISONS.map(m => `${m} ${P.filter(p => p.maison === m).length}`).join(" · ");
    const choix = [];
    if (st.maison) choix.push(zip((Z.maison || {})[st.maison], "Toute la faction " + st.maison, true));
    if (st.peuple) choix.push(zip((Z.peuple || {})[st.maison + "|" + st.peuple], "Tout le peuple " + st.peuple, true));
    if (st.classe) choix.push(zip((Z.classe || {})[st.classe], "Toute la classe " + st.classe, true));
    return `<p class="petit">${P.length} persos (${cpt}). Les fichiers .glb sont sur le Drive privé du jeu : connecte-toi avec le compte qui a l'accès. Les images de cette page ne sont que des aperçus.</p>
      ${D.intro ? `<p>${D.intro}</p>` : ""}
      <h3>Télécharger</h3>
      <div class="acts"><span class="petit fort">Tout d'un coup, en 3 fichiers :</span>${MAISONS.map(m => zip((Z.maison || {})[m], m)).join("")}${D.dossier ? `<a class="btn" href="https://drive.google.com/drive/folders/${esc(D.dossier)}" target="_blank" rel="noopener">📁 Dossier Drive</a>` : ""}</div>
      <p class="petit">Par faction, par peuple ou par classe : choisis ci-dessous, les boutons apparaissent. Un seul perso : le bouton sous sa fiche.</p>
      <div class="filtres">
        <div class="ligne"><b>Faction</b>${ch("maison", "", "Toutes")}${MAISONS.map(m => ch("maison", m, m)).join("")}</div>
        ${st.maison ? `<div class="ligne"><b>Peuple</b>${ch("peuple", "", "Tous")}${peuples.map(x => ch("peuple", x, x)).join("")}</div>` : ""}
        ${st.maison ? `<div class="ligne"><b>Classe</b>${ch("classe", "", "Toutes")}${classes.map(x => ch("classe", x, x)).join("")}</div>` : ""}
      </div>
      ${choix.length ? `<div class="acts">${choix.join("")}</div>` : ""}
      <p class="petit">${f.length} perso${f.length > 1 ? "s" : ""} affiché${f.length > 1 ? "s" : ""}.</p>
      <div class="grille">${f.map(fiche).join("")}</div>`;
  }

  // Planche tour.jpg : 36 angles en grille 6 x 6. L'image fixe reste tant que la planche n'est pas chargée.
  function brancher(root, D) {
    const T = (D.rendu && D.rendu.tour) || { n: 36, c: 6, f: "tour.jpg" }, L = Math.ceil(T.n / T.c);
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); init(x.target); } }), { rootMargin: "300px" })
      : null;
    root.querySelectorAll(".e3-v").forEach(v => io ? io.observe(v) : init(v));
    function init(v) {
      const src = v.dataset.r + (T.f || "tour.jpg") + (v.dataset.cb ? "?" + v.dataset.cb : "");
      let ang = 0, drag = null, pret = false, auto = 0, vu = true;
      const montre = () => {
        if (!pret) return;
        const i = ((Math.round(ang / (360 / T.n)) % T.n) + T.n) % T.n, c = i % T.c, l = Math.floor(i / T.c);
        v.style.backgroundPosition = `${c / (T.c - 1) * 100}% ${l / (L - 1) * 100}%`;
      };
      const img = new Image();
      img.onload = () => {
        pret = true; v.style.backgroundImage = `url("${src}")`; v.style.backgroundSize = `${T.c * 100}% ${L * 100}%`;
        v.classList.add("pret"); montre();
        auto = setInterval(() => { if (!document.body.contains(v)) return clearInterval(auto); if (!drag && vu) { ang += 10; montre(); } }, 160);
      };
      img.onerror = () => { v.classList.add("rate"); v.dataset.rate = "1"; };
      img.src = src;
      if (io) new IntersectionObserver(es => es.forEach(x => { vu = x.isIntersecting; })).observe(v);
      v.addEventListener("pointerdown", e => { drag = { x: e.clientX, a: ang }; try { v.setPointerCapture(e.pointerId); } catch (_) {} });
      v.addEventListener("pointermove", e => { if (!drag) return; ang = drag.a - (e.clientX - drag.x) * 1.5; montre(); });
      ["pointerup", "pointercancel", "lostpointercapture"].forEach(n => v.addEventListener(n, () => { drag = null; }));
    }
  }

  function rendre(root) {
    const D = window.LIVRAISON3D; if (!D) return;
    root.innerHTML = vue(D); brancher(root, D);
    root.querySelectorAll(".puce").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.f; st[k] = b.dataset.v;
      if (k === "maison") { st.peuple = ""; st.classe = ""; }
      rendre(root);
    }));
  }
  window.Espace3D = { rendre };
})();
