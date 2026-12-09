import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import bolum1 from './bolum1.js';
import bolum2 from './bolum2.js';
import bolum3 from './bolum3.js';
import bolum4 from './bolum4.js';
import bolum5 from './bolum5.js';

const AYAR={
 1:{ad:'Köy',gok:'#8fd0ee',sis:['#bfe0e6',32,88],gun:['#fff0cf',2.5],esya:'Amcanın pantolonu',bitis:'Köyden kurtuldu!',ara:13,hedef:9.5,hiz:12,pay:.35,muzik:1900,kart:2700},
 3:{ad:'Teyzenin evi',gok:'#f0cfa6',sis:['#efcfa8',30,92],gun:['#fff1d6',2.5],esya:'Amcanın gözlüğü',bitis:'Evden kurtuldu!',ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4000,kart:4900},
 5:{ad:'Düğün',gok:'#f7c9a4',sis:['#f3d4b8',30,95],gun:['#ffe9c8',2.5],esya:'Amcanın kravatı',bitis:'Düğünden kurtuldu!',ara:12,hedef:8,hiz:12.4,pay:.35,muzik:99999,kart:9300},
 4:{ad:'Yayla',gok:'#bfe3ea',sis:['#dcece6',30,95],gun:['#fff6e0',2.6],esya:'Amcanın kasketi',bitis:'Yayladan kurtuldu!',ara:12,hedef:8,hiz:12.4,pay:.35,muzik:4000,kart:5000},
 2:{ad:'Pazar',gok:'#8ccbe0',sis:['#f3dcb4',34,92],gun:['#ffe0a8',2.8],esya:'Amcanın anahtarı',bitis:'Pazardan kurtuldu!',ara:11,hedef:7.4,hiz:12.6,pay:.2,muzik:3900,kart:4700}};

/* Bir bölümü kurar ve başlatır. S: bölümler arası ortak durum (ses). ux: harita tarafının işlevleri. kapat() döndürür. */
export function oyun(LV,S,ux){
const LA=AYAR[LV],ab=new AbortController(),sig={signal:ab.signal};let bitti=false;
const $=id=>document.getElementById(id), clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,t)=>a+(b-a)*t;
let seed=7; const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647}, rr=(a,b)=>a+rnd()*(b-a), pick=a=>a[Math.floor(rnd()*a.length)];

/* ---------- sahne ---------- */
const R=new T.WebGLRenderer({canvas:$('c'),antialias:true,powerPreference:'high-performance'});
R.shadowMap.enabled=true; R.shadowMap.type=T.PCFSoftShadowMap;
const scene=new T.Scene(); scene.background=new T.Color(LA.gok); scene.fog=new T.Fog(...LA.sis);
const cam=new T.PerspectiveCamera(60,1,.1,260);
scene.add(new T.HemisphereLight('#e2f4ff','#b98a5a',1.7));
const sun=new T.DirectionalLight(...LA.gun); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024);
Object.assign(sun.shadow.camera,{left:-13,right:13,top:20,bottom:-20,near:1,far:60}); sun.shadow.bias=-.0015; sun.shadow.normalBias=.03;
scene.add(sun,sun.target);
function size(){const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,S.oran||2));R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?70:52;cam.updateProjectionMatrix()}
addEventListener('resize',size,sig); size();

/* ---------- model kurucu: renkli parçaları tek ağda birleştirir ---------- */
const MAT=new T.MeshLambertMaterial({vertexColors:true});
const M4=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),V=new T.Vector3(),SC=new T.Vector3(),C=new T.Color();
const OLM=new T.MeshBasicMaterial({color:'#2a1830',side:T.BackSide});
class B{constructor(ol=0){this.l=[];this.o=[];this.ol=ol}
 nl(...a){const t=this.ol;this.ol=-1;this.add(...a);this.ol=t;return this}
 add(g,col,x=0,y=0,z=0,r=[0,0,0],s=[1,1,1]){const bo=Math.max(...s);if(g===SM)g=bo<.075?K0:bo<.14?K1:bo<.3?K2:SM;else if(g===SP1){if(bo<.25)g=K0}else if(g===CY&&Math.max(s[0],s[2])<.2)g=K3;
  g=g.index?g.toNonIndexed():g.clone();g.deleteAttribute('uv');
  g.applyMatrix4(M4.compose(V.set(x,y,z),Q.setFromEuler(E.set(...r)),SC.set(...s)));if(!this.ol)g.computeVertexNormals();
  if(this.ol>0){const q=g.clone(),p=q.attributes.position,tor=g.attributes.position.count&&this.tor;for(let i=0;i<p.count;i++){const c=V.set(p.getX(i)-x,p.getY(i)-y,p.getZ(i)-z).normalize();if(tor)c.fromBufferAttribute(q.attributes.normal,i);p.setXYZ(i,p.getX(i)+c.x*this.ol,p.getY(i)+c.y*this.ol,p.getZ(i)+c.z*this.ol)}q.deleteAttribute('normal');this.o.push(q)}
  C.set(col);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let i=0;i<n;i++)a.set([C.r,C.g,C.b],i*3);
  g.setAttribute('color',new T.BufferAttribute(a,3));this.l.push(g);return this}
 box(col,w,h,d,x,y,z,r){return this.add(BX,col,x,y,z,r,[w,h,d])}
 geo(){return mergeGeometries(this.l)}
 mesh(cast=true,rec=false){const m=new T.Mesh(this.geo(),MAT);m.castShadow=cast;m.receiveShadow=rec;if(this.o.length)m.add(new T.Mesh(mergeGeometries(this.o),OLM));return m}}
const K0=new T.IcosahedronGeometry(1,0),K1=new T.SphereGeometry(1,8,6),K2=new T.SphereGeometry(1,12,8),K3=new T.CylinderGeometry(1,1,1,7),SM=new T.SphereGeometry(1,17,12),BX=new T.BoxGeometry(1,1,1),SP=new T.IcosahedronGeometry(1,2),SP1=new T.IcosahedronGeometry(1,1),CY=new T.CylinderGeometry(1,1,1,14),CN=new T.ConeGeometry(1,1,10),PY=new T.ConeGeometry(1,1,4);

/* ---------- bölüm verisi (s: ileri mesafe) ---------- */
const{W,END,CHASE,seg,plats,crateDef,simitDef,geeseDef,thornDef,drumDef,nazarDef,bellDef,pepDef,awnDef,dolDef,tabDef,AY,AV,keyDef,raf=[],kay=[],cekDef=[],lokDef=[],kzS=1e9,kzE=-1,rampDef=[],halDef=[]}=(LV===1?bolum1:LV===2?bolum2:LV===3?bolum3:LV===4?bolum4:bolum5)();
const segY=(g,s)=>g[5]!=null?g[3]+(g[5]-g[3])*Math.min(1,Math.max(0,(s-g[0])/(g[1]-g[0]))):g[3];
const ZEM=seg.concat(raf.map(r=>[r[0],r[1],r[3],r[4],r[2]])),kayAt=s=>kay.some(k=>s>=k[0]&&s<=k[1]);
/* ---------- dekor ---------- */
const millW=[];
if(LV===1){/* köy, dere ve değirmen, peribacaları */
const bankY=s=>{let y=0;for(const g of seg)if(s>g[0]-4&&s<g[1]+4)y=Math.max(y,g[3]);return y+.35};
const zone=s=>s<130?0:s<CHASE-6?1:2;
for(let a=-20;a<410;a+=20){const b=new B();const inC=s=>s>=a&&s<a+20;
 for(const[g0,g1,hw,y]of seg){const s0=Math.max(g0,a),s1=Math.min(g1,a+20);if(s1<=s0)continue;const L=s1-s0,m=-(s0+s1)/2,z=zone((s0+s1)/2);
  if(hw<2){b.box('#7a4a25',hw*2,.35,L,0,y-.18,m);for(let s=s0+.4;s<s1;s+=.8)b.box(pick(['#b67a42','#a96d38','#c48a50']),hw*2+.2,.1,.68,0,y-.04,-s);continue}
  b.box(['#a9794c','#8b7a5c','#c98d58'][z],hw*2,8,L,0,y-4.1,m);
  for(let s=s0;s<s1-.05;s+=1.6){const d=Math.min(1.6,s1-s);for(let i=0;i<4;i++){b.box(pick([['#e2c48e','#d9b87e','#e9cf9f'],['#cfc6a4','#c3bb98','#d9d2b4'],['#eec28e','#e5b57d','#f4cf9f']][z]),1.54,.12,d-.06,-2.4+i*1.6,y-.06,-(s+d/2))}}
  if(inC(g1-.01)&&g1<395)b.box('#fff3d6',hw*2,.14,.3,0,y-.05,-(g1-.15));
  if(inC(g0)&&g0>0)b.box('#fff3d6',hw*2,.14,.3,0,y-.05,-(g0+.15));}
 for(let s=a;s<a+20;s+=5){const y=bankY(s+2.5),z=zone(s);for(const k of[-1,1]){if(z===1){b.box('#79ab48',1.9,9,5.02,k*(W+1),y-4.5,-(s+2.5));b.box(k<0?'#3fb0cf':'#79ab48',k<0?4.6:4.6,9,5.02,k*(W+4.25),y-(k<0?5.1:4.5),-(s+2.5));b.box('#6f9f42',20,9,5.02,k*(W+16.5),y-4.4,-(s+2.5));if(k<0)for(let i=0;i<3;i++)b.box('#c9f0f7',rr(.5,1.3),.03,.09,-(W+rr(2.6,5.9)),y-.585,-(s+rr(0,5)))}else b.box(['#6f9f42','','#d8995f'][z],26,9,5.02,k*(W+13.05),y-4.5,-(s+2.5));
   if(z===1){for(const o of[.4,2.5,4.6])b.box('#8d5a35',.2,1,.2,k*(W+.35),y+.4,-(s+o));for(const h of[.35,.72])b.box('#a9713f',.1,.14,5,k*(W+.35),y+h,-(s+2.5))}else b.box(['#8f8371','','#b97947'][z],.5,.5,4.8,k*(W+.35),y+.2,-(s+2.5));
   if(z===2){const n=2;for(let i=0;i<n;i++){const x=k*rr(5.6,14),h=rr(3.5,8),r=rr(.9,1.7),zz=-(s+rr(0,5));b.add(CN,pick(['#e7b483','#dda470','#f0c496']),x,y+h*.6,zz,[0,rr(0,3),0],[r*1.5,h*1.25,r*1.5]);b.add(CN,'#8c5a3e',x,y+h*1.12,zz,[0,0,0],[r*.85,r*1.3,r*.85]);if(rnd()<.5)b.box('#5c3322',.5,.8,.2,x-k*r*.75,y+h*.3,zz,[0,k*1.57,0])}}}}
 for(let s=a;s<a+20;s+=6.6)for(const k of[-1,1]){const y=bankY(s),z=zone(s),x=k*rr(7,7.8),m=-(s+3);
  if(z===0){if(rnd()<.62){const h=rr(2.6,3.8);b.box(pick(['#fff3df','#f6dfba','#f2c9a8','#cfe3e4']),4,h,4.4,x,y+h/2,m);b.box('#8d5a35',4.1,.3,4.5,x,y+h*.52,m);b.add(PY,pick(['#c9502f','#b9452b','#d4613a']),x,y+h+.75,m,[0,.785,0],[3.7,1.5,3.7]);for(const o of[-1.1,1.1]){b.box('#3c6f8a',.12,.9,.75,x-k*2.02,y+h*.76,m+o);b.box('#2f8f83',.14,1,.28,x-k*2.04,y+h*.76,m+o+.52)}b.box('#6b3d22',.12,1.4,.9,x-k*2.02,y+.7,m)}
   else for(let i=0;i<2;i++){const tx=k*rr(4.8,8),tz=m+rr(-2.4,2.4),h=rr(1.4,2.2);b.add(CY,'#7c5232',tx,y+h/2,tz,[0,0,0],[.2,h,.2]);b.add(SP1,pick(['#4f8d38','#63a244','#3f7c3a']),tx,y+h+.8,tz,[0,rr(0,3),0],[1.2,1.3,1.2]);b.add(SP1,'#7ab555',tx-.3,y+h+1.5,tz,[0,0,0],[.7,.7,.7])}}
  if(z===1){const agac=(tx,tz,t)=>{if(t===0){b.add(CY,'#75503f',tx,y+.6,tz,[0,0,0],[.16,1.4,.16]);b.add(SP1,'#3f8f5f',tx,y+3.4,tz,[0,rr(0,3),0],[.75,2.7,.75]);b.add(SP1,'#57a873',tx-.12,y+4,tz+.1,[0,0,0],[.5,1.8,.5])}else{b.add(CY,'#7c5232',tx,y+1,tz,[0,0,.08],[.24,2.2,.24]);b.add(SP1,'#8dbb4e',tx,y+2.7,tz,[0,0,0],[1.5,1,1.5]);for(let i=0;i<9;i++){const a=i*.7;b.add(SP1,i%2?'#a3cc5e':'#7fae45',tx+Math.cos(a)*1.25,y+1.75,tz+Math.sin(a)*1.25,[0,0,0],[.28,1.05,.28])}}};
   const saz=(X,Z,Y)=>{for(let i=0;i<4;i++){const q=rr(-.25,.25),h=rr(.8,1.3);b.box('#5f9440',.05,h,.05,X+q,Y+h/2,Z+rr(-.2,.2),[0,0,q*.5]);if(i%2)b.add(SP1,'#7a4a25',X+q*1.2,Y+h,Z,[0,0,0],[.07,.2,.07])}};
   if(k<0){for(let i=0;i<3;i++)saz(-(W+rr(1.7,2.1)),m+rr(-3,3),y-.2);b.add(SP1,'#a8a69a',-(W+rr(2.8,5.6)),y-.6,m+rr(-3,3),[0,rr(0,3),0],[rr(.3,.6),.32,rr(.3,.6)]);agac(-rr(10.6,12.5),m,rnd()<.5?0:1);if(rnd()<.6)agac(-rr(13,16),m+2,0)}
   else{const q=rnd();if(q<.4){const X=rr(5.2,6.6);b.add(CY,'#e8bd4e',X,y+.75,m,[0,0,1.57],[.75,1.2,.75]);b.add(CY,'#c9952f',X,y+.75,m,[0,0,1.57],[.5,1.22,.5]);agac(rr(8.5,10),m+1,0)}else agac(rr(5.8,7.5),m+rr(-1,1),q<.7?1:0);for(let i=0;i<5;i++)b.add(SP1,pick(['#ffffff','#ffd84a','#ff8fb0','#e0452c']),W+rr(.9,3.6),y+.14,m+rr(-3,3),[0,0,0],[.1,.1,.1])}}
}
 scene.add(b.mesh(true,true))}
/* değirmen */
for(const ms of[152,207]){const b=new B(),X=-12.2,Z=-ms;b.box('#b9b2a0',6,3.4,6,X,1.7,Z);for(let i=0;i<26;i++)b.box(pick(['#a49d8b','#cbc5b4','#958e7d']),.07,.34,.62,X+3.02,rr(.3,3.2),Z+rr(-2.7,2.7));b.box('#fff3df',6.1,2.2,6.1,X,4.4,Z);for(const o of[-2.95,0,2.95])b.box('#7a4a25',.14,2.2,.24,X+3.06,4.4,Z+o);b.box('#7a4a25',.14,.24,6.2,X+3.06,3.4,Z);b.add(PY,'#c9502f',X,7,Z,[0,.785,0],[5.3,3,5.3]);for(const o of[-1.5,1.5])b.box('#3c6f8a',.16,1,.9,X+3.08,4.5,Z+o);b.box('#6b3d22',2.6,.3,.3,X+3.6,2,Z);scene.add(b.mesh(true,true));
 const w=new B(),Rw=2.35;for(const q of[-.5,.5]){for(let i=0;i<16;i++){const a=i/16*6.283;w.box('#8d5a35',.16,.24,.95,q,Math.cos(a)*Rw,Math.sin(a)*Rw,[a,0,0])}for(let i=0;i<4;i++)w.box('#7a4a25',.12,Rw*2,.18,q,0,0,[i*.785,0,0])}for(let i=0;i<16;i++){const a=i/16*6.283;w.box('#a9713f',1.15,.62,.09,0,Math.cos(a)*(Rw+.12),Math.sin(a)*(Rw+.12),[a,0,0])}w.add(CY,'#5c3322',0,0,0,[0,0,1.57],[.3,1.5,.3]);const m=w.mesh(true,true);m.position.set(X+4.2,1.75,Z);scene.add(m);millW.push(m)}
}else if(LV===2){/* pazar yeri */
const bankY=s=>{let y=0;for(const g of seg)if(s>g[0]-4&&s<g[1]+4)y=Math.max(y,g[3]);return y+.35};
const zone=s=>1,pal=s=>s<90?0:s<CHASE-8?1:2;
for(let a=-20;a<410;a+=20){const b=new B();const inC=s=>s>=a&&s<a+20;
 for(const[g0,g1,hw,y]of seg){const s0=Math.max(g0,a),s1=Math.min(g1,a+20);if(s1<=s0)continue;const L=s1-s0,m=-(s0+s1)/2,z=zone((s0+s1)/2);
  if(hw<2){b.box('#7a4a25',hw*2,.35,L,0,y-.18,m);for(let s=s0+.4;s<s1;s+=.8)b.box(pick(['#b67a42','#a96d38','#c48a50']),hw*2+.2,.1,.68,0,y-.04,-s);continue}
  const pq=pal((s0+s1)/2);b.box(['#b98a55','#7f8fa0','#b5673f'][pq],hw*2,8,L,0,y-4.1,m);
  for(let s=s0;s<s1-.05;s+=1.6){const d=Math.min(1.6,s1-s);for(let i=0;i<4;i++){b.box(pick([['#ecd09a','#e3c288','#f2dcae'],['#c9d3d6','#bac7cd','#d8dfdf'],['#d98e62','#e3a077','#cf8055']][pq]),1.54,.12,d-.06,-2.4+i*1.6,y-.06,-(s+d/2))}}
  if(inC(g1-.01)&&g1<395)b.box('#fff3d6',hw*2,.14,.3,0,y-.05,-(g1-.15));
  if(inC(g0)&&g0>0)b.box('#fff3d6',hw*2,.14,.3,0,y-.05,-(g0+.15));}
 for(let s=a;s<a+20;s+=5){const y=bankY(s+2.5),z=zone(s);for(const k of[-1,1]){b.box(['#c79a62','#93a0aa','#a65f3c'][pal(s)],26,9,5.02,k*(W+13.05),y-4.5,-(s+2.5));
   b.box(['#8f8371','#efe0bd','#b97947'][z],.5,.5,4.8,k*(W+.35),y+.2,-(s+2.5));
   if(z===2){const n=2;for(let i=0;i<n;i++){const x=k*rr(5.6,14),h=rr(3.5,8),r=rr(.9,1.7),zz=-(s+rr(0,5));b.add(CN,pick(['#e7b483','#dda470','#f0c496']),x,y+h*.6,zz,[0,rr(0,3),0],[r*1.5,h*1.25,r*1.5]);b.add(CN,'#8c5a3e',x,y+h*1.12,zz,[0,0,0],[r*.85,r*1.3,r*.85]);if(rnd()<.5)b.box('#5c3322',.5,.8,.2,x-k*r*.75,y+h*.3,zz,[0,k*1.57,0])}}}}
 for(let s=a;s<a+20;s+=6.6)for(const k of[-1,1]){const y=bankY(s),z=zone(s),x=k*rr(7,7.8),m=-(s+3);
  if(z===0){if(rnd()<.62){const h=rr(2.6,3.8);b.box(pick(['#fff3df','#f6dfba','#f2c9a8','#cfe3e4']),4,h,4.4,x,y+h/2,m);b.box('#8d5a35',4.1,.3,4.5,x,y+h*.52,m);b.add(PY,pick(['#c9502f','#b9452b','#d4613a']),x,y+h+.75,m,[0,.785,0],[3.7,1.5,3.7]);for(const o of[-1.1,1.1]){b.box('#3c6f8a',.12,.9,.75,x-k*2.02,y+h*.76,m+o);b.box('#2f8f83',.14,1,.28,x-k*2.04,y+h*.76,m+o+.52)}b.box('#6b3d22',.12,1.4,.9,x-k*2.02,y+.7,m)}
   else for(let i=0;i<2;i++){const tx=k*rr(4.8,8),tz=m+rr(-2.4,2.4),h=rr(1.4,2.2);b.add(CY,'#7c5232',tx,y+h/2,tz,[0,0,0],[.2,h,.2]);b.add(SP1,pick(['#4f8d38','#63a244','#3f7c3a']),tx,y+h+.8,tz,[0,rr(0,3),0],[1.2,1.3,1.2]);b.add(SP1,'#7ab555',tx-.3,y+h+1.5,tz,[0,0,0],[.7,.7,.7])}}
  if(z===1){const c=pick(['#d63d3d','#1f8f8a','#e7a020','#7a4fb0']);const sx=k*5.3;for(const o of[-2,2])for(const q of[-1,1])b.add(CY,'#7a4a25',sx+q,y+1.3,m+o,[0,0,0],[.08,2.6,.08]);
   for(let i=0;i<6;i++)b.box(i%2?'#fff3df':c,2.9,.12,.76,sx,y+2.75,m-1.9+i*.76,[0,0,k*.22]);b.box('#8d5a35',1.5,.9,4,sx,y+.45,m);
   for(let i=0;i<9;i++)b.add(SP1,pick(['#e0452c','#f0a02c','#6aa83a','#f4d03f','#8d3b72']),sx-k*rr(-.4,.55),y+1.05,m+rr(-1.7,1.7),[0,0,0],[.24,.24,.24]);
   {const h=rr(5,8);b.box(pick(['#f2c9a8','#fff3df','#e9b98a','#f5d77f','#a9d3cf','#eeb0a0']),4,h,6.5,k*9.2,y+h/2-.5,m);for(const o of[-1.7,0,1.7]){b.box('#3c6f8a',.1,1.1,.8,k*7.17,y+3.6,m+o);b.box('#fff3df',.16,.16,1.1,k*7.15,y+2.95,m+o)}b.box('#b9452b',4.5,.35,6.7,k*9.2,y+h-.4,m)}
   /* satıcılar ve müşteriler */
   const kisi=(x,z,c)=>{const sc=rnd()<.5,q=pick(['#f0b184','#f6c19b','#e3a377']);b.add(CY,pick(['#4a5573','#5a3f86','#3f5fa8','#6b4a3a']),x,y+.35,z,[0,0,0],[.26,.7,.24]);b.add(SP1,c,x,y+1,z,[0,0,0],[.36,.46,.32]);b.add(SP1,q,x,y+1.65,z,[0,0,0],[.26,.28,.26]);b.add(SP1,sc?pick(['#c42a6e','#e7a020','#3f9c8f','#fff3df']):pick(['#5b6b54','#3a2a22','#d9772e']),x+(x>0?.07:-.07),y+1.76,z,[0,0,0],[.31,sc?.31:.2,.31])};
   kisi(k*6.4,m+rr(-1,1),pick(['#ffffff','#e7a020','#8fc7e8','#d63d3d']));if(rnd()<.7)kisi(k*4.15,m+rr(-2.6,2.6),pick(['#ffc531','#5b6788','#3f9c8f','#ee8fa8','#8a4b32']))}}
 {const bz=-(a+10);for(let i=0;i<19;i++){const x=-9+i,sag=12-(1-(x/9)**2)*1.2;b.add(PY,['#d63d3d','#f4d03f','#1f8f8a','#fff3df'][i%4],x,sag-.3,bz,[Math.PI,.785,0],[.4,.75,.08]);b.box('#2a1830',1.02,.04,.04,x,sag+.06,bz)}}
 scene.add(b.mesh(true,true))}
}

if(LV===3){/* teyzenin evi: dev sofra, sandalyeler, duvarlar */
const SAR=[],tab=(s0,s1)=>{};
for(let a=-20;a<420;a+=20){const b=new B();const inC=s=>s>=a&&s<a+20;
 for(const[g0,g1,hw,y]of seg){const s0=Math.max(g0,a),s1=Math.min(g1,a+20);if(s1<=s0)continue;const L=s1-s0,m=-(s0+s1)/2;
  b.box('#8d5a35',hw*2+.5,.5,L,0,y-.27,m);b.box('#6b3d22',hw*2+.7,.16,L,0,y-.56,m);
  /* örtü: dantel ya da muşamba */
  let s=s0;while(s<s1-.01){const k=kayAt(s+.01),e=Math.min(s1,(()=>{let q=s1;for(const r of kay){if(!k&&r[0]>s&&r[0]<q)q=r[0];if(k&&r[0]<=s&&r[1]>s&&r[1]<q)q=r[1]}return q})()),l=e-s,mm=-(s+e)/2;
   if(k){b.box('#4f86c9',hw*2+.36,.07,l,0,y-.03,mm);for(let q=s+.6;q<e-.3;q+=1.25)for(let i=0;i<4;i++){const x=-2.4+i*1.6+((q*7|0)%2?.8:0);if(x>2.8)continue;b.add(K0,'#ffffff',x,y+.01,-q,[0,0,0],[.2,.03,.2]);b.add(K0,'#ffd84a',x,y+.03,-q,[0,0,0],[.07,.02,.07])}for(let q=s+.3;q<e;q+=3.1)b.box('#a9cbf2',.18,.02,2.3,-1.6+((q*3|0)%3)*1.6,y+.015,-q,[0,.5,0]);for(const k2 of[-1,1])b.box('#3d6fae',.06,.55,l,k2*(hw+.2),y-.28,mm)}
   else{b.box('#fbf5ea',hw*2+.36,.07,l,0,y-.03,mm);for(let q=s+.4;q<e;q+=2.2)b.add(K0,'#efe3cf',((q*13|0)%5-2)*1.2,y+.005,-q,[0,0,0],[.35,.02,.35]);for(const k2 of[-1,1]){b.box('#fbf5ea',.06,.62,l,k2*(hw+.2),y-.32,mm);for(let q=s+.3;q<e;q+=.62)b.add(K0,'#fbf5ea',k2*(hw+.21),y-.66,-q,[0,0,0],[.2,.13,.07])}}
   s=e}
  if(inC(g1-.01)&&g1<415){b.box('#fbf5ea',hw*2+.36,.62,.06,0,y-.32,-(g1+.18))}
  if(inC(g0)&&g0>0){b.box('#fbf5ea',hw*2+.36,.62,.06,0,y-.32,-(g0-.18))}
  /* masa ayakları */
  for(let q=Math.ceil((s0-g0)/13)*13+g0+.9;q<s1;q+=13)if(q<g1-.5)for(const k of[-1,1]){b.add(CY,'#7a4a25',k*(hw-.3),y-2.6,-q,[0,0,0],[.3,4,.3]);b.add(SM,'#8d5a35',k*(hw-.3),y-1.2,-q,[0,0,0],[.42,.3,.42]);b.add(SM,'#8d5a35',k*(hw-.3),y-3.4,-q,[0,0,0],[.38,.26,.38])}
  for(const q of[g1-.6])if(inC(q)&&g1<415)for(const k of[-1,1])b.add(CY,'#7a4a25',k*(hw-.3),y-2.6,-q,[0,0,0],[.3,4,.3])}
 /* kilim ve parke */
 b.box('#b5483a',9,.04,20,0,-4.56,-(a+10));for(let i=0;i<6;i++)b.box(i%2?'#f2c35c':'#2f5f8f',9.02,.05,.5,0,-4.55,-(a+1.7+i*3.3));for(const k of[-1,1])b.box('#f2c35c',.4,.05,20,k*4.2,-4.55,-(a+10));
 for(let q=a;q<a+20;q+=1)b.box(q%2?'#a46a3c':'#ad7444',.05,.02,1,rr(-14,14),-4.585,-q);
 /* duvarlar */
 for(const k of[-1,1]){b.box('#f2c6a0',.6,26,20,k*16,8,-(a+10));for(let q=a+.75;q<a+20;q+=1.5)b.box('#e8b48b',.62,26,.35,k*16,8,-q);b.box('#6b3d22',.7,.9,20,k*15.9,-4.1,-(a+10));b.box('#fbf5ea',.7,.5,20,k*15.9,9.2,-(a+10))}
 /* pencere (sağ), resim ve vitrin (sol) */
 if(a%40===0){const z=-(a+10),X=15.6;b.box('#ffffff',.4,6.4,5.4,X,3.4,z);b.box('#9fd3ee',.42,5.6,4.6,X,3.4,z);b.box('#ffffff',.44,5.6,.25,X,3.4,z);b.box('#ffffff',.44,.25,4.6,X,3.4,z);for(const q of[-1,1]){b.box('#c9302c',.3,7.4,1.6,X-.35,3.2,z+q*3);for(let i=0;i<3;i++)b.box('#a3241f',.32,7.4,.18,X-.37,3.2,z+q*3-.55+i*.55)}b.box('#d4a64a',.5,.3,8,X-.45,7.1,z)}
 if(a%40===20){const z=-(a+10),X=-15.6;b.box('#c9952f',.3,3.6,4.6,X,4.4,z);b.box(pick(['#79ab48','#8fc7e8','#e08c66']),.34,3,4,X,4.4,z);b.add(PY,'#f2f2f2',X+.2,4.6,z,[0,0,1.57],[1.1,.3,1.6]);b.add(SM,'#ffd84a',X+.2,5.4,z+1.1,[0,0,0],[.04,.35,.35])}
 if(a%60===0){const z=-(a+4),X=-12.6;b.box('#7a4a25',3,9.5,6,X,.15,z);for(const q of[-1.4,1.4]){b.box('#cfe6ee',.1,4.6,2.5,X+1.52,1.6,z+q);for(let i=0;i<3;i++)b.add(CY,'#ffffff',X+1.2,.4+i*1.4,z+q,[0,0,1.57],[.5,.06,.5])}b.box('#5c3322',3.4,.5,6.4,X,5.1,z)}
 /* sandalyeler */
 for(let q=a+2;q<a+20;q+=9){for(const k of[-1,1]){const s2=q+(k>0?4.5:0);if(k>0&&s2<30)continue;if(k<0&&s2>CHASE-12)continue;const X=k*(W+1.6),z=-s2;b.box('#7a4a25',2.3,.24,2.3,X,-1.2,z);b.box('#c9302c',2.1,.18,2.1,X,-1,z);for(const u of[-1,1])for(const v of[-1,1])b.box('#6b3d22',.2,3.4,.2,X+u*1,-2.9,z+v*1);for(const v of[-1,1])b.box('#6b3d22',.22,4.3,.22,X+k*1,1.1,z+v*1);for(const h of[.6,1.6,2.6])b.box('#8d5a35',.18,.32,2.2,X+k*1,h,z);b.add(SM,'#8d5a35',X+k*1,3.3,z+1,[0,0,0],[.2,.2,.2]);b.add(SM,'#8d5a35',X+k*1,3.3,z-1,[0,0,0],[.2,.2,.2])}}
 scene.add(b.mesh(true,true))}
/* baklava kuleleri */
for(const[s0,s1,x,hw,h]of raf){const b=new B(.03),L=s1-s0,m=-(s0+s1)/2,n=Math.round(h/.42);for(let i=0;i<n;i++){const y=i*h/n;b.add(BX,'#b5773a',x,y+h/n*.3,m,[0,0,0],[hw*2+.06,h/n*.6,L+.06]);b.add(BX,'#e7a43c',x,y+h/n*.75,m,[0,0,0],[hw*2-.04,h/n*.42,L-.04])}
 b.nl(BX,'#d18a2e',x,h-.03,m,[0,0,0],[hw*2-.1,.06,L-.1]);for(let q=s0+.4;q<s1-.2;q+=.7)for(let i=-1;i<=1;i++)b.nl(K0,'#7fae45',x+i*hw*.6,h+.02,-q-(i&1)*.35,[0,0,0],[.07,.03,.07]);scene.add(b.mesh(true,true))}
/* örtü püskülleri: üstüne basınca örtü çekilir */
for(const c of cekDef){const b=new B(.02);b.box('#c9302c',W*2+.4,.05,.16,0,.02,-c);for(let i=0;i<14;i++){b.add(K0,'#ffd84a',-W+i*W/6.5,.07,-c,[0,0,0],[.11,.08,.11]);b.add(CN,'#c9302c',-W+i*W/6.5,-.22,-c,[Math.PI,0,0],[.07,.3,.07])}scene.add(b.mesh(false,false))}
}

if(LV===4){/* yayla: plato evleri, ladinler, yokuş, dere, kovanlar */
const yAt=s=>{let y=-99;for(const g of seg)if(s>=g[0]&&s<=g[1])y=Math.max(y,segY(g,s));return y},bY=s=>{let y=0;for(const q of[-6,-3,0,3,6]){const v=yAt(s+q);if(v>y)y=v}return y};
const ladin=(b,x,y,z,h)=>{b.add(CY,'#5c3a24',x,y+h*.12,z,[0,0,0],[.22,h*.25,.22]);for(let i=0;i<3;i++)b.add(CN,i%2?'#2f6b46':'#28603f',x,y+h*(.32+i*.22),z,[0,rr(0,3),0],[h*(.34-i*.08),h*.36,h*(.34-i*.08)])};
const ev=(b,x,y,z,k)=>{const h=2.6;b.box('#8f8a80',4.4,1,4.4,x,y+.5,z);b.box('#7a4a25',4.2,h,4.2,x,y+1+h/2,z);for(let i=0;i<6;i++)b.box('#5c3322',4.25,.06,4.25,x,y+1.2+i*.42,z);b.add(PY,pick(['#9aa3ad','#b5483a','#8a9bb0']),x,y+1+h+.9,z,[0,.785,0],[3.9,1.8,3.9]);b.box('#fff3df',.1,1,1,x-k*2.13,y+2.4,z-.9);b.box('#fff3df',.1,1,1,x-k*2.13,y+2.4,z+.9);b.box('#3a2a22',.1,1.6,.9,x-k*2.13,y+1.8,z)};
for(let a=-20;a<430;a+=20){const b=new B();
 for(const g of seg){if(g[6]){if(a<=g[0]&&g[0]<a+20){const m=(g[0]+g[1])/2,L=g[1]-g[0];b.add(CY,'#7a4a25',0,g[3]-.55,-m,[1.57,0,0],[.62,L+.3,.62]);for(const k of[-1,1]){b.add(CY,'#c9925a',0,g[3]-.55,-m+k*(L/2+.16),[1.57,0,0],[.56,.02,.56]);b.add(CY,'#8d5a35',0,g[3]-.55,-m+k*(L/2+.17),[1.57,0,0],[.25,.02,.25])}for(let i=0;i<3;i++)b.add(K0,'#6f9f42',(i-1)*.25,g[3]-.05,-m+(i-1)*L*.3,[0,0,0],[.18,.07,.16])}continue}const[g0,g1,hw]=g;const s0=Math.max(g0,a),s1=Math.min(g1,a+20);if(s1<=s0)continue;
  for(let s=s0;s<s1-.01;s+=1.6){const d=Math.min(1.6,s1-s),y=segY(g,s+d/2),m=-(s+d/2),z=y>4.5?0:g[5]!=null?1:2;
   b.box(['#8f8a80','#6f9f42','#7a5a3a'][z],hw*2,y+9,d+.02,0,(y-9)/2-.06,m);
   if(z===0)for(let i=0;i<4;i++)b.box(pick(['#cfc8b8','#c2bba9','#d8d2c3']),1.54,.12,d-.06,-2.4+i*1.6,y-.06,m);
   else if(z===1){b.box('#86c24f',hw*2,.12,d,0,y-.06,m);for(const k of[-.9,.9])b.box('#e9f3dc',.18,.13,d,k,y-.05,m)}
   else{b.box('#b98a55',2.4,.12,d,0,y-.06,m);for(const k of[-1,1])b.box('#7fbf4d',2,.13,d,k*2.2,y-.06,m)}}
  if(a<=g0&&g0<a+20&&g0>0)b.box('#5f8f35',hw*2,.18,.3,0,segY(g,g0)-.05,-(g0+.15));
  if(a<=g1&&g1<a+20&&g1<420)b.box('#5f8f35',hw*2,.18,.3,0,segY(g,g1)-.05,-(g1-.15))}
 for(let s=a;s<a+20;s+=2.5){const y=bY(s+1.25);for(const k of[-1,1]){b.box(s<60?'#7fae45':'#79ab48',26,y+9,2.52,k*(W+13.05),(y-9)/2+.35,-(s+1.25));if(s%5<1&&!(s>CHASE-20&&s<CHASE+4)){b.box('#7a4a25',.16,.9,.16,k*(W+.35),y+.75,-s);b.box('#8d5a35',.08,.12,5,k*(W+.35),y+.95,-(s+2.5));b.box('#8d5a35',.08,.12,5,k*(W+.35),y+.6,-(s+2.5))}}}
 for(let s=a;s<a+20;s+=5)for(const k of[-1,1]){const y=bY(s)+.35,z=-(s+rr(0,5));
  if(s<58&&rnd()<.55&&s>0)ev(b,k*rr(7.5,9),y,z,k);else{ladin(b,k*rr(5.5,8),y,z,rr(3.5,6));ladin(b,k*rr(9,14),y,z-2,rr(5,9))}
  for(let i=0;i<4;i++)b.add(K0,pick(['#ffffff','#ffd84a','#c78fe0','#ff8fb0']),k*rr(4,6.5),y+.08,-(s+rr(0,5)),[0,0,0],[.12,.06,.12]);
  if(s>238&&s<CHASE&&rnd()<.8){const X=k*rr(5,6.5);for(let i=0;i<2;i++){const c=pick(['#3f7fc0','#e7a020','#3f9c6f','#d63d3d']);b.box('#5c3322',1.1,.25,1.1,X,y+.12,z+i*1.6);b.box(c,1,.45,.9,X,y+.48,z+i*1.6);b.box('#fff3df',1.02,.06,.92,X,y+.72,z+i*1.6);b.box(c,1,.4,.9,X,y+.96,z+i*1.6);b.box('#5c3322',1.2,.12,1.1,X,y+1.22,z+i*1.6)}}
  if(s>kzS-2&&s<kzE&&rnd()<.35)b.add(SM,'#e8c25a',k*rr(4.5,6),y+.6,z,[0,0,0],[1.1,.8,1.1])}
 scene.add(b.mesh(true,true))}
for(const s of rampDef){const b=new B(.03),y=(()=>{for(const g of seg)if(s>=g[0]&&s<=g[1])return segY(g,s);return 0})();b.add(BX,'#a9713f',0,y+.25,-s+.9,[-.28,0,0],[W*2-.4,.16,2]);for(let i=0;i<5;i++)b.add(BX,'#8d5a35',0,y+.08+i*.1,-s+1.7-i*.4,[-.28,0,0],[W*2-.3,.04,.06]);for(const k of[-1,1])b.add(BX,'#d63d3d',k*(W-.3),y+.3,-s+.9,[-.28,0,0],[.12,.3,2]);scene.add(b.mesh(true,true))}
}

if(LV===5){/* düğün: köy meydanı, ampul sıraları, masalar, evler */
const sandG=(b,x,y,z,ry)=>{const c='#f4f3ee';b.add(BX,c,x,y+.45,z,[0,ry,0],[.5,.06,.5]);b.add(BX,c,x+Math.sin(ry)*.24,y+.75,z+Math.cos(ry)*.24,[-.15,ry,0],[.5,.55,.05]);for(const i of[-1,1])for(const j of[-1,1])b.add(BX,c,x+i*.2,y+.22,z+j*.2,[0,ry,0],[.05,.45,.05])};
const ev=(b,x,z,k)=>{const h=rr(2.6,3.6),w=rr(4,5);b.box(pick(['#fbf3e4','#f2e2c4','#eadbc8']),w,h,4,x,h/2,z);b.add(PY,pick(['#c9502f','#b5483a','#d2693f']),x,h+.9,z,[0,.785,0],[w*.82,1.8,3.4]);for(const q of[-1,1])b.box('#6fa8d6',.1,.9,.8,x-k*w/2,h*.55,z+q*1),b.box('#7a4a25',.12,1.02,.92,x-k*w/2+k*.01,h*.55,z+q*1);b.box('#7a4a25',.1,1.7,.9,x-k*w/2,.85,z)};
const cinar=(b,x,z,h)=>{b.add(CY,'#7a5a3a',x,h*.3,z,[0,0,0],[.25,h*.6,.25]);b.add(K2,'#5f9a3a',x,h*.72,z,[0,0,0],[h*.36,h*.3,h*.36]);b.add(K1,'#6fae45',x+h*.12,h*.85,z+.3,[0,0,0],[h*.25,h*.22,h*.25])};
for(let a=-20;a<420;a+=20){const b=new B();
 for(const g of seg){const[g0,g1,hw]=g;const s0=Math.max(g0,a),s1=Math.min(g1,a+20);if(s1<=s0)continue;
  for(let q=s0;q<s1-.01;q+=1.6){const d=Math.min(1.6,s1-q),m=-(q+d/2);
   b.box('#cdbb9c',hw*2,9,d+.02,0,-4.56,m);for(let i=0;i<4;i++)b.box(pick(['#d8c8aa','#cbb894','#e0d2b6']),1.54,.12,d-.06,-2.4+i*1.6,-.06,m);
   b.box('#c4303a',1.25,.13,d,0,-.05,m);for(const k of[-1,1])b.box('#e7b73c',.08,.14,d,k*.66,-.045,m)}
  if(a<=g0&&g0<a+20&&g0>0)b.box('#9a8668',hw*2,.18,.3,0,-.05,-(g0+.15));
  if(a<=g1&&g1<a+20&&g1<420)b.box('#9a8668',hw*2,.18,.3,0,-.05,-(g1-.15))}
 for(let q=a;q<a+20;q+=2.5)for(const k of[-1,1]){b.box('#88b85a',26,9,2.52,k*(W+13.05),-4.15,-(q+1.25));b.box('#a9946f',.5,.36,2.52,k*(W+.25),.18,-(q+1.25));if(rnd()<.6)b.add(K0,pick(['#e0306c','#ffd84a','#ffffff','#c78fe0']),k*(W+.25),.42,-(q+rr(0,2.5)),[0,0,0],[.16,.12,.16])}
 for(let q=a;q<a+20;q+=10){const z=-q;
  for(const k of[-1,1]){b.add(CY,'#3a2a22',k*(W+.7),2.6,z,[0,0,0],[.08,5.2,.08]);if((q/10)%2===0){for(let i=0;i<3;i++)b.add(K1,pick(['#e0306c','#ffd84a','#6fb8e8','#ffffff']),k*(W+.7)+rr(-.3,.3),5.4+rr(0,.4),z+rr(-.3,.3),[0,0,0],[.26,.32,.26])}}
  const X=W+.7;for(let i=0;i<=14;i++){const x=-X+i*X/7,y=4.3-.7*(1-(x/X)**2);b.add(K0,pick(['#fff3a0','#ffd84a','#ff9a6a','#fffbe6']),x,y-.12,z,[0,0,0],[.11,.14,.11]);if(i<14){const x2=-X+(i+1)*X/7,y2=4.3-.7*(1-(x2/X)**2);b.add(BX,'#3a2a22',(x+x2)/2,(y+y2)/2,z,[0,0,Math.atan2(y2-y,x2-x)],[X/7+.02,.03,.03])}}
  const Z=z-5;for(let i=0;i<=10;i++){const x=-X+i*X/5,y=5.2-.5*(1-(x/X)**2);if(i<10)b.add(CN,i%2?'#ffffff':'#d63d3d',x+X/10,y-.3,Z,[3.14,0,0],[.22,.45,.05])}}
 for(let q=a;q<a+20;q+=6.5)for(const k of[-1,1]){const x=k*5.9,z=-(q+3.2);b.box('#ffffff',1.3,.08,5.4,x,.82,z);b.box('#f3e9dd',1.34,.5,5.44,x,.55,z);for(let i=0;i<5;i++){b.add(CY,'#ffffff',x+rr(-.3,.3),.88,z-2.2+i*1.1,[0,0,0],[.19,.03,.19]);b.add(CY,pick(['#d63d3d','#ffd84a','#6fb8e8']),x+rr(-.4,.4),.98,z-2+i*1.1,[0,0,0],[.05,.16,.05])}for(const j of[-1,1])for(let i=0;i<2;i++)sandG(b,x+j*.95,0,z-1.3+i*2.6,j<0?1.57:-1.57)}
 for(let q=a;q<a+20;q+=10)for(const k of[-1,1]){if(rnd()<.6)ev(b,k*rr(11,13),-(q+rr(0,6)),k);else cinar(b,k*rr(9,12),-(q+rr(0,8)),rr(4,6))}
 scene.add(b.mesh(true,true))}
/* sahne: davul zurna kürsüsü */
{const b=new B();b.box('#7a4a25',3.4,.6,2.4,-6.6,.3,-24);b.box('#c4303a',3.5,.08,2.5,-6.6,.62,-24);b.box('#d63d3d',.1,2.2,2.4,-8.3,1.7,-24);for(let i=0;i<6;i++)b.add(K0,pick(['#ffd84a','#fffbe6']),-8.2,2.9,-22.9-i*.45,[0,0,0],[.1,.12,.1]);scene.add(b.mesh(true,true))}
}
/* bitiş kapısı */
{const b=new B();for(const k of[-1,1]){b.box('#f6dfba',1.5,6,2,k*3.4,3,-END);b.add(PY,'#c9502f',k*3.4,6.6,-END,[0,.785,0],[1.4,1.4,1.4])}b.box('#f6dfba',6,1.5,1.6,0,5.2,-END);for(let i=0;i<8;i++)for(let j=0;j<3;j++)b.box((i+j)%2?'#2a1830':'#ffffff',.72,.05,.5,-2.52+i*.72,.01,-END-.9-j*.5);for(let i=0;i<9;i++)b.box(['#d63d3d','#f4d03f','#1f8f8a'][i%3],.45,.6,.08,-2.2+i*.55,4.2,-END+.9,[0,0,.785]);scene.add(b.mesh(true,true))}
const water=new T.Mesh(new T.PlaneGeometry(300,620),new T.MeshLambertMaterial({color:'#2f9dbb'}));water.rotation.x=-Math.PI/2;water.position.set(0,-4.6,-190);scene.add(water);
const far=new T.Group();{const b=new B();for(let i=0;i<30;i++){const a=i/30*6.283,h=rr(16,34);b.add(CN,pick(['#8fb9c4','#9cc4cb','#85aebd']),Math.cos(a)*120,h/2-9,Math.sin(a)*120,[0,rr(0,3),0],[22,h,22]);}const m=new T.Mesh(b.geo(),new T.MeshBasicMaterial({vertexColors:true,fog:false}));far.add(m);
 const c=new B();for(let i=0;i<12;i++){const a=rr(0,6.28),y=rr(32,50);for(let j=0;j<3;j++)c.add(SP1,'#ffffff',Math.cos(a+j*.07)*110,y+(j==1?2:0),Math.sin(a+j*.07)*110,[0,0,0],[8,3.4,5])}far.add(new T.Mesh(c.geo(),new T.MeshBasicMaterial({color:'#fff',fog:false})))}scene.add(far);

if(LV===3){water.material.color.set('#b07a48');far.visible=false}
/* ---------- nesneler ---------- */
const put=(o,x,y,s)=>{o.position.set(x,y,-s);scene.add(o);return o};
const crateGeo=(()=>{const b=new B();b.box('#c98743',1,1,1,0,0,0);for(const k of[-1,1])for(const j of[-1,1]){b.box('#8a5426',1.08,.16,.16,0,k*.46,j*.46);b.box('#8a5426',.16,1.08,.16,k*.46,0,j*.46);b.box('#8a5426',.16,.16,1.08,k*.46,j*.46,0)}for(const k of[-1,1]){b.box('#a96a32',.14,1.15,.04,0,0,k*.51,[0,0,.785]);b.box('#a96a32',.04,1.15,.14,k*.51,0,0,[.785,0,0])}return b.geo()})();
const jugGeo=(()=>{const b=new B();b.add(SM,'#d97a45',0,-.12,0,[0,0,0],[.5,.44,.5]);b.add(CY,'#d97a45',0,.3,0,[0,0,0],[.2,.3,.2]);b.add(CY,'#b85c2e',0,.47,0,[0,0,0],[.3,.1,.3]);b.add(CY,'#fff3df',0,-.06,0,[0,0,0],[.505,.1,.505]);b.add(CY,'#1f8f8a',0,-.2,0,[0,0,0],[.5,.06,.5]);b.add(CY,'#b85c2e',0,-.5,0,[0,0,0],[.28,.08,.28]);return b.geo()})();

const plateGeo=(()=>{const b=new B();for(let i=0;i<6;i++){const y=-.42+i*.17,ox=Math.sin(i*1.9)*.05;b.add(CY,'#fbfaf5',ox,y,0,[0,0,0],[.5,.11,.5]);b.add(CY,'#3f6fb5',ox,y+.03,0,[0,0,0],[.505,.025,.505])}b.add(CY,'#3f6fb5',.02,.46,0,[0,0,0],[.38,.01,.38]);b.add(CY,'#fbfaf5',.02,.47,0,[0,0,0],[.3,.01,.3]);return b.geo()})();
const catGeo=(()=>{const b=new B(),O='#f0a23a',D2='#c9701e',KR='#fff1dc';b.add(SM,O,0,.52,.05,[0,0,0],[.34,.31,.55]);for(const z of[-.18,.08,.32])b.add(SM,D2,0,.58,z,[0,0,0],[.345,.28,.06]);b.add(SM,KR,0,.4,-.1,[0,0,0],[.24,.2,.3]);
 b.add(SM,O,0,.98,-.46,[0,0,0],[.3,.27,.27]);b.add(SM,KR,0,.9,-.68,[0,0,0],[.15,.1,.08]);b.add(SM,'#ee8f9a',0,.95,-.74,[0,0,0],[.045,.03,.03]);for(const k of[-1,1]){b.add(CN,O,k*.16,1.22,-.42,[0,0,-k*.25],[.11,.22,.08]);b.add(CN,'#ee8f9a',k*.16,1.2,-.47,[0,0,-k*.25],[.06,.14,.03]);b.add(SM,'#ffffff',k*.11,1.03,-.68,[0,0,0],[.07,.085,.04]);b.add(SM,'#2a1830',k*.11,1.03,-.715,[0,0,0],[.03,.07,.02]);b.add(BX,'#2a1830',k*.25,.9,-.7,[0,k*.3,0],[.22,.012,.012])}
 for(const[x,z]of[[-.16,-.3],[.16,-.3],[-.16,.35],[.16,.35]]){b.add(CY,O,x,.17,z,[0,0,0],[.08,.34,.08]);b.add(SM,KR,x,.03,z-.03,[0,0,0],[.09,.05,.11])}for(let i=0;i<7;i++){const u=i/6;b.add(SM,i>4?D2:O,0,.55+u*.8,.58+Math.sin(u*2.4)*.26,[0,0,0],[.075,.075,.075])}return b.geo()})();
const trayGeo=(()=>{const b=new B(),Y='#c9952f';b.box(Y,1,.08,1.5,0,1,-.35);b.box(Y,1,.08,1.5,0,.45,-.35);for(const u of[-1,1])for(const v of[-1,1])b.box('#a3781f',.07,.95,.07,u*.45,.55,-.35+v*.7);for(const u of[-1,1])for(const v of[-1,1])b.add(CY,'#33303f',u*.45,.1,-.35+v*.7,[0,0,1.57],[.1,.06,.1]);
 for(const[x,z]of[[-.25,-.75],[.25,-.75],[-.25,-.25],[.25,-.25],[-.25,.25],[.25,.25]]){b.add(CY,'#ffffff',x,1.05,z-.35+.35,[0,0,0],[.15,.02,.15]);b.add(CY,'#b8321f',x,1.16,z,[0,0,0],[.07,.2,.07]);b.add(CY,'#e9f4f7',x,1.3,z,[0,0,0],[.085,.1,.085])}for(let i=0;i<5;i++)b.add(K0,'#ffffff',rr(-.3,.3),.55,-.35+rr(-.6,.6),[0,0,0],[.12,.06,.12]);return b.geo()})();
const potGeo=(()=>{const b=new B(),M2='#c7ccd3';b.add(CY,M2,0,.3,0,[0,0,0],[.6,.55,.6]);b.add(SM,M2,0,.57,0,[0,0,0],[.6,.14,.6]);b.add(CY,M2,.62,.5,0,[0,0,-.9],[.07,.5,.07]);b.add(BX,'#3a2a22',-.66,.45,0,[0,0,0],[.12,.4,.12]);
 b.add(SM,'#ffffff',0,.86,0,[0,0,0],[.33,.27,.33]);for(const a of[0,2.1,4.2])b.add(SM,'#e0452c',Math.cos(a)*.31,.88,Math.sin(a)*.31,[0,-a,0],[.03,.07,.07]);b.add(SM,'#e0452c',0,1.14,0,[0,0,0],[.07,.07,.07]);b.add(CY,'#ffffff',.36,.86,0,[0,0,-1.1],[.045,.25,.045]);return b.geo()})();
const minGeo=(()=>{const b=new B();b.add(SM,'#c9302c',0,.45,0,[0,0,0],[.98,.42,.98]);for(const z of[-.45,0,.45])b.add(SM,'#ffd84a',0,.47,z,[0,0,0],[.99,.4,.07]);for(const z of[-.22,.22])b.add(SM,'#2f5f8f',0,.47,z,[0,0,0],[.995,.39,.05]);for(const u of[-1,1])for(const v of[-1,1])b.add(SM,'#ffd84a',u*.75,.45,v*.75,[0,0,0],[.12,.12,.12]);return b.geo()})();

const woodGeo=(()=>{const b=new B();b.box('#7a4a25',1,1,.9,0,0,0);for(let i=0;i<3;i++)for(let j=0;j<3;j++){b.add(CY,'#c9925a',-.33+i*.33,-.33+j*.33,-.46,[1.57,0,0],[.15,.02,.15]);b.add(CY,'#8d5a35',-.33+i*.33,-.33+j*.33,-.455,[1.57,0,0],[.06,.02,.06])}for(const k of[-1,1])b.box('#5c3322',1.04,.12,.94,0,k*.3,0);return b.geo()})();
const henGeo=(()=>{const b=new B();b.add(SM,'#fffaf0',0,.48,.05,[0,0,0],[.3,.3,.38]);b.add(SM,'#fffaf0',0,.7,.38,[.6,0,0],[.12,.25,.08]);b.add(SM,'#fffaf0',0,.9,-.25,[0,0,0],[.19,.2,.19]);b.add(CN,'#f0a020',0,.88,-.47,[-1.57,0,0],[.06,.14,.06]);b.add(SM,'#e0302c',0,1.1,-.24,[0,0,0],[.04,.08,.12]);b.add(SM,'#e0302c',0,.77,-.4,[0,0,0],[.04,.07,.04]);for(const k of[-1,1]){b.add(SM,'#222',k*.1,.95,-.38,[0,0,0],[.035,.045,.03]);b.add(SM,'#efe6d6',k*.27,.5,.05,[0,0,0],[.06,.18,.28]);b.box('#f0a020',.05,.3,.05,k*.1,.15,0);b.box('#f0a020',.14,.04,.2,k*.1,.02,-.05)}return b.geo()})();
const cowGeo=(()=>{const b=new B(),K='#2a2530',Y='#fffdf7';b.add(SM,Y,0,1.05,-.35,[0,0,0],[.55,.5,.95]);for(const[x,y,z,q]of[[.3,1.25,-.6,.32],[-.35,1.1,-.1,.3],[.25,1,.2,.25],[-.2,1.3,-.9,.22]])b.add(SM,K,x,y,z,[0,0,0],[q*1.75,q,q*1.2]);b.add(SM,'#f2a7b5',0,.6,-.15,[0,0,0],[.22,.15,.2]);
 for(const[x,z]of[[-.3,-.95],[.3,-.95],[-.3,.25],[.3,.25]]){b.add(CY,Y,x,.38,z,[0,0,0],[.11,.7,.11]);b.add(CY,K,x,.06,z,[0,0,0],[.12,.12,.12])}
 b.add(SM,Y,0,1.35,.65,[0,0,0],[.3,.32,.36]);b.add(SM,'#f2a7b5',0,1.2,.95,[0,0,0],[.24,.17,.12]);for(const k of[-1,1]){b.add(SM,K,k*.12,1.48,.92,[0,0,0],[.06,.07,.03]);b.add(CN,'#f3e6c2',k*.2,1.72,.6,[0,0,-k*.6],[.06,.2,.06]);b.add(SM,Y,k*.36,1.45,.58,[0,0,-k*.4],[.15,.06,.09]);b.add(SM,'#1d1a17',k*.05,1.18,1.05,[0,0,0],[.025,.03,.02])}b.add(CY,'#ffc531',0,.95,.75,[0,0,0],[.1,.16,.1]);b.add(CY,K,0,1,-1.25,[.4,0,0],[.04,.5,.04]);return b.geo()})();
const rockGeo=(()=>{const b=new B();b.add(K0,'#8f8a86',0,.35,0,[0,.4,0],[.75,.5,.62]);b.add(K0,'#a39f9a',.25,.55,-.1,[.3,0,0],[.42,.35,.4]);b.add(K0,'#6f9f42',-.2,.72,.05,[0,0,0],[.3,.1,.28]);b.add(K0,'#7e7974',-.45,.2,.2,[0,0,0],[.35,.25,.3]);return b.geo()})();
const hayGeo=(()=>{const b=new B();b.add(SM,'#e8c25a',0,.3,0,[0,0,0],[.95,.75,.95]);b.add(SM,'#d4aa45',0,.62,0,[0,0,0],[.6,.35,.6]);for(let i=0;i<14;i++){const a=i/14*6.283;b.add(BX,'#f0d27a',Math.cos(a)*.8,.4,Math.sin(a)*.8,[0,-a,.8],[.04,.4,.04])}return b.geo()})();

const giftGeo=['#ff8fb0','#6fb8e8','#ffd84a'].map((c,v)=>{const b=new B(),rb=['#d63d3d','#ffffff','#2f7f5f'][v];b.box(c,.96,.9,.9,0,-.05,0);b.box(rb,.98,.92,.18,0,-.05,0);b.box(rb,.18,.92,.92,0,-.05,0);for(const k of[-1,1])b.add(SM,rb,k*.16,.48,0,[0,0,k*.7],[.18,.1,.09]);b.add(SM,rb,0,.45,0,[0,0,0],[.08,.07,.08]);return b.geo()});
const chairGeo=(()=>{const b=new B(),c='#f4f3ee';for(let i=0;i<3;i++){const y=.44+i*.12;b.add(BX,c,0,y,0,[0,0,0],[.85,.06,.8]);b.add(BX,c,0,y+.36,.38,[-.18,0,0],[.85,.62,.06])}for(const i of[-1,1])for(const j of[-1,1])b.add(BX,c,i*.38,.22,j*.36,[j*.08,0,-i*.08],[.06,.46,.06]);b.add(BX,'#e8e6df',.1,.2,-.5,[0,.4,1.4],[.85,.06,.8]);return b.geo()})();
const crates=crateDef.map(([x,y,s,kd])=>{const m=new T.Mesh(kd?jugGeo:LV===3?plateGeo:LV===4?woodGeo:LV===5?giftGeo[Math.abs(Math.round(x*7+s*3))%3]:crateGeo,MAT);m.castShadow=m.receiveShadow=true;put(m,x,y+.54,s);return{x,y,y0:y,s,m,kd,on:true,vy:0,pop:0}});
const gooseGeo=(()=>{const b=new B();b.add(SP,'#fffdf5',0,.5,0,[0,0,0],[.36,.34,.52]);b.add(CN,'#fffdf5',0,.66,.5,[1.1,0,0],[.2,.5,.2]);b.add(CY,'#fffdf5',0,.95,-.36,[-.15,0,0],[.11,.75,.11]);b.add(SP,'#fffdf5',0,1.35,-.42,[0,0,0],[.19,.18,.21]);b.add(CN,'#f08a24',0,1.31,-.7,[-1.57,0,0],[.1,.34,.1]);for(const k of[-1,1]){b.add(SP,'#222',k*.14,1.42,-.54,[0,0,0],[.045,.06,.045]);b.box('#222',.16,.04,.05,k*.12,1.52,-.56,[0,0,k*.5]);b.add(SP,'#e3e6e4',k*.34,.56,.06,[0,0,0],[.09,.22,.38]);b.box('#f08a24',.07,.25,.07,k*.15,.12,0);b.box('#f08a24',.18,.05,.26,k*.15,.03,-.07)}return b.geo()})();
const carGeo=(()=>{const b=new B();b.box('#2f7fb5',1,.5,1.5,0,.75,-.35);b.box('#245f8a',1.1,.1,1.6,0,1,-.35);for(const k of[-1,1]){b.add(CY,'#33303f',k*.56,.36,-.45,[0,0,1.57],[.36,.12,.36]);b.add(CY,'#f4d03f',k*.62,.36,-.45,[0,0,1.57],[.14,.06,.14]);b.box('#7a4a25',.08,.08,.8,k*.36,.85,.65)}for(let i=0;i<22;i++)b.add(SP1,pick(['#f08a24','#f59a30','#e87a1a']),rr(-.38,.38),1.1+rr(0,.3),-.35+rr(-.6,.6),[0,0,0],[.19,.19,.19]);
 b.add(CY,'#4a5573',0,.4,1.25,[0,0,0],[.27,.8,.24]);b.add(SM,'#ffffff',0,1.1,1.22,[0,0,0],[.38,.45,.32]);b.add(SM,'#f0b184',0,1.8,1.2,[0,0,0],[.29,.31,.29]);b.add(SM,'#3a2a22',0,1.95,1.27,[0,0,0],[.31,.22,.3]);b.box('#3a2a22',.34,.08,.08,0,1.7,.92);for(const k of[-1,1]){b.add(SM,'#ffffff',k*.36,1.15,.95,[1.2,0,0],[.1,.3,.1]);b.add(SM,'#222',k*.1,1.84,.92,[0,0,0],[.04,.05,.03])}return b.geo()})();
const geese=geeseDef.map(([x,s,y,a,cart],i)=>{const m=new T.Mesh(cart?(LV===3?trayGeo:LV===4?cowGeo:carGeo):(LV===3?catGeo:LV===4?henGeo:gooseGeo),MAT);m.castShadow=true;put(m,x,y,s);return{x,x0:x,y,s,a,m,cart,ph:i*1.3,on:true,fly:0}});
const thornGeo=(()=>{const b=new B();b.add(SP1,'#4c7a3a',0,.4,0,[0,0,0],[.75,.5,.6]);for(let i=0;i<22;i++){const a=rr(0,6.28),e=rr(.1,1.3),c=Math.cos(e);b.add(CN,i%3?'#f3e6c2':'#e06a8f',Math.cos(a)*c*.75,.4+Math.sin(e)*.5,Math.sin(a)*c*.62,[Math.sin(a)*(1.57-e),0,-Math.cos(a)*(1.57-e)],[.07,.45,.07])}return b.geo()})();
const thorns=thornDef.map(([x,s,y])=>{const m=new T.Mesh(LV===3?potGeo:LV===4?rockGeo:LV===5?chairGeo:thornGeo,MAT);m.castShadow=true;put(m,x,y,s);if(LV<3)m.scale.set(1.25,1,1.1);return{x,s,y,m,on:true}});
const drumGeo=(()=>{const b=new B();b.add(CY,'#c93b32',0,.4,0,[0,0,0],[.85,.7,.85]);b.add(CY,'#fff3d6',0,.78,0,[0,0,0],[.82,.08,.82]);for(const y of[.08,.72])b.add(CY,'#e7a020',0,y,0,[0,0,0],[.92,.12,.92]);for(let i=0;i<12;i++){const a=i/12*6.283;b.box('#fff3d6',.05,.66,.05,Math.cos(a)*.87,.4,Math.sin(a)*.87,[0,-a,i%2?.0:.0])}return b.geo()})();
const drums=drumDef.map(([x,s,y])=>{const m=new T.Mesh(LV===3?minGeo:LV===4?hayGeo:drumGeo,MAT);m.castShadow=true;put(m,x,y,s);return{x,s,y,m,t:0}});
const nazars=nazarDef.map(([x,s,y])=>{const b=new B();b.add(CY,'#1746a8',0,0,0,[1.57,0,0],[.5,.14,.5]);b.add(CY,'#ffffff',0,0,0,[1.57,0,0],[.35,.18,.35]);b.add(CY,'#58b8ee',0,0,0,[1.57,0,0],[.24,.22,.24]);b.add(CY,'#101828',0,0,0,[1.57,0,0],[.11,.26,.11]);const m=b.mesh();put(m,x,y+1,s);return{x,s,y,m,on:true}});
const bells=bellDef.map(([x,s,y])=>{const b=new B();b.box('#7a4a25',.18,2.6,.18,-.6,1.3,0);b.box('#7a4a25',.18,2.6,.18,.6,1.3,0);b.box('#8d5a35',1.6,.2,.26,0,2.6,0);const g=new T.Group();g.add(b.mesh());const c=new B();c.add(new T.CylinderGeometry(.16,.42,.6,14),'#f0b429',0,-.45,0);c.add(SP,'#f0b429',0,-.16,0,[0,0,0],[.17,.14,.17]);c.add(SP,'#8a5a12',0,-.8,0,[0,0,0],[.1,.1,.1]);const bell=c.mesh();bell.position.y=2.5;bell.scale.setScalar(1.35);g.add(bell);put(g,x,y,s);if(x===0)g.scale.set(4.4,1.75,1.5);if(x===0)bell.scale.set(1.35/2.5,1.35,1.35);return{x,s,y,bell,on:false,t:0}});
for(const p of plats){const b=new B();if(LV===4){for(const q of[-1.05,-.35,.35,1.05]){b.add(CY,'#7a4a25',q,-.2,0,[1.57,0,0],[.36,4.1,.36]);b.add(CY,'#c9925a',q,-.2,-2.06,[1.57,0,0],[.3,.02,.3])}b.box('#5c3322',2.9,.12,.2,0,.05,-1.4);b.box('#5c3322',2.9,.12,.2,0,.05,1.4)}else if(LV===3){b.add(CY,'#a85d2e',0,-.16,0,[0,0,0],[1.6,.1,2.1]);b.add(CY,'#d0873f',0,-.1,0,[0,0,0],[1.5,.1,2]);b.add(CY,'#e9a65a',0,-.045,0,[0,0,0],[1.05,.02,1.4]);for(let i=0;i<12;i++){const a=i/12*6.283;b.add(K0,'#a85d2e',Math.cos(a)*1.25,-.04,Math.sin(a)*1.68,[0,0,0],[.09,.03,.09])}}else for(let i=0;i<5;i++)b.box(i%2?'#b67a42':'#c98d52',2.8,.25,.76,0,-.13,-1.6+i*.8);if(LV<3)for(const k of[-1,1])b.box('#d63d3d',.16,.34,4.1,k*1.4,-.13,0);p.m=b.mesh(true,true);put(p.m,0,0,p.s)}
const simitGeo=(()=>{const b=new B();b.add(new T.TorusGeometry(.3,.115,7,16),'#d98324');for(let i=0;i<16;i++){const a=i/16*6.283;b.add(SP1,'#ffeec2',Math.cos(a)*(.3+(i%2?.05:-.05)),Math.sin(a)*(.3+(i%2?.05:-.05)),i%4<2?.1:-.1,[0,0,0],[.03,.04,.03])}return b.geo()})();
const simI=new T.InstancedMesh(simitGeo,MAT,simitDef.length);simI.frustumCulled=false;scene.add(simI);const simits=simitDef.map(([x,y,s,,p])=>({x,y,s,p,on:true,f:0}));if(LV===4)for(const o of simits)if(rampDef.some(q=>o.s>q+1&&o.s<q+9))o.kz=true;

/* peynir */
const cheese=new T.Group(),CR=2.7;if(LV===1){const b=new B();b.add(new T.CylinderGeometry(CR,CR,2.6,30),'#f6c431',0,0,0,[0,0,1.57]);for(const k of[-1,1]){b.add(new T.CylinderGeometry(CR*.9,CR*.9,.1,30),'#ffdf72',k*1.32,0,0,[0,0,1.57]);for(const[y,z,r]of[[1.2,.6,.42],[-.8,1.1,.5],[-1,-1,.34],[.7,-1.3,.46],[0,0,.3]])b.add(new T.CylinderGeometry(r,r,.12,12),'#d99a17',k*1.37,y,z,[0,0,1.57])}for(let i=0;i<11;i++){const a=i/11*6.283;b.add(SP1,'#d99a17',(i%3-1)*.75,Math.cos(a)*CR,Math.sin(a)*CR,[a,0,0],[.38,.09,.38])}cheese.add(b.mesh());}cheese.visible=false;scene.add(cheese);
/* sofralar */
const tabs=tabDef.map(([x,s,hi],i)=>{const b=new B(.028),hw=hi?(LV===3?1.2:1.3):2.95,hd=hi?(LV===3?1.15:.85):.7,h=hi?1.05:.42;if(LV===5){if(hi){b.box('#2a2a33',1.5,2.2,1.1,0,1.1,0);for(const y of[.55,1.45])b.add(CY,'#4a4a55',0,y,.56,[1.57,0,0],[.42,.04,.42]),b.add(CY,'#15151a',0,y,.58,[1.57,0,0],[.2,.04,.2]);b.box('#c4303a',1.52,.1,1.12,0,2.2,0);b.add(K0,'#ffd84a',.5,2.35,0,[0,0,0],[.14,.16,.14])}else{b.box('#8d5a35',5.9,.12,.9,0,.42,0);b.box('#c4303a',5.7,.12,.8,0,.52,0);for(const k of[-2.6,0,2.6])for(const j of[-1,1])b.box('#5c3322',.12,.42,.12,k,.21,j*.35)}const m=b.mesh(true,true);put(m,x,0,s);return{x,s,hi,hw:hi?.85:2.95,hd:hi?.6:.5,h:hi?2.2:.62,m,on:true}}if(LV===4){if(hi){b.add(CY,'#e8c25a',0,1.05,0,[0,0,1.57],[1.05,2.3,1.05]);for(const k of[-1,1]){b.add(CY,'#d4aa45',k*1.16,1.05,0,[0,0,1.57],[.98,.03,.98]);b.add(CY,'#c9952f',k*1.17,1.05,0,[0,0,1.57],[.5,.03,.5])}for(const q of[-.5,.5])b.add(CY,'#d63d3d',q,1.05,0,[0,0,1.57],[1.07,.08,1.07])}else{b.add(CY,'#7a4a25',0,.3,0,[0,0,1.57],[.3,5.9,.3]);for(const k of[-1,1])b.add(CY,'#c9925a',k*2.96,.3,0,[0,0,1.57],[.27,.02,.27]);for(let j=0;j<5;j++)b.add(K0,'#6f9f42',-2.2+j*1.1,.55,0,[0,0,0],[.2,.08,.18])}const m=b.mesh(true,true);put(m,x,0,s);return{x,s,hi,hw:hi?1.2:2.95,hd:hi?1.1:.5,h:hi?2.1:.55,m,on:true}}if(LV===3){if(hi){b.add(CY,'#c7ccd3',0,.95,0,[0,0,0],[1.15,1.9,1.15]);b.add(CY,'#aeb5be',0,1.92,0,[0,0,0],[1.2,.1,1.2]);b.add(SM,'#3a2a22',0,2.05,0,[0,0,0],[.2,.14,.2]);for(const k of[-1,1])b.add(BX,'#3a2a22',k*1.25,1.55,0,[0,0,0],[.3,.14,.5]);b.add(CY,'#c9302c',0,.95,0,[0,0,0],[1.16,.25,1.16])}else{b.box('#c9302c',5.9,.16,1.4,0,.08,0);for(const x of[-2.2,-1.1,0,1.1,2.2])b.box('#ffffff',.18,.17,1.42,x,.08,0);for(let j=0;j<7;j++){const X=-2.5+j*.83;b.add(CY,'#ffffff',X,.18,0,[0,0,0],[.36,.06,.36]);b.add(CY,'#3f6fb5',X,.185,0,[0,0,0],[.365,.02,.365]);if(j%2)for(const[aa,dd]of[[-.12,0],[.12,0],[0,.12]])b.add(SM,'#5f8f35',X+aa,.29,dd,[0,.4,0],[.17,.07,.08]);else b.add(PY,'#d99a3c',X,.32,0,[0,.5,0],[.22,.18,.22])}}const m=b.mesh(true,true);put(m,x,0,s);return{x,s,hi,hw,hd,h:hi?2.05:.55,m,on:true}}const cic=(X,Y,Z,v)=>{for(let j=0;j<5;j++){const a=j*1.257;b.nl(SM,'#ff8fb0',X+Math.cos(a)*.07,Y+(v?Math.sin(a)*.07:0),Z+(v?0:Math.sin(a)*.07),[0,0,0],[.05,v?.05:.02,v?.02:.05])}b.nl(SM,'#ffd84a',X,Y,Z,[0,0,0],[.035,.035,.035])};
 b.add(BX,'#fffaf0',0,h/2,0,[0,0,0],[hw*2,h,hd*2]);for(const z of[-1,1]){for(let j=0;j<hw*2/.36;j++)b.nl(SM,'#ee3f5c',-hw+.18+j*.36,.06,z*hd,[0,0,0],[.17,.09,.03]);for(let j=0;j<Math.floor(hw*2/.6);j++)cic(-hw+.35+j*.6,h*.62,z*(hd+.015),1)}
 const tabak=(X,Z,k)=>{b.add(CY,'#ffffff',X,h+.04,Z,[0,0,0],[.33,.05,.33]);if(k===0)for(const[a,c,d]of[[-.1,.13,-.08],[.1,.13,-.08],[0,.13,.1],[0,.25,0]])b.add(SM,'#5f8f35',X+a,h+c,Z+d,[0,.4,0],[.18,.075,.085]);else if(k===1)for(const[a,c,d]of[[-.11,.12,0],[.11,.12,0],[0,.24,0]])b.add(PY,'#d99a3c',X+a,h+c,Z+d,[0,.5,0],[.17,.2,.17]);else{b.add(SM,'#e0452c',X,h+.08,Z,[0,0,0],[.24,.12,.24])}};
 if(hi){for(const q of[-.85,0,.85])tabak(q,-.45,(i+Math.round(q+1))%3);b.add(CY,'#d63d3d',-.5,h+.42,.3,[0,0,0],[.42,.7,.42]);b.add(CY,'#fff3df',-.5,h+.8,.3,[0,0,0],[.45,.08,.45]);b.add(SM,'#2a1830',-.5,h+.89,.3,[0,0,0],[.07,.07,.07]);b.add(CY,'#1f8f8a',.5,h+.3,.3,[0,0,0],[.4,.46,.4]);b.add(CY,'#e7a020',.5,h+.72,.3,[0,0,0],[.33,.4,.33]);b.add(SM,'#e7a020',.5,h+.95,.3,[0,0,0],[.32,.14,.32])}
 else for(let j=0;j<7;j++)tabak(-2.5+j*.83,j%2?.22:-.2,j%3);
 const m=b.mesh(true,true);put(m,x,0,s);return{x,s,hi,hw,hd,h:hi?2.15:.6,m,on:true}});
/* tenteler */
const awns=awnDef.map(([x,s,hl],i)=>{const b=new B(),c=['#d63d3d','#1f8f8a','#e7a020','#7a4fb0'][i],n=Math.round(hl*2/.5);for(let j=0;j<5;j++)b.box(j%2?'#fff3df':c,.64,.14,hl*2,-1.28+j*.64,-.07,0);for(const k of[-1,1]){for(let j=0;j<5;j++)b.add(SP1,j%2?'#fff3df':c,-1.28+j*.64,-.16,k*hl,[0,0,0],[.32,.22,.07]);for(const q of[-1,1])b.add(CY,'#7a4a25',q*1.4,-3.2,k*(hl-.2),[0,0,0],[.09,6,.09])}const m=b.mesh(true,true);put(m,x,AY,s);return{x,s,hl,m,t:0}});
/* dolma */
const dolGeo=(q=>{const b=new B(.03);b.add(SM,'#5f8f35',0,0,0,[0,0,0],[.46,.21,.22]);for(const k of[-.22,0,.22])b.nl(SM,'#456f24',k,0,0,[0,0,.25],[.025,.205,.215]);b.nl(SM,'#f4ead0',.42,0,0,[0,0,0],[.07,.12,.13]);b.nl(SM,'#f4ead0',-.42,0,0,[0,0,0],[.07,.12,.13]);return b});
const dols=dolDef.map(([x,s])=>{const m=dolGeo().mesh();put(m,x,1,s);m.scale.setScalar(1.45);return{x,s,y:0,m,on:true}});
/* amcanın saklı eşyası */
const key=(()=>{const b=new B(.03);if(LV===1){b.add(BX,'#3f5fa8',0,.35,0,[0,0,0],[.62,.22,.26]);b.add(BX,'#2f4680',0,.47,0,[0,0,0],[.66,.08,.3]);for(const k of[-1,1]){b.add(BX,'#3f5fa8',k*.19,-.12,0,[0,0,k*.07],[.27,.85,.24]);b.add(BX,'#8da7e0',k*.22,-.54,0,[0,0,k*.07],[.3,.08,.27])}b.nl(BX,'#e7a020',-.2,-.05,-.135,[0,0,0],[.16,.16,.02])}else if(LV===5){b.add(BX,'#c4303a',0,.06,-.1,[0,0,0],[.22,.1,.18]);b.add(BX,'#c4303a',0,.05,.32,[0,0,0],[.3,.06,.62]);b.add(BX,'#c4303a',0,.05,.66,[0,.785,0],[.21,.06,.21]);for(let i=0;i<3;i++)b.nl(BX,'#ffd84a',0,.085,.12+i*.22,[0,.6,0],[.3,.02,.05])}else if(LV===4){b.add(SM,'#5b6b54',0,.1,0,[0,0,0],[.5,.22,.48]);for(const q of[-.22,0,.22])b.nl(SM,'#46543f',q,.12,0,[0,0,0],[.02,.21,.47-Math.abs(q)]);b.add(SM,'#46543f',0,.02,-.42,[.15,0,0],[.33,.05,.2])}else if(LV===3){b.tor=1;for(const k of[-1,1])b.add(new T.TorusGeometry(.24,.055,8,20),'#3a2a22',k*.3,0,0);b.tor=0;b.add(BX,'#3a2a22',0,.05,0,[0,0,0],[.16,.06,.06]);for(const k of[-1,1]){b.nl(CY,'#bfe6ff',k*.3,0,0,[1.57,0,0],[.2,.02,.2]);b.add(BX,'#3a2a22',k*.53,.05,.28,[0,0,0],[.05,.05,.58])}}else{b.tor=1;b.add(new T.TorusGeometry(.24,.08,10,20),'#ffc531',0,.35,0);b.tor=0;b.add(CY,'#ffc531',0,-.2,0,[0,0,0],[.075,.7,.075]);for(const y of[-.28,-.48])b.add(BX,'#ffc531',.15,y,0,[0,0,0],[.22,.1,.1])}const m=b.mesh();put(m,keyDef[0],keyDef[2],keyDef[1]);m.scale.setScalar(1.3);return{x:keyDef[0],s:keyDef[1],y:keyDef[2],m,on:true}})();

/* ---------- keçi ---------- */
const WO='#fff4df',WO2='#ecd6b8',PA='#c9773f';
const fN=new T.Group(),fS=new T.Group(),fR=new T.Group(),sweat=[];const goat=new T.Group(),body=new T.Group(),head=new T.Group(),lids=new T.Group();goat.add(body);
{const b=new B(.028);b.add(SM,WO,0,.8,.05,[0,0,0],[.43,.41,.6]);for(const[x,y,z,q]of[[0,1.06,-.22,.2],[.26,.98,.42,.17],[-.27,.98,.42,.17],[.3,.95,-.1,.17],[0,.98,.56,.18]])b.add(SM,WO,x,y,z,[0,0,0],[q,q*.85,q]);
 b.nl(SM,PA,-.17,1.0,.16,[0,0,0],[.28,.235,.32]);b.nl(SM,PA,.33,.82,.3,[0,0,0],[.13,.19,.2]);b.nl(SM,WO2,0,.58,.05,[0,0,0],[.34,.21,.5]);
 b.add(SM,WO,0,1.1,.68,[.7,0,0],[.1,.2,.1]);b.add(CY,WO,0,1.02,-.46,[-.5,0,0],[.19,.5,.19]);b.tor=1;b.add(new T.TorusGeometry(.23,.06,8,18),'#e23c3c',0,1.04,-.5,[1.1,0,0]);b.tor=0;b.add(SM,'#ffc531',0,.82,-.72,[0,0,0],[.12,.13,.12]);b.nl(SM,'#c9861b',0,.71,-.74,[0,0,0],[.05,.05,.05]);body.add(b.mesh());
 const h=new B(.026);h.add(SM,WO,0,.12,0,[0,0,0],[.34,.35,.33]);h.nl(SM,PA,-.17,.18,-.12,[0,0,0],[.2,.25,.235]);h.add(SM,'#f9d9c2',0,-.08,-.27,[0,0,0],[.33,.2,.24]);const f=new B(.026),q=new B(.026),z=new B(.02);f.nl(BX,'#2a1830',0,-.15,-.485,[0,0,0],[.2,.025,.03]);
 for(const k of[-1,1]){h.nl(SM,'#2a1830',k*.1,-.02,-.485,[0,0,0],[.032,.045,.025]);f.nl(SM,'#2a1830',k*.11,-.135,-.48,[0,0,0],[.02,.03,.02]);
  f.add(SM,'#fff9d6',k*.175,.2,-.25,[0,0,0],[.155,.155,.13]);f.nl(SM,'#2a1830',k*.17,.165,-.365,[0,0,0],[.06,.04,.025]);
  q.add(SM,'#fffdf0',k*.2,.26,-.26,[0,0,0],[.2,.235,.14]);q.nl(SM,'#2a1830',k*.17,.24,-.395,[0,0,0],[.038,.045,.02]);q.nl(BX,'#2a1830',k*.21,.55,-.3,[0,0,-k*.45],[.24,.05,.05]);
  z.nl(SM,k<0?'#b9672f':'#f2dfc0',k*.175,.2,-.25,[0,0,0],[.16,.16,.13]);z.nl(new T.TorusGeometry(.1,.021,8,16,Math.PI),'#2a1830',k*.175,.215,-.375,[0,0,Math.PI]);z.nl(SM,'#f59a8a',k*.27,.02,-.4,[0,0,0],[.075,.045,.03]);
  h.add(SM,k<0?PA:WO,k*.47,.1,.04,[0,0,-k*.35],[.22,.1,.1]);h.nl(SM,'#f0a79a',k*.48,.09,-.03,[0,0,-k*.35],[.15,.055,.05]);
  for(let i=0;i<9;i++){const u=i/8,w=.1*(1-u*.72);h.add(SM,i%2?'#a98d74':'#8f7460',k*(.13+Math.sin(u*1.5)*.42),.42+Math.sin(u*2)*.3,.02+u*.06,[0,0,0],[w,w,w])}}
 for(const[x,y]of[[0,.47],[-.12,.42],[.12,.42]])h.add(SM,'#fffaf0',x,y,-.13,[0,0,0],[.1,.09,.1]);h.add(CN,WO2,0,-.34,-.27,[Math.PI,0,0],[.08,.26,.08]);q.add(SM,'#6d1830',0,-.17,-.43,[0,0,0],[.15,.13,.09]);q.nl(BX,'#ffffff',0,-.085,-.505,[0,0,0],[.15,.05,.03]);q.nl(SM,'#f0707a',0,-.235,-.485,[0,0,0],[.08,.045,.04]);
 z.nl(new T.TorusGeometry(.13,.02,8,18,Math.PI),'#2a1830',0,-.1,-.5,[0,0,Math.PI]);
 for(const[o,g]of[[f,fN],[q,fS],[z,fR]]){g.add(o.mesh());head.add(g)}
 for(let i=0;i<4;i++){const d=new B(.015);d.add(SM,'#7fd4f5',0,0,0,[0,0,0],[.05,.075,.045]);d.add(CN,'#7fd4f5',0,.085,0,[0,0,0],[.036,.1,.036]);const m=d.mesh(false);sweat.push(m);fS.add(m)}
 head.add(h.mesh());
 const lg=new T.SphereGeometry(1,20,8,0,Math.PI*2,0,Math.PI*.47),L=new B(-1);for(const k of[-1,1]){L.add(lg,'#2a1830',k*.175,.192,-.25,[-.1,0,0],[.17,.17,.146]);L.add(lg,k<0?'#a85d2e':'#e3c9a6',k*.175,.212,-.25,[-.1,0,0],[.178,.178,.156])}lids.add(L.mesh());head.add(lids);
 head.position.set(0,1.3,-.62);body.add(head)}
const legs=[[-.22,-.3],[.22,-.3],[-.22,.38],[.22,.38]].map(([x,z])=>{const b=new B(.024);b.add(CY,WO,0,-.2,0,[0,0,0],[.11,.42,.11]);b.add(CY,'#4a3440',0,-.44,0,[0,0,0],[.12,.13,.12]);const m=b.mesh();m.position.set(x,.52,z);body.add(m);return m});
const belly=(()=>{const b=new B(.03);b.add(SM,WO,0,0,0);b.nl(SM,PA,-.45,.55,.35,[0,0,0],[.52,.5,.5]);b.nl(SM,PA,.6,-.2,.45,[0,0,0],[.42,.46,.42]);b.nl(SM,WO2,0,-.3,-.1,[0,0,0],[.8,.72,.8]);return b.mesh()})();body.add(belly);
scene.add(goat);goat.scale.setScalar(1.05);
/* ---------- teyze ---------- */
const TZ=new T.Group(),tH=new T.Group(),tA=new T.Group(),tP=new T.Group();{const b=new B(.03),sk='#f6c19b';b.add(new T.CylinderGeometry(.34,.5,.62,20),'#5a3f86',0,.52,0);b.nl(new T.CylinderGeometry(.485,.5,.05,20),'#ffd84a',0,.28,0);for(const k of[-1,1])b.add(SM,'#7b2d3e',k*.2,.1,-.1,[0,0,0],[.16,.1,.24]);b.add(SM,'#3f9c8f',0,1.15,0,[0,0,0],[.46,.46,.37]);for(const y of[.95,1.13,1.31])b.nl(SM,'#ffd84a',0,y,-.375,[0,0,0],[.035,.035,.02]);b.add(SM,'#3f9c8f',-.47,1.08,-.04,[0,0,-.5],[.12,.32,.12]);b.add(SM,sk,-.62,.82,-.08,[0,0,0],[.11,.11,.11]);TZ.add(b.mesh());
 const h=new B(.03);h.add(SM,'#c42a6e',0,.02,.06,[0,0,0],[.45,.47,.4]);h.add(SM,'#c42a6e',0,-.42,-.12,[0,0,0],[.15,.11,.12]);h.add(SM,sk,0,0,-.13,[0,0,0],[.34,.36,.29]);for(let i=0;i<13;i++){const a=i/13*6.283;for(let j=0;j<4;j++){const q=j*1.57;h.nl(SM,i%2?'#ffffff':'#ffe08a',Math.cos(a)*.4+Math.cos(q)*.035,.04+Math.sin(a)*.41+Math.sin(q)*.035,-.13+(i%3)*.04,[0,0,0],[.035,.035,.03])}}
 for(const k of[-1,1]){h.nl(new T.TorusGeometry(.075,.02,8,14,Math.PI),'#2a1830',k*.13,.06,-.4,[0,0,0]);h.nl(BX,'#7a4a35',k*.14,.2,-.385,[0,0,-k*.15],[.15,.035,.03]);h.nl(SM,'#f08f7a',k*.21,-.07,-.37,[0,0,0],[.07,.05,.04])}h.add(SM,'#eda27c',0,-.02,-.43,[0,0,0],[.075,.07,.06]);h.nl(new T.TorusGeometry(.1,.02,8,14,Math.PI),'#2a1830',0,-.11,-.41,[0,0,Math.PI]);h.nl(SM,'#5c3322',-.19,-.17,-.36,[0,0,0],[.022,.022,.02]);tH.add(h.mesh());tH.position.y=1.85;TZ.add(tH);
 const a=new B(.026);a.add(SM,'#3f9c8f',0,-.04,-.22,[1.25,0,0],[.12,.34,.12]);a.add(SM,sk,0,-.02,-.55,[0,0,0],[.11,.11,.11]);a.add(CY,'#ffffff',0,.1,-.72,[0,0,0],[.42,.05,.42]);for(const[x,y,z]of[[-.15,.2,-.62],[.14,.2,-.62],[0,.2,-.82],[0,.34,-.7]]){a.add(SM,'#5f8f35',x,y,z,[0,.3,0],[.2,.09,.1])}tA.add(a.mesh());tA.position.set(.34,1.25,0);TZ.add(tA);
 const t=new B(.03);t.add(CY,'#d63d3d',0,0,-.85,[0,0,0],[.56,.6,.56]);t.add(CY,'#fff3df',0,.3,-.85,[0,0,0],[.6,.07,.6]);for(let i=0;i<9;i++){const a=i*.698;t.nl(SM,'#ffffff',Math.cos(a)*.56,-.03,-.85+Math.sin(a)*.56,[0,0,0],[.055,.055,.055])}for(let i=0;i<9;i++){const a=i*.9,q=i<6?.33:.12;t.add(SM,'#5f8f35',Math.cos(a)*q,.38+(i<6?0:.14),-.85+Math.sin(a)*q,[0,a,0],[.23,.1,.11])}for(const k of[-1,1]){t.add(BX,'#2a1830',k*.64,.12,-.85,[0,0,0],[.16,.09,.26]);t.add(SM,'#3f9c8f',k*.56,-.02,-.32,[1.35,0,k*.1],[.13,.42,.13]);t.add(SM,sk,k*.64,.06,-.74,[0,0,0],[.12,.12,.12])}tP.add(t.mesh());tP.position.y=1.16;TZ.add(tP)}TZ.scale.setScalar(1.08);scene.add(TZ);
/* ---------- amca ---------- */
const DE=new T.Group(),dB=new T.Group(),dH=new T.Group(),dE=new T.Group(),dM=new T.Group(),dC=new T.Group(),dR=new T.Group();DE.add(dB);
const SK='#f0b184';let dA,dL;
{const b=new B(.03);b.add(SM,'#8a4b32',0,1.22,0,[0,0,0],[.46,.5,.34]);b.nl(SM,'#8fc7e8',0,1.22,-.05,[0,0,0],[.17,.49,.335]);for(const k of[-.07,.07])b.nl(SM,'#6dabd2',k,1.22,-.06,[0,0,0],[.016,.47,.335]);for(const y of[1.05,1.25,1.43])b.nl(SM,'#2a1830',0,y,-.385+(y>1.4?.04:0),[0,0,0],[.026,.026,.02]);
 b.add(CY,'#ffffff',0,.82,0,[0,0,0],[.4,.22,.31]);for(const k of[-1,1])b.add(CY,'#ffffff',k*.2,.66,0,[0,0,0],[.21,.26,.25]);
 for(let i=0;i<10;i++){const a=i/10*6.283;b.nl(SM,'#ee3f5c',Math.cos(a)*.4,.84,Math.sin(a)*.31,[0,0,0],[.05,.05,.05])}for(const k of[-1,1])for(let i=0;i<6;i++){const a=i/6*6.283+.5;b.nl(SM,'#ee3f5c',k*.2+Math.cos(a)*.205,.66,Math.sin(a)*.245,[0,0,0],[.045,.045,.045])}dB.add(b.mesh());
 const h=new B(.03);h.add(SM,SK,0,0,0,[0,0,0],[.36,.42,.34]);for(const k of[-1,1]){h.add(SM,SK,k*.37,-.02,.03,[0,0,0],[.09,.12,.07]);h.nl(SM,'#e8e4ea',k*.31,.1,.06,[0,0,0],[.08,.14,.16]);h.add(SM,'#f4f1f5',k*.23,-.13,-.33,[0,0,k*.28],[.27,.1,.1])}h.add(SM,'#e08c66',0,-.01,-.39,[0,0,0],[.13,.12,.12]);dH.add(h.mesh());
 const e=new B(.024);for(const k of[-1,1]){e.add(SM,'#ffffff',k*.15,0,0,[0,0,0],[.14,.17,.1]);e.nl(SM,'#2a1830',k*.14,-.01,-.095,[0,0,0],[.035,.045,.02])}dE.add(e.mesh());dE.position.set(0,.14,-.28);dH.add(dE);
 const z=new B(.02);for(const k of[-1,1]){z.nl(new T.TorusGeometry(.095,.022,8,16,Math.PI),'#2a1830',k*.15,.12,-.345,[0,0,Math.PI]);z.nl(SM,'#ee8f72',k*.26,-.02,-.25,[0,0,0],[.07,.05,.04])}z.nl(new T.TorusGeometry(.11,.022,8,16,Math.PI),'#2a1830',0,-.235,-.335,[0,0,Math.PI]);dR.add(z.mesh(false));dH.add(dR);
 const m=new B(.02);m.add(SM,'#6d1830',0,0,0,[0,0,0],[.15,.17,.08]);m.nl(SM,'#f0707a',0,-.08,-.05,[0,0,0],[.09,.06,.05]);dM.add(m.mesh());dM.position.set(0,-.3,-.25);dH.add(dM);
 const c=new B(.03);c.add(SM,'#5b6b54',0,.04,.02,[0,0,0],[.43,.19,.42]);for(const k of[-.2,0,.2]){c.nl(SM,'#46543f',k,.05,.02,[0,0,0],[.015,.185-Math.abs(k)*.1,.415-Math.abs(k)*.2]);c.nl(SM,'#46543f',0,.05,.02+k,[0,0,0],[.42-Math.abs(k)*.2,.185-Math.abs(k)*.1,.015])}c.add(SM,'#46543f',0,-.03,-.36,[.15,0,0],[.28,.045,.17]);dC.add(c.mesh());dC.position.y=.33;dH.add(dC);
 dH.position.y=1.98;dB.add(dH);
 dA=[-1,1].map(k=>{const a=new B(.026);a.add(SM,'#8fc7e8',0,-.27,0,[0,0,0],[.115,.34,.115]);a.add(SM,SK,0,-.64,0,[0,0,0],[.125,.13,.12]);const g=a.mesh();g.position.set(k*.41,1.5,0);dB.add(g);return g});
 dL=[-1,1].map(k=>{const a=new B(.024);a.add(CY,SK,0,-.2,0,[0,0,0],[.085,.36,.085]);a.add(CY,'#ffffff',0,-.38,0,[0,0,0],[.1,.14,.1]);a.add(SM,'#33303f',0,-.5,-.07,[0,0,0],[.13,.09,.21]);const g=a.mesh();g.position.set(k*.19,.6,0);dB.add(g);return g})}
scene.add(DE);DE.scale.setScalar(1.06);
const A={x:0,y:0,s:0,role:'',fly:0,vy:0,vx:0,rot:Math.PI,run:0,seen:false};const trail=[];
/* ---------- acı biber ---------- */
const peps=pepDef.map(([x,s,y])=>{const b=new B(.03);for(let i=0;i<8;i++){const u=i/7,w=.2*(1-u*.85);b.add(SM,'#e8271c',Math.sin(u*1.7)*.22-.1,.28-u*.72,0,[0,0,0],[w,w*1.1,w])}b.add(SM,'#3f8f3a',-.1,.42,0,[0,0,0],[.17,.07,.17]);b.add(CY,'#3f8f3a',-.07,.55,0,[0,0,-.3],[.04,.2,.04]);b.nl(SM,'#ff9a8c',-.17,.22,-.17,[0,0,.2],[.035,.1,.03]);const m=b.mesh();put(m,x,y+1.05,s);m.scale.setScalar(1.25);return{x,s,y,m,on:true}});
const blob=new T.Mesh(new T.CircleGeometry(.52,20),new T.MeshBasicMaterial({color:'#3a2413',transparent:true,opacity:.38,depthWrite:false}));blob.rotation.x=-Math.PI/2;scene.add(blob);
const charm=nazars[0].m.clone();charm.scale.setScalar(.6);scene.add(charm);


/* lokum, dondurma kabı, süpürge (3. bölüm) */
const loks=lokDef.map(([x,s])=>{const b=new B(.03);b.add(CY,'#ffffff',0,-.28,0,[0,0,0],[.5,.04,.5]);for(const[a,c,d]of[[-.17,0,0],[.17,0,0],[0,.3,0]]){b.add(BX,'#ff8fb6',a,c,d,[0,.3,0],[.3,.3,.3]);for(let i=0;i<4;i++)b.nl(K0,'#ffffff',a+rr(-.12,.12),c+.15,d+rr(-.12,.12),[0,0,0],[.05,.02,.05])}const m=b.mesh();put(m,x,1,s);m.scale.setScalar(1.3);return{x,s,y:0,m,on:true}});
const ceks=cekDef.map(s=>({s,on:false}));
const tub=new T.Group(),tubL=new T.Group(),wdol=[];if(LV===3){const b=new B(.03);b.add(CY,'#ffffff',0,.28,0,[0,0,0],[.42,.56,.42]);b.add(CY,'#ff8fb6',0,.3,0,[0,0,0],[.425,.2,.425]);b.add(CY,'#7a4a25',0,.3,0,[0,0,0],[.43,.04,.43]);tub.add(b.mesh());const l=new B(.03);l.add(CY,'#ff8fb6',0,0,0,[0,0,0],[.46,.07,.46]);l.add(SM,'#ffffff',0,.06,0,[0,0,0],[.12,.05,.12]);tubL.add(l.mesh());tubL.position.y=.6;tub.add(tubL);put(tub,.55,0,END+2.45);
 for(let i=0;i<4;i++){const m=dolGeo().mesh();m.scale.setScalar(1.15);m.visible=false;scene.add(m);wdol.push({m,vx:0,vy:0,vs:0,x:0,y:0,s:0})}}
const VAC=new T.Group(),nozz=new T.Group(),hoses=[];if(LV===3){const b=new B(.03);b.add(CY,'#d63d3d',0,0,0,[1.57,0,0],[1,2.4,1]);b.add(SM,'#d63d3d',0,0,-1.2,[0,0,0],[1,1,.4]);b.add(CY,'#2a2a33',0,.95,0,[0,0,0],[.12,.3,.12]);b.add(BX,'#2a2a33',0,1.12,0,[0,0,0],[.9,.14,.14]);for(const u of[-1,1])for(const v of[-1,1])b.add(CY,'#2a2a33',u*.75,-.85,v*.8,[0,0,1.57],[.3,.2,.3]);b.add(CY,'#c7ccd3',0,0,-1.45,[1.57,0,0],[.35,.3,.35]);VAC.add(b.mesh());VAC.visible=false;scene.add(VAC);
 const n=new B(.03);n.add(BX,'#6d7480',0,.2,0,[0,0,0],[3.4,.3,.8]);n.add(BX,'#d63d3d',0,.37,0,[0,0,0],[3.42,.08,.5]);n.add(BX,'#2a2a33',0,.03,.05,[0,0,0],[3.3,.08,.5]);n.add(CY,'#9aa3ad',0,.75,.25,[-.5,0,0],[.2,.8,.2]);nozz.add(n.mesh());nozz.visible=false;scene.add(nozz);
 const hg=new T.CylinderGeometry(1,1,1,9,1,true),hm=new T.MeshLambertMaterial({color:'#8d96a1',side:T.DoubleSide});for(let i=0;i<12;i++){const m=new T.Mesh(hg,hm);m.visible=false;scene.add(m);hoses.push(m)}}

/* kızak, arılar, bal küpü (4. bölüm) */
const sled=new T.Group();if(LV===4){const b=new B(.03);for(const k of[-1,1]){b.add(BX,'#7a4a25',k*.42,.06,0,[0,0,0],[.1,.1,2.1]);b.add(CY,'#7a4a25',k*.42,.25,-1.05,[1.57,0,0],[.06,.4,.06]);b.add(BX,'#5c3322',k*.42,.2,0,[0,0,0],[.08,.25,.08])}for(let i=0;i<5;i++)b.add(BX,'#c9925a',0,.3,-.8+i*.4,[0,0,0],[1.05,.08,.32]);b.add(CY,'#d63d3d',0,.45,-1.1,[0,0,1.57],[.04,.9,.04]);sled.add(b.mesh())}sled.visible=false;goat.add(sled);const parkS=new T.Group();if(LV===4){parkS.add(sled.children[0].clone());put(parkS,0,segY(seg[2],kzS),kzS+1)}
scene.add(parkS);
const beeGeo=(()=>{const b=new B();b.add(K1,'#ffc531',0,0,0,[0,0,0],[.5,.42,.65]);for(const z of[-.15,.18])b.add(K1,'#2a1830',0,0,z,[0,0,0],[.51,.43,.1]);b.add(K1,'#2a1830',0,.05,-.6,[0,0,0],[.33,.33,.3]);for(const k of[-1,1])b.add(K1,'#eaf6ff',k*.45,.4,0,[0,0,k*.5],[.35,.08,.25]);return b.geo()})();
const BN=48,beeI=new T.InstancedMesh(beeGeo,MAT,BN);beeI.frustumCulled=false;beeI.visible=false;scene.add(beeI);const bees=Array.from({length:BN},(_,i)=>({a:Math.random()*6.28,b:Math.random()*6.28,r:.4+Math.random(),w:1.5+Math.random()*2.5}));
const kup=new T.Group(),kup2=new T.Group();if(LV===4){const mk=()=>{const b=new B(.03);b.add(SM,'#b5683a',0,.42,0,[0,0,0],[.46,.44,.46]);b.add(CY,'#b5683a',0,.85,0,[0,0,0],[.28,.16,.28]);b.add(CY,'#8d4a25',0,.94,0,[0,0,0],[.32,.05,.32]);b.add(CY,'#f0a820',0,.92,0,[0,0,0],[.26,.04,.26]);for(const a of[0,2,4.2])b.add(SM,'#f0a820',Math.cos(a)*.3,.85,Math.sin(a)*.3,[0,0,0],[.07,.16,.07]);for(let i=0;i<8;i++){const a=i/8*6.283;b.nl(SM,'#e8d0a0',Math.cos(a)*.46,.42,Math.sin(a)*.46,[0,-a,0],[.03,.04,.04])}return b.mesh()};kup.add(mk());put(kup,.55,0,END+2.45);kup2.add(mk());put(kup2,0,0,CHASE-3)}
let kupGit=false;scene.add(kup);scene.add(kup2);

/* düğün (5. bölüm): halaycılar, halay kuyruğu, pasta */
const kisiG=v=>{const b=new B(.03),ten=['#f0b184','#e8a878','#f6c19b','#d99a6c'][v],kad=v%2===1,ust=['#f4f1ea','#d6336c','#4f8fd6','#2f9e6a'][v],alt=['#3a3a44','#5a3f86','#5c4636','#c9502f'][v];
 for(const k of[-1,1]){b.add(CY,kad?ten:alt,k*.12,.36,0,[0,0,0],[.08,.68,.08]);b.add(BX,'#2a1d18',k*.12,.05,.06,[0,0,0],[.13,.1,.22])}
 if(kad)b.add(CN,alt,0,.68,0,[0,0,0],[.34,.72,.34]);else b.add(CY,alt,0,.82,0,[0,0,0],[.2,.22,.16]);
 b.add(CY,ust,0,1.13,0,[0,0,0],[.2,.5,.15]);if(v===0)b.add(BX,'#3a3a44',0,1.15,.1,[0,0,0],[.32,.42,.06]);
 for(const k of[-1,1]){b.add(CY,ust,k*.31,1.22,0,[0,0,k*1.25],[.06,.3,.06]);b.add(SM,ten,k*.45,1.16,0,[0,0,0],[.06,.06,.06])}
 b.add(SM,ten,0,1.58,0,[0,0,0],[.17,.19,.17]);for(const k of[-1,1])b.nl(K0,'#1d1a17',k*.06,1.61,.155,[0,0,0],[.025,.03,.02]);b.nl(SM,'#e48a6a',0,1.53,.16,[0,0,0],[.04,.035,.03]);
 if(kad)b.add(SM,['','#f6d860','','#ffffff'][v],0,1.65,-.02,[0,0,0],[.2,.17,.2]),b.add(CN,['','#f6d860','','#ffffff'][v],0,1.5,-.14,[.3,0,0],[.15,.3,.06]);
 else{b.add(SM,v===2?'#6b6b6b':'#2a1d18',0,1.7,-.01,[0,0,0],[.18,.09,.18]);if(v===2)b.add(BX,'#5a5a5a',0,1.68,.17,[0,0,0],[.2,.03,.12]);b.nl(SM,'#2a1d18',0,1.5,.165,[0,0,0],[.08,.025,.02])}
 return b.mesh(true,false)};
const kG=[0,1,2,3].map(kisiG);
const mendil=()=>{const g=new T.Group(),b=new B(.02);b.add(BX,'#e0302c',0,.12,0,[0,0,.2],[.05,.26,.2]);b.add(BX,'#ffd84a',0,.02,0,[0,0,0],[.06,.04,.21]);g.add(b.mesh(false,false));return g};
const hals=halDef.map(([s0,n,v,ph,dir],j)=>{const L=(n-1)*.85,ms=[];for(let i=0;i<n;i++){const m=kG[(i+j)%4].clone();scene.add(m);m.visible=false;ms.push(m)}const md=mendil();md.position.set(.46,1.2,0);ms[dir>0?n-1:0].add(md);return{s:s0,n,v,ph,dir,L,ms,md}});
const halA=h=>{const sp=2*(W+1.6)+h.L,u=((tt*h.v+h.ph*sp)%sp+sp)%sp;return h.dir>0?-(W+1.6)-h.L+u:(W+1.6)-u};
const HK=[];if(LV===5)for(let i=0;i<6;i++){const m=kG[(i+1)%4].clone();m.visible=false;scene.add(m);HK.push(m)}const hkMd=mendil();if(LV===5)HK[5].add(hkMd),hkMd.position.set(.46,1.2,0);
const cake=new T.Group(),krema=new T.Group();if(LV===5){const b=new B(.03);b.add(CY,'#fff3df',0,.36,0,[0,0,0],[.75,.72,.75]);b.add(CY,'#c4303a',0,.73,0,[0,0,0],[.78,.04,.78]);
 const t=[[.62,.4,.92],[.47,.36,1.3],[.32,.32,1.64]];t.forEach(([r2,h,y],i)=>{b.add(CY,'#ffffff',0,y,0,[0,0,0],[r2,h,r2]);b.add(CY,'#f3c6d3',0,y-h/2+.03,0,[0,0,0],[r2+.03,.06,r2+.03]);for(let j=0;j<8;j++){const a=j/8*6.283;b.add(K0,i===1?'#d63d3d':'#f3c6d3',Math.cos(a)*r2,y+h/2,Math.sin(a)*r2,[0,0,0],[.06,.06,.06])}});
 b.add(CN,'#ffffff',-.09,1.98,0,[0,0,0],[.09,.22,.09]);b.add(SM,'#f6c19b',-.09,2.14,0,[0,0,0],[.05,.05,.05]);b.add(CY,'#1d1a17',.09,1.98,0,[0,0,0],[.06,.22,.06]);b.add(SM,'#f6c19b',.09,2.14,0,[0,0,0],[.05,.05,.05]);
 cake.add(b.mesh(true,false));put(cake,1.2,0,END+1.85);
 const k=new B(.02);for(const[x,y,z,q]of[[0,.42,.05,.26],[.15,.38,-.1,.2],[-.16,.36,-.05,.2],[0,.3,.3,.18],[.1,.2,.42,.12],[-.12,.18,.38,.1]])k.add(SM,'#ffffff',x,y,z,[0,0,0],[q,q*.7,q]);k.add(K0,'#d63d3d',.05,.62,.02,[0,0,0],[.07,.07,.07]);
 k.add(CN,'#ffffff',-.07,.66,.05,[0,0,0],[.07,.17,.07]);k.add(SM,'#f6c19b',-.07,.79,.05,[0,0,0],[.04,.04,.04]);k.add(CY,'#1d1a17',.08,.66,.05,[0,0,0],[.05,.17,.05]);k.add(SM,'#f6c19b',.08,.79,.05,[0,0,0],[.04,.04,.04]);
 krema.add(k.mesh(false,false))}krema.visible=false;
/* ---------- parçacık ---------- */
const PN=160,pI=new T.InstancedMesh(BX,new T.MeshLambertMaterial(),PN);pI.frustumCulled=false;scene.add(pI);const ps=Array.from({length:PN},()=>({t:0,x:0,y:0,s:0,vx:0,vy:0,vs:0,r:0,z:.1}));let pi=0;for(let i=0;i<PN;i++)pI.setColorAt(i,C.set('#fff'));
function burst(x,y,s,n,cols,sp=5,z=.2,up=4){for(let i=0;i<n;i++){const p=ps[pi];p.t=p.l=.4+Math.random()*.45;p.x=x;p.y=y;p.s=s;p.vx=(Math.random()-.5)*sp*2;p.vs=(Math.random()-.3)*sp*2;p.vy=Math.random()*up+1;p.z=z*(.5+Math.random());p.r=Math.random()*6;pI.setColorAt(pi,C.set(cols[i%cols.length]));pi=(pi+1)%PN}pI.instanceColor.needsUpdate=true}

/* ---------- ses ---------- */
let AC,master,nBuf;
function audio(){if(AC){AC.resume();return}try{AC=S.AC||(S.AC=new(window.AudioContext||window.webkitAudioContext)());AC.resume();master=AC.createGain();master.gain.value=S.sessiz?0:.5;master.connect(AC.destination);nBuf=AC.createBuffer(1,AC.sampleRate*.5,AC.sampleRate);const d=nBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;nt=AC.currentTime+.1}catch(e){}}
function tone(f,f2,d,type='square',v=.2,at=0){if(!AC)return;const t=(at||AC.currentTime),o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(master);o.start(t);o.stop(t+d)}
function noise(d,f,v=.4,at=0){if(!AC)return;const t=at||AC.currentTime,n=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();n.buffer=nBuf;q.type='bandpass';q.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);n.connect(q).connect(g).connect(master);n.start(t);n.stop(t+d)}
function bleat(){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),q=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(430,t);o.frequency.linearRampToValueAtTime(340,t+.55);l.frequency.value=17;lg.gain.value=38;l.connect(lg).connect(o.frequency);q.type='bandpass';q.frequency.value=1150;q.Q.value=1.6;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.4,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.6);o.connect(q).connect(g).connect(master);o.start(t);l.start(t);o.stop(t+.62);l.stop(t+.62)}
function dedeSes(d=.7){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),q=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(165,t);o.frequency.linearRampToValueAtTime(235,t+d*.3);o.frequency.linearRampToValueAtTime(150,t+d);l.frequency.value=7;lg.gain.value=12;l.connect(lg).connect(o.frequency);q.type='bandpass';q.frequency.setValueAtTime(520,t);q.frequency.linearRampToValueAtTime(760,t+d*.4);q.Q.value=2;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.5,t+.07);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(q).connect(g).connect(master);o.start(t);l.start(t);o.stop(t+d);l.stop(t+d)}
const gidak=()=>{if(!AC)return;for(let i=0;i<3;i++){const t=AC.currentTime+i*.11;tone(i===2?900:720,i===2?620:560,.09,'square',.12,t)}};
const miyav=()=>{if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),q=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(520,t);o.frequency.linearRampToValueAtTime(880,t+.18);o.frequency.linearRampToValueAtTime(560,t+.45);q.type='bandpass';q.frequency.value=1300;q.Q.value=2.5;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.45,t+.05);g.gain.exponentialRampToValueAtTime(.001,t+.5);o.connect(q).connect(g).connect(master);o.start(t);o.stop(t+.52)};
let hum=null;function humOn(){if(!AC||hum)return;if(LV===5){const g=AC.createGain();g.gain.value=0;g.gain.setTargetAtTime(.8,AC.currentTime,.1);g.connect(master);const mel=[587,622,740,784,880,784,740,622,587,622,740,784,740,622,587,587];let st=0,nt=AC.currentTime+.05;
 const dv=(t,v)=>{const o=AC.createOscillator(),q=AC.createGain();o.type='sine';o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(55,t+.22);q.gain.setValueAtTime(v,t);q.gain.exponentialRampToValueAtTime(.001,t+.28);o.connect(q).connect(g);o.start(t);o.stop(t+.3)},
 tk=t=>{const n=AC.createBufferSource(),f=AC.createBiquadFilter(),q=AC.createGain();n.buffer=nBuf;f.type='bandpass';f.frequency.value=1500;q.gain.setValueAtTime(.12,t);q.gain.exponentialRampToValueAtTime(.001,t+.06);n.connect(f).connect(q).connect(g);n.start(t);n.stop(t+.08)},
 zr=(fr,t)=>{const o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),f=AC.createBiquadFilter(),q=AC.createGain();o.type='triangle';o.frequency.value=fr;l.frequency.value=5;lg.gain.value=fr*.008;l.connect(lg).connect(o.frequency);f.type='lowpass';f.frequency.value=1100;q.gain.setValueAtTime(.001,t);q.gain.exponentialRampToValueAtTime(.06,t+.04);q.gain.setValueAtTime(.06,t+.2);q.gain.exponentialRampToValueAtTime(.001,t+.27);o.connect(f).connect(q).connect(g);o.start(t);l.start(t);o.stop(t+.28);l.stop(t+.28)};
 const iv=setInterval(()=>{while(nt<AC.currentTime+.25){const i=st%16;if(i===0||i===6||i===8||i===10)dv(nt,i===0?.45:.34);else if(i%4===2||i===13)tk(nt);if(i%2===0)zr(mel[(st>>1)%16],nt);st++;nt+=.135}},50);hum={n:{stop:()=>clearInterval(iv)},o:{stop(){}},g};return}if(LV===4){const o=AC.createOscillator(),o2=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),q=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.value=205;o2.type='sawtooth';o2.frequency.value=232;l.frequency.value=11;lg.gain.value=18;l.connect(lg);lg.connect(o.frequency);lg.connect(o2.frequency);q.type='bandpass';q.frequency.value=1100;q.Q.value=.8;g.gain.value=0;g.gain.setTargetAtTime(.16,AC.currentTime,.2);o.connect(q);o2.connect(q);q.connect(g).connect(master);o.start();o2.start();l.start();hum={n:l,o:{stop:()=>{o.stop();o2.stop()}},g};return}const n=AC.createBufferSource(),q=AC.createBiquadFilter(),o=AC.createOscillator(),g=AC.createGain();n.buffer=nBuf;n.loop=true;q.type='bandpass';q.frequency.value=900;q.Q.value=.6;o.type='sawtooth';o.frequency.value=96;const og=AC.createGain();og.gain.value=.05;g.gain.value=0;g.gain.setTargetAtTime(.22,AC.currentTime,.2);n.connect(q).connect(g);o.connect(og).connect(g);g.connect(master);n.start();o.start();hum={n,o,g}}
function humOff(){if(!hum)return;const h=hum;hum=null;try{h.g.gain.setTargetAtTime(0,AC.currentTime,.08);setTimeout(()=>{try{h.n.stop();h.o.stop()}catch(e){}},400)}catch(e){}}
const fx={pep:()=>{noise(.5,1500,.35);tone(180,760,.5,'sawtooth',.12);tone(90,380,.5,'triangle',.3)},jump:()=>tone(260,620,.16,'triangle',.3),ram:()=>{noise(.16,700,.35);tone(190,90,.16,'sawtooth',.12)},crate:()=>{noise(.2,420,.9);tone(150,60,.14,'square',.2)},simit:()=>{const k=[0,2,4,7,9,12][combo%6];combo++;comboT=1;tone(620*2**(k/12),640*2**(k/12),.11,'triangle',.24)},bell:()=>{for(const f of[880,1320,2210])tone(f,f*.99,1.1,'sine',.17)},drum:()=>{tone(190,60,.35,'sine',.9);noise(.08,1200,.3)},hit:()=>{tone(320,70,.35,'sawtooth',.25)},goose:()=>{tone(520,300,.12,'sawtooth',.2);if(AC)tone(480,260,.16,'sawtooth',.2,AC.currentTime+.13)},win:()=>{[0,4,7,12,7,12].forEach((k,i)=>AC&&tone(440*2**(k/12),440*2**(k/12),.28,'triangle',.3,AC.currentTime+i*.13))}};
let nt=0,bi=0,combo=0,comboT=0;const mel=[0,-1,1,4,5,4,1,0,-1, 5,-1,7,5,4,5,4,1,-1, 7,-1,8,7,5,4,5,7,-1, 4,5,4,1,0,1,0,-1,-1];
function music(){if(!AC||AC.state!=='running'||mode!=='play')return;if(nt<AC.currentTime-.3)nt=AC.currentTime+.05;while(nt<AC.currentTime+.15){const st=chase?.135:.165,b=bi%9;if(b===0||b===4)tone(120,50,.2,'sine',.42,nt);else if(b===2||b===6||b===7)noise(.05,2600,.16,nt);const n=mel[bi%36];if(n>=0)tone(293.7*2**((n+(chase?2:0))/12),293.7*2**((n+(chase?2:0))/12)*1.003,st*1.5,'sawtooth',.045,nt);nt+=st;bi++}}

/* ---------- oyun durumu ---------- */
const P={x:0,y:0,s:0,vx:0,vy:0,vs:0,gr:true,coy:0,buf:0,ram:0,rcd:0,airRam:true,face:0,shield:false,boost:0,lok:0,kz:false,dj:false,fat:0,ball:0,fv:0,roll:0,aim:0,key:false,inv:0,sq:0,run:0,dx:0,ds:1};
let cpKz=false,mode='menu',chase=false,cs=0,camT=0,time=0,deaths=0,got=0,broke=0,cp=0,snap=null,dead=0,stop=0,shake=0,tt=0,winT=0,cv=0;
const inp={x:0,y:0,jump:false,jumpHeld:false,ram:false,tgt:0,brake:false};let easy=true;try{easy=localStorage.keci_mod!=='klasik'}catch(e){}
const floorAt=(x,s)=>{let y=-99;for(const g of ZEM)if(s>=g[0]&&s<=g[1]&&Math.abs(x-(g[4]||0))<=g[2]+.2)y=Math.max(y,segY(g,s));return y};
const platAt=(x,s)=>plats.find(p=>Math.abs(x-p.x)<p.hw+.2&&Math.abs(s-p.s)<p.hl+.15);
const groundY=(x,s)=>Math.max(floorAt(x,s),floorAt(x,s-.22),floorAt(x,s+.22),platAt(x,s)?0:-99);
function save(){snap={c:crates.map(o=>o.on),g:geese.map(o=>o.on),s:simits.map(o=>o.on),n:nazars.map(o=>o.on),t:thorns.map(o=>o.on),p:peps.map(o=>o.on),d:dols.map(o=>o.on),k:key.on,tb:tabs.map(o=>o.on),lk:loks.map(o=>o.on),ck:ceks.map(o=>o.on),got,broke}}
function load(){crates.forEach((o,i)=>{o.on=snap.c[i];o.y=o.y0;o.vy=0;o.m.visible=o.on});geese.forEach((o,i)=>{o.on=snap.g[i];o.fly=0;o.m.visible=o.on;o.m.rotation.set(0,0,0);o.m.position.set(o.x,o.y,-o.s)});simits.forEach((o,i)=>o.on=snap.s[i]);nazars.forEach((o,i)=>{o.on=snap.n[i];o.m.visible=o.on});thorns.forEach((o,i)=>{o.on=snap.t[i];o.m.visible=o.on});peps.forEach((o,i)=>{o.on=snap.p[i];o.m.visible=o.on});dols.forEach((o,i)=>{o.on=snap.d[i];o.m.visible=o.on});tabs.forEach((o,i)=>{o.on=snap.tb[i];o.m.visible=o.on});loks.forEach((o,i)=>{o.on=snap.lk[i];o.m.visible=o.on});ceks.forEach((o,i)=>o.on=snap.ck[i]);crates.forEach(o=>o.pop=0);key.on=snap.k;key.m.visible=key.on;P.key=!key.on;got=snap.got;broke=snap.broke;hud()}
function spawn(){A.role='';P.kz=cpKz&&cp>kzS&&cp<kzE;P.kzB=false;P.kzX=cp>kzS;kupGit=cp>=CHASE-3;P.boost=P.ball=P.fat=P.aim=P.lok=0;P.dj=false;humOff();A.flat=0;adim=0;trail.length=0;inp.tgt=0;inp.brake=false;Object.assign(P,{x:0,y:groundY(0,cp)+.02,s:cp,vx:0,vy:0,vs:0,ram:0,rcd:0,inv:1.5,gr:true,sq:0,dx:0,ds:1,face:0,buf:0});chase=cp>CHASE;cs=cp-13;cheese.visible=LV===1&&chase;camT=chase?1:0;dead=0;goat.visible=true;hintShown='';snapCam()}
function reset(){crates.forEach(o=>o.on=true);geese.forEach(o=>o.on=true);simits.forEach(o=>o.on=true);nazars.forEach(o=>o.on=true);thorns.forEach(o=>o.on=true);peps.forEach(o=>o.on=true);dols.forEach(o=>o.on=true);key.on=true;tabs.forEach(o=>o.on=true);loks.forEach(o=>o.on=true);ceks.forEach(o=>o.on=false);bells.forEach(o=>o.on=false);got=broke=deaths=time=0;cp=0;P.shield=false;save();load();spawn()}
function die(fall){if(dead||mode!=='play')return;humOff();deaths++;dead=.85;shake=.5;P.shield=false;fx.hit();bleat();if(!fall){burst(P.x,P.y+.8,P.s,22,['#fffaf0','#f1e6d3','#d63d3d'],5,.22,6)}goat.visible=false;hud()}
function hurt(){if(P.inv>0||dead||P.ball>0)return;if(P.shield){P.shield=false;P.inv=1.4;shake=.3;fx.hit();burst(P.x,P.y+1.2,P.s,12,['#1746a8','#fff','#58b8ee'],4,.15);P.vy=6;hud()}else die()}
function smash(c){c.on=false;c.m.visible=false;broke++;burst(c.x,c.y+.5,c.s,11,LV===5?['#ffffff','#d63d3d','#ffd84a','#6fb8e8']:LV===4?['#8d5a35','#c9925a','#5c3322']:LV===3?['#ffffff','#3f6fb5','#e9e2d0']:c.kd?['#d97a45','#b85c2e','#fff3df','#1f8f8a']:['#c98743','#8a5426','#e0a765'],4.5,.28,6);fx.crate();shake=Math.max(shake,.16);stop=.035;hud()}
function honk(g,up){if(LV===4){g.fly=.01;g.on=false;g.vx=P.x<g.x?4:-4;g.up=up?3:11;burst(g.x,g.y+.7,g.s,12,['#ffffff','#fffaf0','#e0302c'],3,.14,4);gidak();shake=Math.max(shake,.15);stop=.04;return}if(LV===3){g.fly=.01;g.on=false;g.vx=P.x<g.x?4:-4;g.up=up?3:11;burst(g.x,g.y+.7,g.s,10,g.cart?['#c9952f','#b8321f','#ffffff']:['#f0a23a','#fff1dc'],3,.14,4);if(g.cart)fx.crate();else miyav();shake=Math.max(shake,.15);stop=.04;return}g.fly=.01;g.on=false;g.vx=P.x<g.x?4:-4;g.up=up?3:11;burst(g.x,g.y+.7,g.s,10,['#fff','#f3f3ee'],3,.14,4);fx.goose();shake=Math.max(shake,.15);stop=.04}

const roleAt=()=>chase?'run':LV===5?(P.s<60?'selam':'b1'):LV===4?(P.s<60?'selam':P.s<170?'yok':'b1'):LV===3?(P.s<60?'selam':'b1'):LV===1?(P.s<20?'selam':P.s<150?'b1':'b2'):P.s<60?'selam':'b1';
const cartY=s=>{for(let i=1;i<seg.length;i++)if(s>seg[i-1][1]-1&&s<seg[i][0]+1&&seg[i][0]>CHASE)return Math.sin((s-seg[i-1][1]+1)/(seg[i][0]-seg[i-1][1]+2)*Math.PI)*1.7;return 0};
function amca(dt){const R=roleAt();if(R!==A.role){A.role=R;A.fly=A.flat=0;A.seen=false;const q=(LV===1?{selam:[2.1,5.5],b1:[0,124],b2:[0,245],run:[P.x,cs+5]}:LV===3?{selam:[2.1,5.5],b1:[0,132],run:[P.x,P.s-4]}:LV===4?{selam:[2.1,5.5],yok:[0,-60],b1:[0,214],run:[P.x,P.s-4]}:LV===5?{selam:[2.1,5.5],b1:[0,132],run:[P.x,P.s-4]}:{selam:[-2.1,5.5],b1:[0,142],run:[P.x,P.s-4]})[R];A.x=q[0];A.s=q[1];A.y=Math.max(0,floorAt(A.x,A.s));A.rot=R==='run'?0:Math.PI}
 if(A.fly>0){A.fly+=dt;A.x+=A.vx*dt;A.s+=9*dt;A.vy-=20*dt;A.y+=A.vy*dt;return}
 if(A.flat>0){A.flat-=dt;return}
 if(R==='run'){trail[Math.round(P.s*4)]=[P.x,P.y];A.s=LV===1?clamp(A.s+Math.max(5,8.2+(P.s-5-A.s)*1.4)*dt,cs+3.5,P.s-2.4):clamp(A.s+Math.max(5,8.2+(P.s-2.7-A.s)*3)*dt,cs+2.8,P.s-1.9);const q=trail[Math.round(A.s*4)];A.x=lerp(A.x,q?q[0]:P.x,1-Math.exp(-9*dt));A.y=lerp(A.y,q?q[1]:Math.max(0,floorAt(0,A.s)),1-Math.exp(-18*dt));A.run+=dt*17;return}
 const d=A.s-P.s;if(R==='selam'){A.rot=lerp(A.rot,d>0?Math.PI:.15,1-Math.exp(-7*dt));if(d<0&&!A.seen){A.seen=true;if(mode==='play')dedeSes(.8)}return}
 if(d>0&&d<13){if(!A.seen){A.seen=true;dedeSes(.5)}const m=clamp(P.x*.7-A.x,-1,1)*1.7*dt;A.x+=m;A.run+=Math.abs(m)*7}if(d<-.5)A.rot=lerp(A.rot,0,1-Math.exp(-7*dt));
 if(!dead&&Math.abs(d)<(P.ball>0?1.5:.85)&&Math.abs(A.x-P.x)<(P.ball>0?1.6:.95)&&P.y<A.y+1.9){if(P.ball>0){A.flat=2.6;shake=.4;stop=.06;dedeSes(.9);fx.drum();burst(A.x,.4,A.s,12,['#ee3f5c','#fff','#8fc7e8'],4,.16,4);toast('Amca yufka oldu!')}else if(P.ram>0||P.boost>0){A.fly=.01;A.vy=11;A.vx=P.x<=A.x?2.5:-2.5;shake=.35;stop=.06;dedeSes(1.1);fx.crate();burst(A.x,A.y+1.3,A.s,16,['#ee3f5c','#fff','#8fc7e8'],4,.18,6);toast('Amca uçtu!')}else if(P.inv<=0){if(!P.shield)toast('Amca yakaladı!');hurt()}}}
function burp(){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),l=AC.createOscillator(),lg=AC.createGain(),q=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(95,t);o.frequency.linearRampToValueAtTime(125,t+.2);o.frequency.linearRampToValueAtTime(62,t+.75);l.type='square';l.frequency.value=27;lg.gain.value=22;l.connect(lg).connect(o.frequency);q.type='bandpass';q.frequency.setValueAtTime(620,t);q.frequency.linearRampToValueAtTime(880,t+.25);q.frequency.linearRampToValueAtTime(480,t+.75);q.Q.value=1.3;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.8,t+.05);g.gain.setValueAtTime(.8,t+.5);g.gain.exponentialRampToValueAtTime(.001,t+.8);o.connect(q).connect(g).connect(master);o.start(t);l.start(t);o.stop(t+.82);l.stop(t+.82)}
let adim=0;function sofra(){for(const t of tabs)if(t.on){if(chase&&t.s<cs+1.6){t.on=false;t.m.visible=false;burst(t.x,.8,t.s,16,['#fffaf0','#ee3f5c','#5f8f35','#d99a3c'],5,.24,7);fx.crate();continue}
 if(Math.abs(t.s-P.s)<t.hd+.35&&Math.abs(t.x-P.x)<t.hw+.32&&P.y<t.h){if(P.ball>0||P.boost>0){t.on=false;t.m.visible=false;burst(t.x,.8,t.s,20,['#fffaf0','#ee3f5c','#5f8f35','#d99a3c'],5,.26,7);fx.crate();shake=.25}else hurt()}}}
function step(dt){tt+=dt;
 for(const p of plats){const ox=p.x;p.x=Math.sin(tt*1.15+p.ph)*1.5;p.d=p.x-ox}
 for(const c of crates)if(c.on&&c.y0>0&&Math.abs(c.s-P.s)<30){let f=c.y0>0?-99:0;f=floorAt(c.x,c.s);for(const d of crates)if(d!==c&&d.on&&d.s===c.s&&d.x===c.x&&d.y<c.y)f=Math.max(f,d.y+1.1);if(c.y>f+.001){c.vy-=28*dt;c.y=Math.max(f,c.y+c.vy*dt)}else c.vy=0}
 for(const g of geese){if(g.on){const ox=g.x;g.x=g.x0+Math.sin(tt*1.3+g.ph)*g.a;g.dir=g.x-ox}else if(g.fly>0&&g.fly<1.4){g.fly+=dt;g.m.position.x+=g.vx*dt;g.m.position.z-=12*dt;g.m.position.y+=g.up*dt;g.up-=20*dt;g.m.rotation.x-=14*dt;if(g.fly>=1.4)g.m.visible=false}}
 if(mode==='menu'){A.x=-1.5;A.s=-.9;A.y=0;A.rot=Math.PI*0}if(mode!=='play')return;
 if(dead){dead-=dt;if(dead<=0){load();spawn()}return}
 time+=dt;amca(dt);if(dead)return;P.boost=Math.max(0,P.boost-dt);P.lok=Math.max(0,P.lok-dt);const BO=P.boost>0,wasB=P.ball>0;P.ball=Math.max(0,P.ball-dt);if(wasB&&!P.ball){P.fat=0;P.inv=Math.max(P.inv,.5);burp();shake=.3;burst(P.x,P.y+1.3,P.s+1.2,14,['#b8e06a','#e6f5b8','#8fbf4d'],2.4,.3,2);toast('Geeeğk!')}const BALL=P.ball>0,HV=BO||BALL;sofra();if(dead)return;P.inv-=dt;P.rcd-=dt;P.buf-=dt;P.coy-=dt;
 if(inp.jump){P.buf=.15;inp.jump=false}
 /* yön */
 let ix=inp.x,iy=inp.y;if(chase){ix=-ix;iy=1}
 const mag=easy?0:Math.min(1,Math.hypot(ix,iy)),sp=BO?12.4:BALL?9:chase?8.2:P.fat?7:7.6;let tx=ix*sp,ts=iy*sp;if(chase){tx=ix*7;ts=sp}if(P.kz){tx=ix*8;ts=12}
 if(easy){inp.tgt=clamp(inp.tgt+ix*7*dt,-2.9,2.9);const e=inp.tgt-P.x;tx=clamp(e*11,BO?-12:-8.5,BO?12:8.5);const KY=LV===3&&P.gr&&kayAt(P.s);if(P.kz)inp.brake=false;ts=P.kz?12:inp.brake&&!chase&&!HV?0:chase||HV?sp:P.fat?6.9:KY?7.8:7.3;iy=ts?1:0;P.dx=0;P.ds=1;if(Math.abs(e)>.25){const l=Math.hypot(tx,7.3);P.dx=tx/l*.8;P.ds=Math.sqrt(1-P.dx*P.dx)}
  if(ts&&!HV&&!P.kz&&P.rcd<=0&&P.ram<=0&&(crates.some(c=>c.on&&c.s>P.s&&c.s-P.s<2.1&&Math.abs(c.x-P.x)<1&&P.y<c.y+1&&P.y+1.3>c.y)||geese.some(g=>g.on&&!g.cart&&g.s>P.s&&g.s-P.s<2.3&&Math.abs(g.x-P.x)<1.5&&Math.abs(g.y-P.y)<1)))inp.ram=true}
 if(!easy&&(mag>.12||chase)){const l=Math.hypot(tx,ts)||1;P.dx=tx/l;P.ds=ts/l}
 if(P.aim){if(P.gr)P.aim=0;else ts=P.aim}
 if(inp.ram){inp.ram=false;if(!BALL&&!P.aim&&!P.kz)if(P.rcd<=0&&(P.gr||P.airRam)){P.ram=.3;P.rcd=easy?.36:.5;if(!P.gr){P.airRam=false;P.vy=Math.max(P.vy,1.5)}fx.ram();burst(P.x,P.y+.2,P.s,6,['#f3e2c0','#fff'],2,.16,2)}}
 if(P.ram>0){P.ram-=dt;P.vx=P.dx*(chase?11.5:13.5);P.vs=P.ds*(chase?11.5:13.5)}else{const a=1-Math.exp(-(P.gr?(LV===3&&kayAt(P.s)?3:16):9)*dt);P.vx=lerp(P.vx,tx,a);P.vs=lerp(P.vs,ts,a)}
  if(P.buf>0&&P.coy>0){const SU=P.lok>0;P.vy=SU?14.6:10.6;P.gr=false;P.coy=0;P.buf=0;P.sq=SU?.4:.22;P.cut=!SU;if(SU){tone(420,1260,.3,'triangle',.3);burst(P.x,P.y+.2,P.s,10,['#ff8fb6','#ffffff'],2.4,.15,1.5)}else fx.jump();burst(P.x,P.y+.1,P.s,5,['#f3e2c0'],2,.13,1.5)}
 if(P.cut&&!easy&&!inp.jumpHeld&&P.vy>5){P.vy=5;P.cut=false}
 P.vy-=(P.vy<0?34:27)*dt;P.vy=Math.max(P.vy,-24);
 const pl=P.gr&&platAt(P.x,P.s);if(pl){P.x+=pl.d;inp.tgt+=pl.d}
 /* yatay hareket ve basamaklar */
 const nx=clamp(P.x+P.vx*dt,-2.9,2.9);if(floorAt(nx,P.s)<=P.y+.3)P.x=nx;
 const ns=Math.max(-6,P.s+P.vs*dt);if(floorAt(P.x,ns+.2*Math.sign(P.vs))<=P.y+.3)P.s=ns;else if(!P.gr&&P.vy<0&&floorAt(P.x,ns+.2)<=P.y+.85&&P.vs>0){P.s=ns+.1;P.y=floorAt(P.x,ns+.2)+.01;P.vy=0}
 const py=P.y;P.y+=P.vy*dt;
 /* kasalar */
 for(const c of crates){if(!c.on||Math.abs(c.s-P.s)>2.2)continue;const ox=.95-Math.abs(c.x-P.x),os=.95-Math.abs(c.s-P.s),top=c.y+1.08;
  if((P.ram>0||HV||P.kz)&&P.y<top&&P.y+1.3>c.y){const ax=c.x-P.x,as=c.s-P.s;if(Math.abs(ax)<(BALL?1.5:1.05)&&Math.abs(as)<(BALL?1.8:1.35)&&ax*P.dx+as*P.ds>-.5){smash(c);continue}}
  if(ox>0&&os>0&&P.y<top&&P.y+1.3>c.y){if(P.vy<=0&&py>=top-.4){smash(c);P.y=top;P.vy=inp.jumpHeld?11:7.5;P.cut=false;P.sq=.2;P.airRam=true;P.gr=false}
   else if(P.vy>0&&P.y+1.3-c.y<.35){P.vy=-1;smash(c)}
   else if(ox<os)P.x+=c.x>P.x?-ox:ox;else P.s+=c.s>P.s?-os:os}}
 /* zemin */
 const gy=groundY(P.x,P.s),was=P.gr;P.gr=false;
 if((P.vy<=0&&P.y<=gy+.02&&py>=gy-.45)||(LV===4&&was&&P.vy<=0&&P.y>gy&&P.y-gy<.7)){P.y=gy;if(!was&&P.vy<-6){P.sq=-.22;burst(P.x,P.y+.1,P.s,5,['#f3e2c0'],2,.12,1.5)}P.vy=0;P.gr=true;P.coy=.12;P.airRam=true;P.dj=false}
 if(P.y<-4.2){fxSplash();die(true);return}
 if(LV===5&&!dead)for(const h of hals)if(Math.abs(P.s-h.s)<.36&&P.y<1.2){const a=halA(h);if(P.x>a-.45&&P.x<a+h.L+.45){hurt();if(dead)return}}
 if(LV===4){if(!P.kz&&!P.kzB&&!P.kzX&&P.s>=kzS){if(Math.abs(P.x)>1.1||!P.gr)P.kzX=true}if(!P.kz&&!P.kzB&&!P.kzX&&P.s>=kzS&&P.s<kzS+1.5&&Math.abs(P.x)<=1.1&&P.gr){P.kz=true;toast('Kızağa bin!');tone(300,600,.2,'triangle',.3);P.sq=.3}
  if(P.kz&&P.s>=kzE){P.kz=false;shake=.4;fx.crate();burst(P.x,P.y+.4,P.s+1,22,['#7a4a25','#c9925a','#e8c25a'],5,.25,7);toast('Kızak bitti!')}
  for(const q of rampDef)if(P.kz&&P.gr&&P.s>q-1.4&&P.s<q+.1&&!dead){P.vy=12.5;P.gr=false;P.coy=0;P.sq=.4;P.cut=false;tone(200,700,.3,'triangle',.3);burst(P.x,P.y+.2,P.s,10,['#86c24f','#e9f3dc'],3,.15,2)}
  if(!kupGit&&P.s>CHASE-3){kupGit=true;kup2.visible=false;burst(0,.6,CHASE-3,26,['#f0a820','#b5683a','#ffc531'],5,.25,7);noise(.3,500,.6)}}
 for(const d of drums){d.t=Math.max(0,d.t-dt*3);if(Math.hypot(d.x-P.x,d.s-P.s)<1.2&&P.y<d.y+.95&&P.y>d.y-.2&&P.vy<=0){P.y=d.y+.9;P.vy=16.2;P.cut=false;P.gr=false;P.coy=0;P.airRam=true;P.sq=.35;d.t=1;fx.drum()}}
 for(const g of geese){const w=(g.cart?1.2:.95)+(BALL?.5:0),h=g.cart?1.45:1.45;if(g.on&&Math.abs(g.s-P.s)<1.2&&Math.abs(g.x-P.x)<w&&P.y<g.y+h&&P.y>g.y-1){if(HV||((P.ram>0||P.kz)&&!g.cart)){honk(g);if(g.cart){burst(g.x,1.2,g.s,18,['#f08a24','#f59a30','#2f7fb5'],5,.26,7);fx.crate()}}else if(P.vy<-1&&P.y>g.y+(g.cart?.9:.45)){if(!g.cart)honk(g,true);P.vy=inp.jumpHeld?11:8;P.cut=false;P.airRam=true;P.sq=.2}else if(Math.abs(g.s-P.s)<.85)hurt()}}
 for(const a of awns){a.t=Math.max(0,a.t-dt*3);if(P.vy<=0&&P.y<=AY+.05&&py>=AY-.55&&Math.abs(P.x-a.x)<1.85&&Math.abs(P.s-a.s)<a.hl+.25){const i=awns.indexOf(a),n=awns[i+1],ts=n?n.s:122.6,ny=n?AY:0,T=AV/27+Math.sqrt(2*(AV*AV/54+AY-ny)/34);P.y=AY+.02;P.vy=AV;P.gr=false;P.coy=0;P.cut=false;P.airRam=true;P.sq=.32;a.t=1;P.aim=(ts-P.s)/T;P.vs=P.aim;fx.drum()}}
 for(const o of loks)if(o.on&&Math.hypot(o.x-P.x,o.s-P.s)<1.35&&P.y<2.2){o.on=false;o.m.visible=false;P.lok=3.4;for(const f of[880,1175,1568])tone(f,f,.25,'triangle',.18);burst(o.x,1.2,o.s,12,['#ff8fb6','#ffffff'],3,.14,3);toast('Lokum! Süper zıplama')}
 for(const c of ceks)if(!c.on&&P.s>c.s&&P.s<c.s+3){c.on=true;shake=.35;noise(.5,500,.6);toast('Örtü çekildi!');for(const o of crates)if(o.on&&o.s>c.s&&o.s<c.s+24)o.pop=.12+(o.s-c.s)/26}
 for(const o of crates)if(o.on&&o.pop>0){o.pop-=dt;if(o.pop<=0){o.pop=0;smash(o);burst(o.x,o.y+1,o.s,8,['#ffffff','#3f6fb5'],2,.2,10)}}
 for(const o of dols)if(o.on&&P.ball<=0&&Math.hypot(o.x-P.x,o.s-P.s)<1.35&&P.y<2){o.on=false;o.m.visible=false;P.fat++;P.sq=.3;tone(240+P.fat*90,160+P.fat*90,.16,'sine',.5);noise(.08,900,.3);burst(o.x,1,o.s,6,['#5f8f35','#f4ead0'],2,.14,3);if(P.fat>=3){P.ball=4.2;P.ram=0;shake=.35;fx.drum();bleat();toast('Top gibi oldu!')}else toast(P.fat===1?'Ye yavrum, ye!':'Bir tane daha!')}
 if(key.on&&Math.hypot(key.x-P.x,key.s-P.s)<1.6&&Math.abs(key.y-P.y-.7)<1.8){key.on=false;key.m.visible=false;P.key=true;fx.bell();burst(key.x,key.y,key.s,14,['#ffc531','#fff3b8'],3,.15,4);toast(LV===1?'Amcanın pantolonunu yuttu!':LV===5?'Amcanın kravatını yuttu!':LV===4?'Amcanın kasketini yuttu!':LV===3?'Amcanın gözlüğünü yuttu!':'Amcanın anahtarını yuttu!')}
 for(const t of thorns)if(t.on&&Math.abs(t.s-P.s)<.75&&Math.abs(t.x-P.x)<1.05&&P.y<t.y+.6&&P.y>t.y-1){if(HV){t.on=false;t.m.visible=false;burst(t.x,t.y+.4,t.s,14,['#4c7a3a','#e06a8f','#f3e6c2'],5,.24,6);fx.crate();shake=.2}else if(P.kz){P.kz=false;P.kzB=true;t.on=false;t.m.visible=false;P.inv=1;P.vs=4;P.vy=5;P.gr=false;shake=.45;fx.crate();burst(P.x,P.y+.4,P.s,22,['#7a4a25','#c9925a','#8f8a86'],5,.25,7);toast('Kızak kırıldı!')}else hurt()}
 if(dead)return;
 for(const o of simits){if(o.p!=null)o.x=plats[o.p].x;if(o.on&&(!o.kz||P.kz)&&Math.abs(o.s-P.s)<1.25&&Math.abs(o.x-P.x)<1.35&&Math.abs(o.y-P.y-.7)<1.6){o.on=false;o.f=.16;got++;fx.simit();burst(o.x,o.y,o.s,3,['#ffd36b'],1.5,.09,2);hud()}}
 comboT-=dt;if(comboT<0)combo=0;
 for(const n of peps)if(n.on&&Math.hypot(n.x-P.x,n.s-P.s)<1.25&&Math.abs(P.y-n.y)<2){n.on=false;n.m.visible=false;P.boost=1.9;fx.pep();bleat();shake=.3;burst(n.x,1.2+n.y,n.s,16,['#ff5a1f','#ffc531','#e8271c'],4,.2,5);toast('Acı biber!')}
 for(const n of nazars)if(n.on&&Math.hypot(n.x-P.x,n.s-P.s)<1.1&&Math.abs(P.y-n.y)<2){n.on=false;n.m.visible=false;P.shield=true;fx.bell();toast('Nazar boncuğu bir kez korur');hud()}
 for(const b of bells){b.t=Math.max(0,b.t-dt);if(!b.on&&P.s>b.s){b.on=true;b.t=2.2;cp=b.s;cpKz=P.kz;save();fx.bell();burst(b.x,b.y+2.4,b.s,12,['#f0b429','#fff3d6'],3,.13,3);toast('Çan çaldı!')}}
 /* kovalamaca */
 if(!chase&&P.s>CHASE){chase=true;cs=P.s-LA.ara;cheese.visible=LV===1;shake=.6;bleat();toast(LV===5?'Halay geliyor!':LV===4?'Arılar!':'Kaç!',1);dedeSes(.8);A.role='';if(LV>=3)humOn()}
 if(chase){const gap=P.s-cs;cs+=clamp(7.5+(gap-LA.hedef)*.4,6.6,LA.hiz)*dt;if(LV===2){const a=Math.floor(cs/2.3);if(a!==adim){adim=a;shake=Math.max(shake,.13);tone(85,42,.16,'sine',.55);burst(0,.15,cs,4,['#e9cf9f','#fff3df'],2.5,.22,2.5)}}shake=Math.max(shake,.05);if(LV===1)shake=Math.max(shake,.05);if(P.s-cs<CR+LA.pay){toast(LV===1?'Peynir ezdi!':LV===5?'Halaya katıldın!':LV===4?'Arılar yakaladı!':LV===3?'Süpürge çekti!':'Teyze yakaladı!');die()}if(LV===3&&!dead){const g2=P.s-cs;if(g2<7.5)P.s-=(7.5-g2)*.3*dt}
  for(const c of crates)if(c.on&&c.s<cs+CR*.6&&c.s>CHASE){c.on=false;c.m.visible=false;burst(c.x,c.y+.5,c.s,5,['#c98743','#8a5426'],4,.25,5)}
  for(const t of thorns)if(t.on&&t.s<cs+1.6&&t.s>CHASE){t.on=false;t.m.visible=false;burst(t.x,.5,t.s,8,['#4c7a3a','#e06a8f'],4,.2,5)}
  if(P.s>END+1.5&&!dead)win()}
}
function fxSplash(){burst(P.x,-4,P.s,20,['#bff0ff','#fff','#58b8ee'],3,.2,9);noise(.4,900,.5)}
let sighed=false,tey=false;function sigh(){if(!AC)return;const t=AC.currentTime;for(const[f,d,at]of[[700,.9,0],[480,1.1,.12]]){const n=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();n.buffer=nBuf;n.loop=true;q.type='bandpass';q.Q.value=1.4;q.frequency.setValueAtTime(f*1.5,t+at);q.frequency.exponentialRampToValueAtTime(f*.6,t+at+d);g.gain.setValueAtTime(.001,t+at);g.gain.linearRampToValueAtTime(.3,t+at+.15);g.gain.exponentialRampToValueAtTime(.001,t+at+d);n.connect(q).connect(g).connect(master);n.start(t+at);n.stop(t+at+d)}}
function win(){humOff();if(LV===5)burst(1.2,1.4,END+1.85,10,['#ffffff','#f3c6d3'],3,.2,3);P.kz=false;sighed=tey=false;P.ball=P.fat=P.aim=P.lok=0;P.boost=0;mode='win';clr();$('br').hidden=$('bj').hidden=true;$('toast').className='';winT=0;shake=LV===1?.9:.3;cheese.visible=false;if(LV===3)burst(0,1,END+1,18,['#fff3df','#ffffff'],5,.3,4);else if(LV===1)burst(0,2.5,END-2,60,['#f6c431','#ffdf72','#d99a17'],7,.6,9);else if(LV===2)burst(0,1,END+1,24,['#fff3df','#e9cf9f'],5,.3,4);fx.crate();setTimeout(()=>mode==='win'&&fx.win(),LA.muzik);const st=[1,got===simits.length,deaths===0];document.querySelectorAll('#st svg').forEach((e,i)=>e.classList.toggle('on',!!st[i]));$('rA').textContent=P.key?'Bulundu':'Saklı kaldı';$('next').hidden=!(ux.acik&&ux.acik(LV+1));
 const best=ux.kaydet(LV,{yildiz:st,esya:P.key,sure:time});
 $('rT').textContent=fmt(time);$('rS').textContent=got+'/'+simits.length;$('rK').textContent=broke;$('rH').textContent=got===simits.length?'Bütün simitler senin!':LA.bitis;$('rD').textContent=deaths;$('rB').textContent=!best||time<best?'Yeni en iyi süren':'En iyi süren '+fmt(best);
 setTimeout(()=>{if(mode==='win')$('end').hidden=false},LA.kart)}
const fmt=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');

/* ---------- arayüz ---------- */
function hud(){$('nS').textContent=got+'/'+simits.length;$('nK').textContent=broke;$('nD').textContent=deaths;$('naz').hidden=!P.shield}
let toT;function toast(t,big){const e=$('toast');e.textContent=t;e.className=big?'big on':'on';clearTimeout(toT);toT=setTimeout(()=>e.className=big?'big':'',big?1100:1900)}
const touch=matchMedia('(pointer:coarse)').matches;let hintShown='';
const eh1=[[-5,6,touch?'Keçi kendi koşar, parmağını kaydırıp yönlendir':'Keçi kendi koşar, sol ve sağ okla yönlendir'],[9,16,'Kasalara ve kazlara kendisi toslar'],[20,30,touch?'Zıplamak için ekrana dokun':'Boşluk tuşuyla zıpla'],[33,36,'Acı biberi ye, her şeyi ez geç'],[92,97,'Dikenlere toslanmaz, yanından geç'],[103,108,'Davula bas, yükseğe fırla'],[152,164,touch?'Durmak için parmağını aşağı çekip tut':'Durmak için aşağı oku basılı tut'],[235,245,'Amcaya yakalanma, yanından geç'],[254,262,'Dikenlerden kaç, boşluklarda zıpla']];
const hints1=touch?[[-5,8,'Sol tarafta parmağını sürükleyip koş'],[10,16,'Tosla düğmesiyle kasaları kır'],[22,30,'Zıpla düğmesiyle boşluğu aş'],[36,42,'Kazlara tosla ya da üstlerine zıpla'],[33,36,'Acı biberi ye, her şeyi ez geç'],[92,97,'Dikenlere toslanmaz, yanından geç'],[103,108,'Davula bas, yükseğe fırla'],[254,262,'Keçi kendi koşar, sen sağa sola kaçır']]:[[-5,8,'Ok tuşlarıyla ya da WASD ile koş'],[10,16,'X ya da Shift ile kasalara tosla'],[22,30,'Boşluk tuşuyla zıpla'],[36,42,'Kazlara tosla ya da üstlerine zıpla'],[33,36,'Acı biberi ye, her şeyi ez geç'],[92,97,'Dikenlere toslanmaz, yanından geç'],[103,108,'Davula bas, yükseğe fırla'],[254,262,'Keçi kendi koşar, sen sağa sola kaçır']];
const eh2=[[-5,5,touch?'Kaydırıp yönlendir, dokunup zıpla':'Oklarla yönlendir, boşlukla zıpla'],[9,21,'Teyzenin dolmalarından üç tane ye'],[54,60,'Zıpla!'],[65,73,'El arabasına toslanmaz, boş taraftan geç'],[88,97,'Tenteler zıplatır, sen sağa sola ayarla'],[124,133,'Üç dolma daha, amcaya sürpriz var'],[263,274,'Yüksek masanın yanından geç'],[281,288,'Alçak sofranın üstünden zıpla']];
const eh3=[[-5,5,touch?'Kaydırıp yönlendir, dokunup zıpla':'Oklarla yönlendir, boşlukla zıpla'],[28,32,'Lokum ye, süper zıpla'],[33,38,'Baklava kulesine zıpla'],[63,70,'Muşamba kaygan, erken dön'],[112,114,'Mindere bas, zıpla'],[150,153,'Bakır tepsilere zıpla'],[228,231,'Çay arabasına toslanmaz, üstünden atla'],[268,274,'Süpürgeden kaç, tencerelerin yanından geç'],[278.5,284.3,'Tabak sırasının üstünden zıpla'],[304.5,310.5,easy?'Tabak yığınlarına kendisi toslar':'Tabak yığınlarına tosla']];
const eh4=[[-5,5,touch?'Kaydırıp yönlendir, dokunup zıpla':'Oklarla yönlendir, boşlukla zıpla'],[61,66,'Kızağın üstünden geç, bin!'],[67,73,'Kızakla hızlı, yürüyerek güvenli'],[86,90,'Kızakla rampadan uç, yürürken kütüğe zıpla'],[155,159,'Saman yığınına bas, zıpla'],[176,179,'Kütük sallara zıpla'],[218,223,'İneğe toslanmaz, üstünden zıpla'],[264,270,'Bal küpüne dokunma... çok geç!'],[277,283,'Arılardan kaç, saman rulolarının yanından geç'],[287,292.3,'Kütüğün üstünden zıpla']];
const eh5=[[-5,5,touch?'Kaydırıp yönlendir, dokunup zıpla':'Oklarla yönlendir, boşlukla zıpla'],[27,33,'Halay geçiyor! Boşluktan geç ya da üstünden zıpla'],[108,112,'Davula bas, zıpla'],[151,154,'Sallara zıpla'],[176,180,'Halaylar sıklaşıyor'],[229,233,'El arabasına toslanmaz, üstünden zıpla'],[268,274,'Halaydan kaç, hoparlörlerin yanından geç'],[279,284.3,'Bankın üstünden zıpla']];
const eh=LV===1?eh1:LV===3?eh3:LV===4?eh4:LV===5?eh5:eh2,hints=LV===1?hints1:LV===3?eh3:LV===4?eh4:LV===5?eh5:eh2;
function hint(){const h=mode==='play'&&!dead&&(easy?eh:hints).find(h=>P.s>=h[0]&&P.s<=h[1]);const t=h?h[2]:'';if(t!==hintShown){hintShown=t;if(t)$('hint').textContent=t;$('hint').className=t?'on':''}}
function start(){audio();$('br').hidden=$('bj').hidden=easy;$('end').hidden=$('pause').hidden=true;$('ui').hidden=false;reset();mode='play';bleat()}
$('again').onclick=start;$('next').hidden=true;$('next').onclick=()=>ux.gec(LV+1);$('evh').onclick=$('pzh').onclick=()=>ux.harita();$('rE').textContent=LA.esya;$('mu').classList.toggle('off',!!S.sessiz);
$('pz').onclick=()=>pause();$('res').onclick=()=>{audio();$('pause').hidden=true;mode='play'};$('rst').onclick=start;
function pause(){if(mode==='play'){mode='pause';$('pause').hidden=false;clr()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()},sig);
$('mu').onclick=()=>{S.sessiz=!S.sessiz;if(master)master.gain.value=S.sessiz?0:.5;$('mu').classList.toggle('off',S.sessiz);$('mu').setAttribute('aria-label',S.sessiz?'Sesi aç':'Sesi kapat')};
/* dokunmatik */
let jid=null,jx=0,jy=0;const pad=$('pad'),ring=$('ring'),nub=$('nub');
function setMode(e){easy=e;try{localStorage.keci_mod=e?'rahat':'klasik'}catch(_){}for(const b of document.querySelectorAll('[data-m]')){b.setAttribute('aria-pressed',String((b.dataset.m==='r')===e))}inp.tgt=P.x;inp.brake=false;$('br').hidden=$('bj').hidden=e;hintShown=''}
for(const b of document.querySelectorAll('#oyun [data-m]'))b.onclick=()=>setMode(b.dataset.m==='r');
let g0=0,gx=0,gy=0,sx=0,sy=0,ay=0,at=0,jumped=false;
function clr(){inp.brake=false;inp.x=inp.y=0;inp.jumpHeld=false;jid=null;ring.className='';nub.style.transform='';for(const k in keys)keys[k]=0}
pad.addEventListener('pointerdown',e=>{e.preventDefault();if(jid!==null){if(easy)inp.jump=true;return}jid=e.pointerId;try{pad.setPointerCapture(jid)}catch(_){}if(easy){g0=at=e.timeStamp;gx=sx=e.clientX;sy=ay=e.clientY;jumped=false;return}jx=e.clientX;jy=e.clientY;ring.style.left=jx+'px';ring.style.top=jy+'px';ring.className='on'});
pad.addEventListener('pointermove',e=>{if(e.pointerId!==jid)return;if(easy){const n=e.timeStamp;inp.tgt=clamp(inp.tgt+(chase?-1:1)*(e.clientX-gx)*5.8/Math.min(innerWidth*.48,230),-2.9,2.9);gx=e.clientX;if(!jumped&&ay-e.clientY>30){inp.jump=true;jumped=true;sy=ay=e.clientY;at=n}if(n-at>170){at=n;ay=e.clientY;jumped=false}inp.brake=e.clientY-sy>42;return}let dx=e.clientX-jx,dy=e.clientY-jy;const l=Math.hypot(dx,dy),m=46;if(l>m){if(l>m*1.5){jx+=dx*(1-m*1.5/l);jy+=dy*(1-m*1.5/l);ring.style.left=jx+'px';ring.style.top=jy+'px'}dx*=m/l;dy*=m/l}nub.style.transform=`translate(${dx}px,${dy}px)`;const d=l<7?0:1;inp.x=d*dx/m;inp.y=-d*dy/m;const q=Math.hypot(inp.x,inp.y);if(q>.45){inp.x/=q;inp.y/=q}});
for(const ev of['pointerup','pointercancel'])pad.addEventListener(ev,e=>{if(e.pointerId===jid){jid=null;if(easy&&ev==='pointerup'&&e.timeStamp-g0<350&&Math.hypot(e.clientX-sx,e.clientY-sy)<14)inp.jump=true;inp.brake=false;inp.x=inp.y=0;ring.className='';nub.style.transform=''}});
const btn=(id,dn,up)=>{const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();b.classList.add('dn');dn()});for(const ev of['pointerup','pointercancel','pointerleave'])b.addEventListener(ev,()=>{b.classList.remove('dn');up&&up()})};
btn('bj',()=>{inp.jump=inp.jumpHeld=true},()=>inp.jumpHeld=false);btn('br',()=>inp.ram=true);
for(const ev of['touchstart','touchmove','touchend'])$('ui').addEventListener(ev,e=>{if(!e.target.closest('.top'))e.preventDefault()},{passive:false});

/* klavye */
const keys={};const kb=()=>{const g=(...a)=>a.some(k=>keys[k])?1:0;let x=g('ArrowRight','KeyD')-g('ArrowLeft','KeyA'),y=g('ArrowUp','KeyW')-g('ArrowDown','KeyS');const l=Math.hypot(x,y)||1;inp.x=x/l;inp.y=y/l;if(easy){inp.x=x;inp.brake=y<0}};
addEventListener('keydown',e=>{if(mode!=='play')return;if(/^(Arrow|Space)/.test(e.code))e.preventDefault();if(e.repeat)return;keys[e.code]=1;if(e.code==='Space')inp.jump=inp.jumpHeld=true;else if(e.code==='KeyX'||e.code.startsWith('Shift'))inp.ram=true;else if(e.code==='Escape')pause();else kb()},sig);
addEventListener('keyup',e=>{keys[e.code]=0;if(e.code==='Space')inp.jumpHeld=false;else if(mode==='play'&&!e.code.startsWith('Shift')&&e.code!=='KeyX')kb()},sig);
addEventListener('blur',()=>pause(),sig);

/* ---------- kamera ve çizim ---------- */
const cp1=new T.Vector3(),cl=new T.Vector3(),cP=new T.Vector3(),cL=new T.Vector3();let cy=0;
function wantCam(){const por=cam.aspect<1,k=camT*camT*(3-2*camT);
 const a=[P.x*.75,cy+(por?5.4:4.5),-P.s+(por?7.6:7.4)],al=[P.x*.75,cy+.6,-P.s-4.5];
 const b=[P.x*.6,cy+(por?6.8:5.2),-P.s-(por?11.5:10.5)],bl=[P.x*.6,cy+.3,-P.s-(por?.6:-.2)];
 cP.set(lerp(a[0],b[0],k)+Math.sin(k*Math.PI)*3,lerp(a[1],b[1],k)+Math.sin(k*Math.PI)*3,lerp(a[2],b[2],k));cL.set(lerp(al[0],bl[0],k),lerp(al[1],bl[1],k),lerp(al[2],bl[2],k))}
function snapCam(){cy=P.y;wantCam();cp1.copy(cP);cl.copy(cL)}
const D=new T.Object3D();
/* sis içinde kalan küçük nesneleri çizme */
let uzT=0;function uzak(dt){uzT-=dt;if(uzT>0)return;uzT=.12;const yk=s=>s>P.s-26&&s<P.s+64;for(const L of[crates,thorns,peps,nazars,dols,tabs])for(const o of L)o.m.visible=o.on&&yk(o.s);for(const g of geese)g.m.visible=(g.on||(g.fly>0&&g.fly<1.4))&&yk(g.s);for(const L of[drums,plats,awns])for(const o of L)o.m.visible=yk(o.s);key.m.visible=key.on&&yk(key.s)}

const HQ=new T.Quaternion(),HY=new T.Vector3(0,1,0),H0=new T.Vector3(),H1=new T.Vector3(),H2=new T.Vector3(),HA=new T.Vector3(),HB=new T.Vector3();
function ev3(dt){if(LV!==3)return;
 for(const o of loks)if(o.on){o.m.rotation.y=tt*2;o.m.position.y=1+Math.sin(tt*3+o.s)*.14}
 if(mode==='play'&&dt)for(const t of thorns)if(t.on&&t.m.visible&&Math.abs(t.s-P.s)<30&&Math.random()<.06)burst(t.x+.1,t.y+1.25,t.s,1,['#ffffff'],.3,.22,1.4);
 /* teyze: başta masanın yanında, kovalamacada süpürgeyle */
 const vac=chase&&(mode==='play'||mode==='pause');VAC.visible=nozz.visible=vac;for(const h of hoses)h.visible=vac;
 if(mode==='play'||mode==='pause'){if(!chase&&P.s<75){TZ.visible=true;tA.visible=true;tP.visible=false;TZ.scale.setScalar(3.2);TZ.position.set(6.3,-4.6+Math.abs(Math.sin(tt*2))*.06,-16);TZ.rotation.set(0,-Math.atan2(P.x-6.3,P.s-16)*.5-.6,0)}
  else if(vac){TZ.visible=true;tA.visible=tP.visible=false;TZ.scale.setScalar(3.2);TZ.position.set(-6.4,-4.6+Math.abs(Math.sin(cs*.9))*.15,-(cs-2.6));TZ.rotation.set(0,-.55,Math.sin(cs*.9)*.04);
   const nx=lerp(nozz.position.x,P.x*.35,1-Math.exp(-3*dt));nozz.position.set(nx,0,-cs);nozz.rotation.z=Math.sin(tt*30)*.015;VAC.position.set(-8.2,-3.6,-(cs-7.5));
   H0.set(-8.2,-3.2,-(cs-8.9));H1.set(-4.3,2.4,-(cs-1.4));H2.set(nx,.95,-(cs-.35));for(let i=0;i<hoses.length;i++){const q=(u,o)=>{const w=1-u;return o.set(w*w*H0.x+2*w*u*H1.x+u*u*H2.x,w*w*H0.y+2*w*u*H1.y+u*u*H2.y,w*w*H0.z+2*w*u*H1.z+u*u*H2.z)};q(i/hoses.length,HA);q((i+1)/hoses.length,HB);const m=hoses[i];m.position.copy(HA).add(HB).multiplyScalar(.5);HB.sub(HA);m.scale.set(.19,HB.length()+.04,.19);m.quaternion.setFromUnitVectors(HY,HB.normalize())}
   if(mode==='play'&&dt&&Math.random()<.7){const p=ps[pi];p.t=p.l=.5;p.x=(Math.random()-.5)*5.6;p.y=.15+Math.random()*.5;p.s=cs+1.5+Math.random()*5;p.vx=(nx-p.x)*1.6;p.vy=1.5;p.vs=-9;p.z=.07+Math.random()*.06;p.r=0;pI.setColorAt(pi,C.set(['#ffffff','#f2e6cf','#d9a860'][Math.random()*3|0]));pi=(pi+1)%PN;pI.instanceColor.needsUpdate=true}
   if(hum)hum.g.gain.setTargetAtTime(mode==='play'?.22:0,AC.currentTime,.05)}
  else TZ.visible=false}
 /* bitiş: dondurma kabından dolma */
 if(mode==='win'){const w=winT;if(w>2.15&&w<3.4)head.rotation.x=lerp(head.rotation.x,.42,1-Math.exp(-8*dt));
  if(w>2.55){const u=Math.min(1,(w-2.55)*2.2);tubL.position.set(u*.4,.6+Math.sin(u*Math.PI)*1.1,u*.2);tubL.rotation.set(u*2.4,0,-u*1.2);if(!tub.userData.p){tub.userData.p=1;noise(.12,1800,.4);tone(300,900,.25,'triangle',.25);for(let i=0;i<wdol.length;i++){const d=wdol[i];d.x=tub.position.x;d.y=.7;d.s=-tub.position.z;d.vx=(i-1.5)*1.1;d.vy=7.5+i%2*1.6;d.vs=.3+Math.random()*.9;d.m.visible=true}}}
  for(const d of wdol)if(d.m.visible){d.vy-=16*dt;d.x+=d.vx*dt;d.y+=d.vy*dt;d.s+=d.vs*dt;if(d.y<.16){d.y=.16;d.vy=0;d.vx*=.8;d.vs*=.8}else d.m.rotation.x+=dt*9;d.m.position.set(d.x,d.y,-d.s);d.m.rotation.y+=dt*3}}
 else{tub.userData.p=0;tubL.position.set(0,.6,0);tubL.rotation.set(0,0,0);for(const d of wdol)d.m.visible=false}}

const KV=new T.Vector3();
function ev4(dt){if(LV!==4)return;
 sled.visible=P.kz&&mode!=='win';parkS.visible=!P.kz&&!P.kzB&&!(P.kzX&&P.s>kzS)&&P.s<kzS+3;dC.visible=!P.key;
 if(P.kz&&mode==='play'){legs.forEach((l,i)=>l.rotation.x=i<2?-1.1:1.2);body.position.y=-.18;body.rotation.x=-.12;if(dt&&P.gr&&Math.random()<.5)burst(P.x+(Math.random()-.5)*.8,P.y+.1,P.s-1,1,['#e9f3dc','#86c24f'],1.2,.12,1.5)}
 kup2.visible=!kupGit;
 /* arı sürüsü */
 const on=chase&&(mode==='play'||mode==='pause');beeI.visible=on||(mode==='win'&&winT>3);
 if(on){const cx=lerp(beeI.userData.x||0,P.x*.5,1-Math.exp(-3*dt));beeI.userData.x=cx;const cy2=Math.max(0,floorAt(0,cs))+1.4;bees.forEach((e,i)=>{e.a+=dt*e.w;e.b+=dt*e.w*.7;const R=1+e.r;D.position.set(cx+Math.cos(e.a)*R*1.4,cy2+Math.sin(e.b)*R*.8+Math.sin(tt*9+i)*.1,-(cs+Math.sin(e.a*1.3)*R*1.1));D.rotation.set(0,e.a+1.57,0);D.scale.setScalar(.24);D.updateMatrix();beeI.setMatrixAt(i,D.matrix)});beeI.count=BN;beeI.instanceMatrix.needsUpdate=true}
 /* bitiş: kafa bal küpünde */
 if(mode==='win'){const w=winT;if(w>2.15&&w<2.6)head.rotation.x=lerp(head.rotation.x,.5,1-Math.exp(-8*dt));
  if(w>2.5){head.getWorldPosition(KV);const u=Math.min(1,(w-2.5)*3);kup.position.lerp(KV.set(KV.x,KV.y+.5,KV.z+.28),u<1?u*.6:1);kup.rotation.x=lerp(0,Math.PI,u);kup.scale.setScalar(lerp(1,1.42,u));if(u>=.8)head.visible=false;if(!kup.userData.p){kup.userData.p=1;noise(.15,600,.5);tone(160,90,.3,'sine',.4)}}
  if(w>2.8){goat.rotation.z=Math.sin(w*7)*.16;goat.position.x=P.x+Math.sin(w*3.5)*.25;if(!kup.userData.q){kup.userData.q=1;setTimeout(()=>{if(mode==='win'&&AC){const t=AC.currentTime,o=AC.createOscillator(),q=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o.frequency.setValueAtTime(380,t);o.frequency.linearRampToValueAtTime(300,t+.5);q.type='lowpass';q.frequency.value=500;g.gain.setValueAtTime(.4,t);g.gain.exponentialRampToValueAtTime(.001,t+.55);o.connect(q).connect(g).connect(master);o.start(t);o.stop(t+.6)}},100)}}
  if(w>3){kup.getWorldPosition(KV);for(let i=0;i<5;i++){const a=tt*3+i*1.26;D.position.set(KV.x+Math.cos(a)*.95,KV.y-.2+Math.sin(tt*5+i)*.15,KV.z+Math.sin(a)*.95);D.rotation.set(0,-a,0);D.scale.setScalar(.12);D.updateMatrix();beeI.setMatrixAt(i,D.matrix)}beeI.count=5;beeI.instanceMatrix.needsUpdate=true}}
 else if(kup.userData.p){kup.userData.p=kup.userData.q=0;kup.position.set(.55,0,-(END+2.45));kup.rotation.set(0,0,0);kup.scale.setScalar(1);goat.rotation.z=0;head.visible=true}}

let sonY=false;
function ev5(dt){if(LV!==5)return;const pl=mode==='play'||mode==='pause';
 for(const h of hals){const on=pl&&h.s-P.s<48&&h.s-P.s>-12;if(!on){if(h.ms[0].visible)h.ms.forEach(m=>m.visible=false);continue}const a=halA(h),st=Math.sin(tt*7);
  h.ms.forEach((m,i)=>{m.visible=true;m.position.set(a+(h.dir>0?i:h.n-1-i)*.85+(h.dir>0?0:0),Math.abs(st)*.09,-h.s);m.rotation.set(0,0,Math.sin(tt*3.5)*.07)});h.md.rotation.x=Math.sin(tt*9)*.8}
 const ch=chase&&pl&&mode!=='win';
 HK.forEach((m,i)=>{m.visible=ch;if(ch){const sl=i<3?i:i+1;m.position.set(-2.6+sl*.87,Math.abs(Math.sin(cs*1.4))*.14,-(cs+1.2));m.rotation.set(0,Math.PI,Math.sin(cs*.7)*.08)}});hkMd.rotation.x=Math.sin(tt*10)*.9;
 if(ch){DE.visible=DE.visible&&true;DE.position.set(-2.6+3*.87,Math.abs(Math.sin(cs*1.4))*.14,-(cs+1.2));DE.rotation.set(0,0,Math.sin(cs*.7)*.08)}
 if(hum)hum.g.gain.setTargetAtTime(mode==='play'||mode==='win'?.8:0,AC.currentTime,.05);
 /* teyze misafirlerin arasında */
 if(pl&&!chase&&P.s<70){TZ.visible=true;tA.visible=true;tP.visible=false;TZ.scale.setScalar(1.08);TZ.position.set(4.3,Math.abs(Math.sin(tt*5))*.06,-16);TZ.rotation.set(0,-Math.atan2(P.x-4.3,P.s-16)*.6,0)}
 /* bitiş: pastaya dalış ve kapanış halayı */
 if(mode==='win'){const w=winT;
  if(w>2.1&&w<2.95){const u=w<2.5?(w-2.1)/.4:1-(w-2.5)/.45,e=u*u*(3-2*u);goat.position.x=lerp(P.x,.55,e);goat.position.z=lerp(-P.s,-(END+1.75),e);head.rotation.x=lerp(head.rotation.x,w<2.5?.6:-.15,1-Math.exp(-10*dt))}
  if(w>2.5&&!krema.visible){krema.visible=true;head.add(krema);krema.position.set(0,.1,0);cake.children[0].scale.set(1.15,.55,1.15);burst(1.2,1.3,END+1.85,30,['#ffffff','#f3c6d3','#d63d3d','#fff3df'],5,.28,7);noise(.25,700,.6);tone(220,90,.3,'sine',.5);shake=.35}
  cake.visible=w<4.3;
  if(w>4.3){const sw=Math.sin((w-4.3)*Math.PI*1.25)*.2,bob=Math.abs(Math.sin((w-4.3)*Math.PI*2.5))*.1,z=-P.s;
   const sl=[2.7,1.8,-.9,null,null,-2.7];HK.forEach((m,i)=>{m.visible=sl[i]!=null;if(m.visible){m.position.set(sl[i]+sw,bob,z);m.rotation.set(0,Math.PI,sw*.3)}});hkMd.rotation.x=Math.sin(tt*10)*.9;
   TZ.visible=true;tA.visible=true;tP.visible=false;TZ.scale.setScalar(1.08);TZ.position.set(-1.8+sw,bob,z);TZ.rotation.set(0,0,sw*.3);
   DE.visible=true;DE.position.set(.9+sw,bob,z);DE.rotation.set(0,0,sw*.3);
   goat.position.set(0+sw,bob,z);goat.rotation.set(0,0,sw*.25);
   if(!sonY&&w>4.8){sonY=true;toast('Devamı gelecek...',1);clearTimeout(toT)}
   if(!hum&&w>4.4)humOn()}}
 else{cake.visible=true;if(krema.visible){krema.visible=false;head.remove(krema);cake.children[0].scale.set(1,1,1)}if(sonY){sonY=false;$('toast').className=''}goat.rotation.z=0}}
function draw(dt){
 camT=clamp(camT+(chase?dt:-dt)/.9,0,1);if(P.gr||P.y<cy)cy=lerp(cy,Math.max(P.y,-1),1-Math.exp(-6*dt));else cy=lerp(cy,P.y,1-Math.exp(-1.5*dt));
 if(mode==='menu'){const a=.1+Math.sin(tt*.35)*.22;cam.position.set(Math.sin(a-.1)*4,2.2,-P.s-Math.cos(a-.1)*(cam.aspect<1?7.1:5.2));cam.lookAt(0,cam.aspect<1?.6:1.1,-P.s)}
 else if(mode==='win'){winT+=dt;{const po=cam.aspect<1,wx=LV===5?-.3:LV!==2?-.85:-1.15,u=LV!==2?0:clamp((winT-2.3)*2,0,1);if(LV===5&&winT>4.3){cp1.lerp(cP.set(0,2.8,-P.s-(po?9.6:7.6)),1-Math.exp(-2.2*dt));cl.lerp(cL.set(0,po?2:1.4,-P.s),1-Math.exp(-2.2*dt))}else{cp1.lerp(cP.set(wx,2.1,-P.s-(LV!==2?(po?(LV===5?7:6.2):5.4):lerp(po?6.9:5.6,po?7.4:6,u))),1-Math.exp(-4*dt));cl.lerp(cL.set(wx+(po?0:-1.7),po?(LV!==2?-.55:lerp(-.7,-.8,u)):1,-P.s),1-Math.exp(-4*dt))}}cam.position.copy(cp1);cam.lookAt(cl)}
 else{wantCam();const f=1-Math.exp(-14*dt);cp1.x=lerp(cp1.x,cP.x,f);cp1.y=lerp(cp1.y,cP.y,f);cp1.z=lerp(cp1.z,cP.z,f);cl.lerp(cL,f);cam.position.copy(cp1);cam.lookAt(cl)}
 shake=Math.max(0,shake-dt*1.3);if(shake>0&&!calm){cam.position.x+=(Math.random()-.5)*shake*.5;cam.position.y+=(Math.random()-.5)*shake*.5}
 {const want=(cam.aspect<1?70:52)+(P.boost>0&&mode==='play'&&!calm?13:0)+(P.kz&&mode==='play'&&!calm?7:0);if(Math.abs(cam.fov-want)>.05){cam.fov=lerp(cam.fov,want,1-Math.exp(-7*dt));cam.updateProjectionMatrix()}}
 const hot=P.boost>0&&mode==='play',ok=mode==='win'&&winT>.75&&(LV===1||winT<(LV>2?2.8:3.05)),amOk=mode==='win'&&winT>.75&&(LV===1||winT<(LV>2?2.9:3.3)),sc=(chase&&mode!=='menu'&&!ok)||(P.ball>0&&mode==='play');if(LV>1&&mode==='win'&&winT>(LV>2?2.8:3.05)&&!tey){tey=true;bleat();setTimeout(()=>mode==='win'&&dedeSes(.6),300)}fS.visible=sc||hot;fR.visible=ok;fN.visible=!sc&&!ok&&!hot;sweat.forEach((m,i)=>{const u=(tt*1.5+i*.25)%1,k=i%2?1:-1;m.visible=sc;m.position.set(k*(.36+u*.22),.42+Math.sin(u*Math.PI)*.22-u*.25,-.15);m.scale.setScalar(1.2-u*.6)});if(sc||hot){const w=1+Math.sin(tt*31)*.025;fS.scale.set(w,1/w,1)}lids.visible=fN.visible&&!(P.inv>1&&deaths)&&!(mode==='menu'&&Math.sin(tt*.9)>.985);if(hot&&!dead&&dt){for(let i=0;i<2;i++)burst(P.x+(Math.random()-.5)*.4,P.y+.5+Math.random()*.4,P.s-.6,1,[['#ff5a1f','#ffc531','#e8271c','#fff3b8'][Math.random()*4|0]],.9,.19,2)}const bl=P.ball>0&&mode==='play',lk=P.lok>0&&mode==='play'&&!hot&&!bl;$('pep').hidden=!hot&&!bl&&!lk;$('pb').style.transform=`scaleX(${bl?P.ball/4.2:lk?P.lok/3.4:P.boost/1.9})`;$('pb').style.background=bl?'#7fb243':lk?'#ff7fb0':'#ff5a1f';
 /* amca canlandırma */
 {const run=A.role==='run'&&mode==='play',pan=run||A.fly>0||A.role==='selam'||mode==='menu'||(mode==='win'&&!amOk);if(mode==='win'){const f=1-Math.exp(-5*dt);A.x=lerp(A.x,LV===2?-2.4:-1.75,f);A.s=lerp(A.s,P.s-.15,f);A.flat=0;A.y=lerp(A.y,0,f);A.rot=0;A.fly=0;if(!amOk)A.run+=dt*17}dE.visible=!amOk;dM.visible=!amOk;dR.visible=amOk;DE.visible=!(A.fly>1.6)&&!(LV>2&&chase&&camT<.85&&mode==='play');DE.position.set(A.x,A.y,-A.s);DE.rotation.set(0,A.rot,0);dB.rotation.x=A.fly>0?-A.fly*9:run?-.2:0;DE.scale.set(1.06*(A.flat>0?1.5:1),1.06*(A.flat>0?(A.flat<.25?lerp(1.25,.1,A.flat/.25):.1):1),1.06*(A.flat>0?1.5:1));if(LV===3){DE.scale.x*=1.22;DE.scale.z*=1.22}dB.position.y=run?Math.abs(Math.sin(A.run))*.14:Math.abs(Math.sin(tt*6))*.03;
  const w=Math.sin(tt*(run?22:13))*.16;dA.forEach((a,i)=>{const k=i?1:-1;a.rotation.z=pan?k*(2.65+w*k):k*(1.25+Math.sin(tt*5)*.2);a.rotation.x=pan?0:.55});dL.forEach((l,i)=>l.rotation.x=A.fly>0?Math.sin(tt*25+i*3)*.9:run||A.run&&A.role[0]==='b'?Math.sin(A.run+i*Math.PI)*(run?1:.5):0);
  const e=pan?1.35+Math.sin(tt*20)*.05:1;dE.scale.set(e,e*(pan?1.2:1),1.1);dM.scale.set(1,pan?1.35+Math.sin(tt*17)*.2:.25,1);dM.position.y=pan?-.36:-.27;dC.position.y=pan?.46+Math.abs(Math.sin(tt*9))*.07:.33;dC.rotation.z=pan?-.16:0;if(amOk){const u=Math.min(1,(winT-.75)*3),w=Math.sin(winT*4)*.16;dA[0].rotation.set(0,0,-.35-Math.sin(winT*2)*.05);dA[1].rotation.set(.75*u,0,(2.72+w)*u);dB.position.y=0;dB.scale.set(1+Math.sin(winT*2.6)*.02,1+Math.sin(winT*2.6)*.025,1);dH.rotation.x=.08+Math.sin(winT*2.6)*.06;dL.forEach(l=>l.rotation.x=0)}else{dB.scale.set(1,1,1);dH.rotation.x=0}dH.rotation.y=run?Math.sin(tt*5)*.25:0}
 for(const n of peps)if(n.on){n.m.rotation.y=tt*2.2;n.m.position.y=n.y+1.1+Math.sin(tt*4)*.12}
 /* keçi canlandırma */
 goat.position.set(P.x,P.y,-P.s);const tf=mode==='menu'||mode==='win'?(mode==='win'?0:-.1):Math.atan2(-P.dx,P.ds);let df=tf-P.face;df=Math.atan2(Math.sin(df),Math.cos(df));P.face+=df*(1-Math.exp(-16*dt));goat.rotation.y=P.face;
 const v=mode==='play'?Math.hypot(P.vx,P.vs):0;P.run+=v*dt*2.1;P.sq*=Math.exp(-9*dt);body.scale.set(1-P.sq*.6,1+P.sq,1-P.sq*.6);
 const rm=P.ram>0&&mode==='play';legs.forEach((l,i)=>{const ph=(i===0||i===3)?0:Math.PI;l.rotation.x=!P.gr&&mode==='play'?(i<2?-.9:.9):Math.sin(P.run+ph)*Math.min(1,v/6)*.95});
 body.position.y=P.gr?Math.abs(Math.sin(P.run))*.1*Math.min(1,v/6):0;body.rotation.x=rm?-.32:(P.gr?0:clamp(P.vy*.025,-.3,.25));
 head.rotation.x=lerp(head.rotation.x,rm?-1:(mode==='win'?(ok?.14+Math.sin(winT*2.6)*.1:0):Math.sin(P.run*2)*.07*Math.min(1,v/6)),1-Math.exp(-25*dt));head.position.z=rm?-.78:-.62;head.rotation.z=mode==='menu'?Math.sin(tt*1.4)*.12:0;head.rotation.y=mode==='menu'?Math.sin(tt*.8)*.25:0;
 if(mode==='win'){P.y=Math.max(0,P.y-dt*5);P.x=lerp(P.x,0,1-Math.exp(-5*dt));P.gr=true;if(ok){const w=Math.sin(winT*2.6);body.scale.set(1+w*.03,1+w*.03,1);if(!sighed){sighed=true;sigh();for(const[x,y]of[[P.x,1.25],[A.x,1.85]])burst(x,y,P.s+.9,5,['#ffffff','#eef8ff'],.7,.16,.6)}}}
 {const tg=P.ball>0?1:P.fat*.3;P.fv=lerp(P.fv,tg,1-Math.exp(-(tg>P.fv?11:8)*dt));const f=P.fv,rad=.42+f*.6;belly.visible=f>.04;belly.scale.setScalar(rad);belly.position.set(0,.82+f*.2,.05);head.position.y=1.3+f*.22;head.position.z=(rm?-.78:-.62)-f*.42;legs.forEach((l,i)=>{const k=i%2?1:-1;l.position.set(k*(.22+f*.5),.52-f*.02,(i<2?-.3:.38)*(1+f*.4));l.rotation.z=k*f*.85});
  if(P.ball>0&&mode==='play'){P.roll+=v*dt/1.05;const a=-P.roll;body.rotation.x=a;body.position.set(0,1.02-1.02*Math.cos(a)+Math.abs(Math.sin(P.roll))*.16,-1.02*Math.sin(a))}else{P.roll=0;body.position.x=body.position.z=0}}
 if(!dead)goat.visible=!(P.inv>0&&deaths&&mode==='play'&&Math.sin(tt*40)>.3);
 let by=groundY(P.x,P.s);for(const a of awns)if(Math.abs(P.x-a.x)<1.6&&Math.abs(P.s-a.s)<a.hl)by=AY;blob.visible=!dead&&by>-50;blob.position.set(P.x,Math.max(by,P.y>2&&0)+.03,-P.s);if(by>-50)blob.position.y=by+.03;blob.scale.setScalar(clamp(1.1-(P.y-by)*.1,.5,1.1)*(1+P.fv*.8));
 charm.visible=P.shield&&!dead&&mode!=='win';charm.position.set(P.x+Math.cos(tt*2.5)*1,P.y+1.5+Math.sin(tt*3)*.15,-P.s+Math.sin(tt*2.5)*1);charm.rotation.y=tt*2;
 uzak(dt);for(const w of millW)w.rotation.x=tt*.8;for(const p of plats)p.m.position.x=p.x;
 for(const c of crates)if(c.on)c.m.position.y=c.y+.54;
 for(const g of geese)if(g.on){g.m.position.set(g.x,g.y+Math.abs(Math.sin(tt*7+g.ph))*.07,-g.s);if(g.cart){g.m.position.y=g.y;g.m.rotation.y=lerp(g.m.rotation.y,g.dir>0?-1.57:1.57,.12)}else{g.m.rotation.y=lerp(g.m.rotation.y,g.dir>0?-1.1+Math.PI:1.1+Math.PI,.15);g.m.rotation.z=Math.sin(tt*7+g.ph)*.1}}
 for(const d of drums){const k=Math.sin(d.t*14)*d.t*.25;d.m.scale.set(1+k,1-k,1+k)}
 for(const n of nazars)if(n.on){n.m.rotation.y=Math.sin(tt*2)*.7;n.m.position.y=n.y+1+Math.sin(tt*3)*.12}
 for(const b of bells)b.bell.rotation.z=Math.sin(b.t*14)*b.t*.35;
 let sn=0;for(const o of simits){if(o.f>0)o.f-=dt;if((!o.on&&o.f<=0)||Math.abs(o.s-P.s)>62||mode==='menu')continue;const k=o.f>0?1-o.f/.16:0;D.position.set(lerp(o.x,P.x,k),lerp(o.y+Math.sin(tt*3+o.s)*.07,P.y+1.1,k),lerp(-o.s,-P.s-.5,k));D.rotation.set(0,tt*2.4+o.s*.3,0);D.scale.setScalar(mode==='menu'?0:o.on?1.05:o.f>0?1.05*(1-k*.6):0);D.updateMatrix();simI.setMatrixAt(sn++,D.matrix)}simI.count=sn;simI.instanceMatrix.needsUpdate=true;
 ps.forEach((p,i)=>{if(p.t>0){p.t-=dt;p.vy-=16*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.s+=p.vs*dt;p.r+=dt*9}D.position.set(p.x,p.y,-p.s);D.rotation.set(p.r,p.r*.7,0);D.scale.setScalar(p.t>0?p.z*Math.min(1,p.t*4):0);D.updateMatrix();pI.setMatrixAt(i,D.matrix)});pI.instanceMatrix.needsUpdate=true;
 if(cheese.visible){cheese.position.set(0,CR+Math.abs(Math.sin(tt*9))*.12,-cs);cheese.rotation.x=-cs/CR;if(mode==='play'&&Math.random()<.4)burst((Math.random()-.5)*3,.2,cs,1,['#e9cf9f'],2,.3,3)}
 for(const o of dols)if(o.on){o.m.rotation.set(0,tt*2,.25);o.m.position.y=1+Math.sin(tt*3.5+o.s)*.12}
 if(key.on){key.m.rotation.y=tt*2.5;key.m.position.y=key.y+Math.sin(tt*3)*.15}
 for(const a of awns){const k=Math.sin(a.t*12)*a.t;a.m.position.y=AY-k*.28;a.m.scale.y=1+k*.3}
 /* teyze */
 {let x=2.35,s=P.s<70?11:124,y=0,sc=1.08,ry=-Math.atan2(P.x-x,P.s-s),ten=false,eg=0;TZ.visible=LV===2&&(P.s<150||mode==='win'||chase);if(LV>2){TZ.visible=false}if(mode==='menu'){x=1.55;s=-.7;ry=0}
  else if(mode==='win'){ten=true;const u=clamp((winT-2.5)*2.2,0,1),e=u*u*(3-2*u);TZ.visible=LV===2&&u>0;x=-1.2;s=P.s-.55;y=lerp(-2.7,.12,e);ry=0}
  else if(chase){ten=true;sc=1.95;s=cs;TZ.userData.x=x=lerp(TZ.userData.x||0,P.x*.5,1-Math.exp(-2*dt));y=cartY(cs)+Math.abs(Math.sin(cs/2.3*Math.PI))*.4;ry=Math.sin(cs/2.3*Math.PI)*.1;eg=-.1}
  tP.visible=ten;tA.visible=!ten;TZ.scale.setScalar(sc);TZ.position.set(x,y+(ten?0:Math.abs(Math.sin(tt*5))*.06),-s);TZ.rotation.set(eg,ry,chase&&mode==='play'?Math.cos(cs/2.3*Math.PI)*.07:0);tH.rotation.z=Math.sin(tt*3)*.1;tA.rotation.x=.08+Math.sin(tt*4)*.1;tA.position.z=-.04-Math.max(0,Math.sin(tt*4))*.12;tP.position.y=mode==='win'?.86:1.16;tP.position.z=mode==='win'?-.1-clamp((winT-3.2)*1.5,0,1)*.28:0;if(chase&&mode==='play'&&dt&&Math.random()<.1)burst(x,4,s+1.6,1,['#5f8f35'],1.2,.3,3)}
 ev3(dt);ev4(dt);ev5(dt);sun.position.set(P.x-9,22,-P.s+(camT>.5?-9:9));sun.target.position.set(0,0,-P.s-(camT>.5?-1:5));far.position.z=-P.s;
 $('bar').style.transform=`scaleX(${clamp(P.s/END,0,1)})`;hint();R.render(scene,cam)}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* telefon zorlanırsa çözünürlüğü kademeli düşür; işe yaramazsa (ör. düşük güç modu) geri al */
let kO=0,kT=0,kN=0,kOnce=0;function kalite(ham){if(mode!=='play'||S.kBitti||ham>.25)return;kT+=ham;kN++;if(kT<2)return;kO=kT/kN;kT=kN=0;
 if(kOnce){if(kO>kOnce*.9){S.oran=S.oranE;S.kBitti=true;size();return}kOnce=0}
 const o=Math.min(devicePixelRatio||1,S.oran||2);if(kO>1/45&&o>1.25){S.oranE=o;S.oran=Math.max(1.25,o-.4);kOnce=kO;size()}}
let last=0,acc=0;function loop(t){if(bitti)return;requestAnimationFrame(loop);const ham=(t-last)/1000||0,dt=Math.min(.05,ham);last=t;kalite(ham);if(window.__manual)return;if(mode!=='pause'){if(stop>0)stop-=dt;else{acc+=dt;while(acc>=1/120){step(1/120);acc-=1/120}}}music();draw(mode==='pause'?0:dt)}
setMode(easy);save();spawn();hud();{const g=[];scene.traverse(o=>{if(o.frustumCulled){g.push(o);o.frustumCulled=false}});const v=[];scene.traverse(o=>{if(!o.visible){v.push(o);o.visible=true}});R.render(scene,cam);for(const o of g)o.frustumCulled=true;for(const o of v)o.visible=false}
start();last=performance.now();requestAnimationFrame(loop);
window.__k={LV,hals,halA,HK,cake,krema,kzS,kzE,rampDef,loks,raf,kay,ZEM,floorAt,bells,CHASE,oldur:()=>{P.inv=0;P.shield=false;die()},dols,awns,tabs,key,TZ,cam,scene,goat,DE,A,peps,setMode,P,inp,step,draw,start,get:()=>({mode,chase,cs,deaths,got,broke,time,dead,cp}),setCp:s=>{cp=s;spawn()},crates,geese,thorns,plats,simits,seg,R};
return()=>{bitti=true;mode='kapali';humOff();ab.abort();clearTimeout(toT);if(master)master.disconnect();scene.traverse(o=>{if(o.geometry)o.geometry.dispose()});R.dispose();R.forceContextLoss()}}
