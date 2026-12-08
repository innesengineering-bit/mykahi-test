/* MyKAHI V3.1.229 · «Masamda gör» → açıq AR sınaq səhifəsi (Ümid bəy, 2026-12-01).
   Səbəb: maket claude.ai-da gizli iframe içindədir; Android Scene Viewer data: modeli aça bilmir, WebXR bloklanır
   («link açıla bilmir»). Açıq səhifə Samsung Z Fold 6 / Chrome-da sınanıb — işləyir.
   Yalnız DEMO Salmon bowl (K18) üçün: model-viewer-in öz AR düyməsi gizlədilir, yerinə həmişə görünən keçid qoyulur.
   Söndürmək: ?s229=0 */
(function(){
'use strict';
if(/[?&]s229=0\b/.test(location.search))return;
const M=window.MK;if(!M)return;
const tt=s=>(M.t?M.t(s):s);
const URL_AR='https://innesengineering-bit.github.io/kahi-ar-demo/';
const TWINS=['K18'];
const css=document.createElement('style');
css.textContent='.k3d .k3dar{display:none!important}'+
 '.ar229{display:grid;gap:6px;margin-top:10px}'+
 'html body .ar229 a.ar229b,html body .ar229 a.ar229b:visited,html body .ar229 a.ar229b *{color:#fff!important;text-decoration:none!important}'+
 '.ar229 a{display:flex;align-items:center;justify-content:center;gap:8px;min-height:48px;border-radius:16px;background:#195435!important;font-weight:600}'+
 '.ar229 small{font-size:12.5px;color:#5d5559;line-height:1.4;text-align:center}'+
 '.ar229 code{font-size:11.5px;word-break:break-all;color:#195435}';
document.head.appendChild(css);
function fix(){
 document.querySelectorAll('section.k3d').forEach(sec=>{
  if(!TWINS.includes(sec.dataset.twin))return;
  const st=sec.querySelector('.k3dst');
  if(st&&!st.dataset.s229){st.dataset.s229='1';const set=()=>{st.textContent=tt('Fırlat və yaxınlaşdır. Masada real ölçüdə görmək üçün aşağıdakı «Masamda gör (AR)».');};
   const mv=sec.querySelector('model-viewer');set();if(mv)mv.addEventListener('load',()=>setTimeout(set,0));}
  if(sec.querySelector('.ar229'))return;
  const box=document.createElement('div');box.className='ar229';
  box.innerHTML='<a class="ar229b" href="'+URL_AR+'" target="_blank" rel="noopener">'+
   '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>'+
   tt('Masamda gör (AR)')+'</a>'+
   '<small>'+tt('Telefonda Chrome (Android) və ya Safari (iPhone) ilə açılır. Claude tətbiqinin içində AR işləmir — açılmasa, bu ünvanı brauzerə yaz:')+'<br><code>'+URL_AR.replace('https://','')+'</code></small>';
  sec.appendChild(box);
 });
}
const v=document.getElementById('view')||document.body;
new MutationObserver(()=>requestAnimationFrame(fix)).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',()=>setTimeout(fix,0));setTimeout(fix,0);
})();
