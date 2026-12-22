/* MyKAHI V3.1.244 · Dizayn sistemi (DS) — bir token dəsti + komponent qatı. Söndürücü: ?s244=0
   Qərar B (docs/QERARLAR_REYESTRI.md) · docs/design-audit/01 §12: A1–A5, B6, C9, C11.
   A1 — rol tokenləri :root-da (--ds-primary crimson, --ds-brand yaşıl, surface, outline, success/warning/danger/info) + tab vurğuları (--ti*) saxlanır.
   A2 — yalnız 3 düymə növü: primary (dolu) · secondary (haşiyəli) · tertiary (mətn); hündürlük ≥44, radius 14, qalınlıq 600.
        Card / Chip / ListRow / Banner / Sheet — eyni radius, haşiyə, ölçü.
   A3 — «103» təcili düymələri ayrıca «danger» qırmızısındadır (kommersiya crimson-u deyil).
   A4 — şrift şkalası 28/22/17/15/13/11 (gövdə 17), yarım pikselli ölçülər şkalaya yuvarlaqlaşdırılır (--ts — «Ən böyük» saxlanır).
   A5 — bir şrift: «SFT Schrifted Sans» (loqo istisna).
   B6 — 4 tabda eyni başlıq sırası: solda böyük başlıq, sağda dil · AI Asistan · Profil; tab-xüsusi düymələr (Axtar, Səbət) altda.
   C9 — Menyu hero CTA dolu, «Bütün menyu» ikinci dərəcəli.  C11 — yemək səhifəsində yapışqan «Səbətə əlavə et» tab bar-ın üstündə.
   Qayda: markup yenidən yazılmır — mövcud siniflərə xəritələnir; yalnız müştəri rejimində; tünd tema (.th82) toxunulmur.
   Sonda yüklənir; öz <style>-u həmişə <head>-in sonunda saxlanır. İxrac: window.MK.DS (tokenlər, sos(), refresh()). */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s244=0\b/.test(QS)){window.DS_OFF=true;return;}
const H269=!/[?&]s269=0\b/.test(QS); /* V3.1.269: vahid başlıq — dil seçimi yalnız ƏSAS və Profildə; Lifestyle başlığı */
if(H269){const s9=document.createElement('style');s9.textContent='html body .ds-hd .i18h:not(#_a){display:none!important}';document.head.appendChild(s9);}
const D=document.documentElement;
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};

/* ═════ A1 · Tokenlər (rollar) ═════ */
const TOK={
 primary:'#A02240','on-primary':'#FFFFFF','primary-c':'#F8E7EA','on-primary-c':'#6E1426',
 brand:'#195435','on-brand':'#FFFFFF','brand-c':'#E8F1E4',
 surface:'#FFFFFF','surface-2':'#FAF6EF','ink':'#22191D','ink-2':'#62575B',
 outline:'#E8DFD4','outline-strong':'#8A7F83',
 success:'#2E6B3A','success-c':'#E8F1E4',
 warning:'#8A4B00','warning-c':'#FFF2DE',
 danger:'#B3261E','on-danger':'#FFFFFF','danger-c':'#FDECEA','on-danger-c':'#5A1A12',
 info:'#2C4F73','info-c':'#E7EEF6'
};
const SCALE=[11,13,15,17,22,28];
const vars=Object.keys(TOK).map(k=>`--ds-${k}:${TOK[k]}`).join(';');
/* P — ağır prioritet: köhnə qatlar :not(#_a):not(#_b) + !important işlədir; tünd tema (dsdk) və sahib rejimi istisna */
const P='html.ds244:not(.dsdk) body:not(#_a):not(#_b):not(#_c)';
const CSS=`
:root{${vars};--ds-r-btn:14px;--ds-r-card:20px;--ds-r-chip:999px;--ds-r-sheet:24px;--ds-r-banner:14px;
 --ds-h-btn:48px;--ds-h-btn-s:44px;--ds-t1:28px;--ds-t2:22px;--ds-t3:17px;--ds-t4:15px;--ds-t5:13px;--ds-t6:11px;--ds-body:17px;
 --ds-font:"SFT Schrifted Sans","Plus Jakarta Sans Variable",system-ui,-apple-system,"Segoe UI",sans-serif;--ds-tabh:102px}
/* köhnə tip tokenləri → 6 pilləli şkala (data-tr rolları bunları oxuyur) */
html.ds244:not(.dsdk){--fs-t1:28px;--fs-t2:22px;--fs-t3:17px;--fs-body:17px;--fs-sec:15px;--fs-cap:13px;--fs-micro:11px;--fs-num:22px;--fs-numxl:28px;
 --g:var(--ds-primary);--line:var(--ds-outline);--ink:var(--ds-ink);--mu:var(--ds-ink-2);--card:var(--ds-surface);--r:var(--ds-danger);--rbg:var(--ds-danger-c);--w:var(--ds-warning);--wbg:var(--ds-warning-c);--k-cta:var(--ds-primary);--k-err:var(--ds-danger)}

/* ═════ A5 · bir şrift ═════ */
${P}, ${P} *:not(svg):not(svg *):not(code):not(pre):not(kbd):not(.lg50):not(.lg50 *){font-family:var(--ds-font)!important}
${P} .tot, ${P} [data-tr="num"], ${P} output{font-variant-numeric:tabular-nums}

/* ═════ A4 · tip şkalası (data-tr rolu olmayan elementlər) ═════ */
${P} #view h1:not([data-tr]), ${P} #view .h1:not([data-tr]), ${P} .ds-hd h1{font-size:calc(var(--ds-t1)*var(--ts,1))!important;line-height:1.15!important;font-weight:600!important;letter-spacing:-.01em}
${P} #view h2:not([data-tr]):not(.tim-h){font-size:calc(var(--ds-t2)*var(--ts,1))!important;line-height:1.2!important}
${P} #view h3:not([data-tr]), ${P} #view .h2:not([data-tr]), ${P} #view .h3:not([data-tr]){font-size:calc(var(--ds-t3)*var(--ts,1))!important;line-height:1.3!important;font-weight:600!important}
${P} #view .lead:not([data-tr]), ${P} #view p:not([class]):not([data-tr]){font-size:calc(var(--ds-body)*var(--ts,1))!important;line-height:1.5!important}
${P} #view small:not([data-tr]), ${P} #view .muted:not([data-tr]):not(button):not(a){font-size:calc(var(--ds-t5)*var(--ts,1))!important;line-height:1.4!important}
${P} #view label:not([data-tr]){font-size:calc(var(--ds-t4)*var(--ts,1))!important}
/* ikinci h1 (başlıq zonasından sonra) vizual olaraq bölmə başlığıdır */
${P} #view .ds-h1b{font-size:calc(var(--ds-t2)*var(--ts,1))!important;line-height:1.2!important}

/* ═════ A2 · Düymələr: yalnız 3 növ ═════ */
/* ortaq ölçü */
${P} .btn:not(.ds-x), ${P} .btn33, ${P} .k34lbg, ${P} .ds-buy .btn{min-height:var(--ds-h-btn)!important;border-radius:var(--ds-r-btn)!important;font-weight:600!important;font-size:calc(var(--ds-t3)*var(--ts,1))!important;line-height:1.2!important;padding:0 20px!important;letter-spacing:0!important;gap:8px}
${P} .btn.sm:not(.ds-x), ${P} .ds-tool{min-height:var(--ds-h-btn-s)!important;font-size:calc(var(--ds-t4)*var(--ts,1))!important;padding:0 14px!important;border-radius:var(--ds-r-btn)!important}
/* 1) primary — dolu crimson */
${P} .btn:not(.o):not(.l):not(.w):not(.lime):not(.danger):not(.s234all):not(.ds-sos):not(.ds-x), ${P} .btn33:not(.ds-sos){background:var(--ds-primary)!important;color:var(--ds-on-primary)!important;box-shadow:none!important;border:0!important}
/* 2) secondary — haşiyəli */
${P} .btn.o:not(.ds-sos), ${P} .btn.l:not(.ds-sos), ${P} .btn.w:not(.ds-sos), ${P} .btn.lime, ${P} .btn.s234all, ${P} .k34lbg, ${P} .ds-tool{background:var(--ds-surface)!important;color:var(--ds-primary)!important;box-shadow:inset 0 0 0 1.5px var(--ds-primary)!important;border:0!important}
${P} .btn.danger:not(.ds-sos), ${P} .btn.w2dg:not(.ds-sos){background:var(--ds-surface)!important;color:var(--ds-danger)!important;box-shadow:inset 0 0 0 1.5px var(--ds-danger)!important}
/* 3) tertiary — mətn */
${P} .lnk:not(.ds-sos), ${P} .lnk33, ${P} .k34lnk, ${P} .v110lnk2{background:none!important;color:var(--ds-primary)!important;box-shadow:none!important;border:0!important;font-weight:600!important;font-size:calc(var(--ds-t4)*var(--ts,1))!important;min-height:44px!important;border-radius:var(--ds-r-btn)!important}
${P} .lnk.inv{color:#fff!important}
/* AI Asistan təklif düymələri — bir çip forması */
${P} .k2a:not(.ds-sos){color:var(--ds-ink)!important;font-weight:600!important;min-height:44px}
${P} .btn[disabled], ${P} .btn[aria-disabled="true"]{opacity:.5}
${P} .btn:focus-visible, ${P} .lnk:focus-visible, ${P} .ds-tool:focus-visible, ${P} .ds-sos:focus-visible{outline:3px solid var(--ds-info)!important;outline-offset:2px}
/* ikon düymələri — bir forma (44 dairə, səth, haşiyə) */
${P} .ds-hd .icb, ${P} .ds-hd .icb50, ${P} .ds-hd .ai196, ${P} .k34ib:not(.ds-tool){width:44px!important;height:44px!important;min-width:44px!important;border-radius:50%!important;background:var(--ds-surface)!important;color:var(--ds-ink)!important;box-shadow:inset 0 0 0 1px var(--ds-outline)!important;border:0!important;align-items:center;justify-content:center;padding:0!important;font-size:calc(var(--ds-t3)*var(--ts,1))!important}

/* ═════ A3 · 103 — təcili (danger), kommersiya crimson-undan ayrı ═════ */
${P} .ds-sos{background:var(--ds-danger)!important;color:var(--ds-on-danger)!important;box-shadow:none!important;border:0!important;border-radius:var(--ds-r-btn)!important;min-height:var(--ds-h-btn-s)!important;padding:0 16px!important;font-weight:700!important;font-size:calc(var(--ds-t4)*var(--ts,1))!important;display:inline-flex!important;align-items:center;justify-content:center;gap:8px;text-decoration:none!important;white-space:nowrap}
${P} .ds-sos::before{content:"";width:16px;height:16px;flex:none;background:currentColor;-webkit-mask:var(--ds-ph) center/contain no-repeat;mask:var(--ds-ph) center/contain no-repeat}
:root{--ds-ph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z'/%3E%3C/svg%3E")}

/* ═════ Card / Chip / ListRow / Banner / Sheet ═════ */
${P} #view .card, ${P} .ti-hero, ${P} #view .k34r, ${P} #view .e2eb, ${P} #view .ti4nb, ${P} #view .c62tl{border-radius:var(--ds-r-card)!important}
${P} #view .card:not([class*="c62"]):not(.subc){border-color:var(--ds-outline)}
${P} .chip, ${P} .ti-chip{border-radius:var(--ds-r-chip)!important;font-size:calc(var(--ds-t5)*var(--ts,1))!important;font-weight:600!important;min-height:32px}
${P} button.chip, ${P} a.chip{min-height:44px}
${P} .pill, ${P} .tag{border-radius:var(--ds-r-chip)!important;font-size:calc(var(--ds-t6)*var(--ts,1))!important;font-weight:600!important}
${P} #view .li{min-height:56px}
${P} #view .note, ${P} .f1em, ${P} .cm233sos{border-radius:var(--ds-r-banner)!important;padding:12px 14px;font-size:calc(var(--ds-t4)*var(--ts,1))!important;line-height:1.45}
${P} .f1em b, ${P} .cm233sos b{font-size:calc(var(--ds-t3)*var(--ts,1))!important}
${P} #view .note:not(.w):not(.r):not(.e3red){background:var(--ds-info-c);color:var(--ds-ink);border:1px solid #E7EEF6}
${P} #view .note.w{background:var(--ds-warning-c)!important;color:#8A4B00!important;border:1px solid #FFF2DE}
${P} #view .note.r, ${P} #view .e3red, ${P} .f1em{background:var(--ds-danger-c)!important;color:var(--ds-on-danger-c)!important;border:1px solid #F1C0BA!important}
${P} [aria-modal="true"] > :is(div,section,form):last-child{border-top-left-radius:var(--ds-r-sheet);border-top-right-radius:var(--ds-r-sheet)}
${P} [aria-modal="true"] h2{font-size:calc(var(--ds-t2)*var(--ts,1))!important;line-height:1.2!important}

/* ═════ B6 · başlıq zonası (4 tab eyni) ═════ */
${P} .ds-hd{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:8px;min-height:64px;margin:0 0 8px!important;padding:0!important;flex-wrap:nowrap}
${P} .ds-hd > :first-child{min-width:0;flex:1 1 auto}
${P} .ds-hd h1{margin:0!important;overflow-wrap:break-word;hyphens:auto;font-size:calc(var(--ds-t1)*min(var(--ts,1),1.15))!important}
${P} .ds-hd .rg196, ${P} .ds-hd .ds-rg{display:flex!important;align-items:center;gap:8px;flex:none;margin-left:auto}
${P} .ds-hd .g196{flex:none}
/* dil həbi başlıq zonasında həmişə yığcam: «AZ ▾» (4 tabda eyni) */
${P} .ds-hd .i18b, ${P} header.top50 .i18b{min-width:44px!important;justify-content:center;padding:0 6px!important;font-size:calc(var(--ds-t6)*var(--ts,1))!important}
${P} .ds-hd .i18b span:not(.on), ${P} .ds-hd .i18b i, ${P} header.top50 .i18b span:not(.on), ${P} header.top50 .i18b i{display:none!important}
${P} .ds-hd .i18b span.on, ${P} header.top50 .i18b span.on{text-decoration:none!important}
${P} .ds-hd .i18b::after, ${P} header.top50 .i18b::after{content:"▾";font-size:11px;color:#62575B;margin-left:2px}
${P} .ds-hd .av196{width:44px;height:44px;border-radius:50%}
${P} .k34hd.ds-tools{justify-content:flex-start!important;gap:8px!important;margin:0 0 12px!important;flex-wrap:wrap}
${P} .k34hd.ds-tools .k34sp{display:none!important}
${P} .ds-tool *{color:inherit!important;font-size:inherit!important;font-weight:inherit!important}
${P} .ds-tool{width:auto!important;gap:6px;display:inline-flex;align-items:center;font-weight:600!important}
${P} .k34 .ds-hd{padding:0!important}

/* ═════ C11 · yemək səhifəsi: yapışqan «Səbətə əlavə et» tab bar-ın üstündə ═════ */
${P} .ds-buy{position:fixed;left:12px;right:12px;bottom:calc(var(--ds-tabh) + 8px);z-index:40;display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:16px;background:var(--ds-surface);box-shadow:0 0 0 1px var(--ds-outline),0 8px 24px rgba(34,25,29,.16);transition:opacity .2s ease,transform .2s ease}
${P} .ds-buy[hidden]{display:none!important}
${P} .ds-buy .btn{flex:1 1 auto!important;margin:0!important;width:auto}
${P} .ds-buy b{font-size:calc(var(--ds-t3)*var(--ts,1));font-variant-numeric:tabular-nums;white-space:nowrap}
${P} .ds-buyon #view{padding-bottom:156px!important}
@media (prefers-reduced-motion:reduce){${P} .ds-buy{transition:none}}
`;

/* ═════ <style> — həmişə sonda ═════ */
let st=null;
function style(){if(!st){st=document.createElement('style');st.id='ds244css';st.textContent=CSS;}
 if(st.parentNode!==document.head||document.head.lastElementChild!==st)document.head.appendChild(st);}

/* ═════ rejim ═════ */
function mode(){const on=!owner();D.classList.toggle('ds244',on);const app=document.querySelector('.app');D.classList.toggle('dsdk',!!(app&&app.classList.contains('th82')));
 const tb=document.getElementById('tabs');if(tb&&tb.offsetHeight)D.style.setProperty('--ds-tabh',tb.offsetHeight+'px');return on;}

/* ═════ A3 · 103 düymələrini tap ═════ */
const RX=/(^|[^\dA-Za-z])103([^\d]|$)/;
function sos(root){(root||document).querySelectorAll('a,button,[role="button"]').forEach(b=>{if(b.classList.contains('ds-sos'))return;
 const h=b.getAttribute('href')||'';const tx=(b.textContent||'').trim();
 if(/^tel:\s*103$/.test(h)||(RX.test(tx)&&tx.length<=48&&!b.closest('#tabs'))){b.classList.add('ds-sos');b.classList.remove('ds-x');}});}

/* ═════ A4 · yarım piksel → şkala ═════ */
function snapN(px){let best=SCALE[0],bd=1e9;for(const s of SCALE){const d=Math.abs(s-px);if(d<bd-0.01||(Math.abs(d-bd)<0.01&&s>best)){bd=d;best=s;}}return best;}
function snap(root){if(!root||(window.MK&&window.MK.TY&&window.MK.TY.on))return; /* V3.1.248: ty-system.js rem rolları px «snap»-ı əvəz edir */const ts=parseFloat(getComputedStyle(D).getPropertyValue('--ts'))||1;
 root.querySelectorAll('*').forEach(e=>{if(e.closest('svg,#tabs,.lg50,.ds-nosnap'))return;
  let txt=false;for(const n of e.childNodes){if(n.nodeType===3&&n.textContent.trim()){txt=true;break;}}if(!txt)return;
  const fs=parseFloat(getComputedStyle(e).fontSize);if(!fs)return;const base=fs/ts;if(base>28.5||base<9)return;
  const n=snapN(base);if(Math.abs(n-base)<0.25)return;
  e.style.setProperty('font-size',`calc(${n}px * var(--ts,1))`,'important');e.dataset.dsfs=String(n);});}

/* ═════ B6 · başlıq zonası ═════ */
const I_AI='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9Z"></path><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"></path></svg>';
const I_PR='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"></circle><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"></path></svg>';
const T=s=>{try{return window.MK&&window.MK.t?window.MK.t(s):s;}catch(e){return s;}};
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function rightGroup(){return `<span class="row g196 ds-rg"><span class="rg196"><button class="icb50 ai5b ai196" data-go="#ai" aria-label="${E(T('AI Asistan — maketdə hazır cavablar'))}">${I_AI}</button><button class="av196" data-go="#profile" aria-label="${E(T('Profilim'))}">${I_PR}</button></span></span>`;}
function tabLabel(tab){const b=document.querySelector(`#tabs .cm230t[data-cm230tab="${tab}"]`);return b?(b.textContent||'').trim():'';}
function movePill(v,hd){const rg=hd.querySelector('.rg196');if(!rg)return;const w=[...v.querySelectorAll('.i18h')].find(x=>!hd.contains(x));
 if(w&&!rg.querySelector('.i18h')){w.classList.remove('i18c');rg.insertBefore(w,rg.firstChild);}else if(w&&rg.querySelector('.i18h'))w.remove();}
function demote(v,hd){v.querySelectorAll('h1').forEach(h=>{if(hd.contains(h)||h.classList.contains('ds-h1b')||h.closest('.ta7hd'))return; /* V3.1.490: tab kökünün başlığı (ta297 .ta7hd) — ta297 ilə ping-pong yox */h.classList.add('ds-h1b');h.setAttribute('aria-level','2');});}
function header(tab){const v=document.getElementById('view');if(!v)return;
 const h=(location.hash||'#home').split('?')[0];
 if(tab==='today')return; /* Bu gün: loqo + sağda dil · AI Asistan · Profil — artıq standart sıradır */
 if(tab==='pro'){const hd=v.querySelector('header.v173h');if(hd){const r=hd.querySelector('.v173hr');(r||hd).classList.add('ds-hd');}return;}
 let hd=v.querySelector('header.ds-hd');
 if(tab==='menu'){const k=v.querySelector('section.k34');if(!k)return;
  if(!hd){hd=document.createElement('header');hd.className='ds-hd';hd.setAttribute('data-ds-own','');hd.innerHTML=`<h1 class="v115t" data-tr="t1">${E(tabLabel('menu')||T('Menyu'))}</h1>`+rightGroup();k.insertBefore(hd,k.firstChild);}
  const tools=k.querySelector('.k34hd');if(tools){tools.classList.add('ds-tools');tools.querySelectorAll('.k34ib').forEach(b=>{if(b.querySelector('span'))b.classList.add('ds-tool');});}
  movePill(v,hd);demote(v,hd);return;}
 if(tab==='plan'){
  if(!hd){const lbl=tabLabel('plan')||T('Planım');
   /* mövcud yuxarı başlıq tab adını təkrarlayırsa — onu istifadə et */
   const ex=[...v.querySelectorAll('header')].find(x=>{const t1=x.querySelector('h1');return t1&&t1.textContent.replace(/[\/\s]+/g,' ').trim().toLowerCase()===lbl.toLowerCase()&&x.getBoundingClientRect().top<window.innerHeight/2;});
   if(ex){hd=ex;hd.classList.add('ds-hd');if(!hd.querySelector('[data-go="#ai"]'))hd.insertAdjacentHTML('beforeend',rightGroup());}
   else{hd=document.createElement('header');hd.className='ds-hd';hd.setAttribute('data-ds-own','');hd.innerHTML=`<h1 class="v115t" data-tr="t1">${E(lbl)}</h1>`+rightGroup();
    let ref=v.firstElementChild;while(ref&&ref.classList&&ref.classList.contains('back'))ref=ref.nextElementSibling;v.insertBefore(hd,ref);}}
  movePill(v,hd);demote(v,hd);
  if(H269)hd.querySelectorAll('.ey,.v115e,.ti-eyebrow').forEach(e=>{const t1=hd.querySelector('h1');if(t1&&e.textContent.trim().toLowerCase()===t1.textContent.trim().toLowerCase())e.setAttribute('data-d256hide','');});}
 /* V3.1.269 (§56): Lifestyle-a da vahid başlıq (ad + AI Asistan + Profil); eyni adlı kiçik yazı gizlənir */
 if(tab==='ls'&&H269&&h==='#lifestyle'){if(!hd){hd=document.createElement('header');hd.className='ds-hd';hd.setAttribute('data-ds-own','');hd.innerHTML=`<h1 class="v115t" data-tr="t1">${E(tabLabel('ls')||'Lifestyle')}</h1>`+rightGroup();
   let ref=v.firstElementChild;while(ref&&ref.classList&&ref.classList.contains('back'))ref=ref.nextElementSibling;v.insertBefore(hd,ref);}
  v.querySelectorAll('header.ls253h .ti-eyebrow').forEach(e=>e.setAttribute('data-d256hide',''));demote(v,hd);}}

/* ═════ C11 · yapışqan «Səbətə əlavə et» ═════ */
let io=null,buyFor=null;
function buy(){const v=document.getElementById('view');const h=(location.hash||'').split('?')[0];const old=document.querySelector('.ds-buy');
 const m=/^#nutrition-meal-([A-Za-z0-9_-]+)$/.exec(h);
 const src=m&&v?[...v.querySelectorAll('button[data-act="add"]')].find(b=>!b.closest('.ds-buy')&&b.getAttribute('data-id')===m[1]&&!b.closest('.tim-hero,.k34r')):null;
 if(!src){if(old)old.remove();D.classList.remove('ds-buyon');if(io){io.disconnect();io=null;}buyFor=null;return;}
 let bar=old;if(!bar||buyFor!==src){if(bar)bar.remove();bar=document.createElement('div');bar.className='ds-buy';bar.hidden=true;bar.setAttribute('data-ds-own','');
  const app=document.querySelector('.app')||document.body;app.appendChild(bar);buyFor=src;
  bar.addEventListener('click',e=>{if(e.target.closest('button')&&buyFor&&buyFor.isConnected&&!buyFor.disabled){buyFor.click();}});
  if(io)io.disconnect();
  io=new IntersectionObserver(es=>{es.forEach(en=>{const vis=en.isIntersecting&&en.intersectionRatio>0.9;bar.hidden=vis;D.classList.toggle('ds-buyon',!vis);});},{threshold:[0,0.9,1],rootMargin:`0px 0px -${(document.getElementById('tabs')||{}).offsetHeight||102}px 0px`});
  io.observe(src);}
 /* səbət paneli (#s231bar) görünürsə — onun üstünə qalx */
 const cb=document.getElementById('s231bar');let bt='';if(cb&&cb.offsetHeight&&!cb.hidden&&getComputedStyle(cb).display!=='none'){const r=cb.getBoundingClientRect();if(r.top>0&&r.top<window.innerHeight)bt=Math.round(window.innerHeight-r.top+8)+'px';}
 if(bar.style.bottom!==bt)bar.style.bottom=bt;
 /* güzgü: mətn, qiymət, vəziyyət */
 const price=(v.querySelector('.tot')||{}).textContent||'';const lab=(src.textContent||'').trim();
 const key=lab+'|'+price+'|'+src.disabled+'|'+(src.getAttribute('aria-disabled')||'');
 if(bar.dataset.k!==key){bar.dataset.k=key;
  bar.innerHTML=`${price?`<b>${E(price.trim())}</b>`:''}<button class="btn" type="button" data-tr="btn" ${src.disabled?'disabled':''} ${src.getAttribute('aria-disabled')?'aria-disabled="true"':''} aria-label="${E(src.getAttribute('aria-label')||lab)}">${E(lab)}</button>`;}}

/* ═════ dövr ═════ */
let q=0;
function run(){q=0;style();if(!mode()){const b=document.querySelector('.ds-buy');if(b)b.remove();return;}
 const tab=(window.TI&&window.TI.tab&&window.TI.tab())||'';
 try{header(tab);}catch(e){console.error('ds244 header',e);}
 try{sos(document.body);}catch(e){console.error('ds244 sos',e);}
 try{buy();}catch(e){console.error('ds244 buy',e);}
 try{snap(document.getElementById('view'));document.querySelectorAll('[aria-modal="true"]').forEach(snap);}catch(e){console.error('ds244 snap',e);}}
function sched(){if(q)return;q=setTimeout(run,60);} /* rAF fon iframe-də dayanır — setTimeout */
function start(){style();mode();
 new MutationObserver(recs=>{for(const r of recs){if(r.target===document.head){if(document.head.lastElementChild!==st)style();continue;}
   const n=r.target;if(n&&n.closest&&n.closest('.ds-buy'))continue;sched();return;}}).observe(document.documentElement,{childList:true,subtree:true});
 window.addEventListener('hashchange',sched);window.addEventListener('storage',sched);window.addEventListener('resize',sched);
 let bq=0;window.addEventListener('scroll',()=>{if(bq||!document.querySelector('.ds-buy'))return;bq=setTimeout(()=>{bq=0;try{buy();}catch(e){}},120);},{passive:true});
 if(window.TI&&window.TI.on)['today','menu','plan','pro'].forEach(t=>window.TI.on(t,()=>sched()));
 sched();}
const M=window.MK||(window.MK={});M.DS={tokens:TOK,scale:SCALE,sos,refresh:sched,v:'3.1.244'};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
