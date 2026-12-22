/* MyKAHI V3.1.310 · ƏSAS (klassik) — minimalist «Alətlər» (sahib 2026-12-06):
   bir sırada ikon + qısa ad (Sifarişlərim · FoodScan · Hamısı); «KAHI ilə əlaqə» yuxarıda AI Asistanla yan-yanadır (ds256.js), burada gizlənir;
   «Demo sıfırla» ayrıca, ortada nazik mətn düyməsi. tl273.js-in üzərinə yazır. Söndürücü: ?s310=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s310=0\b/.test(QS))return;
const P='html body #view:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e):not(#_f):not(#_g)';
const N=P+' nav.h131q';
const st=document.createElement('style');st.id='hm310';st.textContent=`
${N} .ql52r{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:8px!important;padding:0!important}
${N} .ql52r > .ql52i:not(.s252rs){flex-direction:column!important;align-items:center!important;justify-content:flex-start!important;justify-items:center!important;align-content:start!important;gap:6px!important;min-height:44px!important;padding:4px 0!important;background:none!important;border:0!important;box-shadow:none!important;text-align:center!important}
${N} .ql52r > .ql52i > svg{width:52px!important;height:52px!important;padding:14px!important;border-radius:16px!important;background:#fff!important;border:1px solid var(--line,#E7E1D8)!important;color:var(--ink,#1F1D1A)!important}
${N} .ql52r > .ql52i .tl273x{justify-items:center!important;text-align:center!important}
${N} .ql52r > .ql52i .tl273x > span{font-size:.75rem!important;font-weight:600!important;line-height:1.2!important;text-align:center!important}
${N} .ql52r > .ql52i .tl273x > small{display:none!important}
${N} .ql52r :is(.s235bx,.cm232bx){display:none!important}
${N} .ql52r.h318r{grid-template-columns:repeat(4,1fr)!important}
${N} .ql52r > .ql52i.h318pc > svg{color:#A02240!important} /* V3.1.318: minimal sırada yalnız qısa ad — brend izahı ikiqat çıxırdı */
${N} .ql52r > .ql52i.s252rs{grid-column:1/-1!important;order:99!important;justify-content:center!important;align-items:center!important;min-height:44px!important;padding:0!important;margin-top:4px!important;background:none!important;border:0!important}
${N} .ql52r > .ql52i.s252rs > svg{display:none!important}
${N} .ql52r > .ql52i.s252rs .tl273x > span{font-size:calc(.875rem * var(--ts,1))!important;font-weight:400!important;color:#62575B!important}
`;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};put();
const S318=!/[?&]s318=0\b/.test(QS);
const t=x=>(window.MK&&MK.t?MK.t(x):x);
/* V3.1.318 (sahib 2026-12-07): ƏSAS Alətlərində «Promo kod» → #codes (kodu yoxla: tərəfdaş, həkim, dost, şirkət) */
const PC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M9.5 14.5l5-5M9.6 9.6h.01M14.4 14.4h.01" stroke-width="2.2"/></svg>';
function run(){put();const c=document.querySelector('#view nav.h131q .ql52r > .s231c');if(c)c.style.setProperty('display','none','important');
 if(!S318)return;const r=document.querySelector('#view nav.h131q .ql52r');if(!r||r.querySelector('.h318pc'))return;
 const b=document.createElement('button');b.type='button';b.className='ql52i h318pc';b.dataset.go='#codes';b.innerHTML=PC+'<span class="tl273x"><span>'+t('Promo kod')+'</span></span>';b.style.setProperty('display','flex','important');
 const all=[...r.children].find(x=>x.dataset&&x.dataset.go==='#tools');all?r.insertBefore(b,all):r.appendChild(b);r.classList.add('h318r');}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},60);};
const v=document.getElementById('view');if(v&&window.MutationObserver)new MutationObserver(sch).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
})();
