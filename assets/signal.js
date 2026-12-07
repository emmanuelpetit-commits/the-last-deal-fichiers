// Signal de téléchargement : au premier téléchargement d'un fichier, ajoute une ligne dans l'onglet « telechargements »
// du tableur caché du projet (script Google, écriture seule). Le robot GitHub (.github/workflows/annonces.yml) le lit
// toutes les 10 min avec un code secret et l'annonce sur le Discord du projet. Laisser le prénom vide = rien n'est envoyé.
(function () {
  const RELAIS = "https://script.google.com/macros/s/AKfycbyFQ5YPNwOLwYAyQ-OKNrj-G7sPbjjCpOGppbQcjLdenbzUICe6vuV2oW3lbaLjduyd/exec";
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
      onglet: "telechargements",
      cle: ["Id", "Qui"],
      ligne: {
        Id: id.slice(0, 200),
        Nom: libelle(a).replace(/\s+/g, " ").slice(0, 140),
        Qui: q,
        Onglet: location.hash.slice(1, 40),
        Lien: (a.getAttribute("href") || "").slice(0, 300)
      }
    });
    if (!/^https:\/\/script\.google\.com\//.test(RELAIS)) return;
    try { fetch(RELAIS, { method: "POST", body: corps, keepalive: true, mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" } }); } catch (e) {}
  }, true);
})();
