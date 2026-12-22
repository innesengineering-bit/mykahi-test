/* MyKAHI V3.1.314 · Ümumi düzəlişlər və vəziyyət sistemi (direktiv yoxlaması 2026-12-07; sahib səlahiyyəti «qalanları icra et»).
   1) Kart başlığı + nişan sətri (.card > .row.sp) dar yerdə sıxılmır — alt sətrə keçir (ty_check: razılıq-mom360 kəsilməsi).
   2) Vahid boş vəziyyət (.empty): ağ kart, rəngli dairədə ikon, başlıq, izah, bir düymə — bütün tablarda eyni (direktiv C-19).
   4) Status xətti (ol.tl, ol.s231tl): bütün izləmə ekranlarında eyni şaquli vaxt xətti — dairə + birləşdirici xətt, keçilən yaşıl.
   5) İkiqat «Geri» (#compass-week və s.): #view-da ardıcıl ikinci button.back gizlənir.
   6) #compass PLANIM tabındadır — eyebrow «Mütəxəssislər» → «Planım» (inventar PL-compass).
   7) CitoMed 4 plitəsi (.c62grid) 320 pt-də ekrandan çıxmır; 359 pt-dən dar ekranda 2×2.
   8) Böyük mətn (kök şrift ≥ 22 px, məs. 150–200%): html.fx314big — sətirlər bükülür, flex elementləri daralır, uzun sözlər bölünür (direktiv C-18).
   3) #sub: ikiqat «Gündə neçə öyün?» başlığı — kartdan kənardakı təkrar gizlənir.
   Söndürücü: ?s314=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s314=0\b/.test(QS))return;
const P='html body:not(#_a):not(#_b):not(#_c) #view';
const st=document.createElement('style');st.id='fx314';st.textContent=`
${P} .card > .row.sp{flex-wrap:wrap;row-gap:6px}
${P} .card > .row.sp > .h2{flex:1 1 auto;min-width:0}
${P} ol.tl,${P} ol.s231tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:0}
${P} ol.tl>li,${P} ol.s231tl>li{position:relative;display:flex;gap:12px;align-items:flex-start;padding:0 0 18px;color:#62575B}
${P} ol.tl>li:last-child,${P} ol.s231tl>li:last-child{padding-bottom:0}
${P} ol.tl>li:not(:last-child)::before,${P} ol.s231tl>li:not(:last-child)::before{content:"";position:absolute;left:11px;top:27px;bottom:3px;width:2px;border-radius:2px;background:#E8DFD4}
${P} ol.tl>li.done:not(:last-child)::before,${P} ol.s231tl>li.ok:not(:last-child)::before{background:#195435}
${P} ol.tl>li>.d,${P} ol.s231tl>li>i{flex:none;width:24px;height:24px;box-sizing:border-box;border-radius:50%;border:2px solid #D9D1C6;background:#fff;display:grid;place-items:center;color:#fff;margin:0}
${P} ol.tl>li.done>.d,${P} ol.s231tl>li.ok>i{background:#195435;border-color:#195435}
${P} ol.tl>li.cur>.d,${P} ol.s231tl>li.cur>i{background:#195435;border-color:#195435;box-shadow:inset 0 0 0 4px #fff}
${P} ol.tl>li.done,${P} ol.tl>li.cur,${P} ol.s231tl>li.ok,${P} ol.s231tl>li.cur{color:#22191D}
${P} ol.tl>li b,${P} ol.s231tl>li b{font-weight:600;font-size:.9375rem;line-height:1.3}
${P} ol.tl>li small,${P} ol.s231tl>li small{display:block;font-size:.8125rem;line-height:1.35;color:#62575B}
${P} > button.back ~ button.back{display:none!important}
${P} .c62grid{grid-template-columns:repeat(4,minmax(0,1fr))!important}
${P} .c62g b{overflow-wrap:anywhere;hyphens:auto}
@media (max-width:359px){${P} .c62grid{grid-template-columns:repeat(2,minmax(0,1fr))!important}}
html.fx314big body #view *{min-width:0;max-width:100%}
html.fx314big body #view :is(b,span,small,p,h1,h2,h3,a,button,label,li){overflow-wrap:anywhere}
html.fx314big body #view :is(.row,.ta7l2,.ta7tk,.d310p,.mx26tk,.s231row,.row.sp){flex-wrap:wrap!important}
html.fx314big body #view :is([class*="grid"],.ta7mxg,.c62grid,.d256g,.ql52r){grid-template-columns:repeat(auto-fit,minmax(min(100%,9rem),1fr))!important}
html.fx314big body #view img{max-width:100%;height:auto}
html.fx314big body #view :is(.s231ph,.t,.li){flex-wrap:wrap;min-width:0}
html.fx314big body #view .s231ph>*{flex:1 1 100%}
${P} .empty{display:grid;justify-items:center;gap:8px;margin:12px 0;padding:28px 20px 24px;background:#fff;border:1px solid #E8DFD4;border-radius:20px;text-align:center;color:#62575B}
${P} .empty > svg{width:64px!important;height:64px!important;padding:18px;box-sizing:border-box;border-radius:50%;background:#F6E6DA;color:#A4502A;margin-bottom:4px}
${P} .empty > b{font-size:1.0625rem;line-height:1.3;font-weight:600;color:#22191D}
${P} .empty > span,${P} .empty > small{font-size:.875rem;line-height:1.45;max-width:30ch}
${P} .empty > .btn{margin-top:8px;min-height:44px}
`;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};put();
const norm=x=>String(x||'').replace(/\s+/g,' ').trim();
function dedupe(){const h=(location.hash||'').split('?')[0];
 if(h==='#compass'){const v=document.getElementById('view');const ey=v&&v.querySelector('header.nh36t .ey, header.v63hd .ey, header.nh36t p:first-child');const M=window.MK;const tr=x=>(M&&M.t?M.t(x):x);
  if(ey&&/^(Mütəxəssislər|Специалисты|Experts|Specialists)$/.test(ey.textContent.trim()))ey.textContent=tr('Planım');}if(!/^#sub(-start)?$/.test(h))return;const v=document.getElementById('view');if(!v)return;
 const L=[...v.querySelectorAll('h2,.h2')].filter(e=>e.offsetParent);
 for(let i=0;i+1<L.length;i++){const a=L[i],b=L[i+1];if(norm(a.textContent)&&norm(a.textContent)===norm(b.textContent)&&!a.closest('.card,section.card')&&b.closest('.card,section'))a.style.setProperty('display','none','important');}}
const v=document.getElementById('view');let q=0;if(v&&window.MutationObserver)new MutationObserver(()=>{if(q)return;q=1;setTimeout(()=>{q=0;put();dedupe();},80);}).observe(v,{childList:true});
const big=()=>{const f=parseFloat(getComputedStyle(document.documentElement).fontSize)||16;document.documentElement.classList.toggle('fx314big',f>=22);};big();setInterval(big,1500);
window.addEventListener('hashchange',()=>setTimeout(dedupe,120));setTimeout(dedupe,300);
})();
