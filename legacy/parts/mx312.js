/* MyKAHI V3.1.312 · Mütəxəssislər daxili səhifələri — V3.1.311 əsas ekranının dizayn dili (sahib 2026-12-06: «daxili səhifələri keçir»; direktiv §09).
   Yalnız Mütəxəssis ailəsi marşrutlarında işləyir (html.mx312): #experts*, #care-*, #profile-doctor, #alliance, #clinic*, #lab*.
   Dəyişənlər: yaşıl başlıq + qısa yaşıl xətt (bordo zolaq yox), yaşıl üst yazı, yumru axtarış sahəsi, yumru çiplər (seçilən yaşıl),
   yumşaq kölgəli kartlar, yaşıl ikon plitələri və ixtisas nişanları. Əməliyyat düymələri sahibin rəng sistemində bordo qalır (#A02240).
   Funksiya və mətnlərə toxunmur — yalnız görünüş. Söndürücü: ?s312=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s312=0\b/.test(QS))return;
const RX=/^#(experts|expert|care-|profile-doctor|alliance|clinic|lab|ai-spec-)/;
const G='#195435',GL='#E8F1E4',GB='#CFE0C8';
const P='html.mx312 body:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) #view';
const SRCH="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' width='18' height='18' fill='none' stroke='%236B655D' stroke-width='1.8' stroke-linecap='round'%3E%3Ccircle cx='11' cy='11' r='6.5'/%3E%3Cpath d='m16 16 4 4'/%3E%3C/svg%3E\")";
const st=document.createElement('style');st.id='mx312';st.textContent=`
${P} .v115t{padding-left:0!important;color:${G}!important;letter-spacing:-.02em}
${P} .v115t::before{display:none!important}
${P} .v115t::after{content:"";display:block;width:36px;height:3px;border-radius:3px;background:#2F7A4E;margin-top:10px}
${P} .v115e{color:#2F7A4E!important;font-weight:600!important}
${P} .card{border-radius:16px!important;border:1px solid #E7E1D8!important;box-shadow:0 2px 8px rgba(40,60,40,.05)!important}
${P} .chip{border-radius:99px!important}
${P} .chip[aria-pressed="true"],${P} .chip.on,${P} .chip[aria-current="true"]{background:${G}!important;border-color:${G}!important;color:#fff!important}
${P} input[type="search"]{border-radius:99px!important;min-height:50px!important;padding-left:44px!important;background:#fff ${SRCH} no-repeat 16px 50%!important;box-shadow:0 2px 8px rgba(40,60,40,.06)!important}
${P} .c62ic{background:${GL}!important;color:${G}!important}
${P} .c62ic svg{color:${G}!important;stroke:currentColor}
${P} .e3rl{background:${GL}!important;color:${G}!important}
${P} .chip.c62sb{color:${G}!important;border-color:${GB}!important}
${P} .card > .row.sp{flex-wrap:wrap;row-gap:6px} /* V3.1.313: başlıq + nişan sıxılmasın (#ai-spec-<id>) */
${P} .card > .row.sp > .h2{flex:1 1 auto;min-width:0}
${P} .cm231svc .price{display:none!important} /* V3.1.313: qiymət cümləsi bir dəfə — siyahının altında (Z8) */
${P} .cm231svc .go{flex:none;white-space:nowrap}
${P} .ti4pc .pill,${P} .e3h .pill,${P} .mx26h .pill{background:${GL}!important;color:${G}!important}
`;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};
function run(){const h=(location.hash||'').split('?')[0];const on=RX.test(h);document.documentElement.classList.toggle('mx312',on);if(on)put();}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},40);};
const v=document.getElementById('view');if(v&&window.MutationObserver)new MutationObserver(sch).observe(v,{childList:true});
window.addEventListener('hashchange',run);run();
})();
