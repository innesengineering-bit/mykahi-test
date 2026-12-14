/* MyKAHI V3.1.279 · Daxili ekran başlığı (5-ci direktiv, inventar AUD-04 «ikiqat başlıq»).
   Daxili ekranda (geri düyməsi var) tabın iri adı (header.ds-hd > h1) təkrardır: geri düyməsi tabın adını, ekranın öz başlığı isə mövzunu deyir.
   Tab adı gizlənir, AI Asistan / dil / Profil düymələri geri düyməsi ilə eyni sıraya qalxır. Tab kökləri dəyişmir. Söndürücü: ?s279=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s279=0\b/.test(QS))return;
const IN='html body main#view:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e):not(#_f):has(> button.back:not([hidden]):not(.f1h))';
const st=document.createElement('style');st.id='dh279';st.textContent=`
${IN} > header.ds-hd{min-height:0!important;margin:-50px 0 6px!important;padding:0!important;justify-content:flex-end!important;pointer-events:none;position:relative;z-index:2}
${IN} > header.ds-hd > h1{position:absolute!important;width:1px!important;height:1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;white-space:nowrap!important}
${IN} > header.ds-hd > .g196{pointer-events:auto;margin-left:auto}
${IN} > header.ds-hd .rg196 button::after{display:none!important} /* ikon altı yazılar — aria-label qalır */
${IN} > button.back{position:relative;z-index:1;max-width:calc(100% - 150px)}
${IN} > header.v115h > p.ey.v115e:not([hidden]){margin-top:4px}
/* V3.1.280 — allergen çipləri (inventar PL-nutrition-limits): seçilmiş allergen = xəbərdarlıq rəngi (qırmızı çərçivə + ✓), «Allergiyam yoxdur» = təhlükəsiz yaşıl; boz/qara generic yox */
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) .chip[data-act="allergy"]{min-height:44px;border:1.5px solid var(--line,#E7E1D8)}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) .chip[data-act="allergy"][aria-pressed="true"]{background:#FCE8E6!important;color:#8C1D18!important;border-color:#D9A19B!important;font-weight:600}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) .chip[data-act="allergy"][aria-pressed="true"]::before{content:"✓ ";font-weight:700}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) .chip.al38n{min-height:44px}
/* V3.1.281 — Mütəxəssis tabının rəngi daxili ekranlarda da (müraciət addımları yaşıl idi) */
html[data-ti="pro"] body #view:not(#_a):not(#_b):not(#_c):not(#_d) ol.c62pg li.on > b{background:var(--ti,#2C4F73)!important;color:#fff!important}
html[data-ti="pro"] body #view:not(#_a):not(#_b):not(#_c):not(#_d) ol.c62pg li.on{color:var(--ti,#2C4F73)!important}
/* V3.1.281 — korporativ müraciət (#sub-korp, inventar MN-sub-korp): addımlar nömrə dairəli, forma ağ kartda (Menyu kart dili) */
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) ol.mn255st{list-style:none!important;padding:0!important;margin:8px 0 16px!important;display:grid;gap:8px;counter-reset:m281}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) ol.mn255st > li{counter-increment:m281;display:flex;align-items:center;gap:10px;font-size:.875rem}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) ol.mn255st > li::before{content:counter(m281);flex:none;width:24px;height:24px;border-radius:50%;background:#F6E3E6;color:#A02240;font-weight:700;font-size:.75rem;display:grid;place-items:center}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) form.mn255f{background:#fff;border:1px solid var(--line,#E7E1D8);border-radius:20px;padding:16px!important;box-shadow:0 1px 2px rgba(0,0,0,.04)}
html body #view:not(#_a):not(#_b):not(#_c):not(#_d) .chip.al38n[aria-pressed="true"]{background:#E3F1EA!important;color:#17603F!important;border:1.5px solid #9CCBB3!important}`;
document.head.appendChild(st);
/* V3.1.281 — köhnə tab adları bütün daxili ekranlarda: düymə yazısı tam «Bu gün» → «Əsas»; «Sağlamlığım» → «Lifestyle» (5 tab quruluşu; ?s253=0-da toxunulmur) */
const M=window.MK;const t=x=>(M&&M.t?M.t(x):x);
const S445=!/[?&]s445=0\b/.test(QS);
if(!/[?&]s253=0\b/.test(QS)){
 const fix=()=>{const v=document.getElementById('view');if(!v)return;const bg=[...new Set(['Bu gün',t('Bu gün')])],ss=[...new Set(['Sağlamlığım',t('Sağlamlığım')])];const es=t('Əsas'),ls=t('Lifestyle');const al=[...new Set(['Sağlamlıq Alyansı',t('Sağlamlıq Alyansı')])],kp=t('KAHI tərəfdaşları');
  v.querySelectorAll('button,a').forEach(b=>{[...b.childNodes].forEach(n=>{if(n.nodeType===3&&bg.includes(n.nodeValue.trim())&&(b.classList.contains('back')||b.dataset.go==='#home'))n.nodeValue=n.nodeValue.replace(n.nodeValue.trim(),es);});});
  const w=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode())){let x=n.nodeValue;if(!x||x.length>400)continue;if(S445&&n.parentElement&&n.parentElement.closest('[data-sg445],button[data-go="#care"]'))continue; /* V3.1.445 SG1: «Sağlamlığım» = 5-ci tab */if(S445&&/(Sağlamlığım|Моё здоровье|My health) → /.test(x))continue; /* V3.1.447 SG3: «Sağlamlığım → Mütəxəssis dəstəyi» yolu (AI Asistan) — 5-ci tabın adıdır */let y=x;/* V3.1.314: AZ mənbəyə AZ ad, tərcüməyə tərcümə — cümlə bütöv qalsın ki, i18n tam sətri tapsın */const P2=[['Sağlamlığım','Lifestyle'],[t('Sağlamlığım'),ls],['Sağlamlıq Alyansı','KAHI tərəfdaşları'],[t('Sağlamlıq Alyansı'),kp]];P2.forEach(([f,to])=>{if(f&&y.indexOf(f)>=0)y=y.split(f).join(to);});if(y!==x)n.nodeValue=y;}};
 let q=0;const sch=()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;fix();});};
 const go=()=>{const v=document.getElementById('view');if(!v)return setTimeout(go,200);new MutationObserver(sch).observe(v,{childList:true,subtree:true,characterData:false});sch();};go();}
})();
