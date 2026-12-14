// Cœur du test : personnages, sorts, roues, joystick, caméra, opportunités, déroulé des missions.
import { initMonde, majCamera, creerCorps, ZoneSol, LigneSol, RectSol, projeter, viser, rendre, redimensionner, M } from './monde.js?v=18';
import { BOUTONS, SORT, sortsDe as sortsDe0, ROLES, EQUIPE_8 } from './sorts.js?v=18';
import { T } from './telemetrie.js?v=18';
import { MISSIONS, FINAL_FORT, GROUPE_8, HUIT_CONTRE_HUIT, CHANGEMENTS } from './missions.js?v=18';
import * as E from './ecrans.js?v=18';
import { creerAtelier } from './atelier.js?v=18';

const $ = (s) => document.querySelector(s);
const PARAMS = new URLSearchParams(location.search);

// ====================================================================== état
const G = {
  t: 0, pause: true, unites: [], joueur: null, cible: null, familier: null,
  incant: null, recharges: {}, favoris: {}, dernier: {}, at: null, bouge: false, sprint: false,
  zones: [], oppo: null, mission: null, iMission: 0, actif: false,
  stats: { rotation: 0 }, rec: null, resultats: [],
};
window.G = G; // pour les tests automatiques (G._lancer, G._oppo plus bas)
// Classe du joueur : null = tous les sorts du test (missions normales). Sinon, seuls les sorts du rôle choisi.
const ABSENTS0 = Object.fromEntries(BOUTONS.map((b) => [b.id, !!b.absent]));
let sortsClasse = null;
const sortsDe = (b) => G.at ? G.at.anneau(b, 1) : sortsDe0(b).filter((s) => (sortsClasse ? sortsClasse.has(s.id) : !s.classe)) // missions normales : jamais les sorts propres aux classes du 8 contre 8.sort((a, c) => (sortsClasse ? sortsClasse.get(a.id) - sortsClasse.get(c.id) : 0));
function favorisParDefaut() { if (G.at) return G.at.favoris(); G.favoris = {}; BOUTONS.forEach((b) => { const s = sortsDe(b.id); if (s.length) G.favoris[b.id] = !sortsClasse && b.id === 'frapper' ? 'trait' : s[0].id; }); }
G.appliquerClasse = (role) => {
  if (G.at) { G.at.poser(); return null; }
  const R = role ? ROLES.find((x) => x.id === role) : null;
  if (!R) { sortsClasse = null; BOUTONS.forEach((b) => { b.absent = ABSENTS0[b.id]; }); favorisParDefaut(); return null; }
  sortsClasse = new Map(); let k = 0;
  for (const ids of Object.values(R.boutons)) ids.forEach((id) => sortsClasse.set(id, k++));
  BOUTONS.forEach((b) => { b.absent = !(R.boutons[b.id] && R.boutons[b.id].length); });
  favorisParDefaut();
  G.joueur.role = R.id; G.joueur.vie = G.joueur.vieMax = R.vie;
  return R;
};
G.ROLES = ROLES; G.EQUIPE_8 = EQUIPE_8;
favorisParDefaut();

const ami = (u) => u && (u.camp === 'joueur' || u.camp === 'allie' || u.camp === 'familier');
G.dist = (a, b) => { const p = a.pos || a, q = b.pos || b; return Math.hypot(p.x - q.x, p.z - q.z); };
const avant = (u) => ({ x: Math.sin(u.face), z: Math.cos(u.face) });

G.emit = (type, d = {}) => {
  T.ev(type, d);
  if (G.actif && G.mission && G.mission.ev) G.mission.ev(G, type, d);
};
G.detail = (k, v) => { if (G.rec) G.rec.details[k] = v; };

// ====================================================================== monde
initMonde($('#scene'));
const anneauCible = new ZoneSol('#ffcc33');
const apercu = { portee: new ZoneSol('#ffffff'), effet: new ZoneSol('#ffffff'), ligne: new LigneSol('#ffffff') };
let drapeau = null;

G.drapeau = (x, z) => {
  const z1 = new ZoneSol('#ffd400');
  const mat = new M.THREE.MeshLambertMaterial({ color: '#ffd400' });
  const mat2 = new M.THREE.Mesh(new M.THREE.BoxGeometry(0.12, 3, 0.12), mat); mat2.position.set(x, 1.5, z);
  const tissu = new M.THREE.Mesh(new M.THREE.BoxGeometry(0.9, 0.55, 0.05), mat); tissu.position.set(x + 0.45, 2.7, z);
  M.scene.add(mat2); M.scene.add(tissu);
  drapeau = { z: z1, x, zz: z, objets: [mat2, tissu] };
};
G.retirerDrapeau = () => { if (!drapeau) return; drapeau.z.retirer(); drapeau.objets.forEach((o) => M.scene.remove(o)); drapeau = null; };

G.ajouter = (o) => {
  const u = {
    nom: o.nom, camp: o.camp, coul: o.coul || '#888', vie: o.vie ?? 100, vieMax: o.vieMax ?? Math.max(100, o.vie ?? 100),
    taille: o.taille || 1, face: o.face ?? (o.camp === 'ennemi' ? 0 : Math.PI), etats: {}, mort: false, incant: null,
    ia: o.ia || null, prochain: 0, prochainCoup: 0, coup: -1,
    ...o,
  };
  u.corps = creerCorps({ coul: u.coul, taille: u.taille, forme: o.forme });
  u.corps.traverse((m) => { m.userData.u = u; });
  u.pos = u.corps.position;
  u.pos.set(o.x || 0, 0, o.z || 0);
  if (u.ia === 'mage' || (u.ia === 'role' && u.camp === 'ennemi' && u.role !== 'tank' && u.role !== 'dps_m')) u.ligne = new LigneSol(u.role === 'soin' || u.role === 'soin2' ? '#5aff8a' : '#ff5a1a');
  const e = document.createElement('div');
  e.className = 'etiq ' + (u.camp === 'familier' ? 'allie' : u.camp);
  e.innerHTML = `<div class="n">${u.nom}</div><div class="barre"><i></i></div><div class="etats"></div><div class="incant cache"><i></i></div>`;
  $('#etiquettes').appendChild(e);
  u.etiq = { el: e, barre: e.querySelector('.barre i'), etats: e.querySelector('.etats'), incant: e.querySelector('.incant'), incantI: e.querySelector('.incant i'), cle: '' };
  G.unites.push(u);
  if (u.camp === 'allie' || u.camp === 'familier' || u.camp === 'joueur') construireGroupe();
  return u;
};

function retirer(u) {
  M.scene.remove(u.corps);
  u.etiq.el.remove();
  if (u.ligne) u.ligne.cacher();
  G.unites = G.unites.filter((x) => x !== u);
}

function viderMonde() {
  [...G.unites].forEach(retirer);
  G.zones.forEach((z) => z.obj.retirer()); G.zones = [];
  fermerOppo(null);
  G.retirerDrapeau();
  G.cible = null; G.familier = null; G.incant = null; G.recharges = {}; groupeCle = '';
  if ($('#fam')) { $('#fam').classList.add('cache'); $('#fam').dataset.pour = ''; }
  G.joueur = G.ajouter({ nom: 'Toi', camp: 'joueur', coul: '#2a6fdb', x: 0, z: 0, vie: 100 });
  G.joueur.face = Math.PI;
  G.appliquerClasse(null);
  M.cam.yaw = 0; M.cam.dist = 15; M.cam.pitch = 0.72;
  construireGroupe();
}

// ====================================================================== combat
G.chiffre = (u, txt, genre) => {
  const p = projeter(u.pos, 2.2 * u.taille);
  if (!p.devant) return;
  const d = document.createElement('div');
  d.className = 'chiffre ' + genre; d.textContent = txt;
  d.style.left = p.x + (Math.random() * 30 - 15) + 'px'; d.style.top = p.y + 'px';
  $('#etiquettes').appendChild(d);
  setTimeout(() => d.remove(), 1000);
};

G.msg = (txt, genre = 'info') => {
  const d = document.createElement('div'); d.className = 'msg ' + genre; d.textContent = txt;
  const box = $('#messages'); box.appendChild(d);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => d.remove(), 1800);
};

const flashs = [];
function flash(pos, coul, rayon = 1.2) {
  const z = new ZoneSol(coul); z.debut = G.t; z.x = pos.x; z.zz = pos.z; z.r = rayon; flashs.push(z);
}

G.degats = (u, n, src) => {
  if (!u || u.mort) return;
  if (u.invulnerable) { G.chiffre(u, 'Immunisé', 'info'); return; }
  if (G.at && src) {
    if (u === G.joueur && G.at.defense(src)) return;
    if (u.etats.lame) { delete u.etats.lame; G.chiffre(u, 'Coup arrêté', 'info'); return; }
    if (src.etats && src.etats.fort) n *= 1.2;
    if (src.etats && src.etats.affaibli) n *= 0.8;
    if (u.etats.armure) n *= 0.85;
    if (u.etats.piquant && G.dist(u, src) < 4.5) G.degats(src, u.etats.piquant.pv, null);
    if (u.etats.cloue && !u.etats.cloue.solide) delete u.etats.cloue;
  }
  if (u.etats.bulle) {
    const a = Math.min(n, u.etats.bulle.pv); u.etats.bulle.pv -= a; n -= a;
    if (u.etats.bulle.pv <= 0) delete u.etats.bulle;
    if (a) G.chiffre(u, `(${Math.round(a)} absorbés)`, 'info');
  }
  if (n <= 0) return;
  u.vie -= n;
  if (src || n >= 1) G.chiffre(u, '-' + Math.round(n), 'degat'); // le poison (sans source) ne fait pas pleuvoir des « -0 »
  if (u.etats.hebete && src) { delete u.etats.hebete; G.chiffre(u, 'Réveillé !', 'info'); G.emit('reveil_coup', { nom: u.nom }); }
  if (u.ia === 'garde' && !u.aggro && src) aggro(u);
  const f = G.familier;
  if (f && !f.mort && src && src.camp === 'ennemi' && (u === G.joueur || u === f) && f.humeur !== 'passif' && !(f.ordre && !f.ordre.mort)) f.ordre = src;
  if (u.incant && src && u.ia !== 'role') couperIncant(u, 'degats'); // 8 contre 8 : seuls étourdir et endormir coupent une incantation
  if (u.regen) u.vie = Math.max(u.vie, 1);
  if (u.vie <= 0) mourir(u);
};

G.soin = (u, pct) => {
  if (!u || u.mort) return 0;
  const avantV = u.vie;
  u.vie = Math.min(u.vieMax, u.vie + u.vieMax * pct / 100);
  G.chiffre(u, '+' + Math.round(u.vie - avantV), 'soin');
  flash(u.pos, '#3fd46b', 1);
  return u.vie - avantV;
};

function mourir(u) {
  u.mort = true; u.vie = 0; u.incant = null; u.etats = {};
  if (u.ligne) u.ligne.cacher();
  u.corps.rotation.x = -Math.PI / 2; u.pos.y = 0.3;
  if (G.cible === u && u.camp === 'ennemi') G.cibler(null);
  if (u === G.familier) { G.familier = null; if (G.cible === u) G.cibler(null); majFenetreFamilier(); }
  G.emit('mort', { nom: u.nom, camp: u.camp });
}

G.etat = (u, nom, { duree = 10, dps = 0 } = {}) => {
  u.etats[nom] = { fin: G.t + duree, dps, debut: G.t };
  if (nom === 'hebete' || nom === 'etourdi') couperIncant(u, nom);
  G.emit('etat', { nom: u.nom, etat: nom });
};

function couperIncant(u, par) {
  if (u === G.joueur) return;
  if (!u.incant) return;
  u.incant = null; u.prochain = G.t + (u.periode || 3);
  if (u.ligne) u.ligne.cacher();
  G.chiffre(u, 'Interrompu !', 'info');
  G.emit('interrompu', { nom: u.nom, par });
}

function aggro(u) {
  u.aggro = true; u.ia = 'melee'; u.cibleIA = G.joueur;
  G.emit('aggro', { nom: u.nom });
}

G.tourner = (u, v) => { const p = v.pos || v; u.face = Math.atan2(p.x - u.pos.x, p.z - u.pos.z); };
G.animerCoup = (u) => { u.coup = G.t; };

function deplacerVers(u, p, vitesse, dt, arret = 0) {
  const dx = p.x - u.pos.x, dz = p.z - u.pos.z, d = Math.hypot(dx, dz);
  if (d <= arret + 0.01) return true;
  if (u.etats.cloue) { u.face = Math.atan2(dx, dz); return false; }
  if (u.etats.ralenti) vitesse *= 0.55;
  const pas = Math.min(d - arret, vitesse * dt);
  u.pos.x += dx / d * pas; u.pos.z += dz / d * pas;
  u.face = Math.atan2(dx, dz);
  return false;
}

const devant = (c, src) => { const f = avant(c), dx = src.pos.x - c.pos.x, dz = src.pos.z - c.pos.z, d = Math.hypot(dx, dz) || 1; return (f.x * dx + f.z * dz) / d > 0.3; };
const derriere = (c, src) => { const f = avant(c), dx = src.pos.x - c.pos.x, dz = src.pos.z - c.pos.z, d = Math.hypot(dx, dz) || 1; return (f.x * dx + f.z * dz) / d < -0.5; };

G.contourner = (b, cote) => {
  const f = avant(b);
  const to = cote === 'dos' ? { x: b.pos.x - f.x * 1.8, z: b.pos.z - f.z * 1.8 } : { x: b.pos.x + f.z * 1.8, z: b.pos.z - f.x * 1.8 };
  G.dash = { de: { x: G.joueur.pos.x, z: G.joueur.pos.z }, a: to, t0: G.t, cible: b };
  G.emit('contourner', { cote });
};

// ====================================================================== sorts du joueur
function verifier(s, forcee) {
  const cr = s.gr || s.id;
  if (G.recharges[cr] > G.t) return { ok: false, code: 'recharge', raison: `${s.nom} n'est pas prêt (${Math.ceil(G.recharges[cr] - G.t)} s).` };
  if (s.cond && !s.cond()) return { ok: false, code: 'condition', raison: s.condTxt || 'Pas possible maintenant.' };
  let c = null;
  if (s.cible === 'allie') {
    c = forcee || G.cible;
    if (!forcee && (s.b === 'proteger' || s.soiSiRien) && (!c || c.mort || !ami(c))) c = G.joueur; // Protéger sans allié ciblé : sur soi
    if (!c || c.mort || !ami(c)) return { ok: false, code: c && !ami(c) ? 'mauvaise_cible' : 'pas_cible', raison: 'Choisis d\'abord un allié : touche son nom en haut à gauche.' };
  } else if (s.cible === 'ennemi') {
    c = forcee || G.cible;
    if (s.ordre && !G.familier) return { ok: false, code: 'pas_familier', raison: G.at ? 'Tu n\'as pas de familier. Invoque-le d\'abord.' : 'Tu n\'as pas de loup. Invoque-le d\'abord.' };
    let auto = false;
    if (!forcee && (!c || c.mort || c.camp !== 'ennemi')) { // pas d'ennemi ciblé : le plus proche
      const en = G.unites.filter((u) => u.camp === 'ennemi' && !u.mort).sort((x, y) => G.dist(G.joueur, x) - G.dist(G.joueur, y))[0];
      if (en) { c = en; auto = true; }
    }
    if (!c || c.mort || c.camp !== 'ennemi') return { ok: false, code: c && ami(c) ? 'mauvaise_cible' : 'pas_cible', raison: 'Aucun ennemi en vue.' };
    if (auto) { const d = G.dist(G.joueur, c); if (s.portee && d > s.portee) return { ok: false, cible: c, code: 'trop_loin', raison: `Trop loin : ${Math.round(d)} m (portée ${s.portee} m). Approche-toi.` }; return { ok: true, cible: c, auto: true }; }
  } else if (s.cible === 'mort') {
    c = forcee || G.cible;
    if (!c || !c.mort || !ami(c)) c = G.unites.filter((u) => u.mort && u.camp === 'allie').sort((x, y) => G.dist(G.joueur, x) - G.dist(G.joueur, y))[0];
    if (!c) return { ok: false, code: 'pas_cible', raison: 'Personne à relever.' };
  } else if (s.cible === 'familier') {
    c = G.familier;
    if (!c) return { ok: false, code: 'pas_familier', raison: G.at ? 'Tu n\'as pas de familier. Invoque-le d\'abord.' : 'Tu n\'as pas de loup. Invoque-le d\'abord.' };
  }
  if (s.invoque && G.familier) return { ok: false, code: 'deja', raison: G.at ? 'Ton familier est déjà là.' : 'Ton loup est déjà là.' };
  if (c && s.portee && c !== G.joueur) {
    const d = G.dist(G.joueur, c);
    if (d > s.portee) return { ok: false, cible: c, code: 'trop_loin', raison: `Trop loin : ${Math.round(d)} m (portée ${s.portee} m).` };
  }
  return { ok: true, cible: c };
}

function erreur(s, via, v) {
  G.msg(v.raison, 'erreur');
  if (G.rec) G.rec.erreurs[v.code] = (G.rec.erreurs[v.code] || 0) + 1;
  G.emit('echec_sort', { id: s.id, b: s.b, via, code: v.code, cible: G.cible ? G.cible.nom : null });
}

function lancer(s, via, forcee) {
  if (G.pause || G.joueur.mort || !s) return;
  if (s.bloque) { G.msg(s.bloque, 'info'); return; }
  if (G.incant) return erreur(s, via, { code: 'deja', raison: 'Tu incantes déjà.' });
  const v = verifier(s, forcee);
  if (!v.ok) return erreur(s, via, v);
  const eclair = G.eclair && s.temps > 0 && !s.gr;
  if (s.temps > 0 && G.bouge && !eclair) return erreur(s, via, { code: 'bouge', raison: 'Arrête-toi pour incanter (lâche le joystick).' });
  if (!s.hors) G.dernier[s.b] = s.id;
  if (v.auto) G.cibler(v.cible, 'auto');
  if (v.cible && v.cible !== G.joueur) G.tourner(G.joueur, v.cible);
  if (eclair) { G.eclair = false; G.msg('Geste éclair : ' + s.nom + ' part tout de suite.', 'bien'); appliquer(s, v.cible, via); }
  else if (s.temps > 0) {
    G.incant = { s, cible: v.cible, debut: G.t, fin: G.t + s.temps, via };
    G.emit('incant_debut', { id: s.id, via, cible: v.cible ? v.cible.nom : null });
  } else appliquer(s, v.cible, via);
}

function appliquer(s, cible, via) {
  if (s.rech) G.recharges[s.gr || s.id] = G.t + s.rech;
  if (G.rec) G.rec.sorts++;
  const j = G.joueur;
  let cibles;
  if (s.qui === 'groupe') cibles = G.unites.filter((u) => ami(u) && !u.mort && (s.vitesse || G.dist(j, u) <= (s.rayonG || 20)));
  else if (s.qui === 'zone') { const c = s.cible === 'soi' ? j : cible; cibles = G.unites.filter((u) => u.camp === 'ennemi' && !u.mort && G.dist(c, u) <= s.rayon); flash(c.pos, BOUTONS.find((b) => b.id === s.b).coul, s.rayon); }
  else cibles = [cible || j];
  const nomCible = cible ? cible.nom : (s.qui === 'zone' ? 'autour de toi' : s.qui);
  G.emit('sort', { id: s.id, b: s.b, via, cible: nomCible, cibles: cibles.map((u) => u.nom), n: cibles.length });
  cibles.forEach((c) => {
    if (s.fx) s.fx(c, j, s);
    if (s.soin) G.soin(c, s.soin);
    if (s.enleve) {
      const avait = c.etats[s.enleve] || (s.enleve === 'hebete' && c.etats.etourdi);
      delete c.etats[s.enleve]; if (s.enleve === 'hebete') delete c.etats.etourdi;
      G.chiffre(c, avait ? (s.enleve === 'poison' ? 'Poison enlevé' : 'Réveillé') : 'Rien à enlever', 'info');
      if (!avait) G.emit('sort_inutile', { id: s.id, cible: c.nom });
      flash(c.pos, '#3fd46b', 1);
    }
    if (s.bulle) { c.etats.bulle = { pv: s.bulle, fin: G.t + 60 }; flash(c.pos, '#2f6fd1', 1.1); }
    if (s.vitesse) c.etats.vitesse = { fin: G.t + s.vitesse };
    if (s.degats) frapperPar(j, c, s);
    if (s.hebete) { if (c.invulnerable) G.chiffre(c, 'Immunisé', 'info'); else { G.etat(c, 'hebete', { duree: s.hebete }); G.emit('hebete', { nom: c.nom }); } }
    if (s.etourdi) { if (c.invulnerable) G.chiffre(c, 'Immunisé', 'info'); else { G.etat(c, 'etourdi', { duree: s.etourdi }); } }
    if (s.renforce) { c.etats.renforce = { fin: G.t + 20 }; G.chiffre(c, 'Renforcé', 'info'); }
    if (s.provoque) { c.provoque = { par: j, fin: G.t + s.provoque }; G.chiffre(c, 'Provoqué !', 'info'); }
    if (s.ordre) { G.familier.ordre = c; G.chiffre(G.familier, 'Attaque !', 'info'); }
  });
  if (s.invoque) G.invoquerLoup();
  if (s.apres) s.apres(cible, j);
  if (G.at) majFavoris();
}
G.invoquerLoup = () => {
  const j = G.joueur;
  G.familier = G.ajouter({ nom: G.at ? 'Familier' : 'Loup', camp: 'familier', forme: 'loup', coul: '#6b5b4b', x: j.pos.x + 1.5, z: j.pos.z + 1, vie: 80 });
  G.familier.humeur = 'defensif'; G.familier.mouvement = 'suivre'; majFenetreFamilier();
  flash(G.familier.pos, '#8a5a2b', 1.5);
};

function frapperPar(src, c, s) {
  if (c.bloqueFace && !c.etats.etourdi && !c.etats.hebete && devant(c, src)) { G.chiffre(c, 'Bloqué !', 'info'); G.emit('bloque', { id: s.id }); return; }
  let n = s.degats * (src.etats && src.etats.renforce && src !== G.familier ? 1.5 : 1);
  if (s.id === 'coup' && derriere(c, src)) { n *= 2; G.chiffre(c, 'DANS LE DOS !', 'info'); G.emit('coup_dos', { via: 'manuel' }); }
  G.animerCoup(src);
  G.degats(c, n, src);
  flash(c.pos, '#ff5a2a', 0.9);
}

// ====================================================================== intelligence des personnages
function majIA(u, dt) {
  if (u.mort || u.etats.hebete || u.etats.etourdi) { if (u.ligne) u.ligne.cacher(); return; }
  if (u.ia === 'garde') { if (G.dist(u, G.joueur) < 7) aggro(u); return; }
  if (u.ia === 'role') return majRole(u, dt);
  if (u.ia === 'melee') {
    let c = u.cibleIA && !u.cibleIA.mort ? u.cibleIA : null;
    if (!c) c = G.joueur.mort ? null : G.joueur;
    if (!c) return;
    const portee = u.portee || 1.9;
    const d = G.dist(u, c);
    if (d > portee) { if (!u.immobile) deplacerVers(u, c.pos, u.vitesse || 2.8, dt, portee * 0.9); else G.tourner(u, c); return; }
    G.tourner(u, c);
    if (G.t >= u.prochainCoup) { u.prochainCoup = G.t + (u.cadence || 1.5) * (u.etats.lent ? 1.5 : 1); G.animerCoup(u); G.degats(c, u.degats || 5, u); }
    return;
  }
  if (u.ia === 'mage') {
    if (!u.incant) {
      if (G.t >= u.prochain) {
        const c = u.choisir(G);
        if (c && !c.mort) { u.incant = { nom: 'Boule de feu', debut: G.t, fin: G.t + u.duree, cible: c }; G.emit('incant_ennemi', { nom: u.nom, cible: c.nom }); }
        else u.prochain = G.t + 1;
      }
    } else {
      const c = u.incant.cible;
      G.tourner(u, c);
      u.ligne.montrer(u.pos, c.pos, 0.25);
      if (G.t >= u.incant.fin) {
        u.incant = null; u.prochain = G.t + u.periode; u.ligne.cacher();
        G.degats(c, u.degats, u); flash(c.pos, '#ff5a1a', 1.6);
        G.emit('boule_de_feu', { cible: c.nom });
      }
    }
    return;
  }
  if (u.ia === 'allie') {
    let c = G.cible && G.cible.camp === 'ennemi' && !G.cible.mort && !G.cible.etats.hebete ? G.cible : null;
    if (!c) c = G.unites.filter((e) => e.camp === 'ennemi' && !e.mort && !e.etats.hebete).sort((a, b) => G.dist(u, a) - G.dist(u, b))[0];
    if (!c) return;
    if (G.dist(u, c) > u.portee) { deplacerVers(u, c.pos, u.vitesse || 3, dt, u.portee * 0.9); return; }
    G.tourner(u, c);
    if (G.t >= u.prochainCoup) { u.prochainCoup = G.t + 1; G.animerCoup(u); G.degats(c, u.dps, u); }
  }
}

// IA des rôles (8 contre 8) : tank, DPS mêlée, DPS distance, soutien, soigneur principal, soigneur-soutien.
// Même cerveau pour les deux camps. Réglages volontairement simples, à caler en jouant.
const ROLE_IA = {
  tank:    { portee: 2.2, degats: 4, cadence: 1.4 },
  dps_m:   { portee: 2.2, degats: 6, cadence: 1.2 },
  dps_d:   { portee: 20, degats: 13, incant: 2, pause: 0.8 },
  soutien: { portee: 18, degats: 4, cadence: 1.6 },
  soin:    { portee: 18, soin: 30, incant: 2.5, pause: 0.6, nettoie: 5 },
  soin2:   { portee: 18, soin: 16, incant: 2, pause: 1.2, nettoie: 8 },
};
const estSoin = (u) => u.role === 'soin' || u.role === 'soin2';
const campDe = (u) => (u.camp === 'ennemi' ? 'e' : 'a');
const adversaires = (u) => G.unites.filter((x) => !x.mort && x.camp !== 'familier' && (campDe(x) !== campDe(u)) && (x.camp === 'ennemi' || ami(x)));
const copains = (u) => G.unites.filter((x) => !x.mort && x.camp !== 'familier' && campDe(x) === campDe(u) && (x.camp === 'ennemi' || ami(x)));
const plusProche = (u, l) => l.sort((a, b) => G.dist(u, a) - G.dist(u, b))[0];

function choisirCible(u, foes) {
  if (u.provoque && u.provoque.fin > G.t && !u.provoque.par.mort) return u.provoque.par;
  const libres = foes.filter((f) => !f.etats.hebete);
  if (!libres.length) return null;
  if (u.camp !== 'ennemi' && u.role !== 'tank' && G.cible && G.cible.camp === 'ennemi' && !G.cible.mort && !G.cible.etats.hebete) return G.cible; // les alliés aident ta cible
  if (u.cibleR && !u.cibleR.mort && !u.cibleR.etats.hebete && G.t < u.revoir) return u.cibleR;
  let c;
  if (u.role === 'tank') { // va sur l'ennemi qui frappe nos soigneurs, sinon le plus proche
    const nosSoins = copains(u).filter(estSoin);
    c = plusProche(u, libres.filter((f) => f.cibleR && nosSoins.includes(f.cibleR))) || plusProche(u, libres);
  } else if (u.role === 'dps_m' || u.role === 'dps_d') { // vise les soigneurs d'abord
    const soins = libres.filter(estSoin);
    c = soins.length && Math.random() < 0.7 ? plusProche(u, soins) : plusProche(u, libres);
  } else c = plusProche(u, libres.filter((f) => f.role !== 'tank')) || plusProche(u, libres);
  u.cibleR = c; u.revoir = G.t + 4 + Math.random() * 3;
  return c;
}

function majRole(u, dt) {
  const P = ROLE_IA[u.role];
  const foes = adversaires(u), amis = copains(u);
  // incantation en cours
  if (u.incant) {
    const I = u.incant;
    if (I.cible.mort) { u.incant = null; if (u.ligne) u.ligne.cacher(); return; }
    G.tourner(u, I.cible);
    if (u.ligne) u.ligne.montrer(u.pos, I.cible.pos, 0.2);
    if (G.t >= I.fin) {
      u.incant = null; if (u.ligne) u.ligne.cacher(); u.prochain = G.t + (P.pause || 1);
      if (I.soin) G.soin(I.cible, I.soin); else { G.animerCoup(u); G.degats(I.cible, I.degats * (u.etats.renforce ? 1.5 : 1), u); flash(I.cible.pos, '#ff5a1a', 1); }
    }
    return;
  }
  if (G.t < u.prochain) return;
  // soigneurs : nettoyer, soigner, sinon rester derrière
  if (estSoin(u)) {
    const sale = amis.find((a) => (a.etats.poison && G.t - a.etats.poison.debut > P.nettoie) || (a.etats.hebete && G.t - a.etats.hebete.debut > P.nettoie));
    if (sale && G.t >= (u.nettoyage || 0) && G.dist(u, sale) <= P.portee) {
      delete sale.etats.poison; delete sale.etats.hebete; delete sale.etats.etourdi;
      G.chiffre(sale, 'Nettoyé', 'info'); flash(sale.pos, '#3fd46b', 1); u.nettoyage = G.t + 6; u.prochain = G.t + 1; return;
    }
    const blesse = amis.filter((a) => a.vie / a.vieMax < 0.75).sort((a, b) => a.vie / a.vieMax - b.vie / b.vieMax)[0];
    if (blesse) {
      if (G.dist(u, blesse) > P.portee) { deplacerVers(u, blesse.pos, 3, dt, P.portee * 0.8); return; }
      u.incant = { nom: 'Soin', debut: G.t, fin: G.t + P.incant, cible: blesse, soin: P.soin };
      return;
    }
    // soigneur-soutien : rempart de temps en temps
    if (u.role === 'soin2' && G.t >= (u.rempart || 12)) { u.rempart = G.t + 30; amis.forEach((a) => { if (G.dist(u, a) < 20) a.etats.bulle = { pv: 15, fin: G.t + 30 }; }); flash(u.pos, '#2f6fd1', 4); u.prochain = G.t + 1; return; }
    const tank = amis.find((a) => a.role === 'tank') || amis[0];
    if (tank && G.dist(u, tank) > 9) deplacerVers(u, tank.pos, 3, dt, 7);
    return;
  }
  // soutiens : sommeil, poison, chant
  if (u.role === 'soutien') {
    if (G.t >= (u.chant || 6)) { u.chant = G.t + 25; amis.forEach((a) => { if (G.dist(u, a) < 20) a.etats.renforce = { fin: G.t + 20 }; }); G.chiffre(u, 'Chant de force', 'info'); u.prochain = G.t + 1; return; }
    if (G.t >= (u.cc || 8 + Math.random() * 4)) {
      const proie = foes.filter((f) => f !== G.joueur && f.role !== 'tank' && !f.etats.hebete && G.dist(u, f) < 20);
      const v = proie[Math.floor(Math.random() * proie.length)];
      if (v) {
        u.cc = G.t + 11 + Math.random() * 4; G.animerCoup(u);
        if (u.poison) G.etat(v, 'poison', { dps: 2.5, duree: 999 }); else G.etat(v, 'hebete', { duree: 12 });
        flash(v.pos, u.poison ? '#7bdc3a' : '#9a7bff', 1.2); u.prochain = G.t + 1; return;
      }
    }
  }
  const c = choisirCible(u, foes);
  if (!c) return;
  const d = G.dist(u, c);
  if (d > P.portee) { deplacerVers(u, c.pos, u.role === 'dps_m' ? 3.4 : 3, dt, P.portee * 0.85); return; }
  G.tourner(u, c);
  if (P.incant) { u.incant = { nom: 'Tir', debut: G.t, fin: G.t + P.incant, cible: c, degats: P.degats }; return; }
  // tank : provoque ceux qui frappent ses soigneurs
  if (u.role === 'tank' && G.t >= (u.provoc || 0)) {
    u.provoc = G.t + 8;
    foes.filter((f) => G.dist(u, f) < 8).forEach((f) => { f.provoque = { par: u, fin: G.t + 5 }; });
  }
  u.prochain = G.t + P.cadence;
  G.animerCoup(u);
  G.degats(c, P.degats * (u.etats.renforce ? 1.5 : 1), u);
}

// Familier, comme DAoC (étude livrables/familiers) : humeur agressif / défensif / passif, déplacement suivre / rester.
// Défensif (défaut) : il se bat si on lui ordonne ou si on frappe son maître ou lui. Agressif : il attaque aussi
// tout ennemi proche. Passif : il ne se bat jamais.
const RAYON_AGRESSIF = 10; // [INFÉRENCE] 512 unités DAoC, à caler avec Aylic
function majFamilier(f, dt) {
  if (f.mort) return;
  if (f.humeur === 'passif') f.ordre = null;
  if (f.humeur === 'agressif' && !(f.ordre && !f.ordre.mort)) {
    const e = G.unites.filter((u) => u.camp === 'ennemi' && !u.mort && !u.invulnerable && G.dist(f, u) < RAYON_AGRESSIF).sort((a, b) => G.dist(f, a) - G.dist(f, b))[0];
    if (e) f.ordre = e;
  }
  const o = f.ordre && !f.ordre.mort ? f.ordre : null;
  if (!o) {
    if (f.aller) { if (deplacerVers(f, f.aller, 7, dt, 0.3)) { f.poste = { ...f.aller }; f.aller = null; f.mouvement = 'rester'; majFenetreFamilier(); } return; }
    if (f.mouvement === 'rester') { if (f.poste && G.dist(f, f.poste) > 0.3) deplacerVers(f, f.poste, 7, dt, 0.2); return; }
    const j = G.joueur, a = avant(j);
    const p = { x: j.pos.x - a.x * 1.6 + a.z * 1.2, z: j.pos.z - a.z * 1.6 - a.x * 1.2 };
    if (G.dist(f, p) > 0.4) deplacerVers(f, p, G.dist(f, p) > 4 ? 7 : 4.5, dt, 0.2);
    return;
  }
  if (!deplacerVers(f, o.pos, 7, dt, 1.4)) return;
  G.tourner(f, o);
  if (G.t >= f.prochainCoup) {
    f.prochainCoup = G.t + 1.2; G.animerCoup(f);
    G.degats(o, (f.etats.renforce ? 16 : 8) * (G.at ? 10 : 1), f);
    G.emit('morsure', { cible: o.nom, renforce: !!f.etats.renforce });
  }
}

// ---------------------------------------------------------------- fenêtre du familier (visible quand il est là)
const HUMEURS = { agressif: ['😠', 'Agressif'], defensif: ['🛡️', 'Défensif'], passif: ['🕊️', 'Passif'] };
function commandeFamilier(c) {
  const f = G.familier; if (!f || f.mort || G.pause) return;
  G.emit('fam_commande', { c });
  if (c === 'attaque') { lancer(SORT.attaque_fam, 'fenetre'); if (f.humeur === 'passif' && f.ordre) f.humeur = 'defensif'; }
  else if (c === 'mouv') { f.mouvement = f.mouvement === 'rester' ? 'suivre' : 'rester'; f.poste = { x: f.pos.x, z: f.pos.z }; f.aller = null; G.chiffre(f, f.mouvement === 'rester' ? 'Je reste' : 'Je te suis', 'info'); }
  else if (c === 'humeur') { f.humeur = { defensif: 'agressif', agressif: 'passif', passif: 'defensif' }[f.humeur]; if (f.humeur === 'passif') f.ordre = null; G.chiffre(f, HUMEURS[f.humeur][1], 'info'); }
  else if (c === 'plus') { $('#fam .fam-plus').classList.toggle('cache'); return; }
  else if (c === 'venir') { f.ordre = null; f.aller = null; f.mouvement = 'suivre'; G.chiffre(f, 'J\'arrive', 'info'); }
  else if (c === 'aller') { const t = G.cible && G.cible !== f ? G.cible : null; if (!t) { G.msg('Choisis d\'abord où l\'envoyer : touche quelqu\'un ou quelque chose.', 'erreur'); return; } f.ordre = null; f.aller = { x: t.pos.x, z: t.pos.z }; }
  else if (c === 'relacher') { if (!confirm('Relâcher ton familier ? Il disparaît.')) return; f.corps.visible = false; mourir(f); }
  $('#fam .fam-plus').classList.add('cache');
  majFenetreFamilier();
}
function majFenetreFamilier() {
  const el = $('#fam'), f = G.familier;
  if (!el) return;
  if (!f || f.mort) { el.classList.add('cache'); el.dataset.pour = ''; return; }
  f.humeur = f.humeur || 'defensif'; f.mouvement = f.mouvement || 'suivre';
  if (el.dataset.pour !== f.nom) {
    el.dataset.pour = f.nom;
    el.innerHTML = `<div class="fam-tete" data-zone="fam-portrait"><span class="ic">🐺</span><b>${f.nom}</b><span class="bons"></span><div class="barre"><i></i></div><span class="mauvais"></span></div>
      <div class="fam-btns"><button data-c="attaque" data-zone="fam-attaque">⚔️<small>Attaque</small></button><button data-c="mouv" data-zone="fam-mouv"></button><button data-c="humeur" data-zone="fam-humeur"></button><button data-c="plus" data-zone="fam-plus">⋯<small>Plus</small></button></div>
      <div class="fam-plus cache"><button data-c="venir" data-zone="fam-venir">↩️ Viens ici</button><button data-c="aller" data-zone="fam-aller">📍 Va là</button><button data-c="relacher" data-zone="fam-relacher" class="rouge">✖ Relâcher</button></div>`;
    el.querySelectorAll('[data-c]').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); commandeFamilier(b.dataset.c); }));
    el.querySelector('.fam-tete').addEventListener('pointerdown', (e) => { e.preventDefault(); if (!G.pause && G.familier) G.cibler(G.familier, 'portrait'); });
  }
  el.classList.remove('cache');
  el.querySelector('[data-c="mouv"]').innerHTML = f.mouvement === 'rester' ? '✋<small>Reste</small>' : '👣<small>Suis</small>';
  el.querySelector('[data-c="humeur"]').innerHTML = `${HUMEURS[f.humeur][0]}<small>${HUMEURS[f.humeur][1]}</small>`;
  el.classList.toggle('cible', G.cible === f);
  placerFenetreFamilier();
}
function placerFenetreFamilier() { // à droite de la liste du groupe, en haut
  const el = $('#fam'); if (!el || el.classList.contains('cache')) return;
  const g = $('#groupe'), r = g.getBoundingClientRect();
  el.style.left = (g.offsetLeft + g.offsetWidth + 6) + 'px'; el.style.top = g.offsetTop + 'px';
}
function majBarreFamilier() {
  const el = $('#fam'), f = G.familier; if (!el || !f || f.mort || el.classList.contains('cache')) return;
  placerFenetreFamilier();
  const pc = f.vie / f.vieMax * 100;
  const b = el.querySelector('.barre i'); b.style.width = pc + '%'; b.className = pc < 35 ? 'bas' : pc < 65 ? 'moyen' : '';
  const bons = (f.etats.renforce ? '🍖' : '') + (f.etats.bulle ? '🛡️' : '');
  const mauvais = (f.etats.poison ? '☠️' : '') + (f.etats.hebete ? '💤' : '') + (f.etats.etourdi ? '💫' : '');
  el.querySelector('.bons').textContent = bons; el.querySelector('.mauvais').textContent = mauvais;
  el.classList.toggle('cible', G.cible === f);
}

// ====================================================================== zones ennemies au sol
G.zoneEnnemie = (o) => {
  const j = G.joueur;
  const z = { ...o, debut: G.t, sortie: null };
  if (o.forme === 'ligne') {
    const dx = j.pos.x - o.source.pos.x, dz = j.pos.z - o.source.pos.z, d = Math.hypot(dx, dz);
    z.dir = { x: dx / d, z: dz / d };
    z.c = { x: o.source.pos.x + z.dir.x * o.longueur / 2, z: o.source.pos.z + z.dir.z * o.longueur / 2 };
    z.obj = new RectSol('#ff2a2a');
  } else {
    z.c = { x: j.pos.x, z: j.pos.z };
    z.obj = new ZoneSol('#ff2a2a', { remplir: true });
  }
  G.zones.push(z);
  G.emit('zone_apparait', { forme: z.forme });
  return z;
};
function dansZone(z, p) {
  if (z.forme === 'ligne') {
    const rx = p.x - z.c.x, rz = p.z - z.c.z;
    const le = rx * z.dir.x + rz * z.dir.z, la = -rx * z.dir.z + rz * z.dir.x;
    return Math.abs(le) < z.longueur / 2 && Math.abs(la) < z.largeur / 2 + 0.3;
  }
  return Math.hypot(p.x - z.c.x, p.z - z.c.z) < z.rayon + 0.3;
}
function majZones() {
  G.zones = G.zones.filter((z) => {
    const p = Math.min(1, (G.t - z.debut) / z.duree);
    if (z.forme === 'ligne') z.obj.montrer(z.c.x, z.c.z, Math.atan2(z.dir.x, z.dir.z), z.longueur, z.largeur, p);
    else z.obj.montrer(z.c.x, z.c.z, z.rayon, p);
    const dedans = dansZone(z, G.joueur.pos);
    if (!dedans && z.sortie === null) z.sortie = +(G.t - z.debut).toFixed(2);
    if (p < 1) return true;
    z.obj.retirer();
    if (dedans) { G.degats(G.joueur, 20, z.source); G.emit('zone_touche', { forme: z.forme }); G.msg('Touché par la zone !', 'erreur'); }
    else G.emit('zone_evitee', { forme: z.forme, sortie_s: z.sortie });
    flash(z.c, '#ff2a2a', z.forme === 'ligne' ? 2 : z.rayon);
    if (z.fin) z.fin(dedans);
    return false;
  });
}

// ====================================================================== opportunités (actions qui apparaissent au bon moment)
G.opportunite = (o) => {
  { const prec = G.oppo && G.oppo.fin; fermerOppo('remplacee'); if (prec) prec(); }
  const box = $('#opportunites');
  const n = o.choix.length;
  const els = o.choix.map((c, i) => {
    const el = document.createElement('div');
    el.className = 'oppo';
    el.dataset.zone = 'oppo:' + o.id + ':' + i;
    el.style.background = c.coul;
    el.style.left = (innerWidth * 0.64 + (i - (n - 1) / 2) * 96) + 'px';
    el.style.top = (innerHeight * 0.36) + 'px';
    el.innerHTML = `<div class="temps"></div><span><span class="ic">${c.ic}</span>${c.txt}</span>${c.timing ? '<div class="anneau"></div>' : ''}`;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); prendreOppo(i); });
    box.appendChild(el);
    return el;
  });
  const duree = o.duree || (o.choix[0].timing ? o.choix[0].timing.montee + o.choix[0].timing.fenetre : 1.5);
  G.oppo = { ...o, els, debut: G.t, duree };
  G.emit('oppo_vue', { id: o.id, choix: o.choix.map((c) => c.txt) });
};
function prendreOppo(i) {
  const o = G.oppo; if (!o || G.pause) return;
  const c = o.choix[i], r = G.t - o.debut;
  fermerOppo(null);
  if (c.timing && r < c.timing.montee) {
    G.msg('Trop tôt !', 'erreur'); G.emit('oppo_trop_tot', { id: o.id, ecart_ms: Math.round((c.timing.montee - r) * 1000) });
    if (o.fin) o.fin();
    return;
  }
  G.emit('oppo_prise', { id: o.id, choix: c.txt, reaction_ms: Math.round(r * 1000), timing_ms: c.timing ? Math.round((r - c.timing.montee) * 1000) : null });
  c.action();
}
function fermerOppo(raison) {
  const o = G.oppo; if (!o) return;
  o.els.forEach((e) => e.remove());
  G.oppo = null;
  if (raison) G.emit('oppo_' + raison, { id: o.id });
}
function majOppo() {
  const o = G.oppo; if (!o) return;
  const r = G.t - o.debut;
  o.els.forEach((el, i) => {
    const c = o.choix[i];
    if (c.timing) {
      const k = Math.min(1, r / c.timing.montee);
      el.querySelector('.anneau').style.transform = `scale(${2.3 - 1.3 * k})`;
      el.classList.toggle('pret', r >= c.timing.montee);
    } else el.querySelector('.temps').style.setProperty('--p', Math.min(100, r / o.duree * 100) + '%');
  });
  if (r >= o.duree) { const fin = o.fin; fermerOppo('ratee'); if (fin) fin(); }
}

// ====================================================================== interface : boutons de sorts et roues
const R0 = { roue: null };
function disposerBoutons() {
  // Arc autour du coin bas droit : 3 gros boutons près du pouce, les autres sur un 2e arc.
  const W = innerWidth, H = innerHeight;
  const k = Math.max(0.78, Math.min(1.15, H / 400));
  if (G.at && G.at.mode) return G.at.disposer(W, H, k); // habillage Far West : le bouton principal en gros dans le coin
  const piv = { x: W - 40, y: H - 50 };
  const pos = {};
  const place = (ids, r, a0, a1) => ids.forEach((id, i) => {
    const a = (a0 + (a1 - a0) * (ids.length > 1 ? i / (ids.length - 1) : 0)) * Math.PI / 180;
    pos[id] = { x: piv.x + Math.cos(a) * r * k, y: piv.y + Math.sin(a) * r * k };
  });
  place(['soigner', 'frapper', 'entraver'].filter((id) => !BOUTONS.find((b) => b.id === id).absent), 100, 180, 270);
  place(['proteger', 'renforcer', 'affaiblir', 'familier', 'tir', 'royaume'].filter((id) => !BOUTONS.find((b) => b.id === id).absent), 205, 190, 262);
  return pos;
}

function construireBoutons() {
  const box = $('#boutons'); box.innerHTML = '';
  const pos = disposerBoutons();
  BOUTONS.forEach((b) => {
    if (b.absent) { b.el = null; return; } // familles que la classe n'a pas : retirées (avis des testeurs)
    const el = document.createElement('div');
    el.className = 'bouton' + (b.absent ? ' absent' : '') + (pos[b.id].gros ? ' principal' : '');
    el.dataset.zone = 'btn:' + b.id;
    el.style.background = b.coul;
    el.style.left = pos[b.id].x + 'px'; el.style.top = pos[b.id].y + 'px';
    el.innerHTML = `<div class="rech"></div><span>${b.ic}</span><small>${b.nom}</small>${b.absent ? '' : '<div class="fav"></div>'}`;
    if (b.absent) el.addEventListener('pointerdown', (e) => { e.preventDefault(); G.emit('tap_gris', { b: b.id }); G.msg(`Ta classe n'a pas de sorts « ${b.nom} ».`, 'info'); });
    else el.addEventListener('pointerdown', (e) => ouvrirRoue(b, el, e));
    box.appendChild(el);
    b.el = el;
  });
  majFavoris();
}

const sortCourt = (b) => SORT[(G.at && G.at.court === 'dernier' && G.dernier[b]) || G.favoris[b]];
function majFavoris() {
  BOUTONS.forEach((b) => { const s = sortCourt(b.id); if (!b.absent && b.el && s) b.el.querySelector('.fav').textContent = s.ic; });
}

function ouvrirRoue(b, el, e) {
  e.preventDefault();
  if (G.pause) return;
  el.setPointerCapture(e.pointerId);
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  const sorts = b.sorts ? b.sorts() : sortsDe(b.id);
  const sorts2 = G.at && !b.sorts ? G.at.anneau(b.id, 2) : sorts.splice(5);
  if (!sorts.length && !sorts2.length) return;
  // éventail vers le centre de l'écran
  const vx = innerWidth * 0.5 - cx, vy = innerHeight * 0.45 - cy, a0 = Math.atan2(vy, vx);
  const ray = (sorts.length > 3 ? 140 : 118) * Math.max(0.85, Math.min(1.1, innerHeight / 400));
  const ecart = sorts.length > 3 ? 0.47 : 0.6;
  // on tourne l'éventail jusqu'à ce que tous les sorts tiennent dans l'écran
  const m = 46;
  const anneaux = [sorts]; for (let i = 0; i < sorts2.length; i += 7) anneaux.push(sorts2.slice(i, i + 7));
  const calc = (dec) => anneaux.flatMap((l, k) => l.map((s, i) => {
    const r2 = ray + k * 68, ec = k ? 64 / r2 : ecart;
    const a = a0 + dec + (i - (l.length - 1) / 2) * ec;
    return { s, x: cx + Math.cos(a) * r2, y: cy + Math.sin(a) * r2, reserve: k > 0 };
  }));
  const dehors = (its) => its.reduce((t, it) => t + Math.max(0, m - it.x) + Math.max(0, it.x - innerWidth + m) + Math.max(0, m - it.y) + Math.max(0, it.y - innerHeight + m), 0);
  let items = calc(0), best = dehors(items);
  for (let k = 1; k <= 14 && best > 0; k++) for (const sg of [1, -1]) { const t = calc(sg * k * 0.08), d = dehors(t); if (d < best) { best = d; items = t; } }
  items.forEach((it) => { it.x = Math.max(m, Math.min(innerWidth - m, it.x)); it.y = Math.max(m, Math.min(innerHeight - m, it.y)); });
  R0.roue = { b, el, cx, cy, items, survol: null, debutSurvol: 0, debut: performance.now(), bouge: 0, favFait: false, x0: e.clientX, y0: e.clientY, visible: false, pid: e.pointerId };
  el.classList.add('appuye');
  $('#boutons').classList.add('roue-ouverte'); el.classList.add('ouvert');
  G.emit('roue_ouverte', { b: b.id });
  const mv = (ev) => { if (ev.pointerId === R0.roue?.pid) bougerRoue(ev); };
  const up = (ev) => { if (ev.pointerId !== R0.roue?.pid) return; el.removeEventListener('pointermove', mv); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up); lacherRoue(ev); };
  el.addEventListener('pointermove', mv); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
  setTimeout(() => { if (R0.roue && R0.roue.el === el) dessinerRoue(); }, 130);
}

function dessinerRoue() {
  const R = R0.roue; if (!R || R.visible) return;
  R.visible = true;
  const box = $('#roue'); box.innerHTML = ''; box.classList.remove('cache');
  const c = document.createElement('div'); c.className = 'centre-roue'; c.style.left = R.cx + 'px'; c.style.top = R.cy + 'px'; c.textContent = '✕';
  box.appendChild(c); R.centreEl = c;
  R.items.forEach((it) => {
    const d = document.createElement('div');
    d.className = 'item' + (it.reserve ? ' reserve' : ''); d.style.left = it.x + 'px'; d.style.top = it.y + 'px';
    d.style.borderColor = R.b.coul;
    const qui = { un: '👤', groupe: '👥', zone: '◎', soi: '•' }[it.s.qui];
    d.innerHTML = `<div class="rech"></div><span>${it.s.ic}</span><div class="temps ${it.s.temps ? '' : 'zero'}">${it.s.temps ? it.s.temps : 0}</div><div class="qui">${qui}</div><small class="nom-sort">${it.s.nom}</small>${G.favoris[R.b.id] === it.s.id ? '<div class="etoile">★</div>' : ''}<div class="charge" style="--p:0%"></div>`;
    box.appendChild(d); it.el = d;
  });
}

function bougerRoue(e) {
  const R = R0.roue; if (!R) return;
  R.bouge = Math.max(R.bouge, Math.hypot(e.clientX - R.x0, e.clientY - R.y0));
  if (R.bouge > 10) dessinerRoue();
  if (!R.visible) return;
  let best = null, bd = R.items.length > 5 ? 36 : 48;
  R.items.forEach((it) => { const d = Math.hypot(e.clientX - it.x, e.clientY - it.y); if (d < bd) { bd = d; best = it; } });
  if (best !== R.survol) {
    if (R.survol) { R.survol.el.classList.remove('survol'); R.survol.el.querySelector('.charge').style.setProperty('--p', '0%'); }
    R.survol = best; R.debutSurvol = performance.now(); R.favFait = false;
    if (best) { best.el.classList.add('survol'); G.emit('roue_survol', { id: best.s.id }); }
    R.centreEl.classList.toggle('survol', !best && Math.hypot(e.clientX - R.cx, e.clientY - R.cy) < 40);
    majCarte(true);
  }
}

function lacherRoue() {
  const R = R0.roue; if (!R) return;
  const duree = performance.now() - R.debut;
  R.el.classList.remove('appuye', 'ouvert'); $('#boutons').classList.remove('roue-ouverte');
  if (R.survol) { if (!R.favFait) lancer(R.survol.s, 'roue'); else G.emit('roue_fermee_apres_favori', { id: R.survol.s.id }); }
  else if (duree < 320 && R.bouge < 14) lancer(R.b.court ? R.b.court() : sortCourt(R.b.id), 'favori');
  else G.emit('roue_annulee', { b: R.b.id, duree_ms: Math.round(duree) });
  R0.roue = null;
  $('#roue').classList.add('cache'); $('#roue').innerHTML = '';
  majCarte(true);
}

function majRoue() {
  const R = R0.roue; if (!R || !R.survol || R.favFait || R.b.sorts || (G.at && G.at.court === 'dernier')) return;
  const t = performance.now() - R.debutSurvol;
  const p = Math.max(0, Math.min(1, (t - 600) / 900));
  R.survol.el.querySelector('.charge').style.setProperty('--p', p * 100 + '%');
  if (p >= 1) {
    R.favFait = true;
    G.favoris[R.b.id] = R.survol.s.id;
    R.items.forEach((it) => { const et = it.el.querySelector('.etoile'); if (et) et.remove(); });
    R.survol.el.insertAdjacentHTML('beforeend', '<div class="etoile">★</div>');
    R.survol.el.querySelector('.charge').style.setProperty('--p', '0%');
    majFavoris();
    G.msg(`★ Favori de ${R.b.nom} : ${R.survol.s.nom}`, 'bien');
    G.emit('favori_regle', { b: R.b.id, id: R.survol.s.id });
    if (navigator.vibrate) navigator.vibrate(30);
  }
}

let carteCle = '', carteT = 0;
function majCarte(force) {
  const R = R0.roue;
  const s = R && R.survol ? R.survol.s : null;
  const carte = $('#carte-sort');
  if (!s) { carte.classList.add('cache'); carteCle = ''; return; }
  if (!force && performance.now() - carteT < 250 && carteCle === s.id) return;
  carteT = performance.now(); carteCle = s.id;
  const v = verifier(s);
  carte.innerHTML = `<b>${s.ic} ${s.nom}</b>${s.desc}
    <div class="ligne">${s.temps ? `Incantation ${s.temps} s` : 'Instantané'}${s.rech ? ` · recharge ${s.rech} s` : ''}${s.portee ? ` · portée ${s.portee} m` : ''}</div>
    ${v.ok ? '' : `<div class="alerte">${v.raison}</div>`}
    ${s.note ? `<div class="ligne note">${s.note}</div>` : ''}
    ${R.b.sorts || (G.at && G.at.court === 'dernier') ? '' : '<div class="ligne">Garde le doigt 1 s pour en faire ton favori ★</div>'}`;
  carte.style.borderColor = R.b.coul;
  carte.style.left = Math.max(8, Math.min(innerWidth - 240, innerWidth * 0.5 - 115)) + 'px';
  carte.style.top = '64px';
  carte.classList.remove('cache');
}

function majApercu() {
  const R = R0.roue;
  let s = null, v = null;
  if (R && R.survol) { s = R.survol.s; v = verifier(s); }
  else if (G.incant) { s = G.incant.s; v = { ok: true, cible: G.incant.cible }; }
  if (!s) { apercu.portee.cacher(); apercu.effet.cacher(); apercu.ligne.cacher(); return; }
  const coul = BOUTONS.find((b) => b.id === s.b).coul;
  const j = G.joueur;
  if (s.portee && s.portee < 40 && s.cible !== 'familier') apercu.portee.couleur('#ffffff').montrer(j.pos.x, j.pos.z, s.portee); else apercu.portee.cacher();
  if (v.cible && v.cible !== j) apercu.ligne.couleur(v.ok || v.code === 'recharge' ? '#ffffff' : '#ff3030').montrer(j.pos, v.cible.pos, 0.3); else apercu.ligne.cacher();
  if (s.qui === 'zone') {
    const c = s.cible === 'soi' ? j : v.cible;
    if (c) apercu.effet.couleur(coul).montrer(c.pos.x, c.pos.z, s.rayon); else apercu.effet.cacher();
  } else if (s.qui === 'groupe' && !s.vitesse) apercu.effet.couleur(coul).montrer(j.pos.x, j.pos.z, 20);
  else apercu.effet.cacher();
}

function majRecharges() {
  BOUTONS.forEach((b) => {
    if (b.absent || !b.el) return;
    const s = sortCourt(b.id); if (!s) return;
    const reste = (G.recharges[s.gr || s.id] || 0) - G.t;
    b.el.querySelector('.rech').style.setProperty('--p', reste > 0 ? (reste / s.rech * 100) + '%' : '0%');
  });
  const R = R0.roue;
  if (R && R.visible) R.items.forEach((it) => {
    const reste = (G.recharges[it.s.gr || it.s.id] || 0) - G.t;
    it.el.querySelector('.rech').style.setProperty('--p', reste > 0 ? (reste / it.s.rech * 100) + '%' : '0%');
    it.el.classList.toggle('indispo', reste > 0);
  });
}

// ====================================================================== joystick et boutons autour
const joy = { pid: null, x: 0, y: 0, cx: 0, cy: 0 };
const clavier = new Set();
function initJoystick() {
  const el = $('#joystick'), pouce = el.querySelector('.pouce');
  const maj = (e) => {
    let dx = e.clientX - joy.cx, dy = e.clientY - joy.cy;
    const d = Math.hypot(dx, dy), m = 52;
    if (d > m) { dx *= m / d; dy *= m / d; }
    joy.x = dx / m; joy.y = -dy / m;
    pouce.style.transform = `translate(${dx}px, ${dy}px)`;
  };
  el.addEventListener('pointerdown', (e) => {
    e.preventDefault(); if (joy.pid !== null) return;
    el.setPointerCapture(e.pointerId); joy.pid = e.pointerId;
    const r = el.getBoundingClientRect(); joy.cx = r.left + r.width / 2; joy.cy = r.top + r.height / 2;
    maj(e);
  });
  el.addEventListener('pointermove', (e) => { if (e.pointerId === joy.pid) maj(e); });
  const fin = (e) => { if (e.pointerId !== joy.pid) return; joy.pid = null; joy.x = joy.y = 0; pouce.style.transform = ''; };
  el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin);
  addEventListener('keydown', (e) => clavier.add(e.key.toLowerCase()));
  addEventListener('keyup', (e) => clavier.delete(e.key.toLowerCase()));
}

function construireAnneauJoystick() {
  const box = $('#anneau-joystick'); box.innerHTML = '';
  const r = $('#joystick').getBoundingClientRect();
  const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
  if (G.at) return G.at.anneauJoystick(box, cx, cy);
  const bs = [
    { id: 'sprint', ic: '🏃', nom: 'Sprint' }, { id: 'cibler', ic: '🎯', nom: 'Cibler' }, { id: 'furtivite', ic: '🥷', nom: 'Furtivité', absent: true },
    { id: 'escorte', ic: '🤝', nom: 'Escorte', absent: true }, { id: 'technique', ic: '🤺', nom: 'Technique', absent: true },
  ];
  bs.filter((b) => !b.absent).forEach((b, i) => {
    const a = (-26 + i * 40) * Math.PI / 180;
    const el = document.createElement('div');
    el.className = 'bouton-joy' + (b.absent ? ' absent' : '') + (b.id === 'sprint' && G.sprint ? ' actif' : '');
    el.dataset.zone = 'joy:' + b.id;
    el.style.left = cx + Math.cos(a) * 92 + 'px'; el.style.top = cy + Math.sin(a) * 92 + 'px';
    el.innerHTML = `${b.ic}${b.absent ? '' : `<small>${b.nom}</small>`}`;
    el.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (b.absent) { G.emit('tap_gris', { b: b.id }); G.msg(`Ta classe n'a pas « ${b.nom} ».`, 'info'); return; }
      if (b.id === 'cibler') return ciblerSuivant();
      G.sprint = !G.sprint; el.classList.toggle('actif', G.sprint); G.emit('sprint', { actif: G.sprint });
    });
    box.appendChild(el);
  });
}

// Bouton Cibler : l'ennemi le plus proche, puis le suivant à chaque appui (seulement à moins de PORTEE_CIBLER).
const PORTEE_CIBLER = 30;
function ciblerSuivant() {
  if (G.pause || !G.joueur) return;
  const l = G.unites.filter((u) => u.camp === 'ennemi' && !u.mort && G.dist(G.joueur, u) <= PORTEE_CIBLER).sort((a, b) => G.dist(G.joueur, a) - G.dist(G.joueur, b));
  if (!l.length) { G.msg(`Aucun ennemi à moins de ${PORTEE_CIBLER} m.`, 'info'); return; }
  const i = l.indexOf(G.cible);
  G.cibler(l[(i + 1) % l.length], 'bouton_cibler');
}

// ====================================================================== caméra et toucher du monde
const doigts = new Map();
let pince = null;
function initCamera() {
  const c = $('#scene');
  c.addEventListener('pointerdown', (e) => {
    c.setPointerCapture(e.pointerId);
    doigts.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t0: performance.now(), loin: 0 });
    if (doigts.size === 2) { const [a, b] = [...doigts.values()]; pince = { d: Math.hypot(a.x - b.x, a.y - b.y), dist: M.cam.dist }; }
  });
  c.addEventListener('pointermove', (e) => {
    const d = doigts.get(e.pointerId); if (!d) return;
    const dx = e.clientX - d.x, dy = e.clientY - d.y;
    d.x = e.clientX; d.y = e.clientY; d.loin = Math.max(d.loin, Math.hypot(e.clientX - d.x0, e.clientY - d.y0));
    if (doigts.size === 1 && d.loin > 6) {
      M.cam.yaw -= dx * 0.0085;
      M.cam.pitch = Math.max(0.12, Math.min(1.45, M.cam.pitch + dy * 0.006));
      G.stats.rotation += Math.abs(dx * 0.0085);
    } else if (doigts.size === 2 && pince) {
      const [a, b] = [...doigts.values()];
      const nd = Math.hypot(a.x - b.x, a.y - b.y);
      zoomer(pince.dist * pince.d / Math.max(20, nd), 'pince');
    }
  });
  const fin = (e) => {
    const d = doigts.get(e.pointerId); if (!d) return;
    doigts.delete(e.pointerId);
    if (doigts.size < 2) pince = null;
    if (d.loin < 12 && performance.now() - d.t0 < 400 && doigts.size === 0) toucherMonde(e.clientX, e.clientY);
    else if (d.loin >= 12) G.emit('camera', { rotation_totale: +G.stats.rotation.toFixed(2) });
  };
  c.addEventListener('pointerup', fin); c.addEventListener('pointercancel', fin);
  c.addEventListener('wheel', (e) => { e.preventDefault(); zoomer(M.cam.dist * (1 + Math.sign(e.deltaY) * 0.12), 'molette'); }, { passive: false });
  $('#b-zoom-plus').addEventListener('pointerdown', (e) => { e.preventDefault(); zoomer(M.cam.dist * 0.8, 'bouton'); });
  $('#b-zoom-moins').addEventListener('pointerdown', (e) => { e.preventDefault(); zoomer(M.cam.dist * 1.25, 'bouton'); });
}
let dernierZoom = 0;
function zoomer(nouv, par) {
  const avantD = M.cam.dist;
  M.cam.dist = Math.max(M.cam.min, Math.min(M.cam.max, nouv));
  if (Math.abs(M.cam.dist - avantD) < 0.01) return;
  const sens = M.cam.dist < avantD ? 1 : -1;
  if (performance.now() - dernierZoom > 250 || par !== 'pince') G.emit('zoom', { sens, par, dist: +M.cam.dist.toFixed(1) });
  dernierZoom = performance.now();
}

function toucherMonde(x, y) {
  if (G.pause) return;
  const vivants = G.unites.filter((u) => !u.mort && u !== G.joueur).map((u) => u.corps);
  const h = viser(x, y, vivants);
  if (h && h.object.userData.u) return G.cibler(h.object.userData.u, 'monde');
  // doigt un peu à côté du corps : on prend l'unité la plus proche à l'écran (corps ou nom), jusqu'à 45 px
  let best = null, bd = 45;
  G.unites.forEach((u) => {
    if (u.mort || u === G.joueur) return;
    for (const hh of [1.1 * u.taille, 2.35 * u.taille]) { const p = projeter(u.pos, hh); if (!p.devant) continue; const d = Math.hypot(p.x - x, p.y - y); if (d < bd) { bd = d; best = u; } }
  });
  if (!best && G.at) { // un corps au sol : on peut le toucher pour le relever
    G.unites.forEach((u) => { if (!u.mort || !ami(u)) return; const p = projeter(u.pos, 0.4); if (!p.devant) return; const d = Math.hypot(p.x - x, p.y - y); if (d < 55 && d < bd + 10) { bd = d; best = u; } });
  }
  if (best) G.cibler(best, 'monde_proche');
  else G.emit('tap_vide', {});
}

G.cibler = (u, par = 'jeu') => {
  G.cible = u;
  if (u && par !== 'jeu') G.emit('cible', { nom: u.nom, camp: u.camp, par });
};

// ====================================================================== liste du groupe et cadre de cible
let groupeCle = '';
function construireGroupe() {
  const membres = G.unites.filter((u) => ami(u) && u.camp !== 'familier' && !u.horsGroupe);
  const cle = membres.map((u) => u.nom).join(',');
  if (cle === groupeCle) return;
  groupeCle = cle;
  const box = $('#groupe'); box.innerHTML = '';
  box.classList.toggle('grand', membres.length > 4);
  membres.forEach((u) => {
    const el = document.createElement('div');
    el.className = 'portrait'; el.dataset.zone = 'portrait:' + u.nom; el.dataset.role = u.role || '';
    el.innerHTML = `<div class="pastille" style="background:${u.coul}"></div><div class="infos"><div class="nom"><span>${u.nom}</span><span class="pc"></span></div><div class="ligne-barre"><span class="bons"></span><div class="barre"><i></i></div><span class="mauvais"></span></div></div>`;
    el.addEventListener('pointerdown', (e) => { e.preventDefault(); if (!G.pause) G.cibler(u, 'portrait'); });
    box.appendChild(el);
    u.portrait = { el, barre: el.querySelector('.barre i'), pc: el.querySelector('.pc'), bons: el.querySelector('.bons'), mauvais: el.querySelector('.mauvais'), cle: '' };
  });
  majFenetreFamilier();
}

function majGroupe() {
  G.unites.forEach((u) => {
    const p = u.portrait; if (!p || !ami(u)) return;
    const pc = u.vie / u.vieMax * 100;
    p.barre.style.width = pc + '%';
    p.barre.className = pc < 35 ? 'bas' : pc < 65 ? 'moyen' : '';
    p.pc.textContent = Math.round(pc) + ' %';
    p.el.classList.toggle('cible', G.cible === u);
    p.el.classList.toggle('mort', u.mort);
    if (u.role && p.el.dataset.role !== u.role) p.el.dataset.role = u.role;
    if (G.at) G.at.rezPortrait(u, p);
    // effets : positifs à gauche de la barre, négatifs à droite. Juste des icônes, rien à toucher.
    const bons = (u.etats.bulle ? '🛡️' : '') + (u.etats.vitesse ? '👟' : '') + (u.etats.renforce ? '💪' : '') + icBons(u);
    const mauvais = (u.etats.poison ? '☠️' : '') + (u.etats.hebete ? '💤' : '') + (u.etats.etourdi ? '💫' : '') + icPlus(u);
    if (bons + '|' + mauvais !== p.cle) { p.cle = bons + '|' + mauvais; p.bons.textContent = bons; p.mauvais.textContent = mauvais; }
  });
}

const icPlus = (u) => !G.at ? '' : (u.etats.ralenti ? '🐌' : '') + (u.etats.cloue ? '⛓️' : '') + (u.etats.affaibli ? '⬇️' : '') + (u.etats.lent ? '🐢' : '') + (u.etats.saigne ? '🩸' : '');
const icBons = (u) => !G.at ? '' : (u.etats.lame ? '🔰' : '') + (u.etats.armure ? '🧱' : '') + (u.etats.fort ? '⚔️' : '') + (u.etats.regen ? '💗' : '') + (u.etats.piquant ? '🌵' : '') + (u.etats.divers ? '✨' : '');
const icEtats = (u) => icPlus(u) + icBons(u) + (u.etats.poison ? '☠️' : '') + (u.etats.hebete ? '💤' : '') + (u.etats.etourdi ? '💫' : '') + (u.etats.bulle ? '🛡️' : '') + (u.etats.vitesse ? '👟' : '') + (u.etats.renforce ? '💪' : '');

function majCadreCible() {
  const el = $('#cible'), c = G.cible;
  if (!c) { el.classList.add('cache'); anneauCible.cacher(); return; }
  el.classList.remove('cache');
  el.classList.toggle('ami', ami(c));
  el.classList.toggle('ennemi', c.camp === 'ennemi');
  el.querySelector('.nom').textContent = c.nom + (c.mort ? ' (mort)' : '') + (c !== G.joueur ? ` · ${Math.round(G.dist(G.joueur, c))} m` : '');
  const pc = c.vie / c.vieMax * 100;
  el.querySelector('.barre i').style.width = pc + '%';
  el.querySelector('.barre span').textContent = Math.round(c.vie) + ' / ' + c.vieMax;
  el.querySelector('.etats').textContent = icEtats(c);
  const inc = el.querySelector('.incant');
  if (c.incant) { inc.classList.remove('cache'); inc.querySelector('i').style.width = ((G.t - c.incant.debut) / (c.incant.fin - c.incant.debut) * 100) + '%'; inc.querySelector('span').textContent = c.incant.nom + ' → ' + c.incant.cible.nom; }
  else inc.classList.add('cache');
  anneauCible.couleur(ami(c) ? '#7dff9b' : '#ffcc33').montrer(c.pos.x, c.pos.z, 1.1 * c.taille);
}

function majEtiquettes() {
  G.unites.forEach((u) => {
    const p = projeter(u.pos, (u.forme === 'loup' ? 1.5 : u.forme === 'mannequin' ? 2.5 : 2.35) * u.taille);
    const e = u.etiq;
    if (!p.devant || p.x < -50 || p.x > innerWidth + 50) { e.el.style.display = 'none'; return; }
    e.el.style.display = '';
    e.el.style.left = p.x + 'px'; e.el.style.top = p.y + 'px';
    const pc = u.vie / u.vieMax * 100;
    e.barre.style.width = pc + '%';
    e.barre.className = pc < 35 ? 'bas' : pc < 65 ? 'moyen' : '';
    const et = icEtats(u);
    if (et !== e.cle) { e.cle = et; e.etats.textContent = et; }
    if (u.incant) { e.incant.classList.remove('cache'); e.incantI.style.width = ((G.t - u.incant.debut) / (u.incant.fin - u.incant.debut) * 100) + '%'; }
    else e.incant.classList.add('cache');
  });
}

// ====================================================================== boucle
function maj(dt) {
  G.t += dt;
  const j = G.joueur;
  // déplacement
  let jx = joy.x, jy = joy.y;
  if (clavier.has('z') || clavier.has('w') || clavier.has('arrowup')) jy = 1;
  if (clavier.has('s') || clavier.has('arrowdown')) jy = -1;
  if (clavier.has('q') || clavier.has('a') || clavier.has('arrowleft')) jx = -1;
  if (clavier.has('d') || clavier.has('arrowright')) jx = 1;
  const m = Math.hypot(jx, jy);
  const bougeait = G.bouge;
  G.bouge = m > 0.18 && !j.mort;
  if (G.bouge !== bougeait) G.emit(G.bouge ? 'marche_debut' : 'marche_fin', {});
  if (G.dash) {
    const k = Math.min(1, (G.t - G.dash.t0) / 0.25);
    j.pos.x = G.dash.de.x + (G.dash.a.x - G.dash.de.x) * k; j.pos.z = G.dash.de.z + (G.dash.a.z - G.dash.de.z) * k;
    G.tourner(j, G.dash.cible);
    if (k >= 1) G.dash = null;
  } else if (G.bouge) {
    const y = M.cam.yaw, f = { x: -Math.sin(y), z: -Math.cos(y) }, r = { x: Math.cos(y), z: -Math.sin(y) };
    const v = 5.2 * (G.sprint ? 1.6 : 1) * (j.etats.vitesse ? 1.35 : 1) * Math.min(1, m);
    const dx = (f.x * jy + r.x * jx) / Math.max(1, m), dz = (f.z * jy + r.z * jx) / Math.max(1, m);
    j.pos.x = Math.max(-39, Math.min(39, j.pos.x + dx * v * dt)); j.pos.z = Math.max(-39, Math.min(39, j.pos.z + dz * v * dt));
    j.face = Math.atan2(dx, dz);
    if (G.rec) G.rec.marche += dt;
  }
  // incantation du joueur
  if (G.incant) {
    const I = G.incant;
    if (G.bouge) { G.incant = null; G.msg('Incantation coupée : tu as bougé.', 'erreur'); if (G.rec) G.rec.erreurs.coupe = (G.rec.erreurs.coupe || 0) + 1; G.emit('incant_coupee', { id: I.s.id, raison: 'bouge' }); }
    else if (I.cible && I.cible.mort && I.s.cible !== 'mort') { G.incant = null; G.emit('incant_coupee', { id: I.s.id, raison: 'cible_morte' }); }
    else if (G.t >= I.fin) {
      G.incant = null;
      if (I.cible && I.s.portee && G.dist(j, I.cible) > I.s.portee + 1) { G.msg('Cible trop loin.', 'erreur'); G.emit('incant_coupee', { id: I.s.id, raison: 'trop_loin' }); }
      else appliquer(I.s, I.cible, I.via);
    }
  }
  const bi = $('#incant-joueur');
  if (G.incant) { bi.classList.remove('cache'); bi.querySelector('i').style.width = ((G.t - G.incant.debut) / G.incant.s.temps * 100) + '%'; bi.querySelector('span').textContent = G.incant.s.nom; }
  else bi.classList.add('cache');
  // états et IA
  G.unites.forEach((u) => {
    if (u.mort) return;
    for (const [k, e] of Object.entries(u.etats)) {
      if (e.dps) G.degats(u, e.dps * dt, null);
      if (e.fin && G.t >= e.fin) delete u.etats[k];
    }
    if (u.regen && u.vie < u.vieMax) u.vie = Math.min(u.vieMax, u.vie + (u.regenV || 40) * dt);
    if (u.etats.regen && u.vie < u.vieMax) u.vie = Math.min(u.vieMax, u.vie + u.etats.regen.hps * dt);
    if (u.camp === 'familier') majFamilier(u, dt);
    else if (u.ia) majIA(u, dt);
  });
  if (G.at) G.at.maj(dt);
  majZones();
  majOppo();
  if (G.mission && G.mission.maj && G.actif) G.mission.maj(G, dt);
  if (G.actif && G.t - G.debutEssai > 75) $('#b-passer').classList.remove('cache');
}

let dernier = performance.now();
function boucle(now) {
  requestAnimationFrame(boucle);
  const dt = Math.min(0.05, (now - dernier) / 1000); dernier = now;
  if (!G.pause) maj(dt);
  if (!G.joueur) return;
  // rendu des corps
  G.unites.forEach((u) => {
    if (u.mort) return;
    u.corps.rotation.y = u.face;
    const k = G.t - u.coup;
    const l = k >= 0 && k < 0.18 ? Math.sin(k / 0.18 * Math.PI) * 0.45 : 0;
    u.corps.children.forEach((ch) => { if (ch.name !== 'touche') ch.position.z = ch.userData.z0 ?? (ch.userData.z0 = ch.position.z); });
    u.corps.children.forEach((ch) => { if (ch.name !== 'touche') ch.position.z = ch.userData.z0 + l; });
    if (!(u === G.joueur && G.saut)) u.corps.position.y = u.etats.hebete ? 0 : 0;
    u.corps.rotation.z = u.etats.etourdi ? Math.sin(G.t * 8) * 0.12 : 0;
  });
  if (drapeau) drapeau.z.montrer(drapeau.x, drapeau.zz, 1.3);
  for (let i = flashs.length - 1; i >= 0; i--) {
    const f = flashs[i], k = (G.t - f.debut) / 0.45;
    if (k >= 1 || G.t < f.debut) { f.retirer(); flashs.splice(i, 1); continue; }
    f.montrer(f.x, f.zz, f.r * (0.6 + k * 0.5));
    f.fond.material.opacity = 0.35 * (1 - k); f.bord.material.opacity = 1 - k;
  }
  majCamera(G.joueur.pos);
  majApercu(); majRoue(); majCarte(false); majRecharges();
  majGroupe(); majBarreFamilier(); majCadreCible(); majEtiquettes();
  rendre();
}

// ====================================================================== déroulé des missions
G.objectif = (txt, montre) => {
  const el = $('#mission');
  el.querySelector('.texte').innerHTML = txt;
  el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash');
  document.querySelectorAll('.montre').forEach((e) => e.classList.remove('montre'));
  if (montre) document.querySelectorAll(montre).forEach((e) => e.classList.add('montre'));
  G.emit('objectif', { txt: txt.replace(/<[^>]+>/g, '') });
};

function installerMission(i) {
  G.iMission = i;
  const m = MISSIONS[i];
  G.mission = m;
  T.mission = m.cle;
  viderMonde();
  G.t = 0;
  m.installer(G);
  $('#mission .titre').textContent = G.at ? m.titre : i === 0 ? 'Tutoriel' : `Mission ${i} / ${MISSIONS.length - 1} · ${m.titre}`;
  $('#b-passer').classList.add('cache');
}

function lancerMission(i, nouvelEssai = false) {
  if (!nouvelEssai) G.rec = { cle: MISSIONS[i].cle, essais: 0, debut_ms: T.maintenant(), duree_totale_s: 0, erreurs: {}, sorts: 0, marche: 0, details: {}, echecs: [] };
  G.rec.essais++;
  installerMission(i);
  const go = () => {
    E.cacherEcran();
    $('#hud').classList.remove('cache');
    construireBoutons(); construireAnneauJoystick();
    T.photographierDisposition(MISSIONS[i].cle);
    G.debutEssai = G.t; G.actif = true; G.pause = false;
    G.emit('mission_debut', { essai: G.rec.essais });
  };
  if (G.essai) {
    if (nouvelEssai) go();
    else if (MISSIONS[i].choixRole) E.ecranChoixRole(MISSIONS[i], CHANGEMENTS[MISSIONS[i].cle], ROLES, (r) => { G.roleChoisi = r; installerMission(i); go(); }, menuEssai);
    else E.ecranEssaiBriefing(MISSIONS[i], CHANGEMENTS[MISSIONS[i].cle], go, menuEssai);
    return;
  }
  if (G.rec.essais > 1 || PARAMS.has('direct')) go();
  else E.ecranBriefing(MISSIONS[i], i, MISSIONS.length - 1, go);
}

function finEssai() {
  G.actif = false; G.pause = true;
  if (R0.roue) { R0.roue = null; $('#roue').classList.add('cache'); }
  G.incant = null;
  fermerOppo(null);
  G.rec.duree_totale_s = +(G.rec.duree_totale_s + (G.t - G.debutEssai)).toFixed(1);
  G.rec.marche = +G.rec.marche.toFixed(1);
}

G.reussir = () => {
  if (!G.actif) return;
  const duree = G.t - G.debutEssai;
  G.emit('mission_reussie', { duree_s: +duree.toFixed(1) });
  finEssai();
  G.rec.resultat = 'reussie'; G.rec.duree_essai_s = +duree.toFixed(1);
  if (G.essai) return setTimeout(() => resultatEssai(true, `${MISSIONS[G.iMission].titre} : réussi en ${Math.round(duree)} s`), 700);
  setTimeout(() => questions('reussie', duree), 700);
};

G.echouer = (raison) => {
  if (!G.actif) return;
  G.emit('mission_ratee', { raison });
  finEssai();
  G.rec.echecs.push(raison);
  if (G.essai) return setTimeout(() => resultatEssai(false, raison), 600);
  setTimeout(() => E.ecranEchec(raison, true, () => lancerMission(G.iMission, true), () => passer('apres_echec')), 600);
};

function passer(quand) {
  if (G.actif) finEssai();
  G.rec.resultat = 'passee'; G.rec.passee = quand;
  G.emit('mission_passee', { quand });
  questions('passee', 0);
}

function questions(resultat, duree) {
  const m = MISSIONS[G.iMission];
  T.s.missions.push(G.rec);
  T.sauver();
  E.ecranQuestions(m, resultat, duree, (rep) => {
    T.s.reponses[m.cle] = rep;
    T.ev('reponses', { cle: m.cle });
    T.sauver();
    if (G.iMission + 1 < MISSIONS.length) lancerMission(G.iMission + 1);
    else fin();
  });
}

function fin() {
  $('#hud').classList.add('cache');
  T.mission = 'final';
  E.ecranFinal((rep) => {
    T.s.final = rep;
    const sus = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].reduce((a, i) => a + (i % 2 ? rep['sus' + i] - 1 : 5 - rep['sus' + i]), 0) * 2.5;
    T.s.score_sus = sus;
    T.s.fin = new Date().toISOString();
    T.ev('fin', { sus });
    T.sauver();
    T.envoyer().then((ok) => ecranFin(ok));
  });
}

function ecranFin(envoye) {
  E.ecranFin({
    envoye,
    prenom: T.s.profil.prenom, reussies: T.s.missions.filter((m) => m.resultat === 'reussie').length, total: MISSIONS.length,
    mail: async () => { T.ev('export', { par: 'mail' }); T.sauver(); return T.mail(); },
    partager: () => { T.ev('export', { par: 'partage' }); T.partager(); },
    telecharger: () => { T.ev('export', { par: 'telechargement' }); T.telecharger(); },
    recommencer: () => { if (confirm('Tu as bien envoyé le fichier ? Il sera effacé de ce téléphone.')) { T.oublier(); location.reload(); } },
  });
}

// ====================================================================== version d'essai (espace équipe) : rien n'est enregistré
function demarrerEssai() {
  G.essai = true;
  T.sauver = () => {}; T.sauverBientot = () => {}; T.oublier = () => {}; // ne touche jamais au test d'un vrai joueur
  T.demarrer(); T.s.profil = { prenom: 'essai' };
  if (!MISSIONS.includes(GROUPE_8)) MISSIONS.push(GROUPE_8);
  if (!MISSIONS.includes(FINAL_FORT)) MISSIONS.push(FINAL_FORT);
  if (!MISSIONS.includes(HUIT_CONTRE_HUIT)) MISSIONS.push(HUIT_CONTRE_HUIT);
  $('#b-bloque').innerHTML = '⬅<span>Menu</span>';
  menuEssai();
}
function menuEssai() {
  G.actif = false; G.pause = true;
  $('#hud').classList.add('cache');
  viderMonde();
  if (AT.mode) return AT.menu();
  E.ecranEssaiMenu(MISSIONS, CHANGEMENTS, (i) => lancerMission(i), () => { location.href = location.pathname; });
}
function resultatEssai(ok, texte) {
  const i = G.iMission;
  $('#hud').classList.add('cache');
  E.ecranEssaiResultat(ok, texte, () => lancerMission(i, true), i + 1 < MISSIONS.length ? () => lancerMission(i + 1) : null, menuEssai);
}
const equipeOuverte = () => localStorage.getItem('tld-equipe') === 'ok';
function espaceEquipe() {
  const ouvrir = () => E.ecranEquipe({
    essai: () => { location.href = location.pathname + '?essai=1'; },
    analyse: () => { location.href = 'analyse.html'; },
    classes: () => { location.href = location.pathname + '?classes=1'; },
    retour: () => { location.href = location.pathname; },
  });
  if (equipeOuverte()) return ouvrir();
  E.ecranCode(() => { localStorage.setItem('tld-equipe', 'ok'); ouvrir(); }, () => { location.href = location.pathname; });
}

// ====================================================================== démarrage
function orientation() {
  const portrait = innerHeight > innerWidth && (('ontouchstart' in window) || navigator.maxTouchPoints > 0);
  $('#tourne').classList.toggle('cache', !portrait);
}
addEventListener('resize', () => {
  redimensionner(); orientation();
  if (!$('#hud').classList.contains('cache')) { construireBoutons(); construireAnneauJoystick(); }
});
document.addEventListener('contextmenu', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

function relever(u, pct) {
  u.mort = false; u.vie = u.vieMax * pct / 100; u.corps.rotation.x = 0; u.pos.y = 0; u.etats = {};
  G.chiffre(u, 'Relevé !', 'soin'); flash(u.pos, '#3fd46b', 1.4); G.emit('releve', { nom: u.nom });
}
const AT = creerAtelier(G, { projeter, BOUTONS, SORT, E, M, MISSIONS, $, ami, devant, derriere, flash, relever, couperIncant, lancer: (...a) => lancer(...a), ouvrirRoue: (...a) => ouvrirRoue(...a), ciblerSuivant: () => ciblerSuivant(), lancerMission: (...a) => lancerMission(...a), menuEssai: () => menuEssai(), PORTEE_CIBLER });
G._lancer = (id, cible) => lancer(SORT[id], "test", cible); G._oppo = (i) => prendreOppo(i);
initJoystick();
initCamera();
$('#b-revoir').addEventListener('click', () => {
  if (!G.actif) return;
  G.pause = true; G.emit('revoir', {});
  E.ecranRevoir(G.mission, () => { E.cacherEcran(); G.pause = false; });
});
$('#b-bloque').addEventListener('click', () => {
  if (G.essai) { if (G.actif) finEssai(); return menuEssai(); }
  if (!G.actif) return;
  const m = MISSIONS[G.iMission];
  G.emit('bloque_bouton', { objectif: $('#mission .texte').textContent, etape: m.etape ?? null });
  finEssai();
  G.rec.resultat = 'bloque'; G.rec.bloque_objectif = $('#mission .texte').textContent; if (m.etape !== undefined) G.rec.bloque_etape = m.etape;
  T.s.missions.push(G.rec); T.sauver();
  E.ecranBloque(m, (rep) => {
    T.s.reponses[m.cle] = { bloque: true, ...rep };
    T.ev('reponses', { cle: m.cle, bloque: true }); T.sauver();
    if (G.iMission + 1 < MISSIONS.length) lancerMission(G.iMission + 1); else fin();
  });
});
$('#b-passer').addEventListener('click', () => { if (G.actif && confirm('Passer cette mission ?')) passer('bouton'); });
orientation();
viderMonde();
requestAnimationFrame(boucle);

const ancien = T.reprendre();
if (PARAMS.has('classes')) {
  const go = () => { demarrerEssai(); AT.demarrer(PARAMS.get('pire')); };
  if (equipeOuverte()) go();
  else E.ecranCode(() => { localStorage.setItem('tld-equipe', 'ok'); go(); }, () => { location.href = location.pathname; });
} else if (PARAMS.has('essai')) {
  if (equipeOuverte()) demarrerEssai();
  else E.ecranCode(() => { localStorage.setItem('tld-equipe', 'ok'); demarrerEssai(); }, () => { location.href = location.pathname; });
} else if (PARAMS.has('m')) {
  T.demarrer(); T.s.profil = { prenom: 'essai' };
  lancerMission(+PARAMS.get('m'));
} else {
  E.ecranAccueil({
    ancien: ancien && !ancien.fin && ancien.profil && ancien.profil.prenom ? ancien.profil.prenom : (ancien && ancien.fin ? ancien.profil.prenom + ' (fini)' : null),
    envoyerAncien: async () => { T.s = ancien; const ok = await T.mail(); alert(ok ? 'Envoyé, merci !' : 'Pas de réseau : réessaie plus tard.'); },
    equipe: espaceEquipe,
    demarrer: () => {
      const d = document.documentElement;
      if (d.requestFullscreen) d.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {});
      T.demarrer();
      E.ecranProfil((rep) => { T.s.profil = rep; T.ev('profil', {}); T.sauver(); lancerMission(0); });
    },
  });
}
