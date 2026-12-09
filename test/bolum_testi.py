"""Otomatik oyuncu iki bolumu de bitirir; butun simitlerin ve sakli esyanin alinabildigini kontrol eder.
Gerekenler: pip install playwright, playwright install chromium. Calistirma: python3 test/bolum_testi.py"""
import pathlib
from playwright.sync_api import sync_playwright
BOT1='''()=>{const k=__k,{P,inp}=k;let n=0;const fl=s=>k.seg.some(q=>s>=q[0]&&s<=q[1]);const jl=[];let ld=0;const dl=[];
while(n++<120*90){const g=k.get();if(g.mode!=='play')break;if(g.deaths>ld){ld=g.deaths;dl.push([+P.s.toFixed(1),+P.x.toFixed(1)]);if(ld>6)break}
 const nx=k.simits.filter(o=>o.on&&o.s>P.s-.3).sort((a,b)=>a.s-b.s)[0];let tx=P.x;
 if(nx&&nx.s-P.s<9)tx=nx.x;else if(!nx||nx.s-P.s>=9)tx=0;
 for(const t of k.thorns)if(t.on&&t.s>P.s-1&&t.s-P.s<7&&P.boost<=0){const sm=k.thorns.filter(u=>u.s===t.s);if(sm.some(u=>Math.abs(u.x-tx)<1.4)){tx=[0,2.2,-2.2,1.7,-1.7].find(x=>sm.every(u=>Math.abs(u.x-x)>1.5))??tx}}
 if(P.s>160&&P.s<185){const pl=k.plats.find(p=>p.s>P.s+1.2);if(pl)tx=pl.x}
 if(k.seg.some(q=>q[2]<2&&P.s>q[0]-4&&P.s<q[1]))tx=0;
 if(P.boost<=0&&k.A.role[0]==='b'&&k.A.s>P.s-1&&k.A.s-P.s<9&&P.s>229)tx=2.7;
 for(const q of k.peps)if(q.on&&q.s>P.s&&q.s-P.s<6)tx=q.x;
 if(P.s>108.2&&P.s<113.2)tx=1.3;inp.x=0;inp.tgt=tx;inp.brake=false;
 const gap=P.gr&&!fl(P.s+.55)&&!k.plats.some(p=>Math.abs(P.s+.35-p.s)<2);
 const st=k.seg.find(q=>q[0]>P.s&&q[0]-P.s<1.2&&q[3]>P.y+.3);
 if((gap||st)&&P.gr)inp.jump=true;k.step(1/120)}
return {...k.get(),key:P.key,olum:dl,toplam:k.simits.length,kacan:k.simits.filter(o=>o.on).map(o=>[+o.s.toFixed(1),+o.x.toFixed(1),+o.y.toFixed(1)])}}'''
BOT3='''()=>{const k=__k,{P,inp}=k;let n=0;window.H=window.H||{ld:0,dl:[]};const fl=s=>k.seg.some(q=>s>=q[0]&&s<=q[1]);
while(n++<120*110){const g=k.get();if(g.mode!=='play'||P.s>=window.U)break;if(g.deaths>H.ld){H.ld=g.deaths;H.dl.push([+P.s.toFixed(1),+P.x.toFixed(1),+P.y.toFixed(1)]);if(H.ld>25)break}
 const hv=P.boost>0||P.ball>0,ust=P.y>3&&k.floorAt(P.x,P.s)>3;let tx=0;
 const nx=k.simits.filter(o=>o.on&&o.s>P.s-.3&&(o.y<2.6||P.lok>0||ust)).sort((a,b)=>a.s-b.s)[0];if(nx&&nx.s-P.s<9)tx=nx.x;
 let rf=null;if(P.lok>0||ust)rf=k.raf.find(r=>r[1]>P.s+.6&&r[0]-P.s<7.5);const cur=ust?k.raf.find(r=>P.s>=r[0]-.3&&P.s<=r[1]+.3):null;
 if(rf&&(!cur||cur===rf))tx=rf[2];else if(cur){const nr=k.raf.find(r=>r[0]>cur[1]&&r[0]-cur[1]<5);if(nr&&P.lok>0&&cur[1]-P.s<1.3)tx=nr[2];else tx=cur[2]}
 for(const q of k.loks)if(q.on&&q.s>P.s-.5&&q.s-P.s<8){tx=q.x;break}
 if(!hv&&!ust){const LA=k.kay.some(q=>P.s+4>=q[0]&&P.s<=q[1])?10:7;for(const t of k.thorns)if(t.on&&t.s>P.s-1&&t.s-P.s<LA){const sm=k.thorns.filter(u=>u.s===t.s);if(sm.some(u=>Math.abs(u.x-tx)<1.4))tx=[0,2.2,-2.2,1.7,-1.7].find(x=>sm.every(u=>Math.abs(u.x-x)>1.5))??tx;break}
  for(const c of k.geese)if(c.cart&&c.on&&c.s>P.s-1&&c.s-P.s<5&&P.y<1){const eta=(c.s-P.s)/7.3;if(Math.abs(c.x+c.dir*120*eta-tx)<1.5)tx=c.x+c.dir*120*eta>0?-2.5:2.5}
  if(k.A.role==='b1'&&k.A.fly<=0&&k.A.flat<=0&&k.A.s>P.s-1&&k.A.s-P.s<9)tx=2.7}
 for(const q of k.tabs)if(q.on&&q.hi&&q.s>P.s-1.5&&q.s-P.s<7&&Math.abs(q.x-tx)<q.hw+.6){tx=q.x>.1?q.x-q.hw-.8:q.x<-.1?q.x+q.hw+.8:(P.x<-.3?-2.3:2.3);break}
 if(P.s>146&&P.s<170.5){const pl=k.plats.find(p=>p.s>P.s+1.2)||k.plats.find(p=>Math.abs(p.s-P.s)<2.2);if(pl)tx=pl.x}
 if(window.NZ&&!ust&&!rf&&!(P.s>146&&P.s<171)){if(n%60===1){window.e1=(Math.random()-.5)*.7}tx+=e1}
 inp.x=0;inp.tgt=tx;inp.brake=false;
 const gap=P.gr&&!fl(P.s+.55)&&!k.plats.some(p=>Math.abs(P.s+.35-p.s)<2);
 const lo=k.tabs.some(q=>q.on&&!q.hi&&q.s>P.s&&q.s-P.s<1.9);
 let rj=false;if(rf&&P.gr&&!ust&&rf[0]>P.s&&rf[0]-P.s<3.1&&Math.abs(P.x-rf[2])<.5)rj=true;
 if(cur&&P.gr&&P.lok>0){const nr=k.raf.find(r=>r[0]>cur[1]&&r[0]-cur[1]<5);if(nr&&cur[1]-P.s<.9)rj=true}
 if((gap||lo||rj)&&P.gr)inp.jump=true;
 k.step(1/120);if(window.DR&&n%2)k.draw(1/60)}
return {s:+P.s.toFixed(1),...k.get(),key:P.key,olum:H.dl,toplam:k.simits.length,kacan:k.simits.filter(o=>o.on&&o.s<P.s).map(o=>[+o.s.toFixed(1),+o.x.toFixed(1),+o.y.toFixed(1)])}}'''
BOT2='''()=>{const k=__k,{P,inp}=k;let n=0;window.H=window.H||{ld:0,dl:[]};const fl=s=>k.seg.some(q=>s>=q[0]&&s<=q[1]);
while(n++<120*100){const g=k.get();if(g.mode!=='play'||P.s>=window.U)break;if(g.deaths>H.ld){H.ld=g.deaths;H.dl.push([+P.s.toFixed(1),+P.x.toFixed(1),+P.y.toFixed(1)]);if(H.ld>8)break}
 const nx=k.simits.filter(o=>o.on&&o.s>P.s-.3).sort((a,b)=>a.s-b.s)[0];let tx=0;if(nx&&nx.s-P.s<9)tx=nx.x;
 const hv=P.boost>0||P.ball>0;
 for(const q of k.dols)if(q.on&&q.s>P.s-.5&&q.s-P.s<7){tx=q.x;break}
 if(window.KEY&&P.s>179&&P.s<188)tx=-2.1;
 for(const q of k.peps)if(q.on&&q.s>P.s&&q.s-P.s<6)tx=q.x;
 if(!hv){for(const t of k.thorns)if(t.on&&t.s>P.s-1&&t.s-P.s<7){const sm=k.thorns.filter(u=>u.s===t.s);if(sm.some(u=>Math.abs(u.x-tx)<1.4))tx=[0,2.2,-2.2,1.7,-1.7].find(x=>sm.every(u=>Math.abs(u.x-x)>1.5))??tx}
  for(const c of k.geese)if(c.cart&&c.on&&c.s>P.s-1&&c.s-P.s<5&&P.y<1){const eta=(c.s-P.s)/7.3;if(Math.abs(c.x+c.dir*120*eta-tx)<1.5)tx=c.x+c.dir*120*eta>0?-2.5:2.5}
  if(k.A.role==='b1'&&k.A.flat<=0&&k.A.s>P.s-1&&k.A.s-P.s<9)tx=2.7}
 for(const q of k.tabs)if(q.on&&q.hi&&q.s>P.s-1.5&&q.s-P.s<7&&Math.abs(q.x-tx)<q.hw+.6){tx=q.x>.1?q.x-q.hw-.8:q.x<-.1?q.x+q.hw+.8:(P.x<-.3?-2.3:2.3);break}
 if(P.s>195&&P.s<220.5){const pl=k.plats.find(p=>p.s>P.s+1.2);if(pl)tx=pl.x}
 if(P.s>92&&P.s<119){const a=k.awns.find(a=>a.s+a.hl>P.s+(P.vy>0?1.5:0)&&a.s>P.s-(P.vy<=0?3:-.5));if(a)tx=a.x}
 if(window.NZ){if(n%60===1){window.e1=(Math.random()-.5)*.8;window.e2=Math.random()*.6}window.Q=window.Q||[];Q.push(tx);if(!(P.s>195&&P.s<220))tx=(Q.length>14?Q[Q.length-14]:tx)+e1}inp.x=0;inp.tgt=tx;inp.brake=false;
 const gap=P.gr&&!fl(P.s+.55+(window.NZ?e2:0))&&!k.plats.some(p=>Math.abs(P.s+.35-p.s)<2)&&!(P.s>92&&P.s<95);
 const st=k.seg.find(q=>q[0]>P.s&&q[0]-P.s<1.2&&q[3]>P.y+.3);
 const lo=k.tabs.some(q=>q.on&&!q.hi&&q.s>P.s&&q.s-P.s<(window.NZ?1.75+e2*.6:1.9));if((gap||st||lo)&&P.gr)inp.jump=true;k.step(1/120);if(window.DR&&n%2)k.draw(1/60)}
return {s:+P.s.toFixed(1),...k.get(),key:P.key,olum:H.dl,toplam:k.simits.length,kacan:k.simits.filter(o=>o.on&&o.s<P.s).map(o=>[+o.s.toFixed(1),+o.x.toFixed(1),+o.y.toFixed(1)])}}'''
BOT4='''()=>{const k=__k,{P,inp}=k;let n=0;window.e1=window.e1||0;window.H=window.H||{ld:0,dl:[]};const fl=s=>k.seg.some(q=>s>=q[0]&&s<=q[1]);
while(n++<120*110){const g=k.get();if(g.mode!=='play'||P.s>=window.U)break;if(g.deaths>H.ld){H.ld=g.deaths;H.dl.push([+P.s.toFixed(1),+P.x.toFixed(1),+P.y.toFixed(1)]);if(H.ld>25)break}
 const hv=P.boost>0||P.ball>0,ust=P.y>3&&k.floorAt(P.x,P.s)>3;let tx=0;
 const nx=k.simits.filter(o=>o.on&&o.s>P.s-.3&&(Math.min(o.y,o.y-k.floorAt(o.x,o.s))<2.6||P.lok>0||ust)).sort((a,b)=>a.s-b.s)[0];if(nx&&nx.s-P.s<9)tx=nx.x;
 let rf=null;if(P.lok>0||ust)rf=k.raf.find(r=>r[1]>P.s+.6&&r[0]-P.s<7.5);const cur=ust?k.raf.find(r=>P.s>=r[0]-.3&&P.s<=r[1]+.3):null;
 if(rf&&(!cur||cur===rf))tx=rf[2];else if(cur){const nr=k.raf.find(r=>r[0]>cur[1]&&r[0]-cur[1]<5);if(nr&&P.lok>0&&cur[1]-P.s<1.3)tx=nr[2];else tx=cur[2]}
 for(const q of k.loks)if(q.on&&q.s>P.s-.5&&q.s-P.s<8){tx=q.x;break}
 if(!hv&&!ust){const LA=P.kz?8:7;for(const t of k.thorns)if(t.on&&t.s>P.s-1&&t.s-P.s<LA){const sm=k.thorns.filter(u=>u.s===t.s);if(sm.some(u=>Math.abs(u.x-tx)<1.4))tx=[0,2.2,-2.2,1.7,-1.7].find(x=>sm.every(u=>Math.abs(u.x-x)>1.5))??tx;break}
  for(const c of k.geese)if(c.cart&&c.on&&c.s>P.s-1&&c.s-P.s<5&&P.y<1){const eta=(c.s-P.s)/(P.kz?12:7.3);if(Math.abs(c.x+c.dir*120*eta-tx)<1.5)tx=c.x+c.dir*120*eta>0?-2.5:2.5}
  if(k.A.role==='b1'&&k.A.fly<=0&&k.A.flat<=0&&k.A.s>P.s-1&&k.A.s-P.s<9)tx=2.7}
 for(const q of k.tabs)if(q.on&&q.hi&&q.s>P.s-1.5&&q.s-P.s<7&&Math.abs(q.x-tx)<q.hw+.6){tx=q.x>.1?q.x-q.hw-.8:q.x<-.1?q.x+q.hw+.8:(P.x<-.3?-2.3:2.3);break}
 if(P.s>172&&P.s<196.5){const pl=k.plats.find(p=>p.s>P.s+1.2)||k.plats.find(p=>Math.abs(p.s-P.s)<2.2);if(pl)tx=pl.x}
 if(window.NZ&&!ust&&!rf&&!(P.s>172&&P.s<197)){if(n%60===1){window.e1=(Math.random()-.5)*.7}tx+=e1}
 if(window.NOSLED&&P.s>56&&P.s<67.5)tx=2.3;if(!P.kz&&((P.s>89&&P.s<99.5)||(P.s>121&&P.s<130.5)))tx=0; inp.x=0;inp.tgt=tx;inp.brake=false;
 const gap=P.gr&&!fl(P.s+(P.kz?.9:.55))&&!k.plats.some(p=>Math.abs(P.s+.35-p.s)<2);
 const lo=k.tabs.some(q=>q.on&&!q.hi&&q.s>P.s&&q.s-P.s<1.9);
 let rj=false;if(rf&&P.gr&&!ust&&rf[0]>P.s&&rf[0]-P.s<3.1&&Math.abs(P.x-rf[2])<.5)rj=true;
 if(cur&&P.gr&&P.lok>0){const nr=k.raf.find(r=>r[0]>cur[1]&&r[0]-cur[1]<5);if(nr&&cur[1]-P.s<.9)rj=true}
 if((gap||lo||rj)&&P.gr)inp.jump=true;
 k.step(1/120);if(window.DR&&n%2)k.draw(1/60)}
return {s:+P.s.toFixed(1),...k.get(),key:P.key,olum:H.dl,toplam:k.simits.length,kacan:k.simits.filter(o=>o.on&&o.s<P.s).map(o=>[+o.s.toFixed(1),+o.x.toFixed(1),+o.y.toFixed(1)])}}'''
BOT5='''()=>{const k=__k,{P,inp}=k;let n=0;window.H=window.H||{ld:0,dl:[]};const fl=s=>k.seg.some(q=>s>=q[0]&&s<=q[1]);
while(n++<120*110){const g=k.get();if(g.mode!=='play'||P.s>=window.U)break;if(g.deaths>H.ld){H.ld=g.deaths;H.dl.push([+P.s.toFixed(1),+P.x.toFixed(1),+P.y.toFixed(1)]);if(H.ld>25)break}
 const hv=P.boost>0||P.ball>0,ust=P.y>3&&k.floorAt(P.x,P.s)>3;let tx=0;
 const nx=k.simits.filter(o=>o.on&&o.s>P.s-.3&&(o.y<2.6||P.lok>0||ust)).sort((a,b)=>a.s-b.s)[0];if(nx&&nx.s-P.s<9)tx=nx.x;
 let rf=null;if(P.lok>0||ust)rf=k.raf.find(r=>r[1]>P.s+.6&&r[0]-P.s<7.5);const cur=ust?k.raf.find(r=>P.s>=r[0]-.3&&P.s<=r[1]+.3):null;
 if(rf&&(!cur||cur===rf))tx=rf[2];else if(cur){const nr=k.raf.find(r=>r[0]>cur[1]&&r[0]-cur[1]<5);if(nr&&P.lok>0&&cur[1]-P.s<1.3)tx=nr[2];else tx=cur[2]}
 for(const q of k.loks)if(q.on&&q.s>P.s-.5&&q.s-P.s<8){tx=q.x;break}
 if(!hv&&!ust){const LA=k.kay.some(q=>P.s+4>=q[0]&&P.s<=q[1])?10:7;for(const t of k.thorns)if(t.on&&t.s>P.s-1&&t.s-P.s<LA){const sm=k.thorns.filter(u=>u.s===t.s);if(sm.some(u=>Math.abs(u.x-tx)<1.4))tx=[0,2.2,-2.2,1.7,-1.7].find(x=>sm.every(u=>Math.abs(u.x-x)>1.5))??tx;break}
  for(const c of k.geese)if(c.cart&&c.on&&c.s>P.s-1&&c.s-P.s<5&&P.y<1){const eta=(c.s-P.s)/7.3;if(Math.abs(c.x+c.dir*120*eta-tx)<1.5)tx=c.x+c.dir*120*eta>0?-2.5:2.5}
  if(k.A.role==='b1'&&k.A.fly<=0&&k.A.flat<=0&&k.A.s>P.s-1&&k.A.s-P.s<9)tx=2.7}
 for(const q of k.tabs)if(q.on&&q.hi&&q.s>P.s-1.5&&q.s-P.s<7&&Math.abs(q.x-tx)<q.hw+.6){tx=q.x>.1?q.x-q.hw-.8:q.x<-.1?q.x+q.hw+.8:(P.x<-.3?-2.3:2.3);break}
 if(P.s>146&&P.s<170.5){const pl=k.plats.find(p=>p.s>P.s+1.2)||k.plats.find(p=>Math.abs(p.s-P.s)<2.2);if(pl)tx=pl.x}
 if(window.NZ&&!ust&&!rf&&!(P.s>146&&P.s<171)){if(n%60===1){window.e1=(Math.random()-.5)*.7}tx+=e1}
 for(const h of (k.hals||[])){const d=h.s-P.s;if(d>-.5&&d<2.6){const tA=Math.max(0,d)/7.3,a2=k.halA(h)+(h.dir>0?1:-1)*h.v*tA,lo=a2-.75,hi=a2+h.L+.75;if(tx>lo&&tx<hi){const l=lo-.1,rr=hi+.1;const ok=[l,rr].filter(v=>Math.abs(v)<2.9);if(ok.length&&d>2.45)tx=ok.sort((p,q)=>Math.abs(p-P.x)-Math.abs(q-P.x))[0];else if(P.gr&&d<2.4&&d>1.8)inp.jump=true}}} inp.x=0;inp.tgt=tx;inp.brake=false;
 const gap=P.gr&&!fl(P.s+.55)&&!k.plats.some(p=>Math.abs(P.s+.35-p.s)<2);
 const lo=k.tabs.some(q=>q.on&&!q.hi&&q.s>P.s&&q.s-P.s<1.9);
 let rj=false;if(rf&&P.gr&&!ust&&rf[0]>P.s&&rf[0]-P.s<3.1&&Math.abs(P.x-rf[2])<.5)rj=true;
 if(cur&&P.gr&&P.lok>0){const nr=k.raf.find(r=>r[0]>cur[1]&&r[0]-cur[1]<5);if(nr&&cur[1]-P.s<.9)rj=true}
 if((gap||lo||rj)&&P.gr)inp.jump=true;
 k.step(1/120);if(window.DR&&n%2)k.draw(1/60)}
return {s:+P.s.toFixed(1),...k.get(),key:P.key,olum:H.dl,toplam:k.simits.length,kacan:k.simits.filter(o=>o.on&&o.s<P.s).map(o=>[+o.s.toFixed(1),+o.x.toFixed(1),+o.y.toFixed(1)])}}'''
sayfa='file://'+str(pathlib.Path(__file__).resolve().parent.parent/'index.html')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader'])
    pg=b.new_page(viewport={'width':390,'height':760});hata=[];pg.on('pageerror',lambda e:hata.append(str(e)))
    pg.goto(sayfa);pg.wait_for_timeout(400);pg.evaluate('()=>{window.__manual=true;window.U=999;window.KEY=true}')
    for n,bot in((1,BOT1),(2,BOT2),(3,BOT3),(4,BOT4),(5,BOT5)):
        pg.click(f'[data-b="{n}"]');pg.wait_for_function(f"window.__k&&__k.LV==={n}&&document.getElementById('yuk').hidden",timeout=60000)
        en=0;esya=False
        for _ in range(4):
            pg.evaluate('()=>{window.H={ld:0,dl:[]};__k.start()}');d=pg.evaluate(bot);assert d['mode']=='win',(n,d)
            en=max(en,d['got']);esya=esya or d['key']
        print(f"{n}. bolum bitti, simit {en}/{d['toplam']}, esya {esya}");assert en==d['toplam'] and esya
        pg.evaluate('()=>{for(let i=0;i<60;i++)__k.draw(1/60)}');pg.wait_for_timeout(5200);pg.click('#evh');pg.wait_for_timeout(300)
    assert not hata,hata;print('tamam');b.close()
