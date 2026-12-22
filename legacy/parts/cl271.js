/* MyKAHI V3.1.271 · Legacy Cleanup (sahibin 4-cü direktivi: «Preserve what works. Remove what is redundant. Merge what overlaps.»)
   Hər tabın ƏSAS səhifəsindən köhnə/təkrar bloklar çıxarılır. Heç bir funksiya silinmir: hər blokun funksiyası daxili səhifədən əlçatandır
   (Cleanup Matrix: docs/mykahi-digital-health/46_LEGACY_CLEANUP_MATRIX.md). Söndürücü: ?s271=0 — köhnə görünüş tam qayıdır. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s271=0\b/.test(QS)||!window.TI)return;
const M=window.MK;if(!M)return;
const t=s=>(M.t?M.t(s):s);const sv=(k,n)=>M.sv?M.sv(k,n):'';
const hide=(v,q)=>v.querySelectorAll(q).forEach(e=>e.setAttribute('data-cl271',''));
const st=document.createElement('style');st.textContent=`[data-cl271]{display:none!important}
html[data-ti="today"] #view .h50 > section.h3{display:none!important}
html[data-ti="plan"] #view section.card > .row.sp:first-child{flex-wrap:wrap;row-gap:4px}html[data-ti="plan"] #view section.card > .row.sp:first-child > :first-child{white-space:nowrap}
.cl271r{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid var(--line,#E7E1D8);font:inherit;color:var(--ink);min-height:56px}
.cl271r .ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:#E7EEF6;color:#2C4F73}.cl271r .tx{flex:1;display:grid;gap:2px}.cl271r small{color:var(--muted,#666)}`;
document.head.appendChild(st);
/* V3.1.276 (rəy 47 §4.5): aktiv olmayan tab yazısı — kontrast ≥4.5:1 (#565A54 / #F9F3EC ≈ 6.6:1) */
{const c=document.createElement('style');c.textContent='html body .tabs > .tab:not([aria-current="page"]) span{color:#565A54!important}';document.head.appendChild(c);}
const path=h=>String(h||'').split('?')[0];
/* render-dən sonra gələn bloklar üçün: hook dərhal + bir az sonra təkrar işləyir (hide idempotentdir) */
const ON=(tab,fn)=>TI.on(tab,(v,h)=>{fn(v,h);[60,350,900].forEach(ms=>setTimeout(()=>{const v2=document.getElementById('view');if(v2&&TI.tab()===tab)fn(v2,location.hash||'#home');},ms));});

/* ƏSAS — «Mövsümün yeməyi» Menyu kontentidir (MOVE → Menyu, HomeStyle); qonaqda boş «Günün ritmi» (REMOVE: planı yoxdur) */
ON('today',(v,h)=>{const p=path(h);if(p!=='#home'&&p!=='')return;
 hide(v,'section.h3');
 if(v.querySelector('.d256'))hide(v,'section.ti1 .ti1r');});

/* MENYU — təkrar LançBox bloku (çipdən açılır), «Sənə uyğun» siyahısı (kateqoriyalarda var), Menyuda plan CTA-sı (PLANIM-a aiddir) */
ON('menu',(v,h)=>{const p=path(h);
 if(/^#nutrition-(mk|kitchen)$/.test(p)){hide(v,'section.k34lb, .k34sh, p.v141w, .k34pop, section.nx52, section.b56lw');return;}
 /* kateqoriya səhifəsi (#nutrition-mk-morning və s.): yeməklər birinci — vitrin blokları gizlənir */
 if(/^#nutrition-mk-[a-z0-9]+$/.test(p)){hide(v,'section.tim-hero, .mn257, .mn268, section.mn255, p.mn257l, section.nx52, section.b56lw');}});

/* PLANIM — sınaq sifarişi yazısı (aşağıdakı «Dadma günü» kartında var), plansızda «Nümunə həftə» (REMOVE: 3 yol kifayətdir) */
ON('plan',(v,h)=>{const p=path(h);if(p!=='#nutrition-plan')return;
 hide(v,'p.pv42i');if(v.querySelector('.d258'))hide(v,'section.tp3ex');
 /* AUD-07 (§67): aktiv planda ilk ekran = bu günün öyünləri. Yol xəritəsi və «İrəliləyiş» kartın ALTINA (MOVE), «Hamısını KAHI-dan…» xülasəsi öyünlərin altına */
 const tl=v.querySelector('.tp3tl');const day=tl&&tl.closest('section.card');if(!day)return;
 const rm=v.querySelector('section.tp3h');const pg=[...v.querySelectorAll(':scope > button.card.flat')].find(b=>/İrəliləyiş|Progress|Прогресс/i.test(b.textContent));
 let anchor=day.nextElementSibling&&day.nextElementSibling.classList.contains('oc42')?day.nextElementSibling:day;
 [rm,pg].forEach(n=>{if(n&&n.previousElementSibling!==anchor){anchor.after(n);}if(n)anchor=n;});
 const fd=day.querySelector(':scope > .f0day');if(fd&&tl.nextElementSibling!==fd)tl.after(fd);});

/* MÜTƏXƏSSİSLƏR — uzun həkim siyahısı → bir sətir (MERGE → #experts); tərəfdaş izahı → «Tərəfdaşlar, məxfilik və etibar» içində */
ON('pro',(v,h)=>{if(path(h)!=='#care')return;
 hide(v,'section.ti4ps, section.c62al');
 const l=v.querySelector('section.d259 .d258l2');if(l&&!l.querySelector('.cl271all')){const n=(M.DOCS&&M.DOCS.length)||3;
  l.insertAdjacentHTML('afterbegin',`<button type="button" class="d258r cl271all" data-go="#experts"><span class="ic">${sv('team',20)}</span><span class="tx"><b>${t('Bütün mütəxəssislər')}</b><small>${t('Həkim-dietoloq, dietoloq və digər — profil, vaxt, müraciət')}</small></span>${sv('chev',16)}</button>`);}});

/* LIFESTYLE — «Lifestyle-da daha çox» ikinci siyahıdır (MERGE: axşam rejimi və çağırışlar aşağıdakı sətirlərdə var) */
ON('ls',(v,h)=>{
 /* AUD-10: köhnə tab adı «Sağlamlığım» Lifestyle alt ekranlarında (göz yazısı, geri düyməsi, teq) → «Lifestyle» */
 const fr=[...new Set(['Sağlamlığım',t('Sağlamlığım')])],to=t('Lifestyle');
 v.querySelectorAll('.ey,.back,button,p,small,b,span').forEach(e=>{if(e.closest('[data-sg445]'))return; /* V3.1.456 BR1: 5-ci tab adı (körpü) dəyişmir */[...e.childNodes].forEach(n=>{if(n.nodeType!==3)return;let x=n.nodeValue;fr.forEach(f=>{if(x.indexOf(f)>=0)x=x.split(f).join(f==='Sağlamlığım'?'Lifestyle':to);}); /* V3.1.314: AZ mənbəyə AZ ad */if(x!==n.nodeValue)n.nodeValue=x;});});
 if(path(h)!=='#lifestyle')return;hide(v,'nav.h4ls');});
})();
