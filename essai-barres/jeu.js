import {T,monde,cam,MAISONS,RAYON,terreNue,dessinerFoule,dessinerEffets,tir,onde,anneau} from './monde.js';
import * as G0 from './guerre.js';
const {dist,vivant,lever,avancerGuerre,evenements,endormir,reveiller,couper,blesser,soigner,zone,limites,REGLE}=G0;
const $=q=>document.querySelector(q),scene=$('#scene');
const CLE='tld-gros-bazar-1',R={foule:'grande',carte:.3,barres:0,verrou:'pousse',zoom:13,meilleur:null};try{Object.assign(R,JSON.parse(localStorage.getItem(CLE))||{})}catch{}
const garder=()=>{try{localStorage.setItem(CLE,JSON.stringify(R))}catch{}};
const FOULES={petite:[1,1,1],grande:[3,2,2],enorme:[4,3,3]};
const DUREE=180,LOIN=28,PORTEE=2.9;

// ---------- les 16 sorts du Conteur (chiffres du jeu) ----------
// nom, dessin, famille, sur qui, incantation, recharge, effet, valeur, explication
const F={frapper:'#B40000',soigner:'#0B7212',proteger:'#0A35C2',entraver:'#0A9A9C',affaiblir:'#8408A0'};
const SORTS=[
 ["Coup d'archet",105,'frapper','ennemi',0,10,'degats',114,'114 de dégâts, tout de suite'],
 ['Lame de retour',35,'frapper','ennemi',0,3,'lame',150,'Seulement après une parade (jaune)'],
 ['Suce-venin',137,'proteger','ami',3.2,0,'poison',0,'Enlève le poison'],
 ['Chasse-fièvre',138,'proteger','ami',3.2,0,'maladie',0,'Guérit la maladie'],
 ['Note claire',121,'proteger','ami',3,0,'reveil',0,'Réveille un allié (bleu)'],
 ["Air d'oubli",32,'affaiblir','ennemi',0,5,'oubli',0,'Coupe une incantation (blanc)'],
 ["Ronde d'oubli",120,'affaiblir','zone',0,10,'oublis',7,'Coupe toutes celles autour de ta cible'],
 ['Ronde envoûtante',256,'entraver','zone',0,600,'dodos',31,'Endort une zone 31 s, tout de suite'],
 ['Histoire sans queue ni tête',119,'entraver','ennemi',3.5,0,'confus',0,'Rend confus, seulement les bêtes'],
 ['Cataplasmes pour tous',240,'soigner','groupe',3,0,'soins',33,'Soigne tout le groupe de 33'],
 ['Emplâtre de mousse',239,'soigner','ami',2.8,0,'soin',85,'Soigne 85'],
 ['Couplet réparateur',233,'soigner','ami',3.2,0,'soin',145,'Soigne 145 (bleu si vie basse)'],
 ['Cataplasme',238,'soigner','ami',2.2,0,'soin',38,'Soigne 38'],
 ['Berceuse du violoneux',257,'entraver','ennemi',2.5,0,'dodo',70,'Endort 70 s'],
 ['Air envoûtant',255,'entraver','ennemi',0,600,'dodo',22,'Endort 22 s, tout de suite'],
 ['Conte à dormir debout',253,'entraver','zone',3,0,'dodos',70,'Endort une zone 70 s']
].map(([nom,ic,f,sur,d,r,k,n,txt],i)=>({i,nom,ic,f,sur,d,r,k,n,txt,reste:0}));
const par=n=>SORTS.find(s=>s.nom===n),LAME=par('Lame de retour'),NOTE=par('Note claire'),COUPLET=par('Couplet réparateur'),OUBLI=par("Air d'oubli"),OUBLIS=par("Ronde d'oubli"),VENIN=par('Suce-venin'),FIEVRE=par('Chasse-fièvre');
// les 8 chants de renfort. Les 4 premiers se jouent au violon : l'arme en main les coupe
const CHANTS=[['Air de marche',55,1],['Air de la veillée',116,1],['Refrain qui guérit',157,1],['Air du portage',43,1],['Légende du chêne',47],['Légende du sage',47],["Légende de l'orage",47],["Légende de l'été",47]].map(([nom,ic,v])=>({nom,ic,v,on:true}));
const fond=n=>`background-position:${n%20/19*100}% ${Math.floor(n/20)/16*100}%`;

// ---------- gestes du joystick : repris de l'essai validé ----------
const G={PLEIN:38,BORD:50,RV:15,RB:19,TOUCHE:4,COURSE:71,SPRINT:106,SAUT:146,VERROU:3.5,TENU:52,VIRE:.7,CONTRE:1.05,ALLUME:.07,ETEINT:.28,STOP:.1,SUIT:.07};
const V={marche:5,sprint:8.2,saut:6.2,poids:17,endu:14,repos:22};
let W=800,H=400,rot=false,dpr=2;const base={x:200,y:212},E={f:1},L={};
const pousse_=()=>R.verrou==='pousse',ech=()=>E.f;
const dVerrou=()=>Math.max(67,G.COURSE*ech()),dSprint=()=>pousse_()?Math.max(101,G.SPRINT*ech()):80*ech(),dSaut=()=>pousse_()?Math.max(138,G.SAUT*ech()):122*ech();
const rendu=new T.WebGLRenderer({canvas:$('#vue'),antialias:true,powerPreference:'high-performance'});
const pose=(q,o)=>{const s=(typeof q==='string'?$(q):q).style;for(const k in o)s[k]=typeof o[k]==='number'?o[k]+'px':o[k]};
const toile=(q,w,h)=>{const c=$(q),d=Math.min(devicePixelRatio||1,3);c.width=w*d;c.height=h*d;c.style.width=w+'px';c.style.height=h+'px';const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.w=w;x.h=h;return x};
let ctx,cx,bx,gx;
function taille(){
 const w=innerWidth,h=innerHeight;rot=h>w;W=rot?h:w;H=rot?w:h;
 scene.style.width=W+'px';scene.style.height=H+'px';scene.style.transform=rot?`translateX(${w}px) rotate(90deg)`:'';
 const tab=H>620,gros=W>780,serre=rot&&!tab;E.f=H<350?.9:1;
 L.m=tab?22:serre?14:gros?62:20;L.mr=tab?24:serre?12:gros?56:12;L.t=tab?60:gros?48:H<350?40:44;L.g=tab?6:gros?5:3;L.bas=tab?26:gros?22:10;L.hb=tab?30:gros?26:24;L.u=tab?46:gros?38:32;L.bu=tab?22:gros?20:8;
 const {m,mr,t,g}=L,l=L.l=8*t+7*g;L.x=W-mr-l;L.yu=H-L.bu-L.u;L.y2=L.yu-(gros?6:5)-t;L.y1=L.y2-g-t;L.yb=L.y1-L.hb-(gros?8:6);L.yi=L.yb-(Number(R.barres)?41:24);
 const hr=tab?40:gros?32:Math.min(28,(H-50-6-33)/8);L.hr=hr;L.haut=gros?44:41;
 base.x=tab?230:gros?Math.max(m+194,208):202;base.y=H-Math.min(dSaut()+G.RB+4,tab?190:gros?150:H*.44);
 const gx0=gros&&!tab&&!serre?70:m;pose('#haut',{left:gx0});const xh=gx0+4*37+3*7+8;pose('#mesure',{left:xh});pose('#renom',{left:xh});
 L.car=tab?150:gros?100:84;L.xc=W-mr-L.car;L.yc=6;pose('#carte',{left:L.xc,top:L.yc});cx=toile('#carte',L.car,L.car);
 pose('#boussole',{left:L.xc-6,top:L.yc+L.car+3});bx=toile('#boussole',L.car+12,18);
 pose('#effets',{right:mr,top:L.yc+L.car+26});
 L.gr=Math.min(H-20,tab?560:gros?380:330);L.xg=(W-L.gr)/2;L.yg=(H-L.gr)/2;pose('#grande',{left:L.xg,top:L.yg});gx=toile('#grande',L.gr,L.gr);
 L.mil=(xh+158+L.xc)/2;L.ma=(m+136+L.xc)/2;for(const q of['#cadre','#journal','#grand'])pose(q,{left:L.mil});pose('#grand',{top:H>620?110:48});pose('#aide',{top:H>620?110:48,left:L.mil});$('#aide').style.maxWidth=Math.min(420,2*Math.min(L.mil-gx0-150,L.xc-L.mil))+'px';
 pose('#groupe',{left:m,top:L.haut+6});$('#groupe').style.setProperty('--h',hr+'px');
 pose('#chat',{left:m+136,top:L.haut+4});pose('#chants',{left:m+136,top:L.haut+4});
 L.lb=l-L.hb-14;pose('#bande',{left:L.x,top:L.yb,width:L.lb,height:L.hb});{const c=L.hb+8;pose('#cibler',{left:L.x+l-c,top:L.yb-5,width:c,height:c});document.querySelectorAll('.ut').forEach((b,i)=>pose(b,{left:L.x+i*(L.u+g+3),top:L.yu,width:L.u,height:L.u}))}pose('#inca',{left:L.x,top:L.yi,width:l});pose('#incn',{left:L.x+2,top:L.yi-18});pose('#mot',{top:H>620?110:48,left:L.mil});
 pose('#barres',{left:L.x,top:L.yb-19,width:l});$('#barres').hidden=!Number(R.barres);
 SORTS.forEach((s,i)=>{if(s.b)pose(s.b,{left:L.x+(i%8)*(t+g),top:i<8?L.y1:L.y2,width:t,height:t})});
 pixels();cam.aspect=W/H;{const pied=L.yb-6,milieu=pied-(tab?95:52);cam.setViewOffset(W,H,0,Math.round(H/2-milieu),W,H)}ctx=toile('#signes',W,H);ctx.canvas.style.width=ctx.canvas.style.height='';
}
const pixels=()=>{rendu.setPixelRatio(Math.min(devicePixelRatio||1,dpr));rendu.setSize(W,H,false)};
const pt=e=>rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};

// ---------- état ----------
let P,oeil,cible=null,ami=null,attaque=false,coup=0,temps=0,joue=false,suite=false,fini=false,file=null,opp=0,renom=570,recul=0,st,calme=0;
const neufSt=()=>({reveils:0,tReveil:0,dodosAmis:0,coupes:0,tCoupe:0,vues:0,dodos:0,soins:0,degats:0,lames:0,mortsAmis:0,mesMorts:0,perdues:0,refus:0,signes:0,glisses:0});
function neuf(){
 P=lever(FOULES[R.foule]||FOULES.grande);Object.assign(P,{vy:0,auto:false,sprint:false,endu:1,vide:false,magie:1,arme:false});oeil={a:0,h:.36};P.cap=Math.atan2(P.x,P.z);oeil.a=P.cap;
 cible=ami=file=null;attaque=false;opp=temps=0;fini=suite=false;renom=570;recul=0;st=neufSt();evenements.length=0;rangee=[];photos=[];for(const s of SORTS)s.reste=0;for(const c of CHANTS)c.on=true;
 dessinerGroupe();$('#bande').innerHTML='';signesD.clear();$('#grand').hidden=true;scene.classList.remove('parle');$('#journal').innerHTML='';messages.length=0;nonLus=0;parler(6);
}
const pause=()=>!joue||fini||['#panneau','#liste','#depart','#bilan'].some(q=>!$(q).hidden);
let motFin=0;function dire(s,refus){$('#mot').textContent=s;$('#mot').classList.add('on');scene.classList.add('dit');motFin=performance.now()+1900;if(refus&&st)st.refus++}
const vibre=n=>{try{navigator.vibrate?.(n)}catch{}};
function noter(s,m){const j=$('#journal'),d=document.createElement('div');d.textContent=s;if(m)d.className='moi';j.append(d);while(j.children.length>3)j.firstChild.remove();setTimeout(()=>d.remove(),3600)}

// ---------- joystick ----------
const J={id:null,dx:0,dy:0,a:-Math.PI/2,b:-Math.PI/2,surV:0,surS:0,centre:0,armeV:true,armeS:true,armeSaut:true,t0:0,bouge:false,dernier:0};
let vue=null;const place=(a,d)=>({x:Math.cos(a)*d,y:Math.sin(a)*d});
let pince=null;
const pV=()=>place(J.b,dVerrou()),pS=()=>place(J.b,dSprint()),pJ=()=>place(J.b,dSaut()),pres=(p,dx,dy,r)=>Math.hypot(dx-p.x,dy-p.y)<r;
const coince=()=>P.mort>0||P.dort>0||P.etourdi>0;
const arreter=()=>{if(P.auto||P.sprint){P.auto=P.sprint=false;vibre(12)}},verrouiller=()=>{if(!P.auto&&!coince()){P.auto=true;J.ref=P.cap;J.loin=false;vibre([20,40,20]);dire('Course auto. Touche le joystick pour arrêter')}};
function sprinter(){if(coince())return;if(P.sprint){P.sprint=false;vibre(12)}else{P.sprint=!P.vide;vibre(25);if(P.vide)dire("Plus d'endurance")}}
function sauter(){if(P.y<=0&&!coince()){P.vy=V.saut;P.y=.01;vibre(15);$('#saut').classList.add('on');setTimeout(()=>$('#saut').classList.remove('on'),180)}}
function appui(e){
 if(pause()||e.target.closest?.('button,section,#chat'))return;const p=pt(e);
 if(!$('#chants').hidden)$('#chants').hidden=true;
 if(Math.hypot(p.x-L.xc-L.car/2,p.y-L.yc-L.car/2)<L.car/2+4){$('#grande').hidden=!$('#grande').hidden;vibre(8);return}
 if(p.x>L.x-6&&p.x<L.x+L.lb+4&&p.y>L.yb-14&&p.y<L.y1-1){prendreBande(e,p);return}
 const dx=p.x-base.x,dy=p.y-base.y;
 if(J.id===null&&(Math.hypot(dx,dy)<G.BORD+30||[pV(),pS(),pJ()].some(q=>pres(q,dx,dy,G.RB+4)))){
  Object.assign(J,{id:e.pointerId,dx,dy,t0:performance.now(),bouge:false,surV:0,surS:0,centre:0,x0:dx,y0:dy,pose:null,ref:P.cap,loin:false,armeV:true,armeS:true,armeSaut:true});
  if(pousse_()&&pres(pV(),dx,dy,G.RV+3))J.pose='verrou';else if(pres(pS(),dx,dy,G.RB+2))J.pose='sprint';else if(pres(pJ(),dx,dy,G.RB+4)){J.pose='saut';sauter()}
  if(J.pose)J.armeV=J.armeS=J.armeSaut=false;return}
 if(!$('#grande').hidden&&p.x>L.xg&&p.x<L.xg+L.gr&&p.y>L.yg){$('#grande').hidden=true;return}
 if(!vue)vue={id:e.pointerId,x:p.x,y:p.y,x0:p.x,y0:p.y,t:performance.now()};
 else if(!pince){pince={id:e.pointerId,x:p.x,y:p.y,z:R.zoom,d:Math.max(30,Math.hypot(p.x-vue.x,p.y-vue.y))};vue.t=0}
}
function glisse(e){
 const p=pt(e);
 if(e.pointerId===J.id){J.dx=p.x-base.x;J.dy=p.y-base.y;if(Math.hypot(J.dx-J.x0,J.dy-J.y0)>10)J.bouge=true}
 else if(tenue&&e.pointerId===tenue.id)glisserBande(p);
 else if(pince&&vue&&(e.pointerId===vue.id||e.pointerId===pince.id)){const q=e.pointerId===vue.id?vue:pince;q.x=p.x;q.y=p.y;R.zoom=Math.max(7,Math.min(24,pince.z*pince.d/Math.max(20,Math.hypot(pince.x-vue.x,pince.y-vue.y))))}
 else if(vue&&e.pointerId===vue.id){const d=(p.x-vue.x)*.0062;oeil.a-=d;if(P.auto&&J.id===null)P.cap-=d;oeil.h=Math.max(.12,Math.min(1,oeil.h+(p.y-vue.y)*.004));vue.x=p.x;vue.y=p.y}
}
function leve(e){
 if(e.pointerId===J.id){const t=performance.now(),court=t-J.t0<260&&!J.bouge,milieu=Math.hypot(J.dx,J.dy)<G.BORD;
  if(court&&J.pose==='sprint')sprinter();else if(court&&J.pose==='verrou')P.auto?arreter():verrouiller();
  else if(court&&!J.pose&&milieu){if(!pousse_()&&!P.auto&&t-J.dernier<340)verrouiller();else arreter();J.dernier=t}
  else if(!J.pose&&!J.bouge)arreter();
  if(!P.auto&&P.sprint&&(!J.pose||J.bouge))P.sprint=false;
  J.id=null;J.dx=J.dy=0;J.pose=null;if(P.auto)P.recentre=1;
 }else if(tenue&&e.pointerId===tenue.id)lacherBande(e);
 else if(pince&&vue&&(e.pointerId===vue.id||e.pointerId===pince.id)){pince=vue=null;garder()}
 else if(vue&&e.pointerId===vue.id){if(performance.now()-vue.t<220&&Math.hypot(vue.x-vue.x0,vue.y-vue.y0)<9)toucherMonde(vue);vue=null}
}
scene.addEventListener('pointerdown',e=>{if(!e.target.closest('button'))e.preventDefault();appui(e)});
addEventListener('pointermove',glisse);addEventListener('pointerup',leve);addEventListener('pointercancel',leve);
for(const n of['touchstart','touchmove','gesturestart'])document.addEventListener(n,e=>{if(!e.target.closest?.('button'))e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>e.preventDefault());
const tour=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function joystick(dt){
 const d=Math.hypot(J.dx,J.dy),tenu=J.id!==null,actif=tenu&&(!J.pose||J.bouge);
 if(actif&&d>8){J.a=Math.atan2(J.dy,J.dx);J.b+=tour(J.b,J.a)*(1-Math.exp(-dt/G.SUIT));if((d>14||!P.auto)&&!coince()){P.cap=oeil.a-J.a-Math.PI/2;if(P.auto&&d>22&&Math.abs(tour(J.ref,P.cap))>G.CONTRE)arreter()}}
 if(P.auto&&coince())arreter();
 if(!tenu)J.b+=tour(J.b,-Math.PI/2)*(1-Math.exp(-dt/.12));
 if(actif&&pousse_()&&J.armeV&&!P.auto&&!coince()&&d>G.TENU){if(!J.surV||Math.abs(tour(J.dir,J.a))>G.VIRE){J.surV=0;J.dir=J.a}J.surV+=dt;if(J.surV>=G.VERROU){verrouiller();J.armeV=false;J.surV=0}}else J.surV=0;
 if(d>30)J.loin=true;
 if(d<dVerrou()-G.RV-G.TOUCHE)J.armeV=true;
 if(actif&&J.armeS&&pres(pS(),J.dx,J.dy,G.RB+G.TOUCHE)){J.surS+=dt;if(J.surS>=(P.sprint?G.ETEINT:G.ALLUME)){sprinter();J.armeS=false;J.surS=0}}else J.surS=0;
 if(d<dSprint()-G.RB-G.TOUCHE-4)J.armeS=true;
 if(actif&&J.armeSaut&&pres(pJ(),J.dx,J.dy,G.RB+3)){sauter();J.armeSaut=false}else if(!pres(pJ(),J.dx,J.dy,G.RB+8))J.armeSaut=true;
 if(actif&&P.auto&&d<22&&(J.loin||performance.now()-J.t0>500)){J.centre+=dt;if(J.centre>G.STOP)arreter()}else J.centre=0;
 return actif?Math.min(1,Math.max(0,(d-8)/(G.PLEIN-8))):0;
}

// ---------- le barillet couché ----------
// au plus 8 ennemis, les plus proches, dans l'ordre de l'écran. Deux précautions : un signe ne change de place que si l'écart est net,
// et l'appui prend le signe que tu voyais 0,15 s plus tôt.
let rangee=[],photos=[],tenue=null;const v3=new T.Vector3();
const ecran=(x,y,z)=>{v3.set(x,y,z).project(cam);return{x:(v3.x+1)/2*W,y:(1-v3.y)/2*H,devant:v3.z<1}};
const angleVers=e=>tour(oeil.a,Math.atan2(-(e.x-P.x),-(e.z-P.z)));
const surX=e=>{const s=ecran(e.x,e.y+1.2,e.z);return s.devant&&s.x>0&&s.x<W?s.x:angleVers(e)>0?-1:W+1};
const bon=(e,l)=>vivant(e)&&dist(e,P)<l&&(Math.abs(angleVers(e))<(l>30?1.1:.95)||e===cible||dist(e,P)<6);
function ranger(){
 if(tenue){rangee=rangee.filter(e=>vivant(e)||e===cible);return}
 const T0=G0.gens.filter(e=>e.m!==P.m&&bon(e,30)).sort((a,b)=>dist(a,P)-dist(b,P)),gard=new Set(T0.slice(0,11));
 rangee=rangee.filter(e=>bon(e,34)&&(gard.has(e)||e===cible));
 if(cible&&vivant(cible)&&!rangee.includes(cible))rangee.push(cible);
 const place=e=>{const x=surX(e);let k=rangee.findIndex(q=>surX(q)>x);rangee.splice(k<0?rangee.length:k,0,e)};
 for(const e of T0.slice(0,8)){if(rangee.includes(e))continue;if(rangee.length<8){place(e);continue}const pire=rangee.filter(q=>q!==cible).sort((a,b)=>dist(b,P)-dist(a,P))[0];if(dist(pire,P)>dist(e,P)+3){rangee.splice(rangee.indexOf(pire),1);place(e)}}
 while(rangee.length>8){const p=rangee.filter(q=>q!==cible).sort((a,b)=>dist(b,P)-dist(a,P))[0];rangee.splice(rangee.indexOf(p),1)}
 for(let k=0;k<rangee.length-1;k++)if(surX(rangee[k])>surX(rangee[k+1])+28){const a=rangee[k];rangee[k]=rangee[k+1];rangee[k+1]=a}
 photos.push({t:performance.now(),L:rangee.slice()});if(photos.length>30)photos.shift();
}
const sousPouce=(Lx,p)=>Lx.length?Lx[Math.max(0,Math.min(Lx.length-1,Math.floor((p.x-L.x)/(L.lb/Lx.length))))]:null;
function viser(e){if(!e||cible===e)return;cible=e;vibre(10);if(attaque&&e.dort>0){attaque=false;dire(`${e.nom} dort : ton attaque s'arrête`)}}
function prendreBande(e,p){
 const t=performance.now(),vu=[...photos].reverse().find(q=>t-q.t>150)||photos[photos.length-1],a=vu&&sousPouce(vu.L,p),b=sousPouce(rangee,p),k=vivant(a)?a:b;if(!k){dire('Personne à viser ici');return}
 st.signes++;if(a!==b)st.glisses++;tenue={id:e.pointerId,x:p.x,deja:k===cible,g:false};viser(k);$('#bande').classList.add('tenu');
}
function glisserBande(p){if(!tenue.g&&Math.abs(p.x-tenue.x)<14)return;tenue.g=true;viser(sousPouce(rangee,p))}
function lacherBande(e){const t=tenue;tenue=null;$('#bande').classList.remove('tenu');if(!t.g&&t.deja&&e.type==='pointerup')frapper()}
let doute=null;
const degainer=()=>{if(!P.arme){P.arme=true;for(const c of CHANTS)if(c.v)c.on=false;noter('Violon rangé : 4 airs coupés',1)}};
// les cases utilitaires, sous les sorts : attaque auto, changer d'arme, et ce qui dépend de la classe
const UT={};document.querySelectorAll('.ut').forEach(b=>UT[b.dataset.u]=b);UT.arme.firstChild.style.cssText=fond(35);
$('#util').addEventListener('pointerdown',e=>{const k=e.target.closest('[data-u]')?.dataset.u;if(!k||pause())return;
 if(k==='attaque'){if(vivant(cible))frapper();else{plusProche();if(cible)frapper()}}
 if(k==='arme'&&!coince()){vibre(12);if(P.arme){P.arme=false;attaque=false;dire('Violon en main. Buffer rallume tes airs')}else degainer()}});
// Cibler : le plus proche ; un nouvel appui passe au suivant
let dejaVus=[],dernierC=0;
function plusProche(){const t=performance.now();if(t-dernierC>4000)dejaVus=[];dernierC=t;if(vivant(cible)&&!dejaVus.includes(cible))dejaVus.push(cible);
 const A=rangee.filter(e=>vivant(e)).sort((a,b)=>dist(a,P)-dist(b,P));let c=A.find(e=>!dejaVus.includes(e));if(!c){dejaVus=[];c=A.find(e=>e!==cible)}if(c){viser(c);dejaVus.push(c)}else if(!cible)dire('Personne à viser ici')}
$('#cibler').addEventListener('pointerdown',()=>{if(!pause()&&!coince())plusProche()});
function frapper(){
 if(!vivant(cible)||coince())return;
 if(attaque){attaque=false;vibre(12);return}
 if(cible.dort>0&&doute!==cible){doute=cible;dire('Cet ennemi dort. Touche encore pour le réveiller');setTimeout(()=>doute=null,2500);return}
 attaque=true;coup=.3;vibre(20);degainer();if(dist(cible,P)>PORTEE)dire("Approche : les coups partent dès que tu es à portée");
}
function toucherMonde(p){let m=42,k=null;for(const e of G0.gens){if(e.m===P.m||!vivant(e)||dist(e,P)>32)continue;const s=ecran(e.x,e.y+1.2,e.z),d=Math.hypot(s.x-p.x,s.y-p.y);if(s.devant&&d<m){m=d;k=e}}if(k){if(k===cible)frapper();else viser(k)}}

// ---------- lancer un sort ----------
function lancer(s){
 if(pause()||P.mort>0)return;if(P.dort>0){dire('Tu dors',1);return}if(P.etourdi>0){dire('Étourdi',1);return}
 if(s.reste>0){dire(s.reste>60?`${s.nom} : dans ${Math.round(s.reste/60)} min`:`${s.nom} : pas encore prêt`,1);return}
 if(s.k==='confus'){dire('Ne marche que sur les bêtes',1);return}
 const c=s.sur==='ami'?ami:s.sur==='groupe'?P:cible;
 if(s.sur==='ami'){if(!c){dire("Touche d'abord quelqu'un dans ton groupe. Toi compris.",1);return}if(c.mort>0){dire(`${c.nom} est à terre`,1);return}if(dist(c,P)>LOIN){dire(`${c===P?'Tu es':c.nom+' est'} trop loin`,1);return}
  if(s.k==='reveil'&&!(c.dort>0)){dire(c===P?'Tu ne dors pas':`${c.nom} ne dort pas`,1);return}if((s.k==='poison'||s.k==='maladie')&&!(c[s.k]>0)){dire(s.k==='poison'?'Pas de poison ici':'Pas de maladie ici',1);return}}
 else if(s.sur!=='groupe'){if(!vivant(c)){dire("Choisis d'abord un ennemi, au-dessus des sorts",1);return}if(s.k!=='lame'&&dist(c,P)>LOIN){dire(`${c.nom} est trop loin`,1);return}}
 if(s.k==='lame'){if(!(opp>0)){dire('Seulement après une parade',1);return}if(dist(c,P)>PORTEE+1.5){dire('Trop loin pour ta lame',1);return}}
 if((s.k==='dodo'||s.k==='dodos')&&s.sur==='ennemi'&&c.immun>0){dire(`${c.nom} vient de dormir : ça ne prend pas`,1);return}
 vibre(12);if(!s.d){effet(s,c);return}
 if(P.magie<.04){dire('Plus de magie',1);return}
 if(P.inc){file={s,c};return}
 if(J.id!==null&&Math.hypot(J.dx,J.dy)>14&&!J.pose){dire('Arrête-toi pour incanter',1);return}
 if(P.auto)arreter();P.v=0;P.inc={s:'moi',c:F[s.f],sort:s,cible:c,t:0,d:s.d,nom:s.nom};if(c!==P)P.cap=Math.atan2(-(c.x-P.x),-(c.z-P.z));
}
const perdre=(m)=>{if(!P.inc)return;P.inc=null;file=null;st.perdues++;dire(m)};
function flotte(u,txt,c,gros){flottants.push({x:u.x+(Math.random()-.5)*.6,y:2.3*u.taille,z:u.z,txt,c,t:0,g:gros});if(flottants.length>26)flottants.shift()}
const flottants=[];
function effet(s,c){
 s.reste=s.r;if(s.d)P.magie=Math.max(0,P.magie-.035);P.frappe=.32;
 if(s.k==='degats'){tir(P,c,'#ff6a4a');blesser(P,c,s.n,'sort')}
 else if(s.k==='lame'){opp=0;st.lames++;blesser(P,c,s.n,'corps')}
 else if(s.k==='soin'){tir(P,c,'#7dff8a');st.soins+=soin1(c,s.n)}
 else if(s.k==='soins'){onde(P.x,P.z,9,'#7dff8a');for(const a of P.g.L)if(vivant(a)&&dist(a,P)<LOIN)st.soins+=soin1(a,s.n)}
 else if(s.k==='reveil'){tir(P,c,'#7fd0ff');reveiller(c,P,'sort')}
 else if(s.k==='poison'||s.k==='maladie'){tir(P,c,'#7fd0ff');c[s.k]=0;flotte(c,'Guéri','#bfe6ff')}
 else if(s.k==='oubli'){tir(P,c,'#fff');if(!couper(c,P))flotte(c,c.inc?'Trop tard':'Rien à couper','#d9cfc0')}
 else if(s.k==='oublis'){onde(c.x,c.z,s.n,'#fff');for(const e of zone(c,s.n,P.m))couper(e,P)}
 else if(s.k==='dodo'){tir(P,c,'#25d0d2');endormir(P,c,s.n)}
 else if(s.k==='dodos'){onde(c.x,c.z,7,'#25d0d2');for(const e of zone(c,6.5,P.m).slice(0,8))endormir(P,e,s.n)}
}
function soin1(a,n){const r=soigner(P,a,n);if(r)flotte(a,'+'+r,'#9dff9a');eclat(a);return r}

// ---------- groupe ----------
const SG={soigneur:'<circle cx="12" cy="12" r="9.6" fill="#2E9BFF"/><path d="M12 6.6v10.8M6.6 12h10.8" stroke="#fff" stroke-width="4" fill="none"/>',tank:'<path d="M12 2.2 21 5v6.6c0 5-3.8 8.4-9 10.6-5.2-2.2-9-5.6-9-10.6V5z" fill="#C3CCD6"/><path d="M12 5.6v12.6c3.6-1.8 6-4 6-7V7.4z" fill="#8794A3" stroke="none"/>',degats:'<path d="M12 1.6 22.4 12 12 22.4 1.6 12z" fill="#FF8A1F"/><path d="M12 7.6 16.4 12 12 16.4 7.6 12z" fill="#fff" stroke="none"/>',soutien:'<path d="M6.2 1.6v21" stroke-width="6.4" stroke-linecap="round"/><path d="M6.2 2.6H22l-4.6 5.6L22 13.8H6.2z" fill="#A855F7"/><path d="M6.2 1.6v21" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>'};
const signe=(t,n)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${n}" height="${n}" viewBox="0 0 24 24" stroke="#1D120A" stroke-width="2" stroke-linejoin="round" paint-order="stroke">${SG[t]}</svg>`;
const eclat=a=>{const l=a.el;if(!l)return;l.classList.remove('soin');void l.offsetWidth;l.classList.add('soin')};
function dessinerGroupe(){
 const A=P.g.L;$('#groupe').innerHTML=A.map((a,i)=>`<button class="al${i?'':' moi'}" data-al="${i}"><i class="v"></i><span class="sg">${signe(a.type,15)}</span><b>${a.nom}</b><span class="et"></span>${i?'':'<i class="m"></i><i class="e"></i>'}</button>`).join('')+'<button id="buffer" aria-label="Buffer : tes chants"><img src="buffer.webp" alt=""><b></b></button>';
 A.forEach((a,i)=>{a.el=$(`[data-al="${i}"]`);a.vb=a.el.querySelector('.v');a.et=a.el.querySelector('.et')});
}
let tb=null;
$('#groupe').addEventListener('pointerdown',e=>{if(pause())return;if(e.target.closest('#buffer')){tb=setTimeout(()=>{tb=null;voirChants()},330);return}const b=e.target.closest('[data-al]');if(b){ami=P.g.L[b.dataset.al];vibre(10)}});
addEventListener('pointerup',()=>{if(tb){clearTimeout(tb);tb=null;buffer()}});
function buffer(){const n=CHANTS.filter(c=>!c.on).length;if(!$('#chants').hidden){$('#chants').hidden=true;return}if(!n){dire('Tes 8 chants sont déjà là');return}if(attaque){attaque=false}P.arme=false;for(const c of CHANTS)c.on=true;for(const a of P.g.L)eclat(a);dire(n+' chants rallumés, violon en main')}
function voirChants(){const n=CHANTS.filter(c=>c.on).length;$('#chants').innerHTML=`<h4><span>Tes chants</span><span>${n} sur 8</span></h4>`+CHANTS.map(c=>`<div class="${c.on?'':'off'}"><span class="ic" style="${fond(c.ic)}"></span>${c.nom}${c.on?'':'<em>coupé</em>'}</div>`).join('');$('#chants').hidden=false;$('#chat').hidden=true;etatChat=0}
const aAider=a=>a.mort>0||dist(a,P)>LOIN+6?null:a.dort>0?'dort':a.pv<a.pvm*.35?'vie':a.poison>0?'poison':a.maladie>0?'maladie':null;
const ETATS=[['dort','endormir'],['etourdi','etourdir'],['poison','poison'],['maladie','maladie']];
function voirGroupe(){
 for(const a of P.g.L){const v=a.pv/a.pvm;a.vb.style.transform=`scaleX(${v})`;const c=a.el.classList,q=aAider(a);c.toggle('sel',a===ami);c.toggle('bas',v<.35&&!(a.mort>0));c.toggle('moyen',v>=.35&&v<.65);c.toggle('mort',a.mort>0);c.toggle('aide',!!q&&a!==P);c.toggle('loin',dist(a,P)>LOIN);
  const h=a.mort>0?'<em>Mort</em>':ETATS.filter(([k])=>a[k]>0).slice(0,2).map(([,f])=>`<img src="${f}.webp" alt="">`).join('');if(a.h!==h)a.et.innerHTML=a.h=h}
 const nb=CHANTS.filter(c=>!c.on).length,B=$('#buffer');if(B.n!==nb){B.n=nb;B.classList.toggle('manque',nb>0);B.querySelector('b').textContent=nb||''}
 P.el.querySelector('.m').style.transform=`scaleX(${P.magie})`;P.el.querySelector('.e').style.transform=`scaleX(${P.endu})`;
}

// ---------- haut de l'écran : copié du jeu actuel ----------
const TR={menu:'M5 7h14M5 12h14M5 17h14',bulle:'M5 4h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',micro:'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6',clavier:'M3 6h18v12H3ZM7 10h.01M12 10h.01M17 10h.01M8 14h8',ouvrir:'M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7',fermer:'M6 6l12 12M18 6 6 18'};
const tr=k=>`<svg viewBox="0 0 24 24"><path d="${TR[k]}"/></svg>`;
$('#haut').innerHTML=`<button class="hb menu" data-h="menu" aria-label="Menu">${tr('menu')}<span class="charge"><i></i></span><i class="pt"></i></button><button class="hb" data-h="chat" aria-label="Chat">${tr('bulle')}<em></em></button><button class="hb" data-h="micro" aria-label="Micro">${tr('micro')}</button><button class="hb" data-h="groupe" aria-label="Groupe"><img src="groupe.webp" alt=""><em class="bl">8</em></button>`;
$('#haut').addEventListener('click',e=>{const k=e.target.closest('[data-h]')?.dataset.h;if(k==='menu')$('#panneau').hidden=false;if(k==='chat')ouvrirChat(etatChat?0:1);if(k==='micro')dire(e.target.closest('button').classList.toggle('on')?'Micro ouvert':'Micro coupé');if(k==='groupe')$('#groupe').hidden=!$('#groupe').hidden});
let etatChat=0,nonLus=0,chatT=0,canal='tout';const messages=[];
function ecrire(c,q,t){messages.push([c,q,t]);if(messages.length>40)messages.shift();if(!etatChat)nonLus++;voirChat()}
function ouvrirChat(n){etatChat=n;chatT=performance.now();if(n){nonLus=0;$('#chants').hidden=true}voirChat()}
function voirChat(){
 $('[data-h=chat] em').textContent=nonLus||'';const c=$('#chat');c.hidden=!etatChat;if(!etatChat)return;c.classList.toggle('plein2',etatChat===2);c.style.height=etatChat===2?H-L.haut-20+'px':'';
 const Lm=messages.filter(m=>etatChat===1||canal==='tout'||m[0]===canal).slice(etatChat===1?-3:-14);
 c.innerHTML=(etatChat===2?`<div class="t" style="margin:0 0 5px">${[['tout','Tout'],['g','Groupe'],['b','Bande'],['h','Maison']].map(([k,n])=>`<button data-c="${k}" class="${canal===k?'on':''}">${n}</button>`).join('')}<button data-c="fermer">${tr('fermer')}</button></div>`:'')+`<div class="f">${Lm.map(([k,q,t])=>`<p class="${k}"><span>${q} :</span> ${t}</p>`).join('')}</div><div class="t"><button data-c="OK !">OK !</button><button data-c="Aide-moi">Aide-moi</button><button data-c="J'arrive">J'arrive</button><button data-c="clavier">${tr('clavier')}</button>${etatChat===1?`<button data-c="grand">${tr('ouvrir')}</button>`:''}</div>`;
}
$('#chat').addEventListener('click',e=>{const k=e.target.closest('[data-c]')?.dataset.c;if(!k)return;chatT=performance.now();if(k==='fermer')ouvrirChat(0);else if(k==='grand')ouvrirChat(2);else if(k==='clavier')dire('Ici, le clavier du téléphone s\'ouvre');else if(['tout','g','b','h'].includes(k)){canal=k;voirChat()}else ecrire('g','Toi',k)});
const DIR=['nord','nord-est','est','sud-est','sud','sud-ouest','ouest','nord-ouest'],versOu=(x,z)=>DIR[Math.round(((Math.atan2(x,-z)*180/Math.PI+360)%360)/45)%8];
let parleT=0;
function parler(d){parleT=d}
function bavarder(dt){parleT-=dt;if(parleT>0)return;parleT=7+Math.random()*7;const qui=P.g.L.filter(a=>a!==P&&vivant(a));if(!qui.length)return;const q=qui[Math.random()*qui.length|0].nom;
 const g=G0.groupes.filter(g=>g.m).map(g=>{const A=g.L.filter(vivant),x=A.reduce((s,a)=>s+a.x,0)/A.length-P.x,z=A.reduce((s,a)=>s+a.z,0)/A.length-P.z;return{g,n:A.length,x,z,d:Math.hypot(x,z)}}).filter(o=>o.n>3&&o.d>8);
 const o=g[Math.random()*g.length|0],r=Math.random();
 if(o&&r<.55)ecrire('g',q,`${G0.nomGr(o.g)} au ${versOu(o.x,o.z)}`.replace('au est',"à l'est").replace('au ouest',"à l'ouest"));else if(P.g.cible&&r<.8)ecrire('g',q,`On tape ${P.g.cible.nom}`);else ecrire(...[['b','Marthe','Il reste un fort à prendre ce soir'],['h','Ambroise','On tient le milieu, venez'],['g',q,'Les chants sont bons ?']][Math.random()*3|0])}

// ---------- ce qui vient d'arriver ----------
function suivre(){
 for(const [k,a,b,d] of evenements.splice(0)){
  const nous=b.g===P.g,moi=a===P;
  if(k==='degats'){if(b===P){flotte(P,'-'+d,'#ff8d7d');recul=8;scene.classList.remove('coup');void scene.offsetWidth;scene.classList.add('coup')}else{flotte(b,String(d),'#fff');st.degats+=d}}
  else if(k==='pare'){opp=4;flotte(P,'Paré !','#ffe35a',1);conseil('jaune')}
  else if(k==='dort'){if(moi){st.dodos++;flotte(b,'Endormi','#7ff3e6',1)}if(b===P){arreter();attaque=false;file=null;noter(`${a.nom} t'endort`,1);vibre(60)}else if(nous){st.dodosAmis++;noter(`${b.nom} s'endort`);conseil('bleu',b);if(Math.random()<.35)ecrire('g',b.nom,'Je dors, réveillez-moi')}if(b===cible&&attaque){attaque=false;dire("Endormi : ton attaque s'arrête")}}
  else if(k==='immun'&&moi)flotte(b,'Ça ne prend pas','#d9cfc0');
  else if(k==='reveil'){if(moi&&d==='sort'&&b!==P){st.reveils++;st.tReveil+=b.depuis;flotte(b,'Réveillé !','#bfe6ff',1);noter(`Tu réveilles ${b.nom} (${b.depuis.toFixed(1).replace('.',',')} s)`)}else if(b===P)noter(d==='coup'?'Un coup te réveille':`${a.nom} te réveille`,1);else if(nous&&d==='sort')noter(`${a.nom} réveille ${b.nom}`)}
  else if(k==='coupe'){if(b===P){st.perdues++;file=null;flotte(P,'Coupé !','#ff8d7d',1);noter(`${a.nom} coupe ton incantation`,1)}else if(moi){st.coupes++;st.tCoupe+=d.t;flotte(b,'Coupé !','#fff',1);noter(`Tu coupes ${b.nom} : ${d.nom}`)}}
  else if(k==='incante'){if(a===cible){st.vues++}}
  else if(k==='etourdit'){if(b===P){arreter();if(P.inc)P.inc=null;noter(`${a.nom} t'étourdit`,1)}else if(b.g===P.g)noter(`${b.nom} est étourdi`)}
  else if(k==='soigne')flotte(P,'+'+d,'#9dff9a');
  else if(k==='mort'){if(b===P){st.mesMorts++;attaque=false;arreter();P.mort=4;cible=null;vibre(80)}else if(nous){st.mortsAmis++;noter(`${b.nom} tombe`,1)}else if(b.m!==P.m&&dist(b,P)<30){renom+=14;if(a.g===P.g)noter(`${b.nom} tombe : +14 de renom`)}}
  else if(k==='retour'){if(b===P){P.arme=false;for(const c of CHANTS)c.on=true}}
 }
}
// un conseil par couleur, la première fois
const dits={};let aideFin=0;function aide(s,n=7){scene.classList.add('parle');$('#aide').textContent=s;aideFin=performance.now()+n*1000}
function conseil(k,q){if(dits[k])return;dits[k]=1;aide({bleu:`Bleu : ${q?.nom} dort. Touche sa ligne, puis la case bleue.`,blanc:"Blanc : ta cible incante. Vite, la case blanche.",jaune:'Jaune : tu viens de parer. Touche la case jaune.',signe:'Un signe blanc incante. Touche-le pour en faire ta cible.'}[k])}

// ---------- les cases ----------
$('#cases').innerHTML=SORTS.map(s=>`<button class="case ${s.sur==='ami'||s.sur==='groupe'?'rond2':''}" data-s="${s.i}" aria-label="${s.nom}" style="--c:${F[s.f]}"><span class="ic" style="${fond(s.ic)}"></span><i class="cam"></i></button>`).join('');
SORTS.forEach(s=>{s.b=$(`[data-s="${s.i}"]`);s.cam=s.b.querySelector('.cam')});
$('#cases').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-s]');if(b)lancer(SORTS[b.dataset.s])});
$('.l16').innerHTML=SORTS.map(s=>`<div><span class="ic" style="${fond(s.ic)};--c:${F[s.f]}"></span><span><b>${s.nom}</b>${s.txt}${s.d?`. ${String(s.d).replace('.',',')} s`:''}</span></div>`).join('');
const coupable=e=>e.inc&&e.inc.t<=e.inc.d/2;
function voirCases(){
 const lum={};
 if(opp>0&&attaque&&vivant(cible)&&dist(cible,P)<PORTEE+.5)lum[LAME.i]='jaune';
 for(const a of P.g.L){if(a===P)continue;const q=aAider(a);if(q&&dist(a,P)<LOIN){const s={dort:NOTE,vie:COUPLET,poison:VENIN,maladie:FIEVRE}[q];lum[s.i]='bleu'}}
 if(vivant(cible)&&coupable(cible)&&dist(cible,P)<LOIN){if(!(OUBLI.reste>0))lum[OUBLI.i]='blanc';if(!(OUBLIS.reste>0))lum[OUBLIS.i]='blanc';conseil('blanc')}
 for(const s of SORTS){const r=s.reste>0?s.reste/s.r:0;if(s.vr!==r){s.vr=r;s.cam.style.setProperty('--r',r)}
  const c='case '+(s.sur==='ami'||s.sur==='groupe'?'rond2 ':'')+(lum[s.i]||'')+(s===LAME&&!lum[s.i]||s.k==='confus'?' pale':'')+(P.inc?.sort===s||file?.s===s?' presse':'');if(s.cl!==c){s.cl=c;s.b.className=c}}
}
const signesD=new Map();
function voirBande(){
 const n=rangee.length,pas=L.lb/Math.max(n,1),z=P.inc?.sort?.sur==='zone'?new Set(zone(P.inc.cible,6.5,P.m)):null;let blanc=false;
 for(const [e,d] of signesD)if(!rangee.includes(e)){d.remove();signesD.delete(e)}
 rangee.forEach((e,k)=>{let d=signesD.get(e);if(!d){d=document.createElement('span');d.innerHTML='<u></u>'+signe(e.type,18);d.style.transition='none';$('#bande').append(d);signesD.set(e,d);requestAnimationFrame(()=>d.style.transition='')}
  const x=`translate(${((k+.5)*pas).toFixed(1)}px,0)`;if(d.x!==x)d.style.transform=d.x=x;
  const i=coupable(e)&&dist(e,P)<LOIN;if(i)blanc=true;const c=(e===cible?'c ':'')+(e===cible&&attaque?'at ':'')+(e.dort>0?'z ':'')+(i?'i ':'')+(z?.has(e)?'zo ':'')+(e.mord>0?'mord':'');if(d.c!==c)d.className=d.c=c;
  if(e.dort>0)d.style.setProperty('--v',(e.dort/e.dortMax).toFixed(2));d.firstChild.style.display=e.dort>0||i||z?.has(e)?'':'none'});
 if(blanc&&temps>12)conseil('signe');
}

// ---------- signes au-dessus des têtes ----------
const IMG={};for(const k in SG){const i=new Image();i.src='data:image/svg+xml,'+encodeURIComponent(signe(k,72));IMG[k]=i}
for(const k of['endormir','etourdir']){const i=new Image();i.src=k+'.webp';IMG[k]=i}
function voirSignes(t,dt){
 ctx.clearRect(0,0,W,H);const O=[];for(const u of G0.gens){if(!vivant(u)||u===P||u.cache)continue;const d=dist(u,P);if(d>46)continue;const s=ecran(u.x,u.y+2.35*u.taille+(u.race==='lynx'?.35:0),u.z);if(s.devant&&s.x>-40&&s.x<W+40&&s.y>-20)O.push([d,u,s.x,s.y])}
 O.sort((a,b)=>b[0]-a[0]);ctx.textAlign='center';ctx.lineJoin='round';
 for(const [d,u,x,y] of O){const nous=u.m===P.m,c=u===cible,g=u.g===P.g,barre=c||g||d<9||u.inc&&!nous&&d<LOIN,k=Math.max(.5,Math.min(1,15/d+.25)),n=15*k*(c?1.25:1),l=(c?46:g?38:32)*k;ctx.globalAlpha=nous&&!g?.55:barre?1:.85;let h=y;if(barre){
  ctx.fillStyle='#120c0a';ctx.fillRect(x-l/2-1,h-1,l+2,4*k+2);ctx.fillStyle=nous?'#58b85c':MAISONS[u.m].p;if(!nous&&u.m===1)ctx.fillStyle='#e0483a';ctx.fillRect(x-l/2,h,l*u.pv/u.pvm,4*k);
  if(u.inc&&!nous&&d<34){ctx.fillStyle='#120c0a';ctx.fillRect(x-l/2-1,h+4*k+1,l+2,4);ctx.fillStyle=coupable(u)?'#fff':'#a88fd0';ctx.fillRect(x-l/2,h+4*k+1,l*u.inc.t/u.inc.d,3)}}
  h-=3;const im=u.dort>0?IMG.endormir:u.etourdi>0?IMG.etourdir:IMG[u.type],q=u.dort>0||u.etourdi>0?n*1.35:n;if(im.complete)ctx.drawImage(im,x-q/2,h-q,q,q);h-=q+2;
  if(c||g&&d<30){ctx.font=`700 ${c?12:11}px Texte,sans-serif`;ctx.lineWidth=3;ctx.strokeStyle='#120c0ad0';ctx.strokeText(u.nom,x,h);ctx.fillStyle=c?'#ffb0a4':'#d6ffd0';ctx.fillText(u.nom,x,h);h-=13}
  if(c){h+=Math.sin(t*7)*2;ctx.fillStyle='#f0281c';ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(x-9,h-12);ctx.lineTo(x+9,h-12);ctx.lineTo(x,h);ctx.closePath();ctx.fill();ctx.stroke()}
 }
 ctx.globalAlpha=1;for(let i=flottants.length;i--;){const f=flottants[i];f.t+=dt;if(f.t>1.3){flottants.splice(i,1);continue}const s=ecran(f.x,f.y+f.t*1.1,f.z);if(!s.devant)continue;ctx.globalAlpha=Math.min(1,(1.3-f.t)*2.5);ctx.font=`800 ${f.g?18:15}px Texte,sans-serif`;ctx.lineWidth=4;ctx.strokeStyle='#120c0a';ctx.strokeText(f.txt,s.x,s.y);ctx.fillStyle=f.c;ctx.fillText(f.txt,s.x,s.y)}ctx.globalAlpha=1;
}

// ---------- mini-carte et boussole. Le nord est toujours en haut ----------
let terre=null;
function fondCarte(){if(terre)return terre;terre=document.createElement('canvas');terre.width=terre.height=120;const c=terre.getContext('2d');for(let i=0;i<60;i++)for(let j=0;j<60;j++){const x=(i-29.5)*2,z=(j-29.5)*2;if(Math.hypot(x,z)<RAYON+3){c.fillStyle=terreNue(x,z)?'#c79a62':'#7f9446';c.fillRect(i*2,j*2,2,2)}}return terre}
function dessinerCarte(c,grand){
 const w=c.w,m=w/2,r=grand?RAYON+4:36,k=m/r,ox=grand?0:P.x,oz=grand?0:P.z;c.clearRect(0,0,w,w);c.save();c.beginPath();if(grand)c.roundRect(0,0,w,w,14);else c.arc(m,m,m-1.5,0,7);c.clip();
 c.globalAlpha=Number(R.carte);c.fillStyle='#d6c79d';c.fillRect(0,0,w,w);const S=120*k;c.imageSmoothingEnabled=false;c.drawImage(fondCarte(),m-(60+ox)*k,m-(60+oz)*k,S,S);c.globalAlpha=1;
 const X=u=>m+(u.x-ox)*k,Y=u=>m+(u.z-oz)*k;
 if(grand){c.font='800 13px Texte,sans-serif';c.textAlign='center';for(const M of MAISONS){c.lineWidth=3.5;c.strokeStyle='#120c0acc';c.strokeText(M.n,X(M),Y(M)+4);c.fillStyle='#fff';c.fillText(M.n,X(M),Y(M)+4)}}
 const q=grand?3.6:2.6;for(const u of G0.gens){if(!vivant(u)||u===P)continue;const g=u.g===P.g;c.beginPath();c.arc(X(u),Y(u),g?q+.9:q,0,7);c.fillStyle=g?'#d6ff5a':MAISONS[u.m].p;c.fill();c.lineWidth=1;c.strokeStyle='#120c0a';c.stroke()}
 if(vivant(cible)){c.beginPath();c.arc(X(cible),Y(cible),q+3,0,7);c.strokeStyle='#fff';c.lineWidth=2;c.stroke()}
 c.translate(X(P),Y(P));c.rotate(-oeil.a);const a=grand?70:34,gd=c.createRadialGradient(0,0,2,0,0,a);gd.addColorStop(0,'#ffffff80');gd.addColorStop(1,'#ffffff00');c.fillStyle=gd;c.beginPath();c.moveTo(0,0);c.arc(0,0,a,-Math.PI/2-.8,-Math.PI/2+.8);c.fill();c.rotate(oeil.a-P.cap);const z=grand?9:7;c.fillStyle='#fff';c.strokeStyle='#120c0a';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-z);c.lineTo(z*.72,z*.75);c.lineTo(0,z*.35);c.lineTo(-z*.72,z*.75);c.closePath();c.fill();c.stroke();c.restore();
 c.lineWidth=2;c.strokeStyle='#1b1611b0';c.beginPath();if(grand)c.roundRect(1,1,w-2,w-2,13);else c.arc(m,m,m-1.5,0,7);c.stroke();
}
const ROSE=['N','NE','E','SE','S','SO','O','NO'];
function dessinerBoussole(){
 const c=bx,w=c.w,h=c.h,cap=((-oeil.a*180/Math.PI)%360+360)%360,k=w/130;c.clearRect(0,0,w,h);c.globalAlpha=.42;c.fillStyle='#17121a';c.beginPath();c.roundRect(0,0,w,h,5);c.fill();c.globalAlpha=1;c.save();c.beginPath();c.rect(2,0,w-4,h);c.clip();c.textAlign='center';
 for(let i=0;i<24;i++){let d=((i*15-cap+540)%360)-180;const x=w/2+d*k;if(x<-14||x>w+14)continue;if(i%3){c.fillStyle='#fff9';c.fillRect(x-.5,6,1,6)}else{const p=Math.abs(d)<22.5;c.font=`800 ${p?14:11}px Texte,sans-serif`;c.fillStyle=i===0?'#ff8a7a':p?'#fff':'#ffffffb0';c.fillText(ROSE[i/3],x,p?14:13)}}
 c.restore();c.fillStyle='#ffd257';c.beginPath();c.moveTo(w/2-4,0);c.lineTo(w/2+4,0);c.lineTo(w/2,4);c.fill();
}

// ---------- boucle ----------
const rC=anneau('#ff3b28',.95),rA=anneau('#ffd257',.85),rZ=anneau('#25d0d2',6.5,.18);
let avant=performance.now(),n=0,fps=60,low=60,tMes=0,cumul=0,nb=0,pire=0,lent=0;
function pas(dt){
 const pousse=joystick(dt);temps+=dt;if(opp>0)opp-=dt;if(recul>0)recul-=dt;for(const s of SORTS)if(s.reste>0)s.reste-=dt;
 if(P.sprint&&(P.auto||pousse>0)){P.endu-=dt/V.endu;if(P.endu<=0){P.endu=0;P.sprint=false;P.vide=true;dire("Plus d'endurance")}}else P.endu=Math.min(1,P.endu+dt/V.repos);if(P.vide&&P.endu>.25)P.vide=false;
 P.magie=Math.min(1,P.magie+dt*(CHANTS[1].on?.012:.006));if(P.pv>0&&!(P.mort>0))P.pv=Math.min(P.pvm,P.pv+dt*(CHANTS[2].on?6:2));
 const air=CHANTS[0].on&&recul<=0&&!attaque?1.35:1,but=coince()?0:(P.auto?1:pousse)*(P.sprint?V.sprint:V.marche)*(P.sprint?1:air);
 if(P.inc&&(but>.4||P.y>0||P.vy>0))perdre('Tu as bougé : incantation perdue');
 P.v+=(but-P.v)*(1-Math.exp(-dt*9));P.x-=Math.sin(P.cap)*P.v*dt;P.z-=Math.cos(P.cap)*P.v*dt;limites(P);
 if(P.y>0||P.vy>0){P.vy-=V.poids*dt;P.y+=P.vy*dt;if(P.y<=0){P.y=0;P.vy=0}}
 if(P.recentre){if(J.id!==null||vue||!P.auto)P.recentre=0;else{const e=tour(oeil.a,P.cap);oeil.a+=e*(1-Math.exp(-dt*2.6));if(Math.abs(e)<.01)P.recentre=0}}
 if(P.inc){const i=P.inc;i.t+=dt;if(i.cible!==P&&!vivant(i.cible)){P.inc=null;dire(`${i.cible.nom} est à terre`)}else if(i.t>=i.d){P.inc=null;if(dist(i.cible,P)>LOIN+4)dire(`${i.cible.nom} est trop loin`,1);else if(i.sort.k==='reveil'&&!(i.cible.dort>0))dire(`${i.cible.nom} est déjà réveillé`);else effet(i.sort,i.cible);const f=file;file=null;if(f&&(f.c===P||vivant(f.c)))lancerFile(f)}}
 if(attaque&&vivant(cible)&&!coince()&&!P.inc){coup-=dt;if(coup<=0){if(dist(cible,P)<PORTEE){coup=1.8;P.frappe=.32;if(P.v<.5)P.cap=Math.atan2(-(cible.x-P.x),-(cible.z-P.z));blesser(P,cible,58,'corps')}else coup=0}}
 if(cible&&(!vivant(cible)||dist(cible,P)>42)){cible=null;attaque=false}
 avancerGuerre(dt);if(P.dort>6)P.dort=6;suivre();bavarder(dt);
 if(!suite&&temps>=DUREE)finir();
}
function lancerFile(f){const a=ami,c=cible;if(f.s.sur==='ami')ami=f.c;else if(f.s.sur!=='groupe')cible=f.c;lancer(f.s);ami=a;cible=c}
function camera(dt){const dc=R.zoom*(H>620?1.1:1);cam.fov+=((P.sprint?60:54)-cam.fov)*(1-Math.exp(-dt*5));cam.updateProjectionMatrix();cam.position.set(P.x+Math.sin(oeil.a)*dc*Math.cos(oeil.h),1.5+dc*Math.sin(oeil.h),P.z+Math.cos(oeil.a)*dc*Math.cos(oeil.h));cam.lookAt(P.x,1.4,P.z);cam.updateMatrixWorld()}
function image(t){
 requestAnimationFrame(image);const vrai=(t-avant)/1000,dt=Math.min(.05,vrai);avant=t;n++;const arret=pause();
 cumul+=vrai;nb++;pire=Math.max(pire,vrai);if(cumul>1){fps=nb/cumul;low=1/pire;cumul=nb=pire=0;const s=Math.max(0,DUREE-temps);$('#mesure').textContent=`fps ${Math.round(fps)} · low ${Math.round(low)} · ${suite?'libre':Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')}`;
  if(!arret&&fps<44){if(++lent>2&&dpr>1.1){dpr=Math.max(1,Math.min(dpr,devicePixelRatio)-.35);lent=0;pixels()}}else lent=0}
 if(!arret)pas(dt);
 camera(dt);const g=arret?0:dt;for(const u of G0.gens)u.cache=u!==P&&dist(u,{x:cam.position.x,z:cam.position.z})<Math.min(5,R.zoom*.6);dessinerFoule(G0.gens,g,t/1000);dessinerEffets(G0.gens,g,t/1000);
 rC.visible=vivant(cible);if(rC.visible)rC.position.set(cible.x,.08,cible.z);rA.visible=vivant(ami)&&ami!==P;if(rA.visible)rA.position.set(ami.x,.08,ami.z);
 const z=P.inc?.sort?.sur==='zone';rZ.visible=z;if(z)rZ.position.set(P.inc.cible.x,.09,P.inc.cible.z);
 rendu.render(monde,cam);affichage(t/1000,dt,arret);
}
const mettre=(e,s)=>{if(e.textContent!==s)e.textContent=s};
function affichage(t,dt,arret){
 const d=Math.hypot(J.dx,J.dy),k=d>G.BORD?G.BORD/d:1,tenu=J.id!==null&&(!J.pose||J.bouge),pA=(q,p,z)=>$(q).style.transform=`translate(${base.x+p.x}px,${base.y+p.y}px) scale(${z})`;
 $('#joy').style.transform=`translate(${base.x}px,${base.y}px)`;$('#pouce').style.transform=tenu?`translate(${J.dx*k}px,${J.dy*k}px)`:'';$('#pied').classList.toggle('on',P.auto);
 $('#verrou').hidden=!pousse_();pA('#verrou',pV(),J.surV>.4?1.25:1);$('#verrou').style.setProperty('--p',J.surV>.4?J.surV/G.VERROU:0);mettre($('#verrou b'),P.auto?'Course auto':'Course');pA('#sprint',pS(),J.surS?1.12:1);pA('#saut',pJ(),1);const es=$('#sprint');es.style.setProperty('--p',J.surS/(P.sprint?G.ETEINT:G.ALLUME));es.classList.toggle('vide',P.vide);es.classList.toggle('on',P.sprint);UT.attaque.classList.toggle('on',attaque);UT.arme.classList.toggle('on',P.arme);$('#verrou').classList.toggle('on',P.auto);for(const q of['#verrou','#sprint','#saut'])$(q).classList.toggle('pris',tenu&&d>30);
 if(n%3===0)ranger();voirGroupe();voirCases();voirBande();voirSignes(t,arret?0:dt);if(n%4===0){dessinerCarte(cx);if(!$('#grande').hidden)dessinerCarte(gx,1)}dessinerBoussole();
 const c=vivant(cible)?cible:null;$('#cadre').hidden=!c;if(c){mettre($('#cadre b'),c.nom);mettre($('#cadre em'),Math.round(dist(c,P))+' m');$('#cadre .bar i').style.transform=`scaleX(${c.pv/c.pvm})`;const i=$('#cadre .inc');i.hidden=!c.inc;if(c.inc){i.classList.toggle('coupable',coupable(c));i.firstChild.style.transform=`scaleX(${c.inc.t/c.inc.d})`;mettre(i.lastChild,c.inc.nom)}}
 $('#inca').hidden=!P.inc;mettre($('#incn'),P.inc?P.inc.nom+(P.inc.cible!==P?' sur '+P.inc.cible.nom:'')+(file?', puis '+file.s.nom:''):'');if(P.inc)$('#inca i').style.transform=`scaleX(${P.inc.t/P.inc.d})`;
 mettre($('#renom b'),String(renom));mettre($('[data-h=groupe] em'),String(P.g.L.filter(vivant).length));
 if(Number(R.barres))for(const [q,v] of[['.v',P.pv/P.pvm],['.m',P.magie],['.e',P.endu]])$('#barres '+q).style.transform=`scaleX(${v})`;
 const on=CHANTS.filter(c=>c.on),h=(P.dort>0?'<img src="endormir.webp" alt="">':'')+(P.etourdi>0?'<img src="etourdir.webp" alt="">':'')+on.slice(0,4).map(c=>`<i style="${fond(c.ic)}"></i>`).join('')+(on.length>4?`<b>+${on.length-4}</b>`:'');const ef=$('#effets');if(ef.h!==h)ef.innerHTML=ef.h=h;
 scene.classList.toggle('dodo',P.dort>0);const gm=P.mort>0?`Tu es mort. Retour au camp dans ${Math.ceil(P.mort)} s`:P.dort>0?'Tu dors':'';$('#grand').hidden=!gm;mettre($('#grand'),gm);
 const m=performance.now();if(motFin&&m>motFin){motFin=0;$('#mot').classList.remove('on');scene.classList.remove('dit')}if(aideFin&&m>aideFin){aideFin=0;$('#aide').textContent='';scene.classList.remove('parle')}if(etatChat===1&&m-chatT>8000)ouvrirChat(0);
}

// ---------- bilan ----------
const vir=(x,n=1)=>x.toFixed(n).replace('.',',');
function bilan(titre){
 const moy=(a,b)=>b?vir(a/b)+' s en moyenne':'aucun',note=st.reveils*30+st.coupes*25+st.dodos*15+Math.round(st.soins/10)-st.mortsAmis*15-st.mesMorts*20;
 $('#bilan h2').textContent=titre;$('#bilan .chiffres').innerHTML=[[st.reveils+' / '+st.dodosAmis,'alliés réveillés par toi',moy(st.tReveil,st.reveils)],[st.coupes,'incantations coupées',moy(st.tCoupe,st.coupes)],[st.dodos,'ennemis endormis',''],[st.soins,'points de vie rendus',''],[st.mortsAmis,'morts dans ton groupe',`et toi ${st.mesMorts} fois`],[st.perdues,'incantations perdues','coupées ou tu as bougé'],[st.refus,"appuis pour rien",'pas prêt, trop loin, sans cible'],[st.glisses+' / '+st.signes,'signes qui ont bougé','sous ton doigt']].map(([a,b,c])=>`<div><b>${a}</b>${b}${c?`<i>${c}</i>`:''}</div>`).join('');
 const av=R.meilleur;$('#bilan p').textContent=`Ta note : ${note}. `+(av==null?'Recommence pour la battre.':note>av?`Ton record d'avant : ${av}.`:`Ton record : ${av}.`);if(temps>=DUREE&&(av==null||note>av)){R.meilleur=note;garder()}
 $('#bilan').hidden=false;
}
function finir(){suite=true;arreter();bilan('3 minutes tenues')}
function choix(){document.querySelectorAll('.choix').forEach(c=>c.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(R[c.dataset.r])===b.dataset.v)))}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const c=b.closest('.choix');
 if(c){const v=b.dataset.v,f=c.dataset.r==='foule'&&R.foule!==v;R[c.dataset.r]=isNaN(v)?v:Number(v);garder();choix();taille();if(f)neuf();return}
 if(b.dataset.ferme){$('#'+b.dataset.ferme).hidden=true;if(b.dataset.ferme==='panneau')joue=true}
 else if(b.id==='jouer'){$('#depart').hidden=true;joue=true;avant=performance.now();aide('Pousse vers la mêlée avec ton groupe.',5)}
 else if(b.id==='voir')$('#liste').hidden=false;else if(b.id==='vbilan'){$('#panneau').hidden=true;bilan('Ton bilan pour l\'instant')}
 else if(b.id==='refaire'||b.id==='encore'){neuf();$('#panneau').hidden=$('#bilan').hidden=true;joue=true}else if(b.id==='suite')$('#bilan').hidden=true;
});
addEventListener('resize',taille);addEventListener('blur',()=>{J.id=null;J.dx=J.dy=0;vue=tenue=null});
neuf();taille();choix();requestAnimationFrame(image);
if(document.fullscreenEnabled){const b=document.createElement('button');b.textContent='Plein écran';b.onclick=()=>document.documentElement.requestFullscreen().catch(()=>{b.textContent='Pas possible ici'});$('#depart .fin').prepend(b)}
self.essai={get P(){return P},get st(){return st},get cible(){return cible},set cible(e){cible=e},get ami(){return ami},set ami(a){ami=a},get rangee(){return rangee},G0,SORTS,CHANTS,L,base,oeil,lancer,frapper,pas,rendu,evt:(...a)=>evenements.push(a),ouvrirChat,opp:x=>opp=x,W:()=>[W,H],fps:()=>[fps,low,dpr]};
