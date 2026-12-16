/* MyKAHI V3.1.296 · «Geri» düyməsi benchmarka görə (docs/navigation/01). Söndürücü: ?s296=0 (köhnə «‹ Əvvəlki ekran» yazısı qayıdır)
   1) Yalnız ox (‹) — 44×44 dairə, tünd ox, yarımşəffaf «şüşə» fon (iOS 26 / HIG Toolbars: «Back» sözü yazılmır).
      Əvvəlki ekranın adı yalnız ekran oxuyucu üçün qalır (aria-label «Geri: Menyu» — nv290 qoyur).
   2) Yemək səhifəsi: düymə fotonun üstündə üzür (Wolt, Sweetgreen kimi).
   3) Tabı təkrar basmaq: tabın kökündə — yuxarı sürüşdürür (daxili ekrandan kökə keçid tab düyməsinin özündədir).
   4) Yadda saxlanmamış dəyişiklik pəncərəsində «Yadda saxlamadan çıx» qırmızı (dağıdıcı hərəkət).
   Tarixçə, qaralama və pəncərə məntiqi (nv290) dəyişmir. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s296=0\b/.test(QS))return;
const M=window.MK||{};const S318=!/[?&]s318=0\b/.test(QS);const t=s=>(M.t?M.t(s):s);
const P='html body:not(#_a):not(#_b)';
const css=`
${P} #view .back{width:44px!important;height:44px!important;min-height:44px!important;min-width:44px!important;padding:0!important;margin:4px 0 6px!important;border-radius:50%!important;
 display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:0!important;font-size:0!important;line-height:0!important;
 background:rgba(255,255,255,.78)!important;border:1px solid #E8DFD4!important;color:#22191D!important;box-shadow:none!important;
 -webkit-backdrop-filter:blur(12px) saturate(1.4);backdrop-filter:blur(12px) saturate(1.4);flex:none!important;max-width:none!important;overflow:hidden}
${P} #view .back svg{width:22px!important;height:22px!important;flex:none;margin:0!important;color:#22191D!important;stroke:currentColor}
${P} #view .back:focus-visible{outline:2px solid #A02240;outline-offset:2px}
${P} #view .back.nv296f{position:absolute!important;top:12px;left:12px;z-index:6;margin:0!important;background:rgba(255,255,255,.86)!important;border-color:rgba(255,255,255,.9)!important}
${S318?`/* V3.1.318 (sahib 2026-12-07): «‹ Geri» — ox + söz, dairəsiz; toxunma sahəsi 44 pt qalır. ?s318=0 köhnə dairə */
${P} #view .back{width:auto!important;min-width:44px!important;padding:0 10px 0 2px!important;margin:4px 0 6px -4px!important;border-radius:12px!important;gap:2px!important;
 background:none!important;border:0!important;-webkit-backdrop-filter:none;backdrop-filter:none;justify-content:flex-start!important}
${P} #view .back::after{content:attr(data-nv318);font-size:calc(1rem * var(--ts,1));line-height:1;font-weight:600;color:#22191D;letter-spacing:0}
${P} #view .back svg{width:24px!important;height:24px!important}
${P} #view .back.nv296f{background:rgba(255,255,255,.9)!important;border:0!important;padding:0 12px 0 6px!important;border-radius:99px!important;-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)}
`:''}${P} .nv290m [data-nv="x"]{color:#B3261E!important;box-shadow:inset 0 0 0 1.5px #B3261E!important;background:#fff!important}
`;
const st=document.createElement('style');st.id='nv296';st.textContent=css;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};put();
function run(){put();const v=document.getElementById('view');if(!v)return;
 /* tab kökündə «Geri» olmur (HIG: kök ekranda geri yoxdur; tab düyməsi kökün özüdür) */
 const roots=[...document.querySelectorAll('#tabs [data-go]')].map(x=>x.getAttribute('data-go'));const atRoot=roots.includes(location.hash);
 for(const b of v.querySelectorAll('.back')){
  if(atRoot){b.style.setProperty('display','none','important');b.dataset.nv296h='1';continue;}else if(b.dataset.nv296h){b.style.removeProperty('display');delete b.dataset.nv296h;}
  if(!b.getAttribute('aria-label'))b.setAttribute('aria-label',t('Geri'));
  if(S318&&b.dataset.nv318!==t('Geri'))b.dataset.nv318=t('Geri');
  if(!b.querySelector('svg'))b.insertAdjacentHTML('afterbegin','<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>');
  const nx=b.nextElementSibling;const onImg=nx&&nx.tagName==='IMG'&&/hero-img/.test(nx.className);
  if(b.classList.contains('nv296f')!==!!onImg)b.classList.toggle('nv296f',!!onImg);
  if(onImg){const par=b.parentElement;if(par&&getComputedStyle(par).position==='static')par.style.position='relative';}}}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},90);};
const v0=document.getElementById('view');if(v0&&window.MutationObserver)new MutationObserver(sch).observe(v0,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
/* tabı təkrar basmaq: artıq kökdəsənsə — yuxarı (customer-mode tab toxunuşu çağırır; ani sürüşmə) */
function top(){for(const el of [document.scrollingElement,document.getElementById('view'),document.querySelector('.app main'),document.querySelector('.app')])if(el&&el.scrollTop>0)el.scrollTop=0;}
M.NV296={run,top};
})();
