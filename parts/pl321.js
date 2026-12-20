/* MyKAHI V3.1.321 · Plan qurulumu — «hər addımda növbəti addım aydın görünsün» (sahib 2026-12-07).
   1) #sensi (SensiTest nəticəsi) plan qurularkən açılıbsa: təsdiqdən sonra «Davam et — planımı göstər» (Addım 5),
      təsdiqdən əvvəl «Təsdiqləmədən davam et» — əvvəl çıxılmaz idi (yalnız «Geri»).
   2) #nutrition-med: fayl yüklənəndən sonra alt düymə «Davam» → «Davam et — planımı göstər».
   Söndürücü: ?s321=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s321=0\b/.test(QS))return;
const M=window.MK;if(!M)return;
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const H=()=>((location.hash||'#home').split('?')[0]);
const setupDone=()=>{try{return !!(M.ST&&M.ST.profile&&M.ST.profile.setup);}catch(e){return true;}};
function css(){if(document.getElementById('pl321s'))return;const s=document.createElement('style');s.id='pl321s';
 s.textContent=`html body #view .pl321{display:grid;gap:8px;margin:0 0 16px;padding:16px;border-radius:16px;background:#E8F1E4;border:1px solid #CFE0C8}
html body #view .pl321 .ey{font-size:calc(.75rem * var(--ts,1));line-height:1.35;font-weight:600;color:#195435;margin:0}
html body #view .pl321 b{font-size:calc(1rem * var(--ts,1));line-height:1.35;font-weight:700;color:#22191D}
html body #view .pl321 small{font-size:calc(.875rem * var(--ts,1));line-height:1.45;color:#62575B}
html body #view .pl321 .btn{width:100%;min-height:48px}`;document.head.appendChild(s);}
function sensi(v){const st=v.querySelector('section.v220st');const old=v.querySelector('[data-pl321]');
 if(setupDone()||!st){if(old)old.remove();return;}
 const ok=st.classList.contains('ok')||!st.querySelector('[data-act="v220sok"]');
 const sig=ok?'ok':'w';if(old&&old.dataset.pl321===sig&&old.previousElementSibling===st)return;if(old)old.remove();
 const html=ok?`<div class="pl321" data-pl321="ok" role="group" aria-label="${E(t('Plan qurulumu'))}"><p class="ey">${E(t('Plan qurulumu'))} · ${E(t('Addım'))} 4 / 5</p>
   <b>${E(t('SensiTest planına əlavə olundu'))}</b><small>${E(t('Növbəti addım: gündəlik istiqamətin və planın.'))}</small>
   <button class="btn" type="button" data-go="#nutrition-result">${E(t('Davam et — planımı göstər'))}</button></div>`
  :`<div class="pl321" data-pl321="w" role="group" aria-label="${E(t('Plan qurulumu'))}"><p class="ey">${E(t('Plan qurulumu'))} · ${E(t('Addım'))} 4 / 5</p>
   <small>${E(t('Yuxarıda «Təsdiqlə» bas — sonra plan qurulumuna davam edəcəksən. İstəsən, təsdiqləmədən də davam edə bilərsən.'))}</small>
   <button class="lnk sm fit" type="button" data-go="#nutrition-result">${E(t('Təsdiqləmədən davam et'))}<span class="k521ar" aria-hidden="true"></span></button></div>`;
 st.insertAdjacentHTML('afterend',html);}
function med(v){const b=[...v.querySelectorAll(':scope > button.btn.full[data-go="#nutrition-result"]')].find(x=>!x.closest('.v220skip'));
 if(!b)return;const want=t('Davam et — planımı göstər');if(b.textContent.trim()!==want)b.textContent=want;}
/* 3) V3.1.322: KAHI Balans yeni səhifəsində seçilən «İlk ay −N%» ödəniş addımında da (#sub-pay): endirim sətri, Cəmi və Bir öyün yenidən; köhnə «+1 bonus gün» təklifi əvəz olunub */
const N2=v=>String(Math.round(v*100)/100).replace('.',',')+' ₼';
function pay(v){let u;try{u=M.ST.ui.subd||{};}catch(e){return;}if(u.e2!=='balans'||!(u.disc322>0)||u.days===5)return;if(v.querySelector('[data-pl322]'))return;
 const rows=[...v.querySelectorAll('.row.sp')];const ab=rows.find(r=>/^Abunə ·/.test((r.firstElementChild||{}).textContent||''));const tot=rows.find(r=>/^\s*Cəmi\s*$/.test((r.firstElementChild||{}).textContent||''));
 if(!ab||!tot)return;const base=parseFloat(String(ab.lastElementChild.textContent).replace(/[^\d,]/g,'').replace(',','.'));if(!(base>0))return;
 const f=u.disc322,cut=base*f/100,nt=base-cut,ml={lunch:1,two:2,full:3}[u.kind]||1;
 ab.insertAdjacentHTML('afterend',`<div class="row sp" data-pl322="1"><span>${E(t('İlk aylıq abunə'))} · −${f}%</span><b style="color:#2F7A4E">−${N2(cut)}</b></div>`);
 tot.lastElementChild.textContent=N2(nt);
 const pm=rows.find(r=>/^Bir öyün/.test((r.firstElementChild||{}).textContent||''));if(pm)pm.lastElementChild.textContent=N2(nt/20/ml);
 const bn=rows.find(r=>/^Bonus · ilk aylıq/.test((r.firstElementChild||{}).textContent||''));if(bn)bn.remove();}
let q=0;function run(){q=0;const v=document.getElementById('view');if(!v)return;const h=H();
 try{if(h==='#sensi'){css();sensi(v);}else if(h==='#nutrition-med')med(v);else if(h==='#sub-pay')pay(v);}catch(e){console.error('pl321',e);}}
const sch=()=>{if(!q)q=requestAnimationFrame(run);};
const v0=document.getElementById('view');
if(v0)new MutationObserver(m=>{if(m.every(x=>[...x.addedNodes,...x.removedNodes].every(n=>n.nodeType===1&&n.matches&&n.matches('[data-pl321]'))))return;sch();}).observe(v0,{childList:true,subtree:true});
addEventListener('hashchange',sch);sch();
})();
