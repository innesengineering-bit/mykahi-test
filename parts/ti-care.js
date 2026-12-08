/* MyKAHI V3.1.238 · Mütəxəssislər — «Etibar» (Signature: ehtiyaca görə peşəkar). Söndürücü: ?s238=0 (ti-base.js) */
/* T4 · Signature «Ehtiyacdan mütəxəssisə» (docs/tab-identity/00_TAB_IDENTITY_SPEC.md §Mütəxəssislər).
   Yalnız DOM qatı (TI.on('pro')) — data və məntiq cm-care.js E3-dəndir (M.E3: NEEDS, slotsFor, roleOf, next, STN …; A.e3need, A.e3all, A.e3quick).
   #care:        [Növbəti görüşün] → ehtiyac hero (Signature) → peşəkar kartları («Ən yaxın vaxt … nümunə» + «Vaxt seç») → etibar zolağı → «Digər addımlar» (Analiz ver, Həkim kodum var).
   #experts:     növbəti görüş yuxarıda, ehtiyac çipləri tab vurğusu ilə, E3 kartları → peşəkar kartları (orijinallar gizlədilir, silinmir), etibar zolağı.
   #experts-ID:  peşəkar hero (foto, rol, ixtisas, format, ən yaxın vaxt + «Vaxt seç»).
   «Vaxt seç»: #experts-ID açılır və E3-ün A.e3quick ilə həmin slot seçilmiş halda görüş bölməsinə gedir.
   Etibar zolağında yalnız doğru iddialar: health_data ayrıca razılıq (cm-care E3), kvalifikasiya yoxlaması davam edir (verB), komissiya yoxdur (cm-packages). Reytinq/uydurma nişan yoxdur. */
(function(){'use strict';
/* söndürücü: srcdoc iframe-də location.search boşdur — qabıq səhifəsinin ünvanı da yoxlanır (cm-care qs() kimi) */
const off=()=>{let q=location.search||'';try{if(window.parent&&window.parent!==window)q+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return /(^|[?&])s238=0\b/.test(q);};
const TI=window.TI,M=window.MK;if(!TI||!M||!M.ACT||off())return;
const A=M.ACT,t=M.t||(s=>s),E=M.E||(s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const X=()=>M.E3||null;
const DOCS=()=>{try{return (M.MX26&&M.MX26.D)||[];}catch(e){return [];}};
const DB=id=>DOCS().find(d=>d&&d.id===id)||null;
const IMG=d=>(window.IMGD&&window.IMGD[d.img])||'';
const WDF=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];
const MON=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const FMTS={online:'Onlayn',clinic:'Klinikada'};
function dayS(ds){const d=new Date(ds+'T12:00:00');if(isNaN(d))return String(ds||'');let tm='';try{tm=M.addDays(M.TODAY(),1);}catch(e){}
 return ds===tm?t('sabah'):t(WDF[d.getDay()])+', '+d.getDate()+' '+t(MON[d.getMonth()]);}
const firstSlot=id=>{try{const x=X();return x&&x.slotsFor?x.slotsFor(id,null,14)[0]||null:null;}catch(e){return null;}};
function role(d){try{const x=X();if(x&&x.roleOf)return x.roleOf(d);}catch(e){}return {clinical:true,label:String(d.r||'')};}
const roleTx=d=>{const r=role(d);return r.clinical?t('Klinik')+' · '+r.label:t('Məşqçi')+' · '+t('tibbi məsləhət vermir');};
const spec=d=>(d.areas||[]).slice(0,2).map(a=>t(a)).join(' · ')||t(d.r||'');
const fmts=d=>(d.fmt||[]).filter(f=>FMTS[f]).map(f=>t(FMTS[f])).join(' · ');
/* ikonlar (sadə xətt, 24×24) */
const P={sugar:'<path d="M12 3.5s6 6.4 6 10.5a6 6 0 0 1-12 0c0-4.1 6-10.5 6-10.5z"/><path d="M9.5 14.5h5M12 12v5"/>',
 weight:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M9 9.5a4 4 0 0 1 6 0M12 12l1.6-2.2"/>',
 gut:'<path d="M8 4c-2.5 1-3.5 3.5-3 6 .6 3 3.4 3.6 3.4 6S7 20 9.5 20.5 14 19 14 16.5s2.5-2 4-3.5 1.5-5-1-6.5-4 0-5.5-1S10 3.2 8 4z"/>',
 diet:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M12 8c0-2 1.2-3.6 3.2-4M9 8.5c-.3-1.5.2-2.8 1.3-3.6"/>',
 sport:'<circle cx="15" cy="4.5" r="1.8"/><path d="M7 21l3.2-5.4L13 17v4M10.2 15.6 11.5 9l3 2.2 3 .8M11.5 9l-3.5 1-1.5 3"/>',
 clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
 doc:'<path d="M7 3.5h7l4 4V20a.5.5 0 0 1-.5.5h-10A.5.5 0 0 1 6 20V4a.5.5 0 0 1 1-.5z"/><path d="M9 13l2 2 4-4"/>',
 hand:'<path d="M4 13l4 4c1 1 2.5 1 3.5 0L20 8.5"/><path d="M4 8.5h5M15 17h5"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 chev:'<path d="m9 6 6 6-6 6"/>',video:'<rect x="3.5" y="6.5" width="12" height="11" rx="2"/><path d="m15.5 10.5 5-3v9l-5-3"/>',pin:'<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'};
const ic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* ── komponentlər */
function needHero(){const x=X();const N=(x&&x.NEEDS)||[];if(!N.length)return '';
 return `<section class="ti-hero ti4sig ti-anim cm230keep" data-ti4="sig" aria-labelledby="ti4sgh"><p class="ti-eyebrow">${t('Ehtiyacdan mütəxəssisə')}</p>
 <h2 class="ti4h" id="ti4sgh">${t('Nəyə kömək lazımdır?')}</h2><p class="ti4ld">${t('Seç — uyğun mütəxəssisləri və nümunə vaxtları göstərək.')}</p>
 <div class="ti4nd">${N.map(n=>{const c=(n[3]||[]).filter(id=>DB(id)).length;
  return `<button class="ti4nb" data-act="e3need" data-v="${E(n[0])}"><span class="ti4ni">${ic(n[0],22)}</span><span class="ti4nt"><b>${E(t(n[1]))}</b><small>${E(t(n[2]))}</small></span><span class="ti4nc${c?'':' z'}">${c?c+' '+t('mütəxəssis'):t('hələ yoxdur')}</span></button>`;}).join('')}</div>
 <button class="lnk ti4all" data-act="e3all">${t('Bütün mütəxəssislər')} ›</button></section>`;}
function proCard(d){const fs=firstSlot(d.id);const name=E(d.n);
 return `<article class="card ti4pc cm230keep" data-ti4doc="${E(d.id)}"><button class="ti4pm" data-go="#experts-${E(d.id)}" aria-label="${name} — ${E(t('profil'))}">
 <img class="ti4ph" src="${E(IMG(d))}" alt="${name}" width="76" height="76" loading="lazy"><span class="ti4pt"><span class="ti4rl">${E(roleTx(d))}</span><b class="ti4pn">${name}</b><small class="ti4sp">${E(spec(d))}</small>${fmts(d)?`<small class="ti4fm">${E(fmts(d))}</small>`:''}</span><span class="ti4cv">${ic('chev',16)}</span></button>
 ${fs?`<div class="ti4nx"><span class="ti4ci">${ic('clock',18)}</span><span class="ti4nw"><small>${t('Ən yaxın vaxt')} <span class="ti4ex">${t('nümunə')}</span></small><b>${E(dayS(fs.local_date))}, ${E(fs.local_time)} · ${E(t(FMTS[fs.format]||''))}</b></span><button class="btn o sm ti4bk" data-c120="own" data-act="ti4slot" data-d="${E(d.id)}" data-v="${E(fs.slot_id)}" aria-label="${E(t('Müraciət et')/* V3.1.274 I1: nümunə vaxtda vahid CTA */)} — ${name}, ${E(dayS(fs.local_date))} ${E(fs.local_time)}">${t('Müraciət et')/* V3.1.274 I1: nümunə vaxtda vahid CTA */}</button></div>`
  :`<div class="ti4nx"><span class="ti4ci">${ic('clock',18)}</span><span class="ti4nw"><small>${t('Yaxın 14 gündə boş vaxt yoxdur')}</small></span><button class="btn o sm ti4bk" data-c120="own" data-go="#experts-${E(d.id)}">${t('Profil')}</button></div>`}</article>`;}
function soonCard(){return `<div class="ti4soon cm230keep"><span class="ti4rl n">${t('Məşqçi')} · ${t('tezliklə')}</span><small>${t('Fitness, Pilates və wellness məşqçiləri qoşulanda burada «tibbi məsləhət vermir» nişanı ilə görünəcək.')}</small></div>`;}
function trust(){const L=[['lock','Sağlamlıq məlumatın yalnız razılığınla paylaşılır','Analiz nəticələri ayrıca razılıqla yalnız mütəxəssisə gedir — koordinator görmür.'],
 ['doc','Kvalifikasiya məlumatı yoxlanılır','Yoxlanmış qeydiyyat yalnız sənəd təsdiqlənəndən sonra profildə görünəcək.'],
 ['hand','Komissiya yoxdur','KAHI ilə mütəxəssis arasında komissiya yoxdur; qəbul haqqı mütəxəssislə razılaşdırılır.']];
 return `<section class="ti4tr cm230keep" data-ti4="trust" aria-label="${E(t('Etibar'))}"><p class="ti-eyebrow">${t('Etibar')}</p><ul>${L.map(x=>`<li><span class="ti4ti">${ic(x[0],18)}</span><span><b>${t(x[1])}</b><small>${t(x[2])}</small></span></li>`).join('')}</ul></section>`;}
function nextCard(){let b=null;try{const x=X();b=x&&x.next?x.next():null;}catch(e){}if(!b)return '';const d=DB(b.specialist_id)||{n:b.specialist_id,img:''};const x=X();
 const st=x&&x.stName?x.stName(b.status):'';
 return `<button class="card ti4up cm230keep" data-ti4="up" data-go="#experts-bk-${E(b.id)}"><span class="ti4ui">${IMG(d)?`<img src="${E(IMG(d))}" alt="" width="48" height="48">`:ic('cal',22)}</span><span class="ti4ut"><span class="ti-eyebrow">${t('Görüşlərim')} · ${t('növbəti')}</span><b>${E(d.n)}</b><small>${E(dayS(b.local_date))}, ${E(b.local_time)} · ${E(t(FMTS[b.format]||''))}${st?' · '+E(st):''}</small></span><span class="ti4cv">${ic('chev',16)}</span></button>`;}
const frag=h=>{const x=document.createElement('template');x.innerHTML=h.trim();return x.content;};
/* gizlət (silmə): customer-mode-un cm230x sinfi (display:none) — data-ti4h ilə işarələnir */
const hide=e=>{if(e&&!e.hasAttribute('data-ti4h')){e.setAttribute('data-ti4h','');e.classList.add('cm230x');}};

/* ── #care: Signature birinci, «Nədən başlayaq?» aşağıda */
function care(v){if(v.querySelector('[data-ti4="sig"]'))return;const hd=v.querySelector('header');if(!hd)return;
 const up=nextCard();const L=DOCS();
 const box=frag(`${up}${needHero()}<section class="ti4ps cm230keep" data-ti4="pros"><div class="row sp"><b class="h2">${t('Mütəxəssislər')}</b><button class="lnk" data-act="e3all">${t('Bütün mütəxəssislər')} ›</button></div>
  <div class="ti4pl">${L.map(proCard).join('')}</div>${L.some(d=>!role(d).clinical)?'':soonCard()}</section>${trust()}`);
 hd.after(box);
 /* E3 «Görüşlərim» siyahısı öz yerində (tarixçə); yuxarıda yalnız növbəti görüş. Təkrar «Mütəxəssislər» karuseli gizli */
 v.querySelectorAll('.c62sec').forEach(s=>{if(s.querySelector('[data-go^="#experts-"]')&&!s.closest('[data-ti4]'))hide(s);});
 const st=v.querySelector('.v174s');if(st){st.classList.add('ti4oth');const r=st.querySelector('[data-go="#experts-need"],[data-go="#experts"]');if(r)hide(r);
  const ey=st.querySelector('.v174e');if(ey&&!ey.dataset.ti4o){ey.dataset.ti4o=ey.textContent;ey.textContent=t('Digər addımlar');}
  const tr=v.querySelector('[data-ti4="trust"]');if(tr)tr.after(st);}}

/* ── #experts siyahısı: E3 kartları → peşəkar kartları */
function list(v){if(v.querySelector('[data-ti4="pros"]'))return;const cards=[...v.querySelectorAll('.e3card')];
 const hd=v.querySelector('header');const up=nextCard();if(hd&&up)hd.after(frag(up));
 cards.forEach(c=>{const m=/#experts-([^-?"]+)/.exec(c.dataset.go||'');const d=m&&DB(m[1]);if(!d)return;c.before(frag(proCard(d)));hide(c);});
 const nd=v.querySelector('.e3nd');if(nd)nd.classList.add('ti4chips');
 const cats=v.querySelectorAll('.e3cat');const last=cats[cats.length-1];
 const mark=frag(`<i data-ti4="pros" hidden></i>${trust()}`);if(last)last.after(mark);else v.appendChild(mark);}

/* ── #experts-need: ehtiyac seçimi Signature görünüşü ilə */
function need(v){if(v.querySelector('[data-ti4="need"]'))return;const L=v.querySelector('.e3nl');if(!L)return;L.classList.add('ti4nlx');L.setAttribute('data-ti4','need');
 const hd=v.querySelector('header');if(hd){hd.classList.add('ti-hero','ti4nh');const ey=hd.querySelector('.ey');if(ey)ey.classList.add('ti-eyebrow');}}

/* ── #experts-ID: peşəkar hero */
function doc(v,id){const h=v.querySelector('.e3h');if(!h||h.hasAttribute('data-ti4'))return;const d=DB(id);if(!d)return;
 h.setAttribute('data-ti4','hero');h.classList.add('ti4dh','cm230keep');const tx=h.querySelector('.t');if(!tx)return;
 let nx3=[];try{const x=X();nx3=x&&x.slotsFor?x.slotsFor(d.id,null,14).slice(0,3):[];}catch(e){}const fs=nx3[0]||null;const ar=(d.areas||[]).slice(0,3);
 const enx=v.querySelector('.e3nx');if(enx&&fs)hide(enx); /* E3 «Ən yaxın boş vaxtlar» hero-ya köçür (eyni A.e3quick) */
 h.appendChild(frag(`<div class="ti4dx">${ar.length?`<div class="ti4ar" aria-label="${E(t('İxtisas'))}">${ar.map(a=>`<span class="ti-chip">${E(t(a))}</span>`).join('')}</div>`:''}
  <div class="ti4df">${(d.fmt||[]).filter(f=>FMTS[f]).map(f=>`<span>${ic(f==='online'?'video':'pin',16)} ${E(t(f==='online'?'Onlayn konsultasiya':'Klinikada qəbul'))}</span>`).join('')}</div>
  ${fs?`<div class="ti4nx"><span class="ti4ci">${ic('clock',18)}</span><span class="ti4nw"><small>${t('Ən yaxın vaxt')} <span class="ti4ex">${t('nümunə')}</span></small><b>${E(dayS(fs.local_date))}, ${E(fs.local_time)} · ${E(t(FMTS[fs.format]||''))}</b></span><button class="btn o sm ti4bk" data-c120="own" data-act="ti4slot" data-d="${E(d.id)}" data-v="${E(fs.slot_id)}">${t('Müraciət et')/* V3.1.274 I1: nümunə vaxtda vahid CTA */}</button></div>
  ${nx3.length>1?`<div class="ti4mo"><small>${t('Digər nümunə vaxtlar')}:</small>${nx3.slice(1).map(x=>`<button class="chip" data-act="e3quick" data-v="${E(x.slot_id)}" data-d="${E(d.id)}">${E(dayS(x.local_date))} · ${E(x.local_time)} · ${E(t(FMTS[x.format]||''))}</button>`).join('')}</div>`:''}`:''}</div>`));
 const ph=h.querySelector('img');if(ph&&!ph.getAttribute('alt'))ph.setAttribute('alt',d.n);}

/* ── «Vaxt seç»: profil açılır, E3 görüş bölməsində həmin slot seçilir */
A.ti4slot=(a,v)=>{const id=(a&&a.dataset&&a.dataset.d)||'';if(!id)return;const target='#experts-'+id;
 const fire=()=>{if(typeof A.e3quick==='function')A.e3quick({dataset:{d:id}},v);};
 if((location.hash||'').split('?')[0]===target){fire();return;}
 const on=()=>{window.removeEventListener('hashchange',on);setTimeout(fire,0);};window.addEventListener('hashchange',on);M.go(target);};

TI.on('pro',(v,hash)=>{const h=String(hash||'').split('?')[0];
 if(h==='#care')return care(v);
 if(h==='#experts'||h==='#experts-all')return list(v);
 if(h==='#experts-need')return need(v);
 const m=/^#experts-([a-z0-9_]+)$/i.exec(h);if(m&&m[1]!=='bk')return doc(v,m[1]);});

/* ── stil (yalnız pro tabında; əsas CTA — KAHI .btn — dəyişmir) */
if(!document.getElementById('ti4css')){const s=document.createElement('style');s.id='ti4css';s.textContent=`
html[data-ti="pro"] #view .v115e{color:var(--ti)}
.ti4sig{margin:12px 0 14px;display:grid;gap:6px}
.ti4h{margin:0;font:700 22px/1.2 'DM Sans',system-ui,sans-serif;color:var(--ink)}
.ti4ld{margin:0 0 6px;color:var(--mu);font-size:14px;line-height:1.4}
.ti4nd{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.ti4nb{display:grid;grid-template-columns:auto 1fr;grid-template-rows:auto auto;column-gap:10px;row-gap:6px;align-items:center;text-align:left;min-height:88px;padding:12px;border-radius:16px;border:1px solid var(--ti-line);background:var(--card);color:var(--ink);cursor:pointer;font:inherit;transition:border-color .2s ease,transform .2s ease}
.ti4nb:last-child:nth-child(odd){grid-column:1/-1;min-height:64px}
.ti4nb:hover,.ti4nb:focus-visible{border-color:var(--ti)}.ti4nb:active{transform:scale(.98)}
.ti4ni{grid-row:1;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:var(--ti);color:var(--ti-ink)}
.ti4nt{grid-row:1;display:flex;flex-direction:column;min-width:0}.ti4nt b{font-size:15px;line-height:1.2}.ti4nt small{font-size:12px;color:var(--mu);line-height:1.3}
.ti4nc{grid-column:1/-1;justify-self:start;font-size:12px;font-weight:700;color:var(--ti);background:var(--ti-soft);border-radius:999px;padding:2px 8px}.ti4nc.z{color:var(--mu);font-weight:600}
.ti4all{justify-self:start;min-height:44px;color:var(--ti)!important;font-weight:700}
.ti4ps{margin:16px 0 6px}.ti4pl{display:grid;gap:10px;margin-top:8px}
html[data-ti="pro"] #view .ti4pc{padding:0;overflow:hidden;border:1px solid var(--line)}
.ti4pm{display:flex;gap:12px;align-items:center;width:100%;padding:14px 12px 12px;background:none;border:0;text-align:left;color:var(--ink);font:inherit;cursor:pointer;min-height:44px}
.ti4ph{width:76px;height:76px;border-radius:20px;object-fit:cover;flex:none;background:var(--ti-bg)}
.ti4pt{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.ti4pn{font-size:16px;line-height:1.25}
.ti4sp{font-size:13px;color:var(--ink);line-height:1.35}.ti4fm{font-size:12.5px;color:var(--mu)}
.ti4rl{align-self:flex-start;display:inline-block;padding:2px 8px;border-radius:999px;font-size:11.5px;font-weight:700;line-height:1.5;background:var(--ti-bg);color:var(--ti);border:1px solid var(--ti-line)}
.ti4rl.n{background:#FFF6E5;color:#7A4B00;border-color:#F1DDB5}
.ti4cv{color:var(--mu2);flex:none}
.ti4nx{display:flex;align-items:center;gap:10px;padding:10px 12px;background:var(--ti-soft);border-top:1px solid var(--ti-line)}
.ti4ci{color:var(--ti);flex:none;display:grid}.ti4nw{flex:1;min-width:0;display:flex;flex-direction:column}.ti4nw small{font-size:12px;color:var(--mu)}.ti4nw b{font-size:14px;line-height:1.3}
.ti4ex{display:inline-block;margin-left:4px;padding:0 6px;border-radius:6px;border:1px dashed var(--ti-line);font-size:11px;color:var(--mu)}
.ti4bk{flex:none;min-height:44px;white-space:nowrap}
.ti4soon{display:grid;gap:4px;margin-top:10px;padding:10px 12px;border-radius:16px;border:1px dashed var(--line)}.ti4soon small{color:var(--mu);font-size:12.5px}
.ti4tr{margin:16px 0;padding:12px 14px;border-radius:16px;background:var(--ti-soft);border:1px solid var(--ti-line)}
.ti4tr ul{list-style:none;margin:6px 0 0;padding:0;display:grid;gap:10px}.ti4tr li{display:flex;gap:10px;align-items:flex-start}
.ti4tr li b{display:block;font-size:14px;line-height:1.3}.ti4tr li small{display:block;font-size:12.5px;color:var(--mu);line-height:1.35}
.ti4ti{flex:none;width:30px;height:30px;border-radius:12px;display:grid;place-items:center;background:var(--card);color:var(--ti);border:1px solid var(--ti-line)}
html[data-ti="pro"] #view .ti4up{display:flex;align-items:center;gap:12px;width:100%;margin:10px 0;text-align:left;border:1.5px solid var(--ti);background:var(--ti-bg);min-height:64px}
.ti4ui{flex:none;width:48px;height:48px;border-radius:16px;overflow:hidden;display:grid;place-items:center;background:var(--card);color:var(--ti)}.ti4ui img{width:48px;height:48px;object-fit:cover}
.ti4ut{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.ti4ut small{color:var(--mu);font-size:13px}
html[data-ti="pro"] .ti4oth{margin-top:6px}
html[data-ti="pro"] .ti4chips .chip[aria-pressed="true"]{background:var(--ti)!important;color:var(--ti-ink)!important;border-color:var(--ti)!important}
.ti4nh{margin:8px 0 12px}.ti4nh .h1{margin:4px 0}
html[data-ti="pro"] #view .ti4nh .ey{color:var(--ti)}
html[data-ti="pro"] #view .ti4nlx .e3ni{border-left:4px solid var(--ti)}
.ti4dh{flex-wrap:wrap;background:var(--ti-bg)!important;border:1px solid var(--ti-line)}
.ti4dh .mx26b{width:96px;height:96px;border-radius:20px}
.ti4dh .t{flex:1;min-width:0}
.ti4dx{flex-basis:100%;display:grid;gap:10px;margin-top:4px}
.ti4ar{display:flex;flex-wrap:wrap;gap:6px}.ti4ar .ti-chip{font-size:12.5px;background:var(--card)}
.ti4df{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:13px;color:var(--ink)}.ti4df span{display:inline-flex;align-items:center;gap:5px}.ti4df svg{color:var(--ti)}
.ti4mo{display:flex;flex-wrap:wrap;gap:6px;align-items:center}.ti4mo small{color:var(--mu);font-size:12.5px;flex-basis:100%}.ti4mo .chip{min-height:44px;background:var(--card)}
html[data-ti="pro"] #view .e3rl.c{background:var(--ti-bg);color:var(--ti);border:1px solid var(--ti-line)}
.ti4dh .ti4nx{border:1px solid var(--ti-line);border-radius:16px;background:var(--card)}
@keyframes ti4in{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}
.ti4sig.ti-anim{animation:ti4in .22s ease-out both}
@media (max-width:350px){.ti4nd{grid-template-columns:1fr}.ti4nb:last-child:nth-child(odd){grid-column:auto}}
@media (prefers-reduced-motion:reduce){.ti4nb,.ti4sig{transition:none!important;animation:none!important}}
`;document.head.appendChild(s);}
})();
