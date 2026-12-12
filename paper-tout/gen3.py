# 1) Ecran de combat en calques (HUD 667x375 par-dessus le monde 3D) -> html/combat.html
# 2) Maquette cliquable : prototype/index.html, tous les ecrans relies (meme HTML que Paper)
import os, sys, json, re, unicodedata, shutil
D = os.path.dirname(os.path.abspath(__file__))
MP = os.path.join(D, '../menus-perso/paper')
exec(open(os.path.join(MP, 'gen.py')).read().split('S = {}')[0])
IMG = sys.argv[1] if len(sys.argv) > 1 else 'https://raw.githubusercontent.com/emmanuelpetit-commits/the-last-deal-fichiers/main/paper-tout/img/'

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
    + A('Groupe (2 colonnes)', 6, 28, 158, 46, CADRE + 'display:flex;gap:4px;padding:2px 3px;',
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
ecrans['combat'] = ('Écran de combat', combat)
def local(h):
    return re.sub(r'https://raw\.githubusercontent\.com/[^"]+?/img/', 'img/', h)
DATA = json.load(open(os.path.join(D, 'fiches-info.json')))
CL = {c['nom']: 'classe-' + slug(c['nom']) for c in DATA['classes']}
PE = {(r['nom'], r['maison']): 'peuple-' + slug(r['nom'] + '-' + r['maison']) for r in DATA['races']}
nav = {  # ecran -> {debut du data-name -> ecran cible}
 'choix-camp': {'Bouton i': 'faction-la-compagnie', 'Bouton Rejoindre': 'creation-perso', 'Affiche Les Bannis': 'faction-les-bannis', 'Affiche The River': 'faction-the-river', 'Affiche La Compagnie': 'faction-la-compagnie'},
 'creation-perso': {'Bouton Retour': 'choix-camp', 'Choix Humains': PE[('Humains', 'La Compagnie')], 'Choix Les Gros-Bras': PE[('Les Gros-Bras', 'La Compagnie')], 'Choix Les Gris': PE[('Les Gris', 'La Compagnie')], 'Choix Les Notables': PE[('Les Notables', 'La Compagnie')], 'Accroche du peuple': PE[('Humains', 'La Compagnie')], 'Bouton i': CL['Cuirassier'], 'Bouton Entrer': 'combat', **{'Classe ' + n: v for n, v in CL.items()}},
 'combat': {'Bouton menu': 'menu-1-menu'},
 'menu-1-menu': {'Bouton Retour': 'combat', 'Porte Mon perso': 'menu-2-mon-perso', 'Porte Sac': 'menu-3-sac', 'Porte Spécialités': 'menu-5-specialites', 'Porte Compétences': 'menu-6-competences', 'Porte Raccourcis': 'menu-7-raccourcis', 'Porte Atouts': 'menu-8-atouts'},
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
ordre = ['choix-camp'] + ['faction-' + slug(f['nom']) for f in DATA['factions']] + ['creation-perso'] + list(CL.values()) + list(PE.values()) + ['combat'] + [k for k in ecrans if k.startswith('menu-')]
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
