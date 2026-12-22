/* MyKAHI V3.1.289 · KAHI Admin — korporativ nahar (sahibin MVP arxitekturası, 2026-12-06):
   1 Şirkət müraciət edir (#sub-korp) → 2 KAHI Admin (#corp-admin: müraciətlər, şərtlər/plan) → 3 abunəlik kodu yaradılır →
   4 əməkdaş kodla qoşulur (#corp) → 5 sabahın naharını seçir (#corp-lunch) → 6 mətbəx sifarişləri qəbul edir (#corp-admin-kitchen) →
   7 çatdırılma (ofisə 12:00–13:00) → 8 hesabat və hesablaşma (#corp-portal-bill / -report).
   Yalnız sahib rejimində (customer-mode CORPX 'admin'). Maket: server yoxdur — müraciət və kodlar bu cihazda (ST.corpAdm) saxlanır;
   nümunə şirkətlərin sifariş sayları SİMULYASİYADIR. Fərdi və korporativ eyni infrastruktur: eyni menyu (MK.ITEMS), eyni sifariş/çatdırılma vaxtı qaydası.
   Söndürücü: ?s289=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s289=0\b/.test(QS))return;
const M=window.MK;if(!M||!M.ROUTES)return;const R=M.ROUTES,A=M.ACT;const t=s=>(M.t?M.t(s):s);
const E=M.E||(s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const sv=(n,z)=>M.sv?M.sv(n,z):'';
const PLANS=()=>{try{return M.OW().get('corp').plans;}catch(e){return [{k:'std',n:'Standart',pct:50,cap:8},{k:'plus',n:'Plus',pct:70,cap:12},{k:'full',n:'Tam',pct:100,cap:20}];}};
const LB=[['T','Toyuqlu lanç'],['E','Ətli lanç'],['B','Balıqlı lanç']];
/* nümunə şirkətlər (SİMULYASİYA) — sabahkı sifariş sayları */
const DEMO={'KAHI-1001':{ad:'Nizami küç. 10, 5-ci mərtəbə',q:{T:9,E:6,B:3},al:2},'AZTEAM-2026':{ad:'Neftçilər pr. 153',q:{T:12,E:10,B:8},al:3}};
const ST=()=>{const s=M.ST;s.corpAdm=s.corpAdm||{req:[{id:'r0',co:'Nümunə Tikinti MMC',nm:'Səbinə Əliyeva',n:'35',ad:'Xətai r., Babək pr. 21',tm:'12:30',at:'2026-12-05',st:'yeni',demo:1}],cos:{}};return s.corpAdm;};
/* yaradılmış kodlar şirkət kodu yoxlamasına (CORPS) qoşulur — əməkdaş həmin kodla qoşula bilir */
function sync(){const C=M.CORPS;if(!C)return;const cs=ST().cos;Object.keys(cs).forEach(k=>{const x=cs[k];const p=PLANS().find(z=>z.k===x.plan)||PLANS()[0];
 C[k]={n:x.n,lim:'gündə 1 nahar',pay:p.pct===100?'şirkət hesabına':p.pct+'% şirkət',plan:x.plan};});}
const TR={'Ə':'E','Ö':'O','Ü':'U','Ş':'S','Ç':'C','Ğ':'G','İ':'I','I':'I'};
function mkCode(n){let p=String(n||'').toUpperCase().replace(/[ƏÖÜŞÇĞİI]/g,c=>TR[c]).replace(/[^A-Z]/g,'').replace(/(MMC|ASC|QSC|LLC)$/,'').slice(0,6);if(p.length<2)p='KAHI';
 let c;do{c=p+'-'+(1000+Math.floor(Math.random()*9000));}while((M.CORPS||{})[c]);return c;}
const tomorrow=()=>{let d=M.addDays(M.TODAY(),1);for(let i=0;i<16&&(window.kahiWD?!window.kahiWD(d):[0,6].includes(new Date(d+'T00:00:00').getDay()));i++)d=M.addDays(d,1);return d;};
const fd=d=>{try{return M.fdate(d);}catch(e){return d;}};
const tabs=cur=>`<div class="seg c50t" role="tablist">${[['','Müraciətlər'],['cos','Şirkətlər'],['kitchen','Mətbəx']].map(([k,l])=>`<button role="tab" aria-selected="${k===cur}" data-go="#corp-admin${k?'-'+k:''}">${t(l)}</button>`).join('')}<button role="tab" aria-selected="false" data-go="#corp-portal-bill">${t('Hesablaşma')}</button></div>`;
const head=()=>`${M.back?M.back('#profile','Profilim'):''}<header><p class="ey">KAHI Admin · ${t('maket')}</p><h1 class="h1">${t('Korporativ nahar')}</h1><p class="lead">${t('Müraciət → şərtlər → kod → əməkdaşlar → mətbəx → çatdırılma → hesablaşma.')}</p></header>`;
function vReq(){const a=ST();const L=a.req;
 return `<section class="card flat"><div class="list">${L.length?L.map(r=>{const done=r.st!=='yeni';const pk=r.pk||'std';
  return `<div class="li ca289r"><span class="t"><b>${E(r.co)}</b><small>${E(r.nm||'')} · ${E(r.n||'?')} ${t('nəfər')} · ${E(r.ad||'')}${r.tm?' · '+E(r.tm):''}</small>
  ${done?`<small>${t('Kod')}: <b>${E(r.code)}</b> · ${E(t((PLANS().find(p=>p.k===r.pk)||{}).n||''))}</small>`
  :`<span class="ca289p">${PLANS().map(p=>`<button type="button" class="pill${p.k===pk?' ok':''}" data-act="ca289pk" data-v="${r.id}|${p.k}" aria-pressed="${p.k===pk}">${E(t(p.n))} · ${p.pct}%</button>`).join('')}</span>
  <button type="button" class="btn sm fit" data-act="ca289ok" data-v="${r.id}">${t('Şərtləri təsdiqlə və kod yarat')}</button>`}</span>
  <span class="pill${done?' ok':' w'}">${t(done?'kod verildi':'yeni')}</span></div>`;}).join(''):`<div class="empty"><b>${t('Müraciət yoxdur')}</b></div>`}</div></section>
  ${M.note?M.note(t('Müraciət #sub-korp formasından gəlir (maketdə bu cihazda saxlanır). Kod yarananda əməkdaşlar onu «Şirkət kodu ilə qoşul» ekranında yazır.')):''}`;}
function vCos(){sync();const C=M.CORPS||{};const cs=ST().cos;
 return `<section class="card flat"><div class="list">${Object.keys(C).map(k=>{const x=C[k];const own=cs[k];const p=PLANS().find(z=>z.k===(x.plan||(k==='AZTEAM-2026'?'plus':'std')))||PLANS()[0];
  return `<div class="li"><span class="ic">${E((x.n||'?')[0])}</span><span class="t"><b>${E(x.n)}</b><small>${t('Kod')}: <b translate="no">${E(k)}</b> · ${E(t(p.n))} ${p.pct}% · ${t('gündə ən çox')} ${p.cap} ₼</small></span>
  <button type="button" class="btn o sm" data-act="ca289share" data-v="${E(k)}">${t('Kodu paylaş')}</button></div>`;}).join('')}</div></section>
  ${M.note?M.note(t('Plan: şirkətin payı (%) və gündə ən çox məbləğ. Qalanını əməkdaş sifarişdə kartla ödəyir.')):''}`;}
function vKitchen(){sync();const tm=tomorrow();const C=M.CORPS||{};const rows=[];
 Object.keys(C).forEach(k=>{const d=DEMO[k];const q={T:0,E:0,B:0};let al=0;let sim=false;
  if(d){Object.assign(q,d.q);al=d.al;sim=true;}
  const me=M.ST.corp&&M.ST.corp.code===k&&(M.ST.corp50||{orders:[]}).orders.find(o=>o.d===tm);if(me)q[me.k]=(q[me.k]||0)+1;
  const own=ST().cos[k];rows.push({k,n:C[k].n,ad:(d&&d.ad)||(own&&own.ad)||'—',q,al,sim});});
 const tot={T:0,E:0,B:0};rows.forEach(r=>LB.forEach(([k])=>tot[k]+=r.q[k]));const all=tot.T+tot.E+tot.B;
 return `<section class="card"><div class="row sp"><b>${t('Sabahkı istehsal')} · ${E(fd(tm))}</b><span class="pill">${all} ${t('porsiya')}</span></div>
  <small class="muted">${t('Siyahı bu gün 14:00-da bağlanır; sonra mətbəx hazırlığa başlayır. Çatdırılma ofisə 12:00–13:00.')}</small>
  <dl class="kv">${LB.map(([k,n])=>`<dt>${t(n)}</dt><dd><b>${tot[k]}</b></dd>`).join('')}</dl></section>
  ${rows.map(r=>{const s=r.q.T+r.q.E+r.q.B;return `<section class="card"><div class="row sp"><b>${E(r.n)}</b><span class="pill${s?'':' w'}">${s} ${t('porsiya')}</span></div>
   <small>${E(r.ad)} · 12:00–13:00</small>
   <dl class="kv">${LB.map(([k,n])=>`<dt>${t(n)}</dt><dd>${r.q[k]}</dd>`).join('')}${r.al?`<dt>${t('Allergiyaya görə əvəz')}</dt><dd>${r.al}</dd>`:''}</dl>
   ${r.sim?`<small class="muted">${t('Nümunə rəqəmlər (simulyasiya)')}</small>`:''}</section>`;}).join('')}
  <button type="button" class="btn o full" data-act="ca289print">${t('Mətbəx siyahısını çap et')}</button>`;}
R.corp=(o=>function(b,c){if(b==='portal'&&!c){const r=o.apply(this,arguments);if(r&&typeof r[1]==='string')r[1]+=`<button type="button" class="btn o full" data-go="#corp-admin">KAHI Admin · ${t('müraciətlər, kodlar, mətbəx')}</button>`;return r;}
 if(b!=='admin')return o.apply(this,arguments);
 if(document.documentElement.classList.contains('cm230')&&(()=>{try{return localStorage.getItem('kahi_sahib')!=='1';}catch(e){return true;}})())return o.apply(this,arguments); /* müştəri rejimi: GUARD #corp-a qaytarır */
 const body=c==='cos'?vCos():c==='kitchen'?vKitchen():vReq();return ['profile',head()+tabs(c||'')+body];})(R.corp);
A.ca289pk=a=>{const [id,k]=String(a.dataset.v).split('|');const r=ST().req.find(x=>x.id===id);if(r){r.pk=k;M.save();M.render(true);}};
A.ca289ok=a=>{const r=ST().req.find(x=>x.id===a.dataset.v);if(!r||r.st!=='yeni')return;const code=mkCode(r.co);r.pk=r.pk||'std';r.code=code;r.st='kod';
 ST().cos[code]={n:r.co,plan:r.pk,ad:r.ad||'',at:M.TODAY()};sync();M.save();M.toast&&M.toast(t('Kod yaradıldı')+': '+code);M.render(true);};
A.ca289share=a=>{M.toast&&M.toast(t('Maket: kod HR-a göndərilmir')+' — '+a.dataset.v);};
A.ca289print=()=>{M.toast&&M.toast(t('Maket: çap faylı yaradılmır'));};
/* #sub-korp: «WhatsApp-da göndər» toxunanda müraciət Admin siyahısına da düşür (maket — eyni cihaz) */
document.addEventListener('click',e=>{const x=e.target&&e.target.closest&&e.target.closest('.mn255cta a');if(!x)return;
 try{const v=(M.ST.ui||{}).korp255||{};if(!v.co)return;const a=ST();if(a.req.some(r=>r.co===v.co&&r.st==='yeni'))return;
  a.req.unshift({id:'r'+Date.now(),co:v.co,nm:v.nm||'',n:v.n||'',ad:v.ad||'',tm:v.tm||'',at:M.TODAY(),st:'yeni'});M.save();}catch(z){}},true);
const st=document.createElement('style');st.textContent=`.ca289r .t{display:grid;gap:6px}.ca289p{display:flex;flex-wrap:wrap;gap:6px}.ca289p .pill{border:1px solid var(--line,#E7E1D8);background:#fff;font:inherit;font-size:.8125rem;min-height:32px}.ca289p .pill.ok{border-color:currentColor}`;
document.head.appendChild(st);
sync();
})();
