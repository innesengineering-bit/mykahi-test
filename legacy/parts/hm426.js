/* MyKAHI V3.1.426 · ƏSAS — 4 müstəqil dəyər + adaptiv prioritet kartı (sahib 2026-12-12, «HOME SCREEN VALUE ARCHITECTURE»).
   Kartlar: Sağlam yemək seç → MENYU · Qidalanmanı planla → PLANIM · Peşəkar dəstək al → MÜTƏXƏSSİSLƏR · Sağlam vərdişlər qur → Lifestyle
   («Aktiv həyat yaşa» + «Özünə vaxt ayır» birləşdi). Prioritet kartı vəziyyətə görə: G görüş (24 saat) · C NutriDoc · D nahar abunəsi ·
   B fərdi plan · G görüş · E sifariş edən · F Lifestyle · A yeni istifadəçi. Yalnız faktiki məlumat — yoxdursa göstərilmir.
   Aktiv istifadəçidə 4 kart yığcam sıraya keçir. AI kartı kontekstual bələdçi, «KAHI ilə əlaqə» yığcam sətir.
   Qərar reyestri HM1; sənəd docs/home-v426/. Söndürücü ?s426=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s426=0\b/.test(QS))return;
const M=window.MK;if(!M)return;
const t=s=>(M.t?M.t(s):s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const A=M.ACT||M.A;
const S=()=>M.ST||{};
const svg=(p,s)=>`<svg viewBox="0 0 24 24" width="${s||28}" height="${s||28}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={
 menu:'<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10"/><path d="M15 3c-1.5 1-2 3-2 6 0 2 1 3 2 3v9M15 3c1.5 1 2 3 2 6 0 2-1 3-2 3"/>',
 plan:'<rect x="5" y="4" width="14" height="17" rx="2.5"/><path d="M9 4V3h6v1"/><path d="M9 10h.01M12 10h4M9 14h.01M12 14h4M9 18h.01M12 18h4"/>',
 care:'<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="10" r="2"/>',
 ls:'<circle cx="12" cy="7" r="2.2"/><circle cx="9.4" cy="9.2" r="2.2"/><circle cx="14.6" cy="9.2" r="2.2"/><circle cx="12" cy="11" r="2"/><path d="M12 13v8M12 17c-2-2-5-2-6-1 1 3 4 4 6 4M12 17c2-2 5-2 6-1-1 3-4 4-6 4"/>',
 spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><circle cx="19" cy="4" r="1.2"/>',
 cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 bowl:'<path d="M4 11h16a8 8 0 0 1-16 0Z"/><path d="M9 7c0-1.5 1-1.5 1-3M14 7c0-1.5 1-1.5 1-3"/>',
 doc:'<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6"/><path d="M17 8h4M19 6v4"/>',
 route:'<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>',
 phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 arrow:'<path d="M7 17 17 7M9 7h8v8"/>',chev:'<path d="m9 6 6 6-6 6"/>'};
/* V3.1.474 (HM2, sahib: «D variantını tətbiq et», docs/design/home-tiles): qonaq görünüşündə 4 istiqamət yığcam ağ plitə — yuxarıda kiçik rəngli ikon + tab adı, altda başlıq və izah; böyük rəngli üst hissə yoxdur. Sağlamlığım kartı teal (PAL2). ?s474=0 → köhnə */
const S474=!/[?&]s474=0\b/.test(QS);
/* 4 istiqamət — rənglər palitradan (ds_audit PAL) */
const CARDS=[
 {k:'menu',go:'#nutrition-mk',ti:'Sağlam yemək seç',sub:'KAHI mətbəxi və abunəliklər',tab:'MENYU',bg:'#F6E6DA',fg:'#8C4222'},
 {k:'plan',go:'#nutrition-plan',ti:'Qidalanmanı planla',sub:'Sənə uyğun fərdi qidalanma planı',tab:'PLANIM',bg:'#E8F1E4',fg:'#4E6324'},
 {k:'care',go:/[?&]s445=0\b/.test(QS)?'#care':'#mutexessis',ti:'Peşəkar dəstək al',sub:'Həkimlər, dietoloqlar və xidmətlər',tab:/[?&]s445=0\b/.test(QS)?'MÜTƏXƏSSİSLƏR':'SAĞLAMLIĞIM', /* V3.1.445 SG1 */bg:S474?'#E3EFF0':'#E7EEF6',fg:S474?'#1F5F66':'#2C4F73'},
 {k:'ls',go:'#lifestyle',ti:'Sağlam vərdişlər qur',sub:'Hərəkət, yuxu və mental rifah',tab:'LIFESTYLE',bg:'#EEE8F4',fg:'#6B5689'}];

/* ── Faktiki vəziyyət */
const isoDow=()=>{const g=new Date().getDay();return g===0?7:g;};
function hasPlan(){try{return !!(S().profile&&S().profile.setup&&M.goal&&M.goal());}catch(e){return false;}}
function nextMeal(){try{const r=M.dayMeals&&M.dayMeals(isoDow());if(!Array.isArray(r)||!r.length)return null;const h=new Date().getHours();
 const slot=h<10?0:h<12?1:h<15?2:h<18?3:4;const e0=((S().eaten||{})[M.TODAY?M.TODAY():'']||[]);const done={};(Array.isArray(e0)?e0:Object.keys(e0)).forEach(k=>done[k]=1);
 const L=r.filter(Boolean);const m=L.find((x,i)=>i>=Math.min(slot,L.length-1)&&!done[x.key])||L.find(x=>!done[x.key]);return m?{m,n:L.length,ate:L.filter(x=>done[x.key]).length}:{m:null,n:L.length,ate:L.length};}catch(e){return null;}}
function sub(){try{return M.NC4&&M.NC4.sub&&M.NC4.sub();}catch(e){return null;}}
function appt(){try{return M.E3&&M.E3.next&&M.E3.next();}catch(e){return null;}}
function doctor(){const d=(S().acct||{}).doctor;return d?String(d):'';}
function tomorrowLunch(){try{const tm=new Date();tm.setDate(tm.getDate()+1);let i=0;while(i++<6&&(tm.getDay()===0||tm.getDay()===6||(window.kahiHol&&window.kahiHol(tm.toISOString().slice(0,10)))))tm.setDate(tm.getDate()+1);
 const L=M.NC4.lunch((tm.getDay()+6)%7);return L&&L.n?{n:L.n,d:tm}:null;}catch(e){return null;}}
function lsActive(){const c=S().chx||S().ch24;return !!(c&&typeof c==='object'&&Object.keys(c).length);}
const WD=['B.','B.e','Ç.a','Ç','C.a','C','Ş'];
const fmtT=s=>{const d=new Date(s);return isNaN(d)?'':String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');};
const fmtD=s=>{const d=new Date(s);if(isNaN(d))return '';const z=new Date();z.setHours(0,0,0,0);const x=new Date(d);x.setHours(0,0,0,0);const dd=Math.round((x-z)/864e5);
 return dd===0?t('Bu gün'):dd===1?t('Sabah'):t(WD[d.getDay()])+' '+d.getDate()+'.'+String(d.getMonth()+1).padStart(2,'0');};

/* Prioritet — klinik/görüş > həkim planı > vaxt həssas nahar seçimi > öz plan > sifariş > vərdiş > yeni */
function states(){const out=[];const now=new Date();const h=now.getHours();const ap=appt();const s=sub();const doc=doctor();const pl=hasPlan();
 if(ap&&Date.parse(ap.start)-Date.now()<36*3600e3)out.push({k:'G',p:100});
 if(doc)out.push({k:'C',p:90});
 if(s&&s.left>0&&h<14&&now.getDay()>=1&&now.getDay()<=5)out.push({k:'D',p:85});
 if(pl)out.push({k:'B',p:80});
 if(s&&!out.find(x=>x.k==='D'))out.push({k:'D',p:60});
 if(ap&&!out.find(x=>x.k==='G'))out.push({k:'G',p:55});
 if((S().orders||[]).length)out.push({k:'E',p:40});
 if(lsActive())out.push({k:'F',p:30});
 if(!out.length)out.push({k:'A',p:0});
 return out.sort((a,b)=>b.p-a.p);}
const S472=!/[?&]s472=0\b/.test(QS);const lOpen=()=>{const n=new Date(),d=n.getDay();return d>=1&&d<=5&&n.getHours()*60+n.getMinutes()<930;};const lNext=()=>{const d=new Date().getDay();return (d>=1&&d<=4)||(d===0)?t('Sabahkı naharını seç — onlayn −10%.'):t('Növbəti iş günü üçün seç — onlayn −10%.');};/* V3.1.472 (ES1): nahar sifarişi 15:30-dək (owner lunch.cutoff) */
function card(k){
 if(k==='G'){const ap=appt();if(!ap)return null;const rq=(M.E3&&M.E3.isReq&&M.E3.isReq(ap));return {k,ic:'cal',tone:CARDS[2],ey:t(rq?'Görüş sorğun':'Növbəti görüşün'),ti:(ap.specialist_name||ap.spec||ap.title||t('Mütəxəssis görüşü')),tx:fmtD(ap.start)+' · '+fmtT(ap.start)+(rq?' · '+t('təsdiq gözlənilir'):'')+(ap.simulated?' · '+t('DEMO'):''),cta:t(rq?'Sorğuma bax':'Görüşümə bax'),go:S472?'#mutexessis':'#care'};}
 if(k==='C'){const nm=nextMeal();return {k,ic:'doc',tone:CARDS[2],ey:t('Mütəxəssis planın'),ti:nm&&nm.m?t('Növbəti öyün')+': '+t(nm.m.dish||nm.m.name||''):t('Planın həkiminlə bağlıdır'),tx:t('Plan dəyişikliyi yalnız mütəxəssisin təsdiqi ilə.'),cta:t('Planıma keç'),go:'#nutrition-plan'};}
 if(k==='D'){const s=sub();if(!s)return null;const tl=tomorrowLunch();return {k,ic:'bowl',tone:CARDS[0],ey:t('Növbəti naharını seç'),ti:tl?fmtD(tl.d)+': '+t(tl.n):s.n,tx:s.left<=3?s.left+' '+t('nahar qalıb'):t('Dəyişmək üçün bir gün əvvəl 14:00-dək.'),cta:t('Naharıma bax'),go:'#naharplan-aktiv'};}
 if(k==='B'){const nm=nextMeal();let tg=0;try{tg=Math.round(M.target());}catch(e){}return {k,ic:'plan',tone:CARDS[1],ey:t('Bugünkü qidalanma planın'),ti:!nm?t('Bugünkü öyünlərin PLANIM-dədir'):nm.m?t('Növbəti öyün')+': '+t(nm.m.dish||nm.m.name||''):t('Bu günün öyünləri tamamdır ✓'),tx:[nm?nm.ate+'/'+nm.n+' '+t('öyün qeyd olunub'):'',tg?t('hədəf')+' ~'+tg+' '+t('kkal'):''].filter(Boolean).join(' · '),cta:t('Planıma keç'),go:'#nutrition-plan'};}
 if(k==='E'){const o=(S().orders||[])[0];const n=o&&o.items&&o.items[0]&&o.items[0].n;return {k,ic:'menu',tone:CARDS[0],ey:t('Bu gün nə yemək istərdin?'),ti:t('Toyuqlu · Ətli · Balıqlı'),tx:n?t('Son sifarişin')+': '+t(n):(!S472?t('14:00-dək sifariş et — onlayn −10%.'):lOpen()?t('15:30-dək sifariş et — onlayn −10%.'):lNext()),cta:t('Menyuya bax'),go:'#nutrition-mk'};}
 if(k==='F'){const g=(S().goals||[])[0];return {k,ic:'ls',tone:CARDS[3],ey:t('Bu günün sağlam vərdişləri'),ti:g?t(g.t):t('Bu günün 3 addımı'),tx:t('Kiçik addım — böyük fərq.'),cta:t('Vərdişlərimə bax'),go:'#lifestyle'};}
 return {k:'A',ic:'route',tone:null,ey:t('Xoş gəldin'),ti:t('Sənə uyğun yolu tapaq'),tx:t('Nə istədiyini seç — səni doğru bölməyə aparaq.'),cta:t('Məqsədimi seç'),act:'hm426pick'};}
const PICK=[['menu','Hazır sağlam yemək istəyirəm'],['plan','Fərdi qidalanma planı istəyirəm'],['care','Həkim və ya dietoloq lazımdır'],['ls','Hərəkət, yuxu, stres — vərdiş qurmaq']];
let pickOpen=false;
function prio(){const L=states();const cs=L.map(x=>card(x.k)).filter(Boolean);const c=cs[0]||card('A');const more=cs.slice(1,3);
 const tone=c.tone;const st=tone?`style="--h4b:${tone.bg};--h4f:${tone.fg}"`:'';
 if(c.k!=='A')return `<section class="h426p cp" ${st} aria-label="${E(c.ey)}" data-h426s="${c.k}">
 <div class="rw"><span class="i">${svg(IC[c.ic],20)}</span><div class="tx"><small>${E(c.ey)}</small><h2>${E(c.ti)}</h2>${c.tx?`<p>${E(c.tx)}</p>`:''}</div><button type="button" class="cta" data-go="${c.go}" aria-label="${E(c.cta)}">${svg(IC.chev,20)}</button></div>
 ${more.length?`<div class="mo">${more.map(m=>`<button type="button" data-go="${m.go}"><span class="i">${svg(IC[m.ic],16)}</span><span><b>${E(m.ey)}</b> · ${E(m.ti)}</span>${svg(IC.chev,16)}</button>`).join('')}</div>`:''}
 </section>`;
 return `<section class="h426p${c.k==='A'?' g':''}"${c.k==='A'?' data-dsk="hero"':''} ${st} aria-label="${E(c.ey)}" data-h426s="${c.k}">
 <div class="hd"><span class="i">${svg(IC[c.ic],22)}</span><small>${E(c.ey)}</small></div>
 <h2>${E(c.ti)}</h2>${c.tx?`<p>${E(c.tx)}</p>`:''}
 <button type="button" class="cta" ${c.act?`data-act="${c.act}" aria-expanded="${pickOpen}"`:`data-go="${c.go}"`}>${E(c.cta)}</button>
 ${c.k==='A'&&pickOpen?`<div class="pk" role="group" aria-label="${E(t('Məqsədimi seç'))}">${PICK.map(([k,l])=>{const C=CARDS.find(x=>x.k===k);return `<button type="button" data-go="${C.go}" style="--h4b:${C.bg};--h4f:${C.fg}"><span class="i">${svg(IC[k],20)}</span><span>${E(t(l))}</span>${svg(IC.chev,18)}</button>`;}).join('')}</div>`:''}
 ${more.length?`<div class="mo">${more.map(m=>`<button type="button" data-go="${m.go}"><span class="i">${svg(IC[m.ic],16)}</span><span><b>${E(m.ey)}</b> · ${E(m.ti)}</span>${svg(IC.chev,16)}</button>`).join('')}</div>`:''}
 </section>`;}
A&&(A.hm426pick=()=>{pickOpen=!pickOpen;draw(true);});

function grid(compact){return `<div class="h426g${compact?' c':(S474?' d474':'')}" role="list">${CARDS.map(c=>`<button type="button" role="listitem" class="h426c" data-go="${c.go}" data-h426="${c.k}" style="--h4b:${c.bg};--h4f:${c.fg}" aria-label="${E(t(c.ti))} — ${E(t(c.sub))}">${compact?`<span class="wm">${svg(IC[c.k],64)}</span><span class="ci">${svg(IC[c.k],22)}</span><span class="bd"><b>${(()=>{const x=t(c.ti);const i=x.indexOf(' ');return i>0?`<span>${E(x.slice(0,i))}</span><span>${E(x.slice(i+1))}</span>`:E(x);})()}</b><em class="cm230keep">${E(t(c.tab).toLocaleUpperCase('az'))}</em></span>`:(S474?`<span class="hd4"><span class="ci4">${svg(IC[c.k],19)}</span><em class="cm230keep">${E(t(c.tab).toLocaleUpperCase('az'))}</em></span><span class="bd"><b>${E(t(c.ti))}</b><small>${E(t(c.sub))}</small></span>`:`<span class="tp">${svg(IC[c.k],34)}</span><span class="bd"><b>${E(t(c.ti))}</b><small>${E(t(c.sub))}</small><em class="cm230keep">${E(t(c.tab).toLocaleUpperCase('az'))}${svg(IC.arrow,14)}</em></span>`)}</button>`).join('')}</div>`;}
/* V3.1.514 T3 HOME-M360: Mom360-a sakit giriş «Digər xidmətlər» altında; profildə hamiləlik/əmizdirmə qeyd olunubsa birbaşa adla. ?s514=0 yoxdur */
function m360(){if(/[?&]s514=0\b/.test(QS))return '';let sp=[];try{sp=(S().profile||{}).special||[];}catch(e){}const on=sp.includes('preg')||sp.includes('bf');
 return `<button type="button" class="h426a t3m" data-go="#abune-mom360"><span class="i">${svg(IC.care,24)}</span><span class="tx"><b>${E(t(on?'Mom360 — sənin dövrün üçün':'Hamiləsən və ya əmizdirirsən?'))}</b><small>${E(t(on?'Hamiləlik və əmizdirmə dövrünə uyğun qidalanma, mütəxəssis dəstəyi.':'Mom360 — bu dövr üçün qidalanma və mütəxəssis dəstəyi.'))}</small></span>${svg(IC.chev,20)}</button>`;}
function help(){return m360()+`<button type="button" class="h426a" data-act="hm426ai"><span class="i">${svg(IC.spark,24)}</span><span class="tx"><b>${E(t('Haradan başlayacağını bilmirsən?'))}</b><small>${E(t('AI Asistan sənə istiqamət göstərə bilər.'))}</small></span>${svg(IC.chev,20)}</button>
 <p class="h426k">${E(t('KAHI ilə əlaqə'))}: <a href="tel:+994502521040">${svg(IC.phone,14)} ${E(t('Zəng'))}</a> · <a href="https://wa.me/994502521040" target="_blank" rel="noopener">WhatsApp</a></p>${M.SG447&&M.SG447.homeLink?M.SG447.homeLink():''}`;} /* V3.1.447 SG3: «KAHI necə kömək edir?» #care-dən buraya yığcam sətir (→ #kahiyol); ?s447=0 → yoxdur */
A&&(A.hm426ai=()=>{(M.go||(h=>location.hash=h))('#ai');setTimeout(()=>{const v=document.getElementById('view');if(!v)return;const b=document.createElement('button');b.type='button';b.hidden=true;b.dataset.k2='ask';b.dataset.v=t('Haradan başlayım?');v.appendChild(b);b.click();b.remove();},700);});

/* ── Yerləşdirmə: köhnə d256 blokunun içində (hero → prioritet, 4 yol → 4 istiqamət, AI+əlaqə → bələdçi) */
function draw(force){const h=(location.hash||'#home').split('?')[0];if(!/^#(home|today)?$/.test(h))return;const d=document.querySelector('#view .d256');if(!d)return;
 if(d.dataset.h426&&!force){const p0=d.querySelector(':scope > .h426p');const r0=document.querySelector('#view .re425h');if(p0&&r0&&p0.nextElementSibling!==r0&&!(p0.classList.contains('g')&&d.querySelector(':scope > .hy479[data-st="new"]')))p0.after(r0);return;} /* V3.1.489: yeni istifadəçidə sıranı hy479 qurur — ping-pong yox */d.dataset.h426='1';
 const L=states();const active=L[0].k!=='A';
 const hero=d.querySelector(':scope > .d256g');const old=d.querySelector(':scope > .h426p');const z=document.createElement('template');z.innerHTML=prio().trim();const p=z.content.firstElementChild;
 if(old)old.replaceWith(p);else if(hero)hero.replaceWith(p);else d.prepend(p);
 const dc=d.querySelector(':scope > .d318dc');if(dc)dc.hidden=!!doctor()||active;
 const hd=d.querySelector(':scope > .d325hd');if(hd){hd.innerHTML=`<h3 class="d256h">${E(t('Sağlam həyatın 4 istiqaməti'))}</h3>${active?'':`<p>${E(t('Ehtiyacına uyğun istiqaməti seç.'))}</p>`}`;}
 const g=d.querySelector(':scope > .d256grid, :scope > .h426g');if(g){const y=document.createElement('template');y.innerHTML=grid(active).trim();g.replaceWith(y.content.firstElementChild);}
 const ap=d.querySelector(':scope > .d310p, :scope > .h426w');if(ap){const w=document.createElement('div');w.className='h426w';w.innerHTML=help();ap.replaceWith(w);}
 const re=document.querySelector('#view .re425h');if(re&&re.previousElementSibling!==p){p.after(re);}
 d.querySelectorAll(':scope > .d325hl').forEach(x=>x.hidden=true);}
let tm=0;const sch=()=>{clearTimeout(tm);tm=setTimeout(()=>draw(false),40);};
new MutationObserver(sch).observe(document.body,{childList:true,subtree:true});addEventListener('hashchange',sch);sch();

const P='html body #view:not(#_a):not(#_b):not(#_c):not(#_d)';
const st=document.createElement('style');st.textContent=`
${P} .h426p{display:grid;grid-template-columns:minmax(0,1fr);min-width:0;gap:8px;padding:16px;border-radius:20px;background:var(--h4b,#E8F1E4);border:1px solid rgba(23,62,50,.08)}
${P} .h426p.g{background:#173E32;color:#FFFFFF}
${P} .h426p .hd{display:flex;align-items:center;gap:8px}${P} .h426p .hd .i{width:36px;height:36px;border-radius:999px;display:flex;align-items:center;justify-content:center;background:#FFFFFF;color:var(--h4f,#173E32)}
${P} .h426p.g .hd .i{background:#DCE6D7;color:#173E32}
${P} .h426p .hd small{font-weight:700;letter-spacing:.02em;color:var(--h4f,#173E32);font-size:var(--k-t-caption)!important}${P} .h426p.g .hd small{color:#DCE6D7}
${P} .h426p h2{margin:0;color:#242923;font-size:var(--k-t-title)!important;line-height:1.25}${P} .h426p.g h2{color:#FFFFFF}
${P} .h426p p{margin:0;color:#5F685E;font-size:var(--k-t-caption)!important}${P} .h426p.g p{color:#DCE6D7}
${P} .h426p .cta{justify-self:start;min-height:44px;padding:0 20px;border:0;border-radius:999px;background:#9E2045!important;color:#FFFFFF!important;font:inherit;font-weight:700;cursor:pointer}
${P} .h426p .pk{display:grid;gap:8px;margin-top:4px}
${P} .h426p .pk button{display:flex;align-items:center;gap:10px;min-height:52px;padding:6px 12px 6px 6px;border:0;border-radius:16px;background:#FFFFFF!important;color:#242923!important;font:inherit;font-weight:600;text-align:left;cursor:pointer}
${P} .h426p .pk button>span:nth-child(2){flex:1}${P} .h426p .pk .i{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:var(--h4b);color:var(--h4f)}
${P} .h426p .mo{display:grid;gap:6px;padding-top:8px;border-top:1px solid rgba(23,62,50,.12)}
${P} .h426p .mo button{display:flex;align-items:center;gap:8px;min-height:40px;padding:0;border:0;background:none!important;color:#242923!important;font:inherit;font-size:var(--k-t-caption)!important;text-align:left;cursor:pointer}
${P} .h426p .mo button>span:nth-child(2){flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}${P} .h426p .mo .i{display:flex;color:#173E32}
${P} .h426p.cp{gap:10px;padding:12px 14px}
${P} .h426p.cp .rw{display:flex;align-items:flex-start;gap:10px;min-width:0}
${P} .h426p.cp .rw .i{flex:none;width:36px;height:36px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:#FFFFFF;color:var(--h4f)}
${P} .h426p.cp .tx{flex:1;display:grid;gap:2px;min-width:0}
${P} .h426p.cp .tx small{color:var(--h4f);font-weight:700;font-size:var(--k-t-micro)!important}
${P} .h426p.cp h2{font-size:var(--k-t-body)!important}
${P} .h426p.cp p{font-size:var(--k-t-micro)!important}
${P} .h426p.cp .cta{flex:none;align-self:center;width:44px;height:44px;min-height:44px;padding:0;display:flex;align-items:center;justify-content:center}
${P} .h426p.cp .mo{padding-top:6px}${P} .h426p.cp .mo button{min-height:32px;font-size:var(--k-t-micro)!important}
${P} .h426g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;min-width:0}${P} .h426c{min-width:0}${P} .h426w{min-width:0}
${P} .h426c{display:grid;grid-template-rows:auto 1fr;padding:0;overflow:hidden;border:1px solid #EAE4D8;border-radius:20px;background:#FFFFFF!important;color:#242923!important;font:inherit;text-align:left;cursor:pointer;min-height:44px}
${P} .h426c .tp{display:flex;align-items:center;justify-content:center;height:84px;background:var(--h4b);color:var(--h4f)}
${P} .h426c .bd{display:grid;gap:4px;padding:12px 12px 12px}${P} .h426c b{color:#173E32;font-size:var(--k-t-body)!important;line-height:1.25;min-height:2.5em}
${P} .h426c small{color:#5F685E;font-size:var(--k-t-caption)!important;line-height:1.3;min-height:2.6em}
${P} .h426c em{text-transform:uppercase;display:flex;align-items:center;justify-content:space-between;gap:6px;margin-top:2px;font-style:normal;font-weight:700;letter-spacing:.04em;color:var(--h4f);font-size:var(--k-t-micro)!important}
${P} .h426g.c{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
${P} .h426g.d474 .h426c{display:flex;flex-direction:column;align-items:stretch;gap:0;padding:12px;border:1px solid #EAE4D8;border-radius:16px;grid-template-rows:none}
${P} .h426g.d474 .hd4{display:flex;align-items:center;gap:8px;margin-bottom:10px;min-width:0}
${P} .h426g.d474 .ci4{flex:none;width:32px;height:32px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:var(--h4b);color:var(--h4f)}
${P} .h426g.d474 .hd4 em{display:block;margin:0;font-style:normal;font-weight:700;letter-spacing:.05em;color:var(--h4f);font-size:var(--k-t-micro)!important;white-space:normal;overflow-wrap:anywhere}
${P} .h426g.d474 .bd{display:grid;gap:3px;padding:0}${P} .h426g.d474 b{color:#242923;font-size:var(--k-t-body)!important;line-height:1.25;min-height:0}
${P} .h426g.d474 small{color:#525C54;font-size:var(--k-t-caption)!important;line-height:1.35;min-height:0}
${P} .h426g.d474 .h426c:active{transform:scale(.98)}
${P} .h426g.c .h426c{position:relative;display:flex;align-items:center;gap:12px;height:88px;min-height:88px;padding:12px;border:0;background:var(--h4b)!important;overflow:hidden;transition:transform .15s}
${P} .h426g.c .h426c:active{transform:scale(.97)}
${P} .h426g.c .wm{position:absolute;right:-10px;bottom:-14px;color:var(--h4f);opacity:.09;pointer-events:none}
${P} .h426g.c .ci{position:relative;flex:none;width:44px;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;background:#FFFFFF;color:var(--h4f);box-shadow:0 2px 6px rgba(23,62,50,.08)}
${P} .h426g.c .bd{position:relative;flex:1;display:grid;gap:6px;padding:0;min-width:0}
${P} .h426g.c b{display:grid;min-height:0;color:#242923;font-size:var(--k-t-caption)!important;font-weight:700;line-height:1.25}${P} .h426g.c b span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .h426g.c em{justify-content:flex-start;gap:4px;margin:0;letter-spacing:.02em;white-space:nowrap;font-size:var(--k-t-micro)!important}
${P} .h426w{display:grid;gap:8px}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e):not(#_f):not(#_g) .d256 > .h426w > .h426a.t3m{display:flex!important;min-height:56px}/* V3.1.514 T3 HOME-M360: hy479 AI düyməsini gizlədir, Mom360 sətri qalır */
${P} .h426a{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:12px 14px;border:1px solid #EAE4D8;border-radius:20px;background:#FFFFFF!important;color:#242923!important;font:inherit;text-align:left;cursor:pointer}
${P} .h426a .i{display:flex;color:#173E32}${P} .h426a .tx{flex:1;display:grid;gap:2px}${P} .h426a b{color:#173E32;font-size:var(--k-t-body)!important}${P} .h426a small{color:#5F685E;font-size:var(--k-t-caption)!important}
${P} .h426k{margin:0;text-align:center;color:#5F685E;font-size:var(--k-t-caption)!important}${P} .h426k a{display:inline-flex;align-items:center;gap:4px;min-height:44px;color:#173E32;font-weight:700;text-decoration:none}
@media (max-width:340px){${P} .h426g:not(.c){grid-template-columns:1fr}${P} .h426c b,${P} .h426c small{min-height:0}${P} .h426g.c{grid-template-columns:1fr}}
`;document.head.appendChild(st);
M.HM426={states,card};
})();
