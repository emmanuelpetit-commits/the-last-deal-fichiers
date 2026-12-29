/* Familiers 3D pour Aylic (livraison du 29 déc. 2026).
   Données : window.FAMILIERS3D (livraison.js). Aucun fichier 3D sur la page : l'aperçu est une planche d'images (tour.jpg),
   les .glb sont sur le Drive privé du jeu. Chaque fiche montre d'abord une image fixe, puis la planche qui tourne. */
(function () {
  const MAISONS = ["La Compagnie", "The River", "Les Bannis"];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const st = { maison: "" };
  const zip = (id, txt, pri) => id
    ? `<a class="btn${pri ? " pri" : ""}" href="https://drive.google.com/uc?export=download&id=${esc(id)}" target="_blank" rel="noopener" data-pris="familiers:${esc(id)}">⬇️ ${esc(txt)}</a>`
    : "";

  function fiche(p) {
    const des = [["insp", "Dessin d'inspiration"], ["enT", "Dessin en T"]]
      .map(([k, t]) => `<a class="e3-des" href="${esc(p[k])}" target="_blank" rel="noopener"><img src="${esc(p[k + "_mini"])}" loading="lazy" decoding="async" alt="${esc(t)} : ${esc(p.nom)}"><span>${esc(t)}</span></a>`).join("");
    const T = p.tour;
    return `<article class="carte e3-fiche" data-k="${esc(p.k)}">
      <h4>${esc(p.nom)}</h4>
      <p class="petit"><b>${esc(p.classe)}</b> · ${esc(p.maison)}<br>Peuples : ${esc(p.peuples.join(", "))}</p>
      <div class="e3-dess">${des}</div>
      ${p.note ? `<p class="petit fort" style="margin:0 0 4px">${esc(p.note)}</p>` : ""}
      <div class="e3-v" style="aspect-ratio:${T.w}/${T.h}" data-r="${esc(p.rendus)}" data-n="${T.n}" data-c="${T.c}" role="img" aria-label="Aperçu 3D qui tourne : ${esc(p.nom)}">
        <img class="e3-poster" src="${esc(p.face)}" alt="" loading="lazy" decoding="async"></div>
      <p class="petit" style="text-align:center;margin:0">La 3D tourne seule ; glisse le doigt pour la tourner toi-même.</p>
      ${p.role ? `<p class="petit">Rôle proposé : ${esc(p.role)}</p>` : ""}
      <div class="acts">${zip(p.drive, "Ce familier (.glb)", true)}<a class="btn" href="${esc(p.enT)}" download>Dessin en T</a><a class="btn" href="${esc(p.insp)}" download>Dessin d'inspiration</a></div>
      <p class="petit"><code>${esc(p.fichier)}</code></p>
    </article>`;
  }

  function vue(D) {
    const P = D.familiers, Z = D.zips || {};
    const f = P.filter(p => !st.maison || p.maison === st.maison);
    const ch = (v, t) => `<button class="puce${st.maison === v ? " on" : ""}" data-v="${esc(v)}" aria-pressed="${st.maison === v}">${esc(t)}</button>`;
    const cpt = MAISONS.map(m => `${m} ${P.filter(p => p.maison === m).length}`).join(" · ");
    return `<div class="alerte"><p><b>Donne d'abord le lisez-moi à ton IA.</b> Il se lit seul, sans connaître le jeu : quel familier va avec quelle classe et quels peuples, la taille, le rôle proposé, les animations.</p>
        <p><b>Ce qui remplace :</b> ces 11 familiers remplacent tout familier ou essai de familier que tu as déjà. Un familier pour chacune des 9 classes qui invoquent, et 3 automates pour l'Ingénieur.</p>
        <div class="acts"><a class="btn pri" href="${esc(D.lisezmoi)}" download data-pris="familiers-md:29dec">⬇️ Le lisez-moi pour ton IA (FAMILIERS.md)</a><a class="btn" href="${esc(D.planche)}" target="_blank" rel="noopener">La planche des 11</a></div></div>
      <p class="petit">${P.length} familiers (${cpt}). Les fichiers .glb sont sur le Drive privé du jeu : connecte-toi avec le compte qui a l'accès. Les images de cette page ne sont que des aperçus.</p>
      <h3>Télécharger</h3>
      <div class="acts">${zip(Z.tout, "Tout d'un coup (11 familiers)", true)}${MAISONS.map(m => zip((Z.maison || {})[m], m)).join("")}${D.dossier ? `<a class="btn" href="https://drive.google.com/drive/folders/${esc(D.dossier)}" target="_blank" rel="noopener">📁 Dossier Drive</a>` : ""}</div>
      <p class="petit">Un seul familier : le bouton sous sa fiche.</p>
      <div class="filtres"><div class="ligne"><b>Maison</b>${ch("", "Toutes")}${MAISONS.map(m => ch(m, m)).join("")}</div></div>
      <div class="grille">${f.map(fiche).join("")}</div>`;
  }

  function brancher(root) {
    const io = "IntersectionObserver" in window
      ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); init(x.target); } }), { rootMargin: "300px" })
      : null;
    root.querySelectorAll(".e3-v").forEach(v => io ? io.observe(v) : init(v));
    function init(v) {
      const N = +v.dataset.n, C = +v.dataset.c, L = Math.ceil(N / C), src = v.dataset.r + "tour.jpg";
      let ang = 0, drag = null, pret = false, auto = 0, vu = true;
      const montre = () => {
        if (!pret) return;
        const i = ((Math.round(ang / (360 / N)) % N) + N) % N, c = i % C, l = Math.floor(i / C);
        v.style.backgroundPosition = `${c / (C - 1) * 100}% ${L > 1 ? l / (L - 1) * 100 : 0}%`;
      };
      const img = new Image();
      img.onload = () => {
        pret = true; v.style.backgroundImage = `url("${src}")`; v.style.backgroundSize = `${C * 100}% ${L * 100}%`;
        v.classList.add("pret"); montre();
        auto = setInterval(() => { if (!document.body.contains(v)) return clearInterval(auto); if (!drag && vu) { ang += 360 / N; montre(); } }, 160);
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
    const D = window.FAMILIERS3D; if (!D) return;
    root.innerHTML = vue(D); brancher(root);
    root.querySelectorAll(".puce").forEach(b => b.addEventListener("click", () => { st.maison = b.dataset.v; rendre(root); }));
  }
  window.Familiers3D = { rendre };
})();
