/* MyKAHI V3.1.288 · myKAHI və NutriDoc əlaqəsi — sahibin sxemi (2026-12-06, «VI. myKAHI və NutriDoc-un ən güclü strateji əlaqəsi»).
   Mütəxəssis → NutriDoc → myKAHI — PLANIM → (Özüm hazırlayıram | KAHI Kitchen) → Progress & Lifestyle.
   Mətnlər sxemdən hərfi-hərfi (sahib: «əlavələr etmə»). Hər qutu mövcud bölməyə aparır (yeni funksiya yoxdur, mövcudlar birləşdirilir).
   Yer: Mütəxəssis tabının kökü (#care) — «Hansı dəstəyə ehtiyacın var?» blokundan əvvəl; DrNourish səhifəsi (#abune-mutexessis) — formadan sonra.
   Söndürücü: ?s288=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s288=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const st=document.createElement('style');st.textContent=`
.nd288{margin:14px 0 18px;padding:16px 12px;border-radius:20px;background:#fff;border:1px solid var(--line,#E7E1D8);display:grid;gap:0}
.nd288 h3{margin:0 4px 12px;font-size:1.0625rem;font-weight:700;color:var(--ink,#1F1D1A)}
.nd288 button{display:grid;gap:2px;justify-items:center;text-align:center;width:100%;min-height:64px;padding:12px 10px;border-radius:16px;border:0;background:#F1F2F0;font:inherit;color:var(--ink,#1F1D1A)}
.nd288 button b{font-size:1rem;font-weight:700}.nd288 button small{font-size:.8125rem;color:#4F524C;line-height:1.3}
.nd288 button.k{background:#E4E9E5}
.nd288 .ar{display:grid;place-items:center;height:22px;color:#8A8F87}
.nd288 .ar svg{width:14px;height:14px}
.nd288 .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;position:relative;padding:14px 0}
.nd288 .two:before,.nd288 .two:after{content:"";position:absolute;left:25%;right:25%;height:14px;border:1.5px solid #B9BDB6}
.nd288 .two:before{top:0;border-bottom:0;border-radius:0}.nd288 .two:after{bottom:0;border-top:0}
.nd288 .two button{min-height:96px;align-content:center}
.nd288 .cap{margin:10px 4px 0;text-align:center;font-size:.75rem;color:#6B655D}`;
document.head.appendChild(st);
const AR='<span class="ar" aria-hidden="true"><svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M7 1v11M3 8l4 4 4-4"/></svg></span>';
const box=(go,a,b,k,prep)=>`<button type="button" data-go="${go}"${prep?` data-nd288prep="${prep}"`:''}${k?' class="k"':''}><b${a==='KAHI Kitchen'?' translate="no"':''}>${a==='KAHI Kitchen'?a:t(a)}</b><small>${t(b)}</small></button>`;
function html(){return `<section class="nd288" data-nd288="1" aria-label="myKAHI · NutriDoc"><h3>${t('myKAHI və NutriDoc')}</h3>
 ${box('#experts','Mütəxəssis','Peşəkar qiymətləndirmə')}${AR}
 ${box('#nd','NutriDoc','Fərdi qidalanma planının hazırlanması')}${AR}
 ${box('#nutrition-plan','myKAHI — PLANIM','Planın gündəlik həyatda tətbiqi',1)}
 <div class="two">${box('#recipes','Özüm hazırlayıram','Planı sərbəst tətbiq edirəm',0,'self')}${box('#nutrition-mk','KAHI Kitchen','Planıma uyğun hazır yeməkləri sifariş edirəm',0,'kahi')}</div>
 ${box('#compass','Progress & Lifestyle','İzləmə · İrəliləyiş · Planın yenilənməsi',1)}
 <p class="cap" translate="no">Professional Nutrition Plan → Real-Life Implementation</p></section>`;}
/* hazırlama yolu seçimi Planımdakı «Yeməkləri necə hazırlayacaqsan?» ilə eyni yerə yazılır (ST.profile.prep) */
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-nd288prep]');if(!b)return;
 try{const p=(M.ST.profile=M.ST.profile||{});p.prep=b.dataset.nd288prep;M.save&&M.save();}catch(x){}},true);
/* V3.1.315 (sahib 2026-12-07: «bu hissə istifadəçiyə lazım deyil, mənim anlamam üçün idi»): sxem yalnız sahib rejimində görünür. */
const OWN=()=>{try{return localStorage.getItem('kahi_sahib')==='1'}catch(e){return false}};
function run(){const h=(location.hash||'').split('?')[0];const v=document.getElementById('view');if(!OWN()){if(v)v.querySelectorAll('[data-nd288]').forEach(x=>x.remove());return;}if(!v||v.querySelector('[data-nd288]'))return;
 if(h==='#care'){const q=[...v.querySelectorAll('h2,h3,b')].find(x=>/^(Hansı dəstəyə ehtiyacın var\?|Какая поддержка|What support)/.test(x.textContent.trim()));
  const sec=q&&(q.closest('section')||q.parentElement);if(sec&&sec.parentElement)sec.insertAdjacentHTML('beforebegin',html());}
 else if(h==='#abune-mutexessis'){const f=v.querySelector('form,section.pf275');if(f)f.insertAdjacentHTML('afterend',html());}}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},60);};
const v=document.getElementById('view')||document.body;new MutationObserver(sch).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
})();
