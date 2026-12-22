/* MyKAHI V3.1.297 · 5 tab ana ekranı — «A» konseptləri (docs/design-concepts, sahib: «Hamısında A variantını tətbiq»). Söndürücü: ?s297=0
   ƏSAS A «Növbəti addım» · MENYU A «Vitrin» · PLANIM A «Halqa + siyahı» · Lifestyle A «Günün ritualı» · Mütəxəssis A «İnsanlar önə».
   Yalnız müştəri rejimi. Planı olmayan istifadəçidə ƏSAS və PLANIM köhnə (qonaq/qeydiyyat) ekranında qalır.
   Köhnə tam ekran itmir: PLANIM və Mütəxəssisdə «Ətraflı görünüş» düyməsi köhnə ekranı açır (tab dəyişəndə A-ya qayıdır). */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s297=0\b/.test(QS))return;
const M=window.MK;if(!M||!M.ROUTES)return;
const R=M.ROUTES,A=M.ACT,t=M.t,E=M.E,S=()=>M.ST;
const IMG=k=>(window.IMGD||{})[k]||'';
const por=(m,it)=>it&&it.kcal&&m.kcal&&Math.abs(m.kcal-it.kcal)/it.kcal>0.1?' ('+t('plan porsiyası')+')':'';
const gq=v=>(window.gq?window.gq(v):String(Math.round(+v||0)));
const nf=v=>String(Math.round(+v||0)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
const cust=()=>{try{return !(M.CM230&&M.CM230.customer)||M.CM230.customer();}catch(e){return true;}};
const hasPlan=()=>{try{return !!(S().profile.setup&&M.goal());}catch(e){return false;}};
const full=k=>sessionStorage.getItem('ta297full')===k;
const SL=[{k:'b',at:8*60,lbl:'Səhər yeməyi',plan:['Səhər yeməyi']},{k:'l',at:13*60,lbl:'Nahar',plan:['Nahar']},{k:'s',at:16*60,lbl:'Ara öyün',plan:['Qəlyanaltı','Ara öyün']},{k:'d',at:19*60,lbl:'Şam yeməyi',plan:['Şam yeməyi']}];
const hm=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
const nowM=()=>{const d=new Date();return d.getHours()*60+d.getMinutes();};
const itemOf=m=>{try{if(m.mid&&M.BYID[m.mid])return M.BYID[m.mid];const k=M.kahiOf(m);return k&&k.item||null;}catch(e){return null;}};
const day=()=>{try{return M.dayStat(M.TODAY());}catch(e){return null;}};
const eaten=()=>{try{return M.eatenOn(M.TODAY())||[];}catch(e){return [];}};
const ls=()=>{try{return M.F1.lunchStatus();}catch(e){return null;}};
/* V3.1.514a CL P1-F9: bağlı gün (həftə sonu/bayram) üçün «sifariş vaxtı keçib» yox — MENYU çipi (mn461) ilə eyni mətn; LançBox kartlarında açıq/bağlı LançBox kəsimi (15:30) ilə */
const S514a=!/[?&]s514=0\b/.test(QS+location.hash);
const LATE514=L=>S514a&&L&&L.weekend?t('Bu gün bağlıyıq · növbəti iş gününə sifariş et'):t('bu gün üçün sifariş vaxtı keçib');
const LBOP514=L=>!!(L&&(S514a?L.lunchBoxOpen:L.open));
const NEXT514=L=>{if(!S514a||!L||!L.weekend||!L.nextDay)return t('Sabah üçün nahar seç');const d=new Date();d.setDate(d.getDate()+1);const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return L.nextDay===k?t('Sabah üçün nahar seç'):t('Növbəti iş günü üçün seç');};
const LBC331=()=>{try{return /[?&]s331=0\b/.test(location.search)?((ls()||{}).cutoff||'14:00'):((M.OW&&M.OW.get&&M.OW.get('lunch'))||{}).cutoff||'15:30';}catch(e){return '15:30';}}; /* V3.1.331 (QA-A, reyestr «Nahar son vaxtı»): LançBox kartlarında LançBox son vaxtı 15:30 */
const svg=(d,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const IC={store:'<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9v11h16V9"/><path d="M4 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3"/><path d="M10 20v-5h4v5"/>',pen:'<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',grid:'<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',cal:'<rect x="4" y="5.5" width="16" height="14.5" rx="2.5"/><path d="M8 3.5v4M16 3.5v4M4 10h16"/>',trend:'<path d="M4 17l5-5 4 3 7-8"/><path d="M15 7h5v5"/>',wind:'<path d="M3 9h11a3 3 0 1 0-3-3"/><path d="M3 15h15a3 3 0 1 1-3 3"/><path d="M3 12h8"/>',bulb:'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',flask:'<path d="M9.5 3h5M10.5 3v6L5 18.5A1.7 1.7 0 0 0 6.5 21h11a1.7 1.7 0 0 0 1.5-2.5L13.5 9V3"/><path d="M7.5 15h9"/>',team:'<circle cx="9" cy="8" r="3"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 13.6c2.9 0 5 1.9 5 4.9"/>', book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',pkg:'<path d="M4 8l8-4 8 4v8l-8 4-8-4z"/><path d="M4 8l8 4 8-4M12 12v8"/>',list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2"/>',clock:'<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',plus:'<path d="M12 5v14M5 12h14"/>',cart:'<path d="M6 7h13l-1.5 8h-10z"/><circle cx="9" cy="19" r="1.2"/><circle cx="16" cy="19" r="1.2"/><path d="M6 7 5 4H3"/>',search:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4-4"/>',check:'<path d="m5 12 4.5 4.5L19 7"/>',bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',scan:'<path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3M7 12h10"/>',phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1"/>',chev:'<path d="m9 6 6 6-6 6"/>',drop:'<path d="M12 3.5s6 6.5 6 10.5a6 6 0 0 1-12 0c0-4 6-10.5 6-10.5z"/>',walk:'<circle cx="13" cy="4.5" r="1.6"/><path d="m10 21 2-6 3 3v3M8 12l2-4 4 1 2 3M12 15l-1-6"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',flag:'<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',lock:'<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'};
const ic=(k,s)=>svg(IC[k],s);

/* ---------- CSS (rəng standartı cs295 tokenləri ilə) ---------- */
const P='html body:not(#_a):not(#_b)';
const css=`
${P} .ta7{--ink:#22191D;--t2:#62575B;--t3:#62575B;--ln:#E8DFD4;--sk:#F3EDE4;--cta:#A02240;--ctac:#FBEAED;padding:2px 0 24px;color:var(--ink)}
${P} .ta7 .ta7hd{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;margin:4px 0 14px}
${P} .ta7 .ta7hd h1{margin:0;font-size:1.75rem;line-height:1.15;letter-spacing:-.01em;font-weight:700}
${P} .ta7 .ta7dt{font-size:.8125rem;color:var(--t2);margin:0 0 2px}
${P} .ta7 .ta7c{background:#fff;border:1px solid var(--ln);border-radius:16px;padding:14px 16px;margin:0 0 12px;box-shadow:none}
${P} .ta7 .ta7c.ta7f{padding:0;overflow:hidden}
${P} .ta7 .ta7c.ta7f .ta7in{padding:14px 16px}
${P} .ta7 .ta7ph{display:block;width:100%;aspect-ratio:16/9;max-height:210px;object-fit:cover;background:var(--sk)}
${P} .ta7 .ta7ey{font-size:.75rem;font-weight:700;letter-spacing:.05em;text-transform:uppercase;margin:0 0 2px}
${P} .ta7 .ta7tt{font-size:1.25rem;font-weight:700;line-height:1.25;margin:0 0 4px}
${P} .ta7 .ta7mt{font-size:.875rem;color:var(--t2);margin:0 0 12px}
${P} .ta7 .ta7s{font-size:.8125rem;color:var(--t3)}
${P} .ta7 .ta7b{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;border:0;border-radius:16px;background:var(--cta);color:#fff;font:inherit;font-weight:600;font-size:1rem;cursor:pointer}
${P} .ta7 .ta7l{display:block;width:100%;background:none;border:0;color:var(--cta);font:inherit;font-weight:600;font-size:.9375rem;padding:10px 0 0;cursor:pointer;text-align:center;min-height:44px}
${P} .ta7 .ta7o{display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:0 12px;border:1.5px solid var(--cta);border-radius:12px;background:#fff;color:var(--cta);font:inherit;font-weight:600;font-size:.875rem;cursor:pointer;white-space:nowrap}
${P} .ta7 .ta7sec{font-size:.8125rem;font-weight:700;color:var(--t2);letter-spacing:.04em;text-transform:uppercase;margin:18px 0 8px}
${P} .ta7 .ta7g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${P} .ta7 .ta7tile{display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;background:#fff;border:1px solid var(--ln);border-radius:16px;padding:12px 14px;font:inherit;color:var(--ink);cursor:pointer;min-height:72px}
${P} .ta7 .ta7tile b{font-size:.9375rem}
${P} .ta7 .ta7tkh{display:flex;align-items:center;justify-content:space-between;margin:18px 0 8px}
${P} .ta7 .ta7tka{display:inline-flex;align-items:center;gap:2px;min-height:44px;padding:0 4px;border:0;background:none;font:inherit;font-size:.875rem;font-weight:600;color:var(--cta,#A02240);cursor:pointer}
${P} .ta7 .ta7rs{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;margin:0 0 4px;padding:0;border:0;background:none;font:inherit;font-size:.8125rem;font-weight:500;color:var(--t2,#6B655D);cursor:pointer;opacity:.85}
${P} .ta7 .ta7tki{position:relative}
${P} .ta7 .ta7bd{position:absolute;top:-7px;right:-12px;padding:1px 6px;border-radius:99px;background:var(--cta,#A02240);color:#fff;font-size:.625rem;font-weight:700;line-height:1.5;white-space:nowrap}
${P} .ta7 .ta7l2{display:flex;align-items:center;justify-content:center;gap:4px;color:var(--t2,#6B655D)}
${P} .ta7 .ta7l2 .ta7l{width:auto;flex:none;padding:0 8px}
${P} .ta7 .ta7tkg{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:0 0 8px}
${P} .ta7 .ta7tk{display:grid;justify-items:center;gap:6px;padding:4px 0;border:0;background:none;font:inherit;color:var(--ink);cursor:pointer;min-width:0}
${P} .ta7 .ta7tki{display:grid;place-items:center;width:52px;height:52px;border-radius:16px;background:#fff;border:1px solid var(--ln);color:var(--ink)}
${P} .ta7 .ta7tkn{font-size:.75rem;line-height:1.2;font-weight:600;text-align:center;overflow-wrap:anywhere}
${P} .ta7 .ta7tile .ta7ti{color:var(--t2)}
${P} .ta7 .ta7ring{flex:none;display:grid;place-items:center;border-radius:50%}
${P} .ta7 .ta7ring>span{display:grid;place-items:center;border-radius:50%;background:#fff;text-align:center;line-height:1.15}
${P} .ta7 .ta7row{display:flex;align-items:center;gap:12px;padding:10px 0;border-bottom:1px solid var(--ln)}
${P} .ta7 .ta7row:last-child{border-bottom:0}
${P} .ta7 .ta7row.ta7now{background:var(--ctac);margin:0 -16px;padding:10px 16px;border-bottom-color:transparent}
${P} .ta7 .ta7th{width:52px;height:52px;border-radius:12px;object-fit:cover;flex:none;background:var(--sk)}
${P} .ta7 .ta7nm{flex:1;min-width:0;background:none;border:0;padding:0;text-align:left;font:inherit;color:inherit;cursor:pointer}
${P} .ta7 .ta7nm b{display:block;font-size:.9375rem;line-height:1.3;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}
${P} .ta7 .ta7ok{flex:none;width:32px;height:32px;border-radius:50%;border:2px solid #8F8278;background:#fff;color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}
${P} .ta7 .ta7ok[aria-pressed="true"]{background:#4F6A1E;border-color:#4F6A1E}
${P} .ta7 .ta7ok{width:44px;height:44px;min-width:44px;min-height:44px;margin:0 -6px;border:0;background:transparent;position:relative}
${P} .ta7 .ta7ok::before{content:"";position:absolute;left:6px;top:6px;width:32px;height:32px;box-sizing:border-box;border-radius:50%;border:2px solid #8F8278;background:#fff}
${P} .ta7 .ta7ok[aria-pressed="true"]{background:transparent}
${P} .ta7 .ta7ok[aria-pressed="true"]::before{background:#4F6A1E;border-color:#4F6A1E}
${P} .ta7 .ta7ok>svg{position:relative;z-index:1}
.ta7 .ta7nx{background:#fff;border:1px solid #E8DFD4;border-radius:20px;overflow:hidden;margin:0 0 16px;box-shadow:0 6px 18px rgba(34,25,29,.08)}
.ta7 .ta7nxp{position:relative;height:150px;background:#F3EDE4}.ta7 .ta7nxp img{width:100%;height:100%;object-fit:cover;display:block}
.ta7 .ta7nxb{position:absolute;left:12px;top:12px;padding:5px 10px;border-radius:999px;background:#fff;color:#22191D;font-size:.8125rem;font-weight:700}
.ta7 .ta7nxt{padding:14px 16px 16px;display:flex;flex-direction:column;gap:4px}.ta7 .ta7nxt>b{font-size:1.25rem;line-height:1.3;color:#22191D}
.ta7 .ta7nxs{margin:0;font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#4F6A1E}
.ta7 .ta7nxa{display:flex;gap:8px;margin-top:10px}.ta7 .ta7nxa button{flex:1;min-height:44px;border-radius:999px;font:inherit;font-size:.9375rem;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px}
.ta7 .ta7nxa .ta7nxo{background:#A02240!important;color:#fff!important;border:0!important}.ta7 .ta7nxe{background:#fff;color:#22191D;border:1px solid #8F8278}
.ta7 .ta7rh{padding:14px 10px}.ta7 .ta7rh ol{list-style:none;margin:0;padding:0;display:flex;justify-content:space-between;position:relative}
.ta7 .ta7rh ol::before{content:"";position:absolute;left:12%;right:12%;top:26px;height:2px;background:#E8DFD4}
.ta7 .ta7rh li{flex:1;display:flex;flex-direction:column;align-items:center;gap:2px;position:relative;text-align:center;min-width:0}
.ta7 .ta7rhp{position:relative;width:52px;height:52px;border-radius:50%;padding:3px;background:#fff;border:2px solid #E8DFD4;box-sizing:border-box;margin-bottom:4px}
.ta7 .ta7rhp img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block}
.ta7 .ta7rhp i{position:absolute;right:-4px;bottom:-4px;width:22px;height:22px;border-radius:50%;background:#4F6A1E;color:#fff;display:grid;place-items:center;border:2px solid #fff}
.ta7 .ta7rh li.dn .ta7rhp{border-color:#4F6A1E}.ta7 .ta7rh li.dn img{opacity:.75}
.ta7 .ta7rh li.nw .ta7rhp{border-color:#A02240;box-shadow:0 0 0 4px #FBEAED}
.ta7 .ta7rh b{font-size:.875rem;color:#22191D}.ta7 .ta7rh small{font-size:.75rem;color:#62575B}.ta7 .ta7rh li.nw b{color:#A02240}
#view .c327{background:#fff;border:1px solid #E8DFD4;border-radius:20px;padding:16px;margin:0 0 16px}
#view .c327t{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:6px}
#view .c327e{margin:0;font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#A4502A}
#view .c327h{margin:2px 0 0;font-size:1.375rem;line-height:1.2;color:#22191D}
#view .c327l{flex:none;display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:#E8F1E4;color:#195435;font-size:.75rem;font-weight:700;max-width:48%;line-height:1.25}
#view .c327l i{width:7px;height:7px;border-radius:50%;background:#195435;flex:none}#view .c327l.off{background:#F3EDE4;color:#62575B}#view .c327l.off i{background:#8F8278}
#view .c327v{list-style:none;margin:8px 0 0;padding:0}#view .c327v li+li{border-top:1px dashed #E8DFD4}
#view .c327v button{width:100%;display:flex;align-items:center;gap:12px;padding:12px 0;border:0;background:none;font:inherit;color:inherit;text-align:left;cursor:pointer;min-height:76px}
#view .c327n{font-size:.75rem;font-weight:800;color:#A4502A;width:18px;flex:none}
#view .c327v img{width:60px;height:60px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 3px #fff,0 0 0 4px #E8DFD4}
#view .c327x{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#view .c327x b{font-size:1.0625rem;color:#22191D}#view .c327x small{font-size:.8125rem;color:#62575B;line-height:1.35}
#view .c327p{flex:none;font-size:1.0625rem;font-weight:800;color:#22191D}
#view .c327a{display:flex;flex-direction:column;gap:6px;margin-top:10px}
#view .c327a .c327c{min-height:48px;border-radius:999px;border:0;background:#A02240!important;color:#fff!important;font:inherit;font-weight:700;font-size:1rem;display:inline-flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
#view .c327s{min-height:44px;border:0;background:none;color:#A02240;font:inherit;font-weight:700;font-size:.875rem;cursor:pointer}
.ta326bk{display:inline-flex;align-items:center;gap:4px;min-height:44px;margin:0 0 4px -6px;padding:0 10px 0 4px;border:0;border-radius:999px;background:none;font:inherit;font-size:1rem;font-weight:600;color:#22191D;cursor:pointer}
${P} .ta7 .ta7pl{flex:none;width:44px;height:44px;min-width:44px;min-height:44px;max-height:44px;aspect-ratio:1;box-sizing:border-box;border-radius:50%;border:0;background:var(--cta);color:#fff;display:grid;place-items:center;cursor:pointer;padding:0}
${P} .ta7 .ta7srch{display:flex;align-items:center;gap:8px;width:100%;min-height:46px;padding:0 14px;border:1px solid #8F8278;border-radius:16px;background:#fff;color:var(--t3);font:inherit;font-size:.9375rem;cursor:pointer;margin:0 0 12px;text-align:left}
${P} .ta7 .ta7chips{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 6px;padding:0 16px 4px}
${P} .ta7 .ta7chips::-webkit-scrollbar{display:none}
${P} .ta7 .ta7chip{flex:none;min-height:36px;padding:0 14px;border-radius:99px;border:1px solid var(--ln);background:#fff;color:var(--t2);font:inherit;font-size:.875rem;cursor:pointer}
${P} .ta7 .ta7chip.ta7chi{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 4px;font-weight:600;color:var(--ink);box-shadow:0 1px 2px rgba(60,40,20,.06)}
${P} .ta7 .ta7chip.ta7chi img{flex:none;width:36px;height:36px;border-radius:50%;object-fit:cover;background:var(--sk)}
${P}:not(#_c):not(#_d) #view .ta7 .ta7mn .mn255sub{background:linear-gradient(135deg,#FBF0E6 0%,#FFF8F2 60%,#fff 100%)!important;border:1px solid #EBCFB8!important;box-shadow:0 2px 10px rgba(164,80,42,.10)}
${P}:not(#_c):not(#_d) #view .ta7 .ta7mn .mn255sub .hd svg{box-sizing:content-box;padding:8px;border-radius:50%;background:#A4502A;color:#fff;stroke:#fff}
${P}:not(#_c):not(#_d) #view .ta7 .ta7mn .mn255sub .two button{background:#fff!important;border-color:#E2C3AA!important;box-shadow:0 1px 3px rgba(164,80,42,.08)}
${P}:not(#_c):not(#_d) #view .ta7 .ta7mn .mn255sub .two button svg{box-sizing:content-box;padding:8px;border-radius:50%;background:#F6E6DA;color:#A4502A}
${P}:not(#_c):not(#_d) #view .ta7 .ta7mn .mn255sub .lnk{display:flex;align-items:center;justify-content:center;width:100%;min-height:44px;border-radius:16px;background:var(--cta,#A02240)!important;color:#fff!important;font-weight:600;text-decoration:none}
${P} .ta7 .ta7chip[aria-current="true"]{background:var(--ink);border-color:var(--ink);color:#fff}
${P} .ta7 .ta7car{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1 * var(--ta7pad,16px));padding:0 var(--ta7pad,16px) 4px;scroll-padding-inline:var(--ta7pad,16px);scroll-snap-type:x mandatory}
${P} .ta7 .ta7car::-webkit-scrollbar{display:none}
${P} .ta7 .ta7cd{flex:none;width:72%;max-width:260px;min-width:0;scroll-snap-align:start}
${P} .ta7 .ta7cd:last-child{margin-right:var(--ta7pad,16px)}
${P} .ta7 .ta7cd img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;background:var(--sk)}
${P} .ta7 .ta7cdf{display:flex;align-items:center;gap:8px;margin-top:8px}
${P} .ta7 .c315car{gap:12px;padding-bottom:10px}
${P} .ta7 .c316nav{margin:0 0 14px}
${P} .q316{margin:18px 0 8px}
${P} .q316 .q316h{margin:0 0 8px;font-size:.8125rem;font-weight:600;color:#62575B}
${P} .ta7 .c316mh{margin:0 0 12px;font-weight:700;font-size:1rem;color:#22191D}
${P} .ta7 .c316mg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
${P} .ta7 .c316mg button{display:flex;flex-direction:column;align-items:center;gap:6px;padding:10px 2px 8px;border:1.5px solid transparent;border-radius:16px;background:#FAF6EF;font:inherit;font-size:.8125rem;font-weight:600;color:#62575B;cursor:pointer;min-height:44px}
${P} .ta7 .c316mf{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;background:var(--mb);color:var(--mc)}
${P} .ta7 .c316mg button[aria-pressed="true"]{background:var(--mb);border-color:var(--mc);color:var(--mc)}
${P} .ta7 .c316mg button[aria-pressed="true"] .c316mf{background:#fff}
${P} .ta7 .c316hg{gap:10px}
${P} .ta7 .c316h2{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;background:var(--hb);border:0;border-radius:16px;padding:14px;min-height:118px;font:inherit;color:#22191D;cursor:pointer}
${P} .ta7 .c316hi{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;background:#fff;color:var(--hc);margin-bottom:8px}
${P} .ta7 .c316h2 b{font-size:.9375rem;font-weight:700}
${P} .ta7 .c316hv{font-size:.875rem;font-weight:600!important;color:var(--hc)}
${P} .ta7 .c316w{cursor:default}
${P} .ta7 .c316wd{display:flex;flex-wrap:wrap;gap:3px;margin-top:8px;max-width:calc(100% - 48px)}
${P} .ta7 .c316wd i{width:8px;height:11px;flex:none;border-radius:2px 2px 4px 4px;background:rgba(44,79,115,.18)}
${P} .ta7 .c316wd i.on{background:#2C4F73}
${P} .ta7 .c316wp{position:absolute;right:10px;bottom:10px;width:44px;height:44px;border-radius:50%;border:0;background:#2C4F73;color:#fff;display:grid;place-items:center;cursor:pointer}
${P} .ta7 .c316wp svg{stroke:#fff}
${P} .ta7 .c316tl{margin:22px 0 10px}
${P} .ta7 .c316tlh{margin:0 0 10px;font-size:1.0625rem;font-weight:700;color:#22191D}
${P} .ta7 .c316tg{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));grid-auto-flow:column;gap:6px}
@media (max-width:359px){${P} .ta7 .c316tg{grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-flow:row}}
${P} .ta7 .c316tb{display:flex;flex-direction:column;align-items:center;gap:6px;padding:0;background:none;border:0;font:inherit;color:#22191D;cursor:pointer;min-height:44px}
${P} .ta7 .c316ti{width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:#fff;border:1px solid #E8DFD4;box-shadow:0 1px 4px rgba(90,60,30,.05)}
${P} .ta7 .c316tn{font-size:.75rem;font-weight:600;line-height:1.25;text-align:center;overflow-wrap:anywhere}
${P} .ta7 .c316-menu .c316ti{color:#A4502A}${P} .ta7 .c316-plan .c316ti{color:#4F6A1E}${P} .ta7 .c316-ls .c316ti{color:#6B5689}${P} .ta7 .c316-care .c316ti{color:#195435}
${P} .ta7 .c316tb:first-child .c316ti{background:var(--c316a,#F6E6DA);border-color:transparent}
${P} .ta7 .c316-plan{--c316a:#EEF5EA}${P} .ta7 .c316-ls{--c316a:#EEE8F4}${P} .ta7 .c316-care{--c316a:#E8F1E4}
${P} .ta7 .c316k{background:#fff;border:1px solid #CFE0C8;border-radius:16px;padding:14px;margin:0 0 12px;box-shadow:0 2px 8px rgba(40,60,40,.05)}
${P} .ta7 .c316kh{display:flex;gap:12px;align-items:flex-start}
${P} .ta7 .c316ki{flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:#E8F1E4;color:#195435}
${P} .ta7 .c316kh b{display:block;font-size:1rem;font-weight:700;color:#22191D;line-height:1.3}
${P} .ta7 .c316kh small{display:block;margin-top:4px;font-size:.875rem;color:#62575B;line-height:1.4}
${P} .ta7 .c316kb{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:12px}
${P} .ta7 .c316kb a{display:flex;align-items:center;justify-content:center;gap:6px;min-height:46px;border-radius:12px;font-weight:600;font-size:.9375rem;text-decoration:none}
${P} .ta7 .c316kc{background:#A02240;color:#fff!important}
${P} .ta7 .c316kw{background:#fff;color:#195435!important;border:1.5px solid #2F7A4E}
${P} .ta7 .c316ks{margin:10px 0 0;font-size:.8125rem;color:#B3261E;line-height:1.4}
${P} .ta7 .c316k .c316ks a[href]:not(#_x){display:inline-block!important;padding:3px 0!important;margin:0!important;min-height:24px!important;width:auto!important;background:none!important;border:0!important;box-shadow:none!important;color:#B3261E!important;font-weight:700!important;font-size:inherit!important;text-decoration:underline!important}
${P} .ta7 .c316k .c316ks a[href] svg{display:none!important}
${P} :is(.ta7,.q316) .c316{margin:2px 0 16px}
${P} :is(.ta7,.q316) .c316h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 10px}
${P} :is(.ta7,.q316) .c316h b{font-size:1.0625rem;font-weight:700;color:#22191D}
${P} :is(.ta7,.q316) .c316h span{display:inline-flex;align-items:center;gap:4px;font-size:.8125rem;font-weight:600;color:#62575B}
${P} :is(.ta7,.q316) .c316h span.ok{color:#8C4222}
${P} :is(.ta7,.q316) .c316g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${P} :is(.ta7,.q316) .c316c{position:relative;display:block;padding:0;border:1px solid #E8DFD4;border-radius:16px;overflow:hidden;background:#F4EFE7;aspect-ratio:1/1;cursor:pointer;font:inherit;text-align:left;box-shadow:0 2px 10px rgba(90,60,30,.06)}
${P} :is(.ta7,.q316) .c316c img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:62% 45%}
${P} :is(.ta7,.q316) .c316t{position:absolute;left:8px;right:8px;bottom:8px;display:flex;align-items:baseline;justify-content:space-between;gap:6px;padding:8px 10px;border-radius:12px;background:rgba(255,255,255,.94);box-shadow:0 1px 4px rgba(0,0,0,.08)}
${P} :is(.ta7,.q316) .c316t b{font-size:.9375rem;font-weight:700;color:#22191D}
${P} :is(.ta7,.q316) .c316t small{font-size:.8125rem;font-weight:600;color:#A02240;white-space:nowrap}
${P} :is(.ta7,.q316) .c316d{background:linear-gradient(140deg,#A02240 0%,#7A1830 100%)!important;border-color:#A02240!important}
${P} :is(.ta7,.q316) .c316pc{color:#fff!important;position:absolute;top:14px;left:14px;width:56px;height:56px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.16);color:#fff;font-size:1.75rem;font-weight:700}
${P} :is(.ta7,.q316) .c316d .c316t{display:block}
${P} :is(.ta7,.q316) .c316d .c316t small{display:block;color:#62575B;font-weight:600;margin-top:2px}
${P} .ta7 .ta7cd.c315{width:64%;max-width:232px;background:#fff;border:1px solid #E8DFD4;border-radius:16px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 2px 10px rgba(90,60,30,.06)}
${P} .ta7 .c315ph{position:relative;display:block;width:100%;background:#F4EFE7}
${P} .ta7 .ta7cd.c315 img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;object-position:60% 50%;border-radius:0;background:#F4EFE7}
${P} .ta7 .c315tg{position:absolute;left:10px;top:10px;padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.92);color:#8C4222;font-size:.75rem;font-weight:600;line-height:1.3;box-shadow:0 1px 3px rgba(0,0,0,.08)}
${P} .ta7 .c315b{display:flex;align-items:center;gap:8px;padding:10px 10px 12px 12px;flex:1}
${P} .ta7 .c315b b{font-size:.9375rem;font-weight:600;line-height:1.3;color:#22191D;-webkit-line-clamp:2}
${P} .ta7 .c315m{display:block;margin-top:2px;font-size:.8125rem;color:#62575B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .ta7 .c315pl{background:#A02240!important;color:#fff!important;border:0!important;box-shadow:0 2px 6px rgba(160,34,64,.25)}
${P} .ta7 .c315pl svg{stroke:#fff;color:#fff}
${P} .ta7 .ta7bar{height:8px;border-radius:9px;background:var(--sk);overflow:hidden;margin:4px 0 10px}
${P} .ta7 .ta7bar i{display:block;height:100%;border-radius:9px}
${P} .ta7 .ta7mood{display:flex;gap:6px}
${P} .ta7 .ta7mood button{flex:1;min-height:44px;border:1px solid var(--ln);border-radius:12px;background:#fff;font:inherit;font-size:.8125rem;color:var(--t2);cursor:pointer}
${P} .ta7 .ta7mood button[aria-pressed="true"]{background:#EEE8F4;border-color:#6B5689;color:#6B5689;font-weight:600}
${P} .ta7 .ta7sos{display:flex;align-items:center;gap:10px;border:1px solid #F0C9C9;background:#FDF2F2;color:#B3261E;border-radius:16px;padding:10px 12px;margin:0 0 12px;font-size:.875rem;line-height:1.35;text-decoration:none}
${P} .ta7 .ta7sos b{margin-left:auto;display:inline-flex;align-items:center;gap:6px;background:#B3261E;color:#fff;border-radius:12px;padding:8px 12px;white-space:nowrap}
${P} .ta7 .ta7doc{display:flex;gap:12px;align-items:flex-start}
${P} .ta7 .ta7doc img{width:60px;height:60px;border-radius:50%;object-fit:cover;flex:none;background:var(--sk)}
${P} .ta7 .ta7slots{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}
${P} .ta7 .ta7jr{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:0 0 12px;padding:0;counter-reset:none}
${P} .ta7 .ta7jr li{display:grid;justify-items:center;gap:2px;text-align:center;padding:8px 2px;border-radius:12px;background:#F3EEE7;color:var(--t2,#6B655D)}
${P} .ta7 .ta7jr li b{font-size:.75rem;line-height:1.2;color:inherit}
${P} .ta7 .ta7jr li .ta7s{font-size:.6875rem;line-height:1.2}
${P} .ta7 .ta7jr .ta7jn{display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:#fff;font-weight:700;font-size:.75rem}
${P} .ta7 .ta7jr li.on{background:#E8F1E4;color:#195435;outline:1.5px solid #9DBF94}
${P} .ta7 .ta7jr li.ok{background:#EEF5EA;color:#2F5A3F}
${P} .ta7 .ta7jr li.ok .ta7jn{background:#195435;color:#fff}
${P} .ta7 .ta7nx{display:grid;gap:6px;background:#F7F3EE}
${P} .ta7 .ta7nx .ta7nt{font-size:1.0625rem}
${P} .ta7 .ta7prog{display:flex;align-items:center;gap:10px;width:100%;text-align:left;font:inherit;color:var(--ink);cursor:pointer;margin:12px 0}
${P} .ta7 .ta7pill{flex:none;font-size:.75rem;font-weight:600;padding:3px 10px;border-radius:99px;background:#FBEAED;color:#7A1830}
${P} .ta7 .ta7lk{display:grid;gap:8px;margin:12px 0 8px}
${P} .ta7 .ta7pv{background:#EEF5EA;border-color:#CFE0C8}
${P} .ta7 .ta7pv3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}
${P} .ta7 .ta7pv3 span{display:grid;gap:2px;background:#fff;border-radius:12px;padding:10px;text-align:center}
${P} .ta7 .ta7pv3 b{font-size:.9375rem;color:#195435}
${P} .ta7 .ta7pv3 small{font-size:.75rem;color:var(--t2,#6B655D)}
${P} .ta7 .ta7pvb{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:46px;background:#195435!important;color:#fff!important;border-color:#195435!important;border-radius:16px;font-weight:600;padding:0 16px}
${P} #tabs button[aria-current="page"] span,${P} #tabs button[aria-current="page"] b{font-weight:700}
${P} .ta7 .ta7mn{margin:14px 0 4px}
${P} .ta7 .ta7sub{display:grid;gap:4px;margin:12px 0;border-color:#E9C9D1;background:#FFF9F7}
${P} .ta7 .ta7sb3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:10px 0 12px}
${P} .ta7 .ta7sb3 span{display:grid;gap:2px;background:#fff;border:1px solid #EFE4DC;border-radius:12px;padding:10px 6px;text-align:center}
${P} .ta7 .ta7sb3 b{font-size:.9375rem}
${P} .ta7 .ta7sb3 small{font-size:.75rem;color:var(--t2,#6B655D)}
${P} .ta7 .ta7mi{display:grid;gap:2px;margin:-6px 0 14px}
${P} .ta7 .ta7mi.ta7mh{margin:4px 0 10px}
${P} .ta7 .ta7mi b{font-size:1.125rem;line-height:1.3;color:var(--ink)}
${P} .ta7 .ta7mi span{font-size:.9375rem;color:var(--t2,#6B655D)}
${P} .ta7 .ta7lunch{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:50px;margin:4px 0 14px;border-radius:16px;font-weight:700}
${P} .ta7 .ta7o.ta7lunch{justify-content:space-between;padding:0 16px;background:#fff;border:1px solid var(--ln)}
${P} .ta7 .ta7mxh{align-items:flex-start!important;position:relative}
${P} .ta7 .ta7mxh h1{color:#195435!important;font-size:2rem!important;letter-spacing:-.02em}
${P} .ta7 .ta7mxs{margin:4px 0 0;font-size:1rem;line-height:1.35;color:var(--t2,#6B655D)}
${P} .ta7 .ta7mxu{display:block;width:36px;height:3px;border-radius:3px;background:#2F7A4E;margin-top:10px}
${P} .ta7 .ta7mxq{margin:2px 0 18px}
${P} .ta7 .ta7mxq .ta7mxqw{display:flex;align-items:center;gap:10px;min-height:50px;padding:0 16px;border-radius:99px;background:#fff;border:1px solid var(--ln);box-shadow:0 2px 8px rgba(40,60,40,.06);color:var(--t2)}
${P} .ta7 .ta7mxq .ta7mxqw svg{flex:none;position:static!important}
${P} .ta7 .ta7mxq .ta7mxqw .sr{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
${P}:not(#_c):not(#_d) #view .ta7 .ta7mxq input{flex:1;min-width:0;height:auto!important;min-height:0!important;margin:0!important;border:0!important;border-radius:0!important;box-shadow:none!important;background:none!important;font:inherit;font-size:.9375rem;color:var(--ink);outline:none;padding:0!important}
${P} .ta7 .ta7mxa{display:flex;align-items:center;gap:12px;width:100%;text-align:left;font:inherit;color:var(--ink);cursor:pointer;margin:0 0 16px;background:#EEF5EA;border-color:#CFE0C8}
${P} .ta7 .ta7mxai{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#195435;color:#fff;flex:none}
${P} .ta7 .ta7mxh2{margin:0 0 12px;font-size:1.1875rem;line-height:1.3;font-weight:700;color:var(--ink)}
${P} .ta7 .ta7mxg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 18px}
${P} .ta7 .ta7mxn{position:relative;overflow:hidden;display:flex;align-items:center;gap:10px;min-height:76px;padding:12px;border-radius:16px;background:#fff;border:1px solid var(--ln);box-shadow:0 2px 8px rgba(40,60,40,.05);font:inherit;color:var(--ink);text-align:left;cursor:pointer}
${P} .ta7 .ta7mxn::after{content:'';position:absolute;right:-18px;bottom:-22px;width:64px;height:48px;border-radius:50%;background:radial-gradient(closest-side,rgba(157,191,148,.28),rgba(157,191,148,0));pointer-events:none}
${P} .ta7 .ta7mxni{flex:none;display:grid;place-items:center;width:46px;height:46px;border-radius:12px;background:#E8F1E4;color:#195435}
${P} .ta7 .ta7mxnd{flex:none;width:1px;align-self:stretch;margin:6px 0;background:#E3E8DF}
${P} .ta7 .ta7mxn b{font-size:.875rem;line-height:1.3;font-weight:600;min-width:0}
${P} .ta7 .ta7mxnt{display:grid;gap:2px;min-width:0}
${P}:not(#_c) #view .ta7 .ta7mxn{flex-direction:column;align-items:flex-start;justify-content:flex-start;gap:10px;min-height:124px;padding:14px}
${P}:not(#_c) #view .ta7 .ta7mxn .ta7mxnd{display:none}
${P}:not(#_c) #view .ta7 .ta7mxn .ta7mxni{width:44px;height:44px}
${P} .ta7 .ta7mxnt b{overflow-wrap:anywhere}
${P} .ta7 .ta7mxnt small{font-size:.75rem;line-height:1.25;font-weight:600;color:#2F7A4E}
${P} .ta7 .ta7mxb{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;padding:18px 16px 18px 18px;margin:0 0 20px;border-radius:20px;color:#fff;background:linear-gradient(135deg,#1E5A3A 0%,#2E6E48 60%,#3F7F55 100%);box-shadow:0 8px 22px rgba(25,84,53,.22)}
${P} .ta7 .ta7mxb::before{content:'';position:absolute;right:-40px;bottom:-60px;width:220px;height:180px;border-radius:50%;background:radial-gradient(closest-side,rgba(255,255,255,.12),rgba(255,255,255,0));pointer-events:none}
${P} .ta7 .ta7mxbt{flex:1;min-width:0;display:grid;gap:6px;position:relative}
${P} .ta7 .ta7mxb h2{margin:0;font-size:1.1875rem;line-height:1.25;font-weight:700;color:#fff}
${P} .ta7 .ta7mxb p{margin:0 0 6px;font-size:.875rem;line-height:1.4;color:#E8F1E4}
${P} .ta7 .ta7mxbb{justify-self:start;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 18px;border-radius:99px;border:0;background:#fff;color:#195435;font:inherit;font-size:.9375rem;font-weight:700;cursor:pointer}
${P} .ta7 .ta7mxbi{position:relative;flex:none;display:grid;place-items:center;width:76px;height:76px;border-radius:20px;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.25);color:#fff}
${P} .ta7 .ta7mxs4{list-style:none;margin:0 0 14px;padding:16px;display:grid;gap:14px;position:relative}
${P} .ta7 .ta7mxs4 li{display:flex;align-items:flex-start;gap:14px;position:relative}
${P} .ta7 .ta7mxs4 li:not(:last-child)::after{content:'';position:absolute;left:15px;top:34px;bottom:-14px;width:2px;background:#DCE9D6}
${P} .ta7 .ta7mxsn{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#E8F1E4;color:#195435;font-weight:700;font-size:.875rem;position:relative;z-index:1}
${P} .ta7 .ta7mxs4 b{display:block;font-size:.9375rem;line-height:1.3}
${P} .ta7 .ta7mxs4 small{display:block;font-size:.8125rem;line-height:1.35;color:var(--t2)}
${P} .ta7 .ta7mxl{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 14px;margin:0 0 12px}
${P} .ta7 .ta7mxl button{min-height:44px;padding:0 4px;border:0;background:none;font:inherit;font-size:.875rem;font-weight:600;color:#195435;cursor:pointer}
${P} .ta7 .ta7cls{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;margin:18px 0 4px;background:none;border:1px dashed #E8DFD4;border-radius:16px;font:inherit;font-size:.875rem;color:var(--t2,#6B655D);cursor:pointer}
${P} .ta7 .ta7cls svg{transform:rotate(180deg)}
${P} #view>.ta301b{display:block;width:100%;min-height:44px;margin:18px 0 8px;background:#E8F1E4;border:1px dashed #9DBF94;border-radius:16px;font:inherit;font-size:.875rem;font-weight:600;color:#195435;cursor:pointer}
${P} .ta7 .ta7more{display:flex;align-items:center;justify-content:space-between;width:100%;min-height:48px;background:#fff;border:1px solid var(--ln);border-radius:16px;padding:0 16px;font:inherit;font-weight:600;color:var(--ink);cursor:pointer}
`;
const css2=`
${P} #view:has(>.ta7)>:not(.ta7){display:none!important}
${P} .ta7>:not([class^="ta7"]):not([class*=" ta7"]){display:none!important}
${P} .ta7 .ta7hd h1{font-size:1.75rem!important;line-height:1.15!important;margin:0!important;position:static!important;font-weight:700!important}
${P} .ta7 .ta7rg{display:flex;align-items:center;gap:8px;flex:none;margin-left:auto}
${P} main#view:focus:not(:focus-visible),${P} main#view[tabindex]:focus{outline:none!important}
${P} .ta7 .ta7hd{align-items:flex-end;min-height:64px;margin:0 0 14px!important}
${P} .ta7 .ta7hd .ta7dt{margin:0 0 2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} .ta7 .ta7hd .ta7rg{padding-bottom:2px}
${P} .ta7 .ta7q{width:100%;min-height:46px;padding:0 14px 0 40px;border:1px solid #8F8278;border-radius:16px;background:#fff;font:inherit;font-size:1rem;color:var(--ink)}
${P} .ta7 .ta7qw{position:relative;flex:1}
${P} .ta7 .ta7qw svg{position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--t3);pointer-events:none}
${P} .ta7 .ta7hd .v173av{display:none!important}
${P} .ta7 .ta7hd.ta7nh h1{position:absolute!important;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap} /* V3.1.320 (sahib): MENYU-da «KAHI Mətbəxi» altındakı «Menyu» sözü görünməsin (ekran oxuyucu üçün qalır) */
${P} .ta7 .ta7hd.ta7nh{min-height:44px!important;align-items:center}
${P} .ta7 .ta7hd .i18b>span:not(.on){display:none!important}
${P} .ta7 .ta7hd>div{flex:1;min-width:0}
${P} .ta7 .ta7sosw{display:flex;align-items:center;gap:10px;border:1px solid #F0C9C9;background:#FDF2F2;color:#B3261E;border-radius:16px;padding:10px 12px;margin:0 0 12px;font-size:.875rem;line-height:1.35}
${P} .ta7 .ta7sosw a{margin-left:auto;flex:none}

/* V3.1.327 PLANIM Alətlər — rəngli kartlar (sahib: «ALƏTLƏR hissəsi diqqət çəkici») */
${P} .ta7 .c327tl{margin:18px 0 6px}
${P} .ta7 .c327tlh{font-size:.9375rem;font-weight:700;color:#22191D;margin:0 2px 10px}
${P} .ta7 .c327tg{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${P} .ta7 .c327tb{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;min-height:104px;padding:12px 12px 12px;border-radius:16px;border:1px solid transparent;cursor:pointer;font:inherit;overflow:hidden}
${P} .ta7 .c327ti{width:40px;height:40px;border-radius:12px;background:#FFFFFF;display:grid;place-items:center;margin-bottom:6px}
${P} .ta7 .c327tn{font-size:.9375rem;font-weight:700;line-height:1.25}
${P} .ta7 .c327td{font-size:.75rem;line-height:1.35;color:#62575B}
${P} .ta7 .c327ta{position:absolute;right:12px;top:12px;font-size:1.25rem;line-height:1;opacity:.7}
${P} .ta7 .c327-g{background:#FFFFFF;border-color:#E8DFD4;color:#195435;box-shadow:inset 0 4px 0 #195435}${P} .ta7 .c327-g .c327ti{background:#E8F1E4;color:#195435}
${P} .ta7 .c327-w{background:#FFFFFF;border-color:#E8DFD4;color:#A4502A;box-shadow:inset 0 4px 0 #A4502A}${P} .ta7 .c327-w .c327ti{background:#F6E6DA;color:#A4502A}
${P} .ta7 .c327-b{background:#FFFFFF;border-color:#E8DFD4;color:#2C4F73;box-shadow:inset 0 4px 0 #2C4F73}${P} .ta7 .c327-b .c327ti{background:#E7EEF6;color:#2C4F73}
${P} .ta7 .c327-l{background:#FFFFFF;border-color:#E8DFD4;color:#6B5689;box-shadow:inset 0 4px 0 #6B5689}${P} .ta7 .c327-l .c327ti{background:#EEE8F4;color:#6B5689}
${P} .ta7 .c327tb .c327tn{color:#22191D}

${P} .ta7 .ta7sw{min-height:36px;padding:0 12px;border-color:#8F8278;color:#22191D}
${P} .ta7 .ta7lk{display:inline-flex;align-items:center;gap:4px;flex:none;font-size:.75rem;color:#62575B;background:#F3EDE4;border-radius:999px;padding:4px 10px;white-space:nowrap}
${P} .ta7 .ta7swn{font-size:.75rem;line-height:1.4;color:#62575B;margin:6px 4px 0}

/* V3.1.328 MENYU hibrid */
${P} .ta7 .h328d{position:relative;min-height:220px;border-radius:20px;overflow:hidden;padding:16px;margin:0 0 12px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;gap:6px;color:#FFFFFF;background:#22191D var(--h328i) center/cover no-repeat}
${P} .ta7 .h328d::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(34,25,29,0) 25%,rgba(34,25,29,.78) 100%)}
${P} .ta7 .h328d>*{position:relative}
${P} .ta7 .h328s{position:absolute;top:14px;left:14px;display:inline-flex;align-items:center;gap:6px;background:#FFFFFF;color:#195435;border-radius:999px;padding:5px 10px;font-size:.75rem;font-weight:700}
${P} .ta7 .h328s i{width:7px;height:7px;border-radius:50%;background:#195435}
${P} .ta7 .h328s.off{color:#62575B}${P} .ta7 .h328s.off i{background:#8F8278}
${P} .ta7 .h328h{margin:0;font-size:1.625rem;line-height:1.15;font-weight:800;color:#FFFFFF}
${P} .ta7 .h328p{margin:0;font-size:.875rem;line-height:1.4;color:#FFFFFF;opacity:.92}
${P} .ta7 .h328b{margin-top:6px;display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:#FFFFFF;color:#A02240;font:inherit;font-weight:700;font-size:.9375rem;cursor:pointer}
${P} .ta7 .h328al{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;margin:0 0 12px;padding:8px 12px;border:1px solid #E8DFD4;border-radius:16px;background:#FFFFFF;color:#195435;font:inherit;font-size:.8125rem;text-align:left;cursor:pointer}
${P} .ta7 .h328al span{color:#62575B;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
${P} .ta7 .h330c{display:grid!important;grid-template-columns:repeat(3,1fr);gap:10px!important;overflow:visible!important;margin:0 0 16px!important;padding:0!important}
${P} .ta7 .h330c .h328ci{width:auto;gap:8px}${P} .ta7 .h330c .h328cp{width:88px;height:88px;padding:4px}
${P} .ta7 .h330c .h328ci.h330f .h328cp{background:#FBEAED;border-color:#FBEAED}
${P} .ta7 .h330c .h328cn{display:flex;flex-direction:column;gap:2px}${P} .ta7 .h330c .h328cn b{font-size:.875rem;font-weight:600}${P} .ta7 .h330c .h328cn i{font-style:normal;font-size:.6875rem;color:#62575B;line-height:1.25}
${P} .ta7 .h328c{display:flex;gap:12px;overflow-x:auto;scrollbar-width:none;margin:0 -16px 14px;padding:2px 16px 4px}
${P} .ta7 .h328c::-webkit-scrollbar{display:none}
${P} .ta7 .h328ci{flex:none;width:72px;display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;padding:0;font:inherit;cursor:pointer;color:#22191D}
${P} .ta7 .h328cp{position:relative;width:68px;height:68px;border-radius:50%;padding:3px;border:2px solid #E8DFD4;background:#FFFFFF;display:grid;place-items:center;color:#A02240}
${P} .ta7 .h328ci.u .h328cp{border-color:#A02240}
${P} .ta7 .h328cp img{width:100%;height:100%;border-radius:50%;object-fit:cover}
${P} .ta7 .h328cp em{position:absolute;right:-2px;bottom:-2px;width:22px;height:22px;border-radius:50%;background:#A02240;color:#FFFFFF;display:grid;place-items:center;border:2px solid #FFFFFF}
${P} .ta7 .h328cn{font-size:.75rem;line-height:1.2;text-align:center}
${P} .ta7 .h328cn small{display:none!important}
`;
const st=document.createElement('style');st.id='ta297';st.textContent=css+css2;
const put=()=>{if(document.head.lastElementChild!==st)document.head.appendChild(st);};put();
/* V3.1.316 (sahib 2026-12-07): hər tab kökünün aşağısında «Alətlər» — taba uyğun prioritet düymələr solda, sonda «Hamısı». ?s315=0 — yox */
const TOOLS0={menu:[['cart','Səbət','#nutrition-cart'],['bag','Sifarişlərim','#profile-orders'],['heart','Sevimlilər','#fav']],
 plan:[['cal','Həftə','#compass-week'],['list','Alış siyahısı','#nutrition-shop'],['trend','Statistika','#nutrition-stats']],
 ls:[['bulb','Bilirsənmi?','#dyk'],['walk','Hərəkət planı','#chx-move'],['cal','Həftə sonu','#weekend']],
 care:[['cal','Görüşlərim','#care-inbox'],['flask','Analizlər','#care-lab'],['pkg','Müayinə paketləri','#care-ck']]};
/* V3.1.341 (sahib 2026-12-08: «birinci səhifələrdə alətlər mütləq olsun, ilk 4 sabit, hər səhifəyə uyğun prioritetlə»): hər tabda 4 alət + «Hamısı». ?s341=0 — köhnə */
/* V3.1.428 (sahib): hər tabın ilk 4 alətində Xatırlatma; çıxan alət «Hamısı»da */const TOOLS=/[?&]s341=0\b/.test(QS)?TOOLS0:{menu:[['bag','Sifarişlərim','#profile-orders'],['clock','Abunəm','#abune-balans'],['scan','FoodScan','#scan'],['bell','Xatırlatma','#rmd']],/* V3.1.422b: KAHI Shop yalnız «Hamısı»da (sahib) */
 plan:[['pen','Menyumu yaz','act:pj422self'],['cal','Həftə','#compass-week'],['list','Alış siyahısı','#nutrition-shop'],['bell','Xatırlatma','#rmd']],/* V3.1.422: «Menyumu yaz» (yeməksiz menyu) önə, Xatırlatmalar «Hamısı»da və ƏSAS zəngində */
 ls:/[?&]s477=0\b/.test(QS)?[['bulb','Bilirsənmi?','#dyk'],['walk','Hərəkət planı','#chx-move'],['cal','Həftə sonu','#weekend'],['bell','Xatırlatma','#rmd']]:[['walk','Addımlar','#steps'],['bulb','Bilirsənmi?','#dyk'],['flag','Hərəkət planı','#chx-move'],['bell','Xatırlatma','#rmd']],/* V3.1.477 ST4: Addımlar önə; Həftə sonu «Hamısı»da */
 care:[['cal','Görüşlərim','#care-inbox'],['flask','Analizlər','#care-lab'],['bell','Xatırlatma','#rmd'],['check','Həkim kodu','#profile-doctor']]};
function toolsB(cls){if(!S315)return '';const k=/ta7menu/.test(cls)?'menu':/ta7plan/.test(cls)?'plan':/ta7ls/.test(cls)?'ls':/ta7care/.test(cls)?'care':'';if(!k)return '';
 /* V3.1.332 (sahib 2026-12-08): PLANIM Alətlər digər tablar kimi — bir sıra, prioritet soldan; köhnə rəngli kartlar yalnız ?s332=0 */if(k==='plan'&&S327m&&/[?&]s332=0\b/.test(QS)){const PS=[['cal','Həftə','7 günlük menyu','#compass-week','g'],['list','Alış siyahısı','Həftənin məhsulları','#nutrition-shop','w'],['trend','Statistika','Kalori və çəki trendi','#nutrition-stats','b'],['grid','Hamısı','Bütün alətlər','#tools','l']];
  return `<section class="ta7tl c327tl" aria-label="${E(t('Alətlər'))}"><p class="c327tlh">${E(t('Alətlər'))}</p><div class="c327tg">${PS.map(([i,l,d,g,c])=>`<button class="c327tb c327-${c}" data-go="${g}"><span class="c327ti">${ic(i,22)}</span><span class="c327tn">${E(t(l))}</span><span class="c327td">${E(t(d))}</span><span class="c327ta" aria-hidden="true">›</span></button>`).join('')}</div></section>`;}
 return `<section class="ta7tl c316tl c316-${k}" aria-label="${E(t('Alətlər'))}"><p class="c316tlh">${E(t('Alətlər'))}</p><div class="c316tg">${TOOLS[k].concat([['grid','Hamısı','#tools']]).map(([i,l,g])=>`<button class="c316tb" ${g.startsWith('act:')?`data-act="${g.slice(4)}"`:`data-go="${g}"`}><span class="c316ti">${ic(i,22)}</span><span class="c316tn">${E(t(l))}</span></button>`).join('')}</div></section>`;}
const wrap=(cls,h)=>`<div class="ta7 ${cls}" data-ti-own="1">${h}${toolsB(cls)}<button class="ta7cls" data-act="ta301view" data-v="1">${ic('chev',16)}${E(t('Klassik görünüş'))}</button></div>`;
const RG=()=>`<span class="ta7rg rg196"><button class="icb50 ai5b ai196" data-go="#ai" aria-label="${E(t('AI Asistan — maketdə hazır cavablar'))}">${svg('<path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9Z"/>',20)}</button><button class="av196" data-go="#profile" aria-label="${E(t('Profilim'))}">${svg('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',19)}</button></span>`;
/* STANDART ÇƏRÇİVƏ (V3.1.298): hər tab kökü = başlıq (alt sətir + ad | dil · AI · Profil) → [axtarış] → əsas kart → bölmələr. Ölçülər: başlıq 64px, kənar boşluq #view-dən, kart radius 16 / ara 12, bölmə adı 13px. */
const head=(title,dt)=>`<header class="ta7hd"><div><p class="ta7dt">${E(dt||'\u00a0')}</p><h1>${E(title)}</h1></div>${RG()}</header>`;
const WDN=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'],MON=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const dateTxt=()=>{const d=new Date();return t(WDN[d.getDay()])+', '+d.getDate()+' '+t(MON[d.getMonth()]);};

/* ---------- ƏSAS A · Növbəti addım ---------- */
function slotMeals(ms,s){return ms.filter(m=>s.plan.includes(m.slot));}
function nextSlot(ms,ea){const n=nowM();
 for(const s of SL){const mm=slotMeals(ms,s);if(!mm.length)continue;if(mm.every(m=>ea.includes(m.key)))continue;if(n<=s.at+90||s===SL[SL.length-1])return {s,mm};}
 return null;}
function vHome(){const ds=day();if(!ds)return null;const ms=ds.ms||[],ea=eaten();const nm=(S().profile&&S().profile.name)||'';
 const nx=nextSlot(ms,ea);let card='';
 if(nx){const m=nx.mm.find(x=>!ea.includes(x.key))||nx.mm[0];const it=itemOf(m);const ph=it&&IMG(it.img);const L=nx.s.k==='l'?ls():null;
  const canOrder=it&&!m.blocked&&(nx.s.k!=='l'||(L&&L.open));
  const when=nx.s.k==='l'&&L?(L.open?t('sifariş '+(L.cutoff||'14:00')+'-dək'):LATE514(L)):hm(nx.s.at);
  const more=nx.mm.length>1?' · +'+(nx.mm.length-1)+' '+t('öyün'):'';
  card=`<section class="ta7c ta7f" aria-label="${E(t('Növbəti öyün'))}">${ph?`<img class="ta7ph" src="${ph}" alt="">`:''}<div class="ta7in">
   <p class="ta7ey" style="color:#195435">${E(nowM()>=nx.s.at-30&&nowM()<=nx.s.at+90?t('İndi'):t('Növbəti'))} · ${E(t(nx.s.lbl))}</p>
   <p class="ta7tt">${E(t(m.dish))}</p>
   <p class="ta7mt">${m.blocked?'':gq(m.kcal)+' '+E(t('kkal'))+' · '+E(t('planına uyğun'))+' · '}${E(when)}${E(more)}</p>
   ${canOrder?`<button class="ta7b" data-act="ta297order" data-id="${E(it.id)}">${ic('bag',20)}${E(t(nx.s.k==='l'?'Naharı sifariş et':'Sifariş et'))}</button>
   <div class="ta7l2"><button class="ta7l" ${nx.s.k==='l'?'data-act="ta297cat" data-v="lunch"':'data-go="#nutrition-mk"'}>${E(t('Başqa yemək seç'))}</button><span aria-hidden="true">·</span><button class="ta7l" data-act="eat" data-k="${E(m.key)}">${E(t('Artıq yedim'))}</button></div>`
   :`<button class="ta7b" data-act="eat" data-k="${E(m.key)}">${ic('check',20)}${E(t('Yedim'))}</button>
   <button class="ta7l" data-go="#nutrition-plan">${E(t('Planıma bax'))}</button>`}
  </div></section>`;}
 else card=`<section class="ta7c"><p class="ta7ey" style="color:#195435">${E(t('Bu gün'))}</p><p class="ta7tt">${E(t('Bu günün öyünləri qeyd olunub'))}</p><p class="ta7mt">${E(t('Sabahın menyusuna baxa bilərsən.'))}</p><button class="ta7b" data-go="#nutrition-mk">${E(t('Menyuya bax'))}</button></section>`;
 const tot=ms.length,dn=ms.filter(m=>ea.includes(m.key)).length,pc=tot?Math.round(dn/tot*100):0;
 const prog=`<button class="ta7c ta7tile" style="flex-direction:row;align-items:center;gap:14px;width:100%" data-go="#nutrition-plan">
  <span class="ta7ring" style="width:60px;height:60px;background:conic-gradient(#195435 0 ${pc}%,#F3EDE4 0)" aria-hidden="true"><span style="width:46px;height:46px;font-weight:700;font-size:.875rem">${dn}/${tot}</span></span>
  <span style="flex:1"><b>${dn?E(t('Bu gün'))+' '+dn+' '+E(t('öyün qeyd olunub')):E(t('Bu gün hələ öyün qeyd olunmayıb'))}</b><span class="ta7s" style="display:block">${SL.filter(s=>slotMeals(ms,s).length).map(s=>E(t(s.lbl))).join(' · ')}</span></span>${ic('chev',18)}</button>`;
 const sc=`<div class="ta7g2"><button class="ta7tile" data-go="#profile-orders"><span class="ta7ti">${ic('bag',22)}</span><b>${E(t('Sifarişlərim'))}</b></button><button class="ta7tile" data-go="#scan"><span class="ta7ti">${ic('scan',22)}</span><b>${E(t('Skan et'))}</b><span class="ta7s">${E(t('QR və ya boşqab fotosu'))}</span></button></div>`;
 return wrap('ta7home',head(nm?t('Salam')+', '+nm:t('Salam'),dateTxt())+card+prog+(S300?mvpTools():sc));}

/* ---------- ƏSAS · qonaq (planı yoxdur) — eyni çərçivə ---------- */
const busy=()=>{try{const st=S();return (st.orders||[]).some(o=>o.stage<3&&!o.demo)||(st.sub&&/^(active|paused)$/.test(st.sub.status||''));}catch(e){return true;}};
/* V3.1.303 (sahib: «ƏSAS heç nə ifadə etmir, sanki alətlər ekranıdır»): qonaq ƏSAS — həmişə şəkilli nahar kartı (bu gün yoxdursa növbəti iş günü),
   şəxsi plan dəyəri (3 göstərici), «Bu gün özün üçün» (su + nəfəs), sonra Alətlər. Söndürücü ?s303=0 → V3.1.297 qonaq kartı. */
const S303=!/[?&]s303=0\b/.test(QS);
function nextLunch(){const t0=new Date(M.TODAY()+'T12:00');for(let i=0;i<8;i++){const d=new Date(t0.getTime()+i*864e5);const k=d.toISOString().slice(0,10);
  let it=null;try{it=M.TIM&&M.TIM.pick?M.TIM.pick(k):null;}catch(e){}if(it&&IMG(it.img))return {it,i,d};}
 const f=(M.ITEMS||[]).find(x=>LUNCHC.includes(x.c)&&x.img&&IMG(x.img)&&(+x.kcal||0)>=250&&safe(x));return f?{it:f,i:-1,d:t0}:null;}
function vGuest(){const nm=(S().profile&&S().profile.name)||'';
 if(!S303){let it=null;try{it=M.TIM&&M.TIM.pick?M.TIM.pick(M.TODAY()):null;}catch(e){}
  const L=ls();const ph=it&&IMG(it.img);
  const card=`<section class="ta7c ta7f">${ph?`<img class="ta7ph" src="${ph}" alt="">`:''}<div class="ta7in"><p class="ta7ey" style="color:#195435">${E(t('Bu gün nahar KAHI mətbəxindən'))}</p><p class="ta7tt">${it?E(t(it.n)):E(t('Bu günün naharı'))}</p>
   <p class="ta7mt">${it?gq(it.kcal)+' '+E(t('kkal'))+' · ':''}${E(L?(L.open?t('sifariş '+(L.cutoff||'14:00')+'-dək'):LATE514(L)):'')}</p>
   <button class="ta7b" data-go="#nutrition-mk">${E(t('Naharı seç'))}</button><button class="ta7l" data-go="#nutrition-goal">${E(t('Şəxsi plan qur · 5 sual, pulsuz'))}</button></div></section>`;
  return wrap('ta7home',head(nm?t('Salam')+', '+nm:t('Salam'),dateTxt())+card+mvpTools());}
 const nl=nextLunch();const L=ls();const it=nl&&nl.it;const ph=it&&IMG(it.img);
 const today=nl&&nl.i===0&&L&&L.open;
 const ey=!nl?t('KAHI mətbəxi'):today?t('Bu günün naharı'):nl.i===0?t('Bu günün naharı'):nl.i===1?t('Sabahın naharı'):nl.i>1?t(WDN[nl.d.getDay()])+' · '+t('nahar'):t('Nahar menyusundan');
 const mt=today?t('sifariş '+(L.cutoff||'14:00')+'-dək'):t('əvvəlcədən sifariş et');
 const card=`<section class="ta7c ta7f" aria-label="${E(t('Nahar'))}">${ph?`<button class="ta7nm" data-go="#nutrition-meal-${E(it.id)}" style="display:block;width:100%" tabindex="-1" aria-hidden="true"><img class="ta7ph" src="${ph}" alt=""></button>`:''}<div class="ta7in">
  <p class="ta7ey" style="color:#195435">${E(ey)}</p><p class="ta7tt">${it?E(t(it.n)):E(t('Nahar menyusu'))}</p>
  <p class="ta7mt">${it?gq(it.kcal)+' '+E(t('kkal'))+' · ':''}${E(mt)}</p>
  <button class="ta7b" data-go="#nutrition-mk">${E(t('Naharı seç'))}</button></div></section>`;
 const plan=`<section class="ta7c ta7pv"><p class="ta7ey" style="color:#195435">${E(t('Şəxsi plan · pulsuz'))}</p><p class="ta7tt" style="margin:2px 0 8px">${E(t('Sənə nə qədər lazımdır?'))}</p>
  <div class="ta7pv3"><span><b>${E(t('Kalori'))}</b><small>${E(t('gündəlik'))}</small></span><span><b>${E(t('Zülal'))}</b><small>${E(t('qram'))}</small></span><span><b>${E(t('Su'))}</b><small>${E(t('stəkan'))}</small></span></div>
  <button class="ta7o ta7pvb" data-go="#nutrition-goal">${E(t('5 sual · 3 dəqiqə'))}${ic('chev',18)}</button></section>`;
 const k=M.TODAY(),lg=(M.logOf?M.logOf(k):(S().log||{})[k])||{};const w=lg.water||0,wt=(S().profile&&S().profile.water)||8;
 const me=`<p class="ta7sec">${E(t('Bu gün özün üçün'))}</p><div class="ta7g2">
  <div class="ta7tile" style="cursor:default"><span class="ta7ti" style="color:#2C6E8F">${ic('drop',22)}</span><b>${E(t('Su'))} · ${w} / ${wt}</b><button class="ta7o" data-act="water" data-d="1" aria-label="${E(t('Bir stəkan su əlavə et'))}">${ic('plus',16)}1</button></div>
  <button class="ta7tile" data-go="#compass-breath"><span class="ta7ti" style="color:#6B5689">${ic('moon',22)}</span><b>${E(t('Nəfəs'))}</b><span class="ta7s">${E(t('2 dəqiqə sakitlik'))}</span></button></div>`;
 return wrap('ta7home',head(nm?t('Salam')+', '+nm:t('Salam'),dateTxt())+card+plan+me+mvpTools());}

/* V3.1.300 (sahib: «Alətlər kartındakı MVP-lər əsas ekranda, digərləri Hamısı altında»; reyestr T3). Söndürücü ?s300=0 → köhnə plitələr */
const S300=!/[?&]s300=0\b/.test(QS);
function mvpTools(){/* V3.1.308: yığcam — 4 alət bir sırada, «Hamısı» başlıqda (sahib: «minimalist») */
 const actO=()=>{try{return (S().orders||[]).filter(o=>o.stage<3).length;}catch(e){return 0;}};
 const it=(at,ic0,n,bd)=>`<button class="ta7tk" ${at}><span class="ta7tki">${ic(ic0,22)}${bd?`<span class="ta7bd">${bd} ${E(t('aktiv'))}</span>`:''}</span><span class="ta7tkn">${E(t(n))}</span></button>`;
 return `<div class="ta7tkh"><p class="ta7sec" style="margin:0">${E(t('Alətlər'))}</p><button class="ta7tka" data-go="#tools">${E(t('Hamısı'))}${ic('chev',16)}</button></div><div class="ta7tkg">
  ${it('data-go="#profile-orders"','bag','Sifarişlər',actO())}${it('data-go="#scan"','scan','Skan et')}${it('data-go="#rmd"','bell','Xatırlatma')}${it('data-act="s231contact"','phone','Əlaqə')}</div>
  <button class="ta7rs" data-act="s252rs">${ic('list',14)}${E(t('Demo sıfırla'))}</button>`;}
/* ---------- MENYU A · Vitrin ---------- */
const LUNCHC=['Bowllar','Salatlar','İsti yeməklər','Diet yeməklər'];
/* V3.1.315b (sahib 2026-12-07: «bunu qaldır» → bütün blok): «Bu günün sağlam naharı» karuseli MENYU-dan götürüldü; ?s315=0 köhnə karusel.
   V3.1.315 (sahib 2026-12-07: «səliqəli, aydın, vizual; KAHI-da olmayan şəkli qaldır»): karuseldə yalnız KAHI studiya fotoları (krem fon, qızılı haşiyəli boşqab).
   Söndürücü ?s315=0 — köhnə karusel. */
const S315=!/[?&]s315=0\b/.test(QS);
const KPH=new Set(['b_chicken.webp','b_falafel.webp','b_teriyaki.webp','b_salmon.webp','b_roastbeef.webp','caesar.webp','s_shrimp_caesar.webp','s_quinoa_salmon.webp','s_shrimp_mango.webp','s_thai.webp','m_grillchicken.webp']);
function carCard(it){const ph=IMG(it.img);const tg=(it.tags||[])[0];const pr=+it.pr||0;
 return `<div class="ta7cd c315"><button class="ta7nm c315ph" data-go="#nutrition-meal-${E(it.id)}" tabindex="-1" aria-hidden="true"><img src="${ph}" alt="" loading="lazy">${tg?`<span class="c315tg">${E(t(tg))}</span>`:''}</button>
 <div class="c315b"><button class="ta7nm" data-go="#nutrition-meal-${E(it.id)}"><b>${E(t(it.n))}</b><span class="c315m">${gq(it.kcal)} ${E(t('kkal'))}${pr?` · ${E(t(Math.round(pr)+' q zülal'))}`:''}</span></button>
 <button class="ta7pl c315pl" data-act="add" data-id="${E(it.id)}" aria-label="${E(t('Səbətə at'))}: ${E(t(it.n))}">${ic('plus',20)}</button></div></div>`;}
const safe=it=>{try{return !(M.conflicts(it)||[]).length;}catch(e){return true;}};
const CHIPS=[['Nahar','lunch','b_chicken.webp'],['Səhər yeməyi','morning','d_pancake_diet.webp'],['Şam yeməyi','dinner','m_grillchicken.webp'],['Hazır yeməklər','ready','pe_club.webp'],['Ev yeməyi','home','dolma.webp'],['Uşaq menyusu','kids','wr_chicken.webp']];
function dishCard(it){const ph=IMG(it.img);return `<div class="ta7cd"><button class="ta7nm" data-go="#nutrition-meal-${E(it.id)}" style="display:block;width:100%" tabindex="-1" aria-hidden="true"><img src="${ph}" alt=""></button>
 <div class="ta7cdf"><button class="ta7nm" data-go="#nutrition-meal-${E(it.id)}"><b>${E(t(it.n))}</b><span class="ta7s">${gq(it.kcal)} ${E(t('kkal'))}</span></button>
 <button class="ta7pl" data-act="add" data-id="${E(it.id)}" aria-label="${E(t('Səbətə at'))}: ${E(t(it.n))}">${ic('plus',20)}</button></div></div>`;}
function dishRow(it){const ph=IMG(it.img);return `<div class="ta7row"><button class="ta7nm" data-go="#nutrition-meal-${E(it.id)}" style="flex:none" tabindex="-1" aria-hidden="true"><img class="ta7th" src="${ph}" alt=""></button>
 <button class="ta7nm" data-go="#nutrition-meal-${E(it.id)}"><b>${E(t(it.n))}</b><span class="ta7s">${gq(it.kcal)} ${E(t('kkal'))} · ${E(t(it.c))}</span></button>
 <button class="ta7pl" data-act="add" data-id="${E(it.id)}" aria-label="${E(t('Səbətə at'))}: ${E(t(it.n))}">${ic('plus',20)}</button></div>`;}
/* V3.1.316 (sahib 2026-12-07): MENYU yuxarısı — «Bütün menyu» + bölmə çipləri (klassik görünüşdəki kimi); nahar düyməsi yerinə
   LançBox variant kartları (Ətli · Toyuqlu · Balıqlı · Endirimli); «Bütün naharlar» siyahısı götürüldü. Söndürücü ?s315=0. */
function meals319(){const T=[['Səhər','morning','bf_avoomelette.webp'],['Nahar','lunch','m_grillchicken.webp'],['Şam','home','m_dorado.webp']];
 return `<div class="m319"><div class="m319g">${T.map(([l,v,im])=>`<button type="button" class="m319t" data-act="ta297cat" data-v="${v}">${IMG(im)?`<img src="${IMG(im)}" alt="" loading="lazy">`:''}<span>${E(t(l))}</span></button>`).join('')}</div><button type="button" class="m319a" data-act="ta297cat" data-v="menu">${E(t('Bütün menyu'))} ${ic('chev',16)}</button></div>`;}
function navB(){return `<nav class="s234ch c316nav ta7nav" aria-label="${E(t('Menyu bölmələri'))}"><button class="btn s234all" type="button" data-act="ta297cat" data-v="menu">${ic('list',20)} ${E(t('Bütün menyu'))}</button><div class="s234cs">${[['home','HomeStyle'],['lunch','Nahar · LançBox'],['bakery','Desert və çörək'],['fav','Sevimlilər']].map(([v,l])=>`<button class="chip" type="button" data-act="ta297cat" data-v="${v}">${E(t(l))}</button>`).join('')}</div></nav>`;}
/* V3.1.514 CL P1-F3: LançBox kartlarında (boş səbət «Tez başla» və s.) MENYU ilə eyni onlayn qiymət — M.KIT27.lbPr (12,60 / 15,30 / 18,00). ?s514=0 köhnə */
const PR514=pr=>{if(/[?&]s514=0\b/.test(QS))return pr+' ₼';try{const v=M.KIT27&&M.KIT27.lbPr?M.KIT27.lbPr(pr,{}):pr;return (+v).toFixed(2).replace('.',',')+' ₼';}catch(e){return pr+' ₼';}};
const LBV=[['E','Ətli','b_roastbeef.webp',17],['T','Toyuqlu','b_chicken.webp',14],['B','Balıqlı','b_salmon.webp',20]];
/* V3.1.318 (sahib 2026-12-07, şəkil): Nahar bölməsi «KAHI Mətbəxi» kimi tünd kart — 3 boşqab, canlı vaxt nişanı, variant düymələri (Ətli · Toyuqlu · Balıqlı), ağ CTA + «Endirimli təkliflər». ?s318=0 → 2×2 kartlar */
const S319=!/[?&]s319=0\b/.test(QS);/* V3.1.319 (sahib 2026-12-07, nümunə «KAHI Kitchen»): MENYU böyük başlıq, çiplərin yerinə Səhər·Nahar·Şam foto plitələri; PLANIM paket loqoları */
const S318=!/[?&]s318=0\b/.test(QS);const S325c=!/[?&]s325=0\b/.test(QS);/* V3.1.325 (sahib «bu kartı diqqət çəkən edək»): LançBox variantları öz fotosu ilə plitə, kart ağ + kölgə; ?s325=0 → köhnə */
function lbDark(L){const op=LBOP514(L);const sub=op?t('sifariş '+LBC331()+'-dək'):LATE514(L);
 return `<section class="c318 s231keep${S325c?' c325':''}" aria-label="${E(t('Nahar'))}"><div class="c318p" aria-hidden="true">${LBV.map(([k,l,im],i)=>`<img src="${IMG(im)}" alt="" style="--i:${i}">`).join('')}</div>
 <span class="c318l${op?'':' off'}"><i></i>${E(t('Nahar'))} · ${E(sub)}</span><p class="c318e">LançBox</p><h2 class="c318h" data-tr="t1">${E(t('Bu günün naharı'))}</h2>
 <p class="c318d">${E(t('Ətli, toyuqlu və ya balıqlı — bir qutuda tam nahar.'))}</p>
 <div class="c318v${S325c?' c325v':''}">${LBV.map(([k,l,im,pr])=>`<button data-act="ta316lb" data-v="${k}">${S325c&&IMG(im)?`<span class="c325w"><img class="c325i" src="${IMG(im)}" alt="" loading="lazy"></span>`:''}<b>${E(t(l))}</b><small>${PR514(pr)}</small></button>`).join('')}</div>
 <button class="c318c" data-act="ta297cat" data-v="lunch">${E(op?t('Naharı seç'):NEXT514(L))} ${ic('chev',16)}</button><button class="c318s" data-go="#kitchen-deals">% ${E(t('Endirimli təkliflər'))} ${ic('chev',14)}</button></section>`;}
/* V3.1.327 (sahib: «iki hissə çox oxşardır — Bu günün naharı tamamilə fərqli olmalıdır»): LançBox — menyu lövhəsi: dairəvi boşqab fotosu, tərkib, qiymət sağda, sətir-sətir. ?s326=0 → V3.1.325 */
const S327m=S325c&&!/[?&]s326=0\b/.test(QS);
const LBD327={E:'Mal əti · tərəvəz · qarnir',T:'Toyuq file · tərəvəz · qarnir',B:'Qızılbalıq · qara düyü · tərəvəz'};
/* V3.1.514 T3 LB: «Tez başla» kartında da günün naharının adı (M.LUNCH514 — Mətbəx və LançBox ilə eyni; əvvəl sabit «Qızılbalıq…») */
const T3q=!/[?&]s514=0\b/.test(QS);const LBD514=k=>{try{const n=T3q&&M.LUNCH514&&M.LUNCH514.name(k);if(n)return n;}catch(e){}return LBD327[k]||'';};
function lb327(L){const op=LBOP514(L);const sub=op?t('sifariş '+LBC331()+'-dək'):LATE514(L);
 return `<section class="c327 s231keep" aria-label="${E(t('Nahar'))}"><div class="c327t"><div><p class="c327e">LançBox · ${E(t('Nahar'))}${T3q?' · '+E(t(/[?&]s525=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})())?'yalnız götürmə':'götürmə və ya çatdırılma'))/* V3.1.514 T3 LB · V3.1.525 AU1-a */:''}</p><h2 class="c327h" data-tr="t1">${E(t(op||!S514a?'Bu günün naharı':'Nahar menyusu'))}</h2></div><span class="c327l${op?'':' off'}"><i></i>${E(sub)}</span></div>
 <ol class="c327v">${LBV.map(([k,l,im,pr],i)=>`<li><button data-act="ta316lb" data-v="${k}"><span class="c327n">0${i+1}</span>${IMG(im)?`<img src="${IMG(im)}" alt="" loading="lazy">`:''}<span class="c327x"><b>${E(t(l))}</b><small>${E(t(LBD514(k)))}</small></span><span class="c327p">${PR514(pr)}</span></button></li>`).join('')}</ol>
 <div class="c327a"><button class="c327c" data-act="ta297cat" data-v="lunch">${E(op?t('Naharı seç'):NEXT514(L))} ${ic('chev',16)}</button><button class="c327s" data-go="#kitchen-deals">% ${E(t('Endirimli təkliflər'))}</button></div></section>`;}
function lbCards(L){if(S327m)return lb327(L);if(S318)return lbDark(L);const op=LBOP514(L);const sub=op?t('sifariş '+LBC331()+'-dək'):LATE514(L);
 return `<section class="c316" aria-label="${E(t('Nahar'))}"><div class="c316h"><b>${E(t('Nahar'))}</b><span class="${op?'ok':''}">${ic('clock',14)}${E(sub)}</span></div><div class="c316g">${LBV.map(([k,l,im,pr])=>`<button class="c316c" data-act="ta316lb" data-v="${k}"><img src="${IMG(im)}" alt="" loading="lazy"><span class="c316t"><b>${E(t(l))}</b><small>${PR514(pr)}</small></span></button>`).join('')}<button class="c316c c316d" data-go="#kitchen-deals"><span class="c316pc" aria-hidden="true">%</span><span class="c316t"><b>${E(t('Endirimli'))}</b><small>${E(t('Həftənin təklifləri'))}</small></span></button></div></section>`;}
/* V3.1.328 MENYU hibrid Faza 1 (sahib təsdiqi 2026-12-07: «Hibrid»; docs/menu-concept/04 + 05): qapı səhnəsi · qoruma zolağı · «Axtar və ya soruş» · kolleksiya dairələri. ?s328=0 köhnə */
const S328=!/[?&]s328=0\b/.test(QS);
function door328(L,car){const im=(car&&car[0]&&IMG(car[0].img))||IMG('b_chicken.webp');const op=!!(L&&L.open);
 const st=op?t('Açıqdır')+' · '+t('nahar')+' '+(L.cutoff||'14:00')+t('-dək'):t('Bu günün sifarişi bağlanıb · sabah üçün seç');
 const al=((S().profile||{}).allergies||[]);
 return `<section class="ta7x h328d"${im?` style="--h328i:url('${im}')"`:''}><span class="h328s${op?'':' off'}"><i></i>${E(st)}</span><h2 class="h328h">${E(t('KAHI-ya xoş gəldin.'))}</h2><p class="h328p">${E(t('Hər gün sağlam və dadlı — KAHI mətbəxindən süfrənizə.'))}</p><button class="h328b" data-act="ta297cat" data-v="menu">${E(t('Mətbəxə gir'))}${ic('chev',16)}</button></section>`
 +(al.length?`<button class="ta7x h328al" data-go="#profile-prefs" aria-label="${E(t('Allergiya qoruması'))}">${svg('<path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="m9 12 2 2 4-4"/>',18)}<b>${E(t('Qoruma aktivdir'))}</b><span>· ${E(al.slice(0,3).map(x=>t(x)).join(' · '))}${al.length>3?' +'+(al.length-3):''}</span></button>`:'');}
/* V3.1.330 (sahib): kolleksiya sırası — yalnız aşağıda təkrarlanmayan 3 kolleksiya (Səhər/Nahar/Şam plitələri, «Bütün menyu», HomeStyle kartı artıq aşağıdadır). Böyük, bərabər enli, qısa izahlı. ?s330=0 köhnə 7 dairə */
const S330c=!/[?&]s330=0\b/.test(QS);
function circ330(){const C=[['Sənə uyğun','planına və allergiyana görə','go','#kitchen-today','b_chicken.webp','u'],['Desert','şəkərsiz, yüngül','cat','bakery','d_cheesecake.webp'],['Sevimlilər','yadda saxladıqların','cat','fav','']];
 return `<nav class="ta7x h328c h330c" aria-label="${E(t('Kolleksiyalar'))}">${C.map(([l,h,k,v,im,u])=>`<button class="h328ci${u?' u':''}${im?'':' h330f'}" ${k==='go'?`data-go="${v}"`:`data-act="ta297cat" data-v="${v}"`}><span class="h328cp">${IMG(im)?`<img src="${IMG(im)}" alt="" loading="lazy">`:ic('heart',30)}${u?`<em>${ic('check',12)}</em>`:''}</span><span class="h328cn"><b>${E(t(l))}</b><i>${E(t(h))}</i></span></button>`).join('')}</nav>`;}
function circ328(){const C=[['Sənə uyğun','go','#kitchen-today','b_chicken.webp','u'],['Bütün menyu','cat','menu','m_grillchicken.webp'],['Səhər','cat','morning','d_pancake_diet.webp'],['Nahar','cat','lunch','pe_club.webp'],['HomeStyle','cat','home','dolma.webp'],['Desert','cat','bakery','d_cheesecake.webp'],['Sevimlilər','cat','fav','']];
 return `<nav class="ta7x h328c" aria-label="${E(t('Kolleksiyalar'))}">${C.map(([l,k,v,im,u])=>`<button class="h328ci${u?' u':''}" ${k==='go'?`data-go="${v}"`:`data-act="ta297cat" data-v="${v}"`}><span class="h328cp">${IMG(im)?`<img src="${IMG(im)}" alt="" loading="lazy">`:ic('heart',24)}${u?`<em>${ic('check',12)}</em>`:''}</span><span class="h328cn">${E(t(l))}</span></button>`).join('')}</nav>`;}
function vMenu(){const its=(M.ITEMS||[]).filter(it=>LUNCHC.includes(it.c)&&(+it.kcal||0)>=250&&!/\(BL\)/.test(it.n)&&it.img&&IMG(it.img)&&safe(it));
 let top=null;try{top=M.TIM&&M.TIM.pick?M.TIM.pick(M.TODAY()):null;}catch(e){}
 const ord=top&&its.find(x=>x.id===top.id)?[top].concat(its.filter(x=>x.id!==top.id)):its;
 const seen=new Set();const car=S315?ord.filter(x=>KPH.has(x.img)&&!seen.has(x.img)&&seen.add(x.img)).slice(0,6):ord.slice(0,5),rest=ord.slice(5,11);const n=M.cartCount?M.cartCount():0;const L=ls();
 const lab=L?(L.open?t('Bu günün naharı')+' · '+t('sifariş '+(L.cutoff||'14:00')+'-dək'):t('Nahar menyusu')+' · '+LATE514(L)):t('Bu günün naharı');
 const hd=(S319?head(t('Menyu'),(/[?&]s52[57]=0\b/.test(QS)?'KAHI Kitchen':t('KAHI Mətbəxi'))/* V3.1.527 NAME-1: AZ-da «KAHI Kitchen» yox */).replace('class="ta7hd"','class="ta7hd ta7nh"'):head(t('Menyu'),(/[?&]s52[57]=0\b/.test(QS)?'KAHI Kitchen':t('KAHI Mətbəxi'))/* V3.1.527 NAME-1: AZ-da «KAHI Kitchen» yox */))+(S328?door328(L,car):`<div class="ta7mi${S319?' ta7m319':''}"><b data-tr="t1">${E(t('Hər gün sağlam və dadlı.'))}</b><span>${E(t('KAHI mətbəxindən süfrənizə.'))}</span></div>`);
 return wrap('ta7menu',hd+`<div class="ta7sr" style="display:flex;gap:8px;margin:0 0 12px"><label class="ta7qw"><span class="sr">${E(t('Yemək axtar'))}</span>${ic('search',18)}<input id="ta7q" class="ta7q" type="search" autocomplete="off" placeholder="${E(t(S328?'Axtar və ya soruş':'Yemək axtar'))}"></label><button class="ta7o" style="min-height:46px;border-radius:16px" data-go="#nutrition-cart" aria-label="${E(t('Səbət'))}: ${n}">${ic('cart',18)}${n}</button></div>
  ${S328?(S330c?circ330():circ328()):S319?'':S315?navB():`<nav class="ta7chips" aria-label="${E(t('Kateqoriyalar'))}">${CHIPS.map(([l,h,im])=>`<button class="ta7chip${IMG(im)?' ta7chi':''}" data-act="ta297cat" data-v="${h}">${IMG(im)?`<img src="${IMG(im)}" alt="">`:''}${E(t(l))}</button>`).join('')}</nav>`}
  <div id="ta7res" class="ta7res" hidden></div><div id="ta7main" class="ta7mainb">${S315?lbCards(L)+(S319?meals319():''):L&&L.open?`<button class="ta7b ta7lunch" data-act="ta297cat" data-v="lunch">${ic('cart',18)} ${E(t('Nahar sifariş et'))} · ${E(t('sifariş '+(L.cutoff||'14:00')+'-dək'))}</button>`:`<button class="ta7o ta7lunch" data-act="ta297cat" data-v="lunch">${E(t('Sabah üçün nahar seç'))}${ic('chev',18)}</button>`}${S315?'':`<div class="ta7mi ta7mh"><b>${E(t('Bu günün sağlam naharı'))}</b><span>${E(t('Günlük menyumuzu kəşf edin.'))}</span></div><div class="ta7car">${car.map(dishCard).join('')}</div>`}${(()=>{try{return M.MN255&&M.MN255.on()?`<div class="ta7x ta7mn">${M.MN255.menuSec()}</div>`:'';}catch(e){return '';}})()}
  ${S315?'':`<p class="ta7sec">${E(t('Bütün naharlar'))}</p><section class="ta7c" style="padding-top:4px;padding-bottom:4px">${rest.map(dishRow).join('')}</section>`}
  ${S325c?'':`<button class="ta7more" data-act="ta297full" data-v="menu">${E(t('Bütün menyu'))}${ic('chev',18)}</button>`}</div>`);}

/* ---------- PLANIM A · Halqa + siyahı ---------- */
function vPlan(){const ds=day();if(!ds)return null;const ms=ds.ms||[],ea=eaten();
 const tg=M.target?M.target():null,nd=M.needOf?M.needOf():{};const kc=Math.round(ds.kc||0);
 const k=M.TODAY(),lg=(M.logOf?M.logOf(k):(S().log||{})[k])||{};const w=lg.water||0,wt=(S().profile&&S().profile.water)||8;
 const left=tg?Math.round(tg-kc):null,pc=tg?Math.max(0,Math.min(100,Math.round(kc/tg*100))):0;
 const pp=nd&&nd.p?Math.min(100,Math.round((ds.pr||0)/nd.p*100)):0;
 const ring=`<section class="ta7c" style="display:flex;gap:16px;align-items:center">
  <span class="ta7ring" style="width:108px;height:108px;background:conic-gradient(#4F6A1E 0 ${pc}%,#F3EDE4 0)"><span style="width:86px;height:86px"><span><b style="font-size:1.25rem;display:block">${left==null?'—':nf(Math.abs(left))}</b><span class="ta7s">${E(left!=null&&left<0?t('kkal artıq'):t('kkal qalıb'))}</span></span></span></span>
  <div style="flex:1;min-width:0"><span class="ta7s">${E(t('Zülal'))} · ${gq(ds.pr||0)}${nd&&nd.p?' / '+gq(nd.p):''} ${E(t('q'))}</span><div class="ta7bar"><i style="width:${pp}%;background:#4F6A1E"></i></div>
  <span class="ta7s">${E(t('Su'))} · ${w} / ${wt} ${E(t('stəkan'))}</span><div class="ta7bar" style="margin-bottom:0"><i style="width:${Math.min(100,Math.round(w/wt*100))}%;background:#2C6E8F"></i></div></div></section>`;
 const n=nowM();let cur=null;for(const s of SL){if(slotMeals(ms,s).some(m=>!ea.includes(m.key))&&n<=s.at+90){cur=s.k;break;}}
 /* V3.1.326 (sahib: «bəzi məhsulların şəkli yoxdur»): menyuda olmayan ara öyünlər (meyvə, çörək, peçenye) üçün illüstrasiya; yemək tapılmayanda «Dəyiş» ikonu */
const ART326=(()=>{const W=(bg,b)=>'data:image/svg+xml;utf8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 52 52"><rect width="52" height="52" rx="12" fill="${bg}"/>${b}</svg>`);
 const leaf='<path d="M27 15c3-5 8-6 11-5-1 4-5 7-11 5z" fill="#4F6A1E"/><path d="M26 19c0-3 0-5 1-7" stroke="#5B3A21" stroke-width="2" stroke-linecap="round" fill="none"/>';
 const apple=c=>W('#FBF0E6',`<path d="M26 19c-4-3-12-2-13 6-1 8 5 16 9 16 2 0 3-1 4-1s2 1 4 1c4 0 10-8 9-16-1-8-9-9-13-6z" fill="${c}"/><ellipse cx="20" cy="26" rx="2.5" ry="4" fill="#fff" opacity=".35"/>`+leaf);
 return {
 ra:apple('#B3261E'),ga:apple('#7BA23F'),
 pear:W('#F3EDE4','<path d="M26 16c-3 0-4 4-4 7 0 3-6 5-6 11 0 5 4 8 10 8s10-3 10-8c0-6-6-8-6-11 0-3-1-7-4-7z" fill="#B9B23A"/><ellipse cx="21" cy="33" rx="2.5" ry="4" fill="#fff" opacity=".35"/>'+leaf),
 banana:W('#FFF2DE','<path d="M13 22c2 12 13 19 26 15 2-1 1-3-1-3-10 1-17-4-20-13-1-2-5-2-5 1z" fill="#F2C230"/><path d="M15 24c4 8 11 12 21 11" stroke="#C99A12" stroke-width="1.5" fill="none"/><path d="M12 20l3 1" stroke="#5B3A21" stroke-width="3" stroke-linecap="round"/>'),
 kiwi:W('#E8F1E4','<circle cx="26" cy="26" r="13" fill="#8A6A3A"/><circle cx="26" cy="26" r="11" fill="#7DB33A"/><circle cx="26" cy="26" r="4" fill="#E9F0C8"/>'+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<circle cx="${(26+Math.cos(a)*6.5).toFixed(1)}" cy="${(26+Math.sin(a)*6.5).toFixed(1)}" r="1" fill="#22191D"/>`;}).join('')),
 mand:W('#FBF0E6','<circle cx="26" cy="28" r="12" fill="#E8812A"/><circle cx="22" cy="24" r="2" fill="#fff" opacity=".35"/><path d="M26 16c2-3 6-4 8-3-1 3-4 5-8 3z" fill="#4F6A1E"/>'),
 straw:W('#FDECEA','<path d="M16 21c0-3 20-3 20 0 0 8-5 17-10 18-5-1-10-10-10-18z" fill="#D2353A"/><path d="M17 20c3 1 5-3 9 0 4-3 6 1 9 0-2-3-6-5-9-5s-7 2-9 5z" fill="#4F6A1E"/>'+[[21,25],[26,24],[31,25],[23,30],[29,30],[26,35]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx=".8" ry="1.2" fill="#FFE08A"/>`).join('')),
 bread:W('#F6E6DA','<path d="M13 22c0-6 6-8 13-8s13 2 13 8c0 2-1 3-3 3v13H16V25c-2 0-3-1-3-3z" fill="#C98B4F"/><path d="M17 25v-1c0-4 4-6 9-6s9 2 9 6v1" stroke="#E9C89A" stroke-width="2" fill="none"/>'),
 cookie:W('#F6E6DA','<circle cx="26" cy="26" r="12" fill="#C98B4F"/>'+[[21,22],[29,21],[24,29],[31,29],[27,33]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="#5B3A21"/>`).join('')),
 nut:W('#F3EDE4','<ellipse cx="22" cy="27" rx="6" ry="9" fill="#B07A45" transform="rotate(-20 22 27)"/><ellipse cx="31" cy="26" rx="6" ry="9" fill="#9A6634" transform="rotate(15 31 26)"/>'),
 milk:W('#E7EEF6','<path d="M20 14h12v5l3 5v15H17V24l3-5z" fill="#fff" stroke="#2C4F73" stroke-width="1.6"/><path d="M17 29h18v10H17z" fill="#2C4F73" opacity=".15"/>'),
 swap:W('#F3EDE4','<path d="M17 21h17l-4-4M35 31H18l4 4" stroke="#62575B" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'),
 any:W('#E8F1E4','<circle cx="26" cy="28" r="11" fill="#fff" stroke="#195435" stroke-width="1.8"/><path d="M19 27h14" stroke="#195435" stroke-width="1.8" stroke-linecap="round"/><path d="M30 13l-4 9M34 15l-6 8" stroke="#195435" stroke-width="1.6" stroke-linecap="round"/>')};})();
const art326=m=>{const d=String(m&&m.dish||'').toLowerCase();if(!d||m.none||/tapılmadı/.test(d))return ART326.swap;
 if(/qırmızı alma|alma$|^alma/.test(d))return /yaşıl/.test(d)?ART326.ga:ART326.ra;if(/yaşıl alma/.test(d))return ART326.ga;
 const R=[[/armud/,'pear'],[/banan/,'banana'],[/kivi/,'kiwi'],[/mandarin|portağal/,'mand'],[/çiyələk|moruq|giləmeyvə/,'straw'],[/çörə|tost|lavaş/,'bread'],[/kurabiy|peçenye|muffin|bar\b|granola/,'cookie'],[/badam|qoz|fındıq|tum/,'nut'],[/kefir|yoqurt|süd|ayran/,'milk']];
 for(const [re,k] of R)if(re.test(d))return ART326[k];return ART326.any;};
/* V3.1.327 (sahib: «sifarişçi dəyişə bilsin, vaxt keçibsə yox»): öyün vaxtından 2 saat əvvələdək «Dəyiş», sonra «Bağlanıb». Yeyilmiş öyündə düymə yoxdur. */
 const sw327=(s,m)=>{const cut=s.at-120;const k=String(m.key||'').replace(':','_');if(!k)return '';
  return n<cut?`<button class="ta7o ta7sw" data-go="#nutrition-swap-${E(k)}" aria-label="${E(t('Yeməyi dəyiş'))}: ${E(t(m.dish))}">${E(t('Dəyiş'))}</button>`
   :`<span class="ta7lk" title="${E(t('Dəyişmək vaxtı keçib'))}">${ic('lock',13)}${E(t('Bağlanıb'))}</span>`;};
 /* V3.1.495 (A1-6): bu günün naharı artıq KAHI-dan gəlirsə (abunə və ya sifariş) — nahar yerində onu göstər, «Sifariş et» yox */
  const KL=(()=>{try{const L=M.NC4&&M.NC4.lunch&&M.NC4.lunch((new Date().getDay()+6)%7);if(L&&L.n)return {n:L.n,ph:IMG(L.f),tag:t('Abunə naharın')+(L.st?' · '+t(L.st)+' · DEMO':'')};
   const T=M.TODAY();const o=(M.ST.orders||[]).find(o=>o&&!o.cancelled&&!o.done&&String((o.when&&o.when.d)||o.at||'').slice(0,10)===T);const i0=o&&(o.items||[]).find(i=>i&&M.BYID[i.id]);if(i0){const b=M.BYID[i0.id];return {n:b.n,ph:IMG(b.img),tag:t('Sifarişin')};}}catch(e){}return null;})();
 const rows=SL.map(s=>slotMeals(ms,s).map(m=>{const it=itemOf(m),on=ea.includes(m.key),ph=(it&&IMG(it.img))||(S325c?art326(m):'');const nowr=s.k===cur&&!on;
  const L=s.k==='l'?ls():null;const ord=nowr&&it&&!m.blocked&&(s.k!=='l'||(L&&L.open&&!KL));
  return `<div class="ta7row${nowr?' ta7now':''}"><button class="ta7ok" data-act="eat" data-k="${E(m.key)}" aria-pressed="${on}" aria-label="${E(t('Yedim'))}: ${E(t(m.dish))}">${on?ic('check',18):''}</button>
  ${ph?`<img class="ta7th" src="${ph}" alt="">`:`<span class="ta7th" aria-hidden="true"></span>`}
  <button class="ta7nm"${it?` data-go="#nutrition-meal-${E(it.id)}"`:''}><b>${E(t(m.dish))}</b><span class="ta7s">${hm(s.at)} · ${E(t(s.lbl))}${m.blocked?'':' · '+gq(m.kcal)+' '+E(t('kkal'))+E(por(m,it))}${nowr?' · '+E(t('indi')):''}</span></button>
  ${ord?`<button class="ta7o" data-act="ta297order" data-id="${E(it.id)}">${E(t('Sifariş'))}</button>`:(S327m&&!on?sw327(s,m):'')}</div>`;}).join('')).join('');
 /* V3.1.326 (sahib: «plana bağlı detallar yalnız PLANIM-də olsun, amma fərqli dizaynda»): Növbəti öyün foto kartı + foto addımlı Günün ritmi + öyün icrası. ?s325=0 köhnə */
 let top='';if(S325c){const tot=ms.length,dn=ms.filter(m=>ea.includes(m.key)).length;
  const ring2=ring.replace('<span class="ta7s">'+E(t('Su')),`<span class="ta7s">${E(t('Öyünlər'))} · ${dn} / ${tot}</span><div class="ta7bar"><i style="width:${tot?Math.round(dn/tot*100):0}%;background:#195435"></i></div><span class="ta7s">`+E(t('Su')));
  const ns=SL.find(x=>x.k===cur);const nm=ns&&slotMeals(ms,ns).find(m=>!ea.includes(m.key));
  let hero='';if(nm&&ns.k==='l'&&KL){hero=`<section class="ta7nx"><div class="ta7nxp">${KL.ph?`<img src="${KL.ph}" alt="">`:''}<span class="ta7nxb">${E(t('Növbəti öyün'))} · ${hm(ns.at)}</span></div>
   <div class="ta7nxt"><p class="ta7nxs">${E(t(ns.lbl))} · ${E(KL.tag)}</p><b>${E(t(KL.n))}</b><span class="ta7s">${E(t('KAHI gətirir — ayrıca sifariş lazım deyil'))}</span>
   <div class="ta7nxa"><button class="ta7nxe" data-act="eat" data-k="${E(nm.key)}" aria-pressed="false">${ic('check',18)} ${E(t('Yedim'))}</button></div></div></section>`;}
  else if(nm){const it=itemOf(nm),ph=(it&&IMG(it.img))||art326(nm);const L=ns.k==='l'?ls():null;const ord=it&&!nm.blocked&&(ns.k!=='l'||(L&&L.open));
   hero=`<section class="ta7nx"><div class="ta7nxp"><img src="${ph}" alt=""><span class="ta7nxb">${E(t('Növbəti öyün'))} · ${hm(ns.at)}</span></div>
   <div class="ta7nxt"><p class="ta7nxs">${E(t(ns.lbl))}</p><b>${E(t(nm.dish))}</b>${nm.blocked?'':`<span class="ta7s">${gq(nm.kcal)} ${E(t('kkal'))}${E(por(nm,it))}</span>`}
   <div class="ta7nxa">${ord?`<button class="ta7nxo" data-c120="cta" data-act="ta297order" data-id="${E(it.id)}">${E(t('Sifariş et'))}</button>`:''}<button class="ta7nxe" data-act="eat" data-k="${E(nm.key)}" aria-pressed="false">${ic('check',18)} ${E(t('Yedim'))}</button></div></div></section>`;}
  const st=SL.filter(x=>slotMeals(ms,x).length).map(x=>{const mm=slotMeals(ms,x),done=mm.every(m=>ea.includes(m.key)),now=x.k===cur;const f=mm[0],it=itemOf(f),ph=(it&&IMG(it.img))||art326(f);
   return `<li class="${done?'dn':now?'nw':''}"><span class="ta7rhp"><img src="${ph}" alt="">${done?`<i>${ic('check',14)}</i>`:''}</span><b>${hm(x.at)}</b><small>${E(t(({b:'Səhər',l:'Nahar',s:'Ara öyün',d:'Şam'})[x.k]||x.lbl))}</small></li>`;}).join('');
  top=hero+`<p class="ta7sec">${E(t('Günün ritmi'))}</p><section class="ta7c ta7rh"><ol>${st}</ol></section>`;
  return wrap('ta7plan',head(t('Planım'),dateTxt())+top+ring2+
  `<p class="ta7sec">${E(t('Bu günün öyünləri'))}</p><section class="ta7c" style="padding-top:4px;padding-bottom:4px">${rows||`<p class="ta7mt">${E(t('Bu gün üçün öyün yoxdur.'))}</p>`}</section>${S327m&&rows?`<p class="ta7swn">${E(t('Öyünü vaxtından 2 saat əvvələdək dəyişə bilərsən.'))}</p>`:''}
  ${subCard(kc)}
  <button class="ta7more" data-act="ta297full" data-v="plan">${E(t('Hədəf və hesablama, həftə, ay'))}${ic('chev',18)}</button>`);}
 return wrap('ta7plan',head(t('Planım'),dateTxt())+ring+
  `<p class="ta7sec">${E(t('Bu günün öyünləri'))}</p><section class="ta7c" style="padding-top:4px;padding-bottom:4px">${rows||`<p class="ta7mt">${E(t('Bu gün üçün öyün yoxdur.'))}</p>`}</section>${S327m&&rows?`<p class="ta7swn">${E(t('Öyünü vaxtından 2 saat əvvələdək dəyişə bilərsən.'))}</p>`:''}
  ${subCard(kc)}
  <button class="ta7more" data-act="ta297full" data-v="plan">${E(t('Hədəf və hesablama, həftə, ay'))}${ic('chev',18)}</button>`);}
/* V3.1.304 (sahib: «Aylıq qidalanma daxili səhifəsinə giriş kartı — ƏSAS yoxsa PLANIM?»; qərar T6: PLANIM — abunə planın davamıdır,
   proqram və kalori plandan gəlir). Abunə yoxdursa təklif kartı, aktiv/fasilədədirsə qısa vəziyyət sətri. Söndürücü ?s304=0 */
function subCard(kc){if(/[?&]s304=0\b/.test(QS))return '';const sb=S().sub||{};
 if(sb.status==='active'||sb.status==='paused')return `<button class="ta7c ta7prog" data-go="#sub-active"><span style="flex:1;min-width:0"><b>${E(t('Abunəm'))} · ${E(t(sb.status==='paused'?'fasilədə':'aktiv'))}</b><span class="ta7s" style="display:block">${E(t('Sabahkı menyu · dəyiş və ya dayandır'))}</span></span>${ic('chev',18)}</button>`;
 return `<section class="ta7c ta7sub"><p class="ta7ey" style="color:#A02240">${E(t('Aylıq qidalanma abunəsi'))}</p><p class="ta7tt" style="margin:2px 0 4px">${E(t('Planını KAHI hazırlasın'))}</p>
  <span class="ta7s">${E(t('Hər iş günü planına uyğun hazır sağlam yemək'))}${kc?' · '+gq(kc)+' '+E(t('kkal')):''}</span>
  <div class="ta7sb3"><span><b>${E(t('Nahar'))}</b><small>250 ₼ / ${E(t('ay'))}</small></span><span><b>${E(t('2 öyün'))}</b><small>490 ₼ / ${E(t('ay'))}</small></span><span><b>${E(t('Tam gün'))}</b><small>690 ₼ / ${E(t('ay'))}</small></span></div>
  <button class="ta7b" data-go="#sub-start">${E(t('Abunəni qur'))}</button><p class="ta7s" style="margin:8px 0 0;text-align:center">${E(t('20 iş günü · sınaq həftəsi də var'))}</p></section>`;}

/* ---------- Lifestyle A · Günün ritualı ---------- */
const RIT=[{img:'ls_mind.webp',ey:'Nəfəs',tt:'Nahardan sonra sakit nəfəs',mt:'Səsli rəhbərlik · məqsəd yox, sadəcə fasilə',go:'#academy-lesson-nefes'},
 {img:'ls_move.webp',ey:'Hərəkət',tt:'Yeməkdən sonra qısa gəzinti',mt:'Öz tempində · istədiyin qədər',go:'#compass-today'},
 {img:'ls_hero.webp',ey:'Axşam',tt:'Yuxudan əvvəl sakit axşam',mt:'Ekranı bir az tez söndür',go:'#compass-evening'}];
const MOOD=[[1,'Kefsiz'],[2,'Normal'],[3,'Yaxşı'],[4,'Əla']];
function vLs(){const k=M.TODAY(),lg=(S().log||{})[k]||{};const di=Math.floor(new Date(k+'T12:00').getTime()/864e5);let r=RIT[((di%RIT.length)+RIT.length)%RIT.length];
 /* V3.1.443 LF1 (B14, LT-07): yayda 11–18 açıq havada gəzinti təklifi yoxdur → qapalı yer + su (?s443=0) */
 if(r.ey==='Hərəkət'&&M.LF443&&M.LF443.hot())r=Object.assign({},r,{tt:'Qapalı yerdə qısa dartınma',mt:'İsti saatlardır — gəzintini səhər tezdən və ya 20:00-dan sonra et; su yanında olsun'});
 const w=lg.water||0,wt=(S().profile&&S().profile.water)||8,stp=lg.steps||0;
 const rit=`<section class="ta7c ta7f">${IMG(r.img)?`<img class="ta7ph" src="${IMG(r.img)}" alt="">`:''}<div class="ta7in"><p class="ta7ey" style="color:#6B5689">${E(t('Günün ritualı'))} · ${E(t(r.ey))}</p><p class="ta7tt">${E(t(r.tt))}</p><p class="ta7mt">${E(t(r.mt))}</p><button class="ta7b" data-go="${r.go}">${E(t('Başla'))}</button></div></section>`;
 const mood=`<section class="ta7c"><p style="margin:0 0 10px;font-weight:600">${E(t('Bu gün özünü necə hiss edirsən?'))}</p><div class="ta7mood">${MOOD.map(([v,l])=>`<button data-act="ls253mood" data-v="${v}" aria-pressed="${lg.mood===v}">${E(t(l))}</button>`).join('')}</div><p class="ta7s" style="margin:8px 0 0">${E(t('Könüllüdür. Yalnız sənə görünür.'))}</p></section>`;
 const TL=[['#compass-today',`<button class="ta7tile" data-go="#compass-today"><span class="ta7ti">${ic('walk',20)}</span><b>${E(t('Hərəkət'))}</b><span class="ta7s">${nf(stp)} ${E(t('addım'))}</span></button>`],
  ['#compass-rhythm',`<button class="ta7tile" data-go="#compass-rhythm"><span class="ta7ti">${ic('moon',20)}</span><b>${E(t('Yuxu'))}</b><span class="ta7s">${lg.sleep?E(String(lg.sleep))+' '+E(t('saat')):E(t('Qeyd et'))}</span></button>`],
  ['#academy-lesson-nefes',`<button class="ta7tile" data-go="#compass-breath"><span class="ta7ti">${ic('drop',20)}</span><b>${E(t('Nəfəs'))}</b><span class="ta7s">${E(t('2 dəqiqə'))}</span></button>`],
  ['#chx',`<button class="ta7tile" data-go="#chx"><span class="ta7ti">${ic('flag',20)}</span><b>${E(t('Çağırışlar'))}</b><span class="ta7s">${E(t('7 günlük'))}</span></button>`]].filter(x=>x[0]!==r.go).slice(0,3).map(x=>x[1]).join('');
 const tiles=`<div class="ta7g2">
  <div class="ta7tile" style="cursor:default"><span class="ta7ti" style="color:#2C6E8F">${ic('drop',20)}</span><b>${E(t('Su'))} · ${w} / ${wt}</b><button class="ta7o" data-act="water" data-d="1" aria-label="${E(t('Bir stəkan su əlavə et'))}">${ic('plus',16)}1</button></div>
  ${TL}</div>`;
 if(S315){/* V3.1.316 (sahib: «benchmarklara baxaraq daha vizual»): əhval üzlərlə (Daylio/Finch), rəngli vərdiş plitələri (Apple Health), su — stəkan nöqtələri */
  const FACE={1:'M8.5 16.2c1.8-1.7 5.2-1.7 7 0',2:'M9 15.5h6',3:'M8.5 14c1.8 1.9 5.2 1.9 7 0',4:'M8 13.3c1.4 3.4 6.6 3.4 8 0z'};
  const FC={1:['#FDECEA','#B3261E'],2:['#FFF2DE','#8A4B00'],3:['#E8F1E4','#2E6B3A'],4:['#EEE8F4','#6B5689']};
  const face=v=>`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9 9.8h.01M15 9.8h.01" stroke-width="2.6"/><path d="${FACE[v]}"/></svg>`;
  const mood2=`<section class="ta7c c316m"><p class="c316mh">${E(t('Bu gün özünü necə hiss edirsən?'))}</p><div class="c316mg">${MOOD.map(([v,l])=>`<button data-act="ls253mood" data-v="${v}" aria-pressed="${lg.mood===v}" style="--mb:${FC[v][0]};--mc:${FC[v][1]}"><span class="c316mf">${face(v)}</span><span>${E(t(l))}</span></button>`).join('')}</div><p class="ta7s" style="margin:10px 0 0">${E(t('Könüllüdür. Yalnız sənə görünür.'))}</p></section>`;
  const wd=Math.min(wt,10);const dots=Array.from({length:wd},(x,i)=>`<i class="${i<w?'on':''}"></i>`).join('');
  const T=(bg,c,i,l,val,go)=>`<button class="c316h2" data-go="${go}" style="--hb:${bg};--hc:${c}"><span class="c316hi">${ic(i,20)}</span><b>${E(t(l))}</b><span class="c316hv">${val}</span></button>`;
  const TL2=[['#compass-today',T('#FFF2DE','#8A4B00','walk','Hərəkət',`${nf(stp)} ${E(t('addım'))}`,'#compass-today')],
   ['#compass-rhythm',T('#EEE8F4','#6B5689','moon','Yuxu',lg.sleep?`${E(String(lg.sleep))} ${E(t('saat'))}`:E(t('Qeyd et')),'#compass-rhythm')],
   ['#academy-lesson-nefes',T('#EEF5EA','#4F6A1E','wind','Nəfəs',E(t('2 dəqiqə')),'#compass-breath')],
   ['#chx',T('#FBEAED','#A02240','flag','Çağırışlar',E(t('7 günlük')),'#chx')]].filter(x=>x[0]!==r.go).slice(0,3).map(x=>x[1]).join('');
  const water=`<div class="c316h2 c316w" style="--hb:#E7EEF6;--hc:#2C4F73"><span class="c316hi">${ic('drop',20)}</span><b>${E(t('Su'))}</b><span class="c316hv">${w} / ${wt} ${E(t('stəkan'))}</span><span class="c316wd" aria-hidden="true">${dots}</span><button class="c316wp" data-act="water" data-d="1" aria-label="${E(t('Bir stəkan su əlavə et'))}">${ic('plus',18)}</button></div>`;
  /* V3.1.318 (sahib 2026-12-07, şəkil): 4 plitə yerinə «Bu günün 3 addımı» (minimalist) + ayrıca diqqət çəkən «KAHI Çağırışları» kartı. ?s318=0 → plitələr */
  if(S318&&M.T126card){let c3='';try{c3=M.T126card(false,'');}catch(e){}
   const ch=S().chx||{};const act=Object.keys(ch).filter(k=>ch[k]&&typeof ch[k]==='object'&&(ch[k].goal||ch[k].start||ch[k].on||ch[k].wk||ch[k].target)&&!ch[k].paused).length; /* V3.1.331 (QA-B): Bitki həftəsi {wk,target} də aktiv çağırışdır */
   const chal=S325c?`<section class="ta7c318ch c325ch" aria-label="${E(t('KAHI Çağırışları (Challenges)'))}">${IMG('ls_hero.webp')?`<img class="c325chi" src="${IMG('ls_hero.webp')}" alt="" loading="lazy">`:''}<div class="c325chb"><span class="c325chd" aria-hidden="true">${[0,1,2,3,4,5,6].map(i=>`<i>${i+1}</i>`).join('')}</span><h2 data-tr="t1">${E(t('KAHI Çağırışları (Challenges)'))}</h2><p>${E(t('7 günlük kiçik vərdiş çağırışları — hər gün bir addım, həftənin sonunda nəticəni gör.'))}</p>${act?`<span class="ch318a">${act} ${E(t('aktiv çağırış'))}</span>`:''}<button data-go="#chx">${E(t(act?'Çağırışlarıma bax':'Çağırışa qoşul'))} ${ic('chev',16)}</button></div></section>`:`<section class="ta7c318ch" aria-label="${E(t('KAHI Çağırışları'))}"><span class="ch318i" aria-hidden="true">${ic('flag',26)}</span><span class="ch318e s231keep" translate="no">Challenge</span><h2 data-tr="t1">${E(t('KAHI Çağırışları'))}</h2><p>${E(t('7 günlük kiçik vərdiş çağırışları — hər gün bir addım, həftənin sonunda nəticəni gör.'))}</p>${act?`<span class="ch318a">${act} ${E(t('aktiv çağırış'))}</span>`:''}<button data-go="#chx">${E(t(act?'Çağırışlarıma bax':'Çağırışa qoşul'))} ${ic('chev',16)}</button></section>`;
   if(c3)return wrap('ta7ls',head(t('Lifestyle'),t('Gündəlik qayğı'))+rit+mood2+`<div class="ta7t126">${c3}</div>`+chal);}
  return wrap('ta7ls',head(t('Lifestyle'),t('Gündəlik qayğı'))+rit+mood2+`<div class="ta7g2 c316hg">${water}${TL2}</div>`);}
 return wrap('ta7ls',head(t('Lifestyle'),t('Gündəlik qayğı'))+rit+mood+tiles);}

/* ---------- Mütəxəssis A · İnsanlar önə ---------- */
function vCare(){const MX=M.MX26;if(!MX||!MX.D)return null;const ds=MX.D.slice().sort((a,b)=>(b.lead?1:0)-(a.lead?1:0)).slice(0,3);
 const fm=f=>f.map(x=>x==='online'?t('onlayn'):x==='clinic'?t('klinika'):t(x)).join(' / ');
 const cards=ds.map(d=>{let sl=[];try{sl=(M.E3&&M.E3.slotsFor?M.E3.slotsFor(d.id,null,14):[]).slice(0,2);}catch(e){}
  const sch=sl.map(x=>{const dd=new Date(x.local_date+'T12:00'),tm=new Date(M.TODAY()+'T12:00');const df=Math.round((dd-tm)/864e5);const w=(df===0?t('Bu gün'):df===1?t('Sabah'):dd.getDate()+' '+t(MON[dd.getMonth()]))+' · '+x.local_time;return `<button class="ta7chip" data-act="ta297slot" data-d="${E(d.id)}" data-v="${E(x.slot_id)}">${E(w)}</button>`;}).join('');
  return `<section class="ta7c"><div class="ta7doc"><button class="ta7nm" data-go="#experts-${E(d.id)}" style="flex:none" tabindex="-1" aria-hidden="true"><img src="${IMG(d.img)}" alt=""></button>
  <div style="flex:1;min-width:0"><button class="ta7nm" data-go="#experts-${E(d.id)}"><b>${E(d.n)}</b><span class="ta7s">${E(t(d.r))}${d.fmt?' · '+E(fm(d.fmt)):''}</span></button>
  ${sch?`<div class="ta7slots">${sch}</div>`:''}</div></div></section>`;}).join('');
 return wrap('ta7care',head(t('Mütəxəssislər'),t('Həkim, dietoloq və analizlər'))+`<button class="ta7srch" data-act="ta297xq">${ic('search',18)}${E(t('Mütəxəssis və ya xidmət axtar'))}</button>
  <div class="ta7sosw"><span>${E(t('Təcili vəziyyət? myKAHI təcili yardım xidməti deyil.'))}</span><a class="ta7call" href="tel:103" aria-label="${E(t('103-ə zəng et'))}">${ic('phone',16)} 103</a></div>
  <p class="ta7sec">${E(t('Ən yaxın boş vaxtlar'))} <span class="ta7s" style="text-transform:none;letter-spacing:0;font-weight:400">(${E(t('maketdə nümunə'))})</span></p>${cards}
  <button class="ta7more" data-go="#experts">${E(t('Bütün mütəxəssislər'))}${ic('chev',18)}</button>
  <button class="ta7more" style="margin-top:10px" data-act="ta297full" data-v="care">${E(t('Proqramlar və xidmətlər'))}${ic('chev',18)}</button>`);}

/* ---------- PLANIM (planı olmayan) A çərçivəsində (V3.1.302, sahib: «PLANIM tabı köhnə qalıb») — məzmun eynidir: 3 yol + xüsusi istiqamətlər ---------- */
function vPlanG(orig){if(!M.D258||!M.D258.blk)return null;const b=M.D258.blk().replace(/ data-d258="1"/,'');
 const sec=(String(orig||'').match(/<section class="mn255 mn255p[^"]*"[\s\S]*?<\/section>/)||[''])[0];
 return wrap('ta7plan ta7pg',head(t('Planım'),dateTxt())+`<div class="ta7x">${b}${sec}</div>`);}

/* ---------- MÜTƏXƏSSİS B1 · «Alyans yolu» (V3.1.302, sahib seçimi 2026-12-06; reyestr T5). Söndürücü ?s302=0 → köhnə dizayn ----------
   Addımlar Sağlamlıq Alyansının məntiqi ilə: Ölçmə → Mütəxəssis → Süfrə → İzləmə; status istifadəçinin real vəziyyətindən. */
const S302=!/[?&]s302=0\b/.test(QS);
function alySteps(){let n={sends:[],labs:[],menuSt:''};try{n=M.ndY().nd||n;}catch(e){}
 const dr=!!(S().acct||{}).doctor;let bk=0;try{bk=(M.E3&&M.E3.bookings?M.E3.bookings():[]).length;}catch(e){}
 const sub=(S().sub||{}).status==='active';const sf=n.menuSt==='accepted'||sub;let gd=0;try{gd=M.cmp&&M.cmp.goodDays?M.cmp.goodDays():0;}catch(e){}
 return [{k:'Ölçmə',d:'analiz, check-up',ok:!!((n.labs||[]).length||(n.sends||[]).length),go:'#care-lab',
   ti:'Növbəti addımın: analizlər',tx:'Analizini yüklə və ya klinikada ver — mütəxəssis onu görəcək.',cta:'Analizlərə bax'},
  {k:'Mütəxəssis',d:'plan və məqsəd',ok:dr||bk>0,go:'#experts',
   ti:'Növbəti addımın: mütəxəssislə görüş',tx:'Dietoloq və ya həkim məqsədini qoyur, planını qurur.',cta:'Görüş seç'},
  {k:'Süfrə',d:'KAHI mətbəxi',ok:sf,go:'#abune-secim',
   ti:'Növbəti addımın: sənə uyğun süfrə',tx:'Məqsədinə uyğun KAHI menyusu — özün hazırla və ya sifariş et.',cta:'Süfrəni seç'},
  {k:'İzləmə',d:'irəliləyiş',ok:sf&&gd>=1,go:'#compass-week',
   ti:'Növbəti addımın: irəliləyişi izlə',tx:'Həftəlik xülasə; 6-cı həftə mütəxəssislə təkrar görüş.',cta:'İrəliləyişə bax'}];}
function vAly(){const MX=M.MX26;const st=alySteps();let cur=st.findIndex(x=>!x.ok);
 let nx=null;try{nx=M.E3&&M.E3.next?M.E3.next():null;}catch(e){}
 const bar=`<ol class="ta7jr" aria-label="${E(t('Diaqnozdan süfrəyə'))}">${st.map((x,i)=>`<li class="${x.ok?'ok':i===cur?'on':''}"${i===cur?' aria-current="step"':''}><span class="ta7jn">${x.ok?ic('check',14):i+1}</span><b>${E(t(x.k))}</b><span class="ta7s">${E(t(x.d))}</span></li>`).join('')}</ol>`;
 const c=cur<0?{ti:'Yolun davam edir',tx:'6-cı həftə mütəxəssislə təkrar görüş: nə dəyişdiyini birlikdə görəcəksiniz.',cta:'İrəliləyişə bax',go:'#compass-week'}:st[cur];
 const appt=nx?`<p class="ta7s" style="margin:6px 0 0">${ic('check',14)} ${E(t('Görüşün'))}: ${E(String(nx.local_date||'').split('-').reverse().slice(0,2).join('.'))} · ${E(nx.local_time||'')}${(()=>{const d=MX&&MX.D&&MX.D.find(x=>x.id===nx.specialist_id);return d?' · '+E(d.n):'';})()}</p>`:'';
 const card=`<section class="ta7c ta7nx"><b class="ta7nt">${E(t(c.ti))}</b><span class="ta7s">${E(t(c.tx))}</span>${appt}<button class="ta7b" data-go="${c.go}">${E(t(c.cta))}</button></section>`;
 const prog=`<button class="ta7c ta7prog" data-go="#alliance"><span style="flex:1;min-width:0"><b>${E(t('Metabolik yol · 6 həftə'))}</b><span class="ta7s" style="display:block">${E(t('Dietoloq + KAHI menyusu + 6-cı həftə təkrar görüş'))}</span></span><span class="ta7pill">${E(t('Pilot'))}</span>${ic('chev',18)}</button>`;
 let docs='';if(MX&&MX.D){const fm=f=>f.map(x=>x==='online'?t('onlayn'):x==='clinic'?t('klinika'):t(x)).join(' / ');
  docs=MX.D.slice().sort((a,b)=>(b.lead?1:0)-(a.lead?1:0)).slice(0,2).map(d=>{let sl=[];try{sl=(M.E3&&M.E3.slotsFor?M.E3.slotsFor(d.id,null,14):[]).slice(0,2);}catch(e){}
   const sch=sl.map(x=>{const dd=new Date(x.local_date+'T12:00'),tm=new Date(M.TODAY()+'T12:00');const df=Math.round((dd-tm)/864e5);const w=(df===0?t('Bu gün'):df===1?t('Sabah'):dd.getDate()+' '+t(MON[dd.getMonth()]))+' · '+x.local_time;return `<button class="ta7chip" data-act="ta297slot" data-d="${E(d.id)}" data-v="${E(x.slot_id)}">${E(w)}</button>`;}).join('');
   return `<section class="ta7c"><div class="ta7doc"><button class="ta7nm" data-go="#experts-${E(d.id)}" style="flex:none" tabindex="-1" aria-hidden="true"><img src="${IMG(d.img)}" alt=""></button>
   <div style="flex:1;min-width:0"><button class="ta7nm" data-go="#experts-${E(d.id)}"><b>${E(d.n)}</b><span class="ta7s">${E(t(d.r))}${d.fmt?' · '+E(fm(d.fmt)):''}</span></button>${sch?`<div class="ta7slots">${sch}</div>`:''}</div></div></section>`;}).join('');}
 const lk=[['#experts','Bütün mütəxəssislər'],['#care-inbox','Görüşlərim'],['#care-lab','Analizlər'],['#profile-doctor','Həkim kodum var']];
 return wrap('ta7care ta7aly',head(t('Mütəxəssis'),t('Sağlamlıq Alyansı · Diaqnozdan süfrəyə'))+bar+card
  +`<div class="ta7sosw"><span>${E(t('Təcili vəziyyət? myKAHI təcili yardım xidməti deyil.'))}</span><a class="ta7call" href="tel:103" aria-label="${E(t('103-ə zəng et'))}">${ic('phone',16)} 103</a></div>`
  +prog+(docs?`<p class="ta7sec">${E(t('Tərəfdaş mütəxəssislər'))} <span class="ta7s" style="text-transform:none;letter-spacing:0;font-weight:400">(${E(t('maketdə nümunə'))})</span></p>${docs}`:'')
  +`<div class="ta7lk">${lk.map(([g,n])=>`<button class="ta7more" data-go="${g}">${E(t(n))}${ic('chev',18)}</button>`).join('')}</div>
  <button class="ta7more" data-act="ta297full" data-v="care">${E(t('Bütün xidmətlər'))}${ic('chev',18)}</button>`);}

/* ---------- MÜTƏXƏSSİSLƏR · yeni əsas ekran (V3.1.311, sahib referansı 2026-12-06: «sil, başdan dizayn»). Söndürücü ?s311=0 → B1 «Alyans yolu».
   Referans ardıcıllığı: başlıq → axtarış → «Hansı dəstəyə ehtiyacın var?» 2×2 → «Uyğun mütəxəssisi tap» banner → «Konsultasiya necə işləyir?» 4 addım.
   Referansda olmayan, amma qorunan: aktiv görüş kartı (varsa), 103 təcili yardım sətri, Görüşlərim/Analizlər/Həkim kodu keçidləri (Deviation Log D-311). */
const S311=!/[?&]s311=0\b/.test(QS);
const MXI={bowl:'<path d="M4 12h16a8 8 0 0 1-16 0z"/><path d="M12 9.5c.2-3 2.3-5 5.5-5-.2 3-2.4 5-5.5 5z"/><path d="M11.5 9c-.4-1.8-1.8-3-3.6-3.2"/>',
 heart:'<path d="M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/><path d="M6.5 12.5h3l1.5-2.5 2 4.5 1.5-2h3"/>',
 mom:'<circle cx="10" cy="5.5" r="2.6"/><path d="M5.5 21v-4.5a5 5 0 0 1 4.5-5 5.2 5.2 0 0 1 4 1.6"/><circle cx="15.5" cy="16" r="3.6"/><path d="M14.3 15.6h.01M16.7 15.6h.01"/><path d="M14.6 17.4c.5.4 1.3.4 1.8 0"/>',
 fit:'<path d="M7 7v10M17 7v10M4 9.5v5M20 9.5v5M7 12h10"/>',
 doc:'<circle cx="12" cy="7" r="3.4"/><path d="M5 21v-1.5a7 7 0 0 1 14 0V21"/><path d="M9.2 13.4v2.8a2 2 0 1 0 4 0"/><path d="M15.5 14.5v2.5"/><path d="M19 11.5c1.6-.2 2.7-1.4 2.8-3-1.6.1-2.7 1.3-2.8 3z"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 leaf:'<path d="M5 19c0-8 5-13 14-14-.5 9-5.5 14-14 14z"/><path d="M5 19 13 11"/>',
 spark:'<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>'};
const mi=(k,s)=>svg(MXI[k],s);
function vMx311(){let nx=null;try{nx=M.E3&&M.E3.next?M.E3.next():null;}catch(e){}
 const NEED=[['bowl','Qidalanma və pəhriz','act','e3need','diet','Dietoloq'],['leaf','Həzm şikayətləri','act','e3need','gut','Qastroenteroloq'],['spark','Hormon və metabolizm','act','e3need','metab','Endokrinoloq'],['mom','Ana və uşaq qidalanması','go','#abune-mom360','','Mom360']];
 const hd=`<header class="ta7hd ta7mxh"><div><h1>${E(t('Mütəxəssislər'))}</h1><p class="ta7mxs">${E(t('Sağlamlıq yolunda tək deyilsən.'))}</p><span class="ta7mxu" aria-hidden="true"></span></div>${RG()}</header>`;
 const sr=`<form class="ta7mxq" role="search" data-ta311q="1"><label class="ta7mxqw">${ic('search',18)}<span class="sr">${E(t('Mütəxəssis və ya xidmət axtar'))}</span><input id="ta7mxq" type="search" autocomplete="off" enterkeyhint="search" placeholder="${E(t('Mütəxəssis və ya xidmət axtar'))}"></label></form>`;
 const appt=nx?`<button class="ta7c ta7mxa" data-go="#care-inbox"><span class="ta7mxai">${ic('check',18)}</span><span style="flex:1;min-width:0"><b>${E(t('Növbəti görüşün'))}</b><span class="ta7s" style="display:block">${E(String(nx.local_date||'').split('-').reverse().slice(0,2).join('.'))} · ${E(nx.local_time||'')}${nx.doctor_name?' · '+E(nx.doctor_name):''}</span></span>${ic('chev',18)}</button>`:'';
 const needs=`<h2 class="ta7mxh2">${E(t('Hansı dəstəyə ehtiyacın var?'))}</h2><div class="ta7mxg">${NEED.map(([k,n,ty,a,v,sb])=>`<button class="ta7mxn" ${ty==='go'?`data-go="${a}"`:`data-act="${S315&&a==='e3need'?'ta316need':a}" data-v="${v}"`}><span class="ta7mxni">${mi(k,24)}</span><span class="ta7mxnd" aria-hidden="true"></span><span class="ta7mxnt"><b>${E(t(n))}</b><small class="s231keep">${E(t(sb))}</small></span></button>`).join('')}</div>`;
 const ban=`<section class="ta7mxb"><div class="ta7mxbt"><h2>${E(t('Hansı mütəxəssisi seçəcəyini bilmirsən?'))}</h2><p>${E(t('Ehtiyacına uyğun mütəxəssisi tapmaqda kömək edək.'))}</p><button class="ta7mxbb" data-act="e3all">${E(t('Uyğun mütəxəssisi tap'))}${mi('arrow',18)}</button></div><span class="ta7mxbi" aria-hidden="true">${mi('doc',40)}</span></section>`;
 const ST=[['Mütəxəssisini seç','İxtisası və xidmətləri ilə tanış ol.'],['Görüş planlaşdır','Sənə uyğun vaxtı seç.'],['Fərdi dəstək al','Tövsiyə və qidalanma planı.'],['Planını izlə','myKAHI ilə gündəlik tətbiq et.']];
 const how=`<h2 class="ta7mxh2">${E(t('Konsultasiya necə işləyir?'))}</h2><ol class="ta7c ta7mxs4">${ST.map(([a,b],i)=>`<li><span class="ta7mxsn">${i+1}</span><span><b>${E(t(a))}</b><small>${E(t(b))}</small></span></li>`).join('')}</ol>`;
 /* V3.1.317 (sahib 2026-12-07): «Klinika və laboratoriya» → «ALYANS PARTNER» kartı (Tezliklə); Görüşlərim · Həkim kodum var yan-yana düymə. ?s315=0 köhnə sıra */
 const lk=S315?`<div class="ta7mxl ta7al2"><button data-go="#care-inbox">${ic('cal',18)} ${E(t('Görüşlərim'))}</button><button data-go="#profile-doctor">${ic('list',18)} ${E(t('Həkim kodum var'))}</button></div>
 <button class="ta7c ta7alc s231keep" data-go="#alyans"><span class="ta7alh"><b>ALYANS PARTNER</b><span class="ta7soon">${E(t('Tezliklə'))}</span></span><span class="ta7als">${E(t('Analiz, həkim və KAHI mətbəxi bir yolda: CitoMed klinikası, ANDOP elmi tərəfdaşı və KAHI birlikdə işləyir.'))}</span><span class="ta7all">${AL_P.map(p=>alLogo(p,'ta7alg')).join('')}${ic('chev',18)}</span></button>`
 :`<div class="ta7mxl"><button data-go="#care-inbox">${E(t('Görüşlərim'))}</button><button data-go="#care-clinic">${E(t('Klinika və laboratoriya'))}</button><button data-go="#profile-doctor">${E(t('Həkim kodum var'))}</button></div>`;
 /* V3.1.316 (sahib 2026-12-07: «daha ətraflı, KAHI ilə əlaqə saxlasın»): 103 zolağı yerinə KAHI əlaqə kartı; təcili 103 xətti kartın altında qalır (təhlükəsizlik). ?s315=0 köhnə zolaq */
 const sos=S315?`<section class="c316k ta7kc" aria-label="${E(t('KAHI ilə əlaqə'))}"><div class="c316kh"><span class="c316ki" aria-hidden="true">${ic('phone',22)}</span><span><b>${E(t('Sualın var? KAHI ilə əlaqə saxla'))}</b><small>${E(t('Mütəxəssis seçimi, görüş vaxtı, analiz və ödəniş barədə komandamız kömək edir.'))}</small></span></div>
 <div class="c316kb"><a class="c316kc" href="tel:+994502521040">${ic('phone',18)} ${E(t('Zəng et'))}</a><a class="c316kw" href="https://wa.me/994502521040" target="_blank" rel="noopener">${E(t('WhatsApp-da yaz'))}</a></div>
 <p class="c316ks">${E(t('Təcili vəziyyətdə'))} <a href="tel:103">${E(t('103-ə zəng et'))}</a> — ${E(t('myKAHI təcili yardım xidməti deyil.'))}</p></section>`
 :`<div class="ta7sosw"><span>${E(t('Təcili vəziyyət? myKAHI təcili yardım xidməti deyil.'))}</span><a class="ta7call" href="tel:103" aria-label="${E(t('103-ə zəng et'))}">${ic('phone',16)} 103</a></div>`;
 return wrap('ta7care ta7mx',hd+sr+appt+needs+ban+how+lk+sos);}
/* V3.1.316 (sahib: «Həzm şikayətləri seçdikdə birbaşa həmin ixtisasla bağlı həkimin səhifəsi açılsın»): ixtisas kartı → NEEDS-in ilk (aparıcı) həkiminin profili */
A.ta316need=a=>{const v=a&&a.dataset&&a.dataset.v;let id='';try{const n=(M.E3&&M.E3.NEEDS||[]).find(x=>x[0]===v);id=n&&n[3]&&n[3][0];const DN=((M.SP338DOC||{})[v]||[])[1]||'';const hit=DN&&n&&n[3]&&n[3].find(x=>new RegExp(x,'i').test(DN.normalize('NFD').replace(/[\u0300-\u036f]/g,'')));if(hit)id=hit;}catch(e){} /* V3.1.499 E-01: kartda yazılan həkimin profili */if(id)M.go('#experts-'+id);else if(A.e3need)A.e3need(a,v);};

{const s318=document.createElement('style');s318.id='c318';s318.textContent=`
${P} #view .ta7 .ta7mi.ta7m319{margin:-2px 0 14px;gap:4px}
${P} #view .ta7 .ta7mi.ta7m319 b{font-size:calc(1.625rem * var(--ts,1))!important;line-height:1.231!important;font-weight:700!important;letter-spacing:-.01em;color:#22191D}
${P} #view .m319{margin:-4px 0 16px;display:grid;gap:8px}
${P} #view .m319g{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
${P} #view button.m319t{display:grid;grid-template-rows:96px auto;padding:0;overflow:hidden;border-radius:16px;background:#fff;border:1px solid #E8DFD4;font:inherit;color:#22191D;cursor:pointer;min-height:44px}
${P} #view button.m319t img{width:100%;height:96px;object-fit:cover;display:block}
${P} #view button.m319t span{padding:9px 4px 10px;font-size:calc(1rem * var(--ts,1));font-weight:600;text-align:center}
${P} #view button.m319a{justify-self:end;display:inline-flex;align-items:center;gap:4px;min-height:44px;padding:0 4px;background:none;border:0;font:inherit;font-size:calc(.875rem * var(--ts,1));font-weight:600;color:#A02240;cursor:pointer}
${P} #view section.c318{position:relative;overflow:hidden;margin:4px 0 16px;padding:18px 16px 14px;border-radius:20px;background:#22191D;color:#fff;min-height:200px}
${P} #view .c318p{position:absolute;right:-22px;top:-20px;width:190px;height:120px}
${P} #view .c318p img{position:absolute;width:88px;height:88px;border-radius:50%;object-fit:cover;border:4px solid #22191D;box-shadow:0 8px 18px rgba(0,0,0,.35);right:calc(var(--i)*44px);top:calc(var(--i)*10px)}
${P} #view .c318l{position:relative;max-width:calc(100% - 150px);display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:99px;background:rgba(255,255,255,.12);font-size:.75rem;font-weight:700;color:#fff}
${P} #view .c318l i{width:8px;height:8px;border-radius:50%;background:#CFE0C8;box-shadow:0 0 0 3px rgba(91,210,138,.25)}
${P} #view .c318l.off i{background:#B8ACA1;box-shadow:none}
${P} #view .c318e{position:relative;margin:56px 0 2px;font-size:.75rem;font-weight:700;letter-spacing:.01em;text-transform:none!important;color:#F6E6DA!important}
${P} #view section.c318 h2.c318h:not(#_x):not(#_y){position:relative;margin:0;font-size:1.625rem!important;line-height:1.15!important;font-weight:700;color:#fff!important}
${P} #view .c318d{position:relative;margin:4px 0 12px;font-size:.875rem;line-height:1.4;color:rgba(255,255,255,.78)}
${P} #view .c318v{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 0 12px}
${P} #view .c318v button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:52px;padding:6px 4px;border-radius:12px;border:1px solid rgba(255,255,255,.18);background:rgba(255,255,255,.08);font:inherit;color:#fff;cursor:pointer}
${P} #view .c318v b{font-size:.875rem;font-weight:700;color:#fff}
${P} #view .c318v small{font-size:.75rem;font-weight:600;color:#F6E6DA}
${P} #view section.c318.c325{padding:16px 14px 14px;box-shadow:0 8px 24px rgba(34,25,29,.10)!important;min-height:0}
${P} #view section.c318.c325 .c318p{display:none}
${P} #view section.c318.c325 .c318l{max-width:100%}
${P} #view section.c318.c325 .c318e{margin-top:12px!important}
${P} #view section.c318.c325 h2.c318h{font-size:1.375rem!important;line-height:1.2}
${P} #view .c318v.c325v{gap:8px;margin:12px 0 14px}
${P} #view .c318v.c325v button{justify-content:flex-start;padding:0 0 10px!important;overflow:hidden;border-radius:16px!important;gap:2px}
${P} #view .c318v.c325v .c325w{display:block;width:100%;aspect-ratio:1/1;overflow:hidden;margin-bottom:6px}${P} #view .c318v.c325v img.c325i{display:block;width:100%;height:100%;object-fit:cover;transform:scale(1.42)}
${P} #view .c318v.c325v b{font-size:.9375rem}
${P} #view .c318c{position:relative;width:100%;min-height:48px;border:0;border-radius:12px;background:#fff!important;color:#A02240!important;font:inherit;font-size:1rem;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
${P} #view .c318c *{color:#A02240!important}
${P} #view .c318s{position:relative;display:flex;align-items:center;justify-content:center;gap:4px;width:100%;min-height:44px;margin-top:4px;border:0;background:none;font:inherit;font-size:.875rem;font-weight:600;color:#F6E6DA!important;cursor:pointer}
${P} #view .c318s *{color:#F6E6DA!important}
/* V3.1.318 (sahib): «ÖZ NAHARINI FƏRDİLƏŞDİR» — diqqət çəkən bordo kart (mn255sub) */
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g){position:relative;overflow:hidden;background:linear-gradient(135deg,#A02240 0%,#6E1426 100%)!important;border:0!important;border-radius:20px!important;padding:18px 16px 14px!important;color:#fff!important;box-shadow:0 10px 24px rgba(110,20,38,.28)!important}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g)::after{content:"";position:absolute;right:-40px;top:-40px;width:150px;height:150px;border-radius:50%;background:rgba(255,255,255,.08);pointer-events:none}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) .hd svg{color:#A02240!important;stroke:#A02240!important;background:#fff!important;border-radius:12px!important;padding:8px!important;width:40px!important;height:40px!important;box-sizing:border-box}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) h2{color:#fff!important;font-size:1.125rem!important;font-weight:700!important;letter-spacing:.03em!important;line-height:1.25!important}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) > p{color:rgba(255,255,255,.88)!important}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) .two button{background:rgba(255,255,255,.12)!important;border:1px solid rgba(255,255,255,.28)!important;color:#fff!important;position:relative;z-index:1}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) .two button *{color:#fff!important}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) .two button svg{background:rgba(255,255,255,.16)!important}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) .lnk{background:#fff!important;color:#A02240!important;position:relative;z-index:1}
${P}:not(#_c):not(#_d):not(#_e) #view .mn255sub:not(.mn319g) .mn255act{background:rgba(255,255,255,.16)!important;color:#fff!important}
/* V3.1.319 (sahib 2026-12-07 «yaşıl variant et»): «Hər gün sağlam nahar» — açıq yaşıl kart (nümunə), ağ plitələr, yaşıl keçid */
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g{background:#E8F1E4!important;border:1px solid #CFE0C8!important;border-radius:20px!important;box-shadow:none!important;padding:16px!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .hd{display:flex;align-items:center;gap:10px}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .hd svg{box-sizing:content-box!important;width:22px!important;height:22px!important;padding:0!important;background:none!important;color:#195435!important;stroke:#195435!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g h2{margin:0!important;color:#22191D!important;font-size:calc(1.125rem * var(--ts,1))!important;font-weight:700!important;letter-spacing:0!important;line-height:1.333!important;text-transform:none!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g > p{color:#62575B!important;font-size:calc(.875rem * var(--ts,1))!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .two button{background:#fff!important;border:1px solid #CFE0C8!important;box-shadow:none!important;color:#22191D!important;border-radius:12px!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .two button *{color:#22191D!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .two button svg{background:none!important;padding:0!important;color:#195435!important;stroke:#195435!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .two button b{font-size:calc(1rem * var(--ts,1))!important;font-weight:600!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .lnk{display:inline-flex!important;width:auto!important;justify-content:flex-start!important;min-height:44px;padding:0!important;background:none!important;border:0!important;box-shadow:none!important;color:#195435!important;font-size:calc(.875rem * var(--ts,1))!important;font-weight:600!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g .mn255act{background:#fff!important;color:#195435!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .mn255sub.mn319g::after{content:none!important}
/* V3.1.318 Lifestyle: «Bu günün 3 addımı» minimalist + Çağırışlar kartı */
${P} #view .ta7 .ta7t126{margin:0 0 14px}
${P} #view .ta7 .ta7t126 section.t126{margin:0!important;padding:16px!important;border-radius:20px!important;background:#fff!important;border:1px solid #E8DFD4!important;box-shadow:none!important}
${P} #view .ta7 .ta7t126 .t126hd h2{font-size:1rem!important;font-weight:700!important}
${P} #view .ta7 .ta7t126 .t126c{background:#EEE8F4!important;color:#6B5689!important;border:0!important}
${P} #view .ta7 .ta7t126 .t126s{display:none!important}
${S325c?`${P} #view .ta7 .ta7t126 section.t126{padding:0 0 14px!important;overflow:hidden;box-shadow:0 8px 24px rgba(34,25,29,.10)!important;background:linear-gradient(180deg,#EEE8F4 0,#EEE8F4 72px,#FFFFFF 72px)!important}
${P} #view .ta7 .ta7t126 section.t126>*{margin-left:16px!important;margin-right:16px!important}
${P} #view .ta7 .ta7t126 .t126hd{min-height:72px;margin:0 16px 10px!important;display:flex;align-items:center}
${P} #view .ta7 .ta7t126 .t126hd h2{font-size:1.25rem!important;color:#22191D!important}
${P} #view .ta7 .ta7t126 .t126c{background:#FFFFFF!important;color:#6B5689!important;font-weight:700!important;padding:6px 12px!important}
${P} #view .ta7 section.ta7c318ch.c325ch{padding:0!important;gap:0!important;justify-items:stretch!important;box-shadow:0 8px 24px rgba(34,25,29,.10)!important}
${P} #view .ta7 section.ta7c318ch.c325ch img.c325chi{display:block;width:100%;height:150px;object-fit:cover;object-position:50% 40%}
${P} #view .ta7 section.ta7c318ch.c325ch .c325chb{display:grid;gap:8px;padding:14px 16px 16px}
${P} #view .ta7 section.ta7c318ch.c325ch .c325chd{display:flex;gap:6px}
${P} #view .ta7 section.ta7c318ch.c325ch .c325chd i{flex:1;height:28px;display:grid;place-items:center;border-radius:999px;background:#EEE8F4;color:#6B5689;font-style:normal;font-size:.75rem;font-weight:700}
${P} #view .ta7 section.ta7c318ch.c325ch h2{font-size:1.375rem!important}
${P} #view .ta7 section.ta7c318ch.c325ch button{width:100%}`:''}
${P} #view .ta7 .ta7t126 ol.t126l > li{padding:10px 0!important}
${P} #view .ta7 .ta7t126 ol.t126l > li small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
${P} #view .ta7 .ta7t126 .t126k{border-color:#6B5689!important}
${P} #view .ta7 .ta7t126 li.ok .t126k{background:#6B5689!important;border-color:#6B5689!important;color:#fff!important}
${P} #view .ta7 .ta7t126 .t126d{color:#6B5689!important}
${P} #view .ta7 .ta7t126 li .btn,${P} #view .ta7 .ta7t126 li button:not(.t126w){background:#6B5689!important;border-color:#6B5689!important;color:#fff!important;border-radius:99px!important;min-height:36px!important;padding:0 14px!important;font-size:.875rem!important;font-weight:700!important}
${P} #view .ta7 .ta7t126 .t126w{display:none!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .ta7 .ta7t126 button.v144pr{display:flex!important;align-items:center;justify-content:center;gap:6px;width:100%;min-height:46px;margin:10px 0 0!important;padding:0 14px!important;border-radius:12px!important;background:#EEE8F4!important;border:1px solid #EEE8F4!important;font-size:1rem!important;font-weight:700!important;color:#6B5689!important;text-decoration:none!important}
${P}:not(#_c):not(#_d):not(#_e):not(#_f) #view .ta7 .ta7t126 button.v144pr *{color:#6B5689!important}
${P} #view .ta7 section.ta7c318ch{position:relative;overflow:hidden;display:grid;gap:6px;justify-items:start;margin:0 0 16px;padding:18px 16px 16px;border-radius:20px;background:#6B5689;color:#fff;box-shadow:0 10px 24px rgba(62,47,85,.28)}
${P} #view .ta7 section.ta7c318ch::after{content:"";position:absolute;right:-36px;top:-36px;width:140px;height:140px;border-radius:50%;background:rgba(255,255,255,.09)}
${P} #view .ta7 .ch318i{display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:12px;background:#fff;color:#6B5689}
${P} #view .ta7 .ch318e{margin-top:6px;font-size:.75rem;font-weight:700;letter-spacing:.01em;text-transform:none;color:#EEE8F4}
${P} #view .ta7 section.ta7c318ch h2{margin:0;font-size:1.375rem!important;line-height:1.2;font-weight:700;color:#fff!important}
${P} #view .ta7 section.ta7c318ch p{margin:0;font-size:.875rem;line-height:1.45;color:rgba(255,255,255,.86)}
${P} #view .ta7 .ch318a{padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.16);font-size:.75rem;font-weight:700}
${P} #view .ta7 section.ta7c318ch button{position:relative;z-index:1;width:100%;min-height:48px;margin-top:8px;border:0;border-radius:12px;background:#fff!important;color:#6B5689!important;font:inherit;font-size:1rem;font-weight:700;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer}
${P} #view .ta7 section.ta7c318ch button *{color:#6B5689!important}
`;document.head.appendChild(s318);}
/* V3.1.317 ALYANS PARTNER: #alyans (tərəfdaşlar → məqsəd → rollar) və #alyans-<id> (xidmətlər + KAHI ilə inteqrasiya). Mətnlər koddakı mövcud tərəfdaş məlumatından; rollar və şərtlər [təsdiqlənməyib]; tibbi iddia yoxdur. */
const alImg=f=>(window.IMGD&&window.IMGD[f])||('assets/img/'+f);
const AL_P=[
 {id:'cito',n:'CitoMed',lg:'al_citomed.jpg',r:'Tibbi xidmət və laboratoriya',sub:'Xroniki Xəstəliklərin Müalicəsi Mərkəzi · klinika və laboratoriya',
  sv:[['drop','Laborator analizlər','Klinikada və ya evdə qan alma'],['check','Check-up və müayinə paketləri','Ümumi vəziyyətə baxış'],['team','Həkim qəbulu','Klinikada üz-üzə görüş']],
  ig:['Analiz nəticən yalnız sənin razılığınla həkimə çatır.','Həkim nəticəyə baxaraq fərdi qidalanma planı qurur.','Analizdən sonra səhər yeməyi — CitoMed daxilində KAHI sağlam kafe.'],
  go:[['#care-clinic','Klinikaya bax'],['#care-lab','Laboratoriya']]},
 {id:'andop',n:'ANDOP',lg:'',r:'Elmi-metodik dəstək və təhsil',sub:'Alyansın elmi-metodik tərəfdaşı',
  sv:[['book','Protokollar','Qidalanma tövsiyələri üçün elmi əsas'],['team','Mütəxəssis hazırlığı','Həkim və dietoloqlar üçün təlim'],['list','Kurslar və seminarlar','Məs. OnkoDiyetologiya Məktəbi']],
  ig:['KAHI menyusu və mütəxəssis tövsiyələri elmi-metodik əsasa söykənir.','Tərəfdaş həkimlər ANDOP təlimlərindən keçir.'],
  go:[]},
 {id:'kahi',n:'KAHI',lg:'al_kahi.png',r:'Fərdi qidalanma və izləmə',sub:'Plana uyğun yeməyi hazırlayır',
  sv:[['pkg','Fərdi menyu','Göstəricilərinə və planına uyğun'],['clock','Hər gün sağlam nahar','Götürmə və çatdırılma'],['trend','Gündəlik izləmə','myKAHI-da plan və qeydlər']],
  ig:['Həkimin planı KAHI mətbəxində gündəlik yeməyə çevrilir.','Allergiya və məhdudiyyətlərin menyuda nəzərə alınır.','myKAHI addımları bir yerdə əlaqələndirir.'],
  go:[['#compass','Planıma bax']]}];
const alLogo=(p,c)=>p.lg?`<span class="${c}"><img src="${alImg(p.lg)}" alt="${E(p.n)}"></span>`:`<span class="${c} ta7altx">${E(p.n)}</span>`;
const alHd=(e,h,l)=>`<header class="al317h"><p class="al317e">${E(e)} <span class="ta7soon">${E(t('Tezliklə'))}</span></p><h1 class="h1">${E(h)}</h1>${l?`<p class="lead">${E(l)}</p>`:''}</header>`;
const alNote=()=>`<p class="al317n">${ic('clock',16)} <span>${E(t('Alyans MVP-dən sonrakı mərhələdə açılacaq. Rollar və şərtlər üçün yazılı təsdiq gözlənilir.'))}</span></p>`;
function vAlyans(){
 const ST4=[['Analiz','CitoMed'],['Həkim','Tərəfdaş həkim'],['Süfrə','KAHI'],['İzləmə','myKAHI']];
 const RL=[['CitoMed','Analiz və klinik müayinə'],['Tərəfdaş həkimlər','Tibbi qiymətləndirmə və fərdi qidalanma planı'],['ANDOP','Elmi-metodiki tərəfdaş'],['KAHI','Plana uyğun yeməyi hazırlayır'],['myKAHI','Addımları bir yerdə əlaqələndirir']];
 return `<div class="al317 s231keep">${alHd('CitoMed · ANDOP · KAHI',t('Alyans Partner'),t('Həkim, laboratoriya və KAHI mətbəxi — bir komandada.'))}
 <h2 class="al317h2">${E(t('Tərəfdaşlar'))}</h2><div class="al317p">${AL_P.map(p=>`<button data-go="#alyans-${p.id}">${alLogo(p,'al317lg')}<b>${E(p.n)}</b><small>${E(t(p.r))}</small></button>`).join('')}</div>
 <p class="al317tip">${E(t('Xidmətləri görmək üçün tərəfdaşın loqosuna toxun.'))}</p>
 <section class="card al317c"><h2 class="al317h2">${E(t('Alyansın məqsədi'))}</h2><p>${E(t('Analiz, həkim qiymətləndirməsi və gündəlik qidalanmanı bir yolda birləşdirmək: nəticən həkimə çatır, həkimin planı KAHI mətbəxində yeməyə çevrilir, myKAHI isə hər addımı izləyir.'))}</p>
 <ol class="al317s">${ST4.map(([a,b],i)=>`<li><span>${i+1}</span><b>${E(t(a))}</b><small>${E(b==='KAHI'||b==='CitoMed'||b==='myKAHI'?b:t(b))}</small></li>`).join('')}</ol></section>
 <section class="card al317c"><h2 class="al317h2">${E(t('Kim nə edir?'))}</h2><ul class="al317r">${RL.map(([a,b])=>`<li><b>${E(t(a))}</b><span>${E(t(b))}</span></li>`).join('')}</ul>
 <small class="muted">${E(t('Hər addım ayrıca seçilir; heç biri digərinin şərti deyil.'))}</small></section>${alNote()}</div>`;}
function vAlP(id){const p=AL_P.find(x=>x.id===id);if(!p)return vAlyans();
 return `<div class="al317 s231keep"><header class="al317ph">${alLogo(p,'al317lg al317big')}<div><p class="al317e">ALYANS PARTNER <span class="ta7soon">${E(t('Tezliklə'))}</span></p><h1 class="h1">${E(p.n)}</h1><p class="lead">${E(t(p.r))}</p><small class="muted">${E(t(p.sub))}</small></div></header>
 <section class="card al317c"><h2 class="al317h2">${E(t('Təklif etdiyi xidmətlər'))}</h2><div class="list">${p.sv.map(([k,a,b])=>`<div class="li"><span class="al317i">${ic(k,20)}</span><span class="t"><b>${E(t(a))}</b><small class="muted">${E(t(b))}</small></span></div>`).join('')}</div></section>
 <section class="card al317c"><h2 class="al317h2">${E(t('KAHI ilə necə inteqrasiya olunub'))}</h2><ul class="al317g">${p.ig.map(x=>`<li>${ic('check',16)}<span>${E(t(x))}</span></li>`).join('')}</ul></section>
 ${p.go.length?`<div class="al317b">${p.go.map(([h,l],i)=>`<button class="btn${i?' o':''}" data-go="${h}">${E(t(l))}</button>`).join('')}</div>`:''}
 <h2 class="al317h2">${E(t('Digər tərəfdaşlar'))}</h2><div class="al317p al317p2">${AL_P.filter(x=>x.id!==id).map(x=>`<button data-go="#alyans-${x.id}">${alLogo(x,'al317lg')}<b>${E(x.n)}</b></button>`).join('')}</div>${alNote()}</div>`;}
if(S315){R.alyans=b=>['health',b?vAlP(b):vAlyans()];
 const st317=document.createElement('style');st317.id='al317';st317.textContent=`
${P} .ta7 .ta7al2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 12px}
${P} .ta7 .ta7al2 button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:48px;padding:0 10px;background:#fff;border:1px solid #CFE0C8;border-radius:16px;box-shadow:0 2px 8px rgba(40,60,40,.05)}
${P} .ta7 .ta7alc{display:block;width:100%;text-align:left;margin:0 0 16px;padding:14px 16px;background:#fff;border:1px solid #CFE0C8;border-radius:16px;box-shadow:0 2px 8px rgba(40,60,40,.05);font:inherit;color:#22191D;cursor:pointer}
${P} .ta7alh{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
${P} .ta7alh b{font-size:1rem;font-weight:700;letter-spacing:.04em;color:#195435}
${P} .ta7soon{display:inline-block;padding:2px 8px;border-radius:99px;background:#FFF2DE;color:#8A4B00;font-size:.75rem;font-weight:600;letter-spacing:0;vertical-align:middle}
${P} .ta7als{display:block;margin:6px 0 10px;font-size:.875rem;line-height:1.4;color:#62575B}
${P} .ta7all{display:flex;align-items:center;gap:8px}
${P} .ta7all>svg{margin-left:auto;color:#195435}
${P} :is(.ta7alg,.al317lg){display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;background:#fff;border:1px solid #E8DFD4;overflow:hidden;flex:none}
${P} :is(.ta7alg,.al317lg) img{width:100%;height:100%;object-fit:contain}
${P} .ta7altx{font-size:.75rem;font-weight:700;color:#195435;background:#E8F1E4;width:auto!important;min-width:44px;padding:0 8px;box-sizing:border-box;overflow:visible!important;white-space:nowrap}
${P} .al317 .al317h,${P} .al317 .al317ph{margin:4px 0 16px}
${P} .al317 .al317ph{display:flex;gap:14px;align-items:flex-start}
${P} .al317 .al317e{margin:0 0 4px;font-size:.75rem;font-weight:700;letter-spacing:.06em;color:#2F7A4E}
${P} .al317 .al317h2{margin:20px 0 10px;font-size:1.0625rem;font-weight:700;color:#22191D}
${P} .al317 .card .al317h2{margin-top:0}
${P} .al317 .al317p{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
${P} .al317 .al317p button{display:flex;flex-direction:column;align-items:center;gap:6px;min-height:44px;padding:14px 6px;background:#fff;border:1px solid #CFE0C8;border-radius:16px;box-shadow:0 2px 8px rgba(40,60,40,.05);font:inherit;color:#22191D;cursor:pointer;text-align:center}
${P} .al317 .al317p .al317lg{width:56px;height:56px}
${P} .al317 .al317p b{font-size:.9375rem}
${P} .al317 .al317p small{font-size:.75rem;line-height:1.3;color:#62575B}
${P} .al317 .al317p2{grid-template-columns:1fr 1fr}
${P} .al317 .al317big{width:64px;height:64px}
${P} .al317 .al317tip{margin:8px 0 0;font-size:.8125rem;color:#62575B;text-align:center}
${P} .al317 .al317c{margin:16px 0 0;padding:16px}
${P} .al317 .al317c p{margin:0 0 12px;line-height:1.45}
${P} .al317 .al317s{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
${P} .al317 .al317s li{display:flex;flex-direction:column;align-items:center;text-align:center;gap:2px}
${P} .al317 .al317s span{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:#E8F1E4;color:#195435;font-weight:700;font-size:.8125rem}
${P} .al317 .al317s b{font-size:.8125rem}
${P} .al317 .al317s small{font-size:.75rem;color:#62575B}
${P} .al317 .al317r{list-style:none;margin:0 0 10px;padding:0}
${P} .al317 .al317r li{display:flex;flex-direction:column;padding:8px 0;border-bottom:1px solid #E8DFD4}
${P} .al317 .al317r li:last-child{border-bottom:0}
${P} .al317 .al317r span{font-size:.875rem;color:#62575B}
${P} .al317 .al317i{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:12px;background:#E8F1E4;color:#195435;flex:none}
${P} .al317 .al317g{list-style:none;margin:0;padding:0}
${P} .al317 .al317g li{display:flex;gap:8px;align-items:flex-start;padding:6px 0;line-height:1.4}
${P} .al317 .al317g svg{color:#2F7A4E;flex:none;margin-top:2px}
${P} .al317 .al317b{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:16px 0 0}
${P} .al317 .al317b .btn:only-child{grid-column:1/-1}
${P} .al317 .al317n{display:flex;gap:8px;align-items:flex-start;margin:16px 0 0;padding:12px 14px;border-radius:16px;background:#FFF2DE;color:#8A4B00;font-size:.8125rem;line-height:1.4}
${P} .al317 .al317n svg{flex:none;margin-top:1px}
`;document.head.appendChild(st317);}
A.ta311q=v=>{const q=String(v||'').trim();const u=(S().ui=S().ui||{});u.mx26=u.mx26||{};u.mx26.q=q;u.mx26.e3need='';try{M.save();}catch(e){}M.go('#experts');};
document.addEventListener('submit',e=>{const f=e.target&&e.target.closest&&e.target.closest('[data-ta311q]');if(!f)return;e.preventDefault();const i=f.querySelector('input');A.ta311q(i&&i.value);},true);

/* ---------- hərəkətlər ---------- */
A.ta297order=a=>{const id=a&&a.dataset&&a.dataset.id;if(!id)return;const n0=M.cartCount?M.cartCount():0;
 if(A.add)A.add({dataset:{id}});else M.upd(()=>M.addCart(id,1));
 setTimeout(()=>{if((M.cartCount?M.cartCount():0)>n0)M.go('#nutrition-cart');},250);};
/* V3.1.328 hibrid Faza 1 (audit P1 «iki Geri»): MENYU daxili ekranlarında kontekst «Geri» (ta326bk) varsa köhnə button.back görünməz olur. display:none istifadə olunmur — f1 modulu görünməz Geri görəndə yenisini əlavə edir. ?s328=0 köhnə */
if(S328){const tb=()=>{document.documentElement.toggleAttribute('data-k328b',/^#nutrition-mk-/.test((location.hash||'').split('?')[0]));};window.addEventListener('hashchange',tb);setInterval(tb,800);tb();
 const st2=document.createElement('style');st2.textContent='html[data-k328b] body #view:has(.ta326bk) button.back:not(.ta326bk){visibility:hidden!important;position:absolute!important;left:-9999px!important;height:1px!important;min-height:0!important;overflow:hidden!important;margin:0!important;padding:0!important}';document.head.appendChild(st2);}
/* V3.1.328 hibrid Faza 1 (audit P1 «MENYU-nun iki kökü»): köhnə #nutrition-kitchen kökü yeni MENYU-ya yönləndirilir — 20+ köhnə keçid dəyişmədən işləyir. ?s328=0 köhnə */
if(S328){const K0='#nutrition-kitchen';const fix=()=>{if((location.hash||'').split('?')[0]===K0)setTimeout(()=>{if((location.hash||'').split('?')[0]===K0){try{sessionStorage.removeItem('ta297full');const u=S().ui||{};u.v61cat=null;history.replaceState(history.state,'','#nutrition-mk');window.dispatchEvent(new HashChangeEvent('hashchange'));}catch(e){location.hash='#nutrition-mk';}}},0);};
 window.addEventListener('hashchange',fix);setInterval(fix,700);fix();
 if(M.go&&!M.go.__k328){const g0=M.go;M.go=function(h){if(typeof h==='string'&&h.split('?')[0]===K0)h='#nutrition-mk';return g0.apply(this,[h].concat([].slice.call(arguments,1)));};M.go.__k328=1;}}
A.ta297cat=a=>{const v=a&&a.dataset&&a.dataset.v;if(!v)return;sessionStorage.setItem('ta297full','menu');const u=S().ui=S().ui||{};u.v61cat=null;M.render(true);
 setTimeout(()=>{try{A.v61cat({classList:{contains:()=>false},dataset:{v}},v);}catch(e){}},60);};
/* V3.1.318 (sahib): KAHI Mətbəxi tünd kartının düyməsi «KAHI Sağlam Naharı» → MENYU-da Nahar bölməsi */
if(S318)A.ta318lunch=()=>{M.go('#nutrition-mk');setTimeout(()=>{try{A.ta297cat({dataset:{v:'lunch'}});}catch(e){}},250);};
A.ta316lb=a=>{const v=a&&a.dataset&&a.dataset.v;try{if(v&&A.k27lb)A.k27lb({dataset:{k:'ty',v}});}catch(e){}M.go('#lunchbox');};
A.ta297xq=()=>{M.go('#experts');setTimeout(()=>{const q=document.getElementById('mx26q');if(q){q.focus();q.scrollIntoView({block:'center'});}},350);};
/* MENYU: yerində axtarış (fokus itmir — yalnız nəticə bloku yenilənir) */
document.addEventListener('input',e=>{const q=e.target;if(!q||q.id!=='ta7q')return;const v=q.value.trim().toLocaleLowerCase('az');const res=document.getElementById('ta7res'),mn=document.getElementById('ta7main');if(!res||!mn)return;
 if(!v){res.hidden=true;res.innerHTML='';mn.hidden=false;return;}
 const r=(M.ITEMS||[]).filter(it=>it.img&&safe(it)&&[it.n,t(it.n),it.c,(it.ing||[]).join(' '),it.d||''].join(' ').toLocaleLowerCase('az').includes(v)).slice(0,20);
 res.innerHTML=`<p class="ta7sec">${E(t('Nəticə'))} · ${r.length}</p>`+(r.length?`<section class="ta7c" style="padding-top:4px;padding-bottom:4px">${r.map(dishRow).join('')}</section>`:`<section class="ta7c"><p class="ta7mt" style="margin:0">${E(t('Heç nə tapılmadı. Başqa söz yoxla.'))}</p>${S328?`<button class="ta7o" style="margin-top:10px" data-go="#ai">${E(t('AI Asistandan soruş'))}${ic('chev',16)}</button>`:''}</section>`);
 res.hidden=false;mn.hidden=true;});
A.ta301view=a=>{const v=a&&a.dataset&&a.dataset.v;try{if(v==='1')localStorage.setItem('kahi_ta_classic','1');else localStorage.removeItem('kahi_ta_classic');}catch(e){}
 sessionStorage.removeItem('ta297full');M.render(true);try{(document.scrollingElement||document.documentElement).scrollTop=0;}catch(e){}
 try{M.toast&&M.toast(t(v==='1'?'Klassik görünüş':'Yeni görünüş'));}catch(e){}};
A.ta297full=a=>{const v=a&&a.dataset&&a.dataset.v;sessionStorage.setItem('ta297full',v||'');
 /* V3.1.327 (sahib: «gündəliyi ümumiyyətlə qaldıraq»): tam plan görünüşündə «Gündəlik» yoxdur — bu gün PLANIM-in əsas ekranındadır; açılış Həftəlik */
 if(S325c&&v==='plan'){try{if((S().planView||'day')==='day'){S().planView='week';M.save();}}catch(e){}}M.render(true);};
A.ta297slot=a=>{const d=a.dataset.d,v=a.dataset.v;location.hash='#experts-'+d;setTimeout(()=>{try{A.e3quick({dataset:{d}},v);}catch(e){}},260);};
window.addEventListener('hashchange',()=>{sessionStorage.removeItem('ta297full');});
/* tab düyməsi (kökdə təkrar) → A-ya qayıt */
window.addEventListener('click',e=>{const tb=e.target.closest&&e.target.closest('#tabs [data-go]');if(!tb)return;let ch=false;
 if(sessionStorage.getItem('ta297full')){sessionStorage.removeItem('ta297full');ch=true;}
 const u=S().ui||{};if(tb.getAttribute('data-go')==='#nutrition-mk'&&u.v61cat){u.v61cat=null;try{M.save();}catch(x){}ch=true;}
 if(ch&&tb.getAttribute('data-go')===location.hash)setTimeout(()=>M.render(true),0);},true);

/* ---------- marşrut bağlama ---------- */
/* V3.1.301 (sahib: «A variant ekranlarının ən aşağısında Klassik görünüşə keçid olsun ki müqayisə edim»). Seçim localStorage-da saxlanılır. */
const classic=()=>{try{return localStorage.getItem('kahi_ta_classic')==='1';}catch(e){return false;}};
const on=()=>cust()&&!classic();
/* V3.1.310: sahib qərarı — ƏSAS klassik qalır (A yalnız ?s310=0 ilə) */
const S310=!/[?&]s310=0\b/.test(QS);
const oH=R.home;R.home=function(b){if(on()&&!b&&!S310){if(hasPlan()){const h=vHome();if(h)return ['home',h];}else if(!busy()){const h=vGuest();if(h)return ['home',h];}}return oH.apply(this,arguments);};
/* V3.1.326 (sahib: «bu səhifəyə girəndə geri qayıtmaq olmur»): «Hədəf və hesablama…», «Bütün xidmətlər» tam görünüşü eyni ünvanda açılır —
   tab kökündə Geri gizli olduğuna görə çıxış yox idi. İndi yuxarıda «Geri» → A ekranına qayıdır. ?s325=0 köhnə. */
const bk326=r=>{try{if(S325c&&on()&&r&&typeof r[1]==='string'&&sessionStorage.getItem('ta297full'))return [r[0],`<button type="button" class="ta326bk" data-act="ta297back"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>${E(t('Geri'))}</button>`+r[1]].concat(r.slice(2));}catch(e){}return r;};
A.ta297back=()=>{sessionStorage.removeItem('ta297full');if(S328&&/^#nutrition-mk-/.test((location.hash||'').split('?')[0])){try{const u=S().ui||{};u.v61cat=null;}catch(e){}M.go('#nutrition-mk');}else M.render(true);try{(document.scrollingElement||document.documentElement).scrollTop=0;}catch(e){}};
const oN=R.nutrition;R.nutrition=function(b,c){if(on()&&!c){if(b==='mk'&&!full('menu')){const h=vMenu();if(h)return ['nutrition',h];}
 if(b==='plan'&&hasPlan()&&!full('plan')){const h=vPlan();if(h)return ['nutrition',h];}
 if(b==='plan'&&!hasPlan()&&!full('plan')){const r=oN.apply(this,arguments);const h=r&&typeof r[1]==='string'?vPlanG(r[1]):null;if(h)return ['nutrition',h];return r;}}return bk326(oN.apply(this,arguments));};
const oL=R.lifestyle;if(oL)R.lifestyle=function(b,c){if(on()&&!b&&!c){const h=vLs();if(h)return ['lifestyle',h];}return oL.apply(this,arguments);};
/* Mütəxəssis tabı: 2026-12-06 köhnə dizayna qaytarılmışdı (vCare bağlanmır); sahib B1 «Alyans yolu»nu seçdi (V3.1.302, ?s302=0). */
const oCa=R.care;if(oCa&&(S302||S311))R.care=function(b,c){if(on()&&!b&&!c&&!full('care')){const h=S311?vMx311():vAly();if(h)return ['health',h];}return bk326(oCa.apply(this,arguments));};
/* çərçivə təmizliyi: köhnə qatların #view-ə əlavə etdiyi başlıq/blokları gizlət; dil seçicisini standart başlığa köçür */
function tidy(){const v=document.getElementById('view');if(!v)return;const w=v.querySelector(':scope>.ta7');if(!w)return;
 try{const pd=getComputedStyle(v).paddingLeft;if(w.style.getPropertyValue('--ta7pad')!==pd)w.style.setProperty('--ta7pad',pd);const c=w.querySelector('.ta7car');if(c&&c.scrollLeft&&!c.dataset.t0){c.dataset.t0='1';c.scrollLeft=0;}}catch(e){}
 for(const c of v.children)if(c!==w&&!c.classList.contains('ta7')&&c.style.display!=='none')c.style.setProperty('display','none','important');
 const rg=w.querySelector('.ta7hd .ta7rg');const pill=[...document.querySelectorAll('#view .i18w')].find(x=>!rg||!rg.contains(x));
 if(rg&&pill&&!rg.querySelector('.i18w'))rg.insertBefore(pill,rg.firstChild);
 if(rg&&!rg.querySelector('.i18w')&&M.I18N&&M.I18N.pill)rg.insertAdjacentHTML('afterbegin',M.I18N.pill());
 /* köhnə başlıq qatı (ds.js) bizim başlığı «mənimsəyib» sinif əlavə edir — standart ölçünü qoru */
 const hd=w.querySelector('.ta7hd');if(hd&&hd.classList.contains('ds-hd'))hd.classList.remove('ds-hd');
 const h1=hd&&hd.querySelector('h1');if(h1&&h1.classList.contains('ds-h1b')){h1.classList.remove('ds-h1b');h1.removeAttribute('aria-level');}}
/* klassik görünüşdə 4 tab kökünün ən aşağısında «Yeni görünüşə qayıt» */
function cmp(){const v=document.getElementById('view');if(!v||!cust()||!classic())return;const h=(location.hash||'#home').split('?')[0];
 const ok=(!S310&&(h==='#home'||h===''||h==='#'))||h==='#nutrition-mk'||h==='#lifestyle'||h==='#nutrition-plan'||((S302||S311)&&h==='#care');
 const ex=v.querySelector(':scope>.ta301b');if(!ok){if(ex)ex.remove();return;}if(ex&&ex===v.lastElementChild)return;if(ex)ex.remove();
 v.insertAdjacentHTML('beforeend',`<button class="ta301b" data-act="ta301view" data-v="0">${E(t('Yeni görünüşə qayıt'))}</button>`);}
/* aktiv tab: düymənin öz rəngində yüngül fon (sahib: «hansı tab aktivdir bilinmir»). Başqa qatlar fonu !important ilə sıfırladığı üçün inline yazılır. */
function tabBg(){document.querySelectorAll('#tabs button').forEach(b=>{const on=b.getAttribute('aria-current')==='page';
 if(!on){if(b.dataset.tbg){b.style.removeProperty('background');b.style.removeProperty('border-radius');delete b.dataset.tbg;}return;}
 const TC={'#home':'25,84,53','#nutrition-mk':'164,80,42','#nutrition-plan':'79,106,30','#lifestyle':'107,86,137','#care':'44,79,115'};const c=TC[b.dataset.go];if(!c)return;const v=`rgba(${c},.13)`;if(b.dataset.tbg===v)return;
 b.style.setProperty('background',v,'important');b.style.setProperty('border-radius','16px','important');b.dataset.tbg=v;});}
/* V3.1.316 (sahib: «boş yerlərə səhifənin tələbinə uyğun ən məntiqli kart»): boş səbət / ödəniş — altında «Tez başla» LançBox kartları */
function cartQ(){if(!S315)return;const v=document.getElementById('view');if(!v)return;const h=(location.hash||'').split('?')[0];
 const ex=v.querySelector('.ta7q316');if(!/^#(nutrition-cart|checkout)$/.test(h)||!v.querySelector('.empty')){if(ex)ex.remove();return;}if(ex)return;
 const e=v.querySelector('.empty');const host=e.closest('section')||e;host.insertAdjacentHTML('afterend',`<div class="q316 ta7q316"><p class="q316h">${E(t('Tez başla'))}</p>${lbCards(ls())}</div>`);}
const noDay327=()=>{if(!S325c)return;const b=document.querySelector('#view [data-seg="pv"][data-v="day"]');if(b){if(b.getAttribute('aria-pressed')==='true'||b.getAttribute('aria-selected')==='true'){try{S().planView='week';M.save();setTimeout(()=>M.render(true),0);}catch(e){}}b.remove();}};
/* V3.1.327 (sahib: «geri qayıtma düyməsi yoxdur»): tab kökünə səhifədəki keçidlə (məs. ƏSAS «Planıma bax») gəlinibsə yuxarıda «Geri» görünür → əvvəlki ekran. Tab panelindən gəlinəndə görünmür. */
const ROOT327=['#home','#nutrition-mk','#nutrition-plan','#lifestyle','#care'];
window.addEventListener('click',e=>{if(!S325c)return;const g=e.target.closest&&e.target.closest('[data-go]');if(!g)return;const to=(g.getAttribute('data-go')||'').split('?')[0];
 if(g.closest('#tabs,nav.tabs,.tabs')){sessionStorage.removeItem('k327b');return;}
 if(ROOT327.includes(to)&&to!==location.hash)sessionStorage.setItem('k327b',JSON.stringify({to,from:location.hash||'#home'}));},true);
const back327=()=>{if(!S325c)return;let b=null;try{b=JSON.parse(sessionStorage.getItem('k327b')||'null');}catch(e){}const v=document.getElementById('view');if(!v)return;
 if(!b||b.to!==location.hash.split('?')[0]||sessionStorage.getItem('ta297full')){const x=v.querySelector(':scope .k327bk');if(x&&!sessionStorage.getItem('ta297full'))x.remove();return;}
 if(v.querySelector('.k327bk,.ta326bk'))return;const host=v.querySelector('.ta7')||v;host.insertAdjacentHTML('afterbegin',`<button type="button" class="ta326bk k327bk ta7bk327" data-act="k327back"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>${E(t('Geri'))}</button>`);};
A.k327back=()=>{let b=null;try{b=JSON.parse(sessionStorage.getItem('k327b')||'null');}catch(e){}sessionStorage.removeItem('k327b');M.go((b&&b.from)||'#home');};
/* V3.1.327 (sahib: «bu hissə daha yığcam olsun»): #sub-delivery — ünvan sahələri 4 sütunda, saat aralıqları bir sırada, təkrar izahlar gizli */
const dl327=()=>{const on=S327m&&location.hash.split('?')[0]==='#sub-delivery';document.documentElement.toggleAttribute('data-k327dl',on);};
{const st=document.createElement('style');st.textContent=`html[data-k327dl] #view section.card{padding:14px 14px!important;gap:8px!important;margin-bottom:12px!important}
html[data-k327dl] #view section.card>b+small.muted{display:none!important}
html[data-k327dl] #view section.card>.chips.wrap+small.muted{display:none!important}
html[data-k327dl] #view section.card>b{font-size:.9375rem}
html[data-k327dl] #view .ad220 label.f small{display:inline!important;font-size:.6875rem!important;margin-left:3px;font-weight:400}
html[data-k327dl] #view .ad220 label.f br{display:none}
html[data-k327dl] #view .ad220{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px!important;align-items:end}
html[data-k327dl] #view .ad220>*{grid-column:1/-1;margin:0!important}
html[data-k327dl] #view .ad220>.g220{display:contents!important}
html[data-k327dl] #view .ad220>.g220>label{grid-column:auto!important;margin:0!important}
html[data-k327dl] #view .ad220 label.f{font-size:.75rem!important;gap:2px!important;color:#62575B}
html[data-k327dl] #view .ad220 label.f small.muted{display:inline!important;font-size:.6875rem!important;margin-left:3px}
html[data-k327dl] #view .ad220 input:not([type=checkbox]),html[data-k327dl] #view .ad220 select{min-height:44px!important;padding:8px 10px!important;font-size:.9375rem!important}
html[data-k327dl] #view .ad220 .chips{gap:6px!important}html[data-k327dl] #view .ad220 .chips .chip{min-height:36px!important;padding:0 14px!important}
html[data-k327dl] #view .ad220 .h220{font-size:.8125rem!important}
html[data-k327dl] #view section.card>.chips.wrap{display:grid!important;grid-template-columns:repeat(3,1fr);gap:6px!important}
html[data-k327dl] #view section.card>.chips.wrap .chip{min-height:44px!important;padding:0 4px!important;font-size:.8125rem!important;justify-content:center}
html[data-k327dl] #view small.f1fee{display:block;font-size:.75rem!important;line-height:1.4;margin:-4px 4px 12px!important;color:#62575B}
html[data-k327dl] #view .otp191{display:none!important}
html[data-k327dl] #view section.card small.muted{font-size:.75rem!important;line-height:1.4}`;document.head.appendChild(st);}
let tq=0;const tsch=()=>{if(!tq)tq=setTimeout(()=>{tq=0;tidy();cmp();tabBg();cartQ();noDay327();back327();dl327();},40);};
const vv=document.getElementById('view');if(vv&&window.MutationObserver)new MutationObserver(tsch).observe(vv,{childList:true,subtree:true});
window.addEventListener('hashchange',()=>{setTimeout(tidy,200);try{dl327();}catch(e){}});
M.TA297={tidy,vHome,vMenu,vPlan,vLs,vCare,RG}; /* RG: V3.1.445 sg445.js başlığı */
/* V3.1.327 (sahib: «plan düzəldərkən bu səhifə ortada qalır, artıqdır»): «KAHI-dan sifariş edirəm» seçilibsə və abunə yoxdursa,
   plan hazır olan kimi PLANIM ara səhifəsi yerinə birbaşa abunə axınına (#sub-start) keçir. ?s325=0 köhnə */
setTimeout(()=>{const oF=A.finish;if(!oF||oF.__k327)return;A.finish=function(){const had=hasPlan();const r=oF.apply(this,arguments);
 try{const p=S().profile||{},sb=S().sub||{};if(S325c&&!had&&p.setup&&p.prep==='kahi'&&!/^(active|paused)$/.test(sb.status||''))setTimeout(()=>{M.go('#sub-start');},60);}catch(e){}return r;};A.finish.__k327=1;},0);
})();
