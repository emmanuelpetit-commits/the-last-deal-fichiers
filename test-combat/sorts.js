// Boutons et sorts du test. Les noms sont simples exprès : on teste la logique, pas le contenu.
// temps = incantation en secondes (0 = instantané), rech = recharge en secondes, portee en mètres.
// qui : 'un' (une cible), 'groupe', 'zone' (cercle autour d'une cible ou de soi), 'soi'.

export const BOUTONS = [
  { id: 'soigner',   nom: 'Soigner',   ic: '💚', coul: '#2e9e4f' },
  { id: 'proteger',  nom: 'Protéger',  ic: '🛡️', coul: '#2f6fd1' },
  { id: 'renforcer', nom: 'Renforcer', ic: '✨', coul: '#c99a1e' },
  { id: 'frapper',   nom: 'Frapper',   ic: '⚔️', coul: '#c63a2f' },
  { id: 'affaiblir', nom: 'Affaiblir', ic: '💀', coul: '#7b3fb0', absent: true },
  { id: 'entraver',  nom: 'Entraver',  ic: '🌀', coul: '#1f9c9c' },
  { id: 'familier',  nom: 'Familier',  ic: '🐾', coul: '#8a5a2b' },
  { id: 'royaume',   nom: 'Royaume',   ic: '👑', coul: '#6b6b6b', absent: true },
  { id: 'tir',       nom: 'Tir',       ic: '🏹', coul: '#5d6d7e', absent: true }, // seulement en mode vraies classes
];

export const SORTS = [
  // Soigner
  { id: 'petit_soin', b: 'soigner', nom: 'Petit soin', ic: '🩹', temps: 2, rech: 0, portee: 20, cible: 'allie', qui: 'un', soin: 30,
    desc: 'Rend 30 % de vie à un allié.' },
  { id: 'soin_groupe', b: 'soigner', nom: 'Soin de groupe', ic: '💚', temps: 3, rech: 0, portee: 20, cible: 'groupe', qui: 'groupe', soin: 20,
    desc: 'Rend 20 % de vie à tout le groupe à moins de 20 m de toi.' },
  { id: 'soin_urgence', b: 'soigner', nom: 'Soin d\'urgence', ic: '❤️‍🩹', temps: 0, rech: 30, portee: 20, cible: 'allie', qui: 'un', soin: 60,
    desc: 'Instantané. Rend 60 % de vie. Recharge 30 s.' },
  { id: 'contrepoison', b: 'soigner', nom: 'Contrepoison', ic: '🧪', temps: 0, rech: 3, portee: 20, cible: 'allie', qui: 'un', enleve: 'poison',
    desc: 'Instantané. Enlève le poison d\'un allié.' },
  { id: 'reveil', b: 'soigner', nom: 'Réveil', ic: '⏰', temps: 0, rech: 8, portee: 20, cible: 'allie', qui: 'un', enleve: 'hebete',
    desc: 'Instantané. Réveille un allié hébété ou étourdi.' },
  // Protéger
  { id: 'bulle', b: 'proteger', nom: 'Bulle', ic: '🛡️', temps: 0, rech: 15, portee: 20, cible: 'allie', qui: 'un', bulle: 30,
    desc: 'Instantané. Absorbe les 30 prochains dégâts. Recharge 15 s.' },
  // Renforcer
  { id: 'vitesse', b: 'renforcer', nom: 'Vitesse de groupe', ic: '👟', temps: 0, rech: 20, portee: 0, cible: 'groupe', qui: 'groupe', vitesse: 10,
    desc: 'Instantané. Tout le groupe court plus vite pendant 10 s.' },
  // Frapper
  { id: 'coup', b: 'frapper', nom: 'Coup d\'arme', ic: '🗡️', temps: 0, rech: 1.5, portee: 3.5, cible: 'ennemi', qui: 'un', degats: 14,
    desc: 'Instantané, au corps à corps (3,5 m).' },
  { id: 'trait', b: 'frapper', nom: 'Trait de feu', ic: '🔥', temps: 2, rech: 0, portee: 22, cible: 'ennemi', qui: 'un', degats: 30,
    desc: 'Lance un trait de feu sur un ennemi (22 m).' },
  { id: 'explosion', b: 'frapper', nom: 'Explosion', ic: '💥', temps: 0, rech: 2.5, portee: 0, cible: 'soi', qui: 'zone', rayon: 6, degats: 34,
    desc: 'Instantané. Frappe tous les ennemis à 6 m autour de toi.' },
  // Entraver
  { id: 'hebeter', b: 'entraver', nom: 'Hébéter', ic: '💤', temps: 2, rech: 0, portee: 18, cible: 'ennemi', qui: 'un', hebete: 20,
    desc: 'Endort un ennemi 20 s. Il se réveille s\'il prend un coup.' },
  { id: 'hebeter_zone', b: 'entraver', nom: 'Hébéter en zone', ic: '💤', temps: 2.5, rech: 0, portee: 18, cible: 'ennemi', qui: 'zone', rayon: 5, hebete: 20,
    desc: 'Endort tous les ennemis à 5 m autour de ta cible. Ils se réveillent s\'ils prennent un coup.' },
  { id: 'etourdir', b: 'entraver', nom: 'Étourdir', ic: '💫', temps: 0, rech: 12, portee: 15, cible: 'ennemi', qui: 'un', etourdi: 5,
    desc: 'Instantané. Étourdit 5 s et coupe l\'incantation de la cible. Recharge 12 s.' },
  // Familier
  { id: 'invoquer', b: 'familier', nom: 'Invoquer le loup', ic: '🐺', temps: 3, rech: 0, portee: 0, cible: 'soi', qui: 'soi', invoque: true,
    desc: 'Fait apparaître ton loup à côté de toi.' },
  { id: 'renforcer_fam', b: 'familier', nom: 'Renforcer le loup', ic: '🍖', temps: 0, rech: 10, portee: 30, cible: 'familier', qui: 'un', renforce: true,
    desc: 'Instantané. Ton loup frappe deux fois plus fort pendant 20 s.' },
  { id: 'attaque_fam', b: 'familier', nom: 'Attaque !', ic: '🎯', temps: 0, rech: 1, portee: 40, cible: 'ennemi', qui: 'un', ordre: true,
    desc: 'Instantané. Envoie ton loup sur ta cible.' },
];


// ====================================================================== 8 contre 8 (version d'essai)
// Sorts propres aux classes. Mêmes règles que les autres : on teste la logique, pas l'équilibrage final.
SORTS.push(
  // Tank
  { classe: true, id: 'coup_bouclier', b: 'frapper', nom: 'Coup de bouclier', ic: '🛡️', temps: 0, rech: 10, portee: 3.5, cible: 'ennemi', qui: 'un', degats: 10, etourdi: 2,
    desc: 'Instantané, au corps à corps. Étourdit 2 s et coupe l\'incantation. Recharge 10 s.' },
  { classe: true, id: 'provocation', b: 'proteger', nom: 'Provocation', ic: '😤', temps: 0, rech: 6, portee: 18, cible: 'ennemi', qui: 'un', provoque: 6,
    desc: 'Instantané. Ta cible ne frappe plus que toi pendant 6 s. Recharge 6 s.' },
  { classe: true, id: 'cri_defi', b: 'proteger', nom: 'Cri de défi', ic: '📣', temps: 0, rech: 20, portee: 0, cible: 'soi', qui: 'zone', rayon: 8, provoque: 5,
    desc: 'Instantané. Tous les ennemis à 8 m autour de toi ne frappent plus que toi pendant 5 s. Recharge 20 s.' },
  { classe: true, id: 'garde', b: 'proteger', nom: 'Garde', ic: '🤝', temps: 0, rech: 12, portee: 15, cible: 'allie', qui: 'un', bulle: 45,
    desc: 'Instantané. Tu couvres un allié : tu absorbes ses 45 prochains dégâts. Recharge 12 s.' },
  // DPS mêlée
  { classe: true, id: 'coup_puissant', b: 'frapper', nom: 'Coup puissant', ic: '🪓', temps: 0, rech: 6, portee: 3.5, cible: 'ennemi', qui: 'un', degats: 30,
    desc: 'Instantané, au corps à corps. Gros dégâts. Recharge 6 s.' },
  { classe: true, id: 'tourbillon', b: 'frapper', nom: 'Tourbillon', ic: '🌪️', temps: 0, rech: 8, portee: 0, cible: 'soi', qui: 'zone', rayon: 4, degats: 20,
    desc: 'Instantané. Frappe tous les ennemis à 4 m autour de toi. Recharge 8 s.' },
  // DPS distance
  { classe: true, id: 'tir_vise', b: 'frapper', nom: 'Tir visé', ic: '🎯', temps: 2, rech: 0, portee: 26, cible: 'ennemi', qui: 'un', degats: 34,
    desc: 'Vise 2 s puis tire fort (26 m). Ne bouge pas pendant la visée.' },
  { classe: true, id: 'tir_rapide', b: 'frapper', nom: 'Tir rapide', ic: '💨', temps: 0, rech: 2, portee: 26, cible: 'ennemi', qui: 'un', degats: 12,
    desc: 'Instantané. Petit tir, utilisable en bougeant. Recharge 2 s.' },
  { classe: true, id: 'tir_jambes', b: 'entraver', nom: 'Tir dans les jambes', ic: '🦵', temps: 0, rech: 14, portee: 26, cible: 'ennemi', qui: 'un', degats: 6, etourdi: 3,
    desc: 'Instantané. Étourdit 3 s et coupe l\'incantation. Recharge 14 s.' },
  // Soutien
  { classe: true, id: 'chant_force', b: 'renforcer', nom: 'Chant de force', ic: '💪', temps: 0, rech: 25, portee: 0, cible: 'groupe', qui: 'groupe', renforce: true,
    desc: 'Instantané. Tout le groupe à moins de 20 m frappe 50 % plus fort pendant 20 s. Recharge 25 s.' },
  { classe: true, id: 'rempart', b: 'renforcer', nom: 'Rempart', ic: '🧱', temps: 0, rech: 30, portee: 0, cible: 'groupe', qui: 'groupe', bulle: 20,
    desc: 'Instantané. Chaque allié à moins de 20 m absorbe ses 20 prochains dégâts. Recharge 30 s.' },
);

// Rôles jouables. boutons = les sorts de chaque famille ; une famille absente n'apparaît pas.
export const ROLES = [
  { id: 'tank', role: 'Tank', classe: 'Cuirassier', ic: '🛡️', vie: 180,
    desc: 'Tu encaisses. Tu attires les ennemis sur toi et tu protèges tes soigneurs.',
    boutons: { frapper: ['coup', 'coup_bouclier'], proteger: ['provocation', 'cri_defi', 'garde'] } },
  { id: 'dps_m', role: 'DPS mêlée', classe: 'Sabreur', ic: '⚔️', vie: 120,
    desc: 'Tu tapes fort au contact. Tue d\'abord leurs soigneurs.',
    boutons: { frapper: ['coup', 'coup_puissant', 'tourbillon'], entraver: ['etourdir'], renforcer: ['vitesse'] } },
  { id: 'dps_d', role: 'DPS distance', classe: 'Tireur d\'élite', ic: '🏹', vie: 100,
    desc: 'Tu tires de loin. Coupe les soins ennemis avec le tir dans les jambes.',
    boutons: { frapper: ['tir_vise', 'tir_rapide'], entraver: ['tir_jambes'] } },
  { id: 'soutien', role: 'Soutien', classe: 'Clairon', ic: '🎺', vie: 110,
    desc: 'Tu renforces ton groupe et tu endors les ennemis dangereux.',
    boutons: { renforcer: ['chant_force', 'vitesse'], entraver: ['hebeter', 'hebeter_zone', 'etourdir'], frapper: ['trait'] } },
  { id: 'soin', role: 'Soigneur principal', classe: 'Chirurgien', ic: '💚', vie: 100,
    desc: 'Tu gardes tout le monde en vie. Guette les poisons et les alliés endormis.',
    boutons: { soigner: ['petit_soin', 'soin_groupe', 'soin_urgence', 'contrepoison', 'reveil'], proteger: ['bulle'] } },
  { id: 'soin2', role: 'Soigneur-soutien', classe: 'Brancardier', ic: '✚', vie: 110,
    desc: 'Tu aides le soigneur principal, tu enlèves poisons et sommeils, tu protèges le groupe.',
    boutons: { soigner: ['petit_soin', 'contrepoison', 'reveil'], renforcer: ['rempart', 'vitesse'], entraver: ['hebeter'] } },
];
// Composition d'une équipe de 8 : 2 tanks, 2 DPS, 2 soutiens, 1 soigneur principal, 1 soigneur-soutien.
export const EQUIPE_8 = [
  { role: 'tank', classe: 'Cuirassier', ic: '🛡️' }, { role: 'tank', classe: 'Porte-Étendard', ic: '🚩' },
  { role: 'dps_m', classe: 'Sabreur', ic: '⚔️' }, { role: 'dps_d', classe: 'Tireur d\'élite', ic: '🏹' },
  { role: 'soutien', classe: 'Clairon', ic: '🎺' }, { role: 'soutien', classe: 'Chimiste', ic: '⚗️', poison: true },
  { role: 'soin', classe: 'Chirurgien', ic: '💚' }, { role: 'soin2', classe: 'Brancardier', ic: '✚' },
];

export const SORT = Object.fromEntries(SORTS.map((s) => [s.id, s]));
export const sortsDe = (b) => SORTS.filter((s) => s.b === b);
