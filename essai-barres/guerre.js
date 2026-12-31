// La bataille : qui est là, qui vise qui, qui lance quoi. Rien d'affiché ici.
import {MAISONS,RAYON,tir,onde,COUL} from './monde.js';
export const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export const vivant=u=>!!u&&!(u.mort>0)&&!u.absent;
const alea=(a,b)=>a+Math.random()*(b-a),pris=L=>L[Math.random()*L.length|0];
// chiffres de l'essai (hypothèses, sauf les sorts du Conteur qui viennent du jeu)
export const REGLE={vie:{tank:1100,degats:820,soigneur:760,soutien:860},immunite:60,retour:15,somme:26,reveilAmi:12};
const EQUIPE=[['tank','tank'],['tank','tank'],['degats','lame'],['degats','mage'],['degats','mage'],['degats','tireur'],['soigneur','soigneur'],['soutien','soutien']];
const NOUS=[['Toi','soutien','joueur','cerf'],['Jules','tank','tank','tortue'],['Rosalie','degats','lame','cerf'],['Honorine','soigneur','soigneur','chouette'],['Lucien','degats','mage','chouette'],['Gaspard','degats','mage','humain'],['Noémie','soigneur','soigneur','humain'],['Bastien','degats','tireur','cerf']];
const NOMS=[['Colin','Suzon','Ambroise','Lison','Mathurin','Perrine','Augustin','Blanche','Félix','Toinette','Léandre','Marthe','Sylvain','Jeanne','Rémi','Odette','Théodore','Lucette','Anatole','Violette','Siméon','Agathe','Barnabé','Flore'],
 ['Hector','Berthe','Rosa','Aristide','Firmin','Gaston','Anselme','Clémence','Edgar','Louise','Octave','Irène','Prosper','Adèle','Gustave','Hortense','Achille','Mathilde','Armand','Céleste','Ernest','Pauline','Victor','Émilie','Oscar','Juliette','Basile','Estelle'],
 ['Clovis','Fanchon','Jesse','Perle','Ravier','Zélie','Corbin','Nanette','Silas','Ivette','Dragan','Colette','Morgan','Babette','Elias','Ninon','Tancrède','Rachel','Boris','Suzette','Caïn','Lola','Ruben','Margot','Igor','Paulette','Wyatt','Greta']];
const RACES=[['cerf','tortue','chouette','humain'],['humain','lynx','humain','lynx'],['loup','crocodile','humain','loup']];
export let gens=[],groupes=[],moi=null;
export const evenements=[]; // [quoi, qui, à qui, détail]
const dit=(...a)=>evenements.push(a);
export const nomGr=g=>MAISONS[g.m].n;
export function lever(taille){ // nombre de groupes par maison
 gens=[];groupes=[];let id=0;const prises=[0,0,0];
 taille.forEach((n,m)=>{for(let k=0;k<n;k++){const g={i:groupes.length,m,L:[],cible:null,t:0,cap:0};groupes.push(g);
  const a=MAISONS[m].a+(k-(n-1)/2)*.36,ox=Math.cos(a)*(m?31:15),oz=Math.sin(a)*(m?31:15);
  (m===0&&k===0?NOUS:EQUIPE.map(([t,r])=>[NOMS[m][prises[m]++%NOMS[m].length],t,r,pris(RACES[m])])).forEach(([nom,type,role,race],j)=>{
   const pv=REGLE.vie[type]*(m===0&&k===0?1.25:1),M=MAISONS[m]; // ton groupe est un peu plus solide : tu as le temps d'aider
   const u={id:id++,m,g,j,nom,type,role,race,x:ox+alea(-4,4),z:oz+alea(-4,4),cap:Math.atan2(ox,oz),v:0,y:0,pv,pvm:pv,dort:0,etourdi:0,immun:0,poison:0,maladie:0,mort:0,inc:null,rech:alea(0,2),grand:alea(4,22),pense:Math.random(),cible:null,but:null,arret:2,mord:0,
    taille:race==='lynx'?1.2:race==='tortue'||race==='crocodile'?1.1:1.05,obj:role==='joueur'?'violon':role==='soigneur'||role==='mage'||role==='soutien'?'baton':role==='tireur'?'fusil':role,robe:type!=='tank',sol:m===0&&k===0?'#b8ff3c':null,
    c1:type==='tank'?['#2aa348','#2f6fe8','#e0352a'][m]:pris([['#23a040','#3aae4e','#1c8c3a'],['#2664e0','#3b7bf0','#1f57c8'],['#dc2a1e','#ec4234','#c4241a']][m]),c2:['#9a6a3c','#f2bb2c','#5c4a4a'][m],c3:['#8f6234','#ffc52e','#8e1a14'][m]};
   gens.push(u);g.L.push(u);if(role==='joueur')moi=u})}});
 moi.x=MAISONS[0].x*.36;moi.z=MAISONS[0].z*.36+3;moi.cap=0;
 return moi;
}
export const ennemis=(a,b)=>a.m!==b.m;
export function reveiller(u,par,comment){if(!(u.dort>0))return false;u.dort=0;u.immun=REGLE.immunite;dit('reveil',par,u,comment);return true}
export function endormir(par,u,d,surcible){if(!vivant(u))return false;if(u.immun>0){dit('immun',par,u);return false}couper(u,par,true);u.dort=d;u.dortMax=d;u.depuis=0;u.immun=0;u.v=0;dit('dort',par,u);return true}
// une incantation ne se coupe que dans sa première moitié
export function couper(u,par,force){const i=u.inc;if(!i)return false;if(!force&&i.t>i.d/2)return false;u.inc=null;u.rech=Math.max(u.rech,1.2);dit('coupe',par,u,i);return true}
export function blesser(par,u,n,genre){
 if(!vivant(u))return;if(u===moi&&genre==='corps'&&moi.arme&&dist(par,moi)<4&&Math.random()<.38){dit('pare',par,moi);return}
 if(u.dort>0)reveiller(u,par,'coup');n=Math.round(n*alea(.9,1.1));u.pv-=n;u.touche=.16;u.frappePar=par;if(genre==='corps'||genre==='tir')couper(u,par);else if(Math.random()<.5)couper(u,par);
 if(u===moi||par===moi)dit('degats',par,u,n);if(u===moi)par.mord=2.2;
 if(u.pv<=0){u.pv=0;u.mort=REGLE.retour;u.inc=null;u.v=0;u.dort=u.etourdi=u.poison=u.maladie=0;dit('mort',par,u)}
}
export function soigner(par,u,n){if(!vivant(u))return 0;if(u.maladie>0)n*=.5;const r=Math.round(Math.min(n,u.pvm-u.pv));u.pv+=r;u.soin=.4;return r}
const proches=(u,r,f)=>gens.filter(v=>vivant(v)&&f(v)&&dist(u,v)<r);
export const zone=(c,r,m)=>gens.filter(v=>vivant(v)&&v.m!==m&&dist(c,v)<r);
const T={soin:[2.6,'Baume'],reveil:[2.4,'Coup de clairon'],mezz:[3,'Sommeil de zone'],mezz1:[2.5,'Sommeil'],degats:[2.8,'Feu de forge'],tir:[2.2,'Tir visé']};
function incanter(u,s,c){u.inc={s,c:COUL[s],cible:c,t:0,d:T[s][0],nom:T[s][1]};u.v=0;u.cap=Math.atan2(-(c.x-u.x),-(c.z-u.z));dit('incante',u,c,u.inc)}
function finir(u){
 const i=u.inc,c=i.cible;u.inc=null;u.rech=alea(.7,1.8);if(!vivant(c)||dist(u,c)>30)return;
 if(i.s==='soin'){tir(u,c,i.c);const n=soigner(u,c,210);if(c===moi)dit('soigne',u,c,n)}
 else if(i.s==='reveil'){tir(u,c,i.c);reveiller(c,u,'sort')}
 else if(i.s==='mezz'){onde(c.x,c.z,7,i.c);for(const v of zone(c,6.5,u.m).slice(0,4))endormir(u,v,REGLE.somme)}
 else if(i.s==='mezz1'){tir(u,c,i.c);endormir(u,c,REGLE.somme)}
 else{tir(u,c,i.c);blesser(u,c,i.s==='tir'?105:150,i.s);if(vivant(c)&&c.g.i===0&&Math.random()<.07)c[Math.random()<.5?'poison':'maladie']=25}
}
function penser(u){
 const g=u.g,nous=g.i===0;
 // la cible du groupe, choisie par le premier tank vivant
 if(!(g.t>0)||!vivant(g.cible)||g.cible.dort>0){g.t=alea(5,8);const chef=g.L.find(a=>vivant(a)&&a.role==='tank')||g.L.find(vivant);
  if(chef){const pres=nous?moi:chef;let L=proches(chef,34,v=>v.m!==u.m&&!(v.dort>0));g.cible=L.sort((a,b)=>dist(a,pres)+dist(a,chef)*.5-(a.type==='tank'?0:5)-dist(b,pres)-dist(b,chef)*.5+(b.type==='tank'?0:5))[0]||null}}
 if(!vivant(u.cible)||u.cible.dort>0||Math.random()<.12){
  const L=proches(u,32,v=>v.m!==u.m);let m=null,s=1e9;for(const v of L){const n=dist(u,v)+(v.dort>0?(Math.random()<.02?0:60):0)+(v===g.cible?-13:0)+(u.role==='tank'&&v.role==='tank'?-2:0)+(v===moi?2:0);if(n<s){s=n;m=v}}
  u.cible=m&&!(m.dort>0&&s>40)?m:null}
 const c=u.cible,arme=u.role==='tank'||u.role==='lame';
 // place où aller
 if(arme){u.but=c;u.arret=1.7}else if(c){u.but=c;u.arret=u.role==='soigneur'?14:10}else u.but=null;
 if(u.role==='soigneur'){const a=g.L.find(a=>vivant(a)&&a.role==='tank')||g.L.find(a=>vivant(a)&&a!==u);if(a&&dist(a,u)>12){u.but=a;u.arret=9}}
 if(nous&&dist(u,moi)>15){u.but=moi;u.arret=8;if(dist(u,moi)>24)u.cible=null}
 if(!u.but){const w=g.i*2.1+performance.now()/21000,p={x:moi.x*.8+Math.sin(w)*7,z:moi.z*.8+Math.cos(w)*7}; // la mêlée suit le joueur : c'est lui qu'on teste
  u.but=nous?moi:p;u.arret=nous?6:5}
 if(u.rech>0||arme||u.v>0&&dist(u,u.but)>u.arret+3)return;
 // les sorts
 if(u.role==='soigneur'||u.role==='soutien'){
  const attend=a=>a===moi?1.6:nous?REGLE.reveilAmi:6,d=g.L.find(a=>a!==u&&vivant(a)&&a.dort>0&&a.depuis>attend(a)&&dist(a,u)<28&&!g.L.some(b=>b.inc?.s==='reveil'&&b.inc.cible===a));
  if(d){incanter(u,'reveil',d);return}
 }
 if(u.role==='soigneur'){const b=g.L.filter(a=>vivant(a)&&a.pv<a.pvm*.72&&dist(a,u)<28).sort((a,b)=>a.pv/a.pvm-b.pv/b.pvm)[0];if(b){incanter(u,'soin',b);return}return}
 if(!c||dist(u,c)>24)return;
 if(u.role==='soutien'){
  if(!(u.grand>0)){const L=proches(u,24,v=>v.m!==u.m&&!(v.dort>0)&&!(v.immun>0));let m=null,n=0;for(const v of L){const k=L.filter(w=>dist(v,w)<6.5).length;if(k>n){n=k;m=v}}if(m){u.grand=alea(24,38);incanter(u,n>1?'mezz':'mezz1',m);return}u.grand=5}
  incanter(u,'degats',c);return}
 if(u.role==='mage')incanter(u,'degats',c);else if(u.role==='tireur')incanter(u,'tir',c);
}
export const limites=u=>{const r=Math.hypot(u.x,u.z);if(r>RAYON){u.x*=RAYON/r;u.z*=RAYON/r}};
export function avancerGuerre(dt){
 for(const g of groupes)g.t-=dt;
 for(const u of gens){
  if(u.absent)continue;
  if(u.mort>0){u.mort-=dt;if(u.mort<=0){u.mort=0;u.pv=u.pvm;u.immun=0;const M=MAISONS[u.m],p=u.g.i===0?{x:moi.x+(M.x-moi.x)*.55,z:moi.z+(M.z-moi.z)*.55}:M;u.x=p.x+alea(-4,4);u.z=p.z+alea(-4,4);u.cible=null;dit('retour',u,u)}continue}
  for(const k of['etourdi','immun','poison','maladie','mord','rech','grand','soin'])if(u[k]>0)u[k]-=dt;
  if(u.poison>0){u.pv=Math.max(1,u.pv-9*dt)}
  if(u.dort>0){u.dort-=dt;u.depuis+=dt;u.v=0;if(u.dort<=0){u.dort=0;u.immun=REGLE.immunite;dit('fin',u,u)}continue}
  if(u===moi)continue;
  if(u.etourdi>0){u.v=0;continue}
  if(u.inc){const i=u.inc;i.t+=dt;if(!vivant(i.cible))u.inc=null;else{u.cap=Math.atan2(-(i.cible.x-u.x),-(i.cible.z-u.z));if(i.t>=i.d)finir(u)}continue}
  u.pense-=dt;if(u.pense<=0){u.pense=alea(.3,.6);penser(u);if(u.inc)continue}
  let but=u.but,vx=0,vz=0;u.vise=0;
  if(but){const dx=but.x-u.x,dz=but.z-u.z,l=Math.hypot(dx,dz)||1;if(l>u.arret){u.vise=Math.min(l>18?7:5.6,(l-u.arret)*4+1);vx=dx/l;vz=dz/l;u.cap=Math.atan2(-dx,-dz)}}
  u.v+=(u.vise-u.v)*Math.min(1,dt*8);u.x+=vx*u.v*dt;u.z+=vz*u.v*dt;limites(u);
  const c=u.cible;if((u.role==='tank'||u.role==='lame')&&vivant(c)&&dist(u,c)<2.6){u.cap=Math.atan2(-(c.x-u.x),-(c.z-u.z));if(!(u.rech>0)){u.rech=u.role==='tank'?2.4:1.9;u.frappe=.32;if(u.role==='tank'&&!(u.grand>0)&&!(c.etourdi>0)){u.grand=alea(22,34);couper(c,u,true);c.etourdi=4;dit('etourdit',u,c)}blesser(u,c,u.role==='tank'?52:88,'corps')}}
 }
 // on ne se marche pas dessus
 for(let i=0;i<gens.length;i++){const a=gens[i];if(!vivant(a))continue;for(let j=i+1;j<gens.length;j++){const b=gens[j];if(!vivant(b))continue;const x=a.x-b.x,z=a.z-b.z,l2=x*x+z*z;if(l2<1.44&&l2>1e-4){const l=Math.sqrt(l2),k=(1.2-l)*Math.min(.5,dt*7)/l;if(a!==moi){a.x+=x*k;a.z+=z*k}if(b!==moi){b.x-=x*k;b.z-=z*k}}}}
}
