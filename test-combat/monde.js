// Le monde en blocs : sol quadrillé (1 case = 1 m), décor, personnages en boîtes, zones au sol, caméra.
import * as THREE from './three.module.js';

export const M = {};

export function initMonde(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight, false);
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#8fb4d9');
  scene.fog = new THREE.Fog('#8fb4d9', 45, 95);
  const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 200);

  scene.add(new THREE.HemisphereLight('#ffffff', '#55603f', 1.6));
  const soleil = new THREE.DirectionalLight('#ffffff', 1.6);
  soleil.position.set(12, 25, 8);
  scene.add(soleil);

  // Sol : tuile de 5 m, trait fin chaque mètre, trait fort tous les 5 m
  const c = document.createElement('canvas');
  c.width = c.height = 320;
  const g = c.getContext('2d');
  g.fillStyle = '#7d9561'; g.fillRect(0, 0, 320, 320);
  g.strokeStyle = 'rgba(0,0,0,.13)'; g.lineWidth = 2;
  for (let i = 1; i < 5; i++) { g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, 320); g.moveTo(0, i * 64); g.lineTo(320, i * 64); g.stroke(); }
  g.strokeStyle = 'rgba(0,0,0,.32)'; g.lineWidth = 4; g.strokeRect(0, 0, 320, 320);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(24, 24);
  tex.anisotropy = 4;
  tex.colorSpace = THREE.SRGBColorSpace;
  const sol = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshLambertMaterial({ map: tex }));
  sol.rotation.x = -Math.PI / 2;
  sol.name = 'sol';
  scene.add(sol);

  // Décor en blocs (graine fixe : même décor pour tout le monde)
  let graine = 7;
  const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
  const boite = (x, z, w, h, d, coul) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), new THREE.MeshLambertMaterial({ color: coul }));
    m.position.set(x, h / 2, z);
    scene.add(m);
    return m;
  };
  for (let i = -40; i <= 40; i += 4) {
    boite(i, -42, 4, 2 + alea() * 2, 1.5, '#8a8173');
    boite(i, 42, 4, 2 + alea() * 2, 1.5, '#8a8173');
    boite(-42, i, 1.5, 2 + alea() * 2, 4, '#8a8173');
    boite(42, i, 1.5, 2 + alea() * 2, 4, '#8a8173');
  }
  for (let i = 0; i < 26; i++) {
    const a = alea() * Math.PI * 2, r = 22 + alea() * 16;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (alea() < 0.6) { boite(x, z, 0.7, 2, 0.7, '#6b4a2b'); boite(x, z, 2.6, 2.2, 2.6, '#3f7a3a').position.y = 3; }
    else boite(x, z, 1.5 + alea() * 2, 0.8 + alea() * 1.5, 1.5 + alea() * 2, '#8d8f93');
  }
  // Quelques repères proches (piliers) pour sentir la rotation
  [[-9, -6], [9, -6], [-12, 8], [12, 8]].forEach(([x, z]) => boite(x, z, 1.2, 3.5, 1.2, '#a58d6a'));

  Object.assign(M, { THREE, renderer, scene, camera, sol, cam: { yaw: 0, pitch: 0.72, dist: 15, min: 5, max: 42 }, ray: new THREE.Raycaster() });
  addEventListener('resize', redimensionner);
  return M;
}

export function redimensionner() {
  M.renderer.setSize(innerWidth, innerHeight, false);
  M.camera.aspect = innerWidth / innerHeight;
  M.camera.updateProjectionMatrix();
}

export function majCamera(centre) {
  const { yaw, pitch, dist } = M.cam;
  M.camera.position.set(
    centre.x + Math.sin(yaw) * Math.cos(pitch) * dist,
    centre.y + 1 + Math.sin(pitch) * dist,
    centre.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  M.camera.lookAt(centre.x, centre.y + 1, centre.z);
}

// ---------- Personnages en boîtes ----------
export function creerCorps({ coul, taille = 1, tete = '#f0d0b0', forme = 'humain' }) {
  const g = new THREE.Group();
  const mat = new THREE.MeshLambertMaterial({ color: coul });
  if (forme === 'loup') {
    const corps = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 1.2), mat); corps.position.y = 0.6; g.add(corps);
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.45, 0.5), mat); t.position.set(0, 0.95, 0.75); g.add(t);
    [[-.2, -.4], [.2, -.4], [-.2, .4], [.2, .4]].forEach(([x, z]) => { const p = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.35, 0.15), mat); p.position.set(x, 0.18, z); g.add(p); });
  } else if (forme === 'mannequin') {
    const pied = new THREE.Mesh(new THREE.BoxGeometry(0.25, 1.6, 0.25), new THREE.MeshLambertMaterial({ color: '#7a5a3a' })); pied.position.y = 0.8; g.add(pied);
    const bras = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.2, 0.2), new THREE.MeshLambertMaterial({ color: '#7a5a3a' })); bras.position.y = 1.3; g.add(bras);
    const sac = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.6, 0.6), new THREE.MeshLambertMaterial({ color: '#d8c79a' })); sac.position.y = 1.85; g.add(sac);
  } else {
    const corps = new THREE.Mesh(new THREE.BoxGeometry(0.8 * taille, 1.25 * taille, 0.5 * taille), mat);
    corps.position.y = 0.95 * taille; g.add(corps);
    const t = new THREE.Mesh(new THREE.BoxGeometry(0.5 * taille, 0.5 * taille, 0.5 * taille), new THREE.MeshLambertMaterial({ color: tete }));
    t.position.y = 1.85 * taille; g.add(t);
    // nez = sens du regard
    const nez = new THREE.Mesh(new THREE.BoxGeometry(0.16 * taille, 0.16 * taille, 0.25 * taille), new THREE.MeshLambertMaterial({ color: '#222' }));
    nez.position.set(0, 1.85 * taille, 0.32 * taille); g.add(nez);
    const jambes = new THREE.Mesh(new THREE.BoxGeometry(0.6 * taille, 0.35 * taille, 0.4 * taille), new THREE.MeshLambertMaterial({ color: '#3a3a44' }));
    jambes.position.y = 0.17 * taille; g.add(jambes);
  }
  // zone de toucher plus large que le corps (plus facile à viser au doigt)
  const touche = new THREE.Mesh(new THREE.CylinderGeometry(0.9 * taille, 0.9 * taille, 2.4 * taille, 8), new THREE.MeshBasicMaterial({ visible: false }));
  touche.position.y = 1.2 * taille; touche.name = 'touche'; g.add(touche);
  M.scene.add(g);
  return g;
}

// ---------- Zones au sol ----------
const matZone = (coul, op) => new THREE.MeshBasicMaterial({ color: coul, transparent: true, opacity: op, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 });

export class ZoneSol {
  constructor(coul = '#ffffff', { remplir = false } = {}) {
    this.g = new THREE.Group();
    this.fond = new THREE.Mesh(new THREE.CircleGeometry(1, 72), matZone(coul, 0.22));
    this.bord = new THREE.Mesh(new THREE.RingGeometry(0.955, 1, 72), matZone(coul, 0.95));
    this.pulse = new THREE.Mesh(new THREE.RingGeometry(0.9, 1, 72), matZone(coul, 0.5));
    this.plein = new THREE.Mesh(new THREE.CircleGeometry(1, 72), matZone(coul, 0.45));
    [this.fond, this.bord, this.pulse, this.plein].forEach((m) => { m.rotation.x = -Math.PI / 2; m.renderOrder = 2; this.g.add(m); });
    this.fond.position.y = 0.03; this.bord.position.y = 0.05; this.pulse.position.y = 0.04; this.plein.position.y = 0.045;
    this.plein.visible = remplir;
    this.g.visible = false;
    M.scene.add(this.g);
  }
  couleur(c) { [this.fond, this.bord, this.pulse, this.plein].forEach((m) => m.material.color.set(c)); return this; }
  montrer(x, z, rayon, progres = null) {
    this.g.visible = true;
    this.g.position.set(x, 0, z);
    this.g.scale.set(rayon, 1, rayon);
    const p = (performance.now() / 700) % 1;
    this.pulse.scale.set(0.3 + p * 0.7, 0.3 + p * 0.7, 1);
    this.pulse.material.opacity = 0.5 * (1 - p);
    if (progres !== null) { this.plein.visible = true; const s = Math.max(0.001, progres); this.plein.scale.set(s, s, 1); }
    return this;
  }
  cacher() { this.g.visible = false; }
  retirer() { M.scene.remove(this.g); }
}

export class LigneSol {
  constructor(coul = '#ffffff') {
    this.m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), matZone(coul, 0.7));
    this.m.rotation.x = -Math.PI / 2; this.m.renderOrder = 3; this.m.visible = false;
    this.pointe = new THREE.Mesh(new THREE.CircleGeometry(0.5, 3), matZone(coul, 0.9));
    this.pointe.rotation.x = -Math.PI / 2; this.pointe.renderOrder = 3; this.pointe.visible = false;
    M.scene.add(this.m); M.scene.add(this.pointe);
  }
  couleur(c) { this.m.material.color.set(c); this.pointe.material.color.set(c); return this; }
  montrer(a, b, largeur = 0.3) {
    const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz);
    this.m.visible = this.pointe.visible = d > 0.5;
    this.m.position.set((a.x + b.x) / 2, 0.06, (a.z + b.z) / 2);
    this.m.scale.set(largeur, Math.max(0.01, d - 0.6), 1);
    this.m.rotation.set(-Math.PI / 2, 0, Math.atan2(dx, dz) + Math.PI);
    this.pointe.position.set(b.x - dx / d * 0.9, 0.065, b.z - dz / d * 0.9);
    this.pointe.rotation.set(-Math.PI / 2, 0, Math.atan2(dx, dz) - Math.PI / 2);
  }
  cacher() { this.m.visible = this.pointe.visible = false; }
}

export class RectSol {
  // rectangle au sol (attaque en ligne de l'ennemi)
  constructor(coul = '#ff3030') {
    this.g = new THREE.Group();
    this.fond = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), matZone(coul, 0.22));
    this.plein = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), matZone(coul, 0.5));
    const bordGeo = new THREE.EdgesGeometry(new THREE.PlaneGeometry(1, 1));
    this.bord = new THREE.LineSegments(bordGeo, new THREE.LineBasicMaterial({ color: coul }));
    [this.fond, this.plein, this.bord].forEach((m) => { m.rotation.x = -Math.PI / 2; this.g.add(m); });
    this.fond.position.y = 0.03; this.plein.position.y = 0.04; this.bord.position.y = 0.05;
    this.g.visible = false;
    M.scene.add(this.g);
  }
  montrer(x, z, angle, longueur, largeur, progres) {
    this.g.visible = true;
    this.g.position.set(x, 0, z);
    this.g.rotation.y = angle;
    this.g.scale.set(largeur, 1, longueur);
    this.plein.scale.set(1, Math.max(0.001, progres), 1);
  }
  cacher() { this.g.visible = false; }
  retirer() { M.scene.remove(this.g); }
}

// ---------- Outils ----------
export function projeter(v, hauteur = 0) {
  const p = new THREE.Vector3(v.x, v.y + hauteur, v.z).project(M.camera);
  return { x: (p.x + 1) / 2 * innerWidth, y: (1 - p.y) / 2 * innerHeight, devant: p.z < 1 };
}

export function viser(x, y, objets) {
  M.ray.setFromCamera({ x: x / innerWidth * 2 - 1, y: -(y / innerHeight) * 2 + 1 }, M.camera);
  const hits = M.ray.intersectObjects(objets, true);
  return hits.length ? hits[0] : null;
}

export function rendre() { M.renderer.render(M.scene, M.camera); }
