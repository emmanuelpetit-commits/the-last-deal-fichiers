// Enregistre tout ce que fait le testeur : touches (position, durée, zone touchée), actions du jeu, réponses.
// Tout reste dans le téléphone (localStorage) jusqu'à l'export du fichier à la fin.

import { URL_ENVOI } from './config.js?v=14';
const VERSION = 'test-combat v1 (5 déc. 2026)';
const CLE_COURANTE = 'tld-test-courant';

function nouvelId() {
  return new Date().toISOString().replace(/[-:T]/g, '').slice(0, 12) + '-' + Math.random().toString(36).slice(2, 6);
}

export const T = {
  s: null,          // la session (ce qui sera exporté)
  t0: 0,
  mission: null,    // clé de la mission en cours
  _timer: null,
  _bas: new Map(),  // doigts posés : id -> {zone, dernier}

  demarrer() {
    this.t0 = performance.now();
    this.s = {
      version: VERSION, id: nouvelId(), debut: new Date().toISOString(), fin: null,
      appareil: {
        largeur: innerWidth, hauteur: innerHeight, ratioPixels: devicePixelRatio,
        tactile: ('ontouchstart' in window) || navigator.maxTouchPoints > 0,
        agent: navigator.userAgent.slice(0, 160), langue: navigator.language,
      },
      profil: {}, missions: [], reponses: {}, final: {},
      dispositions: {},  // par mission : rectangles des boutons (en fraction de l'écran)
      evenements: [],    // [t, mission, type, données]
      touches: [],       // [t, mission, phase d/m/u, x‰, y‰, doigt, zone, type]
    };
    this.ecouterTouches();
    this.sauver();
  },

  maintenant() { return Math.round(performance.now() - this.t0); },

  ev(type, donnees = {}) {
    if (!this.s) return;
    this.s.evenements.push([this.maintenant(), this.mission, type, donnees]);
    this.sauverBientot();
  },

  ecouterTouches() {
    const zoneDe = (e) => {
      const el = e.target && e.target.closest ? e.target.closest('[data-zone]') : null;
      return el ? el.dataset.zone : 'autre';
    };
    const ajoute = (e, phase, zone) => {
      this.s.touches.push([this.maintenant(), this.mission, phase,
        Math.round(e.clientX / innerWidth * 1000), Math.round(e.clientY / innerHeight * 1000),
        e.pointerId % 100, zone, e.pointerType[0]]);
    };
    addEventListener('pointerdown', (e) => {
      const zone = zoneDe(e);
      this._bas.set(e.pointerId, { zone, dernier: 0 });
      ajoute(e, 'd', zone);
    }, true);
    addEventListener('pointermove', (e) => {
      const b = this._bas.get(e.pointerId);
      if (!b) return;
      const t = performance.now();
      if (t - b.dernier < 60) return; // un point toutes les 60 ms suffit
      b.dernier = t;
      ajoute(e, 'm', b.zone);
    }, true);
    const fin = (e) => {
      const b = this._bas.get(e.pointerId);
      ajoute(e, 'u', b ? b.zone : zoneDe(e));
      this._bas.delete(e.pointerId);
      this.sauverBientot();
    };
    addEventListener('pointerup', fin, true);
    addEventListener('pointercancel', fin, true);
  },

  // Photo des positions des boutons, pour la carte des touches
  photographierDisposition(cle) {
    const r = {};
    document.querySelectorAll('#hud [data-zone]').forEach((el) => {
      const b = el.getBoundingClientRect();
      if (b.width < 2 || el.closest('.cache')) return;
      if (el.id === 'scene') return;
      r[el.dataset.zone] = [b.left / innerWidth, b.top / innerHeight, b.width / innerWidth, b.height / innerHeight].map((v) => Math.round(v * 1000));
    });
    r._ecran = [innerWidth, innerHeight];
    this.s.dispositions[cle] = r;
  },

  sauverBientot() {
    if (this._timer) return;
    this._timer = setTimeout(() => { this._timer = null; this.sauver(); }, 1500);
  },

  sauver() {
    if (!this.s) return;
    try {
      localStorage.setItem(CLE_COURANTE, JSON.stringify(this.s));
    } catch (err) {
      // stockage plein : on garde au moins les événements
      try { localStorage.setItem(CLE_COURANTE, JSON.stringify({ ...this.s, touches: this.s.touches.slice(-4000) })); } catch (e2) { /* rien */ }
    }
  },

  reprendre() {
    try {
      const v = localStorage.getItem(CLE_COURANTE);
      return v ? JSON.parse(v) : null;
    } catch (e) { return null; }
  },

  oublier() { localStorage.removeItem(CLE_COURANTE); },

  nomFichier() {
    const p = (this.s.profil.prenom || 'anonyme').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
    return `test-combat_${p}_${this.s.id}.json`;
  },

  fichier() {
    return new File([JSON.stringify(this.s)], this.nomFichier(), { type: 'application/json' });
  },

  telecharger() {
    const f = this.fichier();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(f);
    a.download = f.name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  },

  // Code compact du résultat (gzip + base64), à coller dans la page d'analyse. Entre TLD1: et :FIN.
  async code(sansGlisses = false) {
    const s = sansGlisses ? { ...this.s, touches: this.s.touches.filter((x) => x[2] !== 'm'), allege: true } : this.s;
    const brut = new TextEncoder().encode(JSON.stringify(s));
    let octets = brut;
    if (window.CompressionStream) {
      const flux = new Blob([brut]).stream().pipeThrough(new CompressionStream('gzip'));
      octets = new Uint8Array(await new Response(flux).arrayBuffer());
    }
    let bin = '';
    for (let i = 0; i < octets.length; i += 8192) bin += String.fromCharCode.apply(null, octets.subarray(i, i + 8192));
    const b64 = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return (window.CompressionStream ? 'TLD1:' : 'TLD0:') + b64 + ':FIN';
  },

  resume() {
    const p = this.s.profil, ms = this.s.missions;
    return [
      `Prénom : ${p.prenom || ''}`, `Âge : ${p.age || ''}`, `Sexe : ${p.sexe || ''}`, `Jeu vidéo : ${p.joueur || ''}`,
      `Joue sur : ${p.plateforme || ''}`, `MMORPG : ${p.mmorpg || ''}`, `Tenue de l'écran : ${p.tenue || ''}`,
      `Missions réussies : ${ms.filter((m) => m.resultat === 'reussie').length} / ${ms.length}`,
      this.s.score_sus != null ? `Score d'utilisabilité (SUS) : ${this.s.score_sus} / 100` : '',
      this.s.final && this.s.final.mieux ? `Ce que j'ai préféré : ${this.s.final.mieux}` : '',
      this.s.final && this.s.final.changer ? `Ce que je changerais : ${this.s.final.changer}` : '',
    ].filter(Boolean).join('\n');
  },

  async mail() {
    const p = this.s.profil;
    const sujet = `[TLD-TEST-COMBAT] ${p.prenom || 'anonyme'}, ${p.age || '?'} ans, ${p.sexe || ''} · ${p.joueur || ''} · ${p.plateforme || ''} · MMORPG : ${p.mmorpg || ''}`;
    const debut = `Salut,\n\nVoici mes résultats du test de combat de The Last Deal.\n\n${this.resume()}`;
    const fin = `\n\nÀ bientôt !\n\n--- Données du test (ne rien modifier sous cette ligne) ---\n`;
    let code = await this.code(false);
    if (code.length > 30000) code = await this.code(true); // trop long pour un mail : on garde les touches, pas les glissés
    const corps = debut + fin + code;
    window.__dernierMail = `mailto:emmanuel.petit@liberty-rider.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(corps)}`;
    location.href = window.__dernierMail;
    return code.length;
  },

  // Envoi automatique au script Google (sans réponse lisible : mode no-cors). Renvoie false si pas configuré ou hors ligne.
  async envoyer() {
    if (!URL_ENVOI) return false;
    try {
      await fetch(URL_ENVOI, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(this.s) });
      this.s.envoye = new Date().toISOString(); this.sauver();
      return true;
    } catch (e) { return false; }
  },

  async partager() {
    const f = this.fichier();
    if (navigator.canShare && navigator.canShare({ files: [f] })) {
      try { await navigator.share({ files: [f], title: 'Test combat The Last Deal' }); return true; } catch (e) { return false; }
    }
    this.telecharger();
    return true;
  },
};
