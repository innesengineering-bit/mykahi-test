/* MyKAHI V3.1.323 · Vahid dizayn sistemi — mərkəzi token qatı («One Platform. One Design System.», sahib 2026-12-07).
   Bütün rəng, radius, boşluq, kölgə və tipoqrafiya tokenləri BURADAN gəlir: CSS-də var(--k-*), JS-də window.KDS.
   Yeni ekran yazanda hex/px yazma — var(--k-…) işlət. Yoxlama: node tools/ds_audit.cjs (palitradan kənar = XƏTA).
   Mənbədəki köhnə kənar rənglər/radiuslar tools/ds_tokens.py ilə tokenə gətirildi (docs/design/DESIGN_SYSTEM_V323.md).
   Canlı nəzarət: ?dscheck=1 və ya sahib rejimində konsola palitradan kənar elementlər yazılır.
   Söndürücü: ?s323=0 (yalnız bu qat; mənbə düzəlişləri qalır). */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s323=0\b/.test(QS))return;
const C={
 /* brend və əsas */ primary:'#A02240',primaryDark:'#6E1426',primaryC:'#FBEAED',
 green:'#195435',green2:'#2E6B3A',green3:'#2F7A4E',greenC:'#E8F1E4',greenC2:'#EEF5EA',greenLine:'#CFE0C8',
 olive:'#4F6A1E',olive2:'#435A19',lifestyle:'#6B5689',lifestyleC:'#EEE8F4',blue:'#2C4F73',blueC:'#E7EEF6',
 /* səth və mətn */ bg:'#FAF6EF',card:'#FFFFFF',sunken:'#F3EDE4',line:'#E8DFD4',lineStrong:'#8F8278',disabled:'#B8ACA1',
 ink:'#22191D',ink2:'#62575B',ink3:'#62575B',ink4:'#62575B',ink5:'#62575B',/* V3.1.326: M3 on-surface-variant — 3 əlavə ton ink2-yə birləşdi */
 /* semantik */ error:'#B3261E',errorC:'#FDECEA',warn:'#8A4B00',warnC:'#FFF2DE',warm:'#A4502A',warm2:'#8C4222',warmC:'#F6E6DA',warmC2:'#FBF0E6',
};
const R={tile:'12px',card:'16px',hero:'20px',pill:'999px',xs:'6px'};
const SP={1:'4px',2:'8px',3:'12px',4:'16px',5:'20px',6:'24px',8:'32px'};
const SH={none:'none',sheet:'0 -8px 24px rgba(34,25,29,.12)',pop:'0 8px 24px rgba(34,25,29,.14)'};
const TY={micro:'.75rem',caption:'.8125rem',body:'.875rem',bodyL:'1rem',title:'1.125rem',h2:'1.375rem',h1:'1.625rem',w:[400,600,700],font:"'SFT Schrifted Sans',system-ui,-apple-system,sans-serif"};
const kebab=s=>s.replace(/[A-Z0-9]/g,m=>'-'+m.toLowerCase());
const css=[':root{'];
for(const k in C)css.push(`--k-${kebab(k)}:${C[k]};`);
for(const k in R)css.push(`--k-r-${k}:${R[k]};`);
for(const k in SP)css.push(`--k-s-${k}:${SP[k]};`);
for(const k in SH)css.push(`--k-sh-${k}:${SH[k]};`);
for(const k of ['micro','caption','body','bodyL','title','h2','h1'])css.push(`--k-t-${kebab(k)}:calc(${TY[k]} * var(--ts,1));`);
css.push(`--k-font:${TY.font};}`);
/* Qlobal komponent qaydaları — bütün ekranlara eyni: fokus halqası, toxunma sahəsi, seçim rəngi */
css.push(`:focus-visible{outline:2px solid var(--k-primary)!important;outline-offset:2px}
::selection{background:var(--k-primary-c);color:var(--k-ink)}
#view button.btn,#view a.btn{min-height:44px}
#view pre,#view code{border-radius:var(--k-r-tile)}`);
/* V3.1.324 · ROL standartı (DESIGN_TOKENS.md, sahib 2026-12-07 «bütün tətbiqdəki rəngləri standarta gətir»):
   kart = ağ + 1px #E8DFD4 · tünd səth yox · tab rəngi yalnız ikon/eyebrow · əsas düymə yalnız #A02240 ·
   seçilmiş = #FBEAED fon + #A02240 haşiyə + #6E1426 mətn. Yoxlama: node tools/ds_roles.cjs. Söndürücü ?s324=0 */
if(!/[?&]s324=0\b/.test(QS)){const P='html body:not(#_r1):not(#_r2):not(#_r3):not(#_r4):not(#_r5):not(#_r6):not(#_r7) #view';
const CARD='background:#FFFFFF!important;background-image:none!important;border:1px solid #E8DFD4!important;box-shadow:none!important';
const SELc='background:#FBEAED!important;background-image:none!important;border-color:#A02240!important;color:#6E1426!important';
const PRI='background:#A02240!important;background-image:none!important;border-color:#A02240!important;color:#FFFFFF!important';
const SEC='background:#FFFFFF!important;background-image:none!important;border:1px solid #E8DFD4!important;color:#A02240!important';
css.push(`
${P} .c318{${CARD};color:#22191D!important}
${P} .c318p img{border-color:#FFFFFF!important;box-shadow:0 4px 12px rgba(34,25,29,.12)!important}
${P} .c318l{background:#FBF0E6!important;color:#8C4222!important}
${P} .c318e{color:#8C4222!important}
${P} .c318 h2.c318h{color:#22191D!important}
${P} .c318d{color:#62575B!important}
${P} .c318v button{background:#F3EDE4!important;border:1px solid #E8DFD4!important}
${P} .c318v button b{color:#22191D!important}
${P} .c318v button small{color:#8C4222!important}
${P} .c318c{${PRI}}
${P} .c318c *{color:#FFFFFF!important}
${P} .c318s,${P} .c318s *{color:#A02240!important}
${P} .mn255sub.mn319g{${CARD}}
${P} .mn255sub.mn319g .hd svg,${P} .mn255sub.mn319g .two button svg{color:#A4502A!important;stroke:#A4502A!important}
${P} .mn255sub.mn319g .two button{background:#F3EDE4!important;border:1px solid #E8DFD4!important}
${P} .mn255sub.mn319g .lnk,${P} .mn255sub.mn319g .mn255act{color:#A02240!important}
${P} .d256g{${CARD}}
${P} .d256g h2,${P} .d256g h3{color:#22191D!important}
${P} .d256g .btn{${PRI}}
${P} .ta7 .ta7mxb{${CARD};color:#22191D!important}
${P} .ta7 .ta7mxb::before,${P} .ta7 .ta7mxb::after{content:none!important}
${P} .ta7 .ta7mxb h2{color:#22191D!important}
${P} .ta7 .ta7mxb p{color:#62575B!important}
${P} .ta7 .ta7mxb a,${P} .ta7 .ta7mxb button,${P} .ta7 .ta7mxb a *,${P} .ta7 .ta7mxb button *{color:#A02240!important;stroke:#A02240}
${P} button.t126b,${P} .ta7 .ta7t126 li button:not(.t126w){${SEC}}
${P} li.nx button.t126b,${P} section.h131n button.t126b,${P} button.t126b.tp119r,${P} .ta7 .ta7t126 li.nx button:not(.t126w){${PRI}}
${P} button.v144pr,${P} .ta7 .ta7t126 button.v144pr{${SEC}}
${P} .pf275cta{${PRI}}
${P} .opt42.on{${SELc}}
${P} .opt42.on::after{background:#A02240!important;border-color:#A02240!important;color:#FFFFFF!important}
${P} .v90sw button.on,${P} .ab322 .ab322dt button.on,${P} .v119seg button.on,${P} .dt242seg button.on,${P} .dt242o.on{${SELc};box-shadow:none!important}
${P} .v90sw button.on *,${P} .ab322 .ab322dt button.on *,${P} .v119seg button.on *,${P} .dt242seg button.on *,${P} .dt242o.on *{color:#6E1426!important}
${P} .i18p button[aria-pressed="true"]{${SELc}}
${P} .ta7 section.ta7c318ch{${CARD};color:#6B5689!important}
${P} .ta7 section.ta7c318ch::after{content:none!important}
${P} .ta7 section.ta7c318ch h2{color:#22191D!important}
${P} .ta7 section.ta7c318ch p{color:#62575B!important}
${P} .ta7 section.ta7c318ch button{${PRI}}
${P} .ta7 section.ta7c318ch button *{color:#FFFFFF!important}
${P} .k2lv [aria-pressed="true"]{${SELc}}
${P} .nh35p{${CARD}}
${P} .ti4nx{background:#F3EDE4!important}
${P} .al317 .al317n{background:#F3EDE4!important;color:#62575B!important}
${P} .c62sticky{background:#FAF6EF!important}
${P} .c62al{${CARD}}
${P} .card.g{${CARD};color:#22191D!important}
${P} .card.g *:not(.btn):not(button){color:inherit}
${P} .card.g small,${P} .card.g .mu{color:#62575B!important}
${P} .card.g .ring{background:conic-gradient(#2F7A4E calc(var(--p)*1%),#E8DFD4 0)!important}
${P} .card.g .ring b{background:#FFFFFF!important;color:#22191D!important}
`);}
function inject(){if(document.getElementById('ds323s'))return;const s=document.createElement('style');s.id='ds323s';s.textContent=css.join('');(document.head||document.documentElement).appendChild(s);}
inject();
const PAL=Object.values(C).map(h=>h.toUpperCase());
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const toHex=c=>{const m=String(c).match(/rgba?\(([^)]+)\)/);if(!m)return null;const a=m[1].split(',').map(parseFloat);if(a.length>3&&a[3]<1)return null;return '#'+a.slice(0,3).map(x=>Math.round(x).toString(16).padStart(2,'0')).join('').toUpperCase();};
const onPal=h=>{if(!h)return true;const a=rgb(h);return PAL.some(q=>{const b=rgb(q);return Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])+Math.abs(a[2]-b[2])<=9;});};
function check(){const v=document.getElementById('view');if(!v)return [];const out=[];
 for(const e of v.querySelectorAll('*')){if(!e.offsetParent||e.closest('svg'))continue;const cs=getComputedStyle(e);
  const txt=[...e.childNodes].some(x=>x.nodeType===3&&x.nodeValue.trim());
  const c=txt?toHex(cs.color):null,bg=/IMG|VIDEO|CANVAS/.test(e.tagName)?null:toHex(cs.backgroundColor);
  if(!onPal(c))out.push(['text',c,e]);if(!onPal(bg))out.push(['bg',bg,e]);}
 return out;}
window.KDS={color:C,radius:R,space:SP,shadow:SH,type:TY,palette:PAL,onPalette:onPal,check};
let dev=/[?&]dscheck=1\b/.test(QS);try{dev=dev||localStorage.kahi_sahib==='1'&&localStorage.kahi_dscheck==='1';}catch(e){}
if(dev)addEventListener('hashchange',()=>setTimeout(()=>{const r=check();if(r.length)console.warn('KDS palitradan kənar:',location.hash,r.length,r.slice(0,10).map(x=>x[0]+' '+x[1]+' '+(x[2].className||x[2].tagName)));},900));
})();
