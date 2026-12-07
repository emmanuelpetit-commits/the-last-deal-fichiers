// Signal de téléchargement : au premier téléchargement d'un fichier, envoie {id, nom, qui} au relais ntfy.sh.
// Le robot GitHub (.github/workflows/annonces.yml) lit ce relais toutes les 10 min et l'annonce sur le Discord du projet.
// Aucune clé ici : le relais ne fait que recevoir des messages. Laisser le nom vide = rien n'est envoyé.
(function () {
  const RELAIS = "https://ntfy.sh/tld-aylic-daaf6771af066999";
  const CLE = "tld-signal-v1";
  let deja = {};
  try { deja = JSON.parse(localStorage.getItem(CLE) || "{}") || {}; } catch (e) { deja = {}; }
  function qui() {
    let q = null;
    try { q = localStorage.getItem("tld-qui"); } catch (e) {}
    if (q === null) {
      q = (prompt("Qui télécharge ? Ce prénom sera annoncé sur le Discord du projet à chaque nouveau fichier pris. Laisse vide pour ne rien annoncer.", "Aylic") || "").trim().slice(0, 30);
      try { localStorage.setItem("tld-qui", q); } catch (e) {}
    }
    return q;
  }
  function libelle(a) {
    let n = a;
    for (let i = 0; i < 5 && n; i++, n = n.parentElement) {
      const t = n.querySelector && n.querySelector("[data-t]");
      if (t && t.dataset.t) return t.dataset.t;
    }
    n = a;
    for (let i = 0; i < 5 && n; i++, n = n.parentElement) {
      const b = n.querySelector && n.querySelector("h3, h4, b, .fn");
      if (b && b.textContent.trim()) return b.textContent.trim();
    }
    return a.getAttribute("title") || a.textContent.trim();
  }
  document.addEventListener("click", function (e) {
    const a = e.target && e.target.closest && e.target.closest("a[download], a[data-pris]");
    if (!a) return;
    const id = a.dataset.pris || a.getAttribute("href") || "";
    if (!id || deja[id]) return;
    const q = qui();
    if (!q) return;
    deja[id] = Date.now();
    try { localStorage.setItem(CLE, JSON.stringify(deja)); } catch (e) {}
    const corps = JSON.stringify({
      id: id.slice(0, 200),
      nom: libelle(a).replace(/\s+/g, " ").slice(0, 140),
      href: (a.getAttribute("href") || "").slice(0, 300),
      qui: q,
      onglet: location.hash.slice(1, 40)
    });
    try { fetch(RELAIS, { method: "POST", body: corps, keepalive: true, mode: "no-cors" }); } catch (e) {}
  }, true);
})();
