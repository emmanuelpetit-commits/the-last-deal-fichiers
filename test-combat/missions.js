// Les missions du test. Chaque mission : installer (place le monde), maj (chaque image), ev (événements du jeu).
// G = l'objet du jeu (voir jeu.js). G.reussir() / G.echouer(raison) terminent la mission.

const ALLIES = [
  { nom: 'Ana', coul: '#3a8fd9', x: -3, z: 2.5 },
  { nom: 'Bob', coul: '#d9a33a', x: 0, z: 4 },
  { nom: 'Cid', coul: '#9a5ad9', x: 3, z: 2.5 },
];
const melanger = (a) => a.map((v) => [Math.random(), v]).sort((p, q) => p[0] - q[0]).map((p) => p[1]);
const groupe = (G, vies = [100, 100, 100]) => ALLIES.map((a, i) => G.ajouter({ ...a, camp: 'allie', vie: vies[i] }));

export const MISSIONS = [
  // ------------------------------------------------------------------ 0
  {
    cle: 'tuto', titre: 'Tutoriel',
    briefing: `<p>On apprend les gestes de base. Suis le texte en haut à droite, étape par étape.</p>
      <p>À gauche : le <b>joystick</b> pour marcher. À droite : tes <b>boutons de sorts</b>, rangés par effet (Soigner, Protéger, Frapper...).</p>
`,
    installer(G) {
      G.ajouter({ nom: 'Mannequin', camp: 'ennemi', forme: 'mannequin', x: 0, z: -17, vie: 999, regen: true });
      G.drapeau(0, -10);
      this.etape = 0; this.debutEtape = G.t; this.rot0 = G.stats.rotation; this.zIn = this.zOut = false;
      this.etapes = [
        { txt: 'Marche jusqu\'au <b>cercle jaune</b> avec le joystick (en bas à gauche).', montre: '#joystick' },
        { txt: 'Fais <b>glisser ton doigt sur le décor</b> pour tourner la caméra autour de toi. Fais au moins un demi-tour.' },
        { txt: '<b>Pince l\'écran</b> avec deux doigts pour zoomer, puis dézoomer. (Ordinateur : molette, ou les boutons + et −.)', montre: '#zoom' },
        { txt: '<b>Touche le mannequin</b> pour le cibler (cercle jaune sous lui).' },
        { txt: 'Appuie sur <b>FRAPPER</b> (rouge), <b>garde le doigt</b>, glisse jusqu\'à <b>Trait de feu 🔥</b>, lâche.', montre: '[data-zone="btn:frapper"]' },
        { txt: 'Maintenant <b>touche juste FRAPPER</b>, sans glisser. Ça lance son sort <b>favori ★</b>.', montre: '[data-zone="btn:frapper"]' },
        { txt: 'Change un favori : ouvre une roue et <b>garde le doigt immobile 1 seconde</b> sur un sort, jusqu\'à l\'étoile ★.' },
        { txt: 'Touche <b>ton nom (Toi)</b> en haut à gauche pour te cibler, puis lance <b>Petit soin 🩹</b> (bouton Soigner).', montre: '#groupe' },
      ];
      G.objectif(this.etapes[0].txt, this.etapes[0].montre);
    },
    suivante(G) {
      this.etape++;
      G.emit('tuto_etape', { n: this.etape, duree: +(G.t - this.debutEtape).toFixed(1) });
      this.debutEtape = G.t; this.rot0 = G.stats.rotation;
      if (this.etape >= this.etapes.length) { G.retirerDrapeau(); return G.reussir(); }
      G.msg('Bien !', 'bien');
      G.objectif(this.etapes[this.etape].txt, this.etapes[this.etape].montre);
      if (this.etape === 1) G.retirerDrapeau();
    },
    maj(G) {
      if (this.etape === 0 && G.dist(G.joueur, { x: 0, z: -10 }) < 1.6) this.suivante(G);
      else if (this.etape === 1 && G.stats.rotation - this.rot0 > Math.PI) this.suivante(G);
    },
    ev(G, type, d) {
      const e = this.etape;
      if (e === 2 && type === 'zoom') { if (d.sens > 0) this.zIn = true; else this.zOut = true; if (this.zIn && this.zOut) this.suivante(G); }
      if (e === 3 && type === 'cible' && d.nom === 'Mannequin') this.suivante(G);
      if (e === 4 && type === 'sort' && d.id === 'trait' && d.via === 'roue') this.suivante(G);
      if (e === 5 && type === 'sort' && d.via === 'favori') this.suivante(G);
      if (e === 6 && type === 'favori_regle') this.suivante(G);
      if (e === 7 && type === 'sort' && d.id === 'petit_soin' && d.cible === 'Toi') this.suivante(G);
    },
  },
  // ------------------------------------------------------------------ 1
  {
    cle: 'soin', titre: 'Soigner le plus blessé',
    briefing: `<p>Trois alliés sont blessés. <b>Soigne d'abord celui qui a le moins de vie</b>, et remonte-le au-dessus de 80 %.</p>`,
    installer(G) {
      const vies = melanger([72, 34, 86]);
      const g = groupe(G, vies);
      this.bas = g[vies.indexOf(34)];
      this.premier = null;
      G.ajouter({ nom: 'Mannequin', camp: 'ennemi', forme: 'mannequin', x: 0, z: -14, vie: 999, regen: true });
      G.objectif('Soigne en premier l\'allié qui a <b>le moins de vie</b>, jusqu\'à plus de 80 %.');
    },
    ev(G, type, d) {
      if (type === 'sort' && /soin/.test(d.id) && this.premier === null) {
        this.premier = d.cible;
        G.detail('premier_soigne', d.cible);
        G.detail('bon_du_premier_coup', d.cible === this.bas.nom || d.id === 'soin_groupe');
      }
    },
    maj(G) {
      if (this.bas.vie >= this.bas.vieMax * 0.8) G.reussir();
    },
  },
  // ------------------------------------------------------------------ 2
  {
    cle: 'poison', titre: 'Enlever le poison',
    briefing: `<p>Un allié vient d'être <b>empoisonné</b>. Le poison lui retire de la vie chaque seconde.</p><p><b>Enlève le poison</b> avant qu'il ne meure.</p>`,
    installer(G) {
      const g = groupe(G, [100, 100, 100]);
      this.v = g[Math.floor(Math.random() * 3)];
      this.v.vie = 55;
      G.etat(this.v, 'poison', { dps: 2.5, duree: 999 });
      G.objectif('Un allié est <b>empoisonné</b>. Trouve-le et <b>enlève le poison</b> avant qu\'il ne meure.');
    },
    ev(G, type, d) {
      if (type === 'sort' && d.id === 'contrepoison' && d.cible === this.v.nom) { G.detail('methode', d.via); G.reussir(); }
      if (type === 'mort' && d.nom === this.v.nom) G.echouer(`${this.v.nom} est mort du poison.`);
    },
  },
  // ------------------------------------------------------------------ 3
  {
    cle: 'mez', titre: 'Endormir deux gardes',
    briefing: `<p>Deux gardes sont plus loin. S'ils te voient (à moins de 7 m), ils attaquent.</p>
      <p><b>Endors-les tous les deux d'un seul sort</b> : roue <b>Entraver</b>, sort <b>Hébéter en zone</b>. Avant de lâcher, regarde le cercle au sol.</p>`,
    installer(G) {
      groupe(G);
      this.gardes = [G.ajouter({ nom: 'Garde 1', camp: 'ennemi', coul: '#b03030', x: -1.6, z: -15, vie: 80, ia: 'garde', degats: 6 }),
        G.ajouter({ nom: 'Garde 2', camp: 'ennemi', coul: '#b03030', x: 1.6, z: -15.5, vie: 80, ia: 'garde', degats: 6 })];
      this.gardes.forEach((g) => { g.face = Math.PI; });
      G.objectif('Endors <b>les deux gardes</b> avec <b>Hébéter en zone</b> (Entraver), sans te faire repérer.');
      this.sorts = [];
    },
    ev(G, type, d) {
      if (type === 'sort' && d.b === 'entraver') this.sorts.push(d.id);
      if (type === 'aggro') G.echouer('Un garde t\'a repéré ou a pris un coup.');
    },
    maj(G) {
      if (this.gardes.every((g) => g.etats.hebete)) { G.detail('sorts', this.sorts); G.detail('un_seul_sort', this.sorts.length === 1); G.reussir(); }
    },
  },
  // ------------------------------------------------------------------ 4
  {
    cle: 'interrompre', titre: 'Couper le mage',
    briefing: `<p>Un mage ennemi va lancer une boule de feu sur Ana. Sa <b>barre d'incantation orange</b> s'affiche au-dessus de lui.</p>
      <p><b>Interromps-le avant la fin de la barre.</b> Indice : il faut un sort instantané (petit <b>0</b> jaune).</p>`,
    installer(G) {
      groupe(G);
      this.mage = G.ajouter({ nom: 'Mage', camp: 'ennemi', coul: '#d04a1a', x: 0, z: -13, vie: 90, ia: 'mage', periode: 3, duree: 4, degats: 34,
        choisir: (G2) => G2.unites.find((u) => u.nom === 'Ana') });
      G.cibler(null);
      G.objectif('Le mage incante sur Ana. <b>Interromps-le</b> avant la fin de sa barre.');
    },
    ev(G, type, d) {
      if (type === 'incant_ennemi') this.debut = G.t;
      if (type === 'interrompu' && d.nom === 'Mage') { G.detail('par', d.par); G.detail('reaction_s', +(G.t - (this.debut ?? G.t)).toFixed(2)); G.reussir(); }
      if (type === 'mort' && d.nom === 'Ana') G.echouer('Ana est morte.');
      if (type === 'mort' && d.nom === 'Mage') { G.detail('par', 'tue'); G.reussir(); }
    },
  },
  // ------------------------------------------------------------------ 5
  {
    cle: 'riposte', titre: 'Parer et riposter',
    briefing: `<p>Une brute t'attaque. Quand tu <b>pares</b> son coup, un gros bouton <b>RIPOSTE</b> apparaît quelques instants : <b>touche-le</b>.</p>
      <p>Après une riposte, <b>ENCHAÎNER</b> apparaît : attends que l'anneau jaune arrive au bord du bouton (il devient vert), puis touche.</p>`,
    installer(G) {
      this.brute = G.ajouter({ nom: 'Brute', camp: 'ennemi', coul: '#7a2a2a', x: 0, z: -2.4, vie: 400, taille: 1.25 });
      this.n = 0; this.ripostes = 0; this.prochain = G.t + 2;
      this.motif = [0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1];
      G.cibler(this.brute);
      G.objectif('Réussis <b>2 ripostes</b> (touche RIPOSTE quand il apparaît).');
    },
    maj(G) {
      const b = this.brute;
      G.tourner(b, G.joueur);
      if (G.t < this.prochain || b.etats.etourdi || this.ripostes >= 2) return;
      this.prochain = G.t + 3.2;
      const pare = this.motif[this.n++ % this.motif.length];
      G.animerCoup(b);
      if (!pare) { G.degats(G.joueur, 5, b); return; }
      G.chiffre(G.joueur, 'PARADE !', 'info');
      G.opportunite({ id: 'riposte', duree: 2.5, choix: [{ txt: 'RIPOSTE', ic: '⚔️', coul: '#b8331f', action: () => {
        G.degats(b, 22, G.joueur); G.chiffre(b, 'TOUCHÉ !', 'info'); this.ripostes++; G.emit('riposte', { n: this.ripostes });
        G.objectif(`Ripostes : <b>${this.ripostes} / 2</b>`);
        G.opportunite({ id: 'enchainer', choix: [{ txt: 'ENCHAÎNER', ic: '🔗', coul: '#7a4a1a', timing: { montee: 0.9, fenetre: 0.9 }, action: () => {
          G.degats(b, 30, G.joueur); G.chiffre(b, 'ENCHAÎNÉ !', 'info');
          if (this.ripostes >= 2) setTimeout(() => G.reussir(), 600);
        } }], fin: () => { if (this.ripostes >= 2) G.reussir(); } });
      } }] });
    },
    ev(G, type) {
      if (type === 'mort' && G.joueur.vie <= 0) G.echouer('Tu es mort.');
    },
  },
  // ------------------------------------------------------------------ 6
  {
    cle: 'dos', titre: 'Frapper dans le dos',
    briefing: `<p>Cette brute <b>bloque tout ce qui vient de face</b>.</p>
      <p><b>Étourdis-la</b> (roue Entraver, Étourdir 💫). Des choix vont apparaître : prends <b>DANS LE DOS</b>, puis frappe.</p>
      <p>Tu peux aussi essayer de te placer toi-même derrière elle.</p>`,
    installer(G) {
      this.brute = G.ajouter({ nom: 'Brute', camp: 'ennemi', coul: '#7a2a2a', x: 0, z: -6, vie: 400, taille: 1.25, bloqueFace: true, ia: 'melee', degats: 4, cadence: 2, portee: 2.6, immobile: true });
      G.cibler(this.brute);
      G.objectif('<b>Étourdis</b> la brute, puis <b>frappe-la dans le dos</b>.');
    },
    ev(G, type, d) {
      const b = this.brute;
      if (type === 'sort' && d.id === 'etourdir' && d.cible === 'Brute') {
        G.opportunite({ id: 'position', duree: 4.5, choix: [
          { txt: 'DANS LE DOS', ic: '⤵️', coul: '#2f6fd1', action: () => { G.contourner(b, 'dos'); this.ouvrirCoup(G, 'dos'); } },
          { txt: 'DE FLANC', ic: '↪️', coul: '#6a6a6a', action: () => { G.contourner(b, 'flanc'); this.ouvrirCoup(G, 'flanc'); } },
        ] });
      }
      if (type === 'coup_dos') { G.detail('methode', d.via); G.reussir(); }
    },
    ouvrirCoup(G, cote) {
      const b = this.brute;
      setTimeout(() => {
        G.opportunite({ id: 'coup_' + cote, duree: 3, choix: [{ txt: cote === 'dos' ? 'COUP DANS LE DOS' : 'COUP DE FLANC', ic: '🗡️', coul: '#b8331f', action: () => {
          if (cote === 'dos') { G.degats(b, 45, G.joueur); G.chiffre(b, 'DANS LE DOS !', 'info'); G.emit('coup_dos', { via: 'opportunite' }); }
          else { G.degats(b, 25, G.joueur); G.msg('Touché de flanc. L\'objectif, c\'est le dos.', 'info'); }
        } }] });
      }, 300);
    },
    maj(G) {
      const b = this.brute;
      if (!b.etats.etourdi && !b.etats.hebete) G.tourner(b, G.joueur);
    },
  },
  // ------------------------------------------------------------------ 7
  {
    cle: 'familier', titre: 'Le loup',
    briefing: `<p>Ta classe peut avoir un <b>familier</b> : un loup.</p><p>Invoque-le, renforce-le, puis envoie-le sur le mannequin. Tout se trouve dans le bouton <b>Familier 🐾</b>.</p>`,
    installer(G) {
      this.m = G.ajouter({ nom: 'Mannequin', camp: 'ennemi', forme: 'mannequin', x: 2, z: -12, vie: 999, regen: true });
      this.etape = 0;
      G.cibler(null);
      G.objectif('1. <b>Invoque ton loup</b> (bouton Familier).');
    },
    ev(G, type, d) {
      if (type !== 'sort') { if (type === 'morsure' && this.etape === 3) G.reussir(); return; }
      if (this.etape === 0 && d.id === 'invoquer') { this.etape = 1; G.objectif('2. <b>Renforce ton loup</b> 🍖.'); }
      else if (this.etape === 1 && d.id === 'renforcer_fam') { this.etape = 2; G.objectif('3. <b>Cible le mannequin</b> et lance <b>Attaque ! 🎯</b>'); }
      else if (this.etape === 2 && d.id === 'attaque_fam' && d.cible === 'Mannequin') { this.etape = 3; G.objectif('Le loup y va...'); }
    },
  },
  // ------------------------------------------------------------------ 8
  {
    cle: 'favori', titre: 'Le favori',
    briefing: `<p>Des gobelins vont foncer sur toi. <b>Explosion 💥</b> frappe tout autour de toi.</p>
      <p>Mets <b>Explosion en favori</b> de FRAPPER (garde le doigt 1 s dessus dans la roue), puis élimine-les avec de simples <b>appuis courts sur FRAPPER</b>.</p>`,
    installer(G) {
      this.vague = 0; this.morts = 0;
      if (G.favoris.frapper === 'explosion') this.lancerVague(G);
      else G.objectif('1. Mets <b>Explosion 💥</b> en favori de FRAPPER (garde le doigt 1 s dessus).');
    },
    lancerVague(G) {
      this.vague++;
      G.objectif(`Élimine les gobelins : <b>appui court sur FRAPPER</b> quand ils sont collés à toi. (Vague ${this.vague} / 2)`);
      const p = G.joueur.pos;
      const base = this.vague === 1 ? [0, -16] : [15, 0];
      for (let i = 0; i < 3; i++) {
        G.ajouter({ nom: 'Gobelin', camp: 'ennemi', coul: '#4f7a2a', taille: 0.75, x: p.x + base[0] + (i - 1) * 2, z: p.z + base[1] + (i % 2), vie: 30, ia: 'melee', cibleIA: G.joueur, degats: 2, cadence: 1, vitesse: 3.2 });
      }
    },
    ev(G, type, d) {
      if (type === 'favori_regle' && d.b === 'frapper' && d.id === 'explosion' && this.vague === 0) this.lancerVague(G);
      if (type === 'mort' && d.nom === 'Gobelin') {
        this.morts++;
        if (this.morts === 3) setTimeout(() => this.lancerVague(G), 800);
        if (this.morts >= 6) G.reussir();
      }
      if (type === 'mort' && d.nom === 'Toi') G.echouer('Tu es mort.');
    },
  },
  // ------------------------------------------------------------------ 9
  {
    cle: 'zones', titre: 'Esquiver les zones',
    briefing: `<p>Un sorcier lance des <b>zones rouges</b> sous tes pieds. La zone se <b>remplit</b> : quand elle est pleine, ça fait mal.</p>
      <p><b>Sors de chaque zone avant qu'elle soit pleine.</b> 6 zones, tu as droit à une erreur.</p>`,
    installer(G) {
      this.s = G.ajouter({ nom: 'Sorcier', camp: 'ennemi', coul: '#5a1a7a', x: 0, z: -20, vie: 999, invulnerable: true });
      this.n = 0; this.touches = 0; this.prochain = G.t + 1.5; this.zone = null;
      G.objectif('Sors des <b>zones rouges</b> avant qu\'elles soient pleines. (0 / 6)');
    },
    maj(G) {
      if (this.zone || G.t < this.prochain) return;
      if (this.n >= 6) { G.detail('touches', this.touches); return this.touches <= 1 ? G.reussir() : G.echouer(`Touché ${this.touches} fois sur 6.`); }
      this.n++;
      const forme = this.n % 3 === 0 ? 'ligne' : 'cercle';
      this.zone = G.zoneEnnemie({ forme, source: this.s, rayon: 3.5 + (this.n > 3 ? 1 : 0), duree: this.n > 3 ? 1.7 : 2.2, longueur: 34, largeur: 3.2,
        fin: (touche) => {
          if (touche) this.touches++;
          this.zone = null; this.prochain = G.t + 0.9;
          G.objectif(`Sors des <b>zones rouges</b> avant qu'elles soient pleines. (${this.n} / 6${this.touches ? ', touché ' + this.touches : ''})`);
        } });
    },
  },
  // ------------------------------------------------------------------ 10
  {
    cle: 'final', titre: 'Combat final',
    briefing: `<p>Vrai petit combat. Ton groupe affronte une brute, deux gobelins et un mage.</p>
      <p><b>Garde ton groupe en vie</b> (soins, poison, réveil) et aide à <b>tuer les ennemis</b>. Utilise tout ce que tu as appris.</p>`,
    installer(G) {
      const [ana, bob, cid] = groupe(G);
      ana.pos.set(-1.5, 0, -4); ana.ia = 'allie'; ana.portee = 2.2; ana.dps = 5; ana.vitesse = 3;
      bob.ia = 'allie'; bob.portee = 18; bob.dps = 3.5; cid.ia = 'allie'; cid.portee = 18; cid.dps = 3.5;
      const brute = G.ajouter({ nom: 'Brute', camp: 'ennemi', coul: '#7a2a2a', x: -1, z: -10, vie: 200, taille: 1.25, ia: 'melee', cibleIA: ana, degats: 7, cadence: 1.6, vitesse: 2.5 });
      G.ajouter({ nom: 'Gobelin', camp: 'ennemi', coul: '#4f7a2a', taille: 0.75, x: -6, z: -12, vie: 45, ia: 'melee', cibleIA: bob, degats: 3, cadence: 1, vitesse: 3.2 });
      G.ajouter({ nom: 'Gobelin', camp: 'ennemi', coul: '#4f7a2a', taille: 0.75, x: 6, z: -12, vie: 45, ia: 'melee', cibleIA: cid, degats: 3, cadence: 1, vitesse: 3.2 });
      G.ajouter({ nom: 'Mage', camp: 'ennemi', coul: '#d04a1a', x: 2, z: -18, vie: 80, ia: 'mage', periode: 5, duree: 3.5, degats: 28,
        choisir: (G2) => { const a = G2.unites.filter((u) => u.camp === 'allie' && !u.mort); return a[Math.floor(Math.random() * a.length)]; } });
      this.poison = false; this.mez = false; this.t0 = G.t; this.cid = cid; this.bob = bob;
      G.cibler(brute);
      G.objectif('<b>Garde ton groupe en vie</b> et tue tous les ennemis.');
    },
    maj(G) {
      const dt = G.t - this.t0;
      if (!this.poison && dt > 10 && !this.cid.mort) { this.poison = true; G.etat(this.cid, 'poison', { dps: 3, duree: 999 }); }
      if (!this.mez && dt > 22 && !this.bob.mort) { this.mez = true; G.etat(this.bob, 'hebete', { duree: 30 }); }
      const allies = G.unites.filter((u) => u.camp === 'allie');
      if (allies.filter((u) => u.mort).length >= 2) G.echouer('Deux alliés sont morts.');
      if (G.joueur.mort) G.echouer('Tu es mort.');
      if (G.unites.filter((u) => u.camp === 'ennemi' && !u.mort).length === 0) { G.detail('allies_morts', allies.filter((u) => u.mort).length); G.reussir(); }
    },
  },
];

// ====================================================================== version d'essai (espace équipe) : jamais dans le test des joueurs
export const FINAL_FORT = {
  cle: 'final_fort', titre: 'Combat final renforcé',
  briefing: `<p>Version plus dure du combat final, pour l'équipe. Une brute, trois gobelins, <b>deux mages</b>, des <b>zones rouges</b> sous tes pieds, du poison et de l'hébétement en série.</p>
    <p><b>Garde ton groupe en vie</b> et tue tous les ennemis.</p>`,
  installer(G) {
    const [ana, bob, cid] = groupe(G);
    ana.pos.set(-1.5, 0, -4); ana.ia = 'allie'; ana.portee = 2.2; ana.dps = 5; ana.vitesse = 3;
    bob.ia = 'allie'; bob.portee = 18; bob.dps = 3.5; cid.ia = 'allie'; cid.portee = 18; cid.dps = 3.5;
    const brute = G.ajouter({ nom: 'Brute', camp: 'ennemi', coul: '#7a2a2a', x: -1, z: -10, vie: 320, taille: 1.3, ia: 'melee', cibleIA: ana, degats: 9, cadence: 1.5, vitesse: 2.6 });
    for (const [x, c] of [[-6, bob], [6, cid], [0, ana]]) G.ajouter({ nom: 'Gobelin', camp: 'ennemi', coul: '#4f7a2a', taille: 0.75, x, z: -13, vie: 50, ia: 'melee', cibleIA: c, degats: 4, cadence: 1, vitesse: 3.4 });
    const choisir = (G2) => { const a = G2.unites.filter((u) => u.camp === 'allie' && !u.mort); return a[Math.floor(Math.random() * a.length)]; };
    G.ajouter({ nom: 'Mage', camp: 'ennemi', coul: '#d04a1a', x: 4, z: -18, vie: 90, ia: 'mage', periode: 4.5, duree: 3, degats: 30, choisir });
    this.sorcier = G.ajouter({ nom: 'Sorcier', camp: 'ennemi', coul: '#5a1a7a', x: -5, z: -19, vie: 90, ia: 'mage', periode: 6, duree: 3.2, degats: 24, choisir });
    this.t0 = G.t; this.evts = [[8, 'poison', cid], [16, 'hebete', bob], [27, 'poison', ana], [38, 'hebete', cid]]; this.zone = null; this.prochaineZone = G.t + 6;
    G.cibler(brute);
    G.objectif('<b>Garde ton groupe en vie</b> et tue tous les ennemis. Attention aux zones rouges.');
  },
  maj(G) {
    const dt = G.t - this.t0;
    while (this.evts.length && dt > this.evts[0][0]) {
      const [, etat, u] = this.evts.shift();
      if (u.mort) continue;
      if (etat === 'poison') G.etat(u, 'poison', { dps: 3.5, duree: 999 });
      else G.etat(u, 'hebete', { duree: 30 });
    }
    if (!this.zone && G.t > this.prochaineZone && !this.sorcier.mort) {
      this.zone = G.zoneEnnemie({ forme: 'cercle', source: this.sorcier, rayon: 4, duree: 2, longueur: 30, largeur: 3,
        fin: () => { this.zone = null; this.prochaineZone = G.t + 6; } });
    }
    const allies = G.unites.filter((u) => u.camp === 'allie');
    if (allies.filter((u) => u.mort).length >= 2) G.echouer('Deux alliés sont morts.');
    if (G.joueur.mort) G.echouer('Tu es mort.');
    if (G.unites.filter((u) => u.camp === 'ennemi' && !u.mort).length === 0) G.reussir();
  },
};

// Ce qui a changé à chaque version, par mission : affiché dans la version d'essai.
export const CHANGEMENTS = {
  version: 'v9 · 5 déc. soir',
  tout: [
    'Le cadre de la cible est en bas de l\'écran : il ne cache plus les ennemis.',
    'Les boutons gris (familles que la classe n\'a pas) ont disparu.',
    'Chaque sort de la roue affiche son nom.',
    'Ciblage automatique : un sort d\'attaque vise l\'ennemi le plus proche s\'il n\'y a pas de cible.',
    'Depuis Facebook / Messenger : le jeu se tourne tout seul à l\'horizontale.',
    'Barres du groupe : effets positifs en icônes à gauche de la barre (🛡️ 👟), négatifs à droite (☠️ 💤 💫). Rien à toucher dessus.',
  ],
  tuto: ['Le texte d\'intro ne parle plus des boutons gris.'],
  poison: ['Plus de raccourci fiole à toucher à côté du nom : il faut cibler l\'allié et lancer Contrepoison (roue Soigner).', 'La consigne ne dit plus qui est empoisonné : à toi de le repérer (☠️ à droite de sa barre).'],
  final: ['Plus de raccourcis 🧪 / 💤 à toucher, plus de message « X est empoisonné ! » : guette les icônes à droite des barres.'],
  mez: ['Plus besoin de cibler un garde avant le sommeil : le sort vise le plus proche.'],
  interrompre: ['Étourdir vise le mage tout seul s\'il n\'y a pas de cible.'],
  riposte: ['Protéger se lance sur toi sans changer de cible.', 'RIPOSTE reste 2,5 s (avant 1,5 s), ENCHAÎNER a une fenêtre plus large.', '« TOUCHÉ ! » s\'affiche sur la brute.', 'Bug corrigé : la mission pouvait rester bloquée à 2 / 2.'],
  dos: ['DANS LE DOS / DE FLANC restent 4,5 s (avant 3 s), COUP DANS LE DOS 3 s (avant 2 s).'],
  familier: ['Bug corrigé : le loup pouvait rester planté sans mordre.', 'Le mannequin n\'est plus caché par le cadre de cible.'],
  final_fort: ['Nouveau : combat final plus dur, seulement dans la version d\'essai.', 'Poison et hébétement tombent sans prévenir : guette les icônes à droite des barres.'],
};
