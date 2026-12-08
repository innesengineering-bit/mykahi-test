/* MyKAHI V3.1.278 · Responsive və toxunma ölçüsü düzəlişləri (5-ci direktiv, docs/design/visual-qa/RESPONSIVE_TEST_REPORT.md R1–R10).
   Yalnız CSS: kiçik ekranda (320–375) mətn sınır, düymələr ≥44 pt. Söndürücü: ?s278=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s278=0\b/.test(QS))return;
const P='html body #view:not(#_a):not(#_b):not(#_c):not(#_d)';
const st=document.createElement('style');st.id='rs278';st.textContent=`
/* R1 — plan nəticəsi hero alt yazısı ekrandan çıxırdı */
${P} section.card.g > div.row.sp{flex-wrap:wrap!important;row-gap:4px}
${P} section.card.g > div.row.sp > span{min-width:0;max-width:100%}
${P} small.cm232kc{white-space:normal!important;overflow-wrap:anywhere}
/* R2/R5 — 320-də yemək adı «Yedim» ilə toqquşurdu; əməliyyat düymələri 3 sətrə bölünürdü */
${P} div.meal.m313 > div.hd > span.t.grow{min-width:0!important;flex:1 1 0!important}
${P} div.meal.m313 > div.hd > span.t.grow > button.dname{white-space:normal!important;overflow-wrap:break-word;text-align:left;min-width:0;max-width:100%}
${P} div.meal.m313 > div.hd > button.chk{flex:none!important}
@media (max-width:375px){${P} div.meal.m313 > div.hd{flex-wrap:wrap!important;row-gap:8px}${P} div.meal.m313 > div.hd > span.t.grow{flex:1 1 150px!important}${P} div.meal.m313 > div.hd > button.chk{margin-left:auto}}
@media (max-width:375px){${P} div.meal.m313 .row{flex-wrap:wrap!important}${P} div.meal.m313 .row > .btn{flex:1 1 140px!important;white-space:nowrap}}
/* R4 — yemək detalında «Səbətə əlavə et» kəsilirdi */
@media (max-width:360px){${P} section.card > div.row.sp{flex-wrap:wrap!important;row-gap:8px}${P} section.card > div.row.sp > button.btn{white-space:nowrap;flex:1 1 auto}}
/* R6–R10 — toxunma hədəfi ≥44 pt (Apple HIG) */
${P} div.tp3wk > button.tp119{min-height:44px!important}
${P} details.cm233mac > summary,${P} details.cm230more > summary{min-height:44px!important;display:flex!important;align-items:center;box-sizing:border-box}
${P} a.tp119.tp119r{min-height:44px!important;display:inline-flex!important;align-items:center;padding:0 4px}
${P} form#k2f > input#k2q,html body form#k2f > input#k2q{min-height:44px!important}
/* R3 — Planım başlığında «?» Profil avatarının altında qalırdı */
html body main#view > header.v115h.v115s{position:relative}
html body main#view > header.v115h.v115s > button.k2qb{display:none!important} /* AI Asistan düyməsi eyni köməyi verir */`;
document.head.appendChild(st);
})();
