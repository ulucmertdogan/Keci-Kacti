/* 4. bölüm: Yayla. Plato (y=6), kızakla yokuş aşağı, dere ve kütük sallar, kovanlar, arı kovalamacası.
   seg: [başlangıç, bitiş, yarı genişlik, y, x kayması, bitiş y (yokuş)] */
const lerp=(a,b,t)=>a+(b-a)*t;
export default function(){
const W=3.2,END=408,CHASE=276,kzS=66,kzE=150;
const seg=[[-12,58,W,6],[61,66,W,6],[66,92,W,6,0,3.6],[93.6,98.4,.85,3.2,0,null,1],[99,124,W,2.6,0,1.2],[125,129.4,.85,1.1,0,null,1],[130,152,W,1,0,0],[152,176,W,0],[196.5,238,W,0],[241.5,300,W,0],[303,328,W,0],[331,360,W,0],[363.3,428,W,0]];
const fY=s=>{let y=-99;for(const g of seg)if(s>=g[0]-.01&&s<=g[1]+.01)y=Math.max(y,g[5]!=null?g[3]+(g[5]-g[3])*(s-g[0])/(g[1]-g[0]):g[3]);return y>-50?y:0};
const plats=[[180,0],[186,1],[192,2]].map(([s,ph])=>({s,ph,x:0,hw:1.4,hl:2,d:0}));
const rampDef=[90.5,122.5];
const crateDef=[],simitDef=[],geeseDef=[],thornDef=[],dolDef=[],tabDef=[],awnDef=[];
const drumDef=[[0,160,0]],nazarDef=[[2.2,47,6],[-1.8,258,0]],pepDef=[[0,206.5,0]],keyDef=[0,164.4,5.6];
const bellDef=[[-2.6,62,6],[-2.6,100.5,fY(100.5)],[-2.6,153,0],[-2.6,198,0],[-2.6,243,0],[-2.6,270,0],[0,333,0]];
const cr=(x,s,n=1)=>{for(let i=0;i<n;i++)crateDef.push([x,fY(s)+i*1.1,s,0])},row=(s,n=1)=>{for(const x of[-2.75,-1.65,-.55,.55,1.65,2.75])cr(x,s,n)};
const si=(x0,s0,x1,s1,n,y=0,f)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;simitDef.push([lerp(x0,x1,t),y+.75,lerp(s0,s1,t),f])}};
const arcY=(t,vy)=>{const tu=vy/27;return t<tu?vy*t-13.5*t*t:vy*vy/54-17*(t-tu)**2};
const arc=(s0,y0,v,vy,a,b,n,x0=0,x1=x0)=>{for(let i=0;i<n;i++){const s=lerp(a,b,n>1?i/(n-1):0);simitDef.push([lerp(x0,x1,n>1?i/(n-1):0),y0+.75+arcY((s-s0)/v,vy),s,1])}};
const tavuk=(x,s,a)=>geeseDef.push([x,s,fY(s),a,0]),inek=(s,a=1.9)=>geeseDef.push([0,s,0,a,1]),kaya=(x,s)=>thornDef.push([x,s,fY(s)]);
/* 1: yayla evleri (plato) */
si(0,5,0,10,3);cr(-1.2,16);cr(0,16,2);cr(1.2,16);si(0,19,0,24,3);tavuk(0,30,1.8);si(-1.8,34,1.8,42,5);tavuk(0,41,2);si(0,45,0,50,3);row(52);si(0,53.5,0,56,2);arc(57.4,6,7.3,10.6,58.4,61,3);si(0,62.5,0,65,2);
/* 2: kızakla yokuş aşağı */
si(0,68,0,72,3);kaya(-1.6,75);kaya(1.6,81);kaya(-1.6,87);cr(0,78);cr(0,84);si(1.6,74,1.6,76,2);si(-1.6,80,-1.6,82,2);si(1.6,86,1.6,88,2);arc(90.5,fY(90.5),12,12.5,92.5,98.5,4);
si(0,101,0,104,2);tavuk(0,106,1.8);kaya(1.6,111);kaya(-1.6,117);si(-1.6,110,-1.6,112,2);si(1.6,116,1.6,118,2);arc(122.5,fY(122.5),12,12.5,124.5,130,4);
si(0,132,0,136,3);kaya(0,144.5);si(-1.8,139.5,-1.8,147,4);
/* 3: saman yığını, kasket, dere salları */
si(0,154,0,158,2);arc(160,.9,7.3,16.2,161.5,167.5,5);si(0,170,0,175,3);plats.forEach((p,i)=>simitDef.push([0,.8,p.s+.8,0,i]));
/* 4: biber, amca, inekler */
si(0,199,0,203,3);si(0,208,0,212,3);inek(224);inek(231.5,1.8);si(0,220,0,221,2);si(0,227.6,0,228.6,2);si(0,234.5,0,235.5,2);arc(237.4,0,7.3,10.6,238.4,241,3);
/* 5: kovanlar ve bal küpü */
si(0,246,0,248,2);tavuk(0,250.5,1.6);si(0,253,0,254,2);si(1.6,256,1.6,260,3);si(0,264,0,268,3);
/* 6: arı kovalamacası: devrik kütük (zıpla), rulo saman (yanından geç) */
tabDef.push([-1.55,285,1],[0,292.5,0],[1.55,313,1],[0,341.5,1],[1.4,347.5,1],[0,352.5,0],[-1.4,391,1]);thornDef.push([-1.9,308,0],[2,370,0],[.3,370,0]);row(319);row(378,2);
si(0,276,0,279,3);si(1.7,283.5,1.7,287,3);arc(290.8,0,8.2,10.6,291.4,294.2,3);arc(299.4,0,8.2,10.6,300.4,302.6,3);si(1.6,305.5,1.6,308.5,3);si(-1.7,311.5,-1.7,315,3);si(0,321,0,325,3);arc(327.4,0,8.2,10.6,328.4,331.2,3);
si(-2.1,339.5,-2.1,343,3);si(-1.9,346,-1.9,349,3);arc(351,0,8.2,10.6,351.6,354.4,3);arc(359.4,0,8.2,10.6,360.4,362.4,3);si(-2,368.5,-2,372,3);si(1.7,389,1.7,393,3);si(0,397,0,403,4);
for(const o of simitDef)if(!o[3]&&o[4]==null){let y=-99;for(const g of seg)if(o[2]>g[0]-.5&&o[2]<g[1]+.5)y=Math.max(y,fY(Math.min(g[1],Math.max(g[0],o[2]))));if(y>-50)o[1]=Math.max(o[1],y+.75)}
return{W,END,CHASE,seg,plats,crateDef,simitDef,geeseDef,thornDef,drumDef,nazarDef,bellDef,pepDef,awnDef,dolDef,tabDef,AY:.9,AV:13,keyDef,kzS,kzE,rampDef}}
