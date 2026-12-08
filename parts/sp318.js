/* MyKAHI V3.1.318 · «KAHI Mütəxəssisi» əlaqə kartı (sahib 2026-12-07):
   paket səhifələrinin ən aşağısında (GoFitt, Mom360, KAHI Kids, DrNourish, KAHI Balans, HomeStyle) müştərini KAHI mütəxəssisi ilə
   birləşdirən kart — «Mesaj yaz» (WhatsApp, paket adı ilə hazır mətn) və «Zəng et». GoFitt-də sarı «hesablama təxminidir» qeydi
   bu kartla əvəzlənir (dürüst qeyd kartın içində qalır). Nömrə: KAHI_CONTACT (+994 50 252 10 40). Söndürücü: ?s318=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s318=0\b/.test(QS))return;
const M=window.MK;if(!M)return;
const t=s=>(M.t?M.t(s):s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TEL='+994502521040',WA='994502521040';
const PK=[[/^#abune-gofitt/,'GoFitt'],[/^#abune-mom360/,'Mom360'],[/^#abune-kids/,'KAHI Kids'],[/^#abune-(mutexessis|drnourish)/,'DrNourish'],
 [/^#abune-balans/,'KAHI Balans'],[/^#pk-/,'KAHI paketi']];
function pack(){const h=(location.hash||'').split('?')[0];for(const [re,n] of PK)if(re.test(h))return n;
 try{if(/^#nutrition-(mk|kitchen)/.test(h)&&!document.querySelector('#view .c318')&&((M.ST.ui||{}).v61cat==='home'||/-home$/.test(h)))return 'HomeStyle';}catch(e){}return '';}
const SV={doc:'<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="7" r="3.5"/><path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6"/><path d="M16.5 14.6v2.2a1.8 1.8 0 0 0 3.6 0v-1"/><circle cx="20.1" cy="14.9" r=".9"/></svg>',
 msg:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
 tel:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'};
function card(p){const txt=t('Salam! myKAHI-dan yazıram. {p} barədə sualım var.').replace('{p}',p);
 return `<section class="sp318 s231keep" data-sp318="1" aria-label="${E(t('KAHI Mütəxəssisi ilə əlaqə'))}">
 <div class="sp318h"><span class="sp318i">${SV.doc}</span><span><span class="sp318e">${E(t('KAHI Mütəxəssisi'))}</span><b>${E(t('Sualın var? Mütəxəssislə danış'))}</b></span></div>
 <p class="sp318d">${E(t('{p} barədə — menyu, porsiya, allergiya və məqsədinə uyğunluq. Mütəxəssis sənə uyğun seçimi izah edir.').replace('{p}',p))}</p>
 <div class="sp318b"><a class="sp318w" href="https://wa.me/${WA}?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">${SV.msg} ${E(t('Mesaj yaz'))}</a><a class="sp318c" href="tel:${TEL}">${SV.tel} ${E(t('Zəng et'))}</a></div>
 <small class="sp318n">${E(t('Hesablamalar təxminidir, planı KAHI dietoloqu yoxlayır. Sürətli nəticə vədi yoxdur.'))}</small></section>`;}
const P='html body:not(#_a):not(#_b):not(#_c)';
const st=document.createElement('style');st.id='sp318';st.textContent=`
${P} #view section.sp318{margin:16px 0 12px;padding:16px;border-radius:16px;background:#fff;border:1px solid #CFE0C8;display:grid;gap:10px;text-align:left}
${P} #view .sp318h{display:flex;align-items:center;gap:12px}
${P} #view .sp318i{display:inline-flex;align-items:center;justify-content:center;flex:none;width:48px;height:48px;border-radius:12px;background:#E8F1E4;color:#195435}
${P} #view .sp318e{display:block;font-size:calc(.75rem * var(--ts,1));font-weight:600;letter-spacing:.01em;color:#2F7A4E}
${P} #view .sp318h b{display:block;font-size:calc(1rem * var(--ts,1));font-weight:700;line-height:1.375;color:#22191D}
${P} #view .sp318d{margin:0;font-size:calc(.875rem * var(--ts,1));line-height:1.429;color:#62575B}
${P} #view .sp318b{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${P} #view .sp318b a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:48px;border-radius:12px;font-size:calc(1rem * var(--ts,1));font-weight:600;text-decoration:none}
${P} #view a.sp318w{background:#A02240!important;border:1px solid #A02240!important;color:#fff!important}
${P} #view a.sp318w *{color:#fff}
${P} #view a.sp318c{background:#fff;color:#A02240!important;border:1px solid #A02240}
${P} #view .sp318n{font-size:calc(.75rem * var(--ts,1));line-height:1.333;color:#62575B}
`;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};put();
function run(){put();const v=document.getElementById('view');if(!v)return;const p=pack();const old=v.querySelector('[data-sp318]');
 if(!p){if(old)old.remove();return;}
 if(old&&old.dataset.p===p&&!old.nextElementSibling)return;if(old)old.remove();
 /* GoFitt: sarı «hesablama təxminidir» qeydi kartın içinə köçür */
 v.querySelectorAll('p.note.w').forEach(n=>{if(/hesablama təxminidir|dietoloq yoxlayır/i.test(n.textContent)||/estimat|приблизит/i.test(n.textContent))n.style.setProperty('display','none','important');});
 const w=document.createElement('template');w.innerHTML=card(p);const el=w.content.firstElementChild;el.dataset.p=p;
 /* tab kökü (Alətlər, «Klassik görünüş») varsa ondan əvvəl, yoxsa ən sona */
 const before=v.querySelector(':scope .ta7tl, :scope .ta7cls');(before&&before.parentElement===v)?v.insertBefore(el,before):v.appendChild(el);}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},120);};
const v0=document.getElementById('view');if(v0&&window.MutationObserver)new MutationObserver(m=>{if(m.every(x=>[...x.addedNodes,...x.removedNodes].every(n=>n.nodeType===1&&n.matches&&n.matches('[data-sp318]'))))return;sch();}).observe(v0,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
M.SP318={run,card};
})();
