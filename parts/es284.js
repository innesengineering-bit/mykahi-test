/* MyKAHI V3.1.284 · ƏSAS — sahibin «KAHI Digital Health Ecosystem» konsepti (2026-12-06).
   1) Tab sırası dəyişmir — sahib 2026-12-06: «tab sırası qalsın» (ƏSAS solda, reyestr N1).
   2) Qonaq/adsız ƏSAS: başlıq «Daha sağlam həyat, sizinlə başlayır.» + «Qidalanmanız, sağlamlığınız və həyat tərziniz bir yerdə.»; tarix sətri gizli.
      Adı olan istifadəçidə şəxsi salam qalır (State B — plan/abunə vəziyyəti).
   3) Məqsəd kartının şəkli konseptdəki kimi iri (foto ölçüsündə).
   Söndürücü: ?s284=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s284=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const P='html body #view:not(#_a):not(#_b):not(#_c)';
const st=document.createElement('style');st.textContent=`
${P} .d256g > .ill{display:block!important;height:auto!important}
${P} .d256g > .ill > svg{display:block;width:100%!important;height:190px!important}
${P} .hi50w[data-es284] .v115e,${P} .hi50w[data-es284] > small{display:none!important}
${P} .hi50w[data-es284] h1{font-size:1.75rem!important;line-height:1.2!important}`;
document.head.appendChild(st);
function run(){const h=(location.hash||'#home').split('?')[0];if(h!=='#home'&&h!==''&&h!=='#')return;
 const hi=document.querySelector('#view .hi50w');if(!hi)return;const h1=hi.querySelector('h1');if(!h1)return;
 const tx=h1.textContent.replace(/[!,\s]+$/,'').trim();
 /* köhnə V3.1.128 kodu «başla» sözlü elementi saat mətni ilə əvəz edir — bizim başlıq geri qaytarılır (h128 bir dəfə işləyir, dövrə yoxdur) */
 const LD=t('Qidalanmanız, sağlamlığınız və həyat tərziniz bir yerdə.');
 if(hi.dataset.es284){const pp=[...hi.querySelectorAll('p')].find(x=>x.offsetParent);if(h1.textContent.trim()===t('Daha sağlam həyat, sizinlə başlayır.')&&(!pp||pp.textContent.trim()===LD))return;}
 else if(tx!==t('Salam')&&tx!=='Salam')return;
 h1.textContent=t('Daha sağlam həyat, sizinlə başlayır.');
 [...hi.querySelectorAll('p')].filter(x=>x.offsetParent&&!x.classList.contains('v115e')).forEach(x=>{if(x.textContent.trim()!==LD)x.textContent=LD;});
 hi.dataset.es284='1';}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},40);};
const v=document.getElementById('view')||document.body;new MutationObserver(sch).observe(v,{childList:true,subtree:true,characterData:true});
window.addEventListener('hashchange',sch);sch();
})();
