/* MyKAHI V3.1.238 · Tab kimliyi (Tab Identity) — ortaq baza. Söndürücü: ?s238=0
   «One Brand — Distinct Experiences — Unified Design System».
   Bu fayl: (1) aktiv tabı <html data-ti="today|menu|plan|pro"> atributuna yazır; (2) hər tabın vurğu tokenlərini verir
   (--ti, --ti-ink, --ti-bg, --ti-soft, --ti-line); (3) tab fayllarına (ti-today/menu/plan/care.js) bir ortaq render qarmağı verir:
   TI.on(tab, fn) — #view yenidən çəkiləndə, həmin tab aktivdirsə fn(view, hash) çağırılır (idempotent olmalıdır).
   Qaydalar: BİR MutationObserver (yalnız #view childList + #tabs aria-current); heç nə silinmir; əsas CTA rəngi (KAHI tünd-qırmızı)
   dəyişmir — tab vurğusu yalnız kimlik elementlərindədir (eyebrow, hero, signature komponent, aktiv tab göstəricisi).
   Yalnız müştəri rejimində işləyir (sahib rejimi — localStorage kahi_sahib='1' — toxunulmur). */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})(); /* srcdoc iframe-də location.search boşdur — qabığın ünvanı da oxunur */
if(/[?&]s238=0\b/.test(QS)){window.TI_OFF=true;return;}
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const root=document.documentElement;
const CSS=`
:root{--ti:#195435;--ti-ink:#fff;--ti-bg:#E8F1E4;--ti-soft:#F3F7EF;--ti-line:#CFE0C8}
html[data-ti="today"]{--ti:#195435;--ti-ink:#fff;--ti-bg:#E8F1E4;--ti-soft:#F3F7EF;--ti-line:#CFE0C8}
html[data-ti="menu"]{--ti:#A4502A;--ti-ink:#fff;--ti-bg:#FBEBDD;--ti-soft:#FDF5EE;--ti-line:#F6E6DA}
html[data-ti="plan"]{--ti:#4F6A1E;--ti-ink:#fff;--ti-bg:#EEF5EA;--ti-soft:#F7F9EC;--ti-line:#CFE0C8}
html[data-ti="pro"]{--ti:#2C4F73;--ti-ink:#fff;--ti-bg:#E7EEF6;--ti-soft:#E7EEF6;--ti-line:#E7EEF6}
html[data-ti="ls"]{--ti:#6B5689;--ti-ink:#fff;--ti-bg:#EFE9F4;--ti-soft:#F7F3FA;--ti-line:#DDD3E8} /* V3.1.283: Lifestyle bənövşəyi (sahib rəng sistemi, 2026-12-06; mətn kontrastı 5.75:1) */
html[data-ti="ls"] .app.th82 {--ti:#CDB9EA;--ti-ink:#1E1430}
html[data-ti] .app.th82{--ti-bg:rgba(255,255,255,.08);--ti-soft:rgba(255,255,255,.05);--ti-line:rgba(255,255,255,.14)}
html[data-ti="menu"] .app.th82 {--ti:#F2B27E;--ti-ink:#2A1408}
html[data-ti="plan"] .app.th82 {--ti:#C9E27A;--ti-ink:#0E2417}
html[data-ti="pro"] .app.th82 {--ti:#9CC8F0;--ti-ink:#0E1F33}
html[data-ti="today"] .app.th82 {--ti:#C9E27A;--ti-ink:#0E2417}
/* aktiv tab göstəricisi: tabın öz vurğusu (forma eyni qalır — yalnız rəng) */
html[data-ti] body .app:not(.th82) #tabs .cm230t[aria-current="page"]:not(#_a):not(#_b){background:var(--ti)!important;color:var(--ti-ink)!important}
html[data-ti] #tabs .cm230t{transition:background-color .25s ease,color .25s ease}
/* ortaq kimlik primitivləri (tab faylları istifadə edir) */
.ti-eyebrow{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:var(--ti)}
.ti-hero{border-radius:20px;padding:16px;background:var(--ti-bg);border:1px solid var(--ti-line)}
.ti-chip{display:inline-flex;align-items:center;gap:6px;min-height:32px;padding:4px 12px;border-radius:999px;background:var(--ti-soft);border:1px solid var(--ti-line);color:var(--ink);font-size:13px;font-weight:600}
.ti-dot{width:8px;height:8px;border-radius:50%;background:var(--ti);display:inline-block}
@media (prefers-reduced-motion:reduce){html[data-ti] #tabs .cm230t{transition:none}.ti-anim{animation:none!important;transition:none!important}}
`;
function style(){if(document.getElementById('ti238css'))return;const s=document.createElement('style');s.id='ti238css';s.textContent=CSS;document.head.appendChild(s);}
const HOOKS={today:[],menu:[],plan:[],pro:[],ls:[]};
function cur(){const b=document.querySelector('#tabs .cm230t[aria-current="page"]');return b?b.dataset.cm230tab||'':'';}
let q=false,last='';
function run(){q=false;if(owner()){if(root.dataset.ti)delete root.dataset.ti;return;}
 const tab=cur();if(tab)root.dataset.ti=tab;else if(root.dataset.ti)delete root.dataset.ti;
 const v=document.getElementById('view');if(!v||!tab)return;
 (HOOKS[tab]||[]).forEach(fn=>{try{fn(v,location.hash||'#home');}catch(e){console.error('ti238',tab,e);}});}
function sched(){if(q)return;q=true;setTimeout(run,0);} /* rAF fon iframe-də dayanır — setTimeout */
window.TI={on(tab,fn){if(HOOKS[tab])HOOKS[tab].push(fn);sched();},tab:cur,refresh:sched,owner};
function start(){style();const v=document.getElementById('view'),tb=document.getElementById('tabs');
 const mo=new MutationObserver(recs=>{for(const r of recs){const n=r.target;if(n&&n.closest&&n.closest('[data-ti-own]'))continue;sched();return;}});
 if(v)mo.observe(v,{childList:true});if(tb)mo.observe(tb,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});
 window.addEventListener('hashchange',sched);sched();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
