/* 1. bölüm: Köy. s: ileri mesafe, x: sağ sol (-2.9..2.9), y: yükseklik */
const lerp=(a,b,t)=>a+(b-a)*t;
export default function(){
const W=3.2,END=380,CHASE=250;
const seg=[[-12,30,W,0],[33,58,W,0],[58,66,W,.8],[66,74,W,1.6],[74,84,W,2.4],[86.5,110,W,.8],[116,136,W,0],[139,165,W,0],[185.5,205,W,0],[207.5,214,1.2,0],[216.5,226,1.1,0],[228,285,W,0],[288,312,W,0],[315,345,W,0],[348,400,W,0]];
const plats=[[169,0],[175,1],[181,2]].map(([s,ph])=>({s,ph,x:0,hw:1.4,hl:2}));
const crateDef=[],simitDef=[],geeseDef=[],thornDef=[],drumDef=[[0,108.4,.8],[0,155,0]],nazarDef=[[2.2,47,0],[-2.2,200,0],[0,240,0]],bellDef=[[-2.6,90,.8],[-2.6,119,0],[-2.6,162,0],[-2.6,188,0],[-2.6,238,0],[0,320,0]];
const cr=(x,s,y=0,n=1)=>{for(let i=0;i<n;i++)crateDef.push([x,y+i*1.1,s])};
const si=(x0,s0,x1,s1,n,y=0,arc=0)=>{for(let i=0;i<n;i++){const t=n>1?i/(n-1):0;simitDef.push([lerp(x0,x1,t),y+.75+Math.sin(t*Math.PI)*arc,lerp(s0,s1,t)])}};
/* zıplama yayı: keçinin gerçek fiziğiyle aynı */
const arc=(s0,y0,v,vy,a,b,n)=>{for(let i=0;i<n;i++){const s=lerp(a,b,n>1?i/(n-1):0),t=(s-s0)/v,tu=vy/27;simitDef.push([0,y0+.75+(t<tu?vy*t-13.5*t*t:vy*vy/54-17*(t-tu)**2),s,1])}};
si(0,5,0,11,4);cr(-1.2,16);cr(0,16,0,2);cr(1.2,16);arc(29.4,0,7.3,10.6,30.4,33,3);
geeseDef.push([0,42,0,2],[0,52,0,2.2]);si(-2,38,2,48,5);cr(-2.3,55,0,2);cr(2.3,55);
si(0,60,0,82,8,1.4);cr(2.2,70,1.6);cr(-2.2,79,2.4,2);arc(83.4,2.4,7.3,10.6,84.4,87.2,3);
thornDef.push([-1.6,96,.8],[1.6,103,.8]);si(1.6,93.5,1.6,97.5,3,.8);si(-1.6,101.5,-1.6,105,3,.8);arc(107.6,1.7,7.3,16.2,109,115,5);
cr(-1.2,126,0,2);cr(1.2,126,0,2);geeseDef.push([0,131,0,2]);arc(135.4,0,9,10.6,136.4,138.8,3);
geeseDef.push([-1,145,0,1.6],[1,150,0,1.8]);cr(-2.4,143,0,3);cr(2.4,148,0,2);arc(154.2,.9,7.3,16.2,155.6,161.4,6);thornDef.push([-2,159.5,0],[2,159.5,0]);
plats.forEach((p,i)=>simitDef.push([0,.8,p.s+.8,0,i]));
for(const x of[-2.75,-1.65,-.55,.55,1.65,2.75])cr(x,194,0,2);
si(0,189,0,192,3);geeseDef.push([0,201,0,2]);si(0,209,0,213,3);arc(213.4,0,7.3,10.6,214.4,216.6,2);si(0,219.5,0,224.5,3);arc(225.4,0,7.3,10.6,226.4,228.4,2);si(0,231,0,236,3);cr(2.3,234,0,2);
/* kovalamaca */
si(0,254,0,262,5);thornDef.push([-1.9,268,0]);si(1.6,265.5,1.6,270,4);thornDef.push([1.9,277,0]);si(-1.6,276,-1.6,280.5,4);arc(284.4,0,8.2,10.6,285.4,288.2,3);
for(const x of[-2.75,-1.65,-.55,.55,1.65,2.75])cr(x,298);
thornDef.push([0,306,0]);si(-2.2,303,-2.2,308,4);arc(311.4,0,8.2,10.6,312.4,315.2,3);
thornDef.push([-2.1,328,0],[-.3,328,0]);si(2.1,323.5,2.1,328,4);thornDef.push([2.1,337,0],[.3,337,0]);si(-2.1,335.5,-2.1,340,4);arc(344.4,0,8.2,10.6,345.4,348.4,3);
for(const x of[-2.75,-1.65,-.55,.55,1.65,2.75])cr(x,357,0,2);
thornDef.push([-1.9,366,0]);si(0,368,0,377,6);

const pepDef=[[0,36,0],[0,118,0],[0,318.5,0]];for(const x of[-.55,.55])cr(x,47);
for(const o of simitDef)if(!o[3]&&o[4]==null)for(const g of seg)if(o[2]>g[0]-.5&&o[2]<g[1]+.5&&Math.abs(o[0])<=g[2])o[1]=Math.max(o[1],g[3]+.75);
return{W,END,CHASE,seg,plats,crateDef,simitDef,geeseDef,thornDef,drumDef,nazarDef,bellDef,pepDef,awnDef:[],dolDef:[],tabDef:[],AY:.9,AV:13,keyDef:[2.7,112.6,6.7]}}
