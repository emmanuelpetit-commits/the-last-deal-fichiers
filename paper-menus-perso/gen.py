# Fabrique les 8 menus perso en HTML/CSS (667x375, iPhone SE paysage) pour Paper (write_html).
# Styles en ligne seulement, flexbox. Images : URL brute du depot (branche claude/project-thread-ek9mob).
import os, sys
D = os.path.dirname(os.path.abspath(__file__))
IMG = sys.argv[1] if len(sys.argv) > 1 else 'https://raw.githubusercontent.com/emmanuelpetit-commits/the-last-deal-fichiers/claude/project-thread-ek9mob/paper-menus-perso/img/'

# Jetons de couleur (a reprendre en tokens Paper)
FEUTRE = '#1E4630'; BOIS = '#6B3A1E'; BOIS_F = '#3B2010'; PAPIER = '#F3E6C8'; PAPIER_F = '#E6D3A8'
ENCRE = '#3B2A1A'; GRIS = '#7A6A55'; OR = '#E3B341'; ROUGE = '#A8322A'; BLEU = '#2D4F8A'; VERT = '#3D7A3A'; VIOLET = '#6A3D8A'
TITRE = "font-family:Rye;"; TXT = "font-family:Lora;"

def ecran(nom, corps):
    return (f'<div data-name="{nom}" style="width:667px;height:375px;background:{FEUTRE};border:8px solid {BOIS};box-sizing:border-box;'
            f'border-radius:18px;display:flex;flex-direction:column;padding:8px 10px;gap:6px;overflow:hidden;{TXT}color:{ENCRE};">{corps}</div>')

def btn(t, fond=PAPIER, coul=ENCRE, taille=11, pad='5px 10px', nom=None):
    n = nom or ('Bouton ' + t)
    return (f'<div data-name="{n}" style="background:{fond};color:{coul};border:2px solid {BOIS_F};border-radius:8px;padding:{pad};'
            f'font-size:{taille}px;font-weight:700;{TXT}display:flex;align-items:center;justify-content:center;white-space:nowrap;">{t}</div>')

def retour(t='‹ RETOUR'):
    return btn(t, taille=10, pad='3px 8px', nom='Bouton Retour')

def plaque(t, taille=18):
    return (f'<div data-name="Titre" style="background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:2px 14px;'
            f'{TITRE}font-size:{taille}px;color:{ENCRE};white-space:nowrap;">★ {t} ★</div>')

def panneau(contenu, nom, extra=''):
    return (f'<div data-name="{nom}" style="background:{PAPIER};border:3px solid {BOIS};border-radius:10px;padding:6px;'
            f'display:flex;flex-direction:column;gap:4px;{extra}">{contenu}</div>')

def entete(gauche, titre, droite=''):
    return (f'<div data-name="Barre du haut" style="display:flex;align-items:center;justify-content:space-between;gap:8px;">'
            f'{gauche}{plaque(titre)}<div style="min-width:60px;display:flex;justify-content:flex-end;">{droite}</div></div>')

def compteur(t):
    return (f'<div data-name="Compteur" style="background:{OR};border:2px solid {BOIS_F};border-radius:8px;padding:3px 8px;'
            f'font-size:11px;font-weight:700;white-space:nowrap;">{t}</div>')

def barre(lbl, val, coul, pct):
    return (f'<div data-name="Barre {lbl}" style="display:flex;align-items:center;gap:6px;font-size:10px;">'
            f'<div style="width:62px;font-weight:700;">{lbl}</div>'
            f'<div style="flex:1;height:10px;background:#2a1a10;border-radius:5px;display:flex;overflow:hidden;">'
            f'<div style="width:{pct}%;background:{coul};"></div></div><div style="width:30px;text-align:right;font-weight:700;">{val}</div></div>')

def img(src, w, h, nom, extra=''):
    return f'<img data-name="{nom}" src="{IMG}{src}" style="width:{w}px;height:{h}px;object-fit:cover;{extra}" />'

S = {}

# 1. Menu ≡
portes = [('mon-perso','Mon perso'),('sac','Sac'),('specialites','Spécialités'),('competences','Compétences'),('raccourcis','Raccourcis'),
          ('atouts','Atouts'),('quetes','Quêtes'),('carte','Carte'),('bande','Bande'),('reglages','Réglages')]
def porte(k, t):
    badge = (f'<div data-name="Pastille points" style="position:absolute;top:-6px;right:-6px;width:20px;height:20px;border-radius:10px;'
             f'background:{ROUGE};color:white;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;border:2px solid {PAPIER};">3</div>') if k == 'specialites' else ''
    return (f'<div data-name="Porte {t}" style="position:relative;width:112px;height:108px;background:{BOIS};border:3px solid {BOIS_F};border-radius:10px;'
            f'display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:6px 4px 4px;box-sizing:border-box;">'
            f'{img("ico-"+k+".png",76,62,"Icône "+t,"border-radius:6px;")}'
            f'<div style="background:{PAPIER};border-radius:6px;width:100%;text-align:center;font-size:12px;font-weight:700;padding:2px 0;">{t}</div>{badge}</div>')
S['1-menu'] = ('Menu perso 1 · Menu ≡', ecran('Menu perso 1 · Menu ≡',
    f'<div data-name="Barre du haut" style="display:flex;align-items:center;gap:10px;">{retour("‹ RETOUR AU JEU")}'
    f'<div data-name="Carte du perso" style="flex:1;display:flex;align-items:center;gap:8px;background:{PAPIER};border:2px solid {BOIS_F};border-radius:30px 10px 10px 30px;padding:2px 10px 2px 2px;">'
    f'{img("portrait-cuirassier.png",48,48,"Portrait (vrai perso)","border-radius:24px;")}'
    f'<div style="display:flex;flex-direction:column;flex:1;gap:2px;"><div style="{TITRE}font-size:16px;">Blackmore</div>'
    f'<div style="font-size:10px;font-style:italic;">Cuirassier · Niveau 12</div>'
    f'<div data-name="Barre expérience" style="height:8px;background:#2a1a10;border-radius:4px;display:flex;overflow:hidden;"><div style="width:62%;background:{OR};"></div></div></div>'
    f'<div style="font-size:11px;font-weight:700;">62 %</div></div></div>'
    f'<div data-name="Grille des portes" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-content:center;flex:1;">'
    + ''.join(porte(k, t) for k, t in portes) + '</div>'))

# 2. Mon perso
def carac(ic, n, v, aide):
    return (f'<div data-name="Carac {n}" style="display:flex;align-items:center;gap:5px;background:{PAPIER_F};border-radius:5px;padding:2px 5px;font-size:10px;">'
            f'<div style="width:14px;">{ic}</div><div style="width:68px;font-weight:700;">{n}</div><div style="width:22px;font-weight:700;font-size:12px;">{v}</div>'
            f'<div style="color:{GRIS};font-style:italic;">{aide}</div></div>')
def resi(n, v):
    return (f'<div data-name="Résistance {n}" style="display:flex;justify-content:space-between;background:{PAPIER_F};border-radius:5px;padding:2px 6px;font-size:10px;">'
            f'<div style="font-weight:700;">{n}</div><div style="font-weight:700;">{v}</div></div>')
def titre_pan(t):
    return (f'<div style="display:flex;justify-content:space-between;align-items:center;"><div style="{TITRE}font-size:12px;">{t}</div>'
            f'<div data-name="Bouton i" style="width:16px;height:16px;border-radius:8px;border:2px solid {BOIS_F};font-size:10px;font-weight:700;display:flex;align-items:center;justify-content:center;">i</div></div>')
S['2-mon-perso'] = ('Menu perso 2 · Mon perso', ecran('Menu perso 2 · Mon perso',
    entete(retour(), 'MON PERSO') +
    '<div style="display:flex;gap:8px;flex:1;">' +
    panneau(img('perso-cuirassier.png',130,232,'Vrai perso (skin porté)','align-self:center;border-radius:6px;') +
            f'<div style="{TITRE}font-size:13px;text-align:center;">Blackmore</div><div style="font-size:9px;text-align:center;">Cuirassier · Humains · Niv. 12</div>' +
            barre('Expérience', '62 %', OR, 62), 'Carte du perso', 'width:150px;') +
    panneau(titre_pan('CARACTÉRISTIQUES') +
            carac('💪','Force',74,'frappe plus fort') + carac('❤️','Constitution',68,'plus de vie') + carac('🎯','Dextérité',55,'touche et pare mieux') +
            carac('🪶','Rapidité',48,'frappe plus vite') + carac('✨','Esprit',30,'plus de magie') +
            '<div style="height:4px;"></div>' + barre('Vie','820',ROUGE,100) + barre('Endurance','100',VERT,100) + barre('Magie','0',BLEU,0),
            'Panneau caractéristiques', 'flex:1;') +
    panneau(titre_pan('RÉSISTANCES') + '<div style="font-size:9px;color:'+GRIS+';">Aux armes</div>' +
            resi('Contondant','12 %') + resi('Tranchant','8 %') + resi('Perforant','4 %') + '<div style="font-size:9px;color:'+GRIS+';">À la magie</div>' +
            resi('Feu','5 %') + resi('Froid','5 %') + resi('Matière','0 %') + resi('Énergie','2 %') + resi('Esprit','0 %') + resi('Corps','3 %'),
            'Panneau résistances', 'width:150px;') + '</div>'))

# 3. Sac
def slot(n, ic=''):
    return (f'<div data-name="Emplacement {n}" style="display:flex;align-items:center;gap:3px;">'
            f'<div style="width:46px;background:{PAPIER};border-radius:4px;font-size:8px;font-weight:700;padding:1px 3px;">{n}</div>'
            f'<div style="width:22px;height:22px;background:{PAPIER_F};border:2px solid {BOIS_F};border-radius:4px;font-size:13px;display:flex;align-items:center;justify-content:center;">{ic}</div></div>')
objets = ['🧪','🧪','🩹','🔫','💰','','🧪','🧪','🪶','🦴','🗡️','','🩹','💰','🧪','','','','🧪','🪶','🩹','','','','🧪','💰'] + ['']*14
def case(i, o):
    sel = f'border:2px solid {OR};' if i == 10 else f'border:1px solid {BOIS};'
    return f'<div data-name="Case {i+1}" style="width:26px;height:26px;box-sizing:border-box;font-size:13px;background:{PAPIER_F};{sel}border-radius:4px;font-size:15px;display:flex;align-items:center;justify-content:center;">{o}</div>'
S['3-sac'] = ('Menu perso 3 · Sac et équipement', ecran('Menu perso 3 · Sac et équipement',
    entete(retour(), 'SAC', compteur('23 / 40')) +
    '<div style="display:flex;gap:8px;flex:1;">' +
    f'<div data-name="Équipement" style="display:flex;flex-direction:column;gap:4px;">'
    f'<div style="display:flex;gap:4px;align-items:center;">'
    f'<div style="display:flex;flex-direction:column;gap:3px;">{slot("Tête","⛑️")}{slot("Torse","🛡️")}{slot("Bras","🦾")}{slot("Mains","🧤")}{slot("Jambes","👖")}{slot("Pieds","🥾")}</div>'
    f'{img("perso-cuirassier.png",66,150,"Vrai perso (skin porté)","border-radius:6px;")}'
    f'<div style="display:flex;flex-direction:column;gap:3px;">{slot("Cape","🧥")}{slot("Cou","🧣")}{slot("Ceinture","➖")}{slot("Bague","💍")}{slot("Bague 2","💍")}{slot("Bracelet","⭕")}{slot("Bracelet 2","⭕")}</div></div>'
    f'<div style="display:flex;gap:6px;justify-content:center;">{slot("Main droite","🗡️")}{slot("Main gauche","🛡️")}{slot("À distance","🔫")}</div></div>' +
    panneau(f'<div data-name="Grille du sac" style="display:flex;flex-wrap:wrap;gap:3px;width:{8*29+2}px;">' + ''.join(case(i,o) for i,o in enumerate(objets)) + '</div>'
            f'<div data-name="Argent et poids" style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;"><div>💰 Argent : 1 254 $</div><div>⚖️ Poids : 61 / 120</div></div>',
            'Sac', '') +
    panneau(f'<div style="{TITRE}font-size:12px;">Sabre de cavalerie</div><div style="font-size:10px;">Dégâts 14 · Vitesse 3,2 s</div>'
            f'<div style="font-size:10px;color:{VERT};font-weight:700;">+3 Force</div>'
            f'<div style="font-size:10px;color:{VERT};font-weight:700;">Mieux que ton arme : +2 dégâts</div>'
            f'<div style="display:flex;flex-direction:column;gap:4px;margin-top:auto;">{btn("ÉQUIPER",VERT,"white",10)}{btn("JETER",ROUGE,"white",10)}</div>',
            'Fiche objet', 'width:96px;') + '</div>'))

# 4. Montée de niveau
def gain(ic, t):
    return (f'<div data-name="Gain" style="display:flex;align-items:center;gap:8px;background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:5px 8px;font-size:12px;font-weight:700;">'
            f'<div style="font-size:16px;">{ic}</div><div>{t}</div></div>')
S['4-niveau'] = ('Menu perso 4 · Montée de niveau', ecran('Menu perso 4 · Montée de niveau',
    f'<div data-name="Fenêtre niveau" style="flex:1;display:flex;align-items:center;justify-content:center;">'
    f'<div style="width:440px;background:{BOIS};border:4px solid {OR};border-radius:14px;padding:10px;display:flex;flex-direction:column;gap:6px;align-items:stretch;">'
    f'<div data-name="Titre" style="align-self:center;background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:2px 18px;{TITRE}font-size:24px;">★ NIVEAU 12 ! ★</div>'
    + gain('⭐','+12 points de spécialité à dépenser') + gain('❤️','+40 vie maximum') +
    f'<div data-name="Nouveau coup" style="display:flex;align-items:center;gap:8px;background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:5px 8px;font-size:12px;font-weight:700;">'
    f'{img("ico-coup-hast6.png",36,36,"Icône du coup","border-radius:4px;")}<div>Nouveau coup : Arme d\'hast n°6. Il s\'en prend à toi plutôt qu\'à tes alliés.</div></div>'
    f'<div style="display:flex;gap:8px;justify-content:center;">{btn("DÉPENSER MES POINTS",ROUGE,"white",13,"6px 16px")}{btn("PLUS TARD",PAPIER,ENCRE,12,"6px 12px")}</div>'
    f'</div></div>'))

# 5. Spécialités
def ligne(n, niv, pct, prix, sel=False):
    fond = OR if sel else PAPIER
    return (f'<div data-name="Ligne {n}" style="display:flex;align-items:center;gap:6px;background:{fond};border:2px solid {BOIS_F};border-radius:8px;padding:3px 6px;font-size:11px;">'
            f'<div style="width:84px;font-weight:700;font-size:10px;">{n}</div><div style="width:40px;">niv. <b style="font-size:14px;">{niv}</b></div>'
            f'<div data-name="Bouton moins" style="width:20px;height:20px;border-radius:10px;background:{BOIS};color:white;display:flex;align-items:center;justify-content:center;font-weight:700;">−</div>'
            f'<div data-name="Curseur" style="flex:1;height:8px;background:{BOIS};border-radius:4px;display:flex;align-items:center;">'
            f'<div style="width:{pct}%;"></div><div style="width:14px;height:14px;border-radius:7px;background:{OR};border:2px solid {BOIS_F};"></div></div>'
            f'<div data-name="Bouton plus" style="width:20px;height:20px;border-radius:10px;background:{BOIS};color:white;display:flex;align-items:center;justify-content:center;font-weight:700;">+</div>'
            f'<div style="width:76px;font-style:italic;font-size:9px;text-align:right;white-space:nowrap;">prochain : {prix} pts</div></div>')
S['5-specialites'] = ('Menu perso 5 · Spécialités', ecran('Menu perso 5 · Spécialités',
    entete(retour(), 'SPÉCIALITÉS', compteur('Points à dépenser : 12')) +
    '<div style="display:flex;gap:8px;flex:1;"><div style="flex:1;display:flex;flex-direction:column;gap:5px;">' +
    f'<div data-name="Builds" style="display:flex;gap:6px;align-items:center;">{btn("UNE À FOND",OR)}{btn("DEUX ÉGALES")}{btn("TROIS ÉGALES")}'
    f'<div data-name="Bouton i" style="width:20px;height:20px;border-radius:10px;background:{PAPIER};border:2px solid {BOIS_F};font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center;">i</div></div>' +
    ligne('Bouclier',12,90,13,True) + ligne("Arme d'hast",8,55,9) + ligne('Arme contondante',5,35,6) + ligne('Arme tranchante',1,0,2) + ligne('Arbalète',1,0,2) +
    '</div><div style="width:128px;display:flex;flex-direction:column;gap:6px;">' +
    panneau(f'<div style="{TITRE}font-size:11px;text-align:center;">AU PROCHAIN NIVEAU</div><div style="font-weight:700;font-size:12px;text-align:center;">🛡️ Bouclier</div>'
            f'<div style="font-size:11px;"><b>Niv. 13 :</b> <i>tu bloques plus souvent.</i></div><div style="font-size:11px;"><b>Niv. 15 :</b> <i>nouveau coup qui étourdit 4 s.</i></div>',
            'Aide prochain niveau', 'flex:1;') +
    f'<div style="display:flex;gap:6px;">{btn("ANNULER",PAPIER,ENCRE,9,"5px 5px")}{btn("VALIDER",ROUGE,"white",12,"5px 8px")}</div>'
    '</div></div>'))

# 6. Compétences
def onglet(t, sel=False):
    return btn(t, OR if sel else PAPIER, ENCRE, 11, '6px 8px', 'Onglet ' + t)
def comp(n, niv, t, etat=''):
    fond = OR if etat == 'sel' else ('#BDB3A0' if etat == 'gris' else PAPIER)
    lock = ' 🔒' if etat == 'gris' else ''
    return (f'<div data-name="Compétence {n}" style="display:flex;flex-direction:column;gap:1px;background:{fond};border:2px solid {BOIS_F};border-radius:8px;padding:3px 7px;">'
            f'<div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;"><div>{n}</div><div style="font-size:10px;">niv. {niv}{lock}</div></div>'
            f'<div style="font-size:10px;font-style:italic;">{t}</div></div>')
S['6-competences'] = ('Menu perso 6 · Compétences', ecran('Menu perso 6 · Compétences',
    entete(retour(), 'COMPÉTENCES') +
    '<div style="display:flex;gap:8px;flex:1;">' +
    f'<div data-name="Onglets" style="width:118px;display:flex;flex-direction:column;gap:5px;">{onglet("🛡️ Bouclier")}{onglet("🗡️ Arme d&#39;hast",True)}{onglet("🔨 Contondante")}{onglet("⚔️ Tranchante")}{onglet("★ Atouts")}</div>'
    f'<div data-name="Liste" style="flex:1;display:flex;flex-direction:column;gap:5px;">'
    + comp("Arme d'hast n°1",2,'Coup léger.') + comp("Arme d'hast n°4",8,'Le fait saigner 25 s.') +
    comp("Arme d'hast n°6",12,"Il s'en prend à toi plutôt qu'à tes alliés.",'sel') + comp("Arme d'hast n°8",18,'Ralentit sa course 12 s.','gris') + '</div>' +
    panneau(f'<div style="{TITRE}font-size:12px;">Arme d\'hast n°6</div><div style="{TITRE}font-size:10px;">★ QUAND L\'UTILISER ★</div>'
            f'<div style="font-size:11px;font-style:italic;">Un ennemi tape ton soigneur ? Frappe-le avec ce coup : il viendra sur toi.</div>'
            f'<div style="font-size:10px;font-weight:700;background:{PAPIER_F};border-radius:5px;padding:2px 5px;">⚡ Coût : 10 endurance</div>'
            f'<div style="font-size:10px;font-weight:700;background:{PAPIER_F};border-radius:5px;padding:2px 5px;">🎯 Dans le bouton : Frapper</div>'
            f'<div style="margin-top:auto;display:flex;">{btn("METTRE DANS UN BOUTON",ROUGE,"white",10,"5px 6px")}</div>',
            'Fiche compétence', 'width:160px;') + '</div>'))

# 7. Raccourcis
def rond(t, coul, ic, d=78):
    return (f'<div data-name="Bouton {t}" style="width:{d}px;height:{d}px;border-radius:{d//2}px;background:{coul};border:4px solid {BOIS};display:flex;flex-direction:column;'
            f'align-items:center;justify-content:center;color:white;font-size:11px;font-weight:700;"><div style="font-size:20px;">{ic}</div>{t}</div>')
def place(t, fav=False, vide=False):
    st = f'border:2px dashed {PAPIER};background:transparent;color:{PAPIER};' if vide else f'border:2px solid {BOIS_F};background:{PAPIER};'
    star = f'<div style="position:absolute;top:-8px;left:-4px;font-size:12px;color:{OR};">★</div>' if fav else ''
    return (f'<div data-name="Place {t}" style="position:relative;width:30px;height:30px;border-radius:15px;{st}font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center;">{t}{star}</div>')
def reserve(t):
    return (f'<div data-name="Réserve {t}" style="background:{PAPIER_F};border:2px solid {BOIS_F};border-radius:8px;padding:4px 8px;font-size:11px;font-weight:700;">⠿ {t}</div>')
S['7-raccourcis'] = ('Menu perso 7 · Raccourcis', ecran('Menu perso 7 · Raccourcis',
    entete(retour(), 'RACCOURCIS') +
    '<div style="display:flex;gap:10px;flex:1;">' +
    panneau(f'<div style="{TITRE}font-size:12px;">EN RÉSERVE</div>' + reserve("Arme d'hast n°1") + reserve('Arme contondante n°3') + reserve('Bouclier n°1') + reserve('Grêle de coups ★') +
            f'<div style="font-size:10px;font-style:italic;color:{GRIS};margin-top:auto;">Glisse une compétence dans une place vide du bouton.</div>', 'Réserve', 'width:180px;') +
    f'<div data-name="Roue" style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;">'
    f'<div data-name="Éventail de Frapper" style="display:flex;gap:6px;background:{BOIS};border-radius:20px;padding:5px 10px;">{place("1",True)}{place("2")}{place("3")}{place("4")}{place("+",vide=True)}</div>'
    f'{rond("Frapper",ROUGE,"🔫")}<div style="display:flex;gap:70px;margin-top:-24px;">{rond("Protéger",BLEU,"🛡️",70)}{rond("Soigner",VERT,"🧪",70)}</div>'
    f'<div style="margin-top:-24px;">{rond("Entraver",VIOLET,"➰",70)}</div></div></div>' +
    f'<div data-name="Aide" style="align-self:center;background:{PAPIER};border:2px solid {BOIS_F};border-radius:8px;padding:2px 10px;font-size:10px;font-style:italic;">Appui court = favori · Appui long = l\'éventail · 5 au plus par bouton</div>'))

# 8. Atouts
def carte(n, prix, t, pris=False, sel=False):
    bord = f'3px solid {OR}' if sel else f'2px solid {BOIS_F}'
    tampon = f'<div data-name="Tampon PRIS" style="align-self:center;background:{OR};border:2px solid {BOIS_F};border-radius:4px;padding:0 8px;{TITRE}font-size:11px;">PRIS</div>' if pris else '<div style="height:18px;"></div>'
    bas = (f'<div style="font-size:9px;background:{OR};border-radius:4px;padding:1px 4px;text-align:center;">Dans le bouton : Renforcer ★</div>' if pris else
           (btn('PRENDRE', ROUGE, 'white', 11, '4px 6px') if sel else ''))
    return (f'<div data-name="Atout {n}" style="width:132px;background:{PAPIER};border:{bord};border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:5px;">'
            f'<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;"><div>A</div><div>A</div></div>{tampon}'
            f'<div style="{TITRE}font-size:12px;text-align:center;">{n}</div>'
            f'<div style="align-self:center;background:{PAPIER_F};border-radius:10px;padding:1px 8px;font-size:11px;font-weight:700;">🔴 {prix} pts</div>'
            f'<div style="font-size:10px;text-align:center;font-style:italic;flex:1;">{t}</div>{bas}</div>')
S['8-atouts'] = ('Menu perso 8 · Atouts', ecran('Menu perso 8 · Atouts',
    entete(retour(), 'ATOUTS', compteur('★ Points de renom : 14')) +
    f'<div data-name="Onglets" style="display:flex;gap:6px;justify-content:center;">{btn("À ACTIVER",OR,ENCRE,11,"4px 14px","Onglet À activer")}{btn("TOUJOURS ACTIFS",PAPIER,ENCRE,11,"4px 14px","Onglet Toujours actifs")}</div>'
    '<div data-name="Cartes" style="display:flex;gap:8px;justify-content:center;flex:1;">' +
    carte('Grêle de coups',3,'Tu frappes plus vite 60 s.',pris=True) + carte('Peau dure',3,'Tu encaisses moins les coups 60 s.') +
    carte('Second souffle',10,'Rend toute ton endurance.') + carte('Croche-pied',6,'Ralentit les ennemis autour de toi.',sel=True) + '</div>'))

os.makedirs(os.path.join(D, 'html'), exist_ok=True)
for k, (nom, h) in S.items():
    open(os.path.join(D, 'html', k + '.html'), 'w').write(h)
apercu = '<!doctype html><meta charset="utf-8"><link href="https://fonts.googleapis.com/css2?family=Rye&family=Lora:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet"><body style="background:#888;display:flex;flex-wrap:wrap;gap:16px;padding:16px;">' + ''.join(h for _, h in S.values()) + '</body>'
open(os.path.join(D, 'apercu.html'), 'w').write(apercu)
print(len(S), 'écrans')
