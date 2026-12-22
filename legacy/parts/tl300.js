/* MyKAHI V3.1.300 · «Hamısı» (#tools) — ƏSAS-dakı köhnə «Alətlər» kartının MVP olmayan düymələri burada «Digər alətlər» bölməsində
   (sahib 2026-12-06: «MVP-də olanlar əsas ekranda, digərləri Hamısı düyməsinin altında»; reyestr T3). Söndürücü: ?s300=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s300=0\b/.test(QS))return;
const M=window.MK;if(!M||!M.ROUTES)return;const t=s=>(M.t?M.t(s):s);
const E=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const sv=(k,n)=>(M.sv?M.sv(k,n):'');
/* [ad, izah, keçid (#… və ya act:…), ikon, axtarış sözləri] */
const MORE=[
 ['Academy','Qısa dərslər və Teaching Kitchen','#academy','book','academy dərs təlim'],
 ['KAHI Shop','Çörək, kurabiyə, souslar','#shop','store','shop mağaza çörək sous'],['Bildirişlər','Xəbərlər, hədiyyə nahar, WhatsApp','#bildiris','bell','bildiriş xəbər whatsapp hədiyyə'],
 ['Tədbirlər','Master-klass, Health Talk, ailə tədbirləri','#events','cal','tədbir master klass seminar'],
 ['3D menyu','Salmon bowl nümunəsi','#nutrition-meal-K18','pkg','3d menyu model'],
 ['İnvestor təqdimatı','Səsli təqdimat — sahib üçün','#investor','info','investor təqdimat sahib'],
 ['Demo sıfırla','Plan, səbət, abunə və ya hamısı — yenidən başla','act:s252rs','list','demo sıfırla reset test']];
const row=([n,d,go,ic,kw])=>{const a=go.startsWith('act:')?go.slice(4):null;
 return `<button class="h4r" data-kw="${E((t(n)+' '+t(d)+' '+kw).toLowerCase())}" ${a?`data-act="${a}"`:`data-go="${go}"`}${go==='#investor'?' data-tl300inv="1"':''}><span class="h4i" aria-hidden="true">${sv(ic,18)}</span><span class="h4t"><b>${E(t(n))}</b><small>${E(t(d))}</small></span>${sv('chev',14)}</button>`;};
const sec=()=>`<section class="h4g" data-g="more" aria-labelledby="h4h-more"><h2 id="h4h-more">${E(t('Digər alətlər'))}</h2><div class="h4l">${MORE.map(row).join('')}</div></section>`;
const R=M.ROUTES;const oT=R.tools;
if(oT)R.tools=function(b){const r=oT.apply(this,arguments);if(b||!r||typeof r[1]!=='string'||r[1].indexOf('data-g="more"')>=0)return r;
 const h=r[1];const i=h.indexOf('<p class="h4e"');return [r[0],i>=0?h.slice(0,i)+sec()+h.slice(i):h+sec()];};
/* İnvestor təqdimatı sahib işarəsi ilə açılır (home-shortcuts.js ilə eyni) */
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-tl300inv]');if(b){try{sessionStorage.setItem('kahi_owner_ok','1');}catch(x){}}},true);
})();
