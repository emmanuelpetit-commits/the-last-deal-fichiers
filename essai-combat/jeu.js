import * as T from './three.module.js';
const $=q=>document.querySelector(q), scene=$('#scene');
const R={gros:'frapper',verrou:'pousse',dist:1,groupe:28,barres:1,chasse:1};try{Object.assign(R,JSON.parse(localStorage.getItem('tld-essai-combat-2'))||{})}catch{}

// ---------- réglages du geste : tout est en points d'écran et en secondes ----------
const G={
 PLEIN:38,       // poussé à 38 : vitesse maximale
 BORD:50,        // rayon du cercle du joystick
 RV:15,          // rayon du cran Course
 RB:19,          // rayon des boutons Sprint et Saut
 TOUCHE:4,       // marge autour des boutons
 COURSE:71,      // distance du cran Course (fois le réglage « distance »)
 SPRINT:106,     // distance de Sprint
 SAUT:146,       // distance de Saut
 VERROU:.09,     // le pouce reste 0,09 s sur Course : verrouillée
 ALLUME:.07,     // 0,07 s sur Sprint pour l'allumer
 ETEINT:.28,     // 0,28 s pour l'éteindre, pour ne pas couper sa fuite sans le vouloir
 STOP:.32,       // pouce ramené au centre 0,32 s : on s'arrête
 SUIT:.07        // retard doux des boutons qui suivent le pouce
};
const V={marche:5,sprint:8.2,eux:6.4,saut:6.2,poids:17,endu:14,repos:22};

// ---------- écran ----------
let W=800,H=400,rot=false;
const base={x:140,y:260},E={k:1,m:20,f:1};
// le cran Course reste à 67 au moins, pour ne pas le prendre en marchant normalement ; sur un écran très bas tout se resserre
const pousse_=()=>R.verrou==='pousse',ech=()=>R.dist*E.f;
const dVerrou=()=>Math.max(67,G.COURSE*ech()),dSprint=()=>pousse_()?Math.max(101,G.SPRINT*ech()):80*ech(),dSaut=()=>pousse_()?Math.max(138,G.SAUT*ech()):122*ech();
function taille(){
 let w=innerWidth,h=innerHeight;rot=h>w;W=rot?h:w;H=rot?w:h;
 scene.style.width=W+'px';scene.style.height=H+'px';scene.style.transform=rot?`translateX(${w}px) rotate(90deg)`:'';
 E.f=H<350?.9:1;const loin=dSaut()+G.RB+4; // la place qu'il faut autour du joystick pour que les boutons sortent partout
 E.k=H<340?.85:H<400?1:1.1;E.m=W>=780?44:20; // bords : place de l'encoche sur les grands téléphones
 base.x=Math.max(Math.min(loin+6,W*.3),E.m+124+G.BORD+4);base.y=H-Math.min(loin,H*.5);placer();
 rendu.setPixelRatio(Math.min(devicePixelRatio,2));rendu.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();
}
const pt=e=>rot?{x:e.clientY,y:innerWidth-e.clientX}:{x:e.clientX,y:e.clientY};

// ---------- monde ----------
const rendu=new T.WebGLRenderer({canvas:$('#vue'),antialias:true});
const monde=new T.Scene();monde.background=new T.Color('#f0b27c');monde.fog=new T.Fog('#f0b27c',38,95);
const cam=new T.PerspectiveCamera(58,2,.1,200);
monde.add(new T.HemisphereLight('#ffe9cf','#a5502c',2.1));const sol=new T.DirectionalLight('#fff0d0',2.2);sol.position.set(-6,12,4);monde.add(sol);
const mat=(c)=>new T.MeshLambertMaterial({color:c,flatShading:true});
const M={terre:mat('#c9693a'),tache:mat('#bb5c31'),piste:mat('#dda06a'),roche:mat('#8d3f26'),cactus:mat('#4d7a3a'),bois:mat('#7a4a2a'),peau:mat('#e8b48c'),bleu:mat('#2f58b0'),nuit:mat('#22304f'),cuir:mat('#5b3520'),rouge:mat('#a32a20'),noir:mat('#2a2024'),or:mat('#f0be45')};
const boite=(w,h,d,m,x=0,y=0,z=0)=>{const b=new T.Mesh(new T.BoxGeometry(w,h,d),m);b.position.set(x,y,z);return b};
const terrain=new T.Mesh(new T.PlaneGeometry(240,240),M.terre);terrain.rotation.x=-Math.PI/2;monde.add(terrain);
// un carré de 80 m qui se répète sous les pieds : on peut fuir sans fin
const COTE=80,objets=[],barrieres=[];
let g=7;const hasard=()=>(g=(g*16807)%2147483647)/2147483647;
// rien dans les 8 m du départ
function poser(o,x,z){const l=Math.hypot(Math.min(x,COTE-x),Math.min(z,COTE-z));if(l<12&&!(o.geometry instanceof T.CircleGeometry)){x=(x+COTE/2)%COTE;z=(z+COTE/2)%COTE}o.userData={x,z};objets.push(o);monde.add(o)}
for(let i=0;i<34;i++){const t=new T.Mesh(new T.CircleGeometry(1.5+hasard()*3,7),i%3?M.tache:M.piste);t.rotation.x=-Math.PI/2;t.rotation.z=hasard()*6;t.position.y=.01+i*.0006;poser(t,hasard()*COTE,hasard()*COTE);t.userData.sol=1}
for(let i=0;i<20;i++){const o=new T.Group(),h=1.4+hasard()*1.6;o.add(boite(.42,h,.42,M.cactus,0,h/2));o.add(boite(.7,.28,.28,M.cactus,.45,h*.5));o.add(boite(.28,.7,.28,M.cactus,.75,h*.5+.3));o.rotation.y=hasard()*6;poser(o,hasard()*COTE,hasard()*COTE)}
for(let i=0;i<16;i++){const s=.5+hasard()*1.1,o=new T.Mesh(new T.DodecahedronGeometry(s,0),M.roche);o.scale.y=.7;o.position.y=s*.35;o.rotation.y=hasard()*6;poser(o,hasard()*COTE,hasard()*COTE)}
for(let i=0;i<4;i++){const h=9+hasard()*8,o=boite(8+hasard()*6,h,8+hasard()*5,M.roche);o.position.y=h/2;poser(o,hasard()*COTE,hasard()*COTE);o.userData.gros=1}
for(let i=0;i<11;i++){const o=new T.Group(),l=9,tourne=i%2;for(const x of[-l/2,-l/6,l/6,l/2])o.add(boite(.18,1,.18,M.bois,x,.5));o.add(boite(l,.14,.1,M.bois,0,.82));o.add(boite(l,.14,.1,M.bois,0,.42));o.rotation.y=tourne*Math.PI/2;const x=(i*23+9)%COTE,z=(i*31+14)%COTE;poser(o,x,z);barrieres.push({o,l,tourne})}

function bonhomme(haut,bas,chapeau){
 const o=new T.Group(),c=new T.Group();o.add(c);
 c.add(boite(.62,.72,.36,haut,0,1.15));c.add(boite(.42,.42,.4,M.peau,0,1.75));c.add(boite(.95,.07,.95,chapeau,0,1.98));c.add(boite(.46,.3,.46,chapeau,0,2.13));c.add(boite(.64,.1,.38,M.or,0,.82));
 const membre=(x,y,m,w,h)=>{const p=new T.Group();p.position.set(x,y,0);p.add(boite(w,h,w,m,0,-h/2));p.add(boite(w+.04,.16,w+.08,M.cuir,0,-h,.02));c.add(p);return p};
 const L=[membre(-.17,.8,bas,.24,.7),membre(.17,.8,bas,.24,.7),membre(-.42,1.46,haut,.19,.6),membre(.42,1.46,haut,.19,.6)];
 const ombre=new T.Mesh(new T.CircleGeometry(.6,16),new T.MeshBasicMaterial({color:'#5a2412',transparent:true,opacity:.35}));ombre.rotation.x=-Math.PI/2;ombre.position.y=.05;monde.add(ombre);
 monde.add(o);let pas=0;
 return {o,ombre,bras:L[3],frappe:0,anime(v,air,dt){pas+=v*dt*1.75;const a=air?.9:Math.min(1,v/6)*.95,s=Math.sin(pas);L[0].rotation.x=air?-a:s*a;L[1].rotation.x=air?a*.6:-s*a;L[2].rotation.x=air?-2.4:-s*a;L[3].rotation.x=air?-2.4:s*a;c.rotation.x=Math.min(.24,v*.024);c.position.y=air?0:Math.abs(s)*.07}};
}
const moi=bonhomme(M.bleu,M.nuit,M.cuir), eux=[0,1,2,3,4].map(i=>bonhomme(M.rouge,i%2?M.cuir:M.noir,M.noir));
const poudre=[...Array(26)].map(()=>{const m=new T.Mesh(new T.IcosahedronGeometry(.22,0),new T.MeshBasicMaterial({color:'#f4cfa0',transparent:true}));m.userData.t=9;monde.add(m);return m});let pi=0;

// une bête toute simple, faite de boîtes
const bete3d=(()=>{const o=new T.Group(),c=new T.Group(),p=mat('#8a5a34'),q=mat('#5e3a20');o.add(c);c.add(boite(.42,.42,.95,p,0,.62));c.add(boite(.36,.36,.4,p,0,.92,.6));c.add(boite(.2,.16,.24,q,0,.84,.88));c.add(boite(.1,.18,.06,q,-.12,1.16,.55));c.add(boite(.1,.18,.06,q,.12,1.16,.55));c.add(boite(.12,.12,.5,q,0,.78,-.66));
 const L=[[-.14,.34],[.14,.34],[-.14,-.34],[.14,-.34]].map(([x,z])=>{const g=new T.Group();g.position.set(x,.48,z);g.add(boite(.13,.48,.13,q,0,-.24));c.add(g);return g});monde.add(o);let pas=0;
 return{o,anime(v,dt){pas+=v*dt*2.6;const a=Math.min(1,v/5)*.8;L.forEach((l,i)=>l.rotation.x=Math.sin(pas+(i%3?Math.PI:0))*a);c.position.y=Math.abs(Math.sin(pas))*.06}}})();
const rondSol=(coul,r)=>{const m=new T.Mesh(new T.RingGeometry(r-.12,r,28),new T.MeshBasicMaterial({color:coul,transparent:true,opacity:.95}));m.rotation.x=-Math.PI/2;m.position.y=.07;m.visible=false;monde.add(m);return m};
const rCible=rondSol('#ff3b28',.95), rVa=rondSol('#ffd257',.8);

// ---------- les gens ----------
const SG={soigneur:'<circle cx="12" cy="12" r="9.6" fill="#2E9BFF"/><path d="M12 6.6v10.8M6.6 12h10.8" stroke="#fff" stroke-width="4" fill="none"/>',tank:'<path d="M12 2.2 21 5v6.6c0 5-3.8 8.4-9 10.6-5.2-2.2-9-5.6-9-10.6V5z" fill="#C3CCD6"/><path d="M12 5.6v12.6c3.6-1.8 6-4 6-7V7.4z" fill="#8794A3" stroke="none"/>',degats:'<path d="M12 1.6 22.4 12 12 22.4 1.6 12z" fill="#FF8A1F"/><path d="M12 7.6 16.4 12 12 16.4 7.6 12z" fill="#fff" stroke="none"/>',soutien:'<path d="M6.2 1.6v21" stroke-width="6.4" stroke-linecap="round"/><path d="M6.2 2.6H22l-4.6 5.6L22 13.8H6.2z" fill="#A855F7"/><path d="M6.2 1.6v21" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/>'};
const signe=(t,n)=>`<svg width="${n}" height="${n}" viewBox="0 0 24 24" stroke="#1D120A" stroke-width="2" stroke-linejoin="round" paint-order="stroke">${SG[t]}</svg>`;
const EUX=[['Clovis la Poudre','degats'],['Jesse Bas-de-Laine','tank'],['Fanchon Bourse-Plate','soigneur'],['Barnabé la Meule','degats'],['Perle Sans-Sou','soutien']];
const NOUS=[['Toi','soigneur'],['Jules','tank'],['Rosalie','tank'],['Honorine','degats'],['Lucien','degats'],['Gaspard','soutien'],['Noémie','soigneur'],['Bastien','degats']];
const PORTEE=2.8,VUE=30; // portée du coup à l'arme, portée des sorts et du barillet, en mètres

// ---------- état du jeu ----------
let P,ennemis,allies,pet,oeil,temps,debut,fini,etape=0,cible,ami,attaque,coup,vite,sommeilSur,pression,quand;
const recharge={};
function neuf(){
 P={x:0,z:0,y:0,vy:0,cap:0,v:0,sprint:false,auto:false,endu:1,vide:false,vie:1,magie:1};oeil={a:0,h:.36};
 ennemis=EUX.map(([nom,type],i)=>{const [x,z]=[[-4,23],[5,26],[-1,-15],[-6,-18],[5,-17]][i];return{i,nom,type,x,z,y:0,vy:0,v:0,cap:Math.PI,vie:1,att:0,chasse:i<2,dort:i===4?1e9:0,mort:0,lent:0}});
 allies=NOUS.map(([nom,type],i)=>({i,nom,type,vie:1,mort:0,dort:0,poison:0,maladie:0,bulle:0,vu:1,manque:i%3?0:2}));
 pet={x:1.4,z:1.6,cap:0,v:0,vie:1,mort:0,ordre:'suit',humeur:'defensif',cible:null,att:0,va:null,appel:0};
 cible=null;ami=null;attaque=false;coup=0;vite=0;sommeilSur=null;pression=1.5;quand=0;for(const k in recharge)delete recharge[k];
 temps=0;debut=false;fini=false;$('#pris').hidden=true;$('#ordres').hidden=true;dessinerGroupe();
}
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const vivant=e=>e&&!e.mort&&(Number(R.chasse)||!e.chasse);
let motFin=0;function dire(s){$('#mot').textContent=s;$('#mot').classList.add('on');motFin=performance.now()+2200}

// ---------- le joystick ----------
// J.a : angle du pouce. J.b : angle affiché des boutons, qui le suit en douceur.
const J={id:null,dx:0,dy:0,a:-Math.PI/2,b:-Math.PI/2,surV:0,surS:0,centre:0,armeV:true,armeS:true,armeSaut:true,t0:0,bouge:false,dernier:0};
let vue=null; // le pouce droit tourne la caméra
const place=(a,d)=>({x:Math.cos(a)*d,y:Math.sin(a)*d});
const pV=()=>place(J.b,dVerrou()),pS=()=>place(J.b,dSprint()),pJ=()=>place(J.b,dSaut());
const vibre=n=>{try{navigator.vibrate?.(n)}catch{}};
const pres=(p,dx,dy,r)=>Math.hypot(dx-p.x,dy-p.y)<r;
const arreter=()=>{if(P.auto||P.sprint){P.auto=P.sprint=false;vibre(12)}};
const verrouiller=()=>{if(!P.auto){P.auto=true;debut=true;vibre(20)}};
function sprinter(){if(P.sprint){P.sprint=false;vibre(12)}else{P.auto=true;debut=true;P.sprint=!P.vide;vibre(25);if(P.vide)dire('Plus d\'endurance')}}
function sauter(){if(P.y<=0){P.vy=V.saut;P.y=.01;vibre(15);$('#saut').classList.add('on');setTimeout(()=>$('#saut').classList.remove('on'),180)}}
function appui(e){
 if(fini||!$('#panneau').hidden||e.target.closest?.('button,section,#ordres'))return;
 $('#ordres').hidden=true;
 const p=pt(e);if(pet.attendSol){toucherMonde(p);return}if(dansArc(p)){glisserCible(e,p,true);return}
 const dx=p.x-base.x,dy=p.y-base.y;
 if(J.id===null&&(Math.hypot(dx,dy)<G.BORD+30||[pV(),pS(),pJ()].some(q=>pres(q,dx,dy,G.RB+4)))){
  const t=performance.now();Object.assign(J,{id:e.pointerId,dx,dy,t0:t,bouge:false,surV:0,surS:0,centre:0,x0:dx,y0:dy,pose:null,armeV:true,armeS:true,armeSaut:true});
  // un simple appui marche aussi, posé directement sur un bouton
  if(R.verrou==='pousse'&&pres(pV(),dx,dy,G.RV+3))J.pose='verrou';else if(pres(pS(),dx,dy,G.RB+2))J.pose='sprint';else if(pres(pJ(),dx,dy,G.RB+4)){J.pose='saut';sauter()}
  if(J.pose)J.armeV=J.armeS=J.armeSaut=false;
 }else if(!vue)vue={id:e.pointerId,x:p.x,y:p.y,x0:p.x,y0:p.y,t:performance.now()};
}
function glisse(e){
 const p=pt(e);
 if(e.pointerId===J.id){J.dx=p.x-base.x;J.dy=p.y-base.y;if(Math.hypot(J.dx-J.x0,J.dy-J.y0)>10)J.bouge=true}
 else if(barillet&&e.pointerId===barillet.id)glisserCible(e,p);
 else if(vue&&e.pointerId===vue.id){const d=(p.x-vue.x)*.0062;oeil.a-=d;if(P.auto&&J.id===null)P.cap-=d;oeil.h=Math.max(.12,Math.min(.9,oeil.h+(p.y-vue.y)*.004));vue.x=p.x;vue.y=p.y}
}
function leve(e){
 if(e.pointerId===J.id){
  const t=performance.now(),court=t-J.t0<260&&!J.bouge,milieu=Math.hypot(J.dx,J.dy)<G.BORD;
  if(court&&J.pose==='sprint')sprinter();
  else if(court&&J.pose==='verrou')P.auto?arreter():verrouiller();
  else if(court&&!J.pose&&milieu){if(R.verrou==='double'&&!P.auto&&t-J.dernier<340)verrouiller();else arreter();J.dernier=t}
  J.id=null;J.dx=J.dy=0;J.pose=null;if(P.auto)P.recentre=1;
 }else if(barillet&&e.pointerId===barillet.id){barillet=null;$('#crans').classList.remove('tenu')}
 else if(vue&&e.pointerId===vue.id){if(performance.now()-vue.t<220&&Math.hypot(vue.x-vue.x0,vue.y-vue.y0)<9)toucherMonde(vue);vue=null}
}
scene.addEventListener('pointerdown',e=>{e.preventDefault();appui(e)});
addEventListener('pointermove',glisse);addEventListener('pointerup',leve);addEventListener('pointercancel',leve);
for(const n of['touchstart','touchmove','gesturestart'])document.addEventListener(n,e=>{if(!e.target.closest?.('button'))e.preventDefault()},{passive:false});
document.addEventListener('contextmenu',e=>e.preventDefault());

const tour=(a,b)=>Math.atan2(Math.sin(b-a),Math.cos(b-a));
function joystick(dt){
 const d=Math.hypot(J.dx,J.dy),tenu=J.id!==null,actif=tenu&&(!J.pose||J.bouge);
 if(actif&&d>8){
  J.a=Math.atan2(J.dy,J.dx);J.b+=tour(J.b,J.a)*(1-Math.exp(-dt/G.SUIT));
  if(d>14||!P.auto)P.cap=oeil.a+J.a+Math.PI/2; // la direction suit toujours le pouce, même sur les boutons
  if(d>14)debut=true;
 }
 if(!tenu)J.b+=tour(J.b,-Math.PI/2)*(1-Math.exp(-dt/.12)); // pouce levé : les boutons reviennent en haut, loin du groupe
 // Course : passer dessus la verrouille. Elle ne s'éteint jamais en passant : il faut ramener le pouce au centre.
 if(actif&&R.verrou==='pousse'&&J.armeV&&pres(pV(),J.dx,J.dy,G.RV+G.TOUCHE)){J.surV+=dt;if(J.surV>=G.VERROU){verrouiller();J.armeV=false}}else J.surV=0;
 if(d<dVerrou()-G.RV-G.TOUCHE)J.armeV=true;
 // Sprint : passer dessus l'allume, repasser l'éteint. La course reste verrouillée.
 if(actif&&J.armeS&&pres(pS(),J.dx,J.dy,G.RB+G.TOUCHE)){J.surS+=dt;if(J.surS>=(P.sprint?G.ETEINT:G.ALLUME)){sprinter();J.armeS=false;J.surS=0}}else J.surS=0;
 if(d<dSprint()-G.RB-G.TOUCHE-4)J.armeS=true;
 // Saut : un seul par passage
 if(actif&&J.armeSaut&&pres(pJ(),J.dx,J.dy,G.RB+3)){sauter();J.armeSaut=false}else if(!pres(pJ(),J.dx,J.dy,G.RB+8))J.armeSaut=true;
 // Pouce ramené au centre : stop
 if(actif&&P.auto&&d<14&&(J.bouge||performance.now()-J.t0>500)){J.centre+=dt;if(J.centre>G.STOP)arreter()}else J.centre=0;
 return actif?Math.min(1,Math.max(0,(d-8)/(G.PLEIN-8))):0;
}

// ---------- cible et attaque : un seul bouton, l'affiche ----------
const C={x:0,y:0}; // centre du gros bouton
const RA=()=>56*E.k;
let barillet=null;
const angleVers=(e)=>tour(oeil.a,Math.atan2(-(e.x-P.x),-(e.z-P.z))); // 0 devant, + à gauche
function visibles(){return ennemis.filter(e=>vivant(e)&&dist(e,P)<VUE&&(Math.abs(angleVers(e))<.95||e===cible||dist(e,P)<5)).sort((a,b)=>dist(a,P)-dist(b,P)).slice(0,6).map(e=>[e,surX(e)]).sort((a,b)=>a[1]-b[1]).map(x=>x[0])}
// place à l'écran, de gauche à droite ; hors de l'écran : au bout, du côté où il est
function surX(e){const s=ecran(e.x,e.y+1.2,e.z);return s.devant&&s.x>0&&s.x<W?s.x:angleVers(e)>0?-1:W+1}
function rangs(n){const pas=Math.min(114/Math.max(n-1,1),58),d=(172+286-pas*(n-1))/2;return Array.from({length:n},(_,i)=>{const t=(d+i*pas)*Math.PI/180;return{x:C.x+Math.cos(t)*RA(),y:C.y+Math.sin(t)*RA()}})}
function dansArc(p){const r=Math.hypot(p.x-C.x,p.y-C.y)/E.k,a=(Math.atan2(p.y-C.y,p.x-C.x)*180/Math.PI+360)%360;return r>36&&r<76&&a>158&&a<300}
function viser(e){
 if(cible===e)return;cible=e;sommeilSur=null;vibre(10);
 if(attaque&&e.dort>0){attaque=false;dire(`${e.nom.split(' ')[0]} dort : ton attaque s'arrête`)}
}
// La meilleure cible : celui qui te frappe au contact, sinon devant soi et proche. Un ennemi endormi passe en dernier.
function devant(){let m=null,s=1e9;for(const e of ennemis){if(!vivant(e))continue;const d=dist(e,P);if(d>VUE)continue;const colle=d<4&&(e.chasse||e.agresse);const n=(colle?d*.1:d*(1+Math.abs(angleVers(e))*.9))+(e.dort>0?60:0);if(n<s){s=n;m=e}}return m}
function appuiAffiche(){
 if(!vivant(cible)){const e=devant();if(e){viser(e);if(etape===3)etape=4}else dire('Personne à viser ici');return}
 if(attaque){attaque=false;vibre(12);if(etape===5)etape=6;return}
 if(cible.dort>0&&sommeilSur!==cible){sommeilSur=cible;dire('Cet ennemi dort. Touche encore pour le réveiller');setTimeout(()=>sommeilSur=null,2500);return}
 attaque=true;coup=.35;vibre(20);if(dist(cible,P)>PORTEE)dire('Approche : tu frappes dès que tu es à portée');if(etape===4)etape=5;
}
// Le doigt part de l'affiche ou de l'arc et passe d'un signe à l'autre
function glisserCible(e,p,debutArc){
 const L=visibles();if(debutArc){barillet={id:e.pointerId};$('#crans').classList.add('tenu')}if(!L.length)return;
 const Q=rangs(L.length);let k=0,m=1e9;Q.forEach((q,i)=>{const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<m){m=d;k=i}});
 if(L[k]!==cible){viser(L[k]);if(etape===6)etape=7}
}
let affT=null;
$('#affiche').addEventListener('pointerdown',e=>{const p=pt(e);e.preventDefault();
 if(dansArc(p)&&p.x>C.x-66*E.k){glisserCible(e,p,true);return} // le téléphone aimante parfois le doigt vers le bouton d'à côté
 affT={id:e.pointerId,x:p.x,y:p.y,g:false}});
addEventListener('pointermove',e=>{if(!affT||affT.id!==e.pointerId)return;const p=pt(e);if(!affT.g&&Math.hypot(p.x-affT.x,p.y-affT.y)>16){affT.g=true;$('#crans').classList.add('tenu')}if(affT.g)glisserCible(e,p)});
const finAff=e=>{if(!affT||affT.id!==e.pointerId)return;$('#crans').classList.remove('tenu');if(!affT.g&&e.type==='pointerup'&&!fini)appuiAffiche();affT=null};
addEventListener('pointerup',finAff);addEventListener('pointercancel',finAff);
const v3=new T.Vector3();
const ecran=(x,y,z)=>{v3.set(x,y,z).project(cam);return{x:(v3.x+1)/2*W,y:(1-v3.y)/2*H,devant:v3.z<1}};
const lancer=new T.Raycaster();
function toucherMonde(p){
 if(pet.attendSol){pet.attendSol=false;lancer.setFromCamera(new T.Vector2(p.x/W*2-1,1-p.y/H*2),cam);const h=lancer.intersectObject(terrain)[0];if(h&&h.distance<90){pet.va={x:h.point.x,z:h.point.z};pet.ordre='va';pet.cible=null;faitOrdre()}return}
 let m=45,k=null;for(const e of ennemis){if(!vivant(e))continue;const s=ecran(e.x,e.y+1.2,e.z),d=Math.hypot(s.x-p.x,s.y-p.y);if(s.devant&&d<m){m=d;k=e}}
 if(k){if(k===cible)appuiAffiche();else{viser(k);if(etape===3)etape=4}}
}
function blesser(e,n,qui){
 if(!vivant(e))return;if(e.dort>0)e.dort=0;e.vie-=n;e.touche=.18;e.agresse=qui||'moi';
 if(e.vie<=0){e.vie=0;e.mort=5;if(cible===e){cible=null;attaque=false}if(pet.cible===e){pet.cible=null;pet.ordre='suit'}}
}

// ---------- sorts ----------
const SORTS=[
 {f:'frapper',c:'#B40000',r:2.5},{f:'soigner',c:'#0B7212',r:1.4},{f:'proteger',c:'#0A35C2',r:8},{f:'renforcer',c:'#D09A12',r:12},{f:'entraver',c:'#0A9A9C',r:9}];
function lancerSort(s){
 if(fini||recharge[s.f]>0)return;
 const surEnnemi=s.f==='frapper'||s.f==='entraver', surAmi=s.f==='soigner'||s.f==='proteger';
 if(surEnnemi){if(!vivant(cible)){dire('Choisis d\'abord une cible');$('#affiche').classList.remove('appel');void $('#affiche').offsetWidth;$('#affiche').classList.add('appel');return}if(dist(cible,P)>VUE){dire('Trop loin');return}}
 if(surAmi){if(!ami){dire('Touche d\'abord quelqu\'un dans ton groupe. Toi compris.');return}if(ami.mort>0){dire(`${ami.nom} est mort`);return}}
 if(s.f==='frapper')blesser(cible,.16);
 if(s.f==='entraver'){cible.dort=10;if(attaque){attaque=false;dire('Endormi : ton attaque s\'arrête')}}
 if(s.f==='soigner'){soigner(ami,.38);if(etape===7&&ami.i)etape=8}
 if(s.f==='proteger')ami.bulle=8;
 if(s.f==='renforcer'){vite=8;dire('Tu cours plus vite pendant 8 s')}
 if(s.f!=='renforcer')P.magie=Math.max(0,P.magie-.035);
 recharge[s.f]=s.r;vibre(15);
}
function soigner(a,n){if(a.i===0)P.vie=Math.min(1,P.vie+n);else a.vie=Math.min(1,a.vie+n);eclat(a)}
function eclat(a){const l=a.el;l.classList.remove('soin');void l.offsetWidth;l.classList.add('soin')}

// ---------- groupe : la barre de vie est le bouton ----------
function dessinerGroupe(){
 $('#groupe').innerHTML=allies.map((a,i)=>`<button class="al${i?'':' moi'}" data-al="${i}"><i class="v"></i><span class="sg">${signe(a.type,15)}</span><b>${a.nom}</b><span class="et"></span>${i?'':'<i class="m"></i><i class="e"></i>'}</button>`).join('')+'<button id="buffer" aria-label="Buffer le groupe"><img src="buffer.webp" alt=""><b></b></button>';
 allies.forEach((a,i)=>{a.el=$(`[data-al="${i}"]`);a.v=a.el.querySelector('.v');a.et=a.el.querySelector('.et')});
}
$('#groupe').addEventListener('pointerdown',e=>{if(fini)return;if(e.target.closest('#buffer')){buffer();return}const b=e.target.closest('[data-al]');if(!b)return;ami=allies[b.dataset.al];vibre(10)});
// Un appui : chacun reçoit les buffs longs qui lui manquent, toi compris.
function buffer(){
 const L=allies.filter(a=>a.manque&&!a.mort),n=L.reduce((s,a)=>s+a.manque,0);vibre(12);
 if(!n){dire('Tout le monde a déjà ses buffs');return}
 for(const a of L){a.manque=0;eclat(a)}dire(n>1?n+' buffs donnés':'1 buff donné');
}
function groupe(dt){
 // Le combat de tes alliés est simulé : la pression tombe sur l'un, puis sur l'autre.
 pression-=dt;if(pression<=0){pression=2.2+Math.random()*2.6;const L=allies.filter(a=>a.i&&!a.mort);const a=L[Math.random()*L.length|0];
  if(a){a.sous=2.6+Math.random()*2;const x=Math.random();if(x<.13)a.dort=6;else if(x<.27)a.poison=8;else if(x<.36)a.maladie=9}}
 for(const a of allies){for(const k of['dort','poison','maladie','bulle','sous'])if(a[k]>0)a[k]-=dt;
  if(!a.i){a.vie=P.vie;continue}
  if(a.mort>0){a.mort-=dt;if(a.mort<=0){a.mort=0;a.vie=.6}continue}
  let n=.012;if(a.sous>0)n-=etape<7?.08:.15;if(a.poison>0)n-=.05;if(a.bulle>0)n=Math.max(n,.012);a.vie=Math.min(1,a.vie+n*dt);
  if(a.vie<=0){a.vie=0;a.mort=12;a.manque=2;a.dort=a.poison=a.maladie=0}}
}
const ETATS=[['dort','endormir','Dort'],['poison','poison','Poison'],['maladie','maladie','Maladie']];
function voirGroupe(){
 for(const a of allies){a.v.style.transform=`scaleX(${a.vie})`;const c=a.el.classList;c.toggle('sel',a===ami);c.toggle('bas',a.vie<.35&&!a.mort);c.toggle('moyen',a.vie>=.35&&a.vie<.65);c.toggle('mort',a.mort>0);c.toggle('bulle',a.bulle>0);
  const h=a.mort>0?'<em>Mort</em>':ETATS.filter(([k])=>a[k]>0).map(([k,f,t])=>`<img src="${f}.webp" alt="${t}">`).join('');if(a.h!==h)a.et.innerHTML=a.h=h}
 const nb=allies.reduce((s,a)=>s+(a.mort>0?0:a.manque),0),B=$('#buffer');if(B.n!==nb){B.n=nb;B.classList.toggle('manque',nb>0);B.querySelector('b').textContent=nb||''}
 const m=allies[0].el;m.querySelector('.m').style.transform=`scaleX(${P.magie})`;m.querySelector('.e').style.transform=`scaleX(${P.endu})`;
}

// ---------- familier ----------
const ORDRES=[['renvoyer','Renvoyer'],['va','Va là'],['reste','Reste ici'],['suit','Suis-moi']],HUM=[['agressif','Agressif'],['defensif','Défensif'],['passif','Passif']];
const faitOrdre=()=>{vibre(12);if(etape===8)etape=9};
function donner(o){
 if(HUM.some(h=>h[0]===o)){pet.humeur=o;dire({agressif:'Agressif : ta bête attaque tout ce qui approche',defensif:'Défensif : elle te défend si on te frappe',passif:'Passif : elle n\'attaque que sur ton ordre'}[o]);faitOrdre();return}
 if(o==='va'){pet.attendSol=true;dire('Touche le sol, à l\'endroit où tu l\'envoies');return}
 if(o==='renvoyer'){pet.mort=1;pet.vie=0;pet.cible=null;dire('Ta bête est partie. Touche le bouton pour la rappeler');faitOrdre();return}
 pet.ordre=o;pet.cible=null;pet.va=null;faitOrdre();
}
function appuiBete(){
 if(pet.attendSol){pet.attendSol=false;return}
 if(pet.mort){if(!pet.appel){pet.appel=3;dire('Tu appelles ta bête : 3 s')}return}
 if(pet.ordre==='attaque'&&(pet.cible===cible||!vivant(cible))){donner('suit');return}
 if(!vivant(cible)){dire('Choisis d\'abord une cible');return}
 if(cible.dort>0)dire('Attention : cet ennemi dort');
 pet.cible=cible;pet.ordre='attaque';faitOrdre();
}
$('#ordres').innerHTML=`<div class="hum">${HUM.map(([k,t])=>`<button data-o="${k}">${t}</button>`).join('')}</div>`+ORDRES.map(([k,t])=>`<button data-o="${k}">${t}</button>`).join('');
let bt=null;
const ouvrir=()=>{if(pet.mort)return;bt.ouvert=true;$('#ordres').hidden=false;vibre(10)};
const sousDoigt=e=>document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-o]');
const allume=b=>document.querySelectorAll('#ordres button').forEach(x=>x.classList.toggle('vise',x===b));
$('#bete').addEventListener('pointerdown',e=>{const p=pt(e),deja=!$('#ordres').hidden;$('#ordres').hidden=true;bt={id:e.pointerId,x:p.x,y:p.y,deja};bt.t=setTimeout(()=>bt&&!bt.ouvert&&ouvrir(),260);e.preventDefault()});
addEventListener('pointermove',e=>{if(!bt||bt.id!==e.pointerId)return;const p=pt(e);if(!bt.ouvert&&Math.hypot(p.x-bt.x,p.y-bt.y)>14){clearTimeout(bt.t);ouvrir()}if(bt.ouvert)allume(sousDoigt(e))});
const finBete=e=>{if(!bt||bt.id!==e.pointerId)return;clearTimeout(bt.t);const b=bt;bt=null;if(!b.ouvert){if(!b.deja&&e.type==='pointerup'&&!fini)appuiBete();return}const o=sousDoigt(e);allume(null);if(o){$('#ordres').hidden=true;donner(o.dataset.o)}};
addEventListener('pointerup',finBete);addEventListener('pointercancel',finBete);
$('#ordres').addEventListener('click',e=>{const o=e.target.closest('[data-o]');if(o&&!$('#ordres').hidden){$('#ordres').hidden=true;donner(o.dataset.o)}});
function bete(dt){
 if(pet.mort){if(pet.appel>0){pet.appel-=dt;if(pet.appel<=0){Object.assign(pet,{mort:0,appel:0,vie:1,ordre:'suit',cible:null,x:P.x+1.4,z:P.z+1.4})}}return}
 if(pet.humeur==='agressif'&&pet.ordre==='suit'){const e=ennemis.find(e=>vivant(e)&&!(e.dort>0)&&dist(e,pet)<10);if(e){pet.cible=e;pet.ordre='attaque'}}
 let but=null,arret=.4;
 if(pet.ordre==='attaque'){if(!vivant(pet.cible)){pet.ordre='suit';pet.cible=null}else{but=pet.cible;arret=1.3}}
 if(pet.ordre==='suit'){but={x:P.x+Math.cos(P.cap)*1.5+Math.sin(P.cap)*1.1,z:P.z-Math.sin(P.cap)*1.5+Math.cos(P.cap)*1.1}}
 if(pet.ordre==='va'){but=pet.va;if(dist(pet,pet.va)<.6){pet.ordre='reste';pet.va=null;but=null}}
 pet.v=0;if(but){const dx=but.x-pet.x,dz=but.z-pet.z,l=Math.hypot(dx,dz);if(l>arret){const v=Math.min(l*3,pet.ordre==='suit'?9.5:8);pet.v=v;pet.cap=Math.atan2(-dx,-dz);const x0=pet.x,z0=pet.z;avancer(pet,dx/l*v,dz/l*v,dt,0);if(Math.hypot(pet.x-x0,pet.z-z0)<v*dt*.3){pet.x+=dx/l*v*dt;pet.z+=dz/l*v*dt}}
  else if(pet.ordre==='attaque'){pet.att-=dt;if(pet.att<=0){pet.att=1.5;blesser(pet.cible,.07,'bete');if(pet.cible)pet.vie-=.05}}}
 if(pet.ordre!=='attaque')pet.vie=Math.min(1,pet.vie+dt*.03);
 if(dist(pet,P)>40){pet.x=P.x+1.5;pet.z=P.z+1.5}
 if(pet.vie<=0){pet.vie=0;pet.mort=1;pet.cible=null;dire('Ta bête est morte')}
}

// ---------- place des éléments à droite ----------
function placer(){
 const k=E.k,m=E.m===44?30:0;C.x=W-m-50*k;C.y=H-88*k;
 const met=(q,x,y,d)=>{const s=(typeof q==='string'?$(q):q).style;s.left=x+'px';s.top=y+'px';if(d){s.width=s.height=d+'px';s.setProperty('--d',d+'px')}};
 $('#sorts').innerHTML=SORTS.map((s,i)=>`<button class="st" data-s="${i}" style="--c:${s.c}"><i class="av"></i><img src="s-${s.f}.webp" alt=""><img class="bo" src="bord-dore.webp" alt=""><span class="fa"><img src="${s.f}.webp" alt=""></span></button>`).join('');
 document.querySelectorAll('.st').forEach((b,i)=>{SORTS[i].av=b.querySelector('.av');SORTS[i].b=b;const G=SORTS.findIndex(s=>s.f===R.gros),n=i===G?0:i?i:G; // le bouton choisi et le bouton de départ échangent leurs places
  if(!n)met(b,C.x,C.y,67*k);else{const a=[192,222,252,282][n-1]*Math.PI/180;met(b,C.x+Math.cos(a)*99*k,C.y+Math.sin(a)*99*k,45*k)}});
 met('#eclair',W-m-25*k,H-23*k,38*k);
 met('#affiche',C.x-92*k,H-42*k);$('#affiche').style.setProperty('--k',k);
 met('#bete',C.x-162*k,H-46*k,50*k);
 const o=$('#ordres').style;o.right=W-(C.x-162*k+25*k)+'px';o.bottom=78*k+'px';
 const r=RA(),q=a=>{const t=a*Math.PI/180;return`${C.x+Math.cos(t)*r} ${C.y+Math.sin(t)*r}`},d=`M${q(172)}A${r} ${r} 0 0 1 ${q(286)}`;
 $('#arc').setAttribute('viewBox',`0 0 ${W} ${H}`);$('#arc').innerHTML=[['#2A1A10',28],['#D9A03A',25],['#13224A',20]].map(([c,w])=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w*k}" stroke-linecap="round"/>`).join('');
 const haut=52,h=Math.min(Number(R.groupe),(H-haut-10-7*3-8)/8),g=$('#groupe').style;g.left=E.m+'px';g.top=haut+'px';g.setProperty('--h',h+'px');
 scene.style.setProperty('--hc',H<350?'31px':H<400?'36px':'40px');$('#haut').style.left=E.m+'px';$('#aide').style.left=(base.x+G.RB+16+W-E.m)/2+'px';$('#barres').hidden=!Number(R.barres);
 const g1=base.x+G.BORD+8,d1=C.x-190*k;$('#barres').style.left=(g1+d1)/2-Math.min(170,d1-g1)/2+'px';$('#barres').style.width=Math.min(170,d1-g1)+'px';
}
$('#sorts').addEventListener('pointerdown',e=>{const b=e.target.closest('[data-s]');if(b){lancerSort(SORTS[b.dataset.s])}});
$('#eclair').addEventListener('pointerdown',()=>{if(fini||recharge.eclair>0)return;recharge.eclair=20;for(const s of SORTS)recharge[s.f]=0;dire('Geste éclair : tous tes sorts sont prêts');vibre(20)});

const mod=(a,m)=>((a%m)+m)%m, autour=(v,c)=>c+mod(v-c+COTE/2,COTE)-COTE/2;
function bloque(x,z,y,qui){ // une barrière arrête, sauf si on est en l'air
 for(const b of barrieres){const u=b.o.userData,bx=autour(u.x,x),bz=autour(u.z,z),dx=x-bx,dz=z-bz,[l,e]=b.tourne?[dz,dx]:[dx,dz];if(Math.abs(l)<b.l/2+.3&&Math.abs(e)<.42&&y<.62)return true}
 for(const o of objets)if(o.userData.gros){const u=o.userData,g=o.geometry.parameters;if(Math.abs(x-autour(u.x,x))<g.width/2+.5&&Math.abs(z-autour(u.z,z))<g.depth/2+.5)return true}
 return false;
}
function avancer(q,vx,vz,dt,y){const x=q.x+vx*dt,z=q.z+vz*dt,dedans=bloque(q.x,q.z,y);if(dedans||!bloque(x,z,y)){q.x=x;q.z=z;return}if(!bloque(x,q.z,y))q.x=x;else if(!bloque(q.x,z,y))q.z=z}
let avant=performance.now();
function image(t){
 requestAnimationFrame(image);const dt=Math.min(.05,(t-avant)/1000);avant=t;
 const pause=fini||!$('#panneau').hidden, pousse=pause?0:joystick(dt);
 if(!pause){
  if(P.sprint){P.endu-=dt/V.endu;if(P.endu<=0){P.endu=0;P.sprint=false;P.vide=true;dire('Plus d\'endurance : tu cours sans sprint')}}   // vide : la course continue, sans sprint
  else P.endu=Math.min(1,P.endu+dt/V.repos);
  if(P.vide&&P.endu>.25)P.vide=false;if(vite>0)vite-=dt;
  P.magie=Math.min(1,P.magie+dt*.012);P.vie=Math.min(1,P.vie+dt*.008);for(const k in recharge)if(recharge[k]>0)recharge[k]-=dt;
  const but=(P.auto?(P.sprint?V.sprint:V.marche):pousse*V.marche)*(vite>0?1.3:1);
  P.v+=(but-P.v)*(1-Math.exp(-dt*9));
  avancer(P,-Math.sin(P.cap)*P.v,-Math.cos(P.cap)*P.v,dt,P.y);
  if(P.y>0||P.vy>0){P.vy-=V.poids*dt;P.y+=P.vy*dt;if(P.y<=0){P.y=0;P.vy=0}}
  // pouce levé en course verrouillée : la caméra revient doucement derrière lui
  if(P.recentre){if(J.id!==null||vue||!P.auto)P.recentre=0;else{const e=tour(oeil.a,P.cap);oeil.a+=e*(1-Math.exp(-dt*2.6));if(Math.abs(e)<.01)P.recentre=0}}
  if(debut)temps+=dt;
  for(const e of ennemis){
   if(e.touche>0)e.touche-=dt;if(e.mord>0)e.mord-=dt;
   if(e.mort>0){e.mort-=dt;if(e.mort<=0){const a=oeil.a+(Math.random()-.5)*2+(e.chasse?Math.PI:0);Object.assign(e,{mort:0,vie:1,dort:e.i===4?1e9:0,agresse:null,x:P.x-Math.sin(a)*24,z:P.z-Math.cos(a)*24})}continue}
   const d=dist(e,P);if(d>46){const a=e.chasse?P.cap+Math.PI:P.cap+(Math.random()-.5)*1.4;e.x=P.x-Math.sin(a)*(e.chasse?36:26);e.z=P.z-Math.cos(a)*(e.chasse?36:26);if(!e.chasse){e.agresse=null;e.vie=1}}
   e.v=0;if(e.dort>0){e.dort-=dt;continue}if(!vivant(e)||(!e.chasse&&!e.agresse)||(e.chasse&&!debut))continue;
   const q=e.agresse==='bete'&&!pet.mort?pet:P,dx=q.x-e.x,dz=q.z-e.z,l=Math.hypot(dx,dz)||1;e.cap=Math.atan2(-dx,-dz);
   if(l>1.4){const v=Math.min(V.eux,1.5+temps);e.v=v;const x0=e.x,z0=e.z;avancer(e,dx/l*v,dz/l*v,dt,e.y);if(Math.hypot(e.x-x0,e.z-z0)<v*dt*.4&&!(e.y>0))e.vy=5.6}
   else{e.att-=dt;if(e.att<=0){e.att=2;if(q===P){e.mord=2.2;if(!(allies[0].bulle>0)){P.vie-=.05;$('#scene').classList.remove('coup');void $('#scene').offsetWidth;$('#scene').classList.add('coup')}if(pet.humeur==='defensif'&&pet.ordre==='suit'&&!pet.mort){pet.cible=e;pet.ordre='attaque'}}}}
   if(e.vy||e.y>0){e.vy-=V.poids*dt;e.y=Math.max(0,e.y+e.vy*dt);if(e.y<=0)e.vy=0}
   for(const f of ennemis)if(f!==e&&!f.mort){const x=e.x-f.x,z=e.z-f.z,l=Math.hypot(x,z);if(l<1.5&&l>0){e.x+=x/l*dt*2;e.z+=z/l*dt*2}}
  }
  // attaque à l'arme : elle part seule, au rythme de l'arme, tant que la cible est à portée
  if(attaque&&vivant(cible)){coup-=dt;if(coup<=0){if(dist(cible,P)<PORTEE){coup=1.8;moi.frappe=.3;blesser(cible,.1);if(P.v<.5&&cible)P.cap=Math.atan2(-(cible.x-P.x),-(cible.z-P.z))}else coup=0}}
  if(cible&&(!vivant(cible)||dist(cible,P)>45)){cible=null;attaque=false}
  groupe(dt);bete(dt);
  if(P.vie<=0){P.vie=0;fini=true;arreter();vibre(60);$('#pris p').textContent='Pour te soigner : touche ta ligne, en haut du groupe, puis le rond vert.';$('#pris').hidden=false}
  if(P.sprint&&P.y===0&&Math.random()<dt*22){const m=poudre[pi=(pi+1)%poudre.length];m.position.set(P.x+Math.sin(P.cap)*.5+(Math.random()-.5)*.5,.15,P.z+Math.cos(P.cap)*.5+(Math.random()-.5)*.5);m.userData.t=0}
  if(etape===0&&P.auto)etape=1;if(etape===1&&P.sprint)etape=2;if(etape===2&&!P.auto)etape=3;
 }
 for(const m of poudre){const k=(m.userData.t+=dt*1.8);m.visible=k<1;m.scale.setScalar(1+k*2.4);m.position.y+=dt*.6;m.material.opacity=.7*(1-k)}
 // dessin du monde
 terrain.position.set(P.x,0,P.z);terrain.updateMatrixWorld();
 for(const o of objets){o.position.x=autour(o.userData.x,P.x);o.position.z=autour(o.userData.z,P.z);if(!o.userData.sol)o.visible=Math.hypot(o.position.x-cam.position.x,o.position.z-cam.position.z)>(o.userData.gros?0:5)}
 const met=(b,q,v)=>{b.o.position.set(q.x,q.y||0,q.z);b.o.rotation.y+=tour(b.o.rotation.y,(q.cap||0)+Math.PI)*(1-Math.exp(-dt*14));b.ombre.position.set(q.x,.05,q.z);b.ombre.scale.setScalar(1-Math.min(.5,(q.y||0)*.3));b.anime(v,(q.y||0)>.05,pause?0:dt)};
 met(moi,P,P.v);if(moi.frappe>0){moi.frappe-=dt;moi.bras.rotation.x=-2.2*Math.sin(Math.max(0,moi.frappe)/.3*Math.PI)}
 eux.forEach((b,i)=>{const e=ennemis[i],on=Number(R.chasse)||!e.chasse;b.o.visible=b.ombre.visible=!!on;met(b,e,e.v);b.o.rotation.x=e.mort>0?-Math.PI/2:0;b.o.position.y+=e.mort>0?.3:0;b.o.scale.setScalar(e.touche>0?1.08:1)});
 bete3d.o.visible=!pet.mort;bete3d.o.position.set(pet.x,0,pet.z);bete3d.o.rotation.y+=tour(bete3d.o.rotation.y,pet.cap+Math.PI)*(1-Math.exp(-dt*12));bete3d.anime(pet.v,pause?0:dt);
 rCible.visible=!!vivant(cible);if(cible)rCible.position.set(cible.x,.07,cible.z);rVa.visible=pet.ordre==='va'&&!!pet.va;if(pet.va)rVa.position.set(pet.va.x,.07,pet.va.z);
 const dc=6.6;cam.fov+=((P.sprint?66:58)-cam.fov)*(1-Math.exp(-dt*5));cam.updateProjectionMatrix();
 cam.position.set(P.x+Math.sin(oeil.a)*dc*Math.cos(oeil.h),1.3+dc*Math.sin(oeil.h),P.z+Math.cos(oeil.a)*dc*Math.cos(oeil.h));cam.lookAt(P.x,1.7,P.z);cam.updateMatrixWorld();
 rendu.render(monde,cam);interface_();
}
const TXT=['Pousse le joystick jusqu\'à « Course » : ta course se verrouille, lève le pouce.','Pousse encore un peu plus loin : tu sprintes. Encore plus loin : tu sautes.','Pour t\'arrêter, ramène le pouce au centre du joystick.','Touche l\'affiche : tu vises l\'ennemi devant toi.','Touche encore l\'affiche : tu attaques. Approche-toi, les coups partent seuls.','Touche encore : tu arrêtes d\'attaquer.','Pose le doigt sur l\'affiche et glisse vers l\'arc : tu changes de cible.','Un allié va mal ? Touche sa ligne, puis le rond vert.','Touche la patte : ta bête attaque ta cible. Reste appuyé : ses autres ordres.',''];
const TXT2=['Touche deux fois le joystick : ta course se verrouille, lève le pouce.','Pousse plus loin que le cercle : tu sprintes. Encore plus loin : tu sautes.'];
const noms=[];EUX.forEach(([n,t],i)=>{const d=document.createElement('div');d.className='nom';d.innerHTML=`<i class="fl"></i>${signe(t,16)}<b>${n}</b><span class="bar"><i></i></span><img class="z" src="endormir.webp" alt="Dort">`;$('#noms').append(d);noms.push(d)});
const mettre=(e,s)=>{if(e.textContent!==s)e.textContent=s};
let nCrans='',nImg='';
function interface_(){
 const d=Math.hypot(J.dx,J.dy),k=d>G.BORD?G.BORD/d:1,tenu=J.id!==null&&(!J.pose||J.bouge),poseA=(id,p,z)=>$(id).style.transform=`translate(${base.x+p.x}px,${base.y+p.y}px) scale(${z})`;
 $('#joy').style.transform=`translate(${base.x}px,${base.y}px)`;$('#pouce').style.transform=tenu?`translate(${J.dx*k}px,${J.dy*k}px)`:'';$('#pied').classList.toggle('on',P.auto);
 $('#verrou').hidden=R.verrou!=='pousse';poseA('#verrou',pV(),J.surV?1.12:1);$('#verrou').classList.toggle('on',P.auto);
 poseA('#sprint',pS(),J.surS?1.12:1);const el=$('#sprint');el.style.setProperty('--p',J.surS/(P.sprint?G.ETEINT:G.ALLUME));el.classList.toggle('on',P.sprint);el.classList.toggle('vide',P.vide);
 poseA('#saut',pJ(),1);
 for(const [q,v] of[['.v',P.vie],['.m',P.magie],['.e',P.endu]])$('#barres '+q).style.transform=`scaleX(${v})`;
 voirGroupe();
 // noms au-dessus des ennemis
 ennemis.forEach((e,i)=>{const n=noms[i],s=ecran(e.x,e.y+2.55,e.z),v=vivant(e)&&s.devant&&dist(e,P)<VUE+6;n.hidden=!v;if(!v)return;n.style.transform=`translate(${s.x}px,${s.y}px)`;n.classList.toggle('cib',e===cible);n.classList.toggle('dort',e.dort>0);n.querySelector('.bar i').style.transform=`scaleX(${e.vie})`});
 // cadre du haut
 const c=vivant(cible)?cible:null;$('#cadre').hidden=!c;if(c){mettre($('#cadre b'),c.nom);mettre($('#cadre em'),Math.round(dist(c,P))+' m');$('#cadre .bar i').style.transform=`scaleX(${c.vie})`}
 // barillet
 const L=visibles(),Q=rangs(L.length),cle=L.map(e=>e.i+(e===c?'x':'')+(e.dort>0?'z':'')+(e.mord>0?'m':'')).join();
 if(cle!==nCrans){nCrans=cle;$('#crans').innerHTML=L.map(e=>`<span class="${e===c?'c':''}${e.dort>0?' z':''}${e.mord>0?' mord':''}">${signe(e.type,e===c?20:18)}</span>`).join('')}
 [...$('#crans').children].forEach((s,i)=>s.style.transform=`translate(${Q[i].x}px,${Q[i].y}px)`);
 // l'affiche
 const A=$('#affiche'),autourDeMoi=ennemis.some(e=>vivant(e)&&dist(e,P)<VUE),dort=c&&c.dort>0,loin=c&&dist(c,P)>PORTEE;
 const etat=!c?(autourDeMoi?'libre':'vide'):attaque?'feu':dort?'dort':'vise';if(A.dataset.e!==etat)A.dataset.e=etat;
 mettre(A.querySelector('.mot'),!c?'Cibler':attaque?(loin?'Approche':'Arrêter'):dort?'Il dort':'Attaquer');
 const im=c?c.type:'';if(im!==nImg||!A.querySelector('.img').innerHTML){nImg=im;A.querySelector('.img').innerHTML=c?signe(c.type,34*E.k):'<svg viewBox="0 0 40 40" fill="none" stroke="#8a2f14" stroke-width="4"><circle cx="20" cy="20" r="11"/><path d="M20 2v11M20 27v11M2 20h11M27 20h11"/></svg>'}
 A.querySelector('.pv i').style.transform=`scaleX(${c?c.vie:0})`;A.querySelector('.rythme i').style.transform=`scaleX(${attaque&&!loin?1-Math.max(0,coup)/1.8:0})`;
 // sorts
 for(const s of SORTS){const r=Math.max(0,(recharge[s.f]||0)/s.r);s.av.style.setProperty('--r',r);s.b.classList.toggle('pret',!r)}$('#eclair').classList.toggle('attend',recharge.eclair>0);
 // familier
 const b=$('#bete');b.style.setProperty('--v',pet.vie);b.classList.toggle('mort',!!pet.mort);b.classList.toggle('feu',pet.ordre==='attaque'&&!pet.mort);mettre(b.querySelector('b'),pet.mort?(pet.appel>0?Math.ceil(pet.appel)+' s':'Appeler'):pet.attendSol?'Où ?':{suit:'Te suit',attaque:'Attaque',reste:'Reste là',va:'Y va'}[pet.ordre]);
 document.querySelectorAll('#ordres [data-o]').forEach(x=>x.classList.toggle('on',x.dataset.o===pet.humeur||x.dataset.o===pet.ordre));
 if(motFin&&performance.now()>motFin){motFin=0;$('#mot').classList.remove('on')}
 mettre($('#aide'),R.verrou==='double'&&TXT2[etape]||TXT[etape]);
}

// ---------- boutons ----------
function choix(){document.querySelectorAll('.choix').forEach(c=>c.querySelectorAll('button').forEach(b=>b.classList.toggle('on',String(R[c.dataset.r])===b.dataset.v)))}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;const c=b.closest('.choix');
 if(c){R[c.dataset.r]=isNaN(b.dataset.v)?b.dataset.v:Number(b.dataset.v);try{localStorage.setItem('tld-essai-combat-2',JSON.stringify(R))}catch{}choix();taille()}
 else if(b.id==='regler')$('#panneau').hidden=false;else if(b.id==='fermer')$('#panneau').hidden=true;else if(b.id==='refaire'||b.id==='encore'){neuf();if(b.id==='refaire'){etape=0;$('#panneau').hidden=true}}
});
addEventListener('resize',taille);addEventListener('blur',()=>{J.id=null;J.dx=J.dy=0;vue=null;barillet=null;affT=null});
neuf();choix();taille();requestAnimationFrame(image);
self.essai={get P(){return P},get S(){return{cible:cible?.nom||null,attaque,ami:ami?.nom||null,etape,pet,ennemis,allies,fini,recharge}},J,base,R,G,C,E,W:()=>[W,H],visibles,rangs,d:{dVerrou,dSprint,dSaut}};
