/* MyKAHI V3.1.238 · Menyu — «Bu günün masası» (Signature: iştaha və kəşf). Söndürücü: ?s238=0 (ti-base.js) */
/* Agent T2. Mənbə: docs/tab-identity/00_TAB_IDENTITY_SPEC.md § Menyu. Yalnız müştəri rejimi (TI qarmağı sahib rejimində işləmir).
   1) Signature «Bu günün masası» (#nutrition-mk / #nutrition-kitchen): böyük foto hero — menyunun öz datasından (M.ITEMS) gerçək «Günün yeməyi»,
      günə görə sabit seçim (tarix heşi); nahar bağlıdırsa növbəti iş gününün yeməyi. ALLERGİYA: istifadəçinin allergeni/həssaslığı/pulsuz mətni
      ilə toqquşan (M.conflicts), allergen siyahısında olan və ya (allergiyası varsa) tərkibi təsdiqlənməmiş (M.CM231.unvItem) yemək HEÇ VAXT seçilmir;
      «allergen yoxdur» deyilmir — cm-care-in neytral cümləsi işlənir. Vaxt nişanı: nahar pəncərəsi owner.js › lunch (cm-commerce LWIN ilə eyni mənbə),
      götürmə saatı M.S231C.KAHI_HOURS. CTA = data-act="add" → M.addCart (cm-care allergiya təsdiqi ondan keçir).
   2) Foto-ilk siyahı (CSS): böyük şəkil, isti vurğu (eyebrow/teq), yapışqan kateqoriya çipləri (s234ch).
   3) Abunə girişi (cm-packages e2en) — foto zolaqlı «proqram» kartı; #abune mərkəzində proqram kartlarına foto başlıq.
   Heç nə silinmir: yalnız əlavə qovşaqlar (data-ti-own) və html[data-ti="menu"] altında CSS. Hərəkət ≤ 240 ms, prefers-reduced-motion. */
(function(){'use strict';
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
if(/[?&]s238=0\b/.test(qs()))return;
const M=window.MK;if(!M||window.TI_OFF||!window.TI)return;
const t=x=>(M.t?M.t(x):x),E=M.E||(x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const money=v=>{try{return M.money(v);}catch(e){return v+' ₼';}};
const S=()=>M.ST||{};
const IMG=f=>(window.IMGD||{})[f]||'';
const p2=n=>String(n).padStart(2,'0');
const dkey=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());

/* ── vaxt: nahar pəncərəsi (owner.js › lunch, cm-commerce LWIN ilə eyni oxuma) + filial saatı (M.S231C.KAHI_HOURS) */
function lunchCfg(){let a=12,b=16,cut=15*60+30,ct='15:30';
 try{const L=(M.OW&&M.OW.get&&M.OW.get('lunch'))||{};const m=/(\d{1,2}):\d{2}\D+(\d{1,2}):\d{2}/.exec(L.window||'');if(m){a=+m[1];b=+m[2];}
  if(L.cutH!=null)cut=(+L.cutH)*60+(+L.cutM||0);ct=L.cutoff||(p2(Math.floor(cut/60))+':'+p2(cut%60));}catch(e){}
 return {a,b,cut,ct,win:p2(a)+':00–'+p2(b)+':00'};}
const hours=()=>((M.S231C&&M.S231C.KAHI_HOURS)||{kitchen:7,open:8,close:19});
const isWork=d=>{const w=d.getDay();return w>=1&&w<=5;};
function status(){const L=lunchCfg();const n=new Date();const m=n.getHours()*60+n.getMinutes();
 if(isWork(n)&&m<L.cut)return {open:true,pre:m<L.a*60,day:new Date(n),L};
 const d=new Date(n);d.setHours(12,0,0,0);for(let i=0;i<8;i++){d.setDate(d.getDate()+1);if(isWork(d))break;}
 const tm=new Date(n);tm.setDate(tm.getDate()+1);const tomorrow=dkey(tm)===dkey(d);
 return {open:false,day:d,tomorrow,L};}
function pillTxt(s){if(s.open)return s.pre?t('Nahar')+' · '+s.L.win+' · '+t('sifariş açıq'):t('Nahar')+' · '+s.L.win+' · '+t('açıq');
 return t('Nahar bağlı')+' → '+(s.tomorrow?t('sabaha sifariş'):t('bazar ertəsinə sifariş'));}
function subTxt(s){const H=hours();const pick=t('Götürmə')+' '+p2(H.open)+':00–'+p2(H.close)+':00';
 return s.open?t('Nahar sifarişi')+' '+s.L.ct+'-'+t('dək')+' · '+pick:t('Nahar vaxtı')+' '+s.L.win+', '+t('sifariş həmin gün')+' '+s.L.ct+'-'+t('dək')+' · '+pick;}

/* ── allergiya: təhlükəsiz namizəd (yalnız bu yeməklər hero-ya düşə bilər) */
const P=()=>S().profile||{};
const fold=x=>String(x||'').toLocaleLowerCase('az').replace(/[ıi̇]/g,'i').replace(/ə/g,'e').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c');
const hasAl=()=>{const p=P();return (p.allergies||[]).length>0||!!String(p.allergyNote||'').trim();};
function safe(it){if(!it||!Array.isArray(it.al))return false; /* allergen datası olmayan yemək — seçilmir */
 const p=P();const A=p.allergies||[];
 if(A.some(a=>it.al.includes(a)))return false;
 try{if((M.conflicts(it)||[]).length)return false;}catch(e){return false;}
 if(hasAl()){try{if(M.CM231&&M.CM231.unvItem&&M.CM231.unvItem(it))return false;}catch(e){return false;}if(Array.isArray(it.alInf)&&it.alInf.length)return false;}
 const note=String(p.allergyNote||'').trim();
 if(note){const txt=fold([it.n,it.d,(it.ing||[]).join(' '),(it.al||[]).join(' ')].join(' '));
  if(fold(note).split(/[\s,;.]+/).filter(w=>w.length>=3).some(w=>txt.includes(w)))return false;}
 return true;}
const MAINC=['Bowllar','Salatlar','Şorbalar','İsti yeməklər','Sandviç və wrap','Plan&eat','Diet yeməklər'];
const isHS=it=>['K55','K56'].includes(it.id)||/\(k[gq]\)/i.test(it.n||'');
function hsh(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}return h>>>0;}
function pick(day){const L=(M.ITEMS||[]).filter(it=>it&&MAINC.includes(it.c)&&!isHS(it)&&IMG(it.img)&&+it.kcal>0&&safe(it)).sort((x,y)=>String(x.id).localeCompare(String(y.id),'en',{numeric:true}));
 if(!L.length)return null;return L[hsh('kahi-masa|'+dkey(day))%L.length];}
const winter=()=>{const m=new Date().getMonth();return m===11||m<=1;};

/* ── «Bu günün masası» */
let animDone='';
function heroHTML(s,it,compact){const qn=((S().cart||[]).find(c=>c&&c.id===(it&&it.id))||{}).q||0;
 const pill=`<span class="tim-pill ${s.open?'on':'off'}"><span class="tim-dt" aria-hidden="true"></span>${E(pillTxt(s))}</span>`;
 const lbl=s.open?t('Günün yeməyi'):(s.tomorrow?t('Sabahın yeməyi'):t('Bazar ertəsinin yeməyi'));
 if(!it)return `<section class="tim-hero tim-none" data-ti-own aria-label="${E(t('Bu günün masası'))}"><div class="tim-bd"><small class="ti-eyebrow">${t('Bu günün masası')}</small>${pill}
  <p class="tim-d">${t('Allergiyana görə günün yeməyini ayrıca seçmədik. Menyuya bax və tərkibi yoxla — əmin olmaq üçün KAHI-ya zəng et.')}</p>
  <div class="tim-cta"><button class="btn o" type="button" data-act="v61cat" data-v="menu">${t('Bütün menyu')}</button></div></div></section>`;
 const al=hasAl()?`<p class="tim-al">ⓘ ${t('Allergiyan')} (${E(((P().allergies||[]).map(x=>t(x)).concat(String(P().allergyNote||'').trim()?[String(P().allergyNote).trim()]:[])).join(', '))}) ${t('bu yeməyin tərkib məlumatında qeyd olunmayıb — mətbəx tərəfindən təsdiqlənməyib. Əmin olmaq üçün KAHI-ya zəng et.')}</p><button class="lnk z1c" type="button" data-act="z1call">${t('KAHI ilə əlaqə — zəng et')}</button>`:'';
 const sz=winter()&&it.c==='Şorbalar'?`<small class="tim-sz">${t('Mövsümün yeməyi')}</small>`:'';
 const cta=qn?`<span class="tim-in" role="status">✓ ${t('Səbətdə')} · ${qn}</span><button class="btn o tim-go" type="button" data-go="#nutrition-cart">${t('Səbətə bax')}</button>`
  :`<button class="btn tim-add" type="button" data-act="add" data-id="${E(it.id)}" aria-label="${E(it.n)} — ${E(t('səbətə əlavə et'))}, ${E(money(it.p))}">${t('Səbətə əlavə et')} · ${E(money(it.p))}</button>`;
 const desc=String(it.d||'').split(/\s*,\s*/).filter(Boolean).join(', ');
 const anim=animDone!==it.id?' ti-anim tim-in0':'';animDone=it.id;
 return `<section class="tim-hero${compact?' tim-c':''}${anim}" data-ti-own aria-labelledby="tim-h">
 <button class="tim-ph" type="button" data-go="#nutrition-meal-${E(it.id)}" tabindex="-1" aria-hidden="true"><img src="${E(IMG(it.img))}" alt="" decoding="async"></button>
 ${pill}
 <div class="tim-bd"><small class="ti-eyebrow">${compact?E(lbl):t('Bu günün masası')+' · '+E(lbl)}</small>
  <h2 class="tim-h" id="tim-h"><button class="tim-nm" type="button" data-go="#nutrition-meal-${E(it.id)}" aria-label="${E(it.n)} — ${E(t('ətraflı'))}">${E(it.n)}</button></h2>
  ${desc&&!compact?`<p class="tim-d">${E(desc)}</p>`:''}
  <div class="tim-kv"><span class="ti-chip"><b>${E(it.kcal)}</b> ${t('kkal')}</span>${it.pr?`<span class="ti-chip"><b>${E(Math.round(it.pr))} q</b> ${t('zülal')}</span>`:''}${compact?'':`<span class="ti-chip tim-cat">${E(t(it.c))}</span>`}${sz}</div>
  ${compact?'':`<small class="tim-sub">${E(subTxt(s))}</small>`}
  ${al}
  <div class="tim-cta">${cta}</div></div></section>`;}
function mkEl(h){const z=document.createElement('template');z.innerHTML=h.trim();return z.content.firstElementChild;}
function hero(view){const k34=view.querySelector('section.k34');if(!k34)return;
 const anchor=k34.querySelector(':scope > .k34hero')||k34.querySelector(':scope > .k34hd');if(!anchor)return;
 const s=status();const it=pick(s.day);const compact=!!k34.querySelector('#v133p');
 const qn=it?(((S().cart||[]).find(c=>c&&c.id===it.id)||{}).q||0):0;
 const key=[it?it.id:'-',s.open?1:0,s.pre?1:0,s.tomorrow?1:0,compact?1:0,qn,(P().allergies||[]).join('+'),String(P().allergyNote||''),hasAl()?1:0].join('|');
 k34.classList.add('tim-on');k34.classList.toggle('tim-lo',!!s.open);
 const old=k34.querySelector(':scope > .tim-hero');if(old&&old.dataset.k===key)return;
 const el=mkEl(heroHTML(s,it,compact));if(!el)return;el.dataset.k=key;
 if(old)old.replaceWith(el);else anchor.after(el);}

/* ── Abunə: «proqram» kartı (menyuda) + #abune mərkəzində foto başlıq */
const PROG={'e2c-balans':'b_fit.webp','e2c-aktiv':'b_protein.webp','e2c-mutexessis':'s_quinoa_salmon.webp'};
function abune(view){const b=view.querySelector('.e2en .e2eb');
 if(b&&!b.querySelector('.tim-abph')){const ims=['b_fit.webp','b_protein.webp','s_quinoa_salmon.webp'].map(IMG).filter(Boolean);
  if(ims.length){const x=mkEl(`<span class="tim-abph" aria-hidden="true">${ims.map(u=>`<img src="${E(u)}" alt="" loading="lazy">`).join('')}</span>`);if(x){b.classList.add('tim-prog');b.prepend(x);}}}
 view.querySelectorAll('section.e2c[aria-labelledby]').forEach(c=>{const f=PROG[c.getAttribute('aria-labelledby')];if(!f||c.querySelector(':scope > .tim-e2ph'))return;const u=IMG(f);if(!u)return;
  const x=mkEl(`<img class="tim-e2ph" src="${E(u)}" alt="" loading="lazy">`);if(x)c.prepend(x);});}

const CSS=`
html[data-ti="menu"] #view .k34.tim-on .k34hero p{display:none}
html[data-ti="menu"] body #view .k34.tim-on.tim-lo > .b56lw.on.v92sl[data-slot="lunch"]:not(#_a):not(#_b){display:none!important} /* eyni məlumat hero nişanında */
html[data-ti="menu"] #view .tim-hero{position:relative;margin:4px 0 14px;border-radius:20px;overflow:hidden;background:var(--card,#fff);border:1px solid var(--ti-line);box-shadow:var(--sh)}
html[data-ti="menu"] #view .tim-ph{display:block;width:100%;height:auto;aspect-ratio:4/3;max-height:250px;margin:0;padding:0;border:0;background:var(--ti-bg);overflow:hidden;cursor:pointer}
html[data-ti="menu"] #view .tim-ph img{display:block;width:100%;height:100%;object-fit:cover}
html[data-ti="menu"] #view .tim-pill{position:absolute;left:12px;top:12px;z-index:1;display:inline-flex;align-items:center;gap:7px;min-height:32px;max-width:calc(100% - 24px);padding:5px 12px;border-radius:999px;font-size:13px;font-weight:700;line-height:1.25;box-shadow:0 2px 10px rgba(0,0,0,.14)}
html[data-ti="menu"] #view .tim-pill.on{background:var(--ti);color:var(--ti-ink)}
html[data-ti="menu"] #view .tim-pill.off{background:#fff;color:#22191D}
html[data-ti="menu"] #view .tim-dt{width:8px;height:8px;border-radius:50%;flex:none;background:currentColor}
html[data-ti="menu"] #view .tim-pill.off .tim-dt{background:#8A7F83}
html[data-ti="menu"] #view .tim-none .tim-pill{position:static;align-self:flex-start}
html[data-ti="menu"] #view .tim-bd{display:flex;flex-direction:column;gap:6px;padding:14px 16px 16px}
html[data-ti="menu"] #view .tim-h{margin:0;font-size:22px;line-height:1.2}
html[data-ti="menu"] body #view .tim-hero .tim-nm:not(#_a):not(#_b){display:block;min-height:44px;padding:0;border:0;background:none;color:var(--ink);font-family:inherit;font-size:22px!important;line-height:1.2!important;font-weight:700!important;letter-spacing:-.01em;text-align:left;cursor:pointer}
html[data-ti="menu"] body #view .tim-hero.tim-c .tim-nm:not(#_a):not(#_b){font-size:17px!important}
html[data-ti="menu"] #view .tim-d{margin:0;color:var(--mu);font-size:14px;line-height:1.4;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
html[data-ti="menu"] #view .tim-kv{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
html[data-ti="menu"] #view .tim-kv .ti-chip b{font-weight:800}
html[data-ti="menu"] #view .tim-sz{display:inline-flex;align-items:center;min-height:32px;padding:4px 10px;border-radius:999px;background:var(--ti);color:var(--ti-ink);font-size:12.5px;font-weight:700}
html[data-ti="menu"] #view .tim-sub{color:var(--mu);font-size:13px}
html[data-ti="menu"] #view .tim-al{margin:4px 0 0;padding:10px 12px;border-radius:16px;border-left:4px solid #B7791F;background:#FFF6E5;color:#22191D;font-size:13.5px;line-height:1.45}
html[data-ti="menu"] #view .tim-cta{display:flex;align-items:center;gap:10px;margin-top:6px}
html[data-ti="menu"] #view .tim-cta .btn{flex:1;min-height:48px}
html[data-ti="menu"] #view .tim-in{font-weight:700;color:var(--ink);white-space:nowrap}
html[data-ti="menu"] #view .tim-c{display:grid;grid-template-columns:112px 1fr;align-items:stretch}
html[data-ti="menu"] #view .tim-c .tim-ph{aspect-ratio:auto;height:100%;max-height:none;min-height:150px}
html[data-ti="menu"] #view .tim-c .tim-pill{position:static;grid-column:1/-1;order:-1;margin:12px 12px 0;justify-self:start;box-shadow:none}
html[data-ti="menu"] #view .tim-c .tim-bd{padding:10px 12px 12px;gap:4px}
html[data-ti="menu"] #view .tim-c .tim-cta .btn{min-height:44px;font-size:14.5px}
html[data-ti="menu"] #view .tim-in0{animation:timIn .24s ease-out}
@keyframes timIn{from{transform:translateY(6px)}to{transform:none}} /* yalnız sürüşmə: fon kadrında dayansa da məzmun görünür */
/* yapışqan kateqoriya çipləri — bir sətir, üfüqi sürüşmə (səhifə yox, yalnız sətir) */
html[data-ti="menu"] #view .s234ch:not(#_a){position:sticky;top:var(--pvh,0px);z-index:15;flex-direction:row;align-items:center;gap:8px;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;margin:0 -16px 12px;padding:8px 16px;background:var(--bg);box-shadow:0 1px 0 var(--ti-line)}
html[data-ti="menu"] #view .s234ch::-webkit-scrollbar,html[data-ti="menu"] #view .s234cs::-webkit-scrollbar{display:none}
html[data-ti="menu"] #view .s234ch .s234all:not(#_a){flex:none;width:auto;min-height:44px;padding:0 16px;font-size:15px;border-radius:999px}
html[data-ti="menu"] #view .s234ch .s234cs{display:contents}
html[data-ti="menu"] #view .s234ch .chip{flex:none;min-height:44px;border-radius:999px}
html[data-ti="menu"] #view .s234ch .chip[aria-pressed="true"]:not(#_a){background:var(--ti);color:var(--ti-ink);border-color:var(--ti);outline:0}
html[data-ti="menu"] #view .s234ch .chip[aria-pressed="true"] small{color:inherit}
html[data-ti="menu"] #view .s234ch .s234all[aria-pressed="true"]:not(#_a){outline:2px solid var(--ti);outline-offset:1px}
html[data-ti="menu"] #view .k34sh h2{position:relative}
/* foto-ilk siyahı: böyük şəkil, aydın iyerarxiya, isti teq rəngi */
html[data-ti="menu"] body #view .v170 .v170c:not(#_a):not(#_b):not(#_c){grid-template-columns:96px 1fr auto;gap:12px;padding:8px 10px 8px 8px;border-radius:16px;align-items:center}
html[data-ti="menu"] body #view .v170 .v170c .dimg:not(#_a){width:96px;height:96px;padding:0;border:0;border-radius:16px;overflow:hidden;background:var(--ti-bg)}
html[data-ti="menu"] body #view .v170 .v170c img:not(#_a):not(#_b):not(#_c){width:96px;height:96px;border-radius:16px;object-fit:cover}
html[data-ti="menu"] body #view .v170 .v170c .t b:not(#_a):not(#_b){font-size:16px}
html[data-ti="menu"] body #view .v170 .v170c .t small.v170g:not(#_a):not(#_b){color:var(--ti);font-weight:600}
html[data-ti="menu"] body #view .v170 .v170c .t small:not(.v170g):not(.s237sz):not(#_a):not(#_b){color:var(--mu)}
html[data-ti="menu"] #view .dish:not(.v170c) .dimg{border-radius:16px;overflow:hidden}
html[data-ti="menu"] #view .dish .s237sz{color:var(--ti);font-weight:700}
html[data-ti="menu"] #view .k34pop .k34r{flex-basis:58%}
html[data-ti="menu"] #view .k34pop .k34ri img{height:132px}
html[data-ti="menu"] #view .k34pop .k34rt b{font-size:15.5px}
html[data-ti="menu"] #view .k34lb small{color:var(--ti)}
/* Abunə — «proqram» kartı */
html[data-ti="menu"] #view .e2eb.tim-prog:not(#_a){flex-wrap:wrap;gap:10px 12px;padding:0 14px 14px;overflow:hidden;background:var(--ti-soft);border-color:var(--ti-line)}
html[data-ti="menu"] #view .tim-abph{flex:0 0 calc(100% + 28px);margin:0 -14px 2px;display:grid;grid-template-columns:2fr 1fr 1fr;gap:2px;height:96px;overflow:hidden}
html[data-ti="menu"] #view .tim-abph img{width:100%;height:100%;object-fit:cover;display:block}
html[data-ti="menu"] #view .e2eb.tim-prog .e2et{flex:1;min-width:0}
html[data-ti="menu"] #view .e2eb .e2et i,html[data-ti="menu"] #view header > .ey{color:var(--ti)}
html[data-ti="menu"] #view .e2eb.tim-prog .e2ei{background:var(--ti-bg);color:var(--ti)}
html[data-ti="menu"] #view section.e2c > .tim-e2ph{display:block;width:calc(100% + 28px);max-width:none;height:112px;margin:-12px -14px 12px;object-fit:cover;border-radius:0}
html[data-ti="menu"] #view section.e2c{overflow:hidden}
html[data-ti="menu"] #view section.e2c .e2ey{color:var(--ti)}
@media (prefers-reduced-motion:reduce){html[data-ti="menu"] #view .tim-in0{animation:none}}
`;
function style(){if(document.getElementById('ti238menu'))return;const s=document.createElement('style');s.id='ti238menu';s.textContent=CSS;document.head.appendChild(s);}
M.TIM={pick,safe,status}; /* yoxlama üçün (yalnız oxuma) */
style();
TI.on('menu',(view,hash)=>{const h=String(hash||'').split('?')[0];
 if(/^#nutrition-(mk|kitchen)$/.test(h))hero(view);
 abune(view);});
})();
