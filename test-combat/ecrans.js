// Écrans entre les missions : accueil, fiche joueur, briefing, questions, fin.
import { PROFIL, SUS, FINAL, BLOQUE, questionsMission } from './questions.js?v=19';

const ecran = () => document.getElementById('ecran');
export function montrerEcran(html) { const e = ecran(); e.innerHTML = `<div class="boite">${html}</div>`; e.classList.remove('cache'); e.scrollTop = 0; return e; }
export function cacherEcran() { ecran().classList.add('cache'); ecran().innerHTML = ''; }

// Formulaire générique. Renvoie un objet {id: réponse} au clic sur le bouton.
export function formulaire(questions, texteBouton, rappel, entete = '') {
  const e = montrerEcran(`${entete}<div id="qs"></div><div class="manque cache" id="manque">Il manque une réponse (en rouge).</div>
    <button class="gros" id="valider" data-zone="ecran-valider">${texteBouton}</button>`);
  const rep = {};
  const qs = e.querySelector('#qs');
  questions.forEach((q) => {
    const bloc = document.createElement('div');
    bloc.dataset.q = q.id;
    bloc.innerHTML = `<label class="q">${q.q}</label>`;
    if (q.type === 'echelle') {
      const l = document.createElement('div'); l.className = 'echelle';
      for (let v = q.min; v <= q.max; v++) {
        const b = document.createElement('button'); b.textContent = v; b.dataset.zone = 'reponse';
        b.onclick = () => { rep[q.id] = v; l.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); bloc.querySelector('label').style.color = ''; };
        l.appendChild(b);
      }
      bloc.appendChild(l);
      bloc.insertAdjacentHTML('beforeend', `<div class="bornes"><span>${q.bornes[0]}</span><span>${q.bornes[1]}</span></div>`);
    } else if (q.type === 'choix') {
      const l = document.createElement('div'); l.className = 'choix';
      q.options.forEach((o) => {
        const b = document.createElement('button'); b.textContent = o; b.dataset.zone = 'reponse';
        b.onclick = () => { rep[q.id] = o; l.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); bloc.querySelector('label').style.color = ''; };
        l.appendChild(b);
      });
      bloc.appendChild(l);
    } else if (q.type === 'nombre') {
      const i = document.createElement('input'); i.type = 'number'; i.inputMode = 'numeric'; i.min = 5; i.max = 99;
      i.oninput = () => { rep[q.id] = i.value ? +i.value : undefined; };
      bloc.appendChild(i);
    } else {
      const i = document.createElement(q.id === 'prenom' ? 'input' : 'textarea'); if (q.id === 'prenom') i.type = 'text';
      i.oninput = () => { rep[q.id] = i.value.trim(); };
      bloc.appendChild(i);
    }
    qs.appendChild(bloc);
  });
  e.querySelector('#valider').onclick = () => {
    const manque = questions.filter((q) => (q.type === 'echelle' || q.type === 'choix' || q.obligatoire) && (rep[q.id] === undefined || rep[q.id] === ''));
    manque.forEach((q) => { qs.querySelector(`[data-q="${q.id}"] label`).style.color = '#ff7070'; });
    e.querySelector('#manque').classList.toggle('cache', manque.length === 0);
    if (manque.length) { qs.querySelector(`[data-q="${manque[0].id}"]`).scrollIntoView({ behavior: 'smooth', block: 'center' }); return; }
    rappel(rep);
  };
}

export function ecranAccueil({ ancien, demarrer, envoyerAncien, equipe }) {
  const e = montrerEcran(`
    <h1>⚔️ The Last Deal · Test du combat</h1>
    <p>Merci de tester ! Tu vas jouer environ <b>20 minutes</b> : un petit tutoriel, puis 10 courtes missions.</p>
    <p>On teste <b>la logique des boutons</b> sur téléphone, pas les graphismes. Le monde est en blocs, <b>c'est moche exprès</b>.</p>
    <p>Après chaque mission, quelques questions rapides. Réponds franchement : si c'est nul, dis-le, c'est ça qui nous aide.</p>
    <p class="petit">Ce qui est enregistré : tes réponses, ton prénom et ton âge, où et quand tu touches l'écran, et ce que tu fais dans le jeu. À la fin, tout est envoyé automatiquement à l'équipe, rien à faire.</p>
    <p class="petit">Conseil : téléphone à l'horizontale, son coupé, deux pouces.</p>
    <button class="gros" id="go" data-zone="ecran-go">Commencer</button>
    <button class="gros gris" id="analyse" data-zone="ecran-analyse" style="margin-top:28px">🔧 Espace équipe (code)</button>
    ${ancien ? `<button class="gros gris" id="ancien" data-zone="ecran-ancien">Envoyer le test interrompu de ${ancien}</button>` : ''}
  `);
  e.querySelector('#go').onclick = demarrer;
  e.querySelector('#analyse').onclick = equipe;
  if (ancien) e.querySelector('#ancien').onclick = envoyerAncien;
}

export function ecranProfil(rappel) {
  formulaire(PROFIL, 'C\'est parti', rappel, '<h2>Qui es-tu ?</h2><p class="petit">Pour comparer les résultats selon les profils.</p>');
}

export function ecranBriefing(m, num, total, rappel) {
  const e = montrerEcran(`<h2>${num === 0 ? 'Tutoriel' : `Mission ${num} / ${total}`} · ${m.titre}</h2>${m.briefing}
    <button class="gros" id="go" data-zone="ecran-go">${num === 0 ? 'Commencer le tutoriel' : 'C\'est parti'}</button>`);
  e.querySelector('#go').onclick = rappel;
}

export function ecranRevoir(m, rappel) {
  const e = montrerEcran(`<h2>${m.titre}</h2>${m.briefing}<button class="gros" id="go" data-zone="ecran-go">Reprendre</button>`);
  e.querySelector('#go').onclick = rappel;
}

export function ecranEchec(raison, peutPasser, reessayer, passer) {
  const e = montrerEcran(`<div class="resultat">❌</div><h2 style="text-align:center">Raté</h2><p style="text-align:center">${raison}</p>
    <div class="ligne-boutons"><button class="gros" id="re" data-zone="ecran-reessayer">Réessayer</button>
    ${peutPasser ? '<button class="gros gris" id="pa" data-zone="ecran-passer">Passer cette mission</button>' : ''}</div>`);
  e.querySelector('#re').onclick = reessayer;
  if (peutPasser) e.querySelector('#pa').onclick = passer;
}

export function ecranQuestions(m, resultat, duree, rappel) {
  const tete = resultat === 'reussie'
    ? `<div class="resultat">✅</div><h2 style="text-align:center">${m.titre} : réussi en ${Math.round(duree)} s</h2>`
    : `<div class="resultat">⏭️</div><h2 style="text-align:center">${m.titre} : passée</h2>`;
  formulaire(questionsMission(m.cle), 'Mission suivante', rappel, tete + '<p class="petit" style="text-align:center">Quelques questions rapides sur cette mission.</p>');
}

export function ecranFinal(rappel) {
  const sus = SUS.map((q, i) => ({ id: 'sus' + (i + 1), type: 'echelle', q: `${i + 1}. ${q}`, min: 1, max: 5, bornes: ['Pas du tout d\'accord', 'Tout à fait d\'accord'] }));
  formulaire([...sus, ...FINAL], 'Terminer', rappel, '<h2>Dernières questions sur tout le système</h2><p class="petit">Réponds à l\'instinct, sans trop réfléchir.</p>');
}

export function ecranFin({ prenom, reussies, total, envoye, mail, partager, telecharger, recommencer }) {
  const e = montrerEcran(`<div class="resultat">🎉</div><h2 style="text-align:center">Merci ${prenom} !</h2>
    <p style="text-align:center">${reussies} missions réussies sur ${total}.</p>
    <div>
    <p style="text-align:center" id="ma-etat">${envoye ? '✓ Tes résultats sont envoyés à l\'équipe. Rien d\'autre à faire.' : 'Tes résultats ne sont pas encore partis (réseau ?).'}</p>
    <button class="gros${envoye ? ' gris' : ''}" id="ma" data-zone="ecran-mail">${envoye ? '↻ Renvoyer mes résultats' : '📤 Envoyer mes résultats'}</button>
    <p class="petit" id="ma-info"></p>
    </div>
    <button class="gros gris" id="re" data-zone="ecran-recommencer" style="margin-top:30px">Nouveau testeur sur ce téléphone</button>`);
  e.querySelector('#ma').onclick = async () => { e.querySelector('#ma-info').textContent = 'Envoi...'; const ok = await mail(); e.querySelector('#ma-info').textContent = ok ? '✓ Envoyé.' : 'Pas de réseau : le fichier est proposé au partage.'; };
  e.querySelector('#re').onclick = recommencer;
}

export function ecranBloque(m, rappel) {
  formulaire(BLOQUE, 'Passer à la suite', rappel, `<div class="resultat">⚠️</div><h2 style="text-align:center">${m.titre} : pas de souci, on passe</h2>
    <p class="petit" style="text-align:center">Être bloqué, c'est exactement ce qu'on cherche à repérer. Dis-nous ce qui s'est passé.</p>`);
}

// ====================================================================== espace équipe (code) et version d'essai
export function ecranCode(ok, retour) {
  const e = montrerEcran(`<h2>🔧 Espace équipe</h2><p>Tape le code.</p>
    <input id="code-equipe" type="password" inputmode="numeric" autocomplete="off" style="font-size:22px;letter-spacing:.3em;width:200px">
    <p class="manque cache" id="faux">Code faux.</p>
    <div class="ligne-boutons"><button class="gros" id="ok">Entrer</button><button class="gros gris" id="ret">Retour</button></div>`);
  const i = e.querySelector('#code-equipe');
  const essayer = () => { if (i.value.trim() === '654321') ok(); else { e.querySelector('#faux').classList.remove('cache'); i.value = ''; } };
  e.querySelector('#ok').onclick = essayer;
  i.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') essayer(); });
  e.querySelector('#ret').onclick = retour;
}

export function ecranEquipe({ essai, analyse, retour, classes }) {
  const e = montrerEcran(`<h2>🔧 Espace équipe</h2>
    <button class="gros" id="es">🎮 Version d'essai</button>
    <p class="petit">Va à la mission que tu veux. Pas de questions, rien n'est enregistré ni envoyé.</p>
    <button class="gros" id="cl" style="margin-top:18px">🎡 Vraies classes (retours d'Aylic)</button>
    <p class="petit">Camp, classe, spécialités, roues, puis combat avec les vrais sorts des 33 classes.</p>
    <button class="gros gris" id="an" style="margin-top:18px">📊 Analyse des résultats</button>
    <button class="gros gris" id="ret" style="margin-top:18px">Retour à l'accueil</button>`);
  e.querySelector('#es').onclick = essai;
  e.querySelector('#an').onclick = analyse;
  e.querySelector('#cl').onclick = classes;
  e.querySelector('#ret').onclick = retour;
}

const listeChangements = (l) => l && l.length ? `<ul class="nouveau-liste">${l.map((t) => `<li>${t}</li>`).join('')}</ul>` : '';

export function ecranEssaiMenu(missions, CH, choisir, quitter) {
  const lignes = missions.map((m, i) => {
    const ch = CH[m.cle];
    const nom = m.cle === 'tuto' ? 'Tutoriel' : m.cle === 'final_fort' ? `⭐ ${m.titre}` : `Mission ${i} · ${m.titre}`;
    return `<div class="essai-ligne${ch ? ' change' : ''}"><button class="gros${ch ? '' : ' gris'}" data-i="${i}">${nom}${ch ? ' <span class="pastille-nouveau">CHANGÉ</span>' : ''}</button>${listeChangements(ch)}</div>`;
  }).join('');
  const e = montrerEcran(`<h2>🎮 Version d'essai</h2>
    <p class="petit">Rien n'est enregistré. Les missions en jaune ont changé dans la dernière version (${CH.version}).</p>
    <div class="essai-tout"><b>Changé partout :</b>${listeChangements(CH.tout)}</div>
    ${lignes}
    <button class="gros gris" id="q" style="margin-top:18px">Quitter la version d'essai</button>`);
  e.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => choisir(+b.dataset.i); });
  e.querySelector('#q').onclick = quitter;
}

export function ecranEssaiBriefing(m, ch, go, menu) {
  const e = montrerEcran(`<h2>${m.titre}</h2>${ch ? `<div class="essai-tout"><b>Ce qui a changé :</b>${listeChangements(ch)}</div>` : ''}${m.briefing}
    <div class="ligne-boutons"><button class="gros" id="go">Jouer</button><button class="gros gris" id="me">⬅ Menu</button></div>`);
  e.querySelector('#go').onclick = go;
  e.querySelector('#me').onclick = menu;
}

export function ecranEssaiResultat(ok, texte, rejouer, suivante, menu) {
  const e = montrerEcran(`<div class="resultat">${ok ? '✅' : '❌'}</div><h2 style="text-align:center">${texte}</h2>
    <div class="ligne-boutons"><button class="gros" id="re">Rejouer</button>${suivante ? '<button class="gros" id="su">Mission suivante</button>' : ''}<button class="gros gris" id="me">⬅ Menu</button></div>`);
  e.querySelector('#re').onclick = rejouer;
  if (suivante) e.querySelector('#su').onclick = suivante;
  e.querySelector('#me').onclick = menu;
}

// 8 contre 8 : choisir son rôle avant le combat.
export function ecranChoixRole(m, ch, roles, choisir, menu) {
  const nomsB = { soigner: '💚 Soigner', proteger: '🛡️ Protéger', renforcer: '✨ Renforcer', frapper: '⚔️ Frapper', entraver: '🌀 Entraver' };
  const cartes = roles.map((r) => `<button class="carte-role" data-r="${r.id}"><div class="cr-tete"><span class="cr-ic">${r.ic}</span><span><b>${r.role}</b><br><small>${r.classe} · ${r.vie} PV</small></span></div>
    <div class="cr-desc">${r.desc}</div><div class="cr-boutons">${Object.keys(r.boutons).map((b) => `<span>${nomsB[b]}</span>`).join('')}</div></button>`).join('');
  const e = montrerEcran(`<h2>${m.titre} · choisis ton rôle</h2>${ch ? `<div class="essai-tout"><b>Ce qui a changé :</b>${listeChangements(ch)}</div>` : ''}${m.briefing}
    <div class="grille-roles">${cartes}</div>
    <div class="ligne-boutons"><button class="gros gris" id="me">⬅ Menu</button></div>`);
  e.querySelectorAll('[data-r]').forEach((b) => { b.onclick = () => choisir(b.dataset.r); });
  e.querySelector('#me').onclick = menu;
}
