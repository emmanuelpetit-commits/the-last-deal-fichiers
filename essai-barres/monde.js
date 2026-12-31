// Le décor et la foule : tout est dessiné en blocs, un seul appel de dessin par sorte de pièce.
import * as T from './three.module.js';
export {T};
export const RAYON=54;
export const monde=new T.Scene(),cam=new T.PerspectiveCamera(58,2,.1,260);
monde.fog=new T.Fog('#dfe6e6',50,170);
monde.add(new T.HemisphereLight('#ffffff','#c8bf8e',2.3));const sol=new T.DirectionalLight('#fff2d6',2);sol.position.set(-7,12,5);monde.add(sol);
let g=11;export const hasard=()=>(g=(g*16807)%2147483647)/2147483647;
const C=new T.Color();
// ciel
{const s=new T.SphereGeometry(230,24,14),p=s.attributes.position,c=[];for(let i=0;i<p.count;i++){const h=Math.max(0,p.getY(i)/230);C.set('#e6ecec').lerp(new T.Color('#9dbbe0'),Math.min(1,h*2.4));c.push(C.r,C.g,C.b)}s.setAttribute('color',new T.Float32BufferAttribute(c,3));monde.add(new T.Mesh(s,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false})))}
// blocs : [largeur bas, profondeur bas, largeur haut, profondeur haut, hauteur, x, y du bas, z, couleur, inclinaison x, inclinaison z]
export function blocs(L){
 const pos=[],col=[];
 for(const [w,d,w2,d2,h,x,y,z,c,rx=0,rz=0] of L){
  C.set(c);const a=[[-w,0,-d],[w,0,-d],[w,0,d],[-w,0,d],[-w2,2*h,-d2],[w2,2*h,-d2],[w2,2*h,d2],[-w2,2*h,d2]].map(q=>{let X=q[0]/2,Y=q[1]/2,Z=q[2]/2;const cz=Math.cos(rz),sz=Math.sin(rz);[X,Y]=[X*cz-Y*sz,X*sz+Y*cz];const cx=Math.cos(rx),sx=Math.sin(rx);[Y,Z]=[Y*cx-Z*sx,Y*sx+Z*cx];return[X+x,Y+y,Z+z]});
  for(const f of[[0,1,2,3],[4,7,6,5],[0,4,5,1],[1,5,6,2],[2,6,7,3],[3,7,4,0]])for(const i of[0,1,2,0,2,3]){pos.push(...a[f[i]]);col.push(C.r,C.g,C.b)}
 }
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(pos,3));o.setAttribute('color',new T.Float32BufferAttribute(col,3));o.computeVertexNormals();return o;
}
const mat=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
const bruit=(x,z)=>Math.sin(x*.13+1)*Math.cos(z*.11)+.5*Math.sin(x*.31+z*.27)+.3*Math.sin(z*.7-x*.4);
export const terreNue=(x,z)=>Math.hypot(x*.9,z)+bruit(x,z)*4<21;
// sol : prairie verte, grande tache de terre au milieu, collines au bord
{const N=110,S=330,s=new T.PlaneGeometry(S,S,N,N);s.rotateX(-Math.PI/2);const o=s.toNonIndexed(),p=o.attributes.position,c=[];
 // les mailles sont serrées au milieu
 for(let i=0;i<p.count;i++){let x=p.getX(i)/S*2,z=p.getZ(i)/S*2;x=Math.sign(x)*Math.pow(Math.abs(x),1.7)*S/2;z=Math.sign(z)*Math.pow(Math.abs(z),1.7)*S/2;const r=Math.hypot(x,z);p.setXYZ(i,x,r>62?Math.pow((r-62)/26,1.4)*(2.4+bruit(x*.4,z*.4)):0,z)}
 for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,b=.5+.25*Math.sin(x*1.7+z*2.3)*Math.sin(x*.6-z*1.1);
  if(terreNue(x,z))C.set('#dcbc8b').lerp(new T.Color('#d3b07c'),b);else C.set('#c3cf83').lerp(new T.Color('#b5c474'),b);for(let k=0;k<3;k++)c.push(C.r,C.g,C.b)}
 o.setAttribute('color',new T.Float32BufferAttribute(c,3));o.computeVertexNormals();monde.add(new T.Mesh(o,mat))}
const M4=new T.Matrix4(),Q=new T.Quaternion(),V=new T.Vector3(),S3=new T.Vector3(),HAUT=new T.Vector3(0,1,0);
function semer(geo,n,rmin,rmax,ok,ech=[.8,1.3]){const m=new T.InstancedMesh(geo,mat,n);let k=0,e=0;while(k<n&&e++<n*30){const a=hasard()*6.283,r=Math.sqrt(rmin*rmin+hasard()*(rmax*rmax-rmin*rmin)),x=Math.cos(a)*r,z=Math.sin(a)*r;if(ok&&!ok(x,z))continue;const s=ech[0]+hasard()*(ech[1]-ech[0]);m.setMatrixAt(k++,M4.compose(V.set(x,r>62?Math.pow((r-62)/26,1.4)*(2.4+bruit(x*.4,z*.4)):0,z),Q.setFromAxisAngle(HAUT,hasard()*6.28),S3.set(s,s,s)))}m.count=k;m.frustumCulled=false;monde.add(m);return m}
const herbe=(x,z)=>!terreNue(x,z);
{const v='#a5b568',w='#97a95c';semer(blocs([[.09,.03,.01,.01,.42,0,0,0,v,.2,.25],[.09,.03,.01,.01,.5,.1,0,.05,w,-.15,-.2],[.09,.03,.01,.01,.36,-.1,0,.06,v,.3,-.35]]),900,0,64,herbe,[.7,1.5]);
 semer(blocs([[.3,.3,.42,.42,.3,0,0,0,'#5f8a43'],[.42,.42,.16,.16,.25,0,.3,0,'#6d9a4c'],[.14,.14,.05,.05,.1,0,.53,0,'#a94f9c']]),110,6,62,herbe,[.5,1.1]);
 const arbre=[[.5,.5,.3,.3,1.6,0,0,0,'#a08872'],[.28,.28,.12,.12,1.7,0,1.5,0,'#a08872',.25,.3],[.22,.22,.08,.08,1.5,.05,1.4,0,'#8f7762',-.3,-.55],[.16,.16,.05,.05,1.1,-.45,2.4,.35,'#a08872',.1,.9],[.14,.14,.04,.04,1,.65,2.2,-.3,'#8f7762',-.5,-1],[.12,.12,.03,.03,.9,-.3,2.8,.3,'#a08872',.7,-.3]];
 semer(blocs(arbre),26,30,95,null,[1,1.9]);
 semer(blocs([[.45,.45,.4,.4,2.2,0,0,0,'#4d7a3a'],[.75,.28,.75,.28,.28,.5,1,0,'#4d7a3a'],[.28,.28,.24,.24,.8,.75,1.1,0,'#588844'],[.6,.26,.6,.26,.26,-.45,.7,0,'#4d7a3a'],[.26,.26,.22,.22,.7,-.65,.8,0,'#588844']]),22,24,80,null,[.8,1.4]);
 semer(blocs([[1.5,1.2,.9,.8,.8,0,-.1,0,'#b5a592'],[.8,.7,.4,.4,.5,.8,-.05,.4,'#a39380']]),24,18,80,null,[.6,1.6]);
 semer(blocs([[2,3.4,2,3.4,.5,0,.7,0,'#7a4a2a'],[2.1,3.3,1.5,3.5,1,0,1.2,0,'#e6ddcb'],[1.5,3.5,.5,3.4,.5,0,2.2,0,'#f1e9d8'],[.16,.9,.16,.9,.9,1.1,0,1.1,'#5b3520'],[.16,.9,.16,.9,.9,-1.1,0,1.1,'#5b3520'],[.16,.9,.16,.9,.9,1.1,0,-1.1,'#5b3520'],[.16,.9,.16,.9,.9,-1.1,0,-1.1,'#5b3520']]),9,56,72,null,[1,1.2])}
// un fanion par camp, à la couleur de la maison
export const MAISONS=[{n:'The River',c:'#1f9e3c',c2:'#8a5a34',a:Math.PI/2,p:'#35c04c'},{n:'La Compagnie',c:'#1f63e0',c2:'#ffc52e',a:-Math.PI*5/6,p:'#4f8dff'},{n:'Les Bannis',c:'#dc2a1e',c2:'#5a1410',a:-Math.PI/6,p:'#ff4a3a'}];
for(const m of MAISONS){m.x=Math.cos(m.a)*46;m.z=Math.sin(m.a)*46;for(const d of[-5,5]){const o=new T.Mesh(blocs([[.22,.22,.16,.16,6.5,0,0,0,'#5b3520'],[1.7,.08,1.7,.08,2.4,.95,3.9,0,m.c],[1.7,.1,1.7,.1,.3,.95,4.9,0,m.c2]]),mat);o.position.set(m.x-Math.sin(m.a)*d,0,m.z+Math.cos(m.a)*d);monde.add(o)}}

// ---------- la foule ----------
// chaque personnage : corps teinté, bas fixe, tête de son peuple, chapeau, 2 jambes, 2 bras, un objet
const w='#ffffff',gris='#d0d0d0';
const TETES={
 humain:[[.36,.36,.4,.38,.42,0,0,0,'#d9a077'],[.42,.2,.42,.22,.2,0,.24,-.1,'#4a2f20'],[.06,.03,.06,.03,.05,-.1,.2,.2,'#1c1410'],[.06,.03,.06,.03,.05,.1,.2,.2,'#1c1410']],
 cerf:[[.32,.34,.4,.38,.44,0,0,0,'#a87447'],[.2,.26,.18,.2,.18,0,.04,.27,'#c99b6c'],[.12,.05,.12,.05,.07,0,.15,.4,'#2a1c14'],[.2,.08,.05,.04,.2,-.24,.3,0,'#8a5a34',0,1],[.2,.08,.05,.04,.2,.24,.3,0,'#8a5a34',0,-1],[.06,.06,.04,.04,.42,-.12,.42,0,'#efe0c0',0,.45],[.06,.06,.04,.04,.42,.12,.42,0,'#efe0c0',0,-.45],[.05,.05,.03,.03,.26,-.26,.66,0,'#efe0c0',.5,-.3],[.05,.05,.03,.03,.26,.26,.66,0,'#efe0c0',.5,.3]],
 tortue:[[.34,.36,.4,.42,.4,0,0,.04,'#7fae55'],[.3,.16,.24,.1,.16,0,.05,.28,'#93c068'],[.07,.03,.07,.03,.07,-.12,.24,.25,'#1c1410'],[.07,.03,.07,.03,.07,.12,.24,.25,'#1c1410']],
 chouette:[[.42,.4,.46,.42,.44,0,0,0,'#cfc6b8'],[.36,.06,.36,.06,.34,0,.06,.21,'#efe9dc'],[.09,.03,.09,.03,.1,-.1,.2,.25,'#1c1410'],[.09,.03,.09,.03,.1,.1,.2,.25,'#1c1410'],[.07,.1,.03,.03,.12,0,.08,.26,'#d99a2b']],
 lynx:[[.4,.38,.44,.4,.44,0,0,0,'#c98f4d'],[.26,.16,.2,.1,.16,0,.04,.24,'#f0e2c8'],[.08,.05,.08,.05,.06,0,.17,.32,'#2a1c14'],[.06,.03,.06,.03,.05,-.12,.25,.21,'#1c1410'],[.06,.03,.06,.03,.05,.12,.25,.21,'#1c1410'],[.14,.08,.02,.02,.24,-.17,.42,0,'#8a5a2a',0,.25],[.14,.08,.02,.02,.24,.17,.42,0,'#8a5a2a',0,-.25]],
 loup:[[.36,.36,.42,.38,.42,0,0,0,'#6f6a6a'],[.2,.32,.16,.24,.18,0,.03,.28,'#8d8786'],[.09,.05,.09,.05,.07,0,.15,.44,'#1c1410'],[.13,.07,.02,.02,.24,-.14,.4,-.02,'#565152'],[.13,.07,.02,.02,.24,.14,.4,-.02,'#565152'],[.06,.03,.06,.03,.05,-.11,.25,.2,'#f0c23c'],[.06,.03,.06,.03,.05,.11,.25,.2,'#f0c23c']],
 crocodile:[[.34,.36,.38,.34,.36,0,0,0,'#4f7a48'],[.28,.5,.22,.44,.16,0,.02,.36,'#5f8c55'],[.09,.09,.07,.07,.08,-.12,.34,.12,'#e8d25a'],[.09,.09,.07,.07,.08,.12,.34,.12,'#e8d25a']]
};
const cowboy=[[.74,.7,.78,.74,.06,0,.4,0,w],[.42,.42,.34,.3,.26,0,.45,0,gris]],hautforme=[[.7,.66,.7,.66,.05,0,.42,0,w],[.4,.4,.44,.44,.46,0,.46,0,gris]];
const OBJETS={tank:[[.62,.09,.62,.09,.5,0,-.42,.16,'#8d99a8'],[.62,.09,.2,.09,.3,0,-.42,.16,'#8d99a8',Math.PI],[.2,.12,.2,.12,.2,0,-.28,.19,'#d9a03a']],lame:[[.07,.07,.07,.07,.18,0,-.1,.02,'#5b3520',Math.PI/2],[.09,.03,.05,.02,.95,0,-.1,.16,'#dfe6ee',Math.PI/2]],baton:[[.07,.07,.06,.06,1.5,0,-.75,.08,'#6b4a2c'],[.2,.2,.12,.12,.22,0,.72,.08,'#f4d27a']],fusil:[[.1,.14,.08,.12,.34,0,-.08,-.1,'#5b3520',Math.PI/2],[.06,.06,.05,.05,.8,0,-.05,.2,'#3a3f46',Math.PI/2]],violon:[[.3,.12,.24,.12,.3,0,-.1,.1,'#a4512a'],[.24,.12,.3,.12,.22,0,.18,.1,'#a4512a'],[.06,.06,.05,.05,.42,0,.38,.1,'#3a2416']]};
const PIECES={
 corps:[blocs([[.6,.4,.56,.34,.24,0,.74,0,gris],[.5,.32,.66,.38,.56,0,.94,0,w],[.74,.4,.5,.3,.1,0,1.44,0,gris]]),1],
 basques:[blocs([[.66,.46,.54,.36,.32,0,.52,0,w]]),1],
 ceinture:[blocs([[.56,.38,.56,.38,.09,0,.9,0,'#3a2416'],[.14,.05,.14,.05,.09,0,.9,.19,'#e8bf55']]),0],
 jambe:[blocs([[.2,.22,.24,.26,.62,0,-.76,0,w]]),1],botte:[blocs([[.24,.38,.24,.28,.2,0,-.82,.04,'#4a2c1a']]),0],
 bras:[blocs([[.17,.18,.2,.22,.5,0,-.52,0,w]]),1],main:[blocs([[.16,.17,.17,.18,.16,0,-.66,0,'#c99168']]),0],
 carapace:[blocs([[.7,.2,.8,.34,.4,0,.78,-.3,'#6b5a35'],[.8,.34,.5,.16,.36,0,1.18,-.3,'#7d6a3f']]),0],
 cowboy:[blocs(cowboy),1],hautforme:[blocs(hautforme),1]};
for(const k in TETES)PIECES['t_'+k]=[blocs(TETES[k]),0];for(const k in OBJETS)PIECES['o_'+k]=[blocs(OBJETS[k]),0];
const MAX=90,IM={};
for(const k in PIECES){const n=MAX*(/jambe|botte|bras|main/.test(k)?2:1),m=new T.InstancedMesh(PIECES[k][0],mat,n);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);if(PIECES[k][1])for(let i=0;i<n;i++)m.setColorAt(i,C.set('#fff'));m.n=0;IM[k]=m;monde.add(m)}
const ombre=new T.InstancedMesh(new T.CircleGeometry(.62,14).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#fff',transparent:true,opacity:.62,depthWrite:false}),MAX);for(let i=0;i<MAX;i++)ombre.setColorAt(i,C.set('#fff'));ombre.frustumCulled=false;monde.add(ombre);
const R0=new T.Matrix4(),P1=new T.Matrix4(),E=new T.Euler(),un=new T.Vector3(1,1,1);
const coul={};const tc=c=>coul[c]??=new T.Color(c);
function piece(k,racine,x,y,z,rx,rz,c){const m=IM[k],i=m.n++;P1.compose(V.set(x,y,z),Q.setFromEuler(E.set(rx,0,rz)),un).premultiply(racine);m.setMatrixAt(i,P1);if(c)m.setColorAt(i,tc(c))}
const lisse=(a,b,k)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*k;
export function dessinerFoule(L,dt,t){
 for(const k in IM)IM[k].n=0;let o=0;
 for(const u of L){
  if(u.absent||u.cache)continue;const A=u.anim??={r:u.cap,pas:Math.random()*9,chute:0,lev:0};
  A.r=lisse(A.r,u.cap,1-Math.exp(-dt*12));A.pas+=u.v*dt*1.7;A.chute+=((u.mort>0?1:0)-A.chute)*(1-Math.exp(-dt*7));
  const dort=u.dort>0||u.etourdi>0,leve=u.inc?1:0;A.lev+=(leve-A.lev)*(1-Math.exp(-dt*10));u.frappe=Math.max(0,(u.frappe||0)-dt);u.touche=Math.max(0,(u.touche||0)-dt);
  const y=u.y||0,air=y>.05,am=Math.min(1,u.v/6)*.95,s=Math.sin(A.pas),e=u.taille*(u.touche>0?1.05:1),b=dort?.12*Math.sin(t*2.2+u.id):0;
  if(A.chute<.97||u.mort>0){ombre.setColorAt(o,tc(u.sol||MAISONS[u.m].c));ombre.setMatrixAt(o++,M4.compose(V.set(u.x,.04,u.z),Q.identity(),S3.set(e*(1+A.chute*.5),1,e*(1+A.chute*.5))))}
  R0.compose(V.set(u.x,y+Math.abs(s)*am*.07+A.chute*.28,u.z),Q.setFromEuler(E.set(-A.chute*1.5+(dort?.28:Math.min(.2,u.v*.022)),A.r+Math.PI,b,'YXZ')),S3.set(e,e,e));
  piece('corps',R0,0,0,0,0,0,u.c1);if(u.robe)piece('basques',R0,0,0,0,0,0,u.c1);piece('ceinture',R0,0,0,0,0,0);
  piece('t_'+u.race,R0,0,1.54,0,dort?.6:0,0);if(u.race==='tortue')piece('carapace',R0,0,0,0,0,0);
  if(u.race==='lynx')piece('hautforme',R0,0,1.54,0,dort?.6:0,0,u.c3);else if(u.race==='humain'||u.race==='tortue'||(u.race==='crocodile'))piece('cowboy',R0,0,1.5,0,dort?.6:0,0,u.c3);
  const j=air?-.7:s*am;for(const q of[-1,1]){piece('jambe',R0,.16*q,.82,0,q*j,0,u.c2);piece('botte',R0,.16*q,.82,0,q*j,0)}
  const f=u.frappe>0?Math.sin(u.frappe/.32*Math.PI):0,inc=A.lev,ondu=Math.sin(t*9+u.id)*.16*inc;
  const bd=-j*(1-inc)-inc*1.7+ondu-f*2.1-(u.role==='tireur'?1.35*(1-inc*0):0)+(dort?.3:0),bg=j*(1-inc)-inc*1.7-ondu-(u.obj==='tank'?.75:0)-(u.obj==='violon'&&!u.arme?1.15:0);
  piece('bras',R0,.42,1.44,0,bd,.08,u.c1);piece('main',R0,.42,1.44,0,bd,.08);piece('bras',R0,-.42,1.44,0,bg,-.08);piece('main',R0,-.42,1.44,0,bg,-.08);
  // l'objet, tenu dans la main
  const og=u.obj==='tank'||(u.obj==='violon'&&!u.arme),br=og?bg:bd,X=og?-.42:.42,obj=u.obj==='violon'&&u.arme?'lame':u.obj;
  piece('o_'+obj,R0,X,1.44-Math.cos(br)*.6,-Math.sin(br)*-1*-.6,obj==='baton'?-inc*.2:obj==='violon'?-.5:br*.8+(obj==='tank'?.7:obj==='lame'?-.5:1.3),0);
  if(u.obj==='tank')piece('o_lame',R0,.42,1.44-Math.cos(bd)*.6,Math.sin(-bd)*.6,bd*.8-.5,0);
 }
 for(const k in IM){const m=IM[k];m.count=m.n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 ombre.count=o;ombre.instanceMatrix.needsUpdate=true;ombre.instanceColor.needsUpdate=true;
}

// ---------- effets : boules lancées, halos d'incantation, ronds au sol ----------
const NB=70,boules=new T.InstancedMesh(new T.IcosahedronGeometry(.2,0),new T.MeshBasicMaterial({color:'#fff'}),NB);boules.frustumCulled=false;for(let i=0;i<NB;i++)boules.setColorAt(i,C.set('#fff'));monde.add(boules);
const tirs=[];export function tir(a,b,c){if(tirs.length<30)tirs.push({a:{x:a.x,z:a.z},b,c,t:0,d:Math.max(.12,Math.hypot(a.x-b.x,a.z-b.z)/34)})}
const ondes=[...Array(12)].map(()=>{const m=new T.Mesh(new T.RingGeometry(.9,1,36).rotateX(-Math.PI/2),new T.MeshBasicMaterial({transparent:true,depthWrite:false}));m.visible=false;m.t=9;monde.add(m);return m});let oi=0;
export function onde(x,z,r,c){const m=ondes[oi=(oi+1)%12];m.position.set(x,.09,z);m.r=r;m.t=0;m.material.color.set(c);m.visible=true}
export const anneau=(c,r,ep=.13)=>{const m=new T.Mesh(new T.RingGeometry(r-ep,r,34).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.95,depthWrite:false}));m.position.y=.08;m.visible=false;monde.add(m);return m};
export const COUL={degats:'#ff8a2a',soin:'#7dff8a',reveil:'#7fd0ff',mezz:'#25d0d2',tir:'#ffe9a8'};
export function dessinerEffets(L,dt,t){
 let n=0;const met=(x,y,z,s,c)=>{if(n>=NB)return;boules.setMatrixAt(n,M4.compose(V.set(x,y,z),Q.identity(),S3.set(s,s,s)));boules.setColorAt(n++,tc(c))};
 for(let i=tirs.length;i--;){const q=tirs[i];q.t+=dt/q.d;if(q.t>=1){tirs.splice(i,1);continue}met(q.a.x+(q.b.x-q.a.x)*q.t,1.4+Math.sin(q.t*3.14)*.6,q.a.z+(q.b.z-q.a.z)*q.t,1,q.c)}
 for(const u of L)if(u.inc&&!u.absent){const c=u.inc.c||COUL[u.inc.s]||'#fff';for(let k=0;k<2;k++){const a=t*7+k*3.14;met(u.x+Math.cos(a)*.55,1.7*u.taille+.15*Math.sin(t*5+k),u.z+Math.sin(a)*.55,.45+u.inc.t/u.inc.d*.55,c)}}
 boules.count=n;boules.instanceMatrix.needsUpdate=true;boules.instanceColor.needsUpdate=true;
 for(const m of ondes)if(m.visible){m.t+=dt*1.7;if(m.t>1)m.visible=false;else{const s=m.r*(.25+.75*Math.sqrt(m.t));m.scale.set(s,1,s);m.material.opacity=1-m.t}}
}
