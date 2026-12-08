/* 2. bölüm: Pazar */
const lerp=(a,b,t)=>a+(b-a)*t;
export default function(){
const W=3.2,END=396,CHASE=262;
const seg=[[-12,60,W,0],[63,84,W,0],[84,88,W,.8],[88,94,W,1.6],[120.5,172,W,0],[175,200,W,0],[220.5,296,W,0],[299,322,W,0],[325,362,W,0],[365.3,420,W,0]];
const plats=[[204,0],[210,1],[216,2]].map(([s,ph])=>({s,ph,x:0,hw:1.4,hl:2,d:0}));
const awnDef=[[0,97.6,3.5],[-1.4,104.4,2],[1.4,111,2],[0,117.2,2]],AY=.9,AV=13;
const crateDef=[],simitDef=[],geeseDef=[],thornDef=[],dolDef=[],tabDef=[],drumDef=[[-2.1,181.5,0]],nazarDef=[[2.2,81,0],[0,255,0]],pepDef=[[0,226,0]],bellDef=[[-2.6,64.5,0],[-2.6,121.8,0],[-2.6,176,0],[-2.6,222,0],[-2.6,251,0],[0,327,0]],keyDef=[-2.1,187,4.9];
const cr=(x,s,y=0,n=1,k=0)=>{for(let i=0;i<n;i++)crateDef.push([x,y+i*1.1,s,k])},row=(s,n=1)=>{for(const x of[-2.75,-1.65,-.55,.55,1.65,2.75])cr(x,s,0,n)},pins=(s,R=4)=>{for(let q=0;q<R;q++)for(let i=0;i<=q;i++)cr((i-q/2)*1.4,s+q*1.35,0,1,1)};
const si=(x0,s0,x1,s1,n,y=0)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;simitDef.push([lerp(x0,x1,t),y+.75,lerp(s0,s1,t)])}};
const arcY=(t,vy)=>{const tu=vy/27;return t<tu?vy*t-13.5*t*t:vy*vy/54-17*(t-tu)**2};
const arc=(s0,y0,v,vy,a,b,n,x0=0,x1=x0)=>{for(let i=0;i<n;i++){const s=lerp(a,b,n>1?i/(n-1):0);simitDef.push([lerp(x0,x1,n>1?i/(n-1):0),y0+.75+arcY((s-s0)/v,vy),s,1])}};
const gz=(x,s,a,ph=0)=>geeseDef.push([x,s,0,a,0]),car=(s,a=1.9)=>geeseDef.push([0,s,0,a,1]);
/* 1: teyze, ilk dolmalar, testi bovlingi */
si(0,6,0,11,3);dolDef.push([0,14],[1.5,18],[0,22]);pins(27);gz(-1,36,1.2);gz(1,39,1.2);si(-1.8,34,1.8,42,5);row(46,2);si(0,49,0,54,4);arc(59.4,0,7.3,10.6,60.4,63,3);
/* 2: el arabaları */
car(71);car(79);si(0,66.2,0,67.6,2);si(0,74.4,0,75.8,2);si(0,82,0,83.4,2);
/* 3: tenteler */
si(0,85.5,0,92,3,1.6);for(let i=0;i<3;i++){const a=awnDef[i],b=awnDef[i+1],T=AV/27+Math.sqrt(AV*AV/27/34),s0=i?a[1]:a[1]-1.5,v=(b[1]-s0)/T;arc(s0,AY,v,AV,lerp(s0,b[1],.25),lerp(s0,b[1],.75),3,lerp(a[0],b[0],.25),lerp(a[0],b[0],.75))}
/* 4: pazar meydanı, ikinci top */
dolDef.push([0,127],[-1.5,131],[0,135]);pins(149);gz(-1.5,159,.8);gz(0,161,1);gz(1.5,163,.8);row(145,1);si(0,154,0,157,2);si(0,165,0,170,3);arc(171.4,0,7.3,10.6,172.4,175,3);
/* 5: anahtar, arabalar, yürüyen tahtalar */
car(186,1.8);car(194,1.9);si(0,178,0,180,2);si(0,190.4,0,191.6,2);si(0,197,0,198,2);plats.forEach((p,i)=>simitDef.push([0,.8,p.s+.8,0,i]));
/* 6: biber */
row(231,2);thornDef.push([-1.6,236.5,0],[0,239.5,0]);gz(0,243,2);si(1.7,235,1.7,240,3);si(0,246,0,250,3);
/* 7: teyze kovalamacası: alçak sofra (zıpla), yüksek masa (yanından geç) */
si(0,266,0,269,3);tabDef.push([-1.55,279,1],[0,288.3,0],[1.55,316.5,1],[0,338.5,1],[1.3,345,1],[0,353,0],[-1.4,383,1]);si(1.7,276.5,1.7,281,3);arc(286.6,0,8.2,10.6,287.2,290,3);arc(295.4,0,8.2,10.6,296.4,299.2,3);si(0,304,0,307,3);row(309);si(-1.7,314.5,-1.7,318,3);arc(321.4,0,8.2,10.6,322.4,325.2,3);
si(-2.1,343,-2.1,347,3);arc(351.3,0,8.2,10.6,352,354.6,3);arc(361.4,0,8.2,10.6,362.4,365.4,3);row(375,2);si(1.7,381,1.7,385,3);si(0,389,0,393,3);
for(const o of simitDef)if(!o[3]&&o[4]==null)for(const g of seg)if(o[2]>g[0]-.5&&o[2]<g[1]+.5)o[1]=Math.max(o[1],g[3]+.75);
return{W,END,CHASE,seg,plats,crateDef,simitDef,geeseDef,thornDef,drumDef,nazarDef,bellDef,pepDef,awnDef,dolDef,tabDef,AY,AV,keyDef}}
