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

export const SORT = Object.fromEntries(SORTS.map((s) => [s.id, s]));
export const sortsDe = (b) => SORTS.filter((s) => s.b === b);
