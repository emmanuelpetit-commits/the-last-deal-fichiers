// Questions du test. Types : echelle (min, max, bornes), choix (options), texte (facultatif), nombre.

export const PROFIL = [
  { id: 'prenom', type: 'texte', q: 'Ton prénom', obligatoire: true },
  { id: 'age', type: 'nombre', q: 'Ton âge', obligatoire: true },
  { id: 'sexe', type: 'choix', q: 'Tu es', options: ['Femme', 'Homme'] },
  { id: 'joueur', type: 'choix', q: 'Le jeu vidéo et toi', options: ['Hardcore gamer', 'Je joue un peu', 'Pas joueur'] },
  { id: 'plateforme', type: 'choix', q: 'Tu joues surtout sur', options: ['Mobile', 'PC', 'Console', 'Un peu tout', 'Je ne joue pas'] },
  { id: 'mmorpg', type: 'choix', q: 'Les MMORPG (WoW, DAoC, Lost Ark...)', options: ['J\'y joue souvent', 'J\'y ai déjà joué', 'Jamais'] },
  { id: 'tenue', type: 'choix', q: 'Pour ce test, tu tiens l\'écran', options: ['Téléphone, deux pouces', 'Téléphone, un doigt', 'Tablette', 'Ordinateur et souris'] },
];

const SEQ = { id: 'facilite', type: 'echelle', q: 'Cette mission était', min: 1, max: 7, bornes: ['Très difficile', 'Très facile'] };
const COMPRIS = { id: 'compris', type: 'choix', q: 'Tu as compris tout de suite ce qu\'il fallait faire ?', options: ['Oui', 'Après un moment', 'Non'] };
const LIBRE = { id: 'libre', type: 'texte', q: 'Qu\'est-ce qui t\'a gêné, surpris ou plu ? (facultatif)' };

const SPECIFIQUES = {
  tuto: [
    { id: 'camera', type: 'echelle', q: 'Tourner et zoomer la caméra, c\'était', min: 1, max: 5, bornes: ['Pénible', 'Naturel'] },
    { id: 'roue', type: 'choix', q: 'Appuyer, glisser vers un sort, lâcher : tu as trouvé ça', options: ['Évident', 'OK après essai', 'Pas clair'] },
    { id: 'favori', type: 'choix', q: 'L\'appui court qui lance le favori ★', options: ['Compris et utile', 'Compris mais inutile', 'Pas compris'] },
  ],
  soin: [
    { id: 'reperage', type: 'choix', q: 'Comment as-tu repéré l\'allié le plus blessé ?', options: ['La liste du groupe en haut à gauche', 'Les barres au-dessus des têtes', 'Au hasard', 'Je n\'ai pas trouvé'] },
    { id: 'cibler', type: 'choix', q: 'Pour le cibler, tu as préféré', options: ['Toucher son nom dans la liste', 'Toucher son corps dans le monde', 'Les deux'] },
  ],
  poison: [
    { id: 'methode', type: 'choix', q: 'Pour enlever le poison, tu as utilisé', options: ['L\'icône 🧪 à côté de son nom', 'La roue Soigner', 'Je ne sais plus'] },
    { id: 'icone', type: 'echelle', q: 'L\'icône 🧪 qui clignote à côté du nom était', min: 1, max: 5, bornes: ['Invisible', 'Très visible'] },
  ],
  mez: [
    { id: 'zone', type: 'echelle', q: 'Le cercle au sol avant de lancer t\'a aidé à viser ?', min: 1, max: 5, bornes: ['Pas du tout', 'Beaucoup'] },
    { id: 'portee', type: 'choix', q: 'Le grand cercle blanc autour de toi (la portée), tu l\'as', options: ['Vu et compris', 'Vu sans comprendre', 'Pas vu'] },
  ],
  interrompre: [
    { id: 'barre', type: 'choix', q: 'La barre d\'incantation orange du mage, tu l\'as vue', options: ['Tout de suite', 'Trop tard', 'Pas vue'] },
    { id: 'zero', type: 'choix', q: 'Le petit 0 jaune (sort instantané) t\'a aidé à choisir ?', options: ['Oui', 'Je ne l\'ai pas remarqué', 'Je ne l\'ai pas compris'] },
  ],
  riposte: [
    { id: 'delai', type: 'choix', q: 'Le temps pour toucher RIPOSTE était', options: ['Trop court', 'Bien', 'Trop long'] },
    { id: 'enchainer', type: 'choix', q: 'ENCHAÎNER (toucher quand l\'anneau arrive au bord)', options: ['Fun', 'Trop dur', 'Pas compris', 'Pas vu'] },
    { id: 'envie', type: 'echelle', q: 'Ces actions qui apparaissent au bon moment, tu en veux', min: 1, max: 5, bornes: ['Pas du tout', 'Plein'] },
  ],
  dos: [
    { id: 'choix', type: 'echelle', q: 'Choisir entre DOS et FLANC, c\'était clair ?', min: 1, max: 5, bornes: ['Pas du tout', 'Très clair'] },
    { id: 'auto', type: 'choix', q: 'Le déplacement automatique derrière la cible', options: ['J\'adore', 'Pratique', 'Je préfère me placer moi-même', 'Je n\'ai pas compris ce qui se passait'] },
  ],
  familier: [
    { id: 'bouton', type: 'echelle', q: 'Le bouton Familier (invoquer, renforcer, attaquer), c\'était clair ?', min: 1, max: 5, bornes: ['Pas du tout', 'Très clair'] },
  ],
  favori: [
    { id: 'reglage', type: 'choix', q: 'Changer le favori (garder le doigt 1 s sur un sort)', options: ['Facile', 'J\'ai galéré', 'Je l\'ai fait sans le vouloir avant'] },
    { id: 'vrai', type: 'echelle', q: 'En vrai combat, tu utiliserais le favori', min: 1, max: 5, bornes: ['Jamais', 'Tout le temps'] },
  ],
  zones: [
    { id: 'lisible', type: 'echelle', q: 'Les zones rouges au sol étaient lisibles ?', min: 1, max: 5, bornes: ['Pas du tout', 'Très'] },
    { id: 'remplissage', type: 'choix', q: 'Le remplissage qui montre quand ça tombe', options: ['Clair', 'Trop rapide', 'Pas compris'] },
  ],
  final: [
    { id: 'deborde', type: 'echelle', q: 'Tu t\'es senti débordé ?', min: 1, max: 5, bornes: ['Pas du tout', 'Complètement'] },
    { id: 'regard', type: 'choix', q: 'Tu regardais surtout', options: ['Mes boutons', 'La liste du groupe', 'Le monde 3D', 'Les ennemis', 'Le texte de mission'] },
    { id: 'manque', type: 'texte', q: 'Il t\'a manqué quelque chose pour bien jouer ? (facultatif)' },
  ],
};

export function questionsMission(cle) {
  return [SEQ, COMPRIS, ...(SPECIFIQUES[cle] || []), LIBRE];
}

// Questionnaire de fin : SUS (échelle d'utilisabilité standard, 10 questions, version française) + questions de design.
export const SUS = [
  'J\'aimerais utiliser ce système de combat souvent.',
  'Ce système est inutilement compliqué.',
  'Ce système est facile à utiliser.',
  'J\'aurais besoin de l\'aide de quelqu\'un qui connaît le jeu pour m\'en servir.',
  'Les différentes actions (boutons, roues, actions qui apparaissent) vont bien ensemble.',
  'Il y a trop de choses incohérentes dans ce système.',
  'La plupart des gens apprendraient ce système très vite.',
  'Ce système est lourd à utiliser.',
  'Je me suis senti(e) sûr(e) de moi en jouant.',
  'J\'ai dû apprendre beaucoup de choses avant de pouvoir jouer.',
];

export const FINAL = [
  { id: 'sept', type: 'echelle', q: 'Ranger les sorts en 7 boutons (Soigner, Protéger, Renforcer, Frapper, Affaiblir, Entraver, Familier), c\'est logique ?', min: 1, max: 5, bornes: ['Pas du tout', 'Évident'] },
  { id: 'nombre', type: 'choix', q: 'Combien de gros boutons de sorts serait idéal sur téléphone ?', options: ['4', '5', '6', '7', '8 ou plus'] },
  { id: 'gris', type: 'choix', q: 'Les petits boutons gris (sorts que ta classe n\'a pas)', options: ['Compris, c\'est bien', 'Compris, mais je préfère qu\'ils disparaissent', 'Pas compris', 'Pas vus'] },
  { id: 'icones', type: 'echelle', q: 'Les icônes des sorts étaient faciles à reconnaître ?', min: 1, max: 5, bornes: ['Pas du tout', 'Très'] },
  { id: 'mieux', type: 'texte', q: 'Ce que tu as préféré' },
  { id: 'changer', type: 'texte', q: 'La première chose que tu changerais' },
  { id: 'nps', type: 'echelle', q: 'Tu conseillerais ce système de combat à un ami joueur sur téléphone ?', min: 0, max: 10, bornes: ['Jamais', 'Sans hésiter'] },
];

export const BLOQUE = [
  { id: 'cause', type: 'choix', q: 'Qu\'est-ce qui t\'a bloqué ?', options: ['Je ne comprenais pas ce qu\'il fallait faire', 'Je ne trouvais pas le bon bouton ou le bon sort', 'Je savais quoi faire mais le geste ne marchait pas', 'C\'était trop rapide ou trop dur', 'Un bug', 'Autre'] },
  { id: 'recit', type: 'texte', q: 'Raconte ce qui s\'est passé, avec tes mots (facultatif mais très utile)' },
];
