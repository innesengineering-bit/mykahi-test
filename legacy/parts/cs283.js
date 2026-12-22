/* MyKAHI V3.1.283 · Sahibin rəng sistemi və MENYU konsepti (2026-12-06, «III. Dizayn baxımından strateji təkliflər» şəkli).
   Rənglər mənbədə dəyişdirildi: əsas əməliyyat #A3233A → #A02240; Lifestyle yaşıl → bənövşəyi #6B5689 (ti-base, ls253).
   Bu fayl yalnız MENYU kökünü konsept sırasına gətirir:
   1) Hero: «Bu günün sağlam naharı» + «Günlük menyumuzu kəşf edin.» (yeməyin adı/tərkibi gizli — sahib 2026-12-06) — əsas düymə «Nahar menyusuna bax» (cari öyünün kateqoriyasına); vaxt qaydası mətni gizli
      (kateqoriya və səbət ekranlarında qalır); «Səbətə əlavə et» yeməyin öz səhifəsində.
   2) «KAHI təklifləri» abunə + HomeStyle/Kids kartlarından sonra (konseptdə yoxdur, ona görə aşağıda).
   Söndürücü: ?s283=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s283=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const st=document.createElement('style');st.textContent=`
html body #view section.tim-hero[data-cs283] small.tim-sub{display:none!important}
html body #view section.tim-hero[data-cs283] .tim-cta > button.tim-add{display:none!important}
html body #view section.tim-hero .tim-cta > button.cs283go{width:100%}
html body #view section.tim-hero[data-cs283] h2.tim-h,html body #view section.tim-hero[data-cs283] p.tim-d,html body #view section.tim-hero[data-cs283] .tim-kv{display:none!important}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) section.tim-hero[data-cs283] small.ti-eyebrow.cs283t{display:block;font-size:1.125rem!important;font-weight:700!important;line-height:1.3!important;color:var(--ink,#1F1D1A)!important;text-transform:none!important;letter-spacing:0!important}
html body #view section.tim-hero p.cs283d{margin:2px 0 10px;color:var(--muted,#6B655D);font-size:.9375rem}`;
document.head.appendChild(st);
const MEALS=[['Səhər','Səhər yeməyi menyusuna bax','Bu günün sağlam səhər yeməyi'],['Nahar','Nahar menyusuna bax','Bu günün sağlam naharı'],['Şam','Şam menyusuna bax','Bu günün sağlam şam yeməyi']];
function run(){const p=(location.hash||'').split('?')[0];if(!/^#nutrition-(mk|kitchen)$/.test(p))return;
 const v=document.getElementById('view');if(!v)return;
 const h=v.querySelector('section.tim-hero');const tiles=v.querySelector('.mn257');
 if(h&&!h.dataset.cs283&&tiles){const pill=(h.querySelector('.tim-pill')||{}).textContent||'';
  const m=MEALS.find(([k])=>pill.indexOf(t(k))>=0||pill.indexOf(k)>=0)||MEALS[1];
  const tile=[...tiles.querySelectorAll('[data-go],[data-act]')].find(b=>b.textContent.trim()===t(m[0])||b.textContent.trim()===m[0]);
  const cta=h.querySelector('.tim-cta');
  if(tile&&cta){const b=document.createElement('button');b.type='button';b.className='btn cs283go';b.textContent=t(m[1]);
   b.addEventListener('click',()=>tile.click());cta.prepend(b);h.dataset.cs283='1';
   /* sahib 2026-12-06: hero-da yeməyin adı və tərkibi yox — başlıq + «Günlük menyumuzu kəşf edin.» + düymə (konsept) */
   const ey=h.querySelector('.ti-eyebrow');if(ey){ey.textContent=t(m[2]);ey.classList.add('cs283t');if(!h.querySelector('p.cs283d')){const d=document.createElement('p');d.className='cs283d';d.textContent=t('Günlük menyumuzu kəşf edin.');ey.after(d);}}}}
 const off=v.querySelector('section.mn268'),sub=v.querySelector('section.mn255');
 if(off&&sub&&!off.dataset.cs283&&(off.compareDocumentPosition(sub)&Node.DOCUMENT_POSITION_FOLLOWING)){sub.after(off);off.dataset.cs283='1';}}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},40);};
const v=document.getElementById('view')||document.body;new MutationObserver(sch).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
})();
