/* Harita, ilerleme kaydı ve bölüm geçişleri */
import{oyun}from'./motor.js';
import{haritaSvg,BOLUM}from'./harita.js';
const $=id=>document.getElementById(id),HAZIR=3,S={AC:null,sessiz:false};
const kalip=$('oyun').innerHTML;let kapat=null,kayit={},yeni=0,mT,acik=false;
try{const k=JSON.parse(localStorage.keci_ilerleme||'{}');if(k&&typeof k==='object')kayit=k}catch(e){}
const al=n=>{const k=kayit[n]||{};return{yildiz:Array.isArray(k.yildiz)?k.yildiz:[0,0,0],esya:!!k.esya,sure:+k.sure||0}};
const bittiMi=n=>!!al(n).yildiz[0],acikMi=n=>n<=HAZIR&&(n===1||bittiMi(n-1)||(typeof DENEME!=='undefined'&&n===3));
function kaydet(n,r){const o=al(n),best=o.sure;kayit[n]={yildiz:r.yildiz.map((y,i)=>y||o.yildiz[i]?1:0),esya:r.esya||o.esya,sure:best?Math.min(best,r.sure):r.sure};try{localStorage.keci_ilerleme=JSON.stringify(kayit)}catch(e){}return best}
function mesaj(t){const e=$('msj');e.textContent=t;e.className='on';clearTimeout(mT);mT=setTimeout(()=>e.className='',2200)}
function mod(e){try{localStorage.keci_mod=e?'rahat':'klasik'}catch(_){}for(const b of $('harita').querySelectorAll('[data-m]'))b.setAttribute('aria-pressed',String((b.dataset.m==='r')===e))}
function ciz(){let t=0,e=0,yer=0;for(let n=1;n<=5;n++){t+=al(n).yildiz.filter(Boolean).length;if(al(n).esya)e++;if(acikMi(n))yer=n-1}
 $('hs').innerHTML=haritaSvg(i=>({tur:!acikMi(i+1)?'kilit':bittiMi(i+1)?'bitti':'sirada',yildiz:al(i+1).yildiz}),yer,t,e);
 for(const g of $('hs').querySelectorAll('.dg')){g.onclick=()=>sec(+g.dataset.b);g.onkeydown=v=>{if(v.key==='Enter'||v.key===' '){v.preventDefault();sec(+g.dataset.b)}}}
 let kl=false;try{kl=localStorage.keci_mod==='klasik'}catch(_){}mod(!kl);const h=$('harita');h.scrollTop=Math.max(0,h.scrollHeight*BOLUM[yer].y/760-h.clientHeight*.6)}
function sec(n){if(acikMi(n))gec(n);else mesaj(n>HAZIR?BOLUM[n-1].ad+' yakında geliyor':'Önce '+BOLUM[n-2].ad+' bölümünü bitir')}
function sok(){if(kapat){kapat();kapat=null}$('oyun').innerHTML=kalip}
function gec(n){if(acik)return;acik=true;
 /* ses, dokunuş anında açılmalı (iOS) */
 try{S.AC=S.AC||new(window.AudioContext||window.webkitAudioContext)();S.AC.resume()}catch(e){}
 $('yad').textContent=n+'. bölüm: '+BOLUM[n-1].ad;$('yuk').hidden=false;
 setTimeout(()=>{try{sok();$('oyun').hidden=false;$('harita').hidden=true;kapat=oyun(n,S,{kaydet,gec,harita,acik:acikMi})}catch(e){console.error(e);harita();mesaj('Bölüm açılamadı, tekrar dene')}$('yuk').hidden=true;acik=false},60)}
function harita(){sok();$('oyun').hidden=true;$('harita').hidden=false;ciz()}
for(const b of $('harita').querySelectorAll('[data-m]'))b.onclick=()=>{mod(b.dataset.m==='r');mesaj(b.dataset.m==='r'?'Keçi kendi koşar ve toslar':'Koşmak, toslamak ve zıplamak sende')};
for(const ev of['contextmenu','gesturestart'])document.addEventListener(ev,e=>e.preventDefault());
harita();
