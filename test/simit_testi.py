from playwright.sync_api import sync_playwright
import sys,pathlib
BOT='''()=>{const k=__k,{P,inp}=k;let n=0;const fl=s=>k.seg.some(q=>s>=q[0]&&s<=q[1]);const jl=[];let ld=0;const dl=[];
while(n++<120*90){const g=k.get();if(g.mode!=='play')break;if(g.deaths>ld){ld=g.deaths;dl.push([+P.s.toFixed(1),+P.x.toFixed(1)]);if(ld>6)break}
 const nx=k.simits.filter(o=>o.on&&o.s>P.s-.3).sort((a,b)=>a.s-b.s)[0];let tx=P.x;
 if(nx&&nx.s-P.s<9)tx=nx.x;else if(!nx||nx.s-P.s>=9)tx=0;
 for(const t of k.thorns)if(t.on&&t.s>P.s-1&&t.s-P.s<7&&P.boost<=0){const sm=k.thorns.filter(u=>u.s===t.s);if(sm.some(u=>Math.abs(u.x-tx)<1.4)){tx=[0,2.2,-2.2,1.7,-1.7].find(x=>sm.every(u=>Math.abs(u.x-x)>1.5))??tx}}
 if(P.s>160&&P.s<185){const pl=k.plats.find(p=>p.s>P.s+1.2);if(pl)tx=pl.x}
 if(k.seg.some(q=>q[2]<2&&P.s>q[0]-4&&P.s<q[1]))tx=0;
 if(P.boost<=0&&k.A.role[0]==='b'&&k.A.s>P.s-1&&k.A.s-P.s<9&&P.s>229)tx=2.7;
 for(const q of k.peps)if(q.on&&q.s>P.s&&q.s-P.s<6)tx=q.x;
 inp.x=0;inp.tgt=tx;inp.brake=false;
 const gap=P.gr&&!fl(P.s+.55)&&!k.plats.some(p=>Math.abs(P.s+.35-p.s)<2);
 const st=k.seg.find(q=>q[0]>P.s&&q[0]-P.s<1.2&&q[3]>P.y+.3);
 if((gap||st)&&P.gr)inp.jump=true;k.step(1/120)}
return {son:k.get(),olum:dl,toplam:k.simits.length,kacan:k.simits.filter(o=>o.on).map(o=>[+o.s.toFixed(1),+o.x.toFixed(1),+o.y.toFixed(1)])}}'''
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);pg=b.new_page(viewport={'width':390,'height':760});pg.on('pageerror',lambda e:print('ERR',e))
    pg.goto('file://'+str(pathlib.Path(__file__).resolve().parent.parent/'index.html')+'');pg.wait_for_timeout(800);pg.evaluate('window.__manual=true')
    for i in range(int(sys.argv[1]) if len(sys.argv)>1 else 1):
        pg.evaluate(f'()=>{{__k.start();for(let i=0;i<{i*47};i++)for(const p of [0])0}}');print(pg.evaluate(BOT))
    b.close()
