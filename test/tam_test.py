"""Komple test: harita, kayit, iki bolum, iki kontrol, kayit noktalari, engeller, rastgele oyuncu, ekran boyutlari.
Calistirma: python3 test/tam_test.py"""
import pathlib,re,json
from playwright.sync_api import sync_playwright
kok=pathlib.Path(__file__).resolve().parent.parent
B1,B3,B2,B4,B5=re.findall(r"BOT\d='''(.*?)'''",(kok/'test/bolum_testi.py').read_text(),re.S)
KL="inp.x=0;inp.tgt=tx;"
KLJ=KL+"if(window.KL){const ix=Math.max(-1,Math.min(1,(tx-P.x)*1.6));inp.x=g.chase?-ix:ix;inp.y=1;inp.jumpHeld=true;if(k.crates.some(c=>c.on&&c.s>P.s&&c.s-P.s<2.2&&Math.abs(c.x-P.x)<1.1&&c.y<P.y+1.2)||k.geese.some(c=>c.on&&!c.cart&&c.s>P.s&&c.s-P.s<2.4&&Math.abs(c.x-P.x)<1.6))inp.ram=true}"
B1=B1.replace(KL,KLJ).replace("if(ld>6)break","if(ld>25)break");B2=B2.replace(KL,KLJ).replace("if(H.ld>8)break","if(H.ld>25)break");B3=B3.replace(KL,KLJ);B4=B4.replace(KL,KLJ);B5=B5.replace(KL,KLJ)
sonuc=[]
def kontrol(ad,ok,ek=''):sonuc.append((ad,bool(ok)));print(('TAMAM ' if ok else 'HATA  ')+ad,ek if ek!='' else '')
with sync_playwright() as p:
    b=p.chromium.launch(args=['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-unsafe-swiftshader']);hata=[]
    def sayfa(w=390,h=760,**k):
        c=b.new_context(viewport={'width':w,'height':h},has_touch=True,is_mobile=True,**k);g=c.new_page();g.set_default_timeout(60000)
        g.on('pageerror',lambda e:hata.append(str(e)));g.on('console',lambda m:hata.append(m.text) if m.type=='error' and 'Failed to load resource' not in m.text else None);return c,g
    url='file://'+str(kok/'index.html');c,pg=sayfa();E=pg.evaluate
    def ac(n,g=None):
        g=g or pg;g.tap(f'[data-b="{n}"]');g.wait_for_function(f"window.__k&&__k.LV==={n}&&document.getElementById('yuk').hidden&&__k.get().mode==='play'")
    def ev():E("document.getElementById('pzh').click()")
    print('--- harita ve kayit');pg.goto(url);pg.wait_for_timeout(300)
    pg.tap('[data-b="2"]');kontrol('Pazar baslangicta kilitli','bitir' in pg.inner_text('#msj'));
    pg.tap('[data-b="3"]');kontrol('Teyzenin evi Pazardan once kilitli','bitir' in pg.inner_text('#msj'))
    pg.tap('[data-b="4"]');kontrol('Yayla Teyzenin evinden once kilitli','bitir' in pg.inner_text('#msj'))
    pg.tap('[data-b="5"]');kontrol('Dugun Yayladan once kilitli','bitir' in pg.inner_text('#msj'))
    for n in():
        pg.tap(f'[data-b="{n}"]');kontrol(f'{n}. bolum yakinda','yakında' in pg.inner_text('#msj'))
    for ad,v in(('bozuk metin','{{{'),('null','null'),('yanlis tur','{"1":5,"2":{"yildiz":"x"}}'),('sayi','7')):
        E('v=>{localStorage.keci_ilerleme=v}',v);pg.reload();pg.wait_for_timeout(200);kontrol('Kayit bozuksa harita acilir: '+ad,pg.locator('[data-b]').count()==5)
    c2,g2=sayfa();g2.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw new Error('kapali')}})");g2.goto(url);g2.evaluate('window.__manual=true');ac(1,g2);kontrol('Depolama kapaliyken oyun acilir',g2.evaluate('__k.get().mode')=='play');c2.close()
    E('()=>localStorage.clear()');pg.reload();pg.wait_for_timeout(200)
    E('()=>{window.__manual=true;window.U=999;window.KEY=true}')
    print('--- bolumleri bitirme')
    for n,bot in((1,B1),(2,B2),(3,B3),(4,B4),(5,B5)):
        ac(n)
        for kl,ad in((0,'Rahat'),(1,'Klasik')):
            en=0;es=False;ol=0;bt=0
            for i in range(5):
                E(f'()=>{{window.KL={kl};window.H={{ld:0,dl:[]}};__k.setMode({str(not kl).lower()});__k.start()}}');d=E(bot);bt+=d['mode']=='win';en=max(en,d['got']);es=es or d['key'];ol+=len(d['olum'])
            kontrol(f'{n}. bolum {ad}: 5 turun hepsi biter',bt==5,f'yakalanma {ol}')
            kontrol(f'{n}. bolum {ad}: butun simitler alinir',en==d['toplam'],f"{en}/{d['toplam']}")
            if not kl:kontrol(f'{n}. bolum: sakli esya alinir',es)
        E('()=>{window.KL=0;__k.setMode(true)}')
        print('--- kayit noktalari',n)
        cps=E('__k.bells.map(b=>b.s)')
        for s in cps:
            E('()=>{window.H={ld:0,dl:[]};__k.start()}');E('s=>__k.setCp(s)',s);E('()=>{__k.P.x=0;for(let i=0;i<5;i++)__k.step(1/120);__k.oldur()}')
            E('()=>{for(let i=0;i<130;i++)__k.step(1/120)}');ok1=E('s=>!__k.get().dead&&Math.abs(__k.P.s-s)<4',s);E('()=>{window.H.ld=__k.get().deaths}');d=E(bot);kontrol(f'Can {s}: olunce buradan baslar ve bolum biter',ok1 and d['mode']=='win')
        print('--- engeller',n)
        # her engelin onune koyup dogrudan yurut
        def carp(liste,i,ayar=''):
            return E('''([L,i,ayar])=>{const k=__k,o=k[L][i];k.start();k.setCp(o.s-3);const P=k.P;P.inv=0;P.y=o.y||0;new Function('k','P','o',ayar)(k,P,o);let n=0;while(n++<240&&!k.get().dead&&P.s<o.s+2.5){P.x=k.inp.tgt=o.x;if(L!=='geese')P.ram=0;k.step(1/120);if(P.shieldTest!==undefined&&!P.shield){P.shieldTest='gitti'}}return{oldu:!!k.get().dead,on:o.on,kalkan:P.shield}}''',[liste,i,ayar])
        r=carp('thorns',0);kontrol('Diken yakalar',r['oldu']);r=carp('thorns',0,'P.shield=true');kontrol('Nazar boncugu bir darbeyi emer',not r['oldu'] and not r['kalkan']);r=carp('thorns',0,'P.boost=1.9');kontrol('Biberliyken diken ezilir',not r['oldu'] and not r['on'])
        if n>=2:
            ci=E('__k.geese.findIndex(g=>g.cart)');r=carp('geese',ci);kontrol('El arabasi yakalar',r['oldu']);r=carp('geese',ci,'P.ball=4');kontrol('Topken el arabasi ucar',not r['oldu'] and not r['on'])
            for hi,ad in((1,'Yuksek masa'),(0,'Alcak sofra')):
                r=carp('tabs',E(f'__k.tabs.findIndex(t=>!!t.hi==={str(bool(hi)).lower()})'),);kontrol(ad+' yakalar',r['oldu'])
        r=E('''()=>{const k=__k;k.start();const g=k.seg[0][1]+1.2;k.setCp(g);k.P.y=0;for(let i=0;i<200&&!k.get().dead;i++){k.inp.brake=true;k.step(1/120)}return !!k.get().dead}''');kontrol('Bosluga dusunce yakalanir',r)
        r=E('''n=>{const k=__k;k.start();k.setCp(k.CHASE+6);let i=0;while(i++<120*12&&!k.get().dead){k.P.s=Math.min(k.P.s,k.CHASE+8);k.P.inv=0;k.P.y=0;k.step(1/120)}return !!k.get().dead}''',n);kontrol('Duran keciyi kovalayan yakalar',r)
        print('--- rastgele oyuncu',n)
        r=E('''()=>{const k=__k,P=k.P;let kotu=[],takil=0,ols=0,son=0,sonT=0,maxT=0,biten=0,t=0;k.setMode(true);k.start();for(let n=0;n<120*60*12;n++){const g=k.get();if(g.mode==='win'){biten++;k.start();son=0;sonT=n;continue}if(n%40===0){k.inp.tgt=(Math.random()-.5)*5.8;if(Math.random()<.45)k.inp.jump=true}if(g.deaths>ols){ols=g.deaths;sonT=n;son=P.s}if(g.deaths<ols)ols=g.deaths;k.step(1/120);if(!isFinite(P.x+P.y+P.s+P.vy)||Math.abs(P.x)>3.4||P.y<-8||P.y>14)kotu.push([n,P.x,P.y,P.s]);if(Math.abs(P.s-son)>1.5){son=P.s;sonT=n}if(n-sonT>120*6){takil++;maxT=P.s;k.start();son=0;sonT=n}if(kotu.length>3)break}return{kotu,takil,yer:maxT,biten}}''');kontrol('12 dakika rastgele oyun: konum bozulmaz',not r['kotu'],r['kotu'][:2] or '');kontrol('12 dakika rastgele oyun: keci takilip kalmaz',r['takil']==0,r if r['takil'] else '')
        # gorunurluk tutarliligi
        r=E('''()=>{const k=__k;k.start();k.setCp(k.bells[1].s);for(let i=0;i<30;i++){k.step(1/120);k.draw(1/60)}return k.crates.filter(c=>c.s>k.P.s+2&&c.s<k.P.s+40&&c.on!==c.m.visible).length}''');kontrol('Yakindaki nesneler gorunur',r==0)
        ev();pg.wait_for_timeout(200)
    print('--- arayuz');E('window.__manual=false');ac(1);pg.wait_for_timeout(700);pg.tap('#pz');t1=E('__k.get().time');pg.wait_for_timeout(500);kontrol('Duraklatinca sure durur',E('__k.get().time')==t1);pg.tap('#res');pg.wait_for_timeout(700);kontrol('Devam edince sure isler',E('__k.get().time')>t1)
    E("window.dispatchEvent(new Event('blur'))");kontrol('Uygulamadan cikinca duraklar',E('__k.get().mode')=='pause');pg.tap('#rst');kontrol('Bastan basla sifirlar',E('__k.get().time')<.5 and E('__k.get().mode')=='play')
    pg.tap('#mu');pg.tap('#pz');pg.tap('#pause [data-m=k]');kontrol('Klasikte dugmeler gorunur',E("!document.getElementById('bj').hidden"));pg.tap('#pzh');kontrol('Kontrol secimi haritaya yansir',pg.get_attribute('#harita [data-m=k]','aria-pressed')=='true');pg.tap('#harita [data-m=r]');E("()=>{localStorage.keci_ilerleme='{\"1\":{\"yildiz\":[1,0,0]}}'}");pg.reload();pg.wait_for_timeout(300)
    for i in range(12):
        ac(1+i%2);pg.wait_for_timeout(150);ev()
    kontrol('12 kez bolum degisimi',E("document.querySelectorAll('canvas').length")==1)
    kontrol('Yildizlar birlesir',E('''()=>{localStorage.keci_ilerleme='{"1":{"yildiz":[1,0,1],"sure":60,"esya":true}}';return 1}'''));pg.reload();pg.wait_for_timeout(200);E('()=>{window.__manual=true}');ac(1);E('()=>{window.KL=0;__k.setMode(true);window.H={ld:0,dl:[]}}');d=E(B1);k=json.loads(E('localStorage.keci_ilerleme'))['1'];kontrol('Eski yildiz ve esya kaybolmaz',k['yildiz']==[1,1,1] and k['esya'] and k['sure']<60,k)
    E('()=>{for(let i=0;i<60;i++)__k.draw(1/60)}');pg.wait_for_timeout(3200);pg.tap('#next');pg.wait_for_function("__k.LV===2&&document.getElementById('yuk').hidden");kontrol('Sonraki bolum dugmesi Pazari acar',True);c.close()
    c,pg=sayfa();E=pg.evaluate;pg.goto(url);E("()=>{localStorage.keci_ilerleme='{\"1\":{\"yildiz\":[1,0,0]},\"2\":{\"yildiz\":[1,0,0]}}'}");pg.reload();pg.wait_for_timeout(300);E('window.__manual=true');ac(2);E('()=>{window.KL=0;window.KEY=true;window.H={ld:0,dl:[]};__k.setMode(true)}');d=E(B2);E('()=>{for(let i=0;i<60;i++)__k.draw(1/60)}');pg.wait_for_timeout(5000);kontrol('Pazardan sonra Sonraki bolum gorunur',E("!document.getElementById('next').hidden"));pg.tap('#next');pg.wait_for_function("__k.LV===3&&document.getElementById('yuk').hidden");kontrol('Sonraki bolum Teyzenin evini acar',True);c.close()
    c,pg=sayfa();E=pg.evaluate;pg.goto(url);E("()=>{localStorage.keci_ilerleme='{\"1\":{\"yildiz\":[1,0,0]},\"2\":{\"yildiz\":[1,0,0]},\"3\":{\"yildiz\":[1,0,0]}}'}");pg.reload();pg.wait_for_timeout(300);E('window.__manual=true');ac(3);E('()=>{window.KL=0;window.KEY=true;window.H={ld:0,dl:[]};__k.setMode(true)}');d=E(B3);E('()=>{for(let i=0;i<60;i++)__k.draw(1/60)}');pg.wait_for_timeout(5000);kontrol('Teyzenin evinden sonra Sonraki bolum gorunur',E("!document.getElementById('next').hidden"));pg.tap('#next');pg.wait_for_function("__k.LV===4&&document.getElementById('yuk').hidden");kontrol('Sonraki bolum Yaylayi acar',True);c.close()
    c,pg=sayfa();E=pg.evaluate;pg.goto(url);E("()=>{localStorage.keci_ilerleme='{\"1\":{\"yildiz\":[1,0,0]},\"2\":{\"yildiz\":[1,0,0]},\"3\":{\"yildiz\":[1,0,0]},\"4\":{\"yildiz\":[1,0,0]}}'}");pg.reload();pg.wait_for_timeout(300);E('window.__manual=true');ac(4);E('()=>{window.KL=0;window.KEY=true;window.H={ld:0,dl:[]};__k.setMode(true)}');d=E(B4);E('()=>{for(let i=0;i<60;i++)__k.draw(1/60)}');pg.wait_for_timeout(5000);kontrol('Yayladan sonra Sonraki bolum gorunur',E("!document.getElementById('next').hidden"));pg.tap('#next');pg.wait_for_function("__k.LV===5&&document.getElementById('yuk').hidden");kontrol('Sonraki bolum Dugunu acar',True);c.close()
    print('--- ekran boyutlari')
    for w,h,ad in((320,568,'kucuk telefon'),(375,667,'iPhone SE'),(393,852,'iPhone 15'),(430,932,'Pro Max'),(852,393,'yatay'),(1280,800,'bilgisayar')):
        c,g=sayfa(w,h);g.goto(url);g.wait_for_timeout(200);g.evaluate('window.__manual=true');ac(1,g)
        r=g.evaluate('''()=>{const W=innerWidth,H=innerHeight,kotu=[];const q=document;q.getElementById('nS').textContent='102/102';q.getElementById('nK').textContent='48';q.getElementById('naz').hidden=false;q.getElementById('hint').textContent='El arabasına toslanmaz, boş taraftan geç';const bak=(id)=>{const r=q.getElementById(id).getBoundingClientRect();if(r.width&&(r.left<-1||r.right>W+1||r.top<-1||r.bottom>H+1))kotu.push(id+' '+[r.left,r.top,r.right,r.bottom].map(Math.round))};['naz','mu','pz','hint'].forEach(bak);const a=q.getElementById('naz').getBoundingClientRect(),m=q.getElementById('mu').getBoundingClientRect();if(a.right>m.left)kotu.push('sayac ses dugmesine biniyor');q.getElementById('rE').textContent='Amcanın pantolonu';q.getElementById('rA').textContent='Saklı kaldı';q.getElementById('rB').textContent='Yeni en iyi süren';q.getElementById('end').hidden=false;['next','again','evh','st'].forEach(bak);q.getElementById('end').hidden=true;q.getElementById('pause').hidden=false;['res','rst','pzh'].forEach(bak);return kotu}''');kontrol(f'{ad} {w}x{h}',not r,r or '');c.close()
    kontrol('Hicbir yerde kod hatasi yok',not hata,hata[:3] or '');b.close()
k=[a for a,o in sonuc if not o];print(f'\n{len(sonuc)-len(k)}/{len(sonuc)} gecti');print('KALAN:',k) if k else None
