/* MyKAHI V3.1.228 · Ana ekran «Alətlər»: sahib üçün 2 sürətli keçid (Ümid bəy, 2026-12-01: «mənə rahat olsun»).
   1) İnvestor təqdimatı → #investor (sahib işarəsini qoyur — əks halda «Yalnız sahib panelindən» kilidi çıxır)
   2) 3D menyu nümunəsi → #nutrition-meal-K18 (Salmon bowl) + «3D baxışı aç» avtomatik basılır.
      #m3d-K18 (masa QR girişi) istifadə olunmur: önizləmənin srcdoc iframe-ində history.replaceState
      iframe-i qabıq səhifəsinə aparır (köhnə xəta, TODO.md).
   «Hamısı» plitəsindən əvvəl yerləşir. Söndürmək: ?s228=0 */
(function(){
'use strict';
if(/[?&]s228=0\b/.test(location.search))return;
const M=window.MK;if(!M)return;
const tt=s=>(M.t?M.t(s):s);
const IC={
 inv:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/><path d="M10 8.5v4l3.5-2z" fill="currentColor"/></svg>',
 m3d:'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/></svg>'
};
const ITEMS=[
 ['#investor','inv','İnvestor təqdimatı','s228inv'],
 ['#nutrition-meal-K18','m3d','3D menyu','s228m3d']
];
/* V3.1.252 (sahib 2026-12-05): «Sıfırla» — planı və ya hər şeyi heç nə saxlamadan silir; «Hamısını» tətbiqi qeydiyyatdan əvvəlki hala qaytarır.
   Hər seçim iki addımla təsdiqlənir. Dil seçimi saxlanılır. Söndürücü ?s252=0 */
const RS252=(()=>{let q=location.search||'';try{q+='&'+parent.location.search;}catch(e){}return !/[?&]s252=0\b/.test(q);})();
IC.rs='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>';
const PLANK=['weights','eaten','swaps','choice','home','shopChk','adj','adjLog','planDay','planView','log','goals','progs'];
const PROFK=['goal','sex','age','height','weight','activity','tier','setup','diet','allergies','dislikes','meals','special','specialOk','water','sleep','steps','act'];
const RS=[
 ['plan','Planı sıfırla','Məqsəd, bədən ölçüləri, allergiya, gündəlik və plan silinir. Hesab, sifariş və abunə qalır.',st=>{const F=M.fresh();PLANK.forEach(k=>{st[k]=F[k];});st.profile=st.profile||{};PROFK.forEach(k=>{if(k in F.profile)st.profile[k]=F.profile[k];else delete st.profile[k];});if(st.ui){delete st.ui.e2;delete st.ui.pf;delete st.ui.q23;}delete st.pj381;}], /* V3.1.494: ödənilmiş fərdi plan da silinir */
 ['cart','Səbəti və sifarişləri təmizlə','Səbət boşalır, sifariş tarixçəsi silinir.',st=>{st.cart=[];st.orders=[];}],
 ['sub','Abunəni sil','Aktiv abunə, fasilə və abunə tarixçəsi silinir.',st=>{st.sub={status:'none'};delete st.s232subs;delete st.nc360;}], /* V3.1.494: nahar abunəsi də */
 ['demo','Demo istifadəçidən çıx','Bu telefondakı bütün məlumat (demo daxil) silinir, təmiz qonaq kimi açılır. Sahib rejimi qalır.',null],
 ['all','Hamısını sıfırla — yeni qeydiyyat','Hesab, plan, sifariş, abunə, sahib rejimi — hamısı silinir. Tətbiq ilk dəfə açılmış kimi olur.',null]];
function wipeAll(keepOwner){try{M.save=()=>{};}catch(e){}const keep=(()=>{try{return localStorage.getItem('kahi_lang');}catch(e){return null;}})();const own=(()=>{try{return keepOwner?localStorage.getItem('kahi_sahib'):null;}catch(e){return null;}})();
 try{localStorage.clear();if(keep)localStorage.setItem('kahi_lang',keep);if(own)localStorage.setItem('kahi_sahib',own);}catch(e){}
 try{Object.keys(sessionStorage).forEach(k=>{if(/kahi|mykahi/i.test(k))sessionStorage.removeItem(k);});}catch(e){}
 try{const st=M.ST;Object.keys(st).forEach(k=>delete st[k]);Object.assign(st,M.fresh());}catch(e){}
 /* bağlanarkən heç bir qat köhnə vəziyyəti geri yazmasın */try{const no=function(){};Storage.prototype.setItem=no;}catch(e){}
 location.hash='#home';setTimeout(()=>{try{parent.location.reload();}catch(e){location.reload();}},60);}
function rsClose(){document.querySelectorAll('.s252sh').forEach(x=>x.remove());}
function rsOpen(){rsClose();const w=document.createElement('div');w.className='s252sh cm230keep';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');w.setAttribute('aria-label',tt('Sıfırla'));
 w.innerHTML=`<div class="s252bx"><b class="h2">${tt('Nəyi sıfırlayaq?')}</b><small class="muted">${tt('Silinən geri qaytarılmır — ehtiyat nüsxə saxlanılmır.')}</small>
 ${RS.map(([k,l,d])=>`<button type="button" class="s252o${k==='all'?' d':''}" data-k="${k}"><b>${tt(l)}</b><small>${tt(d)}</small></button>`).join('')}
 <button type="button" class="btn o full s252x">${tt('Bağla')}</button></div>`;
 w.addEventListener('click',e=>{if(e.target===w||e.target.closest('.s252x')){rsClose();return;}const o=e.target.closest('.s252o');if(!o)return;e.preventDefault();e.stopPropagation();
  if(!o.classList.contains('arm')){w.querySelectorAll('.s252o.arm').forEach(x=>{x.classList.remove('arm');x.querySelector('em')&&x.querySelector('em').remove();});o.classList.add('arm');o.dataset.at=Date.now();o.insertAdjacentHTML('beforeend',`<em>${tt('Təsdiq üçün yenidən toxun')}</em>`);return;}
  if(Date.now()-(+o.dataset.at||0)<280)return; /* V3.1.494: ikiqat toxunuş təsdiqi keçməsin */
  const k=o.dataset.k;const R=RS.find(x=>x[0]===k);
  if(k==='all')return wipeAll(false);if(k==='demo')return wipeAll(true);
  try{R[3](M.ST);M.save();}catch(err){console.error('s252',err);}rsClose();try{M.render(true);}catch(e){}try{M.toast(tt(R[1])+' — '+tt('hazırdır'));}catch(e){}});
 document.body.appendChild(w);const f=w.querySelector('.s252o');if(f)f.focus();}
if(RS252){(M.ACT||{}).s252rs=rsOpen;const st=document.createElement('style');st.textContent=`.s252sh{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9999;display:flex;align-items:flex-end}
.s252bx{background:var(--bg,#fff);width:100%;max-height:88vh;overflow:auto;border-radius:16px 16px 0 0;padding:16px;display:grid;gap:8px}
.s252o{display:grid;gap:2px;text-align:left;padding:12px;border:1px solid var(--line,#ddd);border-radius:12px;background:none;min-height:44px;font:inherit;color:inherit}
.s252o small{color:var(--ty-c-secondary,#555)}.s252o.d b{color:var(--ty-c-error,#b3261e)}.s252o.arm{border:2px solid var(--ty-c-error,#b3261e)}.s252o em{font-style:normal;font-weight:600;color:var(--ty-c-error,#b3261e)}`;document.head.appendChild(st);}
let open3d=0;
function auto3d(){
 if(!open3d||Date.now()-open3d>6000){open3d=0;return;}
 const b=[...document.querySelectorAll('#view button')].find(x=>x.textContent.trim()===tt('3D baxışı aç'));
 if(b){open3d=0;b.click();}
}
/* V3.1.230 (K-01): «İnvestor təqdimatı» yalnız sahib rejimində (localStorage kahi_sahib=1; ?s230=0 — köhnə davranış) */
const cust=()=>{let q=location.search||'';try{if(window.parent&&window.parent!==window)q+='&'+window.parent.location.search;}catch(e){}
 if(/[?&]s230=0\b/.test(q))return false;try{return localStorage.getItem('kahi_sahib')!=='1';}catch(e){return true;}};
function fix(){
 const h=(location.hash||'#home').split('?')[0];
 if(h==='#nutrition-meal-K18'){auto3d();return;}
 if(h!=='#home'&&h!=='')return;
 const r=document.querySelector('#view nav.q199 .ql52r');if(!r)return;
 const all=r.querySelector('.all199');
 ITEMS.forEach(([go,ic,label,cls])=>{
  if(go==='#investor'&&cust())return;
  if(r.querySelector('.'+cls))return;
  const b=document.createElement('button');b.className='ql52i '+cls;b.dataset.go=go;
  b.innerHTML=IC[ic]+'<span>'+tt(label)+'</span>';
  if(go==='#investor')b.addEventListener('click',()=>{try{sessionStorage.setItem('kahi_owner_ok','1');}catch(e){}},true);
  if(ic==='m3d')b.addEventListener('click',()=>{open3d=Date.now();},true);
  all?r.insertBefore(b,all):r.appendChild(b);
 });
 if(RS252&&!r.querySelector('.s252rs')){const b=document.createElement('button');b.type='button';b.className='ql52i s252rs';b.dataset.act='s252rs';
  b.innerHTML=IC.rs+'<span>'+tt('Sıfırla')+'</span>';all?r.insertBefore(b,all):r.appendChild(b);}
}
const v=document.getElementById('view')||document.body;
new MutationObserver(()=>requestAnimationFrame(fix)).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',()=>setTimeout(fix,0));setTimeout(fix,0);
})();
