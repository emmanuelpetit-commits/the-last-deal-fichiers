# Fabrique en HTML/CSS (667x375, iPhone SE paysage) tous les ecrans valides de Factory UI pour Paper (write_html).
# Les textes viennent de pour-aylic-menus/fiches-info.json (ils font foi). Un gabarit = une fonction ; les 33 classes et 12 peuples
# sont le MEME gabarit rempli avec des donnees differentes : c'est ce qu'Aylic code une fois.
import os, sys, json
D = os.path.dirname(os.path.abspath(__file__))
G = open(os.path.join(D, '../menus-perso/paper/gen.py')).read().split('S = {}')[0]
IMG_ARG = sys.argv[1] if len(sys.argv) > 1 else None
sys.argv = sys.argv[:1]
exec(G)  # couleurs, ecran(), btn(), retour(), plaque(), panneau(), entete(), compteur(), barre(), img()
IMG = IMG_ARG or 'https://raw.githubusercontent.com/emmanuelpetit-commits/the-last-deal-fichiers/claude/project-thread-ek9mob/paper-tout/img/'
DATA = json.load(open(os.path.join(D, '../pour-aylic-menus/fiches-info.json')))
ROLE = {'bleu': BLEU, 'rouge': ROUGE, 'vert': VERT, 'doré': OR}
MAISON = {'La Compagnie': BLEU, 'The River': VERT, 'Les Bannis': ROUGE}
NOMS_CL = [c['nom'] for c in DATA['classes']]

def sans_article(n):
    if n in NOMS_CL: return n
    for a in ("Le ", "La ", "L'"):
        if n.startswith(a) and n[len(a):] in NOMS_CL: return n[len(a):]
    return n

def slug(t):
    import unicodedata, re
    t = unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower()
    return re.sub(r'[^a-z0-9]+', '-', t).strip('-')

def bloc(titre, contenu, nom, extra=''):
    return (f'<div data-name="{nom}" style="background:{PAPIER_F};border:2px solid {BOIS};border-radius:8px;padding:4px 7px;display:flex;flex-direction:column;gap:2px;{extra}">'
            f'<div style="{TITRE}font-size:10px;">★ {titre} ★</div>{contenu}</div>')

def puces(l):
    return ''.join(f'<div style="font-size:9.5px;">• {x}</div>' for x in l)

def pastille_role(c, d=26):
    return f'<div data-name="Pastille rôle" style="width:{d}px;height:{d}px;border-radius:{d//2}px;background:{ROLE[c["couleur_role"]]};border:2px solid {BOIS_F};flex:none;"></div>'

def jauge(lbl, n):
    pts = ''.join(f'<div style="width:9px;height:9px;border-radius:5px;background:{BLEU if i < n else PAPIER};border:1px solid {BOIS_F};"></div>' for i in range(5))
    return f'<div data-name="Jauge {lbl}" style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:9.5px;font-weight:700;"><div>{lbl}</div><div style="display:flex;gap:2px;">{pts}</div></div>'

def gros_btn(t, nom=None):
    return (f'<div data-name="{nom or "Bouton " + t}" style="background:{ROUGE};color:white;border:3px solid {BOIS_F};border-radius:10px;padding:6px 10px;'
            f'{TITRE}font-size:14px;text-align:center;display:flex;align-items:center;justify-content:center;">{t}</div>')

S = {}

# ---------- Fiche de classe (gabarit unique x 33) ----------
def fiche_classe(c):
    j = c['jauges']; im = os.path.basename(c['image']).replace('.webp', '.jpg')
    corps = (
        f'<div style="display:flex;justify-content:space-between;">{retour()}</div>'
        f'<div data-name="Fiche" style="flex:1;display:flex;gap:8px;background:{PAPIER};border:3px solid {BOIS};border-radius:12px;padding:6px;">'
        + img('classes/' + im, 150, 262, 'Illustration de la classe', 'object-fit:contain;border-radius:6px;') +
        '<div style="flex:1;display:flex;flex-direction:column;gap:4px;">'
        f'<div style="display:flex;gap:6px;align-items:flex-start;">'
        f'<div style="flex:1;display:flex;gap:6px;align-items:center;">{pastille_role(c, 30)}<div style="display:flex;flex-direction:column;">'
        f'<div data-name="Nom de la classe" style="{TITRE}font-size:18px;">{c["nom"].upper()}</div>'
        f'<div style="font-size:10px;"><b>{c["role"]}</b> · <i>{c["devise"]}</i></div>'
        f'<div style="font-size:9px;">Difficulté : <i>{c["difficulte"]}</i></div></div></div>'
        f'<div data-name="Jauges" style="width:150px;background:{PAPIER_F};border:2px solid {BOIS};border-radius:8px;padding:4px 6px;display:flex;flex-direction:column;gap:2px;">'
        + jauge('Encaisser', j['encaisser']) + jauge('Dégâts', j['degats']) + jauge('Aider le groupe', j['aider_le_groupe']) + jauge('Distance', j['distance']) + '</div></div>'
        + bloc('TON JEU', f'<div style="font-size:9.5px;">{c["ton_jeu"]}</div>', 'Ton jeu') +
        '<div style="display:flex;gap:6px;">' + bloc('EN GROUPE', puces(c['en_groupe']), 'En groupe', 'flex:1;') + bloc('EN SOLO', puces(c['en_solo']), 'En solo', 'flex:1;') + '</div>'
        '<div style="display:flex;gap:6px;align-items:stretch;">'
        + bloc('SPÉCIALISATIONS', '<div style="display:flex;gap:4px;">' + ''.join(
            f'<div data-name="Spé {i+1}" style="flex:1;background:{PAPIER};border-radius:6px;padding:2px 4px;font-size:8.5px;text-align:center;"><b>{s.split(":")[0].strip()}</b><br>{s.split(":",1)[1].strip() if ":" in s else ""}</div>'
            for i, s in enumerate(c['specialisations'])) + '</div>', 'Spécialisations', 'flex:1;')
        + f'<div style="width:118px;display:flex;">{gros_btn("CHOISIR " + c["nom"].upper(), "Bouton Choisir")}</div></div>'
        '</div></div>')
    return ecran('Fiche classe · ' + c['nom'], corps)

for c in DATA['classes']:
    S['classe-' + slug(c['nom'])] = ('Fiche classe · ' + c['nom'], fiche_classe(c))

# ---------- Fiche de peuple (gabarit unique x 12) ----------
def fiche_peuple(r):
    f = r['fiche_courte']; im = os.path.basename(r['image']).replace('.webp', '.jpg')
    chips = ''.join(f'<div data-name="Classe {sans_article(x)}" style="background:{PAPIER_F};border:1px solid {BOIS};border-radius:5px;padding:1px 4px;font-size:9px;font-weight:700;">{sans_article(x)}</div>' for x in r['classes_possibles'])
    corps = (
        f'<div style="display:flex;">{retour()}</div>'
        f'<div data-name="Fiche" style="flex:1;display:flex;gap:8px;background:{PAPIER};border:3px solid {BOIS};border-radius:12px;padding:6px;">'
        + img('races/' + im, 165, 262, 'Illustration du peuple (homme, femme, toise)', 'object-fit:contain;border-radius:6px;') +
        '<div style="flex:1;display:flex;flex-direction:column;gap:4px;">'
        f'<div data-name="Bandeau" style="background:{MAISON[r["maison"]]};color:white;border:2px solid {BOIS_F};border-radius:8px;padding:3px 10px;">'
        f'<div data-name="Nom du peuple" style="{TITRE}font-size:18px;">{r["nom"].upper()}</div><div style="font-size:10px;font-style:italic;">{r["maison"]} · {r["accroche"]}</div></div>'
        f'<div data-name="Taille" style="align-self:center;background:{PAPIER_F};border:2px solid {BOIS};border-radius:6px;padding:1px 10px;font-size:10px;font-weight:700;">Taille : {r["taille"]}</div>'
        + bloc("D'OÙ ILS VIENNENT", f'<div style="font-size:9.5px;">{f["d_ou_ils_viennent"]}</div>', "D'où ils viennent") +
        '<div style="display:flex;gap:6px;">' + bloc('POURQUOI CE CAMP', f'<div style="font-size:9.5px;">{f["pourquoi_ce_camp"]}</div>', 'Pourquoi ce camp', 'flex:1;')
        + bloc('EN JEU', f'<div style="font-size:9.5px;">{f["en_jeu"]}</div>', 'En jeu', 'flex:1;') + '</div>'
        '<div style="display:flex;gap:6px;align-items:stretch;">'
        + bloc('CLASSES POSSIBLES', f'<div style="display:flex;flex-wrap:wrap;gap:3px;">{chips}</div>', 'Classes possibles', 'flex:1;')
        + f'<div style="width:104px;display:flex;">{gros_btn("CHOISIR CE PEUPLE", "Bouton Choisir")}</div></div>'
        '</div></div>')
    return ecran('Fiche peuple · ' + r['nom'] + ' · ' + r['maison'], corps)

for r in DATA['races']:
    S['peuple-' + slug(r['nom'] + '-' + r['maison'])] = ('Fiche peuple · ' + r['nom'] + ' · ' + r['maison'], fiche_peuple(r))

# ---------- Page de faction (gabarit unique x 3) ----------
ACCR = {(r['nom'], r['maison']): r['accroche'] for r in DATA['races']}
def compte_roles(f):
    roles = {c['nom']: c['couleur_role'] for c in DATA['classes']}
    n = {'bleu': 0, 'rouge': 0, 'vert': 0, 'doré': 0}
    for x in f['classes']: n[roles[x]] += 1
    return n
def page_faction(f):
    b = os.path.basename(f['image']).replace('.webp', ''); n = compte_roles(f)
    peuples = ''.join(
        f'<div data-name="Peuple {p}" style="display:flex;gap:6px;align-items:center;border-bottom:1px solid {BOIS};padding:2px 0;">'
        + img(f'factions/{b}-peuple{i+1}.jpg', 44, 40, 'Portrait ' + p, 'border-radius:4px;') +
        f'<div><div style="{TITRE}font-size:12px;">{p}</div><div style="font-size:9px;font-style:italic;">{ACCR.get((p, f["nom"]), "")}</div></div></div>'
        for i, p in enumerate(f['peuples']))
    roles = ' · '.join(f'<span style="color:{ROLE[k]};font-weight:700;">●</span> {n[k]} {lbl}' for k, lbl in (('bleu', 'tanks'), ('rouge', 'dégâts'), ('vert', 'soins'), ('doré', 'soutien')) if n[k])
    corps = (
        f'<div style="display:flex;">{retour()}</div>'
        f'<div data-name="Page" style="flex:1;display:flex;gap:8px;background:{PAPIER};border:3px solid {BOIS};border-radius:12px;padding:6px;">'
        '<div style="flex:1;display:flex;flex-direction:column;gap:4px;">'
        f'<div data-name="Bandeau" style="align-self:flex-start;background:{MAISON[f["nom"]]};color:white;border:2px solid {BOIS_F};border-radius:8px;padding:2px 14px;{TITRE}font-size:18px;">{f["nom"].upper()}</div>'
        f'<div style="font-size:10px;font-style:italic;text-align:center;">« {f["devise"]} »</div>'
        + img(f'factions/{b}-scene.jpg', 360, 92, 'Illustration de la faction', 'border-radius:6px;align-self:center;') +
        f'<div data-name="Histoire" style="font-size:9.5px;">{f["origine"]}</div>'
        f'<div data-name="Classes par rôle" style="font-size:10px;"><span style="{TITRE}">SES {len(f["classes"])} CLASSES</span> · {roles}</div></div>'
        f'<div style="width:200px;display:flex;flex-direction:column;gap:4px;"><div style="{TITRE}font-size:13px;text-align:center;">SES PEUPLES</div>{peuples}'
        f'<div style="margin-top:auto;display:flex;">{gros_btn("REJOINDRE " + f["nom"].upper(), "Bouton Rejoindre")}</div></div>'
        '</div>')
    return ecran('Page faction · ' + f['nom'], corps)

for f in DATA['factions']:
    S['faction-' + slug(f['nom'])] = ('Page faction · ' + f['nom'], page_faction(f))

# ---------- Choix du camp ----------
f0 = DATA['factions'][0]; n0 = compte_roles(f0)
S['choix-camp'] = ('Choix du camp', ecran('Choix du camp',
    f'<div style="display:flex;align-items:center;gap:8px;">{btn("≡", nom="Bouton menu")}{plaque("CHOISIS TON CAMP")}</div>'
    '<div style="flex:1;display:flex;gap:10px;align-items:center;">'
    '<div data-name="Affiches (carrousel)" style="display:flex;gap:6px;align-items:center;">'
    + img('affiche-bannis.jpg', 88, 166, 'Affiche Les Bannis', 'border-radius:6px;')
    + img('affiche-compagnie.jpg', 118, 194, 'Affiche La Compagnie (choisie)', f'border-radius:6px;border:3px solid {OR};')
    + img('affiche-river.jpg', 86, 168, 'Affiche The River', 'border-radius:6px;') + '</div>'
    '<div style="flex:1;display:flex;flex-direction:column;gap:6px;">'
    + panneau(f'<div style="display:flex;justify-content:space-between;align-items:center;"><div style="{TITRE}font-size:16px;">LA COMPAGNIE</div>'
              f'<div data-name="Bouton i" style="width:20px;height:20px;border-radius:10px;border:2px solid {BOIS_F};font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;">i</div></div>'
              f'<div style="font-size:9.5px;font-style:italic;text-align:center;">« {f0["devise"]} »</div>'
              + img('factions/mini-compagnie.jpg', 260, 58, 'Illustration de la faction', 'border-radius:4px;align-self:center;') +
              f'<div style="{TITRE}font-size:10px;text-align:center;">PEUPLES</div><div style="display:flex;gap:4px;justify-content:center;">'
              + ''.join(f'<div data-name="Peuple {p}" style="background:{BLEU};color:white;border-radius:5px;padding:2px 5px;font-size:9px;font-weight:700;">{p}</div>' for p in f0['peuples']) +
              f'</div><div style="font-size:9.5px;text-align:center;">{len(f0["classes"])} classes · <span style="color:{BLEU}">●</span> {n0["bleu"]} · <span style="color:{ROUGE}">●</span> {n0["rouge"]} · <span style="color:{VERT}">●</span> {n0["vert"]} · <span style="color:{OR}">●</span> {n0["doré"]}</div>',
              'Panneau de la faction choisie') +
    f'<div style="display:flex;">{gros_btn("REJOINDRE LA COMPAGNIE", "Bouton Rejoindre")}</div></div></div>'))

# ---------- Création du perso ----------
def chip(t, sel=False, info=False, sous=''):
    i = f'<div style="position:absolute;top:-5px;right:-5px;width:14px;height:14px;border-radius:7px;background:{PAPIER};border:1px solid {BOIS_F};font-size:9px;font-weight:700;display:flex;align-items:center;justify-content:center;">i</div>' if info else ''
    return (f'<div data-name="Choix {t}" style="position:relative;box-sizing:border-box;width:73px;background:{OR if sel else PAPIER};border:2px solid {BOIS_F};border-radius:7px;padding:3px 5px;font-size:10px;font-weight:700;text-align:center;">'
            f'{t}{"<br><span style=font-size:8px;font-weight:400;>" + sous + "</span>" if sous else ""}{i}</div>')
cls = [c for c in DATA['classes'] if c['maison'] == 'La Compagnie']
def chip_cl(c, sel=False):
    return (f'<div data-name="Classe {c["nom"]}" style="display:flex;box-sizing:border-box;width:74px;align-items:center;gap:3px;background:{OR if sel else PAPIER};border:2px solid {BOIS_F};border-radius:7px;padding:2px 3px;font-size:8px;font-weight:700;">'
            f'{pastille_role(c, 12)}{c["nom"]}</div>')
S['creation-perso'] = ('Création du perso', ecran('Création du perso',
    f'<div style="display:flex;">{retour("‹ LA COMPAGNIE")}</div>'
    '<div style="flex:1;display:flex;gap:8px;">'
    '<div style="width:150px;display:flex;flex-direction:column;gap:5px;">'
    f'<div style="{TITRE}font-size:12px;color:{PAPIER};">★ PEUPLE ★</div>'
    '<div data-name="Peuples" style="display:flex;flex-wrap:wrap;gap:4px;">'
    + chip('Humains', True, True, '1,75 m') + chip('Les Gros-Bras', sous='2,17 m') + chip('Les Gris', sous='1,50 m') + chip('Les Notables', sous='2,00 m') + '</div>'
    f'<div style="{TITRE}font-size:12px;color:{PAPIER};">★ CORPS ★</div>'
    '<div data-name="Corps" style="display:flex;flex-wrap:wrap;gap:4px;">' + chip('Homme', True) + chip('Femme') + '</div>'
    f'<div data-name="Champ nom" style="margin-top:auto;background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:4px 8px;{TITRE}font-size:14px;">Blackmore</div></div>'
    '<div data-name="Perso" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;">'
    + img('perso-3d-cuirassier.png', 120, 210, 'Vrai perso en 3D (tourne au doigt)', 'object-fit:contain;')
    + btn('⟳ tourne-le', nom='Bouton tourner') +
    f'<div data-name="Accroche du peuple" style="background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:2px 8px;font-size:9px;font-style:italic;">Humains : Ceux qui ont signé le contrat. <b>En savoir plus ›</b></div></div>'
    '<div style="width:230px;display:flex;flex-direction:column;gap:5px;">'
    f'<div style="{TITRE}font-size:12px;color:{PAPIER};">★ CLASSE ★</div>'
    '<div data-name="Classes" style="display:flex;flex-wrap:wrap;gap:3px;">' + ''.join(chip_cl(c, i == 0) for i, c in enumerate(cls)) + '</div>'
    + panneau(f'<div style="display:flex;align-items:center;gap:6px;">{pastille_role(cls[0], 22)}<div><div style="{TITRE}font-size:13px;">CUIRASSIER</div><div style="font-size:9px;"><b>Tank</b> · <i>{cls[0]["devise"]}</i></div></div>'
              f'<div data-name="Bouton i" style="margin-left:auto;width:20px;height:20px;border-radius:10px;border:2px solid {BOIS_F};font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;">i</div></div>', 'Classe choisie') +
    f'<div style="margin-top:auto;display:flex;">{gros_btn("ENTRER DANS LA PARTIE", "Bouton Entrer")}</div></div></div>'))

os.makedirs(os.path.join(D, 'html'), exist_ok=True)
for k, (nom, h) in S.items():
    open(os.path.join(D, 'html', k + '.html'), 'w').write(h)
json.dump([{'fichier': k + '.html', 'nom': n} for k, (n, _) in S.items()], open(os.path.join(D, 'html', 'liste.json'), 'w'), ensure_ascii=False, indent=1)
ap = '<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Rye&family=Lora:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet"><body style="background:#888;display:flex;flex-wrap:wrap;gap:16px;padding:16px;">' + ''.join(h for _, h in S.values()) + '</body>'
open(os.path.join(D, 'apercu.html'), 'w').write(ap)
print(len(S), 'écrans')
