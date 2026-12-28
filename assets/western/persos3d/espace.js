/* Espace de livraison des persos 3D pour Aylic (26 déc. 2026, refait le 28 déc. pour les 178 persos).
   Données : window.LIVRAISON3D (livraison.js). Aucun fichier 3D sur la page : l'aperçu est fait d'images calculées d'avance. */
(function () {
  const MOUV = [["repos", "Repos"], ["marche", "Marche"], ["course", "Course"], ["frappe", "Frappe"]];
  const ETAT = { preparation: ["En préparation", "#8a6d00", "#fff4c2"], pret: ["Prêt", "#0a5c2f", "#d9f5e3"], accord: ["Accord d'Aylic", "#0b3d91", "#dde8ff"] };
  const MAISONS = ["La Compagnie", "The River", "Les Bannis"];
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const css = `
  #espace3d{border:3px solid #0b3d91;background:#f3f7ff;border-radius:12px;padding:12px;margin:8px 0;overflow-wrap:anywhere}
  #espace3d h3{margin:0 0 4px;font-size:19px}
  #espace3d .e3-cpt{font-size:13px;color:#345;margin:2px 0 8px}
  #espace3d .e3-filtres{display:flex;flex-direction:column;gap:6px;margin:8px 0}
  #espace3d .e3-ligne{display:flex;flex-wrap:wrap;gap:4px;align-items:center}
  #espace3d .e3-ligne b{font-size:12px;width:62px;color:#345}
  #espace3d .e3-ch{border:1px solid #9ab;background:#fff;border-radius:16px;padding:4px 10px;font-size:13px;cursor:pointer}
  #espace3d .e3-ch.on{background:#0b3d91;color:#fff;border-color:#0b3d91}
  #espace3d .e3-dl{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  #espace3d .e3-btn{display:inline-block;border-radius:8px;padding:8px 10px;font-size:14px;text-decoration:none;border:1px solid #0b3d91;background:#fff;color:#0b3d91;white-space:normal;max-width:100%;box-sizing:border-box}
  #espace3d .e3-btn.pri{background:#0b3d91;color:#fff}
  #espace3d .e3-btn.off{opacity:.45;pointer-events:none;border-style:dashed}
  #espace3d .e3-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
  #espace3d .e3-fiche{background:#fff;border:1px solid #cdd6e3;border-radius:10px;padding:10px;min-width:0}
  #espace3d .e3-t{font-weight:700;font-size:15px}
  #espace3d .e3-etat{display:inline-block;border-radius:10px;padding:1px 8px;font-size:12px;font-weight:700;margin:4px 0}
  #espace3d .e3-v{position:relative;width:100%;max-width:260px;margin:6px auto;aspect-ratio:4/5;background-color:#dfe3e8;background-repeat:no-repeat;border-radius:8px;touch-action:pan-y;cursor:grab;user-select:none}
  #espace3d .e3-v span{position:absolute;bottom:4px;left:0;right:0;text-align:center;font-size:11px;color:#456}
  #espace3d .e3-m{display:flex;gap:4px;justify-content:center;flex-wrap:wrap}
  #espace3d .e3-m button{border:1px solid #9ab;background:#fff;border-radius:8px;padding:6px 9px;font-size:13px}
  #espace3d .e3-m button.on{background:#0b3d91;color:#fff}
  #espace3d .e3-des{display:flex;gap:6px;margin:6px 0}
  #espace3d .e3-des a{flex:1;text-align:center;font-size:12px;color:#345;text-decoration:none}
  #espace3d .e3-des img{width:100%;height:110px;object-fit:contain;background:#eef1f5;border-radius:6px;display:block}
  #espace3d .e3-vide{font-size:14px;color:#456;padding:10px;background:#fff;border-radius:8px}`;
  const st = { maison: "", peuple: "", classe: "" };

  function lienZip(id, txt, pri) {
    return id ? `<a class="e3-btn${pri ? " pri" : ""}" href="https://drive.google.com/uc?export=download&id=${esc(id)}" target="_blank" rel="noopener">⬇️ ${esc(txt)}</a>`
              : `<span class="e3-btn off">⬇️ ${esc(txt)} (bientôt)</span>`;
  }
  function fiche(p, D) {
    const e = ETAT[p.etat] || ETAT.preparation, r = p.rendus;
    const des = [["insp", "Dessin d'inspiration de la classe"], ["enT", "Dessin en T"]].filter(([k]) => p[k])
      .map(([k, t]) => `<a href="${esc(p[k])}" target="_blank" rel="noopener"><img src="${esc(p[k + "_mini"] || p[k])}" loading="lazy" alt="${esc(t)}">${esc(t)}</a>`).join("");
    return `<div class="e3-fiche" data-k="${esc(p.k)}">
      <div class="e3-t">${esc(p.classe)} · ${esc(p.peuple)} · ${esc(p.genre)}</div>
      <div style="font-size:12px;color:#456">${esc(p.maison)}${p.taille ? " · " + esc(p.taille) : ""} · <code style="font-size:11px">${esc(p.k)}.glb</code></div>
      <span class="e3-etat" style="color:${e[1]};background:${e[2]}">${e[0]}</span> <span style="font-size:12px;color:#456">livré le ${esc(p.version)}</span>
      ${des ? `<div class="e3-des">${des}</div>` : ""}
      ${r ? `<div class="e3-v" data-r="${esc(r)}"><span>↔️ glisse pour tourner</span></div>
      ${D.mouvements ? `<div class="e3-m">${MOUV.map(([m, t]) => `<button data-m="${m}">${t}</button>`).join("")}</div>` : ""}` : `<div class="e3-vide">Aperçu 3D bientôt.</div>`}
      <div class="e3-dl">${lienZip(p.drive, "Ce perso (.glb)", true)}${p.enT ? `<a class="e3-btn" href="${esc(p.enT)}" download>Dessin en T</a>` : ""}${p.insp ? `<a class="e3-btn" href="${esc(p.insp)}" download>Dessin d'inspiration</a>` : ""}</div>
    </div>`;
  }
  function vue(D) {
    const P = D.persos.filter(p => p.visible !== false);
    const f = P.filter(p => (!st.maison || p.maison === st.maison) && (!st.peuple || p.peuple === st.peuple) && (!st.classe || p.classe === st.classe));
    const base = P.filter(p => !st.maison || p.maison === st.maison);
    const peuples = [...new Set(base.map(p => p.peuple))], classes = [...new Set(base.filter(p => !st.peuple || p.peuple === st.peuple).map(p => p.classe))];
    const ch = (cle, v, t) => `<button class="e3-ch${st[cle] === v ? " on" : ""}" data-f="${cle}" data-v="${esc(v)}">${esc(t)}</button>`;
    const Z = D.zips || {}, prev = D.prevus || {};
    const cpt = MAISONS.map(m => `${m} ${P.filter(p => p.maison === m).length} / ${(prev[m] || "?")}`).join(" · ");
    const groupes = Z.tout ? [lienZip(Z.tout, "Tout d'un coup", true)]
      : [`<span style="font-size:13px;font-weight:700;color:#345;align-self:center">Tout d'un coup, en 3 fichiers :</span>`].concat(MAISONS.map(m => lienZip((Z.maison || {})[m], m, true)));
    if (D.dossier) groupes.push(`<a class="e3-btn" href="https://drive.google.com/drive/folders/${esc(D.dossier)}" target="_blank" rel="noopener">📁 Dossier Drive (rangé royaume / peuple)</a>`);
    if (st.maison) groupes.push(lienZip((Z.maison || {})[st.maison], "Toute la faction " + st.maison));
    if (st.peuple) groupes.push(lienZip((Z.peuple || {})[st.maison + "|" + st.peuple], "Tout le peuple " + st.peuple));
    if (st.classe) groupes.push(lienZip((Z.classe || {})[st.classe], "Toute la classe " + st.classe));
    return `<h3>🧊 Les ${P.length} persos en 3D · livraison du 28 déc.</h3>
      <div class="e3-cpt">Livrés : <b>${P.length}</b> sur ${prev.total || "?"} (${cpt}). Mis à jour le ${esc(D.maj)}. Les fichiers .glb sont sur le Drive privé du jeu : connecte-toi avec ton compte qui a l'accès. Les images de cette page ne sont que des aperçus.</div>
      <div class="e3-cpt"><b>Télécharger</b> : tout d'un coup (les 3 factions), ou choisis un royaume, puis un peuple ou une classe pour faire apparaître leurs boutons, ou prends un perso à la fois sous sa fiche.</div>
      ${D.intro ? `<p style="margin:4px 0;font-size:14px">${D.intro}</p>` : ""}
      <div class="e3-filtres">
        <div class="e3-ligne"><b>Royaume</b>${ch("maison", "", "Tous")}${MAISONS.map(m => ch("maison", m, m)).join("")}</div>
        ${peuples.length > 1 || st.peuple ? `<div class="e3-ligne"><b>Peuple</b>${ch("peuple", "", "Tous")}${peuples.map(x => ch("peuple", x, x)).join("")}</div>` : ""}
        ${classes.length > 1 || st.classe ? `<div class="e3-ligne"><b>Classe</b>${ch("classe", "", "Toutes")}${classes.map(x => ch("classe", x, x)).join("")}</div>` : ""}
      </div>
      <div class="e3-dl">${groupes.join("")}</div>
      ${f.length ? `<div class="e3-grille">${f.map(p => fiche(p, D)).join("")}</div>` : `<div class="e3-vide">Rien de livré ici pour l'instant.</div>`}`;
  }
  // aperçu : planche tour.webp (36 angles, grille 6x6) et anim-<m>.webp (8 angles en lignes, images en colonnes)
  function brancher(root, D) {
    const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { init(x.target); io.unobserve(x.target); } }), { rootMargin: "200px" }) : null;
    root.querySelectorAll(".e3-v").forEach(v => io ? io.observe(v) : init(v));
    function init(v) {
      const r = v.dataset.r, info = D.rendu || { tour: { n: 36, c: 6 }, mouvements: {} };
      const fiche = v.closest(".e3-fiche"); let ang = 0, mouv = "", img = 0, timer = 0, drag = null;
      const T = info.tour, tl = Math.ceil(T.n / T.c);
      function montre() {
        if (!mouv) {
          const i = ((Math.round(ang / (360 / T.n)) % T.n) + T.n) % T.n, c = i % T.c, l = Math.floor(i / T.c);
          v.style.backgroundImage = `url("${r}tour.webp")`; v.style.backgroundSize = `${T.c * 100}% ${tl * 100}%`;
          v.style.backgroundPosition = `${c / (T.c - 1) * 100}% ${l / (tl - 1) * 100}%`;
        } else {
          const M = info.mouvements[mouv], a = ((Math.round(ang / (360 / M.angles)) % M.angles) + M.angles) % M.angles;
          v.style.backgroundImage = `url("${r}anim-${mouv}.webp")`; v.style.backgroundSize = `${M.images * 100}% ${M.angles * 100}%`;
          v.style.backgroundPosition = `${img / (M.images - 1) * 100}% ${a / (M.angles - 1) * 100}%`;
        }
      }
      montre();
      v.addEventListener("pointerdown", e => { drag = { x: e.clientX, a: ang }; v.setPointerCapture(e.pointerId); });
      v.addEventListener("pointermove", e => { if (!drag) return; ang = drag.a - (e.clientX - drag.x) * 1.5; montre(); });
      ["pointerup", "pointercancel"].forEach(n => v.addEventListener(n, () => drag = null));
      fiche.querySelectorAll(".e3-m button").forEach(b => b.addEventListener("click", () => {
        clearInterval(timer); fiche.querySelectorAll(".e3-m button").forEach(x => x.classList.remove("on"));
        if (mouv === b.dataset.m) { mouv = ""; montre(); return; }
        mouv = b.dataset.m; b.classList.add("on"); img = 0; const M = info.mouvements[mouv];
        const pre = new Image(); pre.src = `${r}anim-${mouv}.webp`;
        timer = setInterval(() => { img = (img + 1) % M.images; montre(); }, 1000 / (M.ips || 8)); montre();
      }));
    }
  }
  function rendre(root) {
    const D = window.LIVRAISON3D; if (!D) return;
    root.innerHTML = vue(D); brancher(root, D);
    root.querySelectorAll(".e3-ch").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.f; st[k] = b.dataset.v; if (k === "maison") { st.peuple = ""; st.classe = ""; } if (k === "peuple") st.classe = "";
      rendre(root);
    }));
  }
  function go() {
    if (!document.getElementById("e3css")) { const s = document.createElement("style"); s.id = "e3css"; s.textContent = css; document.head.appendChild(s); }
    const root = document.getElementById("espace3d"); if (root && !root.dataset.ok) { root.dataset.ok = "1"; rendre(root); }
  }
  window.Espace3D = { go };
  new MutationObserver(go).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", go); go();
})();
