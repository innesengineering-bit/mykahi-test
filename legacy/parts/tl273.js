/* MyKAHI V3.1.273 · ƏSAS → «Alətlər» vizual plitələr + «Demo sıfırla» (sahib 2026-12-06).
   2×2 plitə: rəngli ikon dairəsi + ad + bir sətir izah; altında enli «Demo sıfırla» sətri (mövcud V3.1.252 «Sıfırla» pəncərəsini açır —
   iki addımlı təsdiq qalır). Heç bir düymə silinmir; gizli alətlər «Hamısı»dadır. Söndürücü: ?s273=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s273=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const SUB=[['.s231c','Zəng və WhatsApp'],['[data-go="#profile-orders"]','Status və tarixçə'],['[data-go="#scan"]',null],['.all199','Bütün bölmələr'],['.s252rs','Plan, səbət, abunə və ya hamısı — yenidən başla']];
const P='html body #view:not(#_a):not(#_b):not(#_c):not(#_d)';const P2=P+':not(#_e):not(#_f)';
const st=document.createElement('style');st.textContent=`
${P} nav.h131q .ql52r{display:grid!important;grid-template-columns:1fr 1fr!important;gap:10px!important;overflow:visible!important}
${P} nav.h131q .ql52r > .ql52i{flex-direction:row!important;align-items:center!important;justify-content:flex-start!important;gap:10px;text-align:left!important;min-height:72px!important;padding:12px!important;border-radius:16px!important;background:#fff;border:1px solid var(--line,#E7E1D8);box-shadow:0 1px 2px rgba(0,0,0,.04);width:auto;min-width:0}
${P} nav.h131q .ql52r > .ql52i > svg{flex:none;width:42px!important;height:42px!important;padding:11px;border-radius:16px;box-sizing:border-box;background:#F1EEE9!important;color:#5B554D!important}
${P} nav.h131q .tl273x{display:grid;gap:2px;min-width:0;flex:1;text-align:left!important;justify-items:start}
${P} nav.h131q .tl273x > span{font-weight:600!important;font-size:.9375rem!important;line-height:1.25!important;color:var(--ink,#1F1D1A)!important;white-space:normal!important;text-align:left!important}
${P} nav.h131q .tl273x > small{font-size:.75rem!important;line-height:1.3!important;color:var(--muted,#6B655D)!important;font-weight:400!important;white-space:normal!important;text-align:left!important}
${P2} nav.h131q .ql52r > .ql52i.s231c > svg{background:#E8F1E4!important;color:#2F5A3F!important}
${P2} nav.h131q .ql52r > .ql52i[data-go="#profile-orders"] > svg{background:#E7EEF6!important;color:#2C4F73!important}
${P2} nav.h131q .ql52r > .ql52i[data-go="#scan"] > svg{background:#FBEBD9!important;color:#9A5B13!important}
${P} nav.h131q .ql52r > .s252rs{display:flex!important;grid-column:1/-1;order:99;min-height:60px;background:#FFF8F7;border:1.5px dashed #E7B4AE}
${P2} nav.h131q .ql52r > .ql52i.s252rs > svg{background:#FCE8E6!important;color:#B3261E!important}
${P} nav.h131q .s252rs .tl273x > span{color:#B3261E!important}`;
document.head.appendChild(st);
function run(){const h=(location.hash||'#home').split('?')[0];if(h!=='#home'&&h!==''&&h!=='#')return;
 const nav=document.querySelector('#view nav.h131q');if(!nav)return;const r=nav.querySelector('.ql52r');if(!r)return;
 SUB.forEach(([q,s])=>{const b=r.querySelector(':scope > '+q);if(!b||b.querySelector('.tl273x'))return;
  const sp=b.querySelector(':scope > span');if(!sp)return;const x=document.createElement('span');x.className='tl273x';
  b.insertBefore(x,sp);x.appendChild(sp);const sm=b.querySelector(':scope > small');
  if(sm)x.appendChild(sm);else if(s){const n=document.createElement('small');n.textContent=t(s);x.appendChild(n);}
  if(q==='.s252rs'){sp.textContent=t('Demo sıfırla');b.setAttribute('aria-label',t('Demo sıfırla'));}});}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},30);};
const v=document.getElementById('view')||document.body;new MutationObserver(sch).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
})();
