/* MyKAHI V3.1.295 · Rəng standartı (docs/color-standard/01, sahib: «tətbiqdə tətbiq et»). Söndürücü: ?s295=0
   Benchmark: Oura (isti fon, kölgəsiz kart), Sweetgreen (bir CTA rəngi), Apple Health (kateqoriya rəngi yalnız ikonda), Wolt.
   1) Fon 3 ton: bg #FAF6EF · kart #FFFFFF + 1px #E8DFD4 (kölgə yox) · kartın içi #F3EDE4.
   2) Tab rəngli böyük hero fonları → ağ kart (tab rəngi yalnız eyebrow/ikon/tab bar-da qalır).
   3) Mətn: 3 səviyyə — ink #22191D · text-2 #62575B · text-3 #62575B (yaxın bozlar xəritələnir, oxunmayan bozlar tündləşir).
   4) Sahə çərçivəsi #8F8278 (3:1), seçilmiş çip #FBEAED.  Semantik bloklar (xəta/xəbərdarlıq/məlumat) və tünd brend blokları toxunulmur.
   Yalnız müştəri rejimi (ds244) — sahib/tünd rejim istisna. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s295=0\b/.test(QS))return;
const T={bg:'#FAF6EF',card:'#FFFFFF',sunken:'#F3EDE4',line:'#E8DFD4',lineS:'#8F8278',ink:'#22191D',t2:'#62575B',t3:'#62575B',pc:'#FBEAED',dis:'#B8ACA1'};
const r=document.documentElement.style;
r.setProperty('--ds-surface-sunken',T.sunken);r.setProperty('--ds-outline-strong',T.lineS);r.setProperty('--ds-ink-3',T.t3);r.setProperty('--ds-primary-c',T.pc);r.setProperty('--ds-ink-disabled',T.dis);
const P='html.ds244:not(.dsdk) body:not(#_a):not(#_b):not(#_c)';
const CARD=`background:${T.card}!important;border:1px solid ${T.line}!important;box-shadow:none!important`;
const css=`
${P} #view .card:not(.note):not(.f1em):not(.g):not(.v68g), ${P} #view .ti1r, ${P} #view .ql52i, ${P} #view .v113c, ${P} #view .tim-hero,
${P} #view .ti-hero:not(.d258h), ${P} #view .ls254, ${P} #view .ti4tr, ${P} #view .mn255sub, ${P} #view .d258r, ${P} #view .opt313{${CARD}}
${P} #view .seg, ${P} #view .v119, ${P} #view .f0b, ${P} #view button.k{background:${T.sunken}!important;border-color:${T.sunken}!important;box-shadow:none!important}
${P} #view .opt313[aria-checked="true"], ${P} #view .opt313.on, ${P} #view .chip[aria-pressed="true"]{background:${T.pc}!important;border-color:#A02240!important;color:#6E1426!important}
${P} #view input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=hidden]), ${P} #view select, ${P} #view textarea{border:1px solid ${T.lineS}!important}
${P} #view input:disabled, ${P} #view button:disabled{color:${T.dis}!important}
${P} #view section, ${P} #view article, ${P} #view details, ${P} #view .li{box-shadow:none!important}
${P} #tabs .cm230t:not([aria-current="page"]), ${P} #tabs .cm230t:not([aria-current="page"]) svg{color:${T.t2}!important}
`;
const st=document.createElement('style');st.id='cs295';st.textContent=css;
const put=()=>{if(st.parentNode!==document.head||document.head.lastElementChild!==st)document.head.appendChild(st);};put();
/* mətn rəngləri: yaxın bozları 3 səviyyəyə gətir (yalnız color xassəsi) */
const MAP={
 '93,85,89':T.t2,'102,102,102':T.t2,'107,107,107':T.t2,'107,98,102':T.t2,'107,101,93':T.t2,'85,85,85':T.t2,'61,53,57':T.t2,'62,74,66':T.t2,'110,98,102':T.t2,
 '138,130,134':T.t3,'138,128,133':T.t3,'154,145,149':T.t3,'179,170,173':T.t3,'138,143,135':T.t2,
 '29,29,29':T.ink,'32,24,26':T.ink,'20,40,28':T.ink};
const key=c=>{const m=c.match(/^rgba?\((\d+), (\d+), (\d+)(?:, ([\d.]+))?\)$/);return m&&(m[4]==null||+m[4]===1)?m[1]+','+m[2]+','+m[3]:null;};
const on=()=>document.documentElement.classList.contains('ds244')&&!document.documentElement.classList.contains('dsdk');
/* V3.1.502 (sürət): əvvəl yalnız yeni elementləri OXU, sonra hamısına YAZ — oxu/yaz növbələşməsi hər elementdə üslubu yenidən hesablatdırırdı (ƏSAS keçidində ~200 ms).
   Bir dəfə yoxlanmış element təkrar yoxlanmır (səhifə dəyişəndə elementlər onsuz da yenidir). */
const SEEN=new WeakSet();
function norm(root){if(!on()||!root)return;const W=[];
 for(const e of root.querySelectorAll('*')){if(SEEN.has(e))continue;SEEN.add(e);if(e.dataset.cs295)continue;if(e.closest('svg')&&e.tagName.toLowerCase()!=='svg')continue;
  const k=key(getComputedStyle(e).color);const v=k&&MAP[k];if(v)W.push([e,v]);}
 for(const [e,v] of W){e.style.setProperty('color',v,'important');e.dataset.cs295=v;}}
let q=0;const run=()=>{q=0;put();norm(document.getElementById('view'));};
const sch=()=>{if(!q)q=setTimeout(run,60);};
const start=()=>{run();const v=document.getElementById('view'),t=document.getElementById('tabs');
 if(window.MutationObserver){if(v)new MutationObserver(ms=>{if(ms.every(m=>m.type==='attributes'))return;sch();}).observe(v,{childList:true,subtree:true});
  if(v)new MutationObserver(ms=>{let n=0;for(const m of ms){const e=m.target;if(e.nodeType===1){SEEN.delete(e);if(e.dataset.cs295){e.style.removeProperty('color');delete e.dataset.cs295;}n++;}}if(n)sch();}).observe(v,{attributes:true,subtree:true,attributeFilter:['class','aria-pressed','aria-checked','aria-current','aria-selected','disabled']}); /* V3.1.502: vəziyyəti dəyişən element yenidən yoxlanır */}
 window.addEventListener('hashchange',()=>setTimeout(run,120));};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
(window.MK=window.MK||{}).CS295={tokens:T,run};
})();
