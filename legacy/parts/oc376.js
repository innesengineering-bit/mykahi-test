/* MyKAHI V3.1.376 · «Organic Clinical Luxury» rəng konsepsiyası (sahib 2026-12-11, MENYU 2.0 promptu; prototip docs/menu-v3/proto).
   Əsas brend rəngi Forest Green #173E32; bordo (Berry #9E2045) yalnız endirim/kampaniya üçün (CSS-də birbaşa #9E2045 yazılır — remap etmir).
   Necə işləyir: köhnə palitranın hex dəyərləri bütün <style> elementlərində, bağlı CSS-də və inline style/fill/stroke atributlarında
   yenisinə çevrilir (bir dəfə, sonra yeni əlavə olunanlar MutationObserver ilə). Mənbə dəyişmir — söndürücü ?s376=0 köhnə görünüşü qaytarır.
   Mətn kontrastı: Sage #6C756B ivory fonda 4.3:1 (AA-dan az) — ikinci mətn üçün bir az tünd #5F685E (≈5:1) işlənir. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s376=0\b/.test(QS))return;
window.KAHI_OC376=true;
const MAP={
 'A02240':'173E32', /* əsas düymə, vurğu → Forest */
 '6E1426':'0F2C23', /* seçilmiş mətn, tünd vurğu → tünd Forest */
 'FBEAED':'E6EFE1', /* seçilmiş fon → Soft Green */
 'FAF6EF':'F7F5ED', /* tətbiq fonu → Warm Ivory */
 '22191D':'242923', /* əsas mətn → Charcoal */
 '62575B':'5F685E', /* ikinci mətn → Sage (AA) */
 'E8DFD4':'E4DED1', /* xətt → Warm Sand-dan bir ton tünd */
 'F3EDE4':'EAE4D8', /* batıq səth → Warm Sand */
 '195435':'173E32', /* yaşıl → Forest */
 'E8F1E4':'E6EFE1', /* açıq yaşıl → Soft Green */
 '8F8278':'8A9188', /* güclü xətt → boz-yaşıl */
 'B8ACA1':'B5BAB2'  /* deaktiv */
};
const RX=new RegExp('#('+Object.keys(MAP).join('|')+')\\b','gi');
const RGB={'160,34,64':'23,62,50','34,25,29':'36,41,35','110,20,38':'15,44,35'};
const RXR=/rgba?\(\s*(160\s*,\s*34\s*,\s*64|34\s*,\s*25\s*,\s*29|110\s*,\s*20\s*,\s*38)/gi;
const conv=s=>{if(!s||s.indexOf('#')<0&&s.indexOf('rgb')<0)return s;
 return s.replace(RX,(m,h)=>'#'+MAP[h.toUpperCase()]).replace(RXR,(m,k)=>m.replace(k,RGB[k.replace(/\s/g,'')]));};
const doStyle=el=>{const t=el.textContent;if(!t)return;if(el.__oc===t)return;const n=conv(t);if(n!==t)el.textContent=n;el.__oc=el.textContent;};
const ATT=['style','fill','stroke','stop-color','color'];
const doEl=el=>{if(el.nodeType!==1)return;if(el.tagName==='STYLE'){doStyle(el);return;}
 for(const a of ATT){const v=el.getAttribute&&el.getAttribute(a);if(v&&(v.indexOf('#')>=0||v.indexOf('rgb')>=0)){const n=conv(v);if(n!==v)el.setAttribute(a,n);}}};
const doTree=root=>{if(!root||root.nodeType!==1)return;doEl(root);
 root.querySelectorAll('style,[style],[fill],[stroke],[stop-color]').forEach(doEl);};
/* bağlı CSS (main.css və s.): qaydaları yerində dəyiş */
const doSheets=()=>{for(const sh of document.styleSheets){if(sh.ownerNode&&sh.ownerNode.tagName==='STYLE')continue;if(sh.__oc)continue;let rs;try{rs=sh.cssRules;}catch(e){continue;}
 const walk=L=>{for(const r of L){if(r.cssRules&&r.cssRules.length)walk(r.cssRules);const st=r.style;if(!st)continue;
  for(let i=0;i<st.length;i++){const p=st[i];const v=st.getPropertyValue(p);if(v&&(v.indexOf('#')>=0||v.indexOf('rgb')>=0)){const n=conv(v);if(n!==v)st.setProperty(p,n,st.getPropertyPriority(p));}}}};
 try{walk(rs);sh.__oc=1;}catch(e){}}};
/* --k-berry: endirim/kampaniya rəngi (ds323 tokenlərinə əlavə) + yeni tokenlər */
const st=document.createElement('style');st.id='oc376';
st.textContent=`:root{--k-berry:#9E2045;--k-berry-c:#F6E4E9;--k-forest:#173E32;--k-olive-a:#8BA64D;--k-sand:#EAE4D8;--k-soft:#E6EFE1}
html body{background:#F7F5ED}
/* sahib 2026-12-11 «Berry də istifadə olunsun, Forest də»: Forest = brend səthi, başlıq, seçilmiş; Berry = əsas hərəkət düyməsi + endirim */
html body:not(#_o1):not(#_o2):not(#_o3):not(#_o4):not(#_o5):not(#_o6):not(#_o7):not(#_o8) #view .btn:not(.o):not(.w):not(.l):not(.danger):not(.ghost){background:#9E2045!important;background-image:none!important;border-color:#9E2045!important;color:#FFFFFF!important}
html body:not(#_o1):not(#_o2):not(#_o3):not(#_o4):not(#_o5):not(#_o6):not(#_o7):not(#_o8) #view .btn.o:not(.danger){border-color:#173E32!important;color:#173E32!important}`;
document.head.appendChild(st);st.__oc=st.textContent;
const all=()=>{document.querySelectorAll('style').forEach(doStyle);doSheets();if(document.body)doTree(document.body);};
all();
let q=0;const pend=new Set();
const flush=()=>{q=0;const L=[...pend];pend.clear();for(const n of L){if(n.isConnected)doTree(n);}doSheets();};
const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='childList'){m.addedNodes.forEach(n=>{if(n.nodeType===1)pend.add(n);else if(n.nodeType===3&&n.parentNode&&n.parentNode.tagName==='STYLE')pend.add(n.parentNode);});
  if(m.target&&m.target.tagName==='STYLE')pend.add(m.target);}
 else if(m.type==='attributes'){pend.add(m.target);}
 else if(m.type==='characterData'&&m.target.parentNode&&m.target.parentNode.tagName==='STYLE')pend.add(m.target.parentNode);}
 if(!q){q=1;(window.queueMicrotask||setTimeout)(flush);}});
mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:ATT,characterData:true});
window.addEventListener('load',all);setTimeout(all,1500);
/* yoxlama alətləri üçün: yeni palitra */
window.KAHI_PAL376=['#173E32','#0F2C23','#E6EFE1','#F7F5ED','#242923','#5F685E','#E4DED1','#EAE4D8','#8A9188','#B5BAB2','#9E2045','#F6E4E9','#8BA64D','#FFFFFF'];
})();
