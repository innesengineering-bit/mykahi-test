/* MyKAHI V3.1.425 · Geri dönüş (retention) — sahib 2026-12-12: «təkliflərin hamısını icra edək, WhatsApp daxil».
   Mənbə: docs/benchmark/GERI_DONUS_BENCHMARK.md (P0 1–5, P1 6–12, P2 13–15). Qərar reyestri: RT1.
   Qızıl qayda: gündə ən çox 1 xəbər (çatdırılma statusu istisna), hər biri yemək və ya istifadəçinin öz planı ilə bağlı.
   Maketdə real push/WhatsApp göndərilmir — «telefon bildirişi» tətbiq açılanda yuxarıda göstərilir (simulyasiya).
   Söndürücü: ?s425=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s425=0\b/.test(QS))return;
const M=window.MK;if(!M)return;
const t=s=>(M.t?M.t(s):s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const A=M.ACT||M.A;if(!A)return;
const WA='994502521040';
const save=()=>{try{M.save&&M.save();}catch(e){}};
const R=()=>{const s=M.ST;s.re425=s.re425||{};const r=s.re425;
 r.n=Object.assign({on:0,asked:0,wa:0,waN:'',lunch:1,lh:11,tmr:1,week:1},r.n||{});r.ib=r.ib||[];r.ban=r.ban||[];r.fav=r.fav||[];return r;};
const NC=()=>M.ST.nc360||{};
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const hol=d=>{try{return !!(window.kahiHol&&window.kahiHol(ymd(d)));}catch(e){return false;}};
const work=d=>{const g=d.getDay();return g>=1&&g<=5&&!hol(d);};
const mon=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x;};
const sub=()=>{try{return M.NC4&&M.NC4.sub&&M.NC4.sub();}catch(e){return null;}};
const lunchOf=d=>{try{return M.NC4&&M.NC4.lunch&&M.NC4.lunch((d.getDay()+6)%7);}catch(e){return null;}};
const ic=p=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
 bowl:'<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3"/>',
 renew:'<path d="M20 12a8 8 0 1 1-2.3-5.6"/><path d="M20 4v5h-5"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 chart:'<path d="M5 19V10M12 19V5M19 19v-7"/>',gift:'<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16M12 9c-2-4-6-3-5 0M12 9c2-4 6-3 5 0"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 wa:'<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7Z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2Z"/>',
 again:'<path d="M4 12a8 8 0 0 1 14-5.3L20 9"/><path d="M20 4v5h-5"/><path d="M20 12a8 8 0 0 1-14 5.3L4 15"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1"/>'};

/* V3.1.514 CL P9-F1: sayğaclarda yalnız nahar — KAHI naharı / LançBox (id «LB-…», hy487 ilə eyni); salat, bal və s. nahar sayılmır. ?s514=0 köhnə (hər məhsul) */
const isL514=i=>/[?&]s514=0\b/.test(QS)?!!i:!!(i&&/^LB-/.test(String(i.id||'')));
/* ── Həftəlik hədəf (P1·9) — zəncir yox: həftədə 5 nahardan 4-ü = tamam; fasilə həftəsi sayılmır */
function weekCount(ref){const a=mon(ref||new Date());const z=new Date(a);z.setDate(z.getDate()+7);let n=0;
 const rt=NC().rt||{};Object.keys(rt).forEach(k=>{const x=new Date(k+'T12:00:00');if(x>=a&&x<z&&rt[k]&&rt[k].ate)n++;});
 (M.ST.orders||[]).forEach(o=>{if(!o||o.cancelled)return;const x=new Date(o&&(o.at||o.date||o.d)||0);if(x>=a&&x<z)n+=(o.items||[]).some(i=>i&&isL514(i))?1:0;});
 return Math.min(n,7);}
/* ── Loyallıq (P1·10) — hər 10 KAHI naharından 1-i hədiyyə (DEMO) */
function loyalN(){let n=0;const rt=NC().rt||{};Object.keys(rt).forEach(k=>{if(rt[k]&&rt[k].ate)n++;});
 (M.ST.orders||[]).forEach(o=>{if(!o||o.cancelled)return;(o.items||[]).forEach(i=>{if(isL514(i))n+=(+i.q||1);});});return n;} /* V3.1.494: ləğv olunmuş sifariş sayılmır */
/* ── Həftəlik hesabat (P1·8) */
function report(){const last=new Date();last.setDate(last.getDate()-7);const rt=NC().rt||{};const a=mon(last);const z=new Date(a);z.setDate(z.getDate()+7);
 let ate=0,rs=0,rn=0;Object.keys(rt).forEach(k=>{const x=new Date(k+'T12:00:00');if(x>=a&&x<z){if(rt[k].ate)ate++;if(rt[k].r){rs+=rt[k].r;rn++;}}});
 const fs=((M.ST.ui||{}).fslog||(M.ST.u||{}).fslog||[]).length;return {ate,avg:rn?Math.round(rs/rn*10)/10:0,cnt:weekCount(last),fs};}

/* ── Günün bir xəbəri (P0·1,2,4 · P1·7,8 · P2·13) */
function cand(){const out=[];const now=new Date();const h=now.getHours();const r=R();const s=sub();
 if(s&&s.left<=3){out.push(s.left?{k:'renew',ic:'renew',ti:s.left+' '+t('nahar qalıb — abunəni yenilə'),tx:t('Bu gün yeniləsən, 1 nahar hədiyyə (DEMO). Bir toxunuşla eyni plan.'),cta:t('Yenilə'),go:'#naharplan-aktiv'}
  :{k:'winback',ic:'gift',ti:t('Səni darıxdıq'),tx:t('Yenidən başla — ilk həftə −15%. Kod: GERI15 (DEMO).'),cta:t('Yenidən başla'),go:'#naharplan'});}
 if(s&&s.left>3&&r.n.tmr&&h<14){const tm=new Date(now);tm.setDate(tm.getDate()+1);while(!work(tm))tm.setDate(tm.getDate()+1);const L=lunchOf(tm);
  if(L&&L.n)out.push({k:'tmr',ic:'cal',ti:t('Sabahkı naharın')+': '+t(L.n),tx:t('Dəyişmək istəsən, bu gün 14:00-dək.'),cta:t('Bax və ya dəyiş'),go:'#naharplan-aktiv'});}
 if(s&&r.n.week&&now.getDay()===5)out.push({k:'menu',ic:'bowl',ti:t('Gələn həftənin naharları hazırdır'),tx:t('Bax, istəmədiyini dəyiş — qalanını biz düşünürük.'),cta:t('Həftəyə bax'),go:'#naharplan-aktiv'});
 if(r.n.week&&now.getDay()===1){const p=report();if(p.ate||p.cnt)out.push({k:'rep',ic:'chart',ti:t('Keçən həftən')+': '+p.cnt+' '+t('KAHI naharı'),tx:(p.avg?t('Orta qiymətin')+' '+p.avg+'★. ':'')+t('Bu həftə də davam?'),cta:t('Hesabata bax'),go:'#bildiris'});}
 const S472=!/[?&]s472=0\b/.test(QS);/* V3.1.472 (ES1): nahar sifarişi 15:30-dək */
 if(!s&&r.n.lunch&&work(now)&&(S472?now.getHours()*60+now.getMinutes()<930:h<14))out.push({k:'lunch',ic:'bowl',ti:t('Bu günün naharı: Toyuqlu · Ətli · Balıqlı'),tx:t(S472?'15:30-dək sifariş et — onlayn −10%.':'14:00-dək sifariş et — onlayn −10%.'),cta:t('Naharı seç'),go:'#nutrition-mk'});
 const L=loyalN();if(L&&L%10===0&&!(r.gift||{})[L])out.unshift({k:'gift',ic:'gift',ti:t('Hədiyyə nahar qazandın!'),tx:L+' '+t('KAHI naharı — növbəti nahar bizdən (DEMO kod: HEDIYYE10).'),cta:t('İstifadə et'),go:'#nutrition-mk',gift:L});
 return out;}
function today(){const r=R();const k=ymd(new Date());if(r.day&&r.day.d===k){if(r.day.x)return null;const c=cand().find(x=>x.k===r.day.k);if(c)return c;}
 const c=cand()[0];if(!c)return null;r.day={d:k,k:c.k};if(!r.ib.find(x=>x.d===k&&x.k===c.k)){r.ib.unshift({d:k,k:c.k,ti:c.ti,tx:c.tx,go:c.go,ic:c.ic});r.ib=r.ib.slice(0,20);}
 if(c.gift){r.gift=r.gift||{};r.gift[c.gift]=1;}save();return c;}

/* ── ƏSAS: xəbər kartı + hədəf · loyallıq · təkrar sifariş (P0·3) */
function lastOrder(){const o=(M.ST.orders||[])[0];if(!o||!o.items||!o.items.length)return null;return o;}
function homeBlock(){const c=today();const r=R();const s=sub();const w=weekCount();const L=loyalN();const o=lastOrder();const paused=!!NC().pause;
 return `<section class="re425h" aria-label="${E(t('Sənə xəbər'))}">
 ${c?`<div class="re425n"><span class="i">${ic(IC[c.ic]||IC.bell)}</span><div class="tx"><b>${E(c.ti)}</b><small>${E(c.tx)}</small><div class="ac"><button type="button" class="go" data-go="${c.go}">${E(c.cta)}<span class="k521ar" aria-hidden="true"></span></button><button type="button" class="all" data-go="#bildiris">${E(t('Bütün xəbərlər'))}</button></div></div><button type="button" class="x" data-act="re425x" aria-label="${E(t('Bağla'))}">×</button></div>`:''}
 ${(w||L||o||s)?`<div class="re425s">
  <button type="button" class="ch" data-go="#bildiris" aria-label="${E(t('Həftəlik nahar hədəfi'))}"><span class="i">${ic(IC.target)}</span><span><b>${paused?E(t('Fasilə həftəsi')):(w>=4?'✓ '+E(t('Hədəf tamam')):w+'/4 '+E(t('nahar')))}</b><small>${E(t('Bu həftə'))}</small></span></button>
  <button type="button" class="ch" data-go="#bildiris" aria-label="${E(t('Hər 10 nahardan 1-i hədiyyə'))}"><span class="i">${ic(IC.gift)}</span><span><b>${L%10}/10</b><small>${E(t('Hədiyyə nahara'))}</small></span></button>
  ${o?`<button type="button" class="ch rp" data-act="re425again"><span class="i">${ic(IC.again)}</span><span><b>${E(t('Yenə sifariş et'))}</b><small>${E(String((o.items[0]||{}).n||''))}${o.items.length>1?' +'+(o.items.length-1):''}</small></span></button>`:''}
 </div>`:''}</section>`;}
A.re425x=()=>{const r=R();if(r.day)r.day.x=1;save();M.render&&M.render(true);};
let agAt=0;A.re425again=()=>{if(Date.now()-agAt<1500)return;agAt=Date.now();const o=lastOrder();if(!o)return;let n=0;const inC=new Set((M.ST.cart||[]).map(c=>c&&(c.id||c[0])));o.items.forEach(i=>{try{if(i&&i.id&&!inC.has(i.id)){M.addCart(i.id,+i.q||1);n++;}}catch(e){}}); /* V3.1.494: ikiqat toxunuş miqdarı ikiqatlamasın */save();
 M.toast&&M.toast(n?t('Son sifarişin səbətə əlavə olundu'):t('Bu yeməklər hazırda menyuda yoxdur'));if(n)(M.go||(h=>location.hash=h))('#nutrition-cart');};

/* ── Simulyasiya olunmuş telefon bildirişi (gündə 1 dəfə, icazə verilibsə) */
function banner(){const r=R();if(!r.n.on)return;const c=today();if(!c)return;const k=ymd(new Date())+c.k;if(r.shown===k)return;r.shown=k;save();
 const el=document.createElement('button');el.type='button';el.className='re425b';el.innerHTML=`<span class="ap">my</span><span class="tx"><small>myKAHI · ${E(t('indi'))}${r.n.wa?' · WhatsApp':''}</small><b>${E(c.ti)}</b><span>${E(c.tx)}</span></span>`;
 el.onclick=()=>{el.remove();(M.go||(h=>location.hash=h))(c.go);};document.body.appendChild(el);setTimeout(()=>el.classList.add('on'),30);setTimeout(()=>{el.classList.remove('on');setTimeout(()=>el.remove(),400);},6000);}

/* ── İcazə vərəqi (P0·5) — ilk sifariş / abunədən sonra, səbəbi izah edərək */
function askSheet(){const r=R();if(r.n.asked||document.querySelector('.re425q'))return;r.n.asked=1;save();
 const tel=String((NC().f||{}).tel||'').replace(/\D/g,'').slice(-9);
 const w=document.createElement('div');w.className='re425q';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');
 w.innerHTML=`<div class="bx"><span class="i">${ic(IC.bell)}</span><b>${E(t('Naharın yola çıxanda xəbər verək?'))}</b><p>${E(t('Gündə ən çox 1 xəbər: nahar vaxtı, sabahkı naharın, abunə bitəndə. İstədiyin vaxt söndürərsən.'))}</p>
 <button type="button" class="p" data-v="push">${E(t('Bəli, bildiriş göndər'))}</button><button type="button" class="w" data-v="wa">${ic(IC.wa)} ${E(t('WhatsApp-da xəbər ver'))}</button><button type="button" class="l" data-v="no">${E(t('Sonra'))}</button></div>`;
 w.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b&&e.target!==w)return;const v=b?b.dataset.v:'no';
  if(v==='push'){r.n.on=1;try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission().catch(()=>{});}catch(x){}}
  if(v==='wa'){r.n.on=1;r.n.wa=1;if(tel.length===9&&!r.n.waN)r.n.waN=tel;}
  save();w.remove();M.toast&&M.toast(v==='no'?t('Sonra Bildirişlər bölməsindən aça bilərsən'):t('Xəbərlər açıldı — gündə ən çox 1'));});
 document.body.appendChild(w);}

/* ── #bildiris: xəbərlər, hədəf, loyallıq, hesabat, WhatsApp (P1·6), dəvət (P2·14), vidjet (P2·15) */
const tg=(k,on,l,d)=>`<button type="button" class="re425t" role="switch" aria-checked="${!!on}" data-act="re425set" data-v="${k}"><span><b>${E(t(l))}</b>${d?`<small>${E(t(d))}</small>`:''}</span><i aria-hidden="true"></i></button>`;
const WT=[['Sifarişin qəbul olundu','Salam! KAHI-dən: naharın 12:30-da çatdırılacaq. Ünvan: …'],['Naharın yoldadır','Kuryer yoldadır — təxminən 15 dəqiqəyə çatır.'],['Abunən bitir','Abunəndə 3 nahar qalıb. Yeniləsən, 1 nahar hədiyyə. Yeniləmək üçün: …'],['Gələn həftənin menyusu','B.e: Toyuqlu · Ç.a: Ətli · Ç: Balıqlı … Dəyişmək istəsən, cümə 14:00-dək.']];
function vB(){const r=R();const s=sub();const w=weekCount();const L=loyalN();const p=report();const ib=r.ib;
 const inv=encodeURIComponent(t('Mən naharı KAHI-dən alıram — sağlam və dadlı. Bu kodla ilk abunənə −15%: DOST15. myKAHI tətbiqi:')+' https://innesengineering-bit.github.io/mykahi-test/');
 return `${M.back?M.back('#home',t('ƏSAS')):''}<header class="re425hd"><p>${E(t('myKAHI'))}</p><h1>${E(t('Bildirişlər'))}</h1><small>${E(t('Gündə ən çox 1 xəbər — yalnız yeməyin və planın haqqında.'))}</small></header>
 <section class="re425c"><h2>${E(t('Bu həftə'))}</h2>
  <div class="re425g"><div class="bar"><i style="width:${Math.min(100,w/4*100)}%"></i></div><b>${NC().pause?E(t('Fasilə həftəsi — sayılmır')):(w>=4?'✓ '+E(t('Həftəlik hədəf tamam')):w+' / 4 '+E(t('KAHI naharı')))}</b><small>${E(t('Zəncir yoxdur: buraxılan gün sıfırlamır. Həftədə 5 nahardan 4-ü = hədəf.'))}</small></div>
  <div class="re425g"><div class="bar g"><i style="width:${(L%10)*10}%"></i></div><b>${L%10}/10 ${E(t('hədiyyə nahara'))}</b><small>${E(t('Hər 10 KAHI naharından 1-i hədiyyə — abunə də, tək sifariş də sayılır (DEMO).'))}</small></div>
  <p class="re425rt">${E(t('Keçən həftə'))}</p><div class="re425r"><span><b>${p.cnt}</b><small>${E(t('nahar'))}</small></span><span><b>${p.avg?p.avg+'★':'—'}</b><small>${E(t('orta qiymət'))}</small></span><span><b>${p.fs}</b><small>${E(t('boşqab fotosu'))}</small></span></div>
 </section>
 <section class="re425c"><h2>${E(t('Xəbərlər'))}</h2>${ib.length?`<ul class="re425l">${ib.map(x=>`<li><button type="button" data-go="${E(x.go)}"><span class="i">${ic(IC[x.ic]||IC.bell)}</span><span><b>${E(x.ti)}</b><small>${E(x.tx)}</small><em>${E(x.d)}</em></span></button></li>`).join('')}</ul>`:`<p class="mu">${E(t('Hələ xəbər yoxdur.'))}</p>`}</section>
 <section class="re425c"><h2>${E(t('Nə vaxt xəbər verək?'))}</h2>
  ${tg('on',r.n.on,'Bildirişlər','Gündə ən çox 1 · çatdırılma statusu ayrıca')}
  ${tg('lunch',r.n.lunch,'Nahar vaxtı xatırlatması','Abunəsiz günlərdə, iş günü')}
  ${r.n.lunch?`<div class="re425h2" role="group" aria-label="${E(t('Saat'))}">${[10,11,12].map(h=>`<button type="button" data-act="re425lh" data-v="${h}" aria-pressed="${r.n.lh===h}">${h}:00</button>`).join('')}</div>`:''}
  ${tg('tmr',r.n.tmr,'Sabahkı naharın','Abunəçiyə: dəyişmək üçün 14:00-dək')}
  ${tg('week',r.n.week,'Həftəlik menyu və hesabat','Cümə — yeni menyu, bazar ertəsi — hesabat')}
 </section>
 <section class="re425c re425wa"><h2>${ic(IC.wa)} WhatsApp</h2>
  ${tg('wa',r.n.wa,'Xəbərləri WhatsApp-da al','Sifariş, «yoldadır», abunə bitir, həftəlik menyu')}
  ${r.n.wa?`<label class="re425in"><span>${E(t('WhatsApp nömrən'))}</span><span class="w"><i>+994</i><input type="tel" inputmode="tel" maxlength="12" value="${E(r.n.waN)}" placeholder="50 318 42 07" data-re425="waN"></span></label>`:''}
  <p class="mu">${E(t('Nümunə mesajlar'))}:</p><div class="re425m">${WT.map(([h,b])=>`<div class="mb"><b>KAHI · ${E(t(h))}</b><span>${E(t(b))}</span></div>`).join('')}</div>
  <a class="re425k" href="https://wa.me/${WA}" target="_blank" rel="noopener">${ic(IC.wa)} ${E(t('KAHI ilə WhatsApp-da yaz'))}</a>
  <small class="mu">${E(t('Maketdə mesaj göndərilmir — KAHI-nin WhatsApp Business hesabı qoşulandan sonra işləyəcək.'))}</small>
 </section>
 <section class="re425c"><h2>${E(t('Dostunu dəvət et'))}</h2><p>${E(t('Dostuna ilk abunəyə −15%, sənə isə dostun abunə olanda 1 nahar hədiyyə (DEMO).'))}</p>
  <a class="re425k" href="https://wa.me/?text=${inv}" target="_blank" rel="noopener">${ic(IC.wa)} ${E(t('WhatsApp ilə dəvət göndər'))}</a></section>
 <section class="re425c"><h2>${E(t('Telefon ekranında'))}</h2><div class="re425v"><div class="wd"><small>myKAHI</small><b>${s?E(t('Bu gün')+': '+t(((lunchOf(new Date())||{}).n)||'—')):E(t('Bu günün naharı'))}</b><span>${s?E(t('12:30 · Yoldadır')):E(/[?&]s514=0\b/.test(location.search+location.hash+(()=>{try{return parent.location.search||''}catch(e){return ''}})())?t('14:00-dək sifariş et'):t('15:30-dək sifariş et'))/* V3.1.514a CL P1-F9: vidjet önizləməsi də LançBox kəsimi 15:30 (ES1) */}</span></div><p class="mu">${E(t('Vidjet və kilid ekranında çatdırılma izləmə — APK və iPhone tətbiqində (növbəti mərhələ).'))}</p></div></section>`;}
if(M.ROUTES)M.ROUTES.bildiris=()=>['home',vB()];
A.re425set=(el,v)=>{const r=R();const k=v||(el&&el.dataset&&el.dataset.v);r.n[k]=r.n[k]?0:1;if(k==='on'&&r.n.on){r.n.asked=1;try{if(window.Notification&&Notification.permission==='default')Notification.requestPermission().catch(()=>{});}catch(e){}}
 if(k==='wa'&&r.n.wa){r.n.on=1;const tel=String((NC().f||{}).tel||'').replace(/\D/g,'').slice(-9);if(tel.length===9&&!r.n.waN)r.n.waN=tel;}save();M.render(true);};
A.re425lh=(el,v)=>{const r=R();r.n.lh=+v||11;save();M.render(true);};
document.addEventListener('input',e=>{const x=e.target;if(x&&x.dataset&&x.dataset.re425==='waN'){R().n.waN=x.value.replace(/\D/g,'').slice(-9);save();}},true);

/* ── Abunə yeniləmə bonusu (P0·1), ləğvdən əvvəl seçim (P1·11) */
function patchSub(v){const rn=v.querySelector('.rn412');if(rn&&!rn.querySelector('.re425bn')){const p=document.createElement('p');p.className='re425bn';p.textContent='🎁 '+t('Bu gün yeniləsən — 1 nahar hədiyyə (DEMO).');const b=rn.querySelector('button');b?b.before(p):rn.appendChild(p);}
 const cx=v.querySelector('.oc5c');if(cx&&!cx.querySelector('.re425cx')){const d=NC();const pro=d.f&&d.f.pl&&d.f.pl!=='low';const box=document.createElement('div');box.className='re425cx';
  box.innerHTML=`<small>${E(t('Ləğv etmədən əvvəl — bəlkə bunlar uyğundur:'))}</small><button type="button" data-act="re425pz">${E(t('1 həftə fasilə ver'))}</button>${pro?`<button type="button" data-act="re425lite">${E(t('Lite-a keç — daha ucuz'))}</button>`:''}<button type="button" data-act="re425wa">${E(t('KAHI ilə danış'))}</button>`;
  const cb=cx.querySelector('.oc5cb');cb?cb.before(box):cx.appendChild(box);}}
A.re425pz=()=>{const d=NC();d.cx=0;save();try{A.oc5pause();}catch(e){}M.render(true);};
A.re425lite=()=>{const d=NC();if(d.f)d.f.pl='low';d.cx=0;save();M.toast&&M.toast(t('Lite planına keçdin — növbəti həftədən'));M.render(true);};
A.re425wa=()=>{try{window.open('https://wa.me/'+WA,'_blank','noopener');}catch(e){}};

/* ── Ulduzun nəticəsi (P1·12) */
setTimeout(()=>{const o=A.dy4rt;if(typeof o!=='function'||o.__re)return;A.dy4rt=function(el,v0){const r0=o.apply(this,arguments);const v=+v0||5;const L=lunchOf(new Date());const nm=L&&L.n;
 if(v<=2&&nm){const r=R();setTimeout(()=>{if(document.querySelector('.re425q'))return;const w=document.createElement('div');w.className='re425q';w.setAttribute('role','dialog');
  w.innerHTML=`<div class="bx"><b>${E(t('Bu yeməyi bir daha göndərməyək?'))}</b><p>${E(t(nm))} — ${E(t('növbəti həftələrdə eyni qida dəyərində başqası ilə əvəz olunur.'))}</p><button type="button" class="p" data-v="y">${E(t('Bəli, göndərməyin'))}</button><button type="button" class="l" data-v="n">${E(t('Yox, sadəcə bu gün'))}</button></div>`;
  w.addEventListener('click',e=>{const b=e.target.closest('button[data-v]');if(!b)return;if(b.dataset.v==='y'&&!r.ban.includes(nm)){r.ban.push(nm);save();M.toast&&M.toast(t('Mətbəxə qeyd göndərildi (DEMO)'));}w.remove();});document.body.appendChild(w);},250);}
 else if(v===5&&nm){const r=R();if(!r.fav.includes(nm)){r.fav.push(nm);save();}M.toast&&M.toast('♥ '+t('Sevimlilərə əlavə olundu — həftəyə tez-tez düşəcək'));}
 return r0;};A.dy4rt.__re=1;},0);

/* ── Yerləşdirmə */
function run(){const h=(location.hash||'#home').split('?')[0];const v=document.getElementById('view');if(!v)return;
 if(h==='#home'||h===''||h==='#'||h==='#today'){const s=v.querySelector('section.ti1')||v.querySelector('.ta7')||v.querySelector(':scope > :not(.rf502o)')||v.firstElementChild; /* V3.1.502: sahib izah kartına girmir */
  if(s&&!v.querySelector('.re425h')){const z=document.createElement('template');z.innerHTML=homeBlock().trim();const el=z.content.firstElementChild;const hd=s.querySelector(':scope > .ti-hero')||s.querySelector('.ta7hd');(hd?hd.after(el):s.prepend(el));}
  banner();}
 if(/^#(naharplan|nutrition-done)/.test(h)){patchSub(v);if(h==='#nutrition-done'||/Ödəniş qəbul olundu|Payment received|Оплата принята|Sifariş göndərildi/.test(v.textContent||''))if(!R().n.asked)setTimeout(askSheet,700);}
 if(/^#nutrition-mk/.test(h)){const o=lastOrder();if(o&&!v.querySelector('.re425mk')){const b=document.createElement('button');b.type='button';b.className='re425mk';b.dataset.act='re425again';b.innerHTML=`${ic(IC.again)}<span>${E(t('Yenə sifariş et'))}: <b>${E(String((o.items[0]||{}).n||''))}</b>${o.items.length>1?' +'+(o.items.length-1):''}</span>`;const oc=v.querySelector('.ta7oc');const hd=v.querySelector('.ta7hd')||v.querySelector('header');oc?oc.prepend(b):(hd?hd.after(b):v.prepend(b));}}}
let tm=0;const sch=()=>{clearTimeout(tm);tm=setTimeout(run,60);};
new MutationObserver(sch).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',sch);sch();setTimeout(sch,1500);setTimeout(sch,4000);

const P='html body #view:not(#_a):not(#_b):not(#_c)';
const st=document.createElement('style');st.textContent=`
${P} .re425h{display:grid;gap:10px;margin:0 0 14px}${P} .re425h:not(:has(*)){display:none}
${P} .re425n{position:relative;display:flex;gap:12px;padding:14px 40px 14px 14px;border:1.5px solid #173E32;border-radius:16px;background:#FFFFFF}
${P} .re425n .i,${P} .re425s .i,${P} .re425l .i{flex:none;width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#DCE6D7;color:#173E32}
${P} .re425n .tx{display:grid;gap:4px;min-width:0}${P} .re425n b{color:#173E32;font-size:var(--k-t-body)!important}${P} .re425n small{color:#5F685E;font-size:var(--k-t-caption)!important}
${P} .re425n .ac{display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-top:4px}
${P} .re425n .go{min-height:40px;padding:0 14px;border:0;border-radius:999px;background:#9E2045!important;color:#FFFFFF!important;font:inherit;font-weight:700;font-size:var(--k-t-caption)!important;cursor:pointer}
${P} .re425n .all{border:0;background:none!important;color:#173E32!important;font:inherit;font-weight:600;font-size:var(--k-t-caption)!important;min-height:40px;cursor:pointer;text-decoration:underline}
${P} .re425n .x{position:absolute;top:6px;right:6px;width:32px;height:32px;border:0;border-radius:999px;background:none!important;color:#5F685E!important;font-size:1.2rem;cursor:pointer}
${P} .re425s{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
${P} .re425s .ch{flex:1 0 auto;display:flex;align-items:center;gap:8px;min-height:52px;padding:6px 12px 6px 6px;border:1px solid #EAE4D8;border-radius:16px;background:#FFFFFF!important;color:#242923!important;font:inherit;text-align:left;cursor:pointer}
${P} .re425s .ch .i{width:32px;height:32px}${P} .re425s b{display:block;color:#173E32;font-size:var(--k-t-caption)!important}${P} .re425s small{display:block;color:#5F685E;font-size:var(--k-t-micro)!important;max-width:120px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .re425s .rp{border-color:#173E32}
${P} .re425mk,${P} .ta7menu .re425mk{display:flex!important;align-items:center;gap:8px;width:100%;min-height:48px;margin:0 0 12px;padding:8px 14px;border:1.5px solid #173E32;border-radius:16px;background:#FFFFFF!important;color:#242923!important;font:inherit;font-size:var(--k-t-caption)!important;text-align:left;cursor:pointer}${P} .re425mk svg{color:#173E32;flex:none}${P} .re425mk b{color:#173E32}
${P} .re425bn{margin:6px 0 8px;color:#173E32;font-weight:600;font-size:var(--k-t-caption)!important}
${P} .re425cx{display:grid;gap:8px;margin:10px 0}${P} .re425cx small{color:#5F685E}${P} .re425cx button{min-height:44px;border:1.5px solid #173E32;border-radius:999px;background:#FFFFFF!important;color:#173E32!important;font:inherit;font-weight:600;cursor:pointer}
${P} .re425hd{margin:4px 0 14px}${P} .re425hd p{margin:0;color:#5F685E;font-size:var(--k-t-caption)!important}${P} .re425hd h1{margin:2px 0 4px;color:#173E32}${P} .re425hd small{color:#5F685E}
${P} .re425c{display:grid;gap:10px;margin:0 0 14px;padding:14px;border:1px solid #EAE4D8;border-radius:16px;background:#FFFFFF}
${P} .re425c h2{display:flex;align-items:center;gap:6px;margin:0;color:#173E32;font-size:var(--k-t-body)!important}${P} .re425c p{margin:0;color:#242923}${P} .re425c .mu,${P} .re425c small{color:#5F685E;font-size:var(--k-t-caption)!important}
${P} .re425g{display:grid;gap:4px}${P} .re425g .bar{height:8px;border-radius:999px;background:#EAE4D8;overflow:hidden}${P} .re425g .bar i{display:block;height:100%;background:#173E32;border-radius:999px}${P} .re425g .bar.g i{background:#8BA64D}${P} .re425g b{color:#173E32;font-size:var(--k-t-caption)!important}
${P} .re425rt{margin:4px 0 0!important;padding-top:10px;border-top:1px solid #EAE4D8;color:#173E32!important;font-weight:700;font-size:var(--k-t-caption)!important}${P} .re425r{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}${P} .re425r span{display:grid;gap:2px;padding:10px 6px;border-radius:12px;background:#FAF6ED;text-align:center}${P} .re425r b{color:#173E32;font-size:var(--k-t-title)!important}${P} .re425r small{color:#5F685E;font-size:var(--k-t-micro)!important}
${P} .re425l{list-style:none;margin:0;padding:0;display:grid;gap:8px}${P} .re425l button{display:flex;gap:10px;width:100%;padding:8px 0;border:0;border-top:1px solid #EAE4D8;background:none!important;color:#242923!important;font:inherit;text-align:left;cursor:pointer}${P} .re425l b{display:block;color:#173E32;font-size:var(--k-t-caption)!important}${P} .re425l small,${P} .re425l em{display:block;color:#5F685E;font-size:var(--k-t-micro)!important;font-style:normal}
${P} .re425t{display:flex;align-items:center;gap:10px;width:100%;min-height:52px;padding:6px 0;border:0;border-top:1px solid #EAE4D8;background:none!important;color:#242923!important;font:inherit;text-align:left;cursor:pointer}${P} .re425t span{flex:1}${P} .re425t b{display:block;font-size:var(--k-t-caption)!important;color:#242923}${P} .re425t small{display:block}
${P} .re425t i{flex:none;position:relative;width:46px;height:28px;border-radius:999px;background:#EAE4D8;transition:background .2s}${P} .re425t i::after{content:'';position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:999px;background:#FFFFFF;transition:left .2s}
${P} .re425t[aria-checked="true"] i{background:#173E32}${P} .re425t[aria-checked="true"] i::after{left:21px}
${P} .re425h2{display:flex;gap:8px}${P} .re425h2 button{flex:1;min-height:40px;border:1px solid #EAE4D8;border-radius:999px;background:#FFFFFF!important;color:#242923!important;font:inherit;cursor:pointer}${P} .re425h2 button[aria-pressed="true"]{background:#173E32!important;border-color:#173E32;color:#FFFFFF!important}
${P} .re425in{display:grid;gap:4px;font-size:var(--k-t-caption)!important;color:#5F685E}${P} .re425in .w{display:flex;align-items:center;border:1px solid #EAE4D8;border-radius:12px;overflow:hidden}${P} .re425in i{font-style:normal;padding:0 10px;color:#173E32;font-weight:700;background:#FAF6ED;align-self:stretch;display:flex;align-items:center}${P} .re425in input{flex:1;min-height:44px;border:0;padding:0 10px;font:inherit}
${P} .re425m{display:grid;gap:6px;padding:10px;border-radius:12px;background:#FAF6ED}${P} .re425m .mb{display:grid;gap:2px;max-width:88%;padding:8px 10px;border-radius:12px 12px 12px 4px;background:#FFFFFF;border:1px solid #EAE4D8;font-size:var(--k-t-caption)!important}${P} .re425m .mb b{color:#173E32}
${P} .re425k{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:999px;background:#173E32;color:#FFFFFF!important;font-weight:700;text-decoration:none}
${P} .re425v{display:grid;gap:8px}${P} .re425v .wd{display:grid;gap:2px;width:170px;padding:12px;border-radius:20px;background:#173E32;color:#FFFFFF}${P} .re425v .wd small{color:#DCE6D7;font-size:var(--k-t-micro)!important}${P} .re425v .wd b{font-size:var(--k-t-caption)!important}${P} .re425v .wd span{color:#DCE6D7;font-size:var(--k-t-micro)!important}
.re425b{position:fixed;left:50%;top:max(52px,env(safe-area-inset-top));z-index:99999;display:flex;gap:10px;align-items:flex-start;width:min(360px,calc(100% - 24px));padding:10px 12px;border:0;border-radius:18px;background:rgba(250,246,237,.97);box-shadow:0 8px 30px rgba(0,0,0,.18);color:#242923;font:inherit;text-align:left;transform:translate(-50%,-140%);transition:transform .35s;cursor:pointer}
.re425b.on{transform:translate(-50%,0)}.re425b .ap{flex:none;width:34px;height:34px;border-radius:9px;background:#9E2045;color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:.8rem}
.re425b .tx{display:grid;gap:1px;min-width:0}.re425b small{color:#5F685E;font-size:.7rem}.re425b b{font-size:.85rem;color:#173E32}.re425b .tx span{font-size:.8rem;color:#242923}
.re425q{position:fixed;inset:0;z-index:99998;display:flex;align-items:flex-end;justify-content:center;background:rgba(23,62,50,.35)}
.re425q .bx{display:grid;gap:10px;width:min(430px,100%);padding:20px 18px 26px;border-radius:20px 20px 0 0;background:#FFFFFF;text-align:center}
.re425q .i{justify-self:center;width:48px;height:48px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#DCE6D7;color:#173E32}
.re425q b{color:#173E32;font-size:1.1rem}.re425q p{margin:0;color:#5F685E;font-size:.9rem}
.re425q button{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:999px;font:inherit;font-weight:700;cursor:pointer}
.re425q .p{border:0;background:#9E2045;color:#FFFFFF}.re425q .w{border:1.5px solid #173E32;background:#FFFFFF;color:#173E32}.re425q .l{border:0;background:none;color:#5F685E;font-weight:600}
`;document.head.appendChild(st);
M.RE425={today,cand,weekCount,loyalN,report,askSheet};
/* V3.1.514a CL P9-F6: iki «Bildirişlər» səhifəsi bir oldu — #notif əsas səhifədir (cl514a), #bildiris ora yönləndirilir; bu səhifənin bölmələri (hədəf, hədiyyə, ayarlar, WhatsApp) #notif-in altında göstərilir.
   Boş «Xəbərlər» bölməsi göstərilmir (yuxarıdakı siyahı ilə ziddiyyət — «Hələ xəbər yoxdur»). */
M.RE425.body514=()=>{let h=vB();const i=h.indexOf('</header>');if(i>=0)h=h.slice(i+9);
 return h.replace(new RegExp('<section class="re425c"><h2>'+E(t('Xəbərlər'))+'</h2><p class="mu">[^<]*</p></section>'),'');};
})();
