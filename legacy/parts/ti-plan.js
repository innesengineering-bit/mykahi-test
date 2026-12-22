/* MyKAHI V3.1.238 · Planım — «Yol xəritəsi» (Signature: şəxsi qidalanma yolu). Söndürücü: ?s238=0 (ti-base.js) */
/* Planım = «Mənim şəxsi qidalanma yol xəritəm» (İstiqamət · İntizam · İnkişaf).
   Plan varsa (#nutrition-plan): «Yol xəritəsi» hero — planın dürüst mənbəyi, 7 günlük həftə zolağı (qeyd olunmuş günlərdə nöqtə;
   toxunuş — mövcud data-act="openday" → gün görünüşü), yalnız real datadan irəliləyiş xətti (öyün qeyd olunmuş günlər, ≥2 çəki ölçməsi;
   data yoxdursa göstərilmir); günün öyünləri şaquli zaman xəttinə çevrilir (vaxt · vəziyyət · «KAHI-dan sifariş et» = mövcud
   data-act="buy" yolu — X1 əvəz pəncərəsi və allergiya yoxlamaları eynilə işləyir). Köhnə funksiyalar (Dəyiş, Qeyd et, Ətraflı,
   sifariş kartı, Həftəlik/Aylıq) yerində qalır — heç nə silinmir, yalnız bəzədilir.
   Plan yoxdursa: «Planın hələ yoxdur» → yol xəritəsi önizləməsi (3 addım + «Nümunə həftə» — açıq-aydın nümunə) + mövcud «Planını qur».
   Bütün əlavələr idempotentdir (data-ti-own, .tp3* sinifləri) və hər render-dən sonra TI.on('plan') ilə yenidən tətbiq olunur. */
(function(){'use strict';
if(/[?&]s238=0\b/.test(location.search))return;
if(window.TI_OFF)return;
const M=window.MK;if(!M||!window.TI)return;
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const S=()=>M.ST||{};
const P=()=>(S().profile||{});
const DN=['','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə','Bazar'];
const WS=['','B.e','Ç.a','Ç','C.a','C','Ş','B'];
const MON=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
/* öyün xəttində təxmini vaxtlar (KAHI çatdırılma/ara öyün mətnləri ilə uyğun; dəqiq saat deyil — «təxmini» yazılır) */
const SLOT_T={'Səhər yeməyi':'08:00','Nahar':'13:00','Şam yeməyi':'19:00','Ara öyün':'10:30','Ara öyün':'10:30','Qəlyanaltı':'10:30'};
const svg=(p,s)=>`<svg viewBox="0 0 24 24" width="${s||16}" height="${s||16}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const IC={check:'<path d="m5 12 5 5 9-10"/>',bag:'<path d="M6 8h12l-1 12H7z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 route:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h7a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h7"/>',
 shield:'<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6z"/>',info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
 chev:'<path d="m9 6 6 6-6 6"/>'};

const CSS=`
html[data-ti="plan"] body #view header .ey:not(#_a),html[data-ti="plan"] body #view .v115e:not(#_a){color:var(--ti)!important}
.tp3h{margin:0 0 12px;position:relative}
.tp3h .tp3top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.tp3h .ti-eyebrow{display:inline-flex;align-items:center;gap:6px}
.tp3src{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:600;line-height:1.25;padding:5px 10px;border-radius:999px;background:var(--card,#fff);border:1px solid var(--ti-line);color:var(--ink)}
.tp3src.ok{background:var(--ti);color:var(--ti-ink);border-color:var(--ti)}
.tp3h .card.gh313{background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;margin:10px 0 4px!important}
.tp3h .gh313 b{font-size:18px}
.tp3sub{font-size:13px;color:var(--mu);margin:0 0 10px}
.tp3wk{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:3px;margin:0 -8px}
.tp3wk button{position:relative;min-height:56px;min-width:0;border:1px solid var(--ti-line);background:var(--card,#fff);border-radius:16px;display:grid;justify-items:center;align-content:center;gap:1px;padding:4px 0 8px;font:inherit;color:var(--mu);cursor:pointer;transition:background-color .2s ease,border-color .2s ease,color .2s ease}
.tp3wk button span{font-size:11px;font-weight:600}
.tp3wk button b{font-size:16px;font-weight:700;color:var(--ink)}
.tp3wk button i{position:absolute;bottom:5px;left:50%;width:6px;height:6px;margin-left:-3px;border-radius:50%;background:transparent}
.tp3wk button.lg i{background:var(--ti)}
.tp3wk button.td{border:2px solid var(--ti)}
.tp3wk button[aria-pressed="true"]{background:var(--ti);border-color:var(--ti);color:var(--ti-ink)}
.tp3wk button[aria-pressed="true"] b,.tp3wk button[aria-pressed="true"] span{color:var(--ti-ink)}
.tp3wk button[aria-pressed="true"].lg i{background:var(--ti-ink)}
.tp3wk button:focus-visible{outline:3px solid var(--ti);outline-offset:2px}
.tp3leg{display:flex;gap:14px;flex-wrap:wrap;margin:8px 0 0;font-size:12px;color:var(--mu)}
.tp3leg span{display:inline-flex;align-items:center;gap:6px}
.tp3leg .o{width:10px;height:10px;border-radius:50%;border:2px solid var(--ti);box-sizing:border-box}
.tp3pg{margin:12px 0 0;padding:10px 12px;border-radius:16px;background:var(--card,#fff);border:1px solid var(--ti-line);display:grid;gap:8px}
.tp3pg .r{display:grid;gap:4px}
.tp3pg .r small{font-size:12px;color:var(--mu)}
.tp3pg .r b{font-size:14px;color:var(--ink)}
.tp3seg{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.tp3seg i{height:6px;border-radius:3px;background:var(--ti-line)}
.tp3seg i.on{background:var(--ti)}
.tp3pg .lnk3{justify-self:start;display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0;border:0;background:none;color:var(--ti);font:inherit;font-size:14px;font-weight:700;cursor:pointer}
html[data-ti="plan"] .app:not(.th82) .tp3pg .lnk3{color:#3F5518}
/* öyün zaman xətti */
.tp3tlh{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:12px 0 6px}
.tp3tlh small{font-size:12px;color:var(--mu)}
.tp3tl>.slotg{position:relative;padding-left:24px;margin-bottom:6px;grid-template-columns:minmax(0,1fr)}
.tp3tl .meal,.tp3tl .meal .hd .t{min-width:0}
.tp3tl .meal .pill{white-space:normal;max-width:100%}
.tp3tl>.slotg::before{content:"";position:absolute;left:6px;top:20px;bottom:-10px;width:2px;background:var(--ti-line);border-radius:1px}
.tp3tl>.slotg:last-child::before{display:none}
.tp3n{position:absolute;left:0;top:3px;width:14px;height:14px;border-radius:50%;box-sizing:border-box;border:2px solid var(--ti);background:var(--card,#fff)}
.tp3n.eat{background:var(--ti)}
.tp3n.part{background:linear-gradient(90deg,var(--ti) 50%,var(--card,#fff) 50%)}
.tp3n.ord{box-shadow:inset 0 0 0 2px var(--card,#fff);background:var(--ti)}
.tp3tm{display:inline-block;margin-right:6px;padding:1px 6px;border-radius:6px;background:var(--ti-soft);border:1px solid var(--ti-line);color:var(--ink);font-size:12px;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:0;text-transform:none;vertical-align:1px}
.tp3st{display:inline-flex;align-items:center;gap:4px;margin-top:4px;font-size:12px;font-weight:600;line-height:1.2;padding:3px 8px;border-radius:999px;border:1px solid var(--ti-line);background:var(--ti-soft);color:var(--ink);width:max-content;max-width:100%}
.tp3st.eat{background:var(--ti);border-color:var(--ti);color:var(--ti-ink)}
.tp3st.ord,.tp3st.cart{border-color:var(--ti)}
.tp3tl .meal .macts button[data-act="buy"]{white-space:normal;text-align:left;line-height:1.2}
html[data-ti="plan"] #view .tp3hide{display:none!important}
/* boş vəziyyət — yol xəritəsi önizləməsi */
.cm230e.tp3e0{text-align:left;padding:4px 0 8px}
.cm230e.tp3e0>.ic,.cm230e.tp3e0>p:not(.tp3sub){display:none}
.tp3e0 .ti-hero{margin:0 0 14px}
.tp3e0 h1{margin:6px 0 4px}
.tp3path{list-style:none;margin:12px 0 14px;padding:0;display:grid;gap:0}
.tp3path li{position:relative;display:grid;grid-template-columns:36px 1fr;gap:10px;padding:0 0 14px}
.tp3path li:last-child{padding-bottom:0}
.tp3path li::before{content:"";position:absolute;left:17px;top:34px;bottom:2px;width:2px;background:var(--ti-line)}
.tp3path li:last-child::before{display:none}
.tp3path .nb{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:15px;background:var(--ti);color:var(--ti-ink)}
.tp3path li:not(:first-child) .nb{background:var(--card,#fff);color:var(--ti);border:2px solid var(--ti);box-sizing:border-box}
.tp3path b{display:block;font-size:15px;color:var(--ink);margin-top:2px}
.tp3path small{display:block;font-size:13px;color:var(--mu);line-height:1.35}
.cm230e.tp3e0 .btn{max-width:none;width:100%}
.tp3ex{margin:16px 0 0;border:1.5px dashed var(--ti-line);border-radius:20px;padding:14px;background:var(--ti-soft)}
.tp3ex .tp3top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.tp3ex .tag{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:var(--card,#fff);border:1px solid var(--ti-line);color:var(--ink)}
.tp3ex .tp3wk{margin:10px 0 0}
.tp3ex .tp3wk div{min-height:40px;border:1px solid var(--ti-line);background:var(--card,#fff);border-radius:12px;display:grid;justify-items:center;align-content:center;font-size:11px;color:var(--mu);position:relative}
.tp3ex .tp3wk div b{font-size:14px;color:var(--ink)}
.tp3ex .tp3wk div.sel{background:var(--ti);border-color:var(--ti);color:var(--ti-ink)}
.tp3ex .tp3wk div.sel b{color:var(--ti-ink)}
.tp3exl{list-style:none;margin:12px 0 0;padding:0}
.tp3exl li{position:relative;display:grid;grid-template-columns:46px 1fr auto;align-items:center;gap:6px;padding:8px 0}
.tp3exl li::before{content:"";position:absolute;left:21px;top:30px;bottom:-12px;width:2px;background:var(--ti-line)}
.tp3exl li:last-child::before{display:none}
.tp3exl .tm{display:grid;justify-items:center;gap:3px;font-size:12px;font-weight:700;color:var(--ink)}
.tp3exl .tm i{width:12px;height:12px;border-radius:50%;border:2px solid var(--ti);box-sizing:border-box;background:var(--card,#fff)}
.tp3exl .ds{font-size:14px;color:var(--ink);line-height:1.25}
.tp3exl .ds small{display:block;font-size:12px;color:var(--mu)}
.tp3exl .kc{font-size:12px;color:var(--mu);white-space:nowrap}
.tp3ex .fn{display:flex;gap:6px;align-items:flex-start;margin:10px 0 0;font-size:12px;color:var(--mu);line-height:1.35}
/* #compass-week (Planımdan açılan irəliləyiş) — kimlik zolağı */
.tp3cw{display:flex;align-items:center;gap:8px;margin:0 0 10px;padding:10px 12px;border-radius:16px;background:var(--ti-bg);border:1px solid var(--ti-line);font-size:13px;color:var(--ink)}
.tp3cw .ti-eyebrow{flex:none}
.ti-anim.tp3in{animation:tp3in .22s ease-out both}
@keyframes tp3in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.tp3wk button{transition:none}.ti-anim.tp3in{animation:none}}
`;
function style(){if(document.getElementById('tp3css'))return;const s=document.createElement('style');s.id='tp3css';s.textContent=CSS;document.head.appendChild(s);}

/* ── data (yalnız real vəziyyətdən) ── */
const hasPlan=()=>{try{return !!(P().setup&&M.goal());}catch(e){return false;}};
const todayKey=()=>{try{return M.TODAY();}catch(e){return '';}};
const dayKey=d=>{try{return M.dateOfDow(d);}catch(e){return '';}};
const eatenOn=k=>{try{return (M.eatenOn?M.eatenOn(k):(S().eaten||{})[k])||[];}catch(e){return [];}};
const tDow=()=>{try{return M.todayDow();}catch(e){return 1;}};
function specialist(){try{const n=M.ndY?M.ndY().nd:(S().nd||{});return !!(n&&n.menuSt==='accepted');}catch(e){return false;}}
function weights(){const W=(S().weights||[]).filter(w=>w&&w.d&&isFinite(+w.kg)&&+w.kg>0);return W.slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);}
const num=x=>String(Math.round(x*10)/10).replace('.',',');
function dateLbl(k){const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(k||'');return m?{d:+m[3],mo:MON[+m[2]-1]||''}:{d:'',mo:''};}
function loggedDays(){const td=tDow();let n=0;const L=[];for(let d=1;d<=7;d++){const on=d<=td&&eatenOn(dayKey(d)).length>0;L.push(on);if(on)n++;}return {n,L,td};}
function mealStatus(key,itemId,isToday){
 if(isToday&&eatenOn(todayKey()).includes(key))return 'eat';
 const ch=(S().choice||{})[key];
 if(itemId&&ch==='kahi'){
  const mon=dayKey(1);
  const ord=(S().orders||[]).some(o=>o&&(!mon||!o.at||o.at>=mon)&&(o.items||[]).some(i=>i&&i.id===itemId));
  if(ord)return 'ord';
  if((S().cart||[]).some(c=>c&&c.id===itemId))return 'cart';}
 return 'plan';}
const ST_TX={eat:['Yeyildi',IC.check],ord:['Sifariş edildi',IC.bag],cart:['Səbətdə',IC.bag],plan:['Planda','']};

/* ── Signature: «Yol xəritəsi» hero ── */
function weekStrip(sel,showSel){const ld=loggedDays();
 return `<div class="tp3wk" role="group" aria-label="${E(t('Həftənin günləri — günə toxun, öyünlərini gör'))}">${[1,2,3,4,5,6,7].map(d=>{const k=dayKey(d);const dl=dateLbl(k);const lg=ld.L[d-1];const td=d===ld.td;const on=showSel&&d===sel;
  const al=`${t(DN[d])}, ${dl.d} ${t(dl.mo)}${td?' · '+t('bu gün'):''}${lg?' · '+t('öyün qeyd olunub'):''}`;
  return `<button type="button" class="${td?'td':''}${lg?' lg':''}" data-act="openday" data-v="${d}" aria-pressed="${on}" aria-label="${E(al)}"><span>${t(WS[d])}</span><b>${dl.d}</b><i aria-hidden="true"></i></button>`;}).join('')}</div>
 <div class="tp3leg" aria-hidden="true"><span><span class="ti-dot"></span>${t('öyün qeyd olunub')}</span><span><span class="o"></span>${t('bu gün')}</span></div>`;}
function progress(){const ld=loggedDays();const W=weights();const rows=[];
 if(ld.n>0)rows.push(`<div class="r"><small>${t('İntizam · bu həftə')}</small><b>${ld.n} / ${ld.td} ${t('gündə öyün qeyd olunub')}</b><div class="tp3seg" aria-hidden="true">${ld.L.map((x,i)=>`<i class="${x?'on':''}"></i>`).join('')}</div></div>`);
 if(W.length>=2){const a=W[0],z=W[W.length-1];const dk=+z.kg-(+a.kg);const sg=dk>0?'+':dk<0?'−':'±';
  rows.push(`<div class="r"><small>${t('İnkişaf · çəki')} (${W.length} ${t('ölçmə')})</small><b>${num(+a.kg)} → ${num(+z.kg)} ${t('kq')} <span style="font-weight:600;color:var(--mu)">(${sg}${num(Math.abs(dk))} ${t('kq')})</span></b></div>`);}
 if(!rows.length)return '';
 return `<div class="tp3pg" aria-label="${E(t('Məqsədə doğru irəliləyiş — yalnız qeydlərindən'))}">${rows.join('')}<button type="button" class="lnk3" data-go="#compass-week">${t('İrəliləyişin hamısı')} ${svg(IC.chev,14)}</button></div>`;}
function hero(){const g=M.goal&&M.goal();let nd=null;try{nd=M.needOf&&M.needOf();}catch(e){}const sp=specialist();
 const st=S();const pv=st.planView||'day';
 return `<section class="ti-hero tp3h${ANIM.on?' ti-anim tp3in':''}" data-ti-own aria-label="${E(t('Yol xəritəsi'))}">
  <div class="tp3top"><span class="ti-eyebrow">${svg(IC.route,14)} ${t('Yol xəritəsi')}</span>
   <span class="tp3src${sp?' ok':''}">${sp?svg(IC.shield,13)+' '+t('Mütəxəssis təsdiqlədi'):svg(IC.info,13)+' '+t('Avtomatik plan — mütəxəssis təsdiqi yoxdur')}</span></div>
  <div class="tp3gs"></div>
  ${nd&&nd.kcal?`<p class="tp3sub">${t('Gündəlik istiqamət')}: ~${nd.kcal} ${t('kkal')} · ${t('7 günlük yol')}</p>`:''}
  ${weekStrip(st.planDay,pv==='day')}
  ${progress()}</section>`;}

/* ── günün öyün zaman xətti (mövcud kartların üzərində) ── */
function timeline(v){const sel=S().planDay;const isT=sel===tDow();const groups=[...v.querySelectorAll('.slotg')];if(!groups.length)return;
 const box=groups[0].parentElement;if(!box||box.classList.contains('tp3tl'))return;
 box.classList.add('tp3tl');
 const h=document.createElement('div');h.className='tp3tlh';h.setAttribute('data-ti-own','');
 h.innerHTML=`<span class="ti-eyebrow">${t('Günün öyün xətti')}</span><small>${t('vaxtlar təxminidir')}</small>`;box.before(h);
 groups.forEach(g=>{if(g.querySelector(':scope > .tp3n'))return;const sn=(g.querySelector('.sgh b')||{}).textContent||'';
  const meals=[...g.querySelectorAll('.meal')];const sts=meals.map(m=>{
   const sw=m.querySelector('[data-go^="#nutrition-swap-"]');const by=m.querySelector('[data-act="buy"]');const ck=m.querySelector('[data-act="eat"]');
   const key=(ck&&ck.dataset.k)||(by&&by.dataset.k)||(sw?sw.dataset.go.replace('#nutrition-swap-','').replace('_',':'):'');
   const s=mealStatus(key,by&&by.dataset.id,isT);
   if(by&&!by.dataset.tp3){by.dataset.tp3='1';const ic=by.querySelector('svg');by.textContent=' '+t('KAHI-dan sifariş et');if(ic)by.prepend(ic);by.setAttribute('aria-label',t('KAHI-dan sifariş et')+': '+((m.querySelector('.dname b')||{}).textContent||'').trim());}
   const tx=m.querySelector('.hd .t');if((s==='eat'||s==='ord')&&tx&&!tx.querySelector('.tp3st')){const sp=document.createElement('span');sp.className='tp3st '+s;sp.innerHTML=(ST_TX[s][1]?svg(ST_TX[s][1],12):'')+' '+t(ST_TX[s][0]);tx.appendChild(sp);}
   return s;});
  const all=sts.length&&sts.every(s=>s==='eat'),some=sts.some(s=>s==='eat'),ord=sts.some(s=>s==='ord'||s==='cart');
  const nd=document.createElement('span');nd.className='tp3n'+(all?' eat':some?' part':ord?' ord':'');nd.setAttribute('aria-hidden','true');nd.setAttribute('data-ti-own','');g.prepend(nd);
  const tm=/Ara|Qəlyanaltı/.test(sn)?SLOT_T['Ara öyün']:(SLOT_T[sn.trim()]||'');const hb=g.querySelector('.sgh b');
  if(tm&&hb&&!g.querySelector('.tp3tm')){const x=document.createElement('span');x.className='tp3tm';x.textContent=tm;x.setAttribute('aria-label',t('təxmini vaxt')+' '+tm);hb.prepend(x);}});}

/* ── plan ekranı ── */
function planScreen(v){
 if(!v.querySelector('.tp3h')){const anchor=v.querySelector(':scope > header');
  const tp=document.createElement('template');tp.innerHTML=hero().trim();const el=tp.content.firstElementChild;
  if(anchor)anchor.after(el);else v.prepend(el);}
 /* məqsəd sətri (Dəyiş · Ölçüləri dəyiş) hero-ya köçürülür — eyni düymələr, təkrar başlıq yox */
 const gs=v.querySelector('.tp3h .tp3gs'),gh=v.querySelector(':scope > .gh313');if(gs&&gh)gs.appendChild(gh);
 /* köhnə gün zolağı və «İrəliləyiş və statistika» sətri — hero eyni funksiyanı verir (gizlədilir, silinmir) */
 v.querySelectorAll(':scope > .days').forEach(d=>d.classList.add('tp3hide'));
 const pg=v.querySelector(':scope > .cm231prog');if(pg&&v.querySelector('.tp3pg'))pg.classList.add('tp3hide');
 timeline(v);}

/* ── boş vəziyyət ── */
const SAMPLE=[['08:00','Səhər yeməyi','Yulaf sıyığı, giləmeyvə',380],['13:00','Nahar','Toyuq və bulqur bowl',620],['19:00','Şam yeməyi','Bişmiş balıq, tərəvəz',540]];
function emptyScreen(v){const s=v.querySelector(':scope > .cm230e');if(!s||s.classList.contains('tp3e0'))return;
 s.classList.add('tp3e0');s.setAttribute('data-ti-own','');
 const h1=s.querySelector('h1');const cta=s.querySelector('[data-go="#nutrition-goal"]');
 const hero=document.createElement('div');hero.className='ti-hero'+(ANIM.on?' ti-anim tp3in':'');
 hero.innerHTML=`<span class="ti-eyebrow">${svg(IC.route,14)} ${t('Yol xəritəsi')}</span>`;
 if(h1)hero.appendChild(h1);
 const p=document.createElement('p');p.className='tp3sub';p.textContent=t('Şəxsi qidalanma yolun 3 addımdır. 5 suala cavab ver — həftəlik öyün xəttin KAHI menyusundan qurulsun.');hero.appendChild(p);
 const ol=document.createElement('ol');ol.className='tp3path';ol.setAttribute('aria-label',t('Yol xəritəsi — 3 addım'));
 ol.innerHTML=[['5 sual','Məqsəd, ölçülər, allergiya · ~3 dəq · pulsuz'],['Planın hazırdır','7 günlük öyün xətti və gündəlik kalori istiqaməti'],['KAHI menyusundan sifariş','Hər öyünü bir toxunuşla — allergiya yoxlaması ilə']]
  .map((x,i)=>`<li><span class="nb" aria-hidden="true">${i+1}</span><span><b>${t(x[0])}</b><small>${t(x[1])}</small></span></li>`).join('');
 hero.appendChild(ol);if(cta)hero.appendChild(cta);
 s.prepend(hero);
 const ex=document.createElement('section');ex.className='tp3ex';ex.setAttribute('aria-label',t('Nümunə həftə — sənin planın deyil'));
 ex.innerHTML=`<div class="tp3top"><span class="ti-eyebrow">${t('Nümunə həftə')}</span><span class="tag">${t('Nümunə · sənin planın deyil')}</span></div>
  <div class="tp3wk" aria-hidden="true">${[1,2,3,4,5,6,7].map(d=>`<div class="${d===3?'sel':''}"><b>${t(WS[d])}</b></div>`).join('')}</div>
  <ul class="tp3exl">${SAMPLE.map(x=>`<li><span class="tm">${x[0]}<i aria-hidden="true"></i></span><span class="ds">${t(x[2])}<small>${t(x[1])}</small></span><span class="kc">~${x[3]} ${t('kkal')}</span></li>`).join('')}</ul>
  <p class="fn">${svg(IC.info,14)}<span>${t('Bu, görünüşü göstərmək üçün nümunədir. Sənin planın cavablarına, kalori ehtiyacına və allergiyana görə qurulacaq.')}</span></p>`;
 s.appendChild(ex);}

/* ── #compass-week: Planımın «İnkişaf» hissəsi olduğunu göstərən zolaq ── */
function compassWeek(v){if(v.querySelector('.tp3cw'))return;const hd=v.querySelector(':scope > header');if(!hd)return;
 const d=document.createElement('div');d.className='tp3cw';d.setAttribute('data-ti-own','');
 d.innerHTML=`<span class="ti-eyebrow">${svg(IC.route,14)} ${t('Yol xəritəsi')}</span><span>${t('İnkişaf — yalnız öz qeydlərinə görə')}</span>`;hd.after(d);}

/* giriş animasiyası yalnız ekrana yeni gələndə (hər «Yedim»/gün toxunuşunda yenidən oynamır) */
const ANIM={last:'',on:false};
window.addEventListener('hashchange',()=>{if((location.hash||'').split('?')[0]!==ANIM.last)ANIM.last='';});
TI.on('plan',(v,hash)=>{style();const h=(hash||'').split('?')[0];ANIM.on=ANIM.last!==h;ANIM.last=h;
 if(h==='#nutrition-plan'||h==='#nutrition'){if(v.querySelector(':scope > .cm230e'))emptyScreen(v);else if(hasPlan())planScreen(v);}
 else if(h==='#compass-week')compassWeek(v);});
})();
