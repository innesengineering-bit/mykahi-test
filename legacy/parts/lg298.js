/* MyKAHI V3.1.298 · KAHI paket brendləri hər yerdə eyni rəsmi loqo ilə (sahib: «kahı paket brendleri eyni loqo-larını yenile»). Söndürücü: ?s298=0
   Loqolar: window.PKLOGO (parts/package-logos.js; docs/paketler ilə eyni fayllar).
   1) Paket səhifəsinin başlığı (span.pf275br «GoFitt / DrNourish / Mom360») → loqo şəkli (ad alt mətndə qalır).
   2) «KAHI Kids» səhifəsi → başlığın üstündə loqo.
   3) Siyahı sətirlərində brend adı (PLANIM «Xüsusi qidalanma istiqamətləri» və s.) → sətrin ikonu yerinə kiçik loqo. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s298=0\b/.test(QS))return;
const M=window.MK||{};
const KEY=[[/^go\s?fitt?$/i,'gofit'],[/^dr\.?\s?nourish$/i,'drnorish'],[/^mom\s?360$/i,'mom360'],[/^(kahi\s)?kids$/i,'kids'],[/^homestyle$/i,'homestyle']];
const keyOf=s=>{s=(s||'').trim();for(const[r,k] of KEY)if(r.test(s))return k;return null;};
const src=k=>(window.PKLOGO||{})[k]||'';
const P='html body:not(#_a):not(#_b)';
const css=`
${P} img.lg298h{display:block;height:52px;width:auto;max-width:180px;object-fit:contain;margin:0 0 6px}
${P} img.lg298k{display:block;height:72px;width:auto;object-fit:contain;margin:0 0 8px}
${P} img.lg298i{display:block;height:26px;width:auto;max-width:120px;object-fit:contain;object-position:left center;margin:0 0 4px}
${P} img.lg298r{flex:none;width:44px;height:44px;object-fit:contain;border-radius:12px;background:#fff;border:1px solid #E8DFD4;padding:3px;margin-right:2px}
${P} img.lg298p{object-fit:contain!important;background:#fff!important;padding:10px!important;box-sizing:border-box!important;border:1px solid #EFE6DC!important}
${P} .lg298hide{display:none!important}
${P} .sr298{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
`;
const st=document.createElement('style');st.id='lg298';st.textContent=css;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};put();
function run(){put();const v=document.getElementById('view');if(!v||!window.PKLOGO)return;
 /* 1) paket başlığı */
 v.querySelectorAll('span.pf275br:not([data-lg298])').forEach(b=>{const k=keyOf(b.textContent);if(!k||!src(k))return;b.dataset.lg298='1';
  b.insertAdjacentHTML('beforebegin',`<img class="lg298h" src="${src(k)}" alt="">`);b.classList.add('sr298');});
 /* 2) KAHI Kids başlığı */
 v.querySelectorAll('h1:not([data-lg298])').forEach(h=>{const k=keyOf(h.textContent);if(k!=='kids'||!src(k))return;h.dataset.lg298='1';h.insertAdjacentHTML('beforebegin',`<img class="lg298k" src="${src(k)}" alt="">`);});
 /* 3) siyahı sətirləri: <b>Brend<small>alt yazı</small></b> — brend sözü loqo ilə əvəzlənir (ad alt mətndə qalır) */
 v.querySelectorAll('b').forEach(b=>{const tn=b.firstChild;if(!tn||tn.nodeType!==3)return;const k=keyOf(tn.nodeValue);if(!k||!src(k))return;
  /* 4) kartda tək foto varsa — loqo fotonun yerini tutur, ad mətndə qalır (sahib 2026-12-06) */
  const box=b.closest('button,a,li,.mn255c,.ta7c,[class*="card"]');
  if(box&&box!==v){const ph=[...box.querySelectorAll('img')].filter(x=>!/lg298/.test(x.className));
   const nb=[...box.querySelectorAll('b')].filter(x=>x.firstChild&&x.firstChild.nodeType===3&&keyOf(x.firstChild.nodeValue)).length;
   if(ph.length===1&&nb===1){if(!ph[0].dataset.lg298p){ph[0].dataset.lg298p='1';ph[0].src=src(k);ph[0].alt=tn.nodeValue.trim();ph[0].classList.add('lg298p');}return;}}
  const im=document.createElement('img');im.className='lg298i';im.src=src(k);im.alt=tn.nodeValue.trim();b.replaceChild(im,tn);});}
let q=0;const sch=()=>{if(!q)q=setTimeout(()=>{q=0;run();},70);};
const v0=document.getElementById('view');if(v0&&window.MutationObserver)new MutationObserver(sch).observe(v0,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
M.LG298={run};
})();
