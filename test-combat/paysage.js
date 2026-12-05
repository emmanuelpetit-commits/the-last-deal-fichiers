// Paysage forcé : certains navigateurs (Facebook, Messenger, Instagram) bloquent la rotation de l'écran.
// Si le téléphone reste en portrait, on tourne tout le jeu de 90° et on traduit les coordonnées
// (doigts, tailles d'écran, positions des éléments) pour que le reste du code ne voie aucune différence.
(() => {
  const tactile = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
  const de = document.documentElement;
  const W = () => de.clientWidth, Hh = () => de.clientHeight;   // vraie taille, jamais retournée
  let force = false;
  const proto = Object.getOwnPropertyDescriptor;
  const iw = proto(window, 'innerWidth') || proto(Window.prototype, 'innerWidth');
  const ih = proto(window, 'innerHeight') || proto(Window.prototype, 'innerHeight');
  const vraiW = () => iw.get.call(window), vraiH = () => ih.get.call(window);
  Object.defineProperty(window, 'innerWidth', { configurable: true, get: () => (force ? vraiH() : vraiW()) });
  Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => (force ? vraiW() : vraiH()) });

  // écran réel -> jeu : gx = sy ; gy = W - sx     jeu -> écran réel : sx = W - gy ; sy = gx
  const versJeu = (sx, sy) => [sy, vraiW() - sx];
  const versEcran = (gx, gy) => [vraiW() - gy, gx];

  const gbcr = Element.prototype.getBoundingClientRect;
  Element.prototype.getBoundingClientRect = function () {
    const r = gbcr.call(this);
    if (!force) return r;
    return new DOMRect(r.top, vraiW() - r.right, r.height, r.width);
  };
  const efp = Document.prototype.elementFromPoint;
  Document.prototype.elementFromPoint = function (x, y) { if (!force) return efp.call(this, x, y); const [sx, sy] = versEcran(x, y); return efp.call(this, sx, sy); };

  const corriger = (e) => {
    if (!force || e.__paysage) return;
    const [gx, gy] = versJeu(e.clientX, e.clientY);
    try {
      Object.defineProperty(e, '__paysage', { value: true });
      for (const [k, v] of [['clientX', gx], ['clientY', gy], ['x', gx], ['y', gy], ['pageX', gx], ['pageY', gy]]) Object.defineProperty(e, k, { value: v });
    } catch (err) {}
  };
  for (const t of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'click', 'mousedown', 'mouseup', 'mousemove'])
    window.addEventListener(t, corriger, { capture: true, passive: true });

  // défilement au doigt des écrans de texte (le défilement natif ne suit pas la rotation)
  let glisse = null;
  const defilable = (el) => { for (let e = el; e && e !== document.body; e = e.parentElement) { const st = getComputedStyle(e); if (/(auto|scroll)/.test(st.overflowY) && e.scrollHeight > e.clientHeight + 2) return e; } return null; };
  window.addEventListener('pointerdown', (e) => { if (!force) return; const el = defilable(e.target); glisse = el ? { el, y: e.clientY, id: e.pointerId, v: 0, t: performance.now() } : null; }, true);
  window.addEventListener('pointermove', (e) => { if (!force || !glisse || e.pointerId !== glisse.id) return; const dy = e.clientY - glisse.y, now = performance.now(); glisse.el.scrollTop -= dy; glisse.v = -dy / Math.max(1, now - glisse.t); glisse.y = e.clientY; glisse.t = now; }, true);
  const lacher = (e) => { if (!glisse || e.pointerId !== glisse.id) return; const { el } = glisse; let v = glisse.v * 16; glisse = null;
    const elan = () => { if (Math.abs(v) < 0.5) return; el.scrollTop += v; v *= 0.93; requestAnimationFrame(elan); }; requestAnimationFrame(elan); };
  window.addEventListener('pointerup', lacher, true); window.addEventListener('pointercancel', lacher, true);

  function maj() {
    const avant = force;
    force = tactile && Hh() > W();
    de.classList.toggle('paysage-force', force);
    if (force) { de.style.setProperty('--gw', Hh() + 'px'); de.style.setProperty('--gh', W() + 'px'); de.style.setProperty('--sw', W() + 'px'); }
    if (avant !== force) window.dispatchEvent(new Event('resize'));
  }
  window.__paysage = { maj, actif: () => force };
  maj();
  window.addEventListener('resize', () => { const a = force; maj(); }, true);
  window.addEventListener('orientationchange', () => setTimeout(maj, 300));
})();
