// Vraies classes (v14) : camp, classe, spécialités, roues, puis combat avec les vrais sorts.
// Intègre les retours d'Aylic du 12 déc. Les données viennent de classes/<id>.json (scripts/construire_classes.py).
// Ce qui est simplifié est dit dans la carte de chaque sort (ligne « note »).
import { CLASSES } from './classes/index.js?v=18';

const NIVEAU = 50;
// [FAIT SOURCÉ] points de spécialité : niv. 2 à 5 = L points, puis floor(L × mult), demi-niveaux 40,5 à 49,5.
const points = (L, m) => { let p = 0; for (let l = 2; l <= L; l++) p += l <= 5 ? l : Math.floor(l * m); for (let l = 40; l < Math.min(L, 50); l++) p += Math.floor(l * m / 2); return p; };
const cout = (n) => n * (n + 1) / 2 - 1;

const MAISONS = [['La Compagnie', '🎩', '#2f6fd1'], ['The River', '🌿', '#2e9e4f'], ['Les Bannis', '⛓️', '#c63a2f']];
const FAMILLES = ['soigner', 'frapper', 'entraver', 'proteger', 'renforcer', 'affaiblir', 'familier', 'tir'];
const PAS_SIMULE = 'Pas simulé ici : ce test n\'a ni mana ni endurance.';
const SIMPLE = 'Effet simplifié dans ce test.';

const ARMURE = /ArmorFactor|ArmorAbsorption|AblativeArmor|ResistBuff|BodySpiritEnergyBuff|HeatColdMatterBuff|DefensiveProc/;
const FORCE = /^(Strength|Dexterity|Constitution|Acuity).*Buff$|CombatSpeedBuff|DamageAdd|OffensiveProc|MeleeDamageBuff/;
const RIEN = /PowerRegenBuff|EnduranceRegenBuff|FatigueConsumptionBuff|MesmerizeDurationBuff|PiercingMagic|PetConversion/;
const DEBUFF = /Debuff$|Disease|Nearsight|Confusion/;
const INVOQUE = /^Summon|Charm/;

function icone(e, val) {
  if (/Heal/.test(e)) return e === 'HealOverTime' ? '💗' : e === 'SpreadHeal' ? '💞' : '💚';
  if (INVOQUE.test(e)) return '🐾';
  if (ARMURE.test(e)) return '🧱';
  if (FORCE.test(e)) return '⚔️';
  if (RIEN.test(e)) return '🔷';
  const t = { LifeTransfer: '🩸', Resurrect: '🕊️', DirectDamage: '🔥', Bolt: '☄️', AssassinDirectDamage: '🗡️', DamageOverTime: '☠️', Lifedrain: '🧛',
    DamageSpeedDecrease: '🧊', DirectDamageWithDebuff: '🔥', Mesmerize: '💤', Stun: '💫', Bladeturn: '🔰', CureMezz: '⏰', CurePoison: '🧪', CureDisease: '🧪',
    CureNearsightCustom: '🧪', Taunt: '😤', SpeedEnhancement: '👟', HealthRegenBuff: '💗', DamageShield: '🌵', Disease: '🤢', Nearsight: '🕶️', Confusion: '🌀',
    Amnesia: '❓', CombatSpeedDebuff: '🐢' };
  if (/SpeedDecrease/.test(e)) return val >= 99 ? '⛓️' : '🐌';
  if (t[e]) return t[e];
  if (DEBUFF.test(e)) return '⬇️';
  return '✨';
}

export function creerAtelier(G, K) {
  const { BOUTONS, SORT, E, M, MISSIONS, $, ami, devant, derriere, flash } = K;
  const AT = { mode: false, classe: null, spe: {}, arme: null, fond: false, court: 'favori', roues: {}, fav: {}, sorts: [], longs: [], fams: [], coups: [], tech: [], fen: new Map(), verrou: null, chaine: null, rez: [] };
  const bouton = (id) => BOUTONS.find((b) => b.id === id);
  const esc = (t) => String(t).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  // ------------------------------------------------------------------ mémoire du téléphone
  const sauver = () => { try { localStorage.setItem('tld-atelier', JSON.stringify({ id: AT.classe && AT.classe.id, spe: AT.spe, arme: AT.arme, fond: AT.fond, court: AT.court, roues: AT.roues, fav: AT.fav })); } catch (e) { /* tant pis */ } };
  const lire = () => { try { return JSON.parse(localStorage.getItem('tld-atelier') || 'null'); } catch (e) { return null; } };

  // ------------------------------------------------------------------ spécialités
  const budget = () => points(NIVEAU, AT.classe.m);
  const depense = () => AT.classe.lignes.reduce((t, l) => t + cout(AT.spe[l.k] || 1), 0);
  const niv = (k) => (AT.fond ? 50 : (AT.spe[k] || 1));
  function preset(n) {
    const L = AT.classe.lignes.map((l, i) => ({ k: l.k, v: AT.spe[l.k] || 1, i })).sort((a, b) => b.v - a.v || a.i - b.i);
    AT.classe.lignes.forEach((l) => { AT.spe[l.k] = 1; });
    const B = budget(); n = Math.min(n, L.length);
    let N = 50; while (N > 1 && n * cout(N) > B) N--;
    L.slice(0, n).forEach((l) => { AT.spe[l.k] = N; });
    if (L[n]) { const reste = B - n * cout(N); let N2 = 50; while (N2 > 1 && cout(N2) > reste) N2--; AT.spe[L[n].k] = N2; }
  }

  // ------------------------------------------------------------------ fabrication des sorts jouables
  function effet(s, P, val, dur) {
    const e = s.e, o = {};
    const etat = (nom, extra = {}) => (c) => { c.etats[nom] = { fin: G.t + (dur || 30), ...extra }; };
    if (/^(Heal|CombatHeal|SpreadHeal|LifeTransfer)$/.test(e)) o.fx = (c) => G.soin(c, P / c.vieMax * 100);
    else if (e === 'HealOverTime') { o.fx = etat('regen', { hps: Math.max(4, P / 3) }); }
    else if (e === 'HealthRegenBuff') { o.fx = etat('regen', { hps: 6 }); o.note = SIMPLE; }
    else if (/^(DirectDamage|Bolt|AssassinDirectDamage)$/.test(e)) o.degats = P;
    else if (e === 'Lifedrain') { o.degats = P; o.fx = (c, j) => G.soin(j, P * 0.3 / j.vieMax * 100); }
    else if (e === 'DamageOverTime') o.fx = (c) => G.etat(c, 'poison', { duree: dur || 20, dps: P / 4 }); // [INFÉRENCE] un battement toutes les 4 s
    else if (e === 'DamageSpeedDecrease') { o.degats = P; o.fx = etat('ralenti'); }
    else if (e === 'DirectDamageWithDebuff') { o.degats = P; o.fx = etat('affaibli'); o.note = SIMPLE; }
    else if (/SpeedDecrease/.test(e)) o.fx = val >= 99 ? etat('cloue', { solide: /Unbreakable/.test(e) }) : etat('ralenti');
    else if (e === 'Mesmerize') o.hebete = dur || 20;
    else if (e === 'Stun') o.etourdi = dur || 5;
    else if (e === 'Bladeturn') o.fx = (c) => { c.etats.lame = { fin: G.t + (dur || 600) }; };
    else if (ARMURE.test(e)) { o.fx = etat('armure'); o.note = SIMPLE + ' Ici : 15 % de dégâts en moins.'; }
    else if (FORCE.test(e)) { o.fx = etat('fort'); o.note = SIMPLE + ' Ici : 20 % de dégâts en plus.'; }
    else if (e === 'SpeedEnhancement') o.vitesse = dur || 30;
    else if (e === 'DamageShield') o.fx = etat('piquant', { pv: Math.max(1, P) });
    else if (e === 'CombatSpeedDebuff') o.fx = etat('lent');
    else if (e === 'Amnesia') o.fx = (c) => { c.cibleIA = null; c.provoque = null; K.couperIncant(c, 'amnesie'); G.chiffre(c, 'Oublie sa cible', 'info'); };
    else if (DEBUFF.test(e)) { o.fx = etat('affaibli'); o.note = SIMPLE + ' Ici : l\'ennemi frappe 20 % moins fort.'; }
    else if (e === 'Taunt') o.provoque = 6;
    else if (e === 'Resurrect') { o.rez = true; }
    else if (e === 'CureMezz') o.enleve = 'hebete';
    else if (e === 'CurePoison') o.enleve = 'poison';
    else if (/^Cure/.test(e)) o.fx = (c) => { delete c.etats.affaibli; delete c.etats.lent; G.chiffre(c, 'Guéri', 'info'); };
    else if (INVOQUE.test(e)) { o.invoque = true; o.note = 'Simplifié : un seul familier, le même pour toutes les classes.'; }
    else { o.fx = etat('divers'); o.note = PAS_SIMULE; }
    return o;
  }

  function fabriquer() {
    Object.keys(SORT).forEach((k) => { if (SORT[k].reel) delete SORT[k]; });
    const C = AT.classe; const tous = [];
    for (const s of C.sorts) {
      const n = niv(s.l); const r = s.r.filter((x) => x[0] <= n).pop();
      if (!r) continue;
      const [rn, inc, rech, dur, P, val, desc] = r;
      const o = { id: 'c' + s.i, reel: true, b: s.b, nom: s.n, ic: icone(s.e, val), temps: +inc || 0, rech: +rech || 0, desc, niv: rn, ligne: s.l, e: s.e, rangs: s.r.length, rang: s.r.filter((x) => x[0] <= n).length };
      const off = !/Buff|Heal|Cure|Bladeturn|Resurrect|Summon|Charm|Shield|Proc|DamageAdd|Speed(E)|PetConversion|PiercingMagic/.test(s.e);
      if (s.c === 'Ennemi' || s.c === 'Zone au sol') { o.cible = 'ennemi'; o.qui = s.z === 'Zone' ? 'zone' : 'un'; o.portee = s.e === 'Bolt' ? 36 : 28; o.rayon = 6; }
      else if (s.c === 'Allié') { o.cible = 'allie'; o.qui = 'un'; o.portee = 30; o.soiSiRien = true; }
      else if (s.c === 'Groupe') { o.cible = 'groupe'; o.qui = 'groupe'; o.portee = 0; o.rayonG = 30; }
      else if (s.c === 'Mort') { o.cible = 'mort'; o.qui = 'un'; o.portee = 30; }
      else if (s.c === 'Familier') { o.cible = 'familier'; o.qui = 'un'; o.portee = 40; }
      else if (off) { o.cible = 'soi'; o.qui = 'zone'; o.portee = 0; o.rayon = 7; }
      else { o.cible = 'soi'; o.qui = 'soi'; o.portee = 0; }
      Object.assign(o, effet(s, +P || 0, +val || 0, +dur || 0));
      if (o.invoque) { o.cible = 'soi'; o.qui = 'soi'; o.portee = 0; }
      if (o.cible === 'familier' && !o.note) o.note = SIMPLE;
      if (o.cible === 'familier' && FORCE.test(s.e)) { delete o.fx; o.renforce = true; }
      if (o.rez) { // [INFÉRENCE] la force vient du niveau du sort ; les pourcentages sont provisoires
        const pct = rn <= 12 ? 10 : rn <= 20 ? 25 : rn <= 30 ? 50 : 100;
        o.pct = pct; o.hors = true; o.fx = (c) => K.relever(c, pct); o.desc = `Relève un allié mort avec ${pct} % de sa vie.`; o.note = 'Pourcentage provisoire, déduit du niveau du sort.';
      }
      o.long = s.a === 'groupe'; o.fam = s.a === 'familier';
      if (o.long) { const fx = o.fx, id = o.id, d = +dur || 600; o.hors = true; o.fx = (c, j, sp) => { if (fx) fx(c, j, sp); c.etats['b_' + id] = { fin: G.t + d }; }; if (o.vitesse) o.vitesse = d; }
      if (o.fam) o.hors = true;
      tous.push(o);
    }
    // Coups d'arme : arme en main, plus le bouclier si la classe y a mis des points.
    const armes = new Set([AT.arme]);
    const lb = C.lignes.find((l) => l.t === 'bouclier'); if (lb && niv(lb.k) > 1) armes.add(lb.k);
    AT.coups = [];
    const ligneArme = C.lignes.find((l) => l.k === AT.arme);
    if (ligneArme) {
      const base = 50 + 2 * niv(AT.arme); // [PROVISOIRE] pas de chiffre de dégâts d'arme dans les données
      tous.push({ id: 'k_base', reel: true, b: 'frapper', nom: 'Coup d\'arme', ic: '🗡️', temps: 0, rech: 1.5, gr: 'arme', portee: 3.5, cible: 'ennemi', qui: 'un', degats: base, niv: 1, ligne: AT.arme,
        desc: `Coup simple avec ton arme (${ligneArme.n}), au corps à corps.`, note: 'Dégâts provisoires : les données n\'ont pas les chiffres des armes.' });
      const noms = new Map();
      for (const k of C.coups) {
        if (!armes.has(k.arme)) continue;
        const r = k.r.filter((x) => x[0] <= niv(k.arme)).pop(); if (!r) continue;
        const d = r[2];
        const mult = /sans dégâts/.test(d) ? 0 : /très puissant/.test(d) ? 1.9 : /puissant/.test(d) ? 1.6 : /normal/.test(d) ? 1.3 : 1.1;
        const sec = (re) => { const m = d.match(re); return m ? +m[1] : 0; };
        const force = /sans dégâts/.test(d) ? 'Feinte' : /très puissant/.test(d) ? 'Coup très puissant' : /puissant/.test(d) ? 'Coup puissant' : /normal/.test(d) ? 'Coup normal' : 'Coup léger';
        const base0 = { dos: 'Coup dans le dos', flanc: 'Coup de flanc', face: 'Coup de face', pare: 'Riposte', bloque: 'Contre au bouclier', esquive: 'Contre-attaque', apres: 'Enchaînement', cible_bloque: 'Brise-garde' }[k.k] || force;
        const eff = /étourdit/.test(d) ? 'qui étourdit' : /saigner/.test(d) ? 'qui fait saigner' : /frappe plus lentement/.test(d) ? 'qui gêne' : /ralentit sa course/.test(d) ? 'qui ralentit' : /s'en prend à toi/.test(d) ? 'qui provoque' : /t'oublie/.test(d) ? 'qui détourne' : /te protège mieux/.test(d) ? 'qui protège' : '';
        let nom = base0 + (eff ? ' ' + eff : ''); const dj = noms.get(nom) || 0; noms.set(nom, dj + 1); if (dj) nom += ' ' + (dj + 1);
        const o = { id: 'k' + k.i, reel: true, b: 'frapper', nom, ic: '🗡️', temps: 0, rech: 1.5, gr: 'arme', portee: 3.5, cible: 'ennemi', qui: 'un', degats: Math.round(base * mult), niv: r[0], ligne: k.arme, desc: d, k: k.k, ap: k.ap, ki: k.i,
          note: 'Nom provisoire (celui du jeu d\'Aylic à remettre). Dégâts provisoires.' };
        const st = sec(/étourdit l'ennemi (\d+) s/), sg = sec(/saigner (\d+) s/), ln = sec(/frappe plus lentement (\d+) s/), rl = sec(/ralentit sa course (\d+) s/);
        if (st) { o.etourdi = st; o.ic = '💫'; }
        const fxs = [];
        if (sg) { fxs.push((c) => { c.etats.saigne = { fin: G.t + sg, dps: base * 0.08 }; }); o.ic = '🩸'; }
        if (ln) { fxs.push((c) => { c.etats.lent = { fin: G.t + ln }; }); o.ic = '🐢'; }
        if (rl) { fxs.push((c) => { c.etats.ralenti = { fin: G.t + rl }; }); o.ic = '🐌'; }
        if (/s'en prend à toi/.test(d)) { o.provoque = 6; o.ic = '😤'; }
        if (/t'oublie/.test(d)) { fxs.push((c) => { const a = G.unites.filter((u) => u.camp === 'allie' && !u.mort)[0]; if (a) c.cibleIA = a; G.chiffre(c, 'Te lâche', 'info'); }); o.ic = '🎭'; }
        if (/te protège mieux/.test(d)) { fxs.push((c, j) => { j.etats.armure = { fin: G.t + 6 }; }); o.ic = '🛡️'; }
        if (fxs.length) o.fx = (c, j) => fxs.forEach((f) => f(c, j));
        o.apres = () => { if (o.k !== 'libre') AT.fen.delete(o.id); AT.coups.forEach((x) => { if (x.ap === o.ki) AT.fen.set(x.id, { t0: G.t, fin: G.t + 4 }); }); };
        if (k.k !== 'libre') { o.hors = true; o.cond = () => ouvert(o); o.condTxt = COND[k.k] || 'Pas possible maintenant.'; AT.coups.push(o); }
        tous.push(o);
      }
    }
    // Tirs : quatre tirs sur leur propre bouton (noms d'Aylic), chiffres provisoires.
    const lt = C.lignes.find((l) => l.t === 'tir');
    if (C.tir && lt && niv(lt.k) > 1) {
      const base = 60 + 3.2 * niv(lt.k);
      [['Tirer', '🏹', 3, 1, 40, 'Tir normal.'], ['Tir ajusté', '🎯', 4.5, 1.5, 40, 'Vise longtemps, frappe fort.'], ['Tir rapide', '💨', 1.5, 0.55, 40, 'Part vite, frappe moins fort.'], ['Tir de loin', '🔭', 4, 0.9, 52, 'Portée plus longue.']]
        .forEach(([nom, ic, temps, m, portee, desc], i) => tous.push({ id: 'tir' + i, reel: true, b: 'tir', nom, ic, temps, rech: 0, portee, cible: 'ennemi', qui: 'un', degats: Math.round(base * m), niv: 1, ligne: lt.k, desc, note: 'Durées et dégâts provisoires.' }));
    }
    // Techniques (anneau du joystick). Seul le Geste éclair est jouable ici.
    AT.tech = (C.tech || []).map((nom, i) => (nom === 'Geste éclair'
      ? { id: 't' + i, reel: true, hors: true, b: 'renforcer', nom, ic: '⚡', temps: 0, rech: 30, portee: 0, cible: 'soi', qui: 'soi', desc: 'Ton prochain sort part tout de suite, même en bougeant. Recharge 30 s.', fx: () => { G.eclair = true; } }
      : { id: 't' + i, reel: true, hors: true, b: 'renforcer', nom, ic: '🤺', temps: 0, rech: 0, portee: 0, cible: 'soi', qui: 'soi', desc: 'Technique de la classe.', note: 'Pas encore jouable dans ce test.', bloque: `${nom} : pas encore jouable dans ce test.` }));
    [...tous, ...AT.tech].forEach((s) => { SORT[s.id] = s; });
    AT.sorts = tous.filter((s) => !s.hors);
    AT.longs = tous.filter((s) => s.long);
    AT.fams = tous.filter((s) => s.fam);
    AT.rez = tous.filter((s) => s.rez).sort((a, b) => a.pct - b.pct || a.niv - b.niv);
    // Roues : ce qui est déjà rangé reste rangé, le reste se place tout seul (les plus récents d'abord, la résurrection toujours gardée).
    for (const b of FAMILLES) {
      const dispo = AT.sorts.filter((s) => s.b === b).sort((x, y) => (y.e === 'Resurrect') - (x.e === 'Resurrect') || y.niv - x.niv);
      const ids = new Set(dispo.map((s) => s.id));
      const R = AT.roues[b] || { a1: [], a2: [] };
      R.a1 = R.a1.filter((i) => ids.has(i)); R.a2 = R.a2.filter((i) => ids.has(i));
      dispo.forEach((s) => { if (!R.a1.includes(s.id) && !R.a2.includes(s.id)) (R.a1.length < 5 ? R.a1 : R.a2).push(s.id); });
      AT.roues[b] = R;
      if (!ids.has(AT.fav[b])) AT.fav[b] = favDefaut(b, dispo);
      if (!ids.size) delete AT.fav[b];
    }
  }
  function favDefaut(b, dispo) {
    if (!dispo.length) return undefined;
    const sansRech = dispo.filter((s) => !s.rech || s.gr);
    if (b === 'frapper') return (dispo.find((s) => s.id === 'k_base') || sansRech.filter((s) => s.degats).sort((x, y) => y.degats - x.degats)[0] || dispo[0]).id;
    if (b === 'soigner') return (sansRech.filter((s) => s.e === 'Heal' && s.qui === 'un')[0] || dispo.filter((s) => s.e !== 'Resurrect')[0] || dispo[0]).id;
    return (sansRech[0] || dispo[0]).id;
  }
  AT.anneau = (b, k) => ((AT.roues[b] || {})['a' + k] || []).map((i) => SORT[i]).filter(Boolean);
  AT.favoris = () => { G.favoris = { ...AT.fav }; };
  AT.poser = () => {
    BOUTONS.forEach((b) => { const R = AT.roues[b.id]; b.absent = !(R && R.a1.length + R.a2.length); });
    AT.favoris(); G.dernier = {}; G.eclair = false; AT.fen.clear(); AT.verrou = null; AT.chaine = null;
    G.joueur.vie = G.joueur.vieMax = 1500; G.joueur.role = AT.role();
  };

  // ------------------------------------------------------------------ habillage Far West : rôle, bouton principal, disposition
  const nbB = (id) => { const R = AT.roues[id]; return R ? R.a1.length + R.a2.length : 0; };
  AT.principal = () => (nbB('soigner') > nbB('frapper') ? 'soigner' : nbB('frapper') ? 'frapper' : (BOUTONS.filter((b) => !b.absent).sort((x, y) => nbB(y.id) - nbB(x.id))[0] || {}).id);
  // rôle du joueur = logo de couleur dans la liste du groupe (déduit des sorts, pas une donnée du jeu)
  AT.role = () => { const s = nbB('soigner'), f = nbB('frapper') + nbB('tir') + nbB('affaiblir'), p = nbB('proteger'), r = nbB('renforcer') + nbB('entraver');
    return s >= f && s >= r && s ? 'soin' : p >= 3 && p >= s ? 'tank' : r > f ? 'soutien' : 'degats'; };
  AT.disposer = (W, H, k) => {
    const pos = {}, P = AT.principal(), c = { x: W - 20 - 42, y: H - 18 - 42 };
    const autres = ['soigner', 'frapper', 'entraver', 'proteger', 'renforcer', 'affaiblir', 'familier', 'tir'].filter((id) => id !== P && !BOUTONS.find((b) => b.id === id).absent);
    BOUTONS.forEach((b) => { pos[b.id] = { x: -200, y: -200 }; });
    if (P) pos[P] = { x: c.x, y: c.y, gros: true };
    const arc = (ids, r, a0, a1) => ids.forEach((id, i) => { const a = (a0 + (a1 - a0) * (ids.length > 1 ? i / (ids.length - 1) : 0.5)) * Math.PI / 180; pos[id] = { x: c.x + Math.cos(a) * r, y: c.y + Math.sin(a) * r }; });
    arc(autres.slice(0, 4), Math.max(98, 106 * k), 176, 274);
    arc(autres.slice(4), Math.max(160, 172 * k), 186, 264);
    return pos;
  };

  // ------------------------------------------------------------------ opportunités (carte à place fixe)
  const COND = { dos: 'Seulement dans le dos de l\'ennemi.', flanc: 'Seulement sur le flanc de l\'ennemi.', face: 'Seulement face à l\'ennemi.', pare: 'Juste après avoir paré.', bloque: 'Juste après avoir bloqué.',
    esquive: 'Juste après avoir esquivé.', apres: 'Seulement juste après le coup d\'avant (enchaînement).', cible_bloque: 'Juste après que ta cible a bloqué (pas simulé ici).' };
  const position = () => {
    const c = G.cible; const j = G.joueur;
    if (!c || c.mort || c.camp !== 'ennemi' || G.dist(j, c) > 3.6) return null;
    return derriere(c, j) ? 'dos' : devant(c, j) ? 'face' : 'flanc';
  };
  let posOuverte = null, posT0 = 0;
  function ouvert(o) {
    if (o.k === 'dos' || o.k === 'flanc' || o.k === 'face') return posOuverte === o.k;
    const f = AT.fen.get(o.id); return !!f && f.fin > G.t;
  }
  const ouvertes = () => AT.coups.filter(ouvert).map((o) => ({ o, t0: AT.fen.has(o.id) ? AT.fen.get(o.id).t0 : posT0 })).sort((a, b) => b.t0 - a.t0 || b.o.niv - a.o.niv).map((x) => x.o);
  const pOppo = { id: 'oppo', nom: 'Opportunité', coul: '#e07b00', sorts: () => ouvertes(), court: () => ouvertes()[0] };
  const pTech = { id: 'technique', nom: 'Technique', coul: '#39414f', sorts: () => [...AT.tech], court: () => AT.tech[0] };
  // Parade, blocage, esquive : tirés au sort quand un ennemi te frappe au corps à corps. [INFÉRENCE] chances et fenêtre de 4 s.
  AT.defense = (src) => {
    if (G.dist(src, G.joueur) > 4.5) return false;
    const C = AT.classe; const L = (t) => C.lignes.find((l) => l.t === t);
    const lp = L('parade'), lb = L('bouclier');
    const essais = [];
    if (lb && niv(lb.k) > 1) essais.push(['bloque', 0.10 + niv(lb.k) * 0.005, 'Bloqué !']);
    if (lp && niv(lp.k) > 1) essais.push(['pare', 0.05 + niv(lp.k) * 0.004, 'Paré !']);
    if (AT.coups.some((o) => o.k === 'esquive')) essais.push(['esquive', 0.12, 'Esquivé !']);
    for (const [k, p, txt] of essais) {
      if (Math.random() < p) {
        G.chiffre(G.joueur, txt, 'info');
        AT.coups.forEach((o) => { if (o.k === k) AT.fen.set(o.id, { t0: G.t, fin: G.t + 4 }); });
        return true;
      }
    }
    return false;
  };

  // ------------------------------------------------------------------ ronds des buffs longs et du familier
  const membres = () => G.unites.filter((u) => !u.mort && (u.camp === 'allie' || u.camp === 'joueur'));
  function manquants() {
    const l = [];
    for (const s of AT.longs) {
      const cle = 'b_' + s.id;
      if (s.cible === 'allie') membres().forEach((u) => { if (!u.etats[cle] && G.dist(G.joueur, u) <= s.portee) l.push([s, u]); });
      else if (s.cible === 'groupe') { if (membres().some((u) => !u.etats[cle] && G.dist(G.joueur, u) <= 30)) l.push([s, null]); }
      else if (!G.joueur.etats[cle]) l.push([s, null]);
    }
    return l;
  }
  function manquantsFam() {
    const f = G.familier;
    if (!f) { const inv = AT.fams.find((s) => s.invoque); return inv ? [[inv, null]] : []; }
    return AT.fams.filter((s) => !s.invoque && s.cible === 'familier' && !f.etats['f_' + s.id]).map((s) => [s, null]);
  }
  function suivant(qui) {
    const l = qui === 'fam' ? manquantsFam() : manquants();
    const p = l.find(([s]) => !(G.recharges[s.gr || s.id] > G.t));
    if (!p) { AT.chaine = null; return; }
    const avant = l.length;
    K.lancer(p[0], 'rond', p[1] || undefined);
    if (qui === 'fam' && G.familier && !G.incant) G.familier.etats['f_' + p[0].id] = { fin: G.t + 600 };
    if (!G.incant && (qui === 'fam' ? manquantsFam() : manquants()).length >= avant) AT.chaine = null; // refusé : on arrête
    else AT.attente = qui === 'fam' ? p[0] : null;
  }

  // Hors zone de combat (règle d'Emmanuel du 14 déc.) : un appui pose tous les buffs manquants, comme une macro.
  function toutDUnCoup(qui) {
    const j = G.joueur; let n = 0;
    if (qui === 'fam') {
      if (!G.familier && AT.fams.some((s) => s.invoque)) { G.invoquerLoup(); n++; }
      const f = G.familier;
      if (f) AT.fams.filter((s) => !s.invoque && s.cible === 'familier' && !f.etats['f_' + s.id]).forEach((s) => { f.etats['f_' + s.id] = { fin: G.t + 600 }; if (s.renforce) f.etats.renforce = { fin: G.t + 600 }; if (s.fx) s.fx(f, j, s); n++; });
    } else {
      manquants().forEach(([s, u]) => {
        const cibles = u ? [u] : s.cible === 'groupe' ? membres() : [j];
        cibles.forEach((c) => { if (s.fx) s.fx(c, j, s); if (s.vitesse) c.etats.vitesse = { fin: G.t + s.vitesse }; flash(c.pos, '#c99a1e', 0.9); });
        n++;
      });
    }
    G.msg(n ? `${n} buff${n > 1 ? 's' : ''} posé${n > 1 ? 's' : ''} d'un coup (hors zone de combat).` : 'Tout est déjà en place.', n ? 'bien' : 'info');
  }

  // ------------------------------------------------------------------ résurrections : mini-boutons sur l'allié mort (règle d'Emmanuel du 14 déc.)
  // Du plus faible au plus fort, de gauche à droite : plus de barres, plus grand, et le % de vie rendu écrit dessus.
  function boutonsRez(box, u) {
    const n = AT.rez.length;
    box.innerHTML = AT.rez.map((s, i) => `<button data-i="${i}" style="--k:${n > 1 ? i / (n - 1) : 1}"><i>${'<u></u>'.repeat(i + 1)}</i><b>${s.pct}%</b></button>`).join('');
    box.querySelectorAll('button').forEach((b) => b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); if (!G.pause) K.lancer(AT.rez[+b.dataset.i], 'rez', u); }));
  }
  AT.rezPortrait = (u, p) => {
    const faut = u.mort && AT.rez.length > 0;
    if (faut === !!p.rez) return;
    if (!faut) { p.rez.remove(); p.rez = null; p.el.classList.remove('rez'); return; }
    p.rez = document.createElement('div'); p.rez.className = 'at-rez'; boutonsRez(p.rez, u);
    p.el.querySelector('.infos').appendChild(p.rez); p.el.classList.add('rez');
  };
  let rezMonde = null;
  function majRezMonde() {
    const box = document.getElementById('at-rez-monde'); if (!box) return;
    const c = G.cible && G.cible.mort && ami(G.cible) && AT.rez.length ? G.cible : null;
    if (c !== rezMonde) { rezMonde = c; box.classList.toggle('cache', !c); if (c) boutonsRez(box, c); }
    if (c) { const p = K.projeter(c.pos, 1.3); const l = 30 + AT.rez.length * 27; box.style.left = Math.max(l, Math.min(innerWidth - l, p.x)) + 'px'; box.style.top = Math.max(40, p.y) + 'px'; }
  }

  // ------------------------------------------------------------------ interface ajoutée pendant le combat
  function hud() {
    let box = document.getElementById('at-hud');
    if (box) box.remove();
    box = document.createElement('div'); box.id = 'at-hud';
    box.innerHTML = `<div id="at-ronds"><div class="at-rond cache" id="at-buff" data-zone="rond-buff">✨<b></b><small>Buffs</small></div><div class="at-rond cache" id="at-fam" data-zone="rond-familier">🐾<b></b><small>Familier</small></div></div>
      <div id="at-oppo" class="cache" data-zone="carte-oppo"><span class="ic"></span><small></small><b></b><em>Opportunité</em></div>
      <div id="at-rez-monde" class="at-rez cache"></div>
      <div id="at-moi" data-zone="mes-barres"><div class="v"><i></i></div><div class="m"><i style="width:100%"></i></div><div class="e"><i style="width:100%"></i></div></div>
      <div id="at-potions"><div data-zone="potion-1">🧪</div><div data-zone="potion-2">🧪</div></div>`;
    $('#hud').appendChild(box); rezMonde = null;
    const rond = (id, qui) => box.querySelector(id).addEventListener('pointerdown', (e) => {
      e.preventDefault(); e.stopPropagation(); if (G.pause) return;
      if (!G.mission || !G.mission.zoneCombat) return toutDUnCoup(qui); // hors zone de combat : tout part d'un coup
      if (AT.chaine === qui) { AT.chaine = null; return; }
      AT.chaine = qui; suivant(qui);
    });
    rond('#at-buff', 'buff'); rond('#at-fam', 'fam');
    const op = box.querySelector('#at-oppo');
    op.addEventListener('pointerdown', (e) => K.ouvrirRoue(pOppo, op, e));
    box.querySelectorAll('#at-potions div').forEach((d) => d.addEventListener('pointerdown', (e) => { e.preventDefault(); G.msg('Place réservée aux 2 potions (pas dans ce test).', 'info'); }));
    placer();
  }
  function placer() {
    const box = document.getElementById('at-hud'); if (!box) return;
    const W = innerWidth, H = innerHeight, k = Math.max(0.78, Math.min(1.15, H / 400));
    const op = box.querySelector('#at-oppo');
    op.style.left = (W - 40 - 205 * k * 0.98 - 58) + 'px'; op.style.top = (H - 50 - 100 * k * 0.2) + 'px';
    const j = $('#joystick').getBoundingClientRect();
    const po = box.querySelector('#at-potions'); po.style.left = (j.right + 62) + 'px'; po.style.top = (H - 44) + 'px';
  }
  AT.anneauJoystick = (box, cx, cy) => {
    const bs = [{ id: 'saut', ic: '🦘', nom: 'Saut' }, { id: 'sprint', ic: '🏃', nom: 'Sprint' }, { id: 'cibler', ic: '🎯', nom: 'Cibler' }];
    if (AT.tech.length) bs.unshift({ id: 'technique', ic: '🤺', nom: 'Technique' });
    const a0 = AT.tech.length ? -106 : -66;
    bs.forEach((b, i) => {
      const a = (a0 + i * 40) * Math.PI / 180;
      const el = document.createElement('div');
      el.className = 'bouton-joy' + (b.id === 'sprint' && G.sprint ? ' actif' : '') + (b.id === 'cibler' && AT.verrou ? ' verrou' : '');
      el.dataset.zone = 'joy:' + b.id; el.id = 'joy-' + b.id;
      el.style.left = cx + Math.cos(a) * 92 + 'px'; el.style.top = cy + Math.sin(a) * 92 + 'px';
      el.innerHTML = `${b.ic}<small>${b.nom}</small>`;
      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (G.pause) return;
        if (b.id === 'technique') return K.ouvrirRoue(pTech, el, e);
        if (b.id === 'saut') { if (!G.saut) { G.saut = G.t; G.emit('saut', {}); } return; }
        if (b.id === 'sprint') { G.sprint = !G.sprint; el.classList.toggle('actif', G.sprint); return; }
        // Cibler : appui court = le suivant (30 m). Appui long = verrouiller (15 m), la caméra se met derrière toi.
        let long = false;
        const t = setTimeout(() => { long = true; verrouiller(el); }, 450);
        const fin = () => { clearTimeout(t); el.removeEventListener('pointerup', fin); el.removeEventListener('pointercancel', fin); if (!long) { K.ciblerSuivant(); if (AT.verrou) AT.verrou = G.cible; } };
        el.addEventListener('pointerup', fin); el.addEventListener('pointercancel', fin);
      });
      box.appendChild(el);
    });
    placer();
  };
  function verrouiller(el) {
    if (AT.verrou) { AT.verrou = null; el.classList.remove('verrou'); G.msg('Cible déverrouillée.', 'info'); return; }
    let c = G.cible && G.cible.camp === 'ennemi' && !G.cible.mort && G.dist(G.joueur, G.cible) <= 15 ? G.cible : null;
    if (!c) c = G.unites.filter((u) => u.camp === 'ennemi' && !u.mort && G.dist(G.joueur, u) <= 15).sort((a, b) => G.dist(G.joueur, a) - G.dist(G.joueur, b))[0];
    if (!c) { G.msg('Aucun ennemi à moins de 15 m à verrouiller.', 'info'); return; }
    G.cibler(c, 'verrou'); AT.verrou = c; el.classList.add('verrou');
    G.msg('🔒 Cible verrouillée : la caméra reste derrière toi.', 'bien');
    if (navigator.vibrate) navigator.vibrate(30);
  }

  let cleOppo = '';
  AT.maj = (dt) => {
    const j = G.joueur;
    // saut
    if (G.saut) { const k = (G.t - G.saut) / 0.55; if (k >= 1) { G.saut = 0; j.pos.y = 0; } else if (!j.mort) j.pos.y = Math.sin(k * Math.PI) * 1.3; }
    // saignement (états à dégâts qui ne sont pas du poison)
    G.unites.forEach((u) => { if (!u.mort && u.etats.saigne) G.degats(u, u.etats.saigne.dps * dt, null); });
    // verrouillage : caméra derrière le joueur, face à la cible
    if (AT.verrou) {
      const c = AT.verrou;
      if (c.mort || G.cible !== c || G.dist(j, c) > 40) { AT.verrou = null; const el = document.getElementById('joy-cibler'); if (el) el.classList.remove('verrou'); }
      else { const but = Math.atan2(j.pos.x - c.pos.x, j.pos.z - c.pos.z); let d = but - M.cam.yaw; d = Math.atan2(Math.sin(d), Math.cos(d)); M.cam.yaw += d * Math.min(1, dt * 6); }
    }
    // fenêtres d'opportunité
    const p = position(); if (p !== posOuverte) { posOuverte = p; posT0 = G.t; }
    AT.fen.forEach((f, id) => { if (f.fin <= G.t) AT.fen.delete(id); });
    const l = ouvertes(), op = document.getElementById('at-oppo');
    if (op) {
      const cle = l.map((o) => o.id).join(',');
      if (cle !== cleOppo) {
        cleOppo = cle; op.classList.toggle('cache', !l.length);
        if (l.length) { op.querySelector('.ic').textContent = l[0].ic; op.querySelector('small').textContent = l[0].nom; op.querySelector('b').textContent = l.length > 1 ? '+' + (l.length - 1) : ''; }
      }
      if (l.length) { const f = AT.fen.get(l[0].id); op.style.setProperty('--p', f ? Math.max(0, (f.fin - G.t) / 4 * 100) + '%' : '100%'); }
    }
    const mv = document.querySelector('#at-moi .v i'); if (mv) mv.style.width = Math.max(0, G.joueur.vie / G.joueur.vieMax * 100) + '%';
    majRezMonde();
    // ronds
    const maj1 = (id, liste, qui) => {
      const el = document.getElementById(id); if (!el) return;
      const existe = qui === 'fam' ? AT.fams.length : AT.longs.length;
      el.classList.toggle('cache', !existe);
      const n = liste.length;
      el.classList.toggle('pulse', n > 0 && AT.chaine !== qui); el.classList.toggle('enchaine', AT.chaine === qui);
      el.querySelector('b').textContent = n || '';
    };
    maj1('at-buff', manquants(), 'buff'); maj1('at-fam', manquantsFam(), 'fam');
    if (AT.chaine) {
      if (G.bouge && !G.incant) AT.chaine = null;
      else if (!G.incant) {
        if (AT.attente && G.familier) { G.familier.etats['f_' + AT.attente.id] = { fin: G.t + 600 }; AT.attente = null; }
        suivant(AT.chaine);
      }
    }
  };

  // ------------------------------------------------------------------ missions d'essai
  const allie = (nom, coul, x, z, o = {}) => { const u = G.ajouter({ nom, coul, camp: 'allie', x, z, vie: 1500, ...o }); if (o.role) u.role = o.role; return u; };
  const MANNEQUINS = {
    cle: 'at_mannequins', titre: 'Mannequins',
    briefing: `<p>Terrain calme pour essayer <b>tes roues</b>. Rien ne te tue.</p>
      <p>🎯 Un mannequin immobile : tourne autour pour ouvrir les coups <b>de dos</b> et <b>de flanc</b> (la carte orange « Opportunité » apparaît).<br>
      👊 Un mannequin qui tape : reste collé à lui pour <b>parer, bloquer, esquiver</b> et voir les coups qui s'ouvrent après.<br>
      👥 Trois mannequins serrés pour les sorts de zone.<br>
      🩹 Des alliés à soigner, à guérir, à relever et à buffer. Pour relever : les petits boutons 🕊️ à côté du nom du mort, ou touche son corps (seul moyen pour l'étranger hors groupe).<br>✨ Ici on est <b>hors zone de combat</b> : le rond Buffs pose tout d'un seul appui.</p>`,
    installer(G2) {
      const j = G2.joueur; j.regen = true; j.regenV = 80;
      const man = (nom, x, z, o = {}) => G2.ajouter({ nom, camp: 'ennemi', forme: 'mannequin', coul: '#b08a50', x, z, vie: 20000, vieMax: 20000, regen: true, regenV: 120, ...o });
      man('Mannequin', 0, -7);
      man('Mannequin qui tape', -8, -5, { ia: 'melee', immobile: true, cibleIA: j, degats: 45, cadence: 2, portee: 2.6 });
      man('Groupe 1', 7, -8); man('Groupe 2', 9.5, -7); man('Groupe 3', 8, -10.5);
      this.blesse = allie('Blessé', '#3a8fd9', -4, 4, { role: 'tank' }); this.blesse.vie = 500;
      this.poison = allie('Poison', '#9a5ad9', 0, 5, { role: 'degats' }); G2.etat(this.poison, 'poison', { dps: 12, duree: 9999 });
      this.dort = allie('Endormi', '#d9a33a', 4, 4, { role: 'soutien' }); G2.etat(this.dort, 'hebete', { duree: 9999 });
      this.mort = allie('Mort', '#8a8a8a', 7, 2, { role: 'soin' }); G2.degats(this.mort, 99999, null);
      this.etranger = allie('Étranger (hors groupe)', '#777777', 10, 5, { horsGroupe: true }); G2.degats(this.etranger, 99999, null);
      this.t = G2.t + 15;
      G2.cibler(null);
      G2.objectif('Essaie <b>chaque bouton</b>. Garde le doigt sur un bouton pour voir tous ses sorts, la <b>réserve</b> est sur le 2e anneau.');
    },
    maj(G2) {
      if (this.poison.vie < 300) this.poison.vie = 300;
      if (G2.t > this.t) {
        this.t = G2.t + 15;
        if (!this.blesse.mort && this.blesse.vie > 1300) { this.blesse.vie = 500; G2.chiffre(this.blesse, 'Blessé de nouveau', 'info'); }
        if (!this.poison.mort && !this.poison.etats.poison) G2.etat(this.poison, 'poison', { dps: 12, duree: 9999 });
        if (!this.dort.mort && !this.dort.etats.hebete) G2.etat(this.dort, 'hebete', { duree: 9999 });
        [this.mort, this.etranger].forEach((u) => { if (!u.mort) { u.depuis = u.depuis || G2.t; if (G2.t - u.depuis > 20) { u.depuis = 0; G2.degats(u, 99999, null); } } });
      }
    },
  };
  const COMBAT = {
    cle: 'at_combat', titre: 'Combat de groupe', get zoneCombat() { return this.vague > 0; },
    briefing: `<p>Tu es dans un <b>groupe de 8</b>. Les ennemis arrivent par <b>vagues</b>, sans fin. Tes alliés se battent seuls.</p>
      <p>Avant la première vague, touche le rond <b>✨ Buffs</b> à côté de la liste du groupe s'il pulse : tant que le combat n'a pas commencé, un appui pose tout. Une fois la première vague arrivée, tu es <b>en zone de combat</b> : le rond lance les buffs manquants <b>un par un</b>, avec leur incantation, et tu dois rester immobile. Les alliés morts restent morts tant que personne ne les relève.</p>
      <p>Le combat s'arrête si tu meurs. Le bouton <b>Menu</b> en haut à gauche te ramène aux réglages.</p>`,
    installer(G2) {
      const noms = [['Ana', '#3a8fd9'], ['Bob', '#d9a33a'], ['Cid', '#9a5ad9'], ['Dora', '#d95a7a'], ['Elio', '#3ad9a0'], ['Fanny', '#d9d93a'], ['Gus', '#8a8a8a']];
      this.allies = noms.map(([nom, coul], i) => { const a = allie(nom, coul, -6 + (i % 4) * 4, 2.5 + Math.floor(i / 4) * 2.5); a.ia = 'allie'; a.portee = i < 2 ? 2.2 : 16; a.dps = i < 2 ? 60 : 42; a.vitesse = 3; a.role = ['tank', 'tank', 'degats', 'degats', 'soutien', 'soin', 'soutien'][i]; return a; });
      this.vague = 0; this.prochaine = G2.t + 15; this.effet = G2.t + 20;
      G2.cibler(null);
      G2.objectif('Première vague dans <b>15 s</b>. Buffe ton groupe (rond ✨) : pour l\'instant un appui pose tout.');
    },
    lancerVague(G2) {
      this.vague++;
      const v = this.allies.filter((a) => !a.mort); const pick = (i) => v[i % Math.max(1, v.length)] || G2.joueur;
      const k = 1 + (this.vague - 1) * 0.15;
      G2.ajouter({ nom: 'Brute', camp: 'ennemi', coul: '#7a2a2a', x: -1, z: -16, vie: Math.round(4500 * k), taille: 1.3, ia: 'melee', cibleIA: pick(0), degats: 110, cadence: 1.5, vitesse: 2.4 });
      [[-8, 1], [8, 2], [-4, 3], [4, 4]].forEach(([x, i]) => G2.ajouter({ nom: 'Gobelin', camp: 'ennemi', coul: '#4f7a2a', taille: 0.75, x, z: -19, vie: Math.round(700 * k), ia: 'melee', cibleIA: i === 4 ? G2.joueur : pick(i), degats: 50, cadence: 1, vitesse: 3.2 }));
      const choisir = (G3) => { const a = G3.unites.filter((u) => (u.camp === 'allie' || u.camp === 'joueur') && !u.mort); return a[Math.floor(Math.random() * a.length)]; };
      G2.ajouter({ nom: 'Mage', camp: 'ennemi', coul: '#d04a1a', x: 3, z: -25, vie: Math.round(1100 * k), ia: 'mage', periode: 5, duree: 3, degats: 330, choisir });
      G2.objectif(`<b>Vague ${this.vague}.</b> Garde ton groupe en vie.`);
    },
    maj(G2) {
      if (G2.joueur.mort) return G2.echouer(`Tu es mort à la vague ${this.vague}.`);
      const reste = G2.unites.filter((u) => u.camp === 'ennemi' && !u.mort).length;
      if (!reste && !this.prochaine) { this.prochaine = G2.t + 10; G2.unites.filter((u) => u.camp === 'ennemi').forEach((u) => { u.corps.visible = false; u.etiq.el.style.visibility = 'hidden'; }); G2.objectif(`Vague ${this.vague} finie. La suivante arrive dans <b>10 s</b> : relève, soigne, rebuffe.`); }
      if (this.prochaine && G2.t >= this.prochaine) { this.prochaine = 0; this.lancerVague(G2); }
      if (reste && G2.t > this.effet) {
        this.effet = G2.t + 14;
        const v = this.allies.filter((a) => !a.mort && !a.etats.poison && !a.etats.hebete);
        if (v.length) { const a = v[Math.floor(Math.random() * v.length)]; if (Math.random() < 0.6) G2.etat(a, 'poison', { dps: 35, duree: 60 }); else G2.etat(a, 'hebete', { duree: 20 }); }
      }
    },
  };

  function jouer(m) {
    fabriquer(); sauver();
    if (!MISSIONS.includes(m)) MISSIONS.push(m);
    G.at = AT;
    const inst = m.installer0 || (m.installer0 = m.installer);
    m.installer = function (G2) { inst.call(this, G2); hud(); };
    K.lancerMission(MISSIONS.indexOf(m));
  }

  // ------------------------------------------------------------------ écrans
  const entete = () => `<p class="petit at-fil">${AT.classe ? `<b>${esc(AT.classe.nom)}</b> · ${esc(AT.classe.maison)}` : ''}</p>`;
  function ecranCamp() {
    const s = lire(); const c = s && CLASSES.find((x) => x.id === s.id);
    const e = E.montrerEcran(`<h2>🎡 Vraies classes · avec les retours d'Aylic</h2>
      <p>Choisis ton camp, ta classe, tes spécialités, range tes roues, puis joue avec les <b>vrais sorts</b>. Rien n'est enregistré ni envoyé.</p>
      <div class="essai-tout"><b>🔥 Le cas le plus chargé, en un appui</b> (toutes les lignes à 50, donc le maximum de sorts à l'écran) :
        <div class="at-presets"><button data-pire="le-doc">Le Doc · 33 sorts, dont 19 dans Soigner</button><button data-pire="conteur">Conteur · 38 sorts sur 6 boutons</button></div></div>
      ${c ? `<button class="gros" id="rep">▶ Reprendre : ${esc(c.nom)}</button>` : ''}
      <div class="at-camps">${MAISONS.map(([n, ic, coul], i) => `<button class="at-camp" data-i="${i}" style="border-color:${coul}"><span>${ic}</span><b>${n}</b><small>${CLASSES.filter((x) => x.maison === n).length} classes</small></button>`).join('')}</div>
      <button class="gros gris" id="ret">Retour à l'accueil</button>`);
    e.querySelectorAll('.at-camp').forEach((b) => { b.onclick = () => ecranClasse(MAISONS[+b.dataset.i][0]); });
    if (c) e.querySelector('#rep').onclick = () => charger(c.id, true);
    e.querySelectorAll('[data-pire]').forEach((b) => { b.onclick = () => charger(b.dataset.pire, true, true); });
    e.querySelector('#ret').onclick = () => { location.href = location.pathname; };
  }
  function ecranClasse(maison) {
    const l = CLASSES.filter((c) => c.maison === maison);
    const e = E.montrerEcran(`<h2>${esc(maison)} · choisis ta classe</h2>
      <div class="grille-roles">${l.map((c) => `<button class="carte-role" data-id="${c.id}"><div class="cr-tete"><b>${esc(c.nom)}</b></div>
        <div class="cr-desc">${c.sorts} sorts${c.coups ? ` · ${c.coups} coups d'arme` : ''}${c.tir ? ' · tir' : ''}</div>
        <div class="cr-boutons">${FAMILLES.filter((f) => c.b[f]).map((f) => `<span>${bouton(f).ic} ${c.b[f]}</span>`).join('')}</div></button>`).join('')}</div>
      <button class="gros gris" id="ret">⬅ Changer de camp</button>`);
    e.querySelectorAll('.carte-role').forEach((b) => { b.onclick = () => charger(b.dataset.id, false); });
    e.querySelector('#ret').onclick = ecranCamp;
  }
  function charger(id, reprendre, pire) {
    E.montrerEcran('<p>Chargement de la classe...</p>');
    fetch(`classes/${id}.json?v=18`).then((r) => r.json()).then((C) => {
      AT.classe = C; const s = lire();
      if (pire) { AT.spe = {}; AT.roues = {}; AT.fav = {}; AT.fond = true; AT.arme = null; C.lignes.forEach((l) => { AT.spe[l.k] = 50; }); }
      else if (s && s.id === id) { AT.spe = s.spe || {}; AT.arme = s.arme; AT.fond = !!s.fond; AT.court = s.court || 'favori'; AT.roues = s.roues || {}; AT.fav = s.fav || {}; }
      else { AT.spe = {}; AT.roues = {}; AT.fav = {}; AT.fond = false; AT.arme = null; C.lignes.forEach((l) => { AT.spe[l.k] = 1; }); preset(1); }
      const armes = C.lignes.filter((l) => l.t === 'arme');
      if (!armes.find((l) => l.k === AT.arme)) AT.arme = armes.length ? armes.slice().sort((a, b) => (AT.spe[b.k] || 1) - (AT.spe[a.k] || 1))[0].k : null;
      if (reprendre) { fabriquer(); menu(); } else ecranSpe();
    }).catch(() => E.montrerEcran('<p>Impossible de charger cette classe. Vérifie ta connexion.</p><button class="gros gris" onclick="location.reload()">Recharger</button>'));
  }
  const TYPES = { magie: 'sorts', arme: 'arme', bouclier: 'bouclier', parade: 'défense', tir: 'tir', rien: 'pas jouée ici' };
  function ecranSpe() {
    const C = AT.classe; const B = budget();
    const armes = C.lignes.filter((l) => l.t === 'arme');
    const e = E.montrerEcran(`${entete()}<h2>Tes spécialités</h2>
      <p>Tu es niveau ${NIVEAU}. Tu as <b>${B} points</b> à répartir : monter une ligne coûte de plus en plus cher, donc tu ne peux pas tout avoir. Plus une ligne est haute, plus ses sorts sont forts.</p>
      <div class="at-presets"><button data-p="1">Une ligne à fond</button><button data-p="2">Deux lignes égales</button><button data-p="3">Trois lignes égales</button></div>
      <div id="at-lignes">${C.lignes.map((l) => `<div class="at-ligne" data-k="${esc(l.k)}"><div class="at-l1"><b>${esc(l.n)}</b><small>${TYPES[l.t]}</small><span class="v"></span></div><input type="range" min="1" max="50" step="1"><div class="at-l2"></div></div>`).join('')}</div>
      <div class="at-total" id="at-total"></div>
      <label class="at-coche"><input type="checkbox" id="fond" ${AT.fond ? 'checked' : ''}> Tout à 50, sans limite (comme le jeu d'Aylic aujourd'hui)</label>
      ${armes.length > 1 ? `<label class="q">Arme en main</label><div class="at-presets" id="at-armes">${armes.map((l) => `<button data-a="${esc(l.k)}">${esc(l.n)}</button>`).join('')}</div>` : ''}
      <div class="ligne-boutons"><button class="gros" id="ok">Ranger mes roues ➜</button><button class="gros gris" id="ret">⬅ Classe</button></div>`);
    const maj = () => {
      const dep = depense();
      e.querySelectorAll('.at-ligne').forEach((d) => {
        const k = d.dataset.k, v = niv(k); const inp = d.querySelector('input');
        inp.value = v; inp.disabled = AT.fond;
        d.querySelector('.v').textContent = v;
        const ns = C.sorts.filter((s) => s.l === k && s.r.some((r) => r[0] <= v)).length, tot = C.sorts.filter((s) => s.l === k).length;
        const nc = C.coups.filter((s) => s.arme === k && s.r.some((r) => r[0] <= v)).length, totc = C.coups.filter((s) => s.arme === k).length;
        d.querySelector('.at-l2').textContent = `${AT.fond ? '' : cout(v) + ' pts · '}${tot ? `${ns} sorts sur ${tot}` : ''}${totc ? `${tot ? ' · ' : ''}${nc} coups sur ${totc}` : ''}${!tot && !totc ? 'aide à la défense ou non jouée dans ce test' : ''}`;
      });
      e.querySelector('#at-total').innerHTML = AT.fond ? 'Sans limite : toutes les lignes à 50.' : `Points utilisés : <b>${dep}</b> sur ${B} · reste <b>${B - dep}</b>`;
      e.querySelectorAll('#at-armes button').forEach((b) => b.classList.toggle('on', b.dataset.a === AT.arme));
    };
    e.querySelectorAll('.at-ligne input').forEach((inp) => {
      inp.addEventListener('input', () => {
        const k = inp.closest('.at-ligne').dataset.k; let v = +inp.value;
        const autres = depense() - cout(AT.spe[k] || 1);
        while (v > 1 && autres + cout(v) > B) v--;
        AT.spe[k] = v; maj();
      });
    });
    e.querySelectorAll('[data-p]').forEach((b) => { b.onclick = () => { AT.fond = false; e.querySelector('#fond').checked = false; preset(+b.dataset.p); maj(); }; });
    e.querySelectorAll('[data-a]').forEach((b) => { b.onclick = () => { AT.arme = b.dataset.a; maj(); }; });
    e.querySelector('#fond').onchange = (ev) => { AT.fond = ev.target.checked; maj(); };
    e.querySelector('#ok').onclick = () => { fabriquer(); sauver(); ecranRoues(false); };
    e.querySelector('#ret').onclick = () => ecranClasse(C.maison);
    maj();
  }
  function ecranRoues(garder) {
    const meta = (s) => `${s.temps ? `incantation ${s.temps} s` : 'instantané'}${s.rech && !s.gr ? ` · recharge ${s.rech} s` : ''}${s.rangs > 1 ? ` · rang ${s.rang} sur ${s.rangs}` : ''} · ${esc(s.ligne)} ${s.niv}`;
    const ligne = (s, b) => `<div class="at-sort${AT.roues[b].a1.includes(s.id) ? ' a1' : ''}" data-id="${s.id}" data-b="${b}"><button class="at-fav${AT.fav[b] === s.id ? ' on' : ''}" title="Favori">★</button>
      <div class="at-txt"><b>${s.ic} ${esc(s.nom)}</b><span>${esc(s.desc)}</span><small>${meta(s)}</small>${s.note ? `<small class="note">${esc(s.note)}</small>` : ''}</div>
      <button class="at-rang">${AT.roues[b].a1.includes(s.id) ? '1er anneau' : 'Réserve'}</button></div>`;
    const bloc = (b) => { const R = AT.roues[b]; const l = [...R.a1, ...R.a2].map((i) => SORT[i]); if (!l.length) return ''; const B = bouton(b);
      return `<div class="at-famille" style="border-color:${B.coul}"><h3><span style="background:${B.coul}">${B.ic}</span> ${B.nom} <small>${R.a1.length} sur le 1er anneau${R.a2.length ? `, ${R.a2.length} en réserve` : ''}</small></h3>${l.map((s) => ligne(s, b)).join('')}</div>`; };
    const hors = (titre, l, txt) => (l.length ? `<div class="at-famille hors"><h3>${titre} <small>${txt}</small></h3>${l.map((s) => `<div class="at-sort"><div class="at-txt"><b>${s.ic} ${esc(s.nom)}</b><span>${esc(s.desc)}</span>${s.note ? `<small class="note">${esc(s.note)}</small>` : ''}</div></div>`).join('')}</div>` : '');
    const haut = garder ? document.getElementById('ecran').scrollTop : 0;
    const e = E.montrerEcran(`${entete()}<h2>Tes roues</h2>
      <p>Un bouton par sort du jeu, toujours au <b>meilleur rang</b> que tu as appris. Le <b>1er anneau</b> a 5 places au plus, le reste va en <b>réserve</b> (2e anneau, jouable aussi en combat). Touche « 1er anneau / Réserve » pour déplacer, ★ pour le favori (appui court sur le bouton).</p>
      ${FAMILLES.map(bloc).join('')}
      ${hors('⚡ Opportunités', AT.coups, 'coups qui s\'ouvrent seulement au bon moment, sur la carte orange')}
      ${hors('🕊️ Résurrections', AT.rez, 'hors de la roue : petits boutons à côté du nom d\'un allié mort, ou en touchant son corps')}
      ${hors('✨ Buffs longs', AT.longs, 'hors de la roue : rond à côté de la liste du groupe')}
      ${hors('🐾 Familier', AT.fams, 'hors de la roue : rond à côté de la liste du groupe')}
      ${hors('🤺 Techniques', AT.tech, 'sur l\'anneau du joystick')}
      <div class="ligne-boutons"><button class="gros" id="ok">Jouer ➜</button><button class="gros gris" id="ret">⬅ Spécialités</button></div>`);
    e.scrollTop = haut;
    e.querySelectorAll('.at-rang').forEach((bt) => { bt.onclick = () => {
      const d = bt.closest('.at-sort'), id = d.dataset.id, R = AT.roues[d.dataset.b];
      if (R.a1.includes(id)) { R.a1 = R.a1.filter((i) => i !== id); R.a2.unshift(id); }
      else if (R.a1.length >= 5) { alert('Le 1er anneau a déjà 5 sorts. Mets-en un en réserve d\'abord.'); return; }
      else { R.a2 = R.a2.filter((i) => i !== id); R.a1.push(id); }
      sauver(); ecranRoues(true);
    }; });
    e.querySelectorAll('.at-fav').forEach((bt) => { bt.onclick = () => { const d = bt.closest('.at-sort'); AT.fav[d.dataset.b] = d.dataset.id; sauver(); ecranRoues(true); }; });
    e.querySelector('#ok').onclick = () => { sauver(); document.getElementById('ecran').scrollTop = 0; menu(); };
    e.querySelector('#ret').onclick = () => { document.getElementById('ecran').scrollTop = 0; ecranSpe(); };
  }
  function menu() {
    G.at = null;
    const box = document.getElementById('at-hud'); if (box) box.remove();
    const C = AT.classe;
    const spes = C.lignes.filter((l) => niv(l.k) > 1).map((l) => `${esc(l.n)} ${niv(l.k)}`).join(' · ');
    const e = E.montrerEcran(`${entete()}<h2>Prêt à jouer</h2>
      <p class="petit">${spes || 'Aucune spécialité montée'}${AT.arme ? ` · arme : ${esc(C.lignes.find((l) => l.k === AT.arme).n)}` : ''}</p>
      <div class="ligne-boutons"><button class="gros" id="m1">🎯 Mannequins</button><button class="gros" id="m2">⚔️ Combat de groupe</button></div>
      <label class="q">Appui court sur un bouton</label>
      <div class="at-presets" id="court"><button data-c="favori">★ Mon favori (réglage de base)</button><button data-c="dernier">Dernier sort utilisé (proposition d'Aylic)</button></div>
      <p class="petit">Essaie les deux et compare. Avec le favori, garde le doigt 1 s sur un sort de la roue pour le changer.</p>
      <div class="ligne-boutons"><button class="gros gris" id="r">Mes roues</button><button class="gros gris" id="s">Mes spécialités</button><button class="gros gris" id="c">Changer de classe</button></div>
      <details class="at-quoi"><summary>Ce que ce test contient, et ce qu'il ne fait pas</summary><ul class="nouveau-liste">${QUOI.map((t) => `<li>${t}</li>`).join('')}</ul></details>`);
    const majC = () => e.querySelectorAll('#court button').forEach((b) => b.classList.toggle('on', b.dataset.c === AT.court));
    e.querySelectorAll('#court button').forEach((b) => { b.onclick = () => { AT.court = b.dataset.c; sauver(); majC(); }; });
    majC();
    e.querySelector('#m1').onclick = () => jouer(MANNEQUINS);
    e.querySelector('#m2').onclick = () => jouer(COMBAT);
    e.querySelector('#r').onclick = () => ecranRoues(false); e.querySelector('#s').onclick = ecranSpe; e.querySelector('#c').onclick = ecranCamp;
  }
  const QUOI = [
    'Un bouton par sort du jeu. Seuls les rangs d\'un même sort se remplacent (retour d\'Aylic n°1).',
    'Réserve sur un 2e anneau du même éventail, jouable en combat (n°2).',
    'Points de spécialité limités, ou tout à 50 pour comparer (n°3).',
    'Résurrections hors de la roue (règle d\'Emmanuel) : un mini-bouton par résurrection à côté du nom de l\'allié mort, du plus faible au plus fort ; toucher un corps au sol donne le même choix.',
    'Places vides réservées aux 2 potions, pas d\'atouts (n°4).',
    'Ronds Buffs et Familier. Hors zone de combat (Mannequins) : un appui pose tout. En zone de combat (Combat de groupe) : les buffs partent un par un avec leur incantation, bouger arrête (n°5, avec la règle d\'Emmanuel).',
    '7 familles de boutons, plus Tir pour les classes de tir (n°6 et n°9).',
    'Carte Opportunité à place fixe : la plus récente dessus, les autres dans son éventail (n°7).',
    'Cibler : appui court = suivant (30 m), appui long = verrouiller (15 m), caméra derrière toi (n°8).',
    'Bouton Saut à côté de Cibler et Sprint (n°10).',
    'Appui court : favori par défaut, « dernier utilisé » en option pour comparer (n°12).',
    'PAS dans ce test : mana et endurance, vrais noms des coups d\'arme (provisoires), vrais dégâts des armes et des tirs (provisoires), portées (28 à 36 m par défaut).',
    'SIMPLIFIÉ : les buffs et les affaiblissements ont un effet unique (dégâts +20 % ou -15 %), un seul familier pour toutes les classes. C\'est écrit dans la carte de chaque sort concerné.',
  ];

  AT.menu = menu;
  AT.demarrer = (pire) => { AT.mode = true; document.documentElement.classList.add('fw'); if (pire && CLASSES.find((c) => c.id === pire)) charger(pire, true, true); else ecranCamp(); };
  return AT;
}
