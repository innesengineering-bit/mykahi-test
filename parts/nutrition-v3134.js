/* MyKAHI V3.1.34 · Qidalanma tabının əsas ekranı = V2 «Sağlam Mətbəx» (v2.194, sahibin PNG-si; sahib 16.11.2026 22:35).
   Mənbə: repo kökündə pv_kit194.js (V2 Mətbəx tab ekranı) — eyni quruluş V3 maketinin marşrutlarına bağlanıb:
   başlıq (geri · KAHI · axtarış · səbət · sevimlilər) → «Sağlam Mətbəx» hero → Menyu · Reseptlər · Paketlər
   → plan kartı → «Bu gün nə yeyim?» (Səhər / Nahar / Axşam / Aralıq, saata görə avtomatik) + «Bu günün seçimi»
   → Sürətli keçidlər (FoodScan, Filtrlə, Sevimlilər, Endirimlər, Sifarişlərim, LançBox, HomeStyle, Dad et, Nə yesək?) → KAHI-dan seçmələr.
   Ofis naharı (V2 pv_bosqab267.js «lanc»): iş günləri 12:00–16:00 «NAHAR VAXTI · LançBox — naharın indi» kartı aktivləşir
   (28 May qiymətləri V2 LUNCH161_VEN-dən: toyuqlu 14 ₼, ətli 17 ₼, balıqlı 20 ₼, onlayn −10%); həmin saatda LançBox keçidində «Nahar vaxtı» nişanı.
   Test üçün saat/gün: window.__lunchH, window.__lunchD (V2-dəki __b268h/__d335 kimi).
   Məlumat uydurulmur: yeməklər KAHI menyusundandır (foto, kkal, qiymət). Planım/Mətbəx/Paketlər/Səbət alt bölmələri əvvəlki kimi işləyir. */
(function(){
'use strict';
const M=window.MK;const {t,E,sv,money,BYID}=M;
const S=()=>M.ST;const R=M.ROUTES;const A=M.ACT;
const P={back:'<path d="m15 5-7 7 7 7"/>',bag:'<path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 heart:'<path d="M20.4 5.6a5 5 0 0 0-7.1 0L12 6.9l-1.3-1.3a5 5 0 0 0-7.1 7.1L12 21l8.4-8.3a5 5 0 0 0 0-7.1Z"/>',
 fork:'<path d="M7 3v8M4.5 3v5a2.5 2.5 0 0 0 5 0V3M7 11v10"/><path d="M17 3c-2 1-3 3.5-3 6.5V13h3v8"/>',
 hat:'<path d="M7 18h10v3H7z"/><path d="M7 18v-4.5A4.5 4.5 0 0 1 6.5 5a4.5 4.5 0 0 1 5.5-2 4.5 4.5 0 0 1 5.5 2 4.5 4.5 0 0 1-.5 8.5V18"/>',
 pkg:'<path d="M6 7h12l-1 13H7L6 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/><path d="M9.5 12h5"/>',
 clip:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4h6v3H9z"/><path d="M9 12h6M9 16h4"/>',arr:'<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
 cal:'<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
 bowl:'<path d="M3.5 11h17a8.5 8.5 0 0 1-17 0Z"/><path d="M9 6.5c0-1 1-1.5 1-2.5M12.5 6.5c0-1 1-1.5 1-2.5"/>',
 cloche:'<path d="M4 17a8 8 0 0 1 16 0"/><path d="M2.5 17h19M12 7V5.5M10.5 5.5h3"/>',
 apple:'<path d="M12 7.5c-1.5-1-5-1.2-6.2 1.8-1.4 3.4.8 8.7 3.4 9.9 1.2.6 1.9-.2 2.8-.2s1.6.8 2.8.2c2.6-1.2 4.8-6.5 3.4-9.9C17 6.3 13.5 6.5 12 7.5Z"/><path d="M12 7.5c0-2 1-3.5 3-4"/>',
 scan:'<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><path d="M7 12h10"/>',
 sliders:'<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
 tag:'<rect x="3" y="6" width="18" height="12" rx="2"/><path d="m9.5 14.5 5-5"/><circle cx="9.5" cy="9.8" r=".9"/><circle cx="14.5" cy="14.2" r=".9"/><path d="M3 10a2 2 0 0 1 0 4M21 10a2 2 0 0 0 0 4"/>',
 doc:'<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 16h5"/>',flame:'<path d="M12 21c-3.5 0-6-2.4-6-5.6 0-3.4 3-5.4 3.5-8.9 2.2 1.3 3.2 3.4 3 5.5 1-.6 1.7-1.6 2-2.8 1.8 1.6 3.5 3.8 3.5 6.2 0 3.2-2.5 5.6-6 5.6Z"/>',
 coin:'<circle cx="12" cy="12" r="8.5"/><path d="M9.5 9.5h4a1.8 1.8 0 0 1 0 3.5h-3a1.8 1.8 0 0 0 0 3.5h4M12 7.5v1.5M12 16.5V18"/>',
 check:'<path d="m6 12.5 4 4 8-9"/>',box:'<rect x="3.5" y="7" width="17" height="12" rx="2"/><path d="M8 7V5h8v2M3.5 12h17"/>',home:'<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
 spoon:'<path d="M8 3c2.5 0 4 2.2 4 4.6S10.5 12 8 12 4 10 4 7.6 5.5 3 8 3Z"/><path d="M8 12v9"/><path d="M15 3v18M15 3c3 1 4 3.5 4 6.5s-2 4-4 4"/>',idea:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3Z"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'};
const ic=(k,n,w)=>`<svg viewBox="0 0 24 24" width="${n||20}" height="${n||20}" fill="none" stroke="currentColor" stroke-width="${w||1.8}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;
const ready=()=>!!(S().profile&&S().profile.setup);
const hour=()=>window.__lunchH!=null?+window.__lunchH:new Date().getHours();
const wday=()=>window.__lunchD!=null?+window.__lunchD:new Date().getDay();
/* V2 v2.335: iş günləri 12:00–16:00; şənbə-bazar lanç yoxdur */
const lunchNow=()=>{const h=hour(),d=wday();return h>=12&&h<16&&d>=1&&d<=5;};
const VEN={n:'28 May',p:[['Toyuqlu',14],['Ətli',17],['Balıqlı',20]],disc:.10};
const SLOTS=[['S','sun','Səhər yeməyi'],['N','bowl','Nahar'],['Ş','cloche','Şam yeməyi'],['A','apple','Ara öyünlər']];
const defSlot=()=>{const h=hour();return h<11?'S':h<16?'N':h<21?'Ş':'A';};
const U=()=>{const u=S().ui;u.k34=u.k34||{};return u.k34;};
/* V2 v2.293: istifadəçinin seçimi yalnız həmin gün və həmin saat aralığında qalır */
const slot=()=>{const u=U(),ds=defSlot(),d=M.TODAY();if(!SLOTS.some(s=>s[0]===u.s)||u.d!==d||u.auto!==ds){u.s=ds;u.auto=ds;u.d=d;}return u.s;};
const CAT={S:['Səhər yeməyi'],N:['Bowllar','Salatlar','Plan&eat'],Ş:['Bowllar','Diet yeməklər','İsti yeməklər','Salatlar'],A:['Desertlər']};
const doy=()=>{const d=new Date();return Math.floor((d-new Date(d.getFullYear(),0,0))/864e5);};
const ok=x=>x&&x.img&&x.kcal&&!M.conflicts(x).length;
function pick(s){
 if(ready()){try{const nm={S:'səhər',N:'nahar',Ş:'axşam',A:'ara'}[s];const ms=(M.dayMeals(M.todayDow())||[]).filter(Boolean);
  const m=ms.find(x=>String(x.slot||'').toLowerCase().includes(nm));if(m){const k=M.kahiOf(m);const it=k&&k.item;if(it&&it.img&&ok(it))return {plan:1,it};}}catch(z){}}
 let L=(M.ITEMS||[]).filter(x=>CAT[s].includes(x.c)&&ok(x));if(!L.length)L=(M.ITEMS||[]).filter(x=>Object.values(CAT).flat().includes(x.c)&&ok(x)&&(s==='A'||x.c!=='Desertlər')&&(s==='S'||x.c!=='Səhər yeməyi'));if(!L.length)return null;
 /* V3.1.93-j: «Bu günün seçimi» təsadüfi deyil — öyünün kalori həddinə sığan və zülal sıxlığı yüksək olanlar arasından (gündən-günə dəyişir).
    Ara öyündə ən yüngül + zülallı desert (≈280 kkal-a qədər); yararlı yoxdursa köhnə qayda. */
 const cap={S:550,N:700,Ş:450,A:300}[s]||700;const f=L.filter(x=>x.kcal<=cap);if(f.length>=2){L=f.sort((a,b)=>(b.pr/b.kcal)-(a.pr/a.kcal)).slice(0,4);}
 return {it:L[(doy()+(s==='Ş'?3:0))%L.length]};}
const POP=['K18','K6','K79','K126','K77','K13'];
const qk=(i,l,g,c,bd)=>`<button class="k34q" data-go="${g}"><span class="k34qi ${c||''}">${ic(i,24,1.7)}${bd?`<i class="k34qb">${t(bd)}</i>`:''}</span><small>${t(l)}</small></button>`;
function lanc(){if(!lunchNow())return '';const d=VEN.disc;
 return `<section class="k34lb" aria-label="${E(t('Ofis naharı'))}"><div class="k34lbh"><img src="${(window.IMGD['lb_box.webp'])||""}" alt=""><div><small>${t('Nahar vaxtı · 12:00–16:00')}</small><b>${t('LançBox — naharın indi')}</b><span>${t('Əsas yemək, qarnir və salat')} · ${E(VEN.n)}</span></div></div>
 <div class="k34lbc">${VEN.p.map(([n,p])=>`<button data-go="#lunchbox"><b>${t(n)}</b><span>${money(p*(1-d))}${d?` <s>${money(p)}</s>`:''}</span></button>`).join('')}</div>
 ${d?`<p class="k34lbd">${t('Onlayn sifarişə')} ${Math.round(d*100)}% ${t('endirim')}</p>`:''}
 <button class="k34lbg" data-go="#lunchbox">${t('İndi sifariş et')} ›</button></section>`;}
function vKitchen(){const s=slot();const d=pick(s);const pl=ready();const n=M.cartCount();const ln=lunchNow();
 const top=`<div class="k34hd"><button class="k34ib k34bk" data-go="#nutrition" aria-label="${E(t('Geri'))}">${ic('back',22,2.2)}</button><img class="k34lg" src="assets/img/a-3771da14b8.png" alt="KAHI"><span class="k34sp"></span>
  <button class="k34ib" data-go="#nutrition-kitchen" aria-label="${E(t('Axtarış'))}">${ic('search',20,2)}</button>
  <button class="k34ib" data-go="#nutrition-cart" aria-label="${E(t('Səbət'))}${n?' — '+n:''}">${ic('bag',20,1.9)}${n?`<i class="k34bd">${n}</i>`:''}</button>
  <button class="k34ib" data-go="#fav" aria-label="${E(t('Sevimlilər'))}">${ic('heart',20,1.9)}</button></div>`;
 const hero=`<div class="k34hero"><div class="k34ht"><h1>${t('KAHI Mətbəxi')}</h1><p>${t('Sənə uyğun qidalanma — daha sağlam, daha enerjili həyat.')}</p></div><img class="k34hi" src="${(window.IMGD['b_salmon.webp'])||""}" alt="Salmon Bowl"></div>`;
 const seg=`<nav class="k34seg" aria-label="${E(t('Mətbəx bölmələri'))}"><button class="on" data-go="#nutrition-kitchen">${ic('fork',20,2)}<b>${t('Menyu')}</b></button><button data-go="${pl?'#nutrition-plan':'#start'}">${ic('hat',18,1.8)}<b>${t('Reseptlər')}</b></button><button data-go="#nutrition-packages">${ic('pkg',18,1.8)}<b>${t('Paketlər')}</b></button></nav>`;
 const plan=`<button class="k34pc" data-go="${pl?'#nutrition-plan':'#start'}"><span class="k34pci">${ic('clip',24,1.7)}</span><span class="k34pct"><b>${t(pl?'Sənə uyğun həftəlik menyu hazırdır':'Sənə uyğun həftəlik menyunu hazırlayaq')}</b><small>${t(pl?'Hədəflərinə və ehtiyacına uyğun':'Qısa addımlarla özünə uyğun fərdi planını hazırla')}</small></span><span class="k34arr">${ic('arr',20,2)}</span></button>`;
 const sh=`<div class="k34sh"><h2>${t('Bu gün nə yeyim?')}</h2><button class="k34lnk" data-go="${pl?'#nutrition-plan':'#start'}">${ic('cal',17,1.9)}${t('Planı gör')} ${ic('arr',16,2)}</button></div>
 <div class="k34sl">${SLOTS.map(([k,i,l])=>`<button class="${k===s?'on':''}" data-act="k34slot" data-v="${k}" aria-pressed="${k===s}">${ic(i,26,1.6)}<small>${t(l)}</small>${k===s?`<i class="k34ck">${ic('check',12,3)}</i>`:''}</button>`).join('')}</div>`;
 const sl=(SLOTS.find(x=>x[0]===s)||[])[2]||'';
 const card=d?(()=>{const it=d.it;return `<button class="k34pk" data-go="#nutrition-meal-${E(it.id)}" aria-label="${E(t(d.plan?'Planından bu gün':'Bu günün seçimi'))}: ${E(it.n)}">
  <span class="k34pkI"><img src="${(window.IMGD[it.img])||""}" alt="" loading="lazy"></span><span class="k34pkS"></span>
  <span class="k34pkR">${t(d.plan?'Planından bu gün':'Bu günün seçimi')}</span>${sl?`<span class="k34pkL">${t(sl)}</span>`:''}
  <span class="k34pkB"><b>${E(it.n)}</b><span class="k34pkM"><span>${ic('flame',15,2)}${it.kcal} kkal</span>${it.p?`<span>${ic('coin',15,1.9)}${money(it.p)}</span>`:''}${it.tags&&it.tags[0]?`<span>${ic('check',13,2.6)}${E(t(it.tags[0]))}</span>`:''}</span>
  <span class="k34pkC">${t(d.plan?'Menyuma bax':'Bax və sifariş et')} ${ic('arr',16,2.4)}</span></span></button>`;})():'';
 const qs=`<h2 class="k34h2">${t('Sürətli keçidlər')}</h2><div class="k34qs">${qk('scan','FoodScan','#scan')}${qk('sliders','Filtrlə (seçimlər)','#nutrition-kitchen')}${qk('heart','Sevimlilər','#fav')}${qk('tag','Endirimlər','#codes','or')}${qk('doc','Sifarişlərim','#profile-orders')}${qk('box','LançBox','#lunchbox','',ln?'Nahar vaxtı':'')}${qk('home','HomeStyle','#pk-homestyle')}${qk('spoon','Dad et','#events')}${qk('idea','Nə yesək?','#kitchen-today')}</div>`;
 const D=POP.map(id=>BYID[id]).filter(x=>x&&x.img);
 const pop=D.length?`<div class="k34sh"><h2>${t('KAHI-dan seçmələr')}</h2><button class="k34lnk" data-go="#nutrition-kitchen">${t('Hamısına bax')} ${ic('arr',16,2)}</button></div>
 <div class="k34pop">${D.map(x=>`<button class="k34r" data-go="#nutrition-meal-${E(x.id)}"><span class="k34ri"><img src="${(window.IMGD[x.img])||""}" alt="" loading="lazy"></span><span class="k34rt"><b>${E(x.n)}</b><span class="k34dm"><span>${ic('flame',14,1.9)}${x.kcal} kkal</span>${x.p?`<span>${money(x.p)}</span>`:''}</span></span></button>`).join('')}</div>`:'';
 return `<section class="k34">${top}${hero}${seg}${plan}${lanc()}${qs}${pop}</section>`;}
A.k34slot=(a,v)=>M.upd(()=>{const u=U();u.s=v;u.auto=defSlot();u.d=M.TODAY();});
/* V3.1.35: bu ekran artıq Qidalanma tabının daxili səhifəsidir — «KAHI Mətbəxi» (#nutrition-mk); tabın əsas ekranı nut35.js-dədir */
const nO=R.nutrition;R.nutrition=(b,c)=>{if(b==='mk')return ['nutrition',vKitchen()];return nO(b,c);};
window.MK.k34={lunchNow,view:vKitchen,lanc};
})();
