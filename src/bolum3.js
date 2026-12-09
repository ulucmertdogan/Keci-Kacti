/* 3. bölüm: Teyzenin evi. Keçi dev bir sofranın üstünde koşar. raf: baklava kuleleri (sadece lokumla çıkılır), kay: kaygan muşamba */
const lerp=(a,b,t)=>a+(b-a)*t;
export default function(){
const W=3.2,END=400,CHASE=268;
const seg=[[-12,58,W,0],[61,104,W,0],[107.5,150,W,0],[170.5,222,W,0],[225.5,292,W,0],[295,320,W,0],[323,352,W,0],[355.3,420,W,0]];
const plats=[[154,0],[160,1],[166,2]].map(([s,ph])=>({s,ph,x:0,hw:1.4,hl:2,d:0}));
/* [başlangıç, bitiş, x, yarı genişlik, yükseklik] */
const raf=[[38,44,1.95,.95,3.4],[47,53,-1.95,.95,3.4],[180,186,-1.95,.95,3.4],[189,195,1.95,.95,3.4],[257,263,1.95,.95,3.4]];
const kay=[[66,100],[198,220]],cekDef=[67,199],lokDef=[[1.2,32],[-.6,175.5],[0,252]];
const crateDef=[],simitDef=[],geeseDef=[],thornDef=[],dolDef=[],tabDef=[],awnDef=[];
const drumDef=[[0,114,0]],nazarDef=[[2.2,110,0],[-1.8,254.5,0]],pepDef=[[0,124.5,0]],bellDef=[[-2.6,63,0],[-2.6,109,0],[-2.6,172,0],[-2.6,227,0],[-2.6,264.5,0],[0,325,0]],keyDef=[1.95,193.5,4.5];
const cr=(x,s,y=0,n=1)=>{for(let i=0;i<n;i++)crateDef.push([x,y+i*1.1,s,0])},row=(s,n=1)=>{for(const x of[-2.75,-1.65,-.55,.55,1.65,2.75])cr(x,s,0,n)};
const si=(x0,s0,x1,s1,n,y=0,f)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;simitDef.push([lerp(x0,x1,t),y+.75,lerp(s0,s1,t),f])}};
const arcY=(t,vy)=>{const tu=vy/27;return t<tu?vy*t-13.5*t*t:vy*vy/54-17*(t-tu)**2};
const arc=(s0,y0,v,vy,a,b,n,x0=0,x1=x0)=>{for(let i=0;i<n;i++){const s=lerp(a,b,n>1?i/(n-1):0);simitDef.push([lerp(x0,x1,n>1?i/(n-1):0),y0+.75+arcY((s-s0)/v,vy),s,1])}};
const kedi=(x,s,a)=>geeseDef.push([x,s,0,a,0]),araba=(s,a=1.9)=>geeseDef.push([0,s,0,a,1]);
/* 1: sofra başı, ilk tabaklar, ilk lokum ve baklava kuleleri */
si(0,5,0,10,3);cr(-1.2,16);cr(0,16,0,2);cr(1.2,16);si(0,19,0,24,3);
si(1.95,39,1.95,43,3,3.4,1);si(-1.95,49.5,-1.95,52.5,3,3.4,1);arc(57.4,0,7.3,10.6,58.4,61,3);
/* 2: kaygan muşamba */
si(0,63,0,65,2);cr(-1.5,72);cr(1.5,76);cr(-1.5,80);cr(1.5,83);si(-1.5,70,1.5,78,4);
thornDef.push([-1.6,84,0],[1.6,90.5,0],[-1.6,97,0]);si(1.6,83,1.6,85,2);si(-1.6,89.5,-1.6,91.5,2);si(1.6,96,1.6,98,2);arc(103.4,0,7.3,10.6,104.4,107,3);
/* 3: minder, biber, amca, kedi */
si(0,109.5,0,112,2);arc(114,.9,7.3,16.2,115.5,121.5,5);si(0,127,0,131,3);kedi(0,139,1.8);row(144);si(0,134,0,137,2);si(0,146.5,0,148.5,2);
plats.forEach((p,i)=>simitDef.push([0,.8,p.s+.8,0,i]));
/* 4: ikinci lokum, kuleler, gözlük, ikinci muşamba */
si(0,171.5,0,173,2);si(-1.95,181,-1.95,185,3,3.4,1);si(1.95,192,1.95,194.5,2,3.4,1);
for(const s of[202,207,212])cr(s%2?1.5:-1.5,s);thornDef.push([-1.6,204,0],[1.6,210.5,0],[-1.6,217,0]);si(1.6,203,1.6,205,2);si(-1.6,209.5,-1.6,211.5,2);si(1.6,216,1.6,218,2);arc(221.4,0,7.3,10.6,222.4,225,3);
/* 5: çay arabaları, kedi, son kule */
araba(234.5);araba(242,1.8);si(0,230.5,0,231.5,2);si(0,238.1,0,239.1,2);kedi(0,248,1.6);si(0,250,0,251,2);si(1.95,258,1.95,262,3,3.4,1);
/* 6: süpürge kovalamacası: alçak tabak sırası (zıpla), dev tencere (yanından geç) */
tabDef.push([-1.55,277,1],[0,284.5,0],[1.55,305,1],[0,333.5,1],[1.4,339.5,1],[0,344.5,0],[-1.4,383,1]);thornDef.push([-1.9,300,0],[2,362,0],[.3,362,0]);row(311);row(370,2);
si(0,268,0,271,3);si(1.7,275.5,1.7,279,3);arc(282.8,0,8.2,10.6,283.4,286.2,3);arc(291.4,0,8.2,10.6,292.4,294.6,3);si(1.6,297.5,1.6,300.5,3);si(-1.7,303.5,-1.7,307,3);si(0,313,0,317,3);arc(319.4,0,8.2,10.6,320.4,323.2,3);
si(-2.1,331.5,-2.1,335,3);si(-1.9,338,-1.9,341,3);arc(343,0,8.2,10.6,343.6,346.4,3);arc(351.4,0,8.2,10.6,352.4,354.4,3);si(-2,360.5,-2,364,3);si(1.7,381,1.7,385,3);si(0,389,0,395,4);
const zem=seg.concat(raf.map(r=>[r[0],r[1],r[3],r[4],r[2]]));
for(const o of simitDef)if(!o[3]&&o[4]==null){let y=-99;for(const g of zem)if(o[2]>g[0]-.5&&o[2]<g[1]+.5&&Math.abs(o[0]-(g[4]||0))<=g[2]+.2)y=Math.max(y,g[3]);if(y>-50)o[1]=Math.max(o[1],y+.75)}
return{W,END,CHASE,seg,plats,crateDef,simitDef,geeseDef,thornDef,drumDef,nazarDef,bellDef,pepDef,awnDef,dolDef,tabDef,AY:.9,AV:13,keyDef,raf,kay,cekDef,lokDef}}
