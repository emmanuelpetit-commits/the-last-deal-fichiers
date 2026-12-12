# 1) Ecran de combat en calques (HUD 667x375 par-dessus le monde 3D) -> html/combat.html
# 2) Maquette cliquable : prototype/index.html, tous les ecrans relies (meme HTML que Paper)
import os, sys, json, re, unicodedata, shutil
D = os.path.dirname(os.path.abspath(__file__))
MP = os.path.join(D, '../menus-perso/paper')
exec(open(os.path.join(MP, 'gen.py')).read().split('S = {}')[0])
IMG = sys.argv[1] if len(sys.argv) > 1 else 'https://raw.githubusercontent.com/emmanuelpetit-commits/the-last-deal-fichiers/main/paper-tout/img/'

SVG_BULLE = '<svg data-name="Icône bulle" width="13" height="11" viewBox="0 0 13 11"><path d="M1 1h11v7H5l-3 2.5V8H1z" fill="none" stroke="#3B2A1A" stroke-width="1.5" stroke-linejoin="round"/></svg>'
def SVG_MICRO(c='#3B2A1A', s=10):
    return f'<svg data-name="Icône micro" width="{s}" height="{s+2}" viewBox="0 0 10 12"><rect x="3" y="0.5" width="4" height="7" rx="2" fill="{c}"/><path d="M1.5 5.5a3.5 3.5 0 0 0 7 0M5 9v2.5" fill="none" stroke="{c}" stroke-width="1.3"/></svg>'
SVG_ENVOI = '<svg data-name="Icône envoyer" width="12" height="12" viewBox="0 0 12 12"><path d="M1 6l10-5-3 10-2-4z" fill="#3B2A1A"/></svg>'
SVG_CLAVIER = '<svg data-name="Icône clavier" width="13" height="9" viewBox="0 0 13 9"><rect x="0.5" y="0.5" width="12" height="8" rx="1.5" fill="none" stroke="#3B2A1A"/><path d="M3 3h1M6 3h1M9 3h1M3 6h7" stroke="#3B2A1A"/></svg>'
SVG_FILTRE = '<svg data-name="Icône filtres" width="11" height="11" viewBox="0 0 11 11"><path d="M1 1h9L6.5 5.5V10l-2-1V5.5z" fill="none" stroke="#3B2A1A" stroke-width="1.2"/></svg>'
def A(nom, x, y, w, h, extra='', inner=''):
    return f'<div data-name="{nom}" style="position:absolute;left:{x}px;top:{y}px;width:{w}px;height:{h}px;box-sizing:border-box;{extra}">{inner}</div>'
CADRE = f'background:{PAPIER};border:2px solid {BOIS};border-radius:6px;'
def pbar(c, pct, w=40, h=5):
    return f'<div style="width:{w}px;height:{h}px;background:#2a1a10;border-radius:3px;display:flex;overflow:hidden;"><div style="width:{pct}%;background:{c};"></div></div>'
ROLEC = {'tank': BLEU, 'degats': ROUGE, 'soin': VERT, 'soutien': OR}
def membre(n, role, pct, buff='', debuff=''):
    return (f'<div data-name="Membre {n}" style="display:flex;align-items:center;gap:2px;height:12px;font-size:8px;font-weight:700;{TXT}color:{ENCRE};">'
            f'<div data-name="Logo rôle" style="width:9px;height:9px;border-radius:2px;background:{ROLEC[role]};"></div><div style="width:20px;">{n}</div>'
            f'<div data-name="Buffs" style="width:8px;font-size:7px;">{buff}</div>{pbar(VERT, pct, 30)}<div data-name="Debuffs" style="width:8px;font-size:7px;">{debuff}</div></div>')
def rond(nom, x, y, d, coul, ic, badge=''):
    b = f'<div data-name="Badge {nom}" style="position:absolute;right:-3px;top:-3px;width:{d//3}px;height:{d//3}px;border-radius:50%;background:{PAPIER};border:2px solid {OR};font-size:{d//6}px;display:flex;align-items:center;justify-content:center;">{badge}</div>' if badge else ''
    return A('Bouton ' + nom, x, y, d, d, f'border-radius:50%;background:{coul};border:3px solid {BOIS};display:flex;align-items:center;justify-content:center;font-size:{d*0.42:.0f}px;color:white;', ic + b)

hud = (
    A('Monde 3D (placeholder)', 0, 0, 667, 375, '', img('monde-combat.jpg', 667, 375, 'Image du monde (à remplacer par le jeu)'))
    + A('Bouton menu ≡', 6, 5, 22, 16, CADRE + f'font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;{TXT}', '≡')
    + A('Bouton Chat', 32, 5, 26, 16, CADRE + 'display:flex;align-items:center;justify-content:center;', SVG_BULLE + A('Pastille non lus', 18, -6, 12, 12, f'border-radius:50%;background:{ROUGE};color:white;font-size:7px;font-weight:700;display:flex;align-items:center;justify-content:center;{TXT}', '3'))
    + A('Bouton Micro (vocal)', 62, 5, 20, 16, CADRE + f'display:flex;align-items:center;justify-content:center;box-shadow:0 0 6px {VERT};', SVG_MICRO(VERT))
    + A('Groupe (2 colonnes)', 6, 28, 186, 58, CADRE + 'display:flex;gap:4px;padding:2px 3px;',
        '<div style="display:flex;flex-direction:column;">' + membre('Ana', 'soin', 80, '💪') + membre('Bob', 'tank', 50, '', '🩸') + membre('Cid', 'degats', 30, '', '💀') + membre('Dor', 'soutien', 85, '🐾') + '</div>'
        '<div style="display:flex;flex-direction:column;">' + membre('Eli', 'soutien', 90) + membre('Fan', 'degats', 20, '', '💀') + membre('Gus', 'tank', 70, '', '⛓') + '</div>')
    + A('Mes barres (debout)', 6, 113, 72, 86, CADRE + 'display:flex;gap:4px;padding:3px;align-items:flex-end;',
        ''.join(f'<div data-name="Barre {n}" style="display:flex;flex-direction:column;align-items:center;gap:1px;"><div style="width:7px;height:62px;background:#2a1a10;border-radius:3px;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;"><div style="height:{p}%;background:{c};"></div></div><div style="font-size:7px;">{i}</div></div>'
                for n, c, p, i in (('Vie', VERT, 85, '❤'), ('Magie', BLEU, 70, '💧'), ('Endurance', OR, 90, '⚡')))
        + f'<div style="display:flex;flex-direction:column;gap:3px;"><div data-name="Potion vie" style="width:18px;height:18px;border-radius:50%;background:{ROUGE};border:2px solid {BOIS};font-size:7px;color:white;display:flex;align-items:flex-end;justify-content:flex-end;">3</div>'
          f'<div data-name="Potion magie" style="width:18px;height:18px;border-radius:50%;background:{BLEU};border:2px solid {BOIS};font-size:7px;color:white;display:flex;align-items:flex-end;justify-content:flex-end;">2</div></div>')
    + A('Badge FURTIF', 297, 4, 76, 20, CADRE + f'font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;{TXT}', '👻 FURTIF')
    + A('Mission', 500, 4, 160, 16, CADRE + f'font-size:8px;font-weight:700;display:flex;align-items:center;justify-content:center;{TXT}', 'Garde les 8 en vie · 3/5 ennemis')
    + A('Joystick', 28, 215, 128, 128, 'border-radius:50%;border:2px solid rgba(255,255,255,0.35);background:rgba(255,255,255,0.06);',
        '<div data-name="Manche" style="position:absolute;left:36px;top:36px;width:52px;height:52px;border-radius:50%;background:rgba(255,255,255,0.3);"></div>')
    + rond('Sprint', 96, 198, 30, '#2a3550', '🐎') + rond('Se cacher', 130, 214, 32, VIOLET, '🤠') + rond('Cibler', 150, 248, 30, '#2a3550', '◎')
    + A('Mon incantation', 280, 304, 108, 14, f'{TXT}font-size:8px;color:white;display:flex;flex-direction:column;align-items:center;',
        '<div>🔥 Trait de feu</div>' + pbar(ROUGE, 70, 108, 4))
    + A('Cadre de la cible', 243, 328, 182, 18, CADRE + f'display:flex;align-items:center;gap:4px;padding:0 6px;font-size:9px;font-weight:700;{TXT}',
        '<div>Brute</div>' + pbar(OR, 70, 70, 6) + '<div data-name="États négatifs" style="font-size:8px;">⛓ 8s · 🩸 4s</div>')
    + rond('Frapper (gros)', 570, 268, 86, ROUGE, '⚔', '🔥')
    + rond('Soigner', 506, 300, 54, VERT, '✚', '🩹')
    + rond('Protéger', 506, 246, 52, BLEU, '🛡', '🛡')
    + rond('Renforcer', 544, 206, 50, OR, '✊', '🤠')
    + rond('Entraver', 600, 200, 52, '#2b6c72', '➰', 'z')
)
combat = f'<div data-name="Écran de combat (HUD)" style="position:relative;width:667px;height:375px;overflow:hidden;border-radius:18px;{TXT}color:{ENCRE};">{hud}</div>'
open(os.path.join(D, 'html', 'combat.html'), 'w').write(combat)


# ---------- Chat (3 etats) + Ma Bande ----------
CANAUX = [('Tout', OR), ('Groupe', BLEU), ('Bande', VERT), ('Maison', ROUGE), ('Privé', VIOLET)]
CC = dict(CANAUX); CC['Système'] = BOIS_F
def ligne(canal, qui, txt, heure='', petit=False):
    fs = 8 if petit else 9
    if canal == 'Système':
        return f'<div data-name="Message système" style="display:flex;justify-content:space-between;gap:6px;font-size:{fs}px;font-style:italic;color:{GRIS};{TXT}"><span>{txt}</span><span style="font-size:7px;">{heure}</span></div>'
    return (f'<div data-name="Message {qui}" style="display:flex;gap:4px;align-items:baseline;font-size:{fs}px;{TXT}color:{"white" if petit else ENCRE};">'
            f'<div data-name="Étiquette {canal}" style="background:{CC[canal]};color:white;border-radius:3px;padding:0 3px;font-size:{fs-1}px;font-weight:700;">{canal}</div>'
            f'<div style="flex:1;"><b>{qui} :</b> {txt}</div>' + (f'<div style="font-size:7px;color:{GRIS};">{heure}</div>' if heure else '') + '</div>')
def puce(t, nom=None):
    return f'<div data-name="{nom or "Réponse rapide " + t}" style="background:{PAPIER};border:1.5px solid {BOIS_F};border-radius:9px;padding:1px 7px;font-size:8px;font-weight:700;{TXT}color:{ENCRE};white-space:nowrap;">{t}</div>'
def petitbtn(nom, inner, fond=PAPIER):
    return f'<div data-name="{nom}" style="width:22px;height:18px;border-radius:5px;background:{fond};border:1.5px solid {BOIS_F};display:flex;align-items:center;justify-content:center;">{inner}</div>'
apercu = A('Chat aperçu (mi-ouvert)', 196, 28, 280, 70, f'background:rgba(30,18,10,0.78);border:1.5px solid {BOIS};border-radius:8px;padding:4px 6px;display:flex;flex-direction:column;gap:2px;',
    ligne('Groupe', 'Ana', '« Je tank la brute, soignez-moi ! »', petit=True) + ligne('Bande', 'Gus', '« On se retrouve au fort ce soir »', petit=True) + ligne('Groupe', 'Bob', '« Attention derrière toi »', petit=True)
    + f'<div data-name="Qui parle" style="display:flex;gap:3px;align-items:center;font-size:7px;color:#9fd89a;{TXT}">{SVG_MICRO("#9fd89a", 7)} Ana parle · vocal du groupe</div>'
    + '<div data-name="Actions rapides" style="display:flex;gap:4px;align-items:center;margin-top:1px;">' + puce('OK !') + puce('Aide-moi') + puce("J'arrive")
    + '<div style="flex:1"></div>' + petitbtn('Bouton Parler (maintenir)', SVG_MICRO(VERT), PAPIER) + petitbtn('Bouton Clavier', SVG_CLAVIER) + petitbtn('Bouton Agrandir', '<b style="font-size:9px">⤢</b>') + '</div>')
ecran_apercu = combat.replace('</div>', '', 0)[:-6] + apercu + '</div>'
def onglets(actif):
    return '<div data-name="Filtres (onglets)" style="display:flex;gap:3px;align-items:center;">' + ''.join(
        f'<div data-name="Onglet {n}" style="background:{c if n == actif else PAPIER};color:{"white" if n == actif else c};border:1.5px solid {c};border-radius:6px;padding:1px 6px;font-size:9px;font-weight:700;{TXT}">{n}</div>' for n, c in CANAUX) + '</div>'
MSGS = [('Groupe', 'Eli', 'On focus la Brute en premier !', '20:17'), ('Bande', 'Ana', "Parfait, j'ai mon gros coup dans 8 secondes.", '20:18'),
        ('Maison', 'Cid', "Quelqu'un dispo pour le fort ce soir ?", '20:19'), ('Système', '', 'Gus a rejoint la Bande', '20:19'),
        ('Bande', 'Gus', "Salut ! Merci pour l'invitation.", '20:20'), ('Groupe', 'Bob', 'Brute à 40 % ! On garde la pression.', '20:22'),
        ('Privé', 'Dora → toi', 'Tu me passes des potions après ?', '20:23')]
def panneau_chat(actif='Tout', msgs=MSGS):
    corps = (f'<div data-name="Haut du chat" style="display:flex;justify-content:space-between;align-items:center;">{onglets(actif)}'
             f'<div style="display:flex;gap:3px;">{petitbtn("Bouton Filtres", SVG_FILTRE)}{petitbtn("Bouton Fermer", "<b style=font-size:10px>✕</b>")}</div></div>'
             f'<div data-name="Barre vocale" style="display:flex;align-items:center;gap:4px;background:{PAPIER_F};border-radius:5px;padding:2px 5px;font-size:8px;{TXT}">{SVG_MICRO(VERT, 8)}<b>Vocal</b> · 3 connectés · Ana parle<div style="flex:1"></div>{puce("Maintenir pour parler", "Bouton Parler (maintenir)")}</div>'
             f'<div data-name="Liste des messages" style="flex:1;display:flex;flex-direction:column;gap:4px;overflow:hidden;background:#fbf4e2;border:1px solid {PAPIER_F};border-radius:5px;padding:4px;">'
             + ''.join(ligne(*m) for m in msgs if m[0] == 'Système' or actif in ('Tout', m[0])) + '</div>'
             + '<div data-name="Réponses rapides" style="display:flex;gap:3px;">' + puce('OK !') + puce('Aide-moi') + puce("J'arrive") + puce('Merci') + '</div>'
             f'<div data-name="Écrire" style="display:flex;gap:4px;align-items:center;">'
             f'<div data-name="Canal d\'envoi" style="background:{CC[actif] if actif != "Tout" else BLEU};color:white;border-radius:5px;padding:2px 5px;font-size:8px;font-weight:700;{TXT}">{actif if actif != "Tout" else "Groupe"} ▾</div>'
             f'<div data-name="Champ texte" style="flex:1;background:white;border:1.5px solid {BOIS};border-radius:6px;padding:3px 6px;font-size:9px;color:{GRIS};font-style:italic;{TXT}">Écris ton message…</div>'
             + petitbtn('Bouton Micro', SVG_MICRO(VERT)) + petitbtn('Bouton Envoyer', SVG_ENVOI, OR) + '</div>')
    return A('Chat grand ouvert', 0, 0, 300, 375, f'background:{PAPIER};border-right:4px solid {BOIS};border-radius:18px 0 0 18px;padding:8px;display:flex;flex-direction:column;gap:5px;{TXT}color:{ENCRE};', corps)
def ecran_ouvert(actif='Tout', extra=''):
    return combat[:-6] + A('Voile', 300, 0, 367, 375, 'background:rgba(0,0,0,0.25);') + panneau_chat(actif) + extra + '</div>'
def inter(n, on=True):
    return (f'<div data-name="Interrupteur {n}" style="display:flex;justify-content:space-between;align-items:center;font-size:9px;{TXT}"><span>{n}</span>'
            f'<div style="width:22px;height:12px;border-radius:6px;background:{VERT if on else GRIS};display:flex;justify-content:{"flex-end" if on else "flex-start"};padding:1px;box-sizing:border-box;"><div style="width:10px;height:10px;border-radius:50%;background:white;"></div></div></div>')
filtres = A('Fenêtre Filtres', 310, 40, 220, 250, f'background:{PAPIER};border:3px solid {BOIS};border-radius:10px;padding:8px;display:flex;flex-direction:column;gap:5px;{TXT}color:{ENCRE};',
    f'<div style="display:flex;justify-content:space-between;align-items:center;"><b style="{TITRE}font-size:13px;">Filtres du chat</b>{petitbtn("Bouton Fermer les filtres", "<b style=font-size:10px>✕</b>")}</div>'
    '<div style="font-size:8px;color:' + GRIS + ';">Choisis ce que tu vois dans « Tout » et dans l\'aperçu.</div>'
    + inter('Groupe') + inter('Bande') + inter('Maison') + inter('Privé') + inter('Messages du système')
    + f'<div style="height:1px;background:{PAPIER_F};"></div>' + inter('Bulles au-dessus des têtes') + inter('Masquer les gros mots') + inter('En combat : seulement groupe et privé', False)
    + f'<div data-name="Joueurs ignorés" style="font-size:9px;display:flex;justify-content:space-between;"><span>Joueurs ignorés : 2</span><u>Gérer</u></div>')
# Ma Bande (ouvert par la porte Bande du menu)
RANGC = {'Chef': ROUGE, 'Lieutenant': OR, 'Membre': PAPIER_F, 'Recrue': PAPIER}
def mrow(n, cl, niv, rang, en_ligne=True):
    return (f'<div data-name="Membre {n}" style="display:flex;align-items:center;gap:3px;background:#fbf4e2;border:1px solid {PAPIER_F};border-radius:5px;padding:2px 5px;font-size:9px;{TXT}">'
            f'<div data-name="En ligne" style="width:7px;height:7px;border-radius:50%;background:{VERT if en_ligne else GRIS};"></div><b style="width:62px;">{n}</b>'
            f'<div style="width:66px;color:{GRIS};">{cl}</div><div style="width:34px;">Niv. {niv}</div>'
            f'<div data-name="Rang" style="background:{RANGC[rang]};color:{"white" if rang in ("Chef",) else ENCRE};border:1px solid {BOIS_F};border-radius:4px;padding:0 3px;font-size:7px;font-weight:700;white-space:nowrap;">{rang}</div></div>')
def action(t, s):
    return (f'<div data-name="Bouton {t}" style="background:{PAPIER};border:2px solid {BOIS_F};border-radius:7px;padding:3px 7px;display:flex;flex-direction:column;{TXT}">'
            f'<b style="font-size:10px;">{t} ›</b><span style="font-size:7.5px;color:{GRIS};">{s}</span></div>')
bande = ecran('Ma Bande', entete(retour('‹ RETOUR AU MENU'), 'Ma Bande', compteur('9 en ligne / 24'))
  + '<div data-name="Corps" style="display:flex;gap:8px;flex:1;min-height:0;">'
  + panneau(f'<div style="display:flex;align-items:center;gap:6px;"><div data-name="Blason" style="width:30px;height:34px;background:{ROUGE};border:2px solid {OR};border-radius:3px 3px 12px 12px;color:{OR};display:flex;align-items:center;justify-content:center;{TITRE}font-size:14px;">S</div>'
            f'<div><div style="{TITRE}font-size:14px;">Les Crotales</div><div style="font-size:8px;color:{GRIS};">La Compagnie · 24 membres · ton rang : Lieutenant</div></div></div>'
            + mrow('Blackmore', 'Cuirassier', 12, 'Chef') + mrow('Élise', 'Pisteur', 11, 'Lieutenant') + mrow('Garrick', 'Ingénieur', 10, 'Membre')
            + mrow('Lemoine', 'Chirurgien', 10, 'Membre') + mrow('Maya', 'Fusilier', 9, 'Membre', False) + mrow('Perrin', 'Duelliste', 7, 'Recrue', False),
            'Membres de la Bande', 'flex:1.25;overflow:hidden;')
  + panneau(f'<div style="{TITRE}font-size:12px;">Mot du chef</div><div data-name="Mot du chef" style="font-size:10px;font-style:italic;">« Raid au fort Blackmore samedi 21 h. Il manque 1 soigneur ! »</div>'
            f'<div data-name="Événement" style="background:{PAPIER_F};border-radius:5px;padding:4px;font-size:9px;"><b>Samedi 21 h · Siège du fort</b><br>9 inscrits</div>'
            + btn('Je viens', VERT, 'white', 10, '3px 8px', 'Bouton Je viens'), 'Annonces', 'flex:0.8;')
  + '<div data-name="Actions de la Bande" style="flex:1;display:flex;flex-direction:column;gap:4px;">'
  + action('Inviter un ami', 'Envoie une invitation à un joueur.') + action('Chat de la Bande', 'Écris à tous les membres.') + action('Vocal de la Bande', 'Rejoins le salon vocal.')
  + action('Rangs et droits', 'Qui peut inviter, renvoyer, ouvrir le coffre.') + action('Coffre de la Bande', 'Dépose et prends des objets.') + action('Événements', 'Inscris-toi aux sorties.')
  + btn('Quitter la Bande', ROUGE, 'white', 9, '2px 6px', 'Bouton Quitter la Bande') + '</div></div>')
for k, h in (('chat-1-ferme', combat), ('chat-2-apercu', ecran_apercu), ('chat-3-ouvert', ecran_ouvert()), ('chat-4-filtres', ecran_ouvert('Tout', filtres)), ('chat-5-bande-onglet', ecran_ouvert('Bande')), ('ma-bande', bande)):
    os.makedirs(os.path.join(D, 'html', 'chat'), exist_ok=True); open(os.path.join(D, 'html', 'chat', k + '.html'), 'w').write(h)

# ---------- Maquette cliquable ----------
def slug(t):
    t = unicodedata.normalize('NFD', t).encode('ascii', 'ignore').decode().lower(); return re.sub(r'[^a-z0-9]+', '-', t).strip('-')
P = os.path.join(D, 'prototype'); os.makedirs(P, exist_ok=True)
ecrans = {}
for f in json.load(open(os.path.join(D, 'html', 'liste.json'))):
    ecrans[f['fichier'][:-5]] = (f['nom'], open(os.path.join(D, 'html', f['fichier'])).read())
for k in ('1-menu', '2-mon-perso', '3-sac', '4-niveau', '5-specialites', '6-competences', '7-raccourcis', '8-atouts'):
    h = open(os.path.join(MP, 'html', k + '.html')).read()
    ecrans['menu-' + k] = (re.search(r'data-name="([^"]+)"', h).group(1), h)
ecrans['combat'] = ('Écran de combat (chat fermé)', combat)
ecrans['chat-apercu'] = ('Chat : aperçu pendant le combat', ecran_apercu)
ecrans['chat-ouvert'] = ('Chat : grand ouvert', ecran_ouvert())
ecrans['chat-bande'] = ('Chat : onglet Bande', ecran_ouvert('Bande'))
ecrans['chat-filtres'] = ('Chat : filtres', ecran_ouvert('Tout', filtres))
ecrans['ma-bande'] = ('Ma Bande (la guilde)', bande)
def local(h):
    return re.sub(r'https://raw\.githubusercontent\.com/[^"]+?/img/', 'img/', h)
DATA = json.load(open(os.path.join(D, 'fiches-info.json')))
CL = {c['nom']: 'classe-' + slug(c['nom']) for c in DATA['classes']}
PE = {(r['nom'], r['maison']): 'peuple-' + slug(r['nom'] + '-' + r['maison']) for r in DATA['races']}
nav = {  # ecran -> {debut du data-name -> ecran cible}
 'choix-camp': {'Bouton i': 'faction-la-compagnie', 'Bouton Rejoindre': 'creation-perso', 'Affiche Les Bannis': 'faction-les-bannis', 'Affiche The River': 'faction-the-river', 'Affiche La Compagnie': 'faction-la-compagnie'},
 'creation-perso': {'Bouton Retour': 'choix-camp', 'Choix Humains': PE[('Humains', 'La Compagnie')], 'Choix Les Gros-Bras': PE[('Les Gros-Bras', 'La Compagnie')], 'Choix Les Gris': PE[('Les Gris', 'La Compagnie')], 'Choix Les Notables': PE[('Les Notables', 'La Compagnie')], 'Accroche du peuple': PE[('Humains', 'La Compagnie')], 'Bouton i': CL['Cuirassier'], 'Bouton Entrer': 'combat', **{'Classe ' + n: v for n, v in CL.items()}},
 'combat': {'Bouton menu': 'menu-1-menu', 'Bouton Chat': 'chat-apercu'},
 'chat-apercu': {'Bouton menu': 'menu-1-menu', 'Bouton Chat': 'combat', 'Bouton Clavier': 'chat-ouvert', 'Bouton Agrandir': 'chat-ouvert', 'Chat aperçu': 'chat-ouvert'},
 'chat-ouvert': {'Bouton Fermer': 'combat', 'Bouton Filtres': 'chat-filtres', 'Onglet Bande': 'chat-bande', 'Onglet Tout': 'chat-ouvert'},
 'chat-bande': {'Bouton Fermer': 'combat', 'Bouton Filtres': 'chat-filtres', 'Onglet Tout': 'chat-ouvert'},
 'chat-filtres': {'Bouton Fermer les filtres': 'chat-ouvert', 'Bouton Fermer': 'combat'},
 'ma-bande': {'Bouton Retour': 'menu-1-menu', 'Bouton Chat de la Bande': 'chat-bande'},
 'menu-1-menu': {'Bouton Retour': 'combat', 'Porte Mon perso': 'menu-2-mon-perso', 'Porte Sac': 'menu-3-sac', 'Porte Spécialités': 'menu-5-specialites', 'Porte Compétences': 'menu-6-competences', 'Porte Raccourcis': 'menu-7-raccourcis', 'Porte Atouts': 'menu-8-atouts', 'Porte Bande': 'ma-bande'},
 'menu-4-niveau': {'Bouton DÉPENSER': 'menu-5-specialites', 'Bouton PLUS TARD': 'combat'},
 'menu-5-specialites': {'Bouton VALIDER': 'menu-1-menu', 'Bouton ANNULER': 'menu-1-menu'},
 'menu-6-competences': {'Bouton METTRE': 'menu-7-raccourcis'},
}
for f in DATA['factions']:
    nav['faction-' + slug(f['nom'])] = {'Bouton Retour': 'choix-camp', 'Bouton Rejoindre': 'creation-perso', **{'Peuple ' + p: PE[(p, f['nom'])] for p in f['peuples']}}
for k in ecrans:
    nav.setdefault(k, {})
    if k.startswith('classe-') or k.startswith('peuple-'): nav[k].update({'Bouton Retour': 'creation-perso', 'Bouton Choisir': 'creation-perso'})
    if k.startswith('menu-') and k != 'menu-1-menu': nav[k].setdefault('Bouton Retour', 'menu-1-menu')
ordre = ['choix-camp'] + ['faction-' + slug(f['nom']) for f in DATA['factions']] + ['creation-perso'] + list(CL.values()) + list(PE.values()) + ['combat', 'chat-apercu', 'chat-ouvert', 'chat-bande', 'chat-filtres', 'ma-bande'] + [k for k in ecrans if k.startswith('menu-')]
secs = ''.join(f'<section id="{k}" data-titre="{ecrans[k][0]}" hidden>{local(ecrans[k][1])}</section>' for k in ordre)
opts = ''.join(f'<option value="{k}">{ecrans[k][0]}</option>' for k in ordre)
page = f'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>The Last Deal · maquette cliquable de l'interface</title>
<link href="https://fonts.googleapis.com/css2?family=Rye&family=Lora:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<style>body{{margin:0;background:#141010;color:#eee;font-family:Lora,serif;display:flex;flex-direction:column;align-items:center;gap:10px;padding:10px}}
#tel{{width:667px;height:375px;transform-origin:top left}}#cadre{{position:relative}}
[data-cible]{{cursor:pointer;outline:2px dashed transparent;outline-offset:1px;transition:outline-color .2s}}
body.aide [data-cible]{{outline-color:#E3B341}}
#barre{{display:flex;gap:8px;align-items:center;flex-wrap:wrap;justify-content:center;font-size:14px}}
select,button{{font:inherit;padding:4px 8px;border-radius:6px}}#toast{{min-height:20px;color:#E3B341}}</style></head><body>
<div id="barre"><b>Maquette cliquable</b><button id="prec">◀</button><select id="choix">{opts}</select><button id="suiv">▶</button>
<label><input type="checkbox" id="aide"> montrer ce qui est cliquable</label></div>
<div id="cadre"><div id="tel">{secs}</div></div><div id="toast"></div>
<script>
var NAV={json.dumps(nav, ensure_ascii=False)};var ORDRE={json.dumps(ordre)};var cur="";
function voir(k){{if(!document.getElementById(k))return;ORDRE.forEach(function(x){{document.getElementById(x).hidden=(x!==k)}});cur=k;document.getElementById("choix").value=k;location.hash=k;marquer();toast("")}}
function cible(k,n){{var m=NAV[k]||{{}};for(var p in m){{if(n.indexOf(p)===0)return m[p]}}return null}}
function marquer(){{document.querySelectorAll("#"+cur+" [data-name]").forEach(function(e){{if(cible(cur,e.dataset.name))e.setAttribute("data-cible","1")}})}}
function toast(t){{document.getElementById("toast").textContent=t}}
document.getElementById("tel").addEventListener("click",function(ev){{var e=ev.target.closest("[data-name]");while(e){{var c=cible(cur,e.dataset.name);if(c){{voir(c);return}}e=e.parentElement&&e.parentElement.closest("[data-name]")}}
var n=ev.target.closest("[data-name]");if(n&&/Bouton|Porte|Onglet|Choix|Classe/.test(n.dataset.name))toast("« "+n.dataset.name+" » : écran pas encore dessiné, ou action dans l'écran même.")}});
document.getElementById("choix").onchange=function(){{voir(this.value)}};
document.getElementById("prec").onclick=function(){{voir(ORDRE[(ORDRE.indexOf(cur)-1+ORDRE.length)%ORDRE.length])}};
document.getElementById("suiv").onclick=function(){{voir(ORDRE[(ORDRE.indexOf(cur)+1)%ORDRE.length])}};
document.getElementById("aide").onchange=function(){{document.body.classList.toggle("aide",this.checked)}};
function taille(){{var s=Math.min((innerWidth-20)/667,(innerHeight-90)/375,2.2);var t=document.getElementById("tel");t.style.transform="scale("+s+")";var c=document.getElementById("cadre");c.style.width=667*s+"px";c.style.height=375*s+"px"}}
addEventListener("resize",taille);addEventListener("hashchange",function(){{var k=location.hash.slice(1);if(k!==cur)voir(k)}});taille();voir((location.hash||"#choix-camp").slice(1));
</script></body></html>'''
open(os.path.join(P, 'index.html'), 'w').write(page)
if os.path.exists(os.path.join(P, 'img')): shutil.rmtree(os.path.join(P, 'img'))
shutil.copytree(os.path.join(D, 'img'), os.path.join(P, 'img'))
for f in os.listdir(os.path.join(MP, 'img')): shutil.copy(os.path.join(MP, 'img', f), os.path.join(P, 'img', f))
print(len(ordre), 'écrans reliés')
