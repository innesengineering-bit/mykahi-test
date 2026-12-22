/* MyKAHI V3.1.238 · Bu gün — «Günün ritmi» (Signature: gündəlik sağlamlıq mərkəzi). Söndürücü: ?s238=0 (ti-base.js) */
/* T1 (V3.1.238). Yalnız müştəri rejimi, yalnız #home (ti-base TI.on('today') qarmağı; sahib rejimində ti-base çağırmır).
   Ana ekran: Salam → «Növbəti addım» (bir kontekst kartı) → «Günün ritmi» (Səhər · Nahar · Qəlyanaltı · Şam, «indi» nişanı, hər öyünün REAL vəziyyəti)
   → göstəricilər (yalnız bu gün qeyd olunmuş data: plan icrası, su, hərəkət; data yoxdursa göstərilmir — saxta rəqəm yoxdur).
   Vəziyyət mənbələri: plan — M.nutritionToday() (ST.eaten[bu gün] = yeyildi), sifariş — ST.orders (o.when.d bu gün, o.when.s saatı → öyün),
   görüş — M.E3.next() (cm-care.js) və ya köhnə M.CARE.reqs(); saat — new Date() (?cmnow test saatı cm-commerce.js-də Date-i sürüşdürür).
   Birləşdirilən (GİZLƏDİLƏN, silinmir) köhnə kartlar: Planım kartı (.cm230plan), aktiv sifariş/görüş kartları (.cm230act), vərdiş kartı (.cm230hab),
   «Bugünkü addımın» (article.h3n) və onun «Menyuya bax» sırası (.s233hb); Alətlər — «KAHI ilə əlaqə», «Sifarişlərim», «Hamısı» (qalanı «Hamısı»da).
   Toxunulmur: E1 mövsüm HomeStyle kartı (.s237hs), abunə kartı (.s232hs), allergiya qaydası (Z1 nişanı plan yeməyinin yanında saxlanılır). */
(function(){'use strict';
const M=window.MK,TI=window.TI;if(window.TI_OFF||!M||!TI)return; /* ?s238=0 (tətbiq və ya qabıq ünvanı) — heç nə etmir */
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=()=>M.ST||{};
const root=document.documentElement;
const pad=n=>String(n).padStart(2,'0');
const hm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const today=()=>{try{return M.TODAY();}catch(e){const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes();};

/* ═════ Stil — yalnız html[data-ti="today"] altında (sahib rejimində data-ti yoxdur) */
const CSS=`
html[data-ti="today"] body #view>.h50>section.ti1:not(#_a){display:block!important}
section.ti1{margin:14px 0 0}
.ti1 .ti-hero{position:relative;overflow:hidden;padding:16px 16px 14px}
.ti1h .ti-eyebrow{display:flex;align-items:center;gap:6px}
.ti1h h2{margin:6px 0 4px;font-family:'DM Sans',inherit;font-size:20px;line-height:1.2;font-weight:700;color:#14281C;letter-spacing:-.01em}
.ti1h p{margin:0;font-size:14px;line-height:1.45;color:#3E4A42}
.ti1h .ti1z{display:inline-block;margin-top:4px;font-size:12.5px;font-style:normal;color:#8A3B12}
.ti1h .ti1a{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.ti1h .ti1a .btn{min-height:44px;width:auto;flex:0 1 auto;padding-left:18px;padding-right:18px}
.ti1h .ti1s{display:flex;align-items:center;gap:8px;width:100%;margin-top:10px;padding:8px 0 0;min-height:44px;border:0;border-top:1px solid var(--ti-line);background:none;font:inherit;font-size:13.5px;color:#22191D;text-align:left;cursor:pointer}
.ti1h .ti1s b{font-weight:700}.ti1h .ti1s span{flex:1;min-width:0}.ti1h .ti1s i{font-style:normal;font-weight:700;color:var(--ti)}
.ti1h::after{content:'';position:absolute;right:-28px;top:-28px;width:96px;height:96px;border-radius:50%;border:14px solid var(--ti-line);opacity:.55;pointer-events:none}
.ti1r{margin-top:12px;background:#fff;border:1px solid #F3EDE4;border-radius:20px;padding:14px 10px 12px;box-shadow:0 1px 2px rgba(34,25,29,.04)}
.ti1r .ti1hd{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding:0 6px 8px}
.ti1r .ti1hd small{font-size:12px;color:#5d5559}
.ti1w{position:relative}
.ti1w .ti1ln{position:absolute;left:12.5%;right:12.5%;top:38px;height:3px;border-radius:3px;background:var(--ti-line)}
.ti1w .ti1ln i{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--ti)}
.ti1w .ti1now{position:absolute;top:26px;width:0;z-index:2;pointer-events:none}
.ti1w .ti1now::after{content:'';position:absolute;left:-6px;top:8.5px;width:12px;height:12px;border-radius:50%;background:var(--ti);box-shadow:0 0 0 3px #fff,0 0 0 5px var(--ti-line)}
.ti1t button.cur .dt{box-shadow:0 0 0 4px var(--ti-line)}
ol.ti1t{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;position:relative;z-index:1}
ol.ti1t>li{min-width:0;display:flex}
.ti1t button{flex:1;min-width:0;min-height:44px;display:flex;flex-direction:column;align-items:center;gap:3px;padding:4px 3px 8px;border:1px solid transparent;border-radius:16px;background:none;font:inherit;color:#22191D;text-align:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
.ti1t button:focus-visible{outline:2px solid var(--ti);outline-offset:1px}
.ti1t button.cur{background:var(--ti-soft);border-color:var(--ti-line)}
.ti1t .tm{font-size:11px;color:#5d5559;font-variant-numeric:tabular-nums;height:15px}
.ti1t .dt{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;background:#fff;border:2px dashed #E8DFD4;color:#8a8185;margin:3px 0 2px}
.ti1t .eaten .dt{background:var(--ti);border:2px solid var(--ti);color:var(--ti-ink)}
.ti1t .order .dt{background:#fff;border:2px solid var(--ti);color:var(--ti)}
.ti1t .plan .dt{background:var(--ti-bg);border:2px solid var(--ti);color:var(--ti)}
.ti1t .nm{font-size:13px;font-weight:700;line-height:1.2;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ti1t .st{font-size:11.5px;line-height:1.25;color:#5d5559;font-weight:600}
.ti1t .eaten .st,.ti1t .order .st,.ti1t .plan .st{color:var(--ti)}
.ti1t .ds{font-size:11.5px;line-height:1.25;color:#3E4A42;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word;max-width:100%}
.ti1t .z{font-size:11px;font-style:normal;color:#8A3B12;line-height:1.2}
ul.ti1v{list-style:none;margin:10px 4px 0;padding:10px 2px 0;border-top:1px solid #F1EBE2;display:flex;gap:8px;flex-wrap:wrap}
ul.ti1v li{flex:1 1 0;min-width:88px;display:flex;flex-direction:column;gap:4px}
ul.ti1v small{font-size:11.5px;color:#5d5559}ul.ti1v b{font-size:14px;font-variant-numeric:tabular-nums;color:#22191D}
ul.ti1v .br{height:5px;border-radius:5px;background:var(--ti-bg);overflow:hidden}ul.ti1v .br i{display:block;height:100%;border-radius:5px;background:var(--ti)}
.ti1r .ti1lf{display:flex;align-items:center;justify-content:space-between;gap:8px;width:calc(100% - 8px);margin:8px 4px 0;padding:6px 2px;min-height:44px;border:0;border-top:1px solid #F1EBE2;background:none;font:inherit;font-size:13.5px;font-weight:600;color:var(--ti);text-align:left;cursor:pointer}
@keyframes ti1in{from{transform:translateY(8px)}to{transform:none}} /* yalnız hərəkət, şəffaflıq yox: fon iframe-də animasiya dayansa belə məzmun görünür */
.ti1.ti1new .ti-hero,.ti1.ti1new .ti1r{animation:ti1in .22s ease-out both}.ti1.ti1new .ti1r{animation-delay:.04s}
@media (prefers-reduced-motion:reduce){.ti1.ti1new .ti-hero,.ti1.ti1new .ti1r{animation:none}}
/* birləşdirilən köhnə kartlar — gizlədilir (silinmir); yalnız «Günün ritmi» çəkiləndə */
html[data-ti="today"].ti1on body #view:not(#_a):not(#_b)>.h50 .cm230w>.cm230plan,
html[data-ti="today"].ti1on body #view:not(#_a):not(#_b)>.h50 .cm230w>.cm230act,
html[data-ti="today"].ti1on body #view:not(#_a):not(#_b)>.h50 .cm230w>.cm230hab,
html[data-ti="today"].ti1on body #view:not(#_a):not(#_b)>.h50>section.h3>article.h3n,
html[data-ti="today"].ti1on body #view:not(#_a):not(#_b)>.h50 .s233hb{display:none!important}
html[data-ti="today"].ti1on body #view:not(#_a):not(#_b):not(#_c) nav.ql52 .ql52i:not(.s231c):not([data-go="#profile-orders"]):not([data-go="#scan"]):not(.all199){display:none!important}
/* ≤10 əməl: mövsüm HomeStyle kartı görünəndə «Su və hərəkəti qeyd et» sətri çıxır (Planım/Hamısı-da qalır) */
html[data-ti="today"].ti1on body #view>.h50:has(.s237hs) .ti1lf{display:none}
html.th82 .ti1r,.app.th82 .ti1r{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12)}
`;
function style(){if(document.getElementById('ti1css'))return;const s=document.createElement('style');s.id='ti1css';s.textContent=CSS;document.head.appendChild(s);}

/* ═════ İkonlar */
const P={check:'<path d="m5 12.5 4.2 4L19 7"/>',truck:'<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
 dot:'<circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',plus:'<path d="M12 7v10M7 12h10"/>',
 sun:'<circle cx="12" cy="12" r="3.6"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
 team:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.8-3.4 3-5 6-5s5.2 1.6 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 15c2.6 0 4.3 1.4 5 4"/>'};
const ic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||16}" height="${s||16}" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;

/* ═════ Öyünlər: zaman xəttində yeri (dəq) və plan slot adları */
const SLOTS=[
 {k:'b',n:'Səhər',full:'Səhər yeməyi',at:8*60,a:6*60,b:11*60,plan:['Səhər yeməyi']},
 {k:'l',n:'Nahar',full:'Nahar',at:13*60,a:11*60,b:16*60,plan:['Nahar']},
 {k:'s',n:'Ara öyün',full:'Ara öyün',at:16*60,a:16*60,b:17*60+30,plan:['Qəlyanaltı','Ara öyün','Ara öyün']},
 {k:'d',n:'Şam',full:'Şam yeməyi',at:19*60,a:17*60+30,b:22*60,plan:['Şam yeməyi','Şam yeməyi']}];
/* «indi» nişanının yeri: sütun mərkəzləri 12.5/37.5/62.5/87.5 % → 08:00/13:00/16:00/19:00; 06:00 → 0 %, 22:00 → 100 % */
const KN=[[6*60,0],[8*60,12.5],[13*60,37.5],[16*60,62.5],[19*60,87.5],[22*60,100]];
function pos(m){if(m<=KN[0][0])return 0;for(let i=1;i<KN.length;i++){const [x1,y1]=KN[i],[x0,y0]=KN[i-1];if(m<=x1)return y0+(y1-y0)*(m-x0)/(x1-x0);}return 100;}
const slotOfTime=m=>m<11*60?0:m<16*60?1:m<17*60+30?2:3;
const slotOfOrder=s=>{const x=/^(\d{1,2}):(\d{2})/.exec(String(s||''));if(!x)return -1;const h=+x[1];return h<11?0:h<16?1:h<17?2:3;};

/* ═════ Real vəziyyət */
const hasPlan=()=>{try{const p=S().profile||{};return !!(p.setup&&M.goal&&M.goal());}catch(e){return false;}};
const hltOff=()=>{try{const c=M.LEGAL.L().c.HLT;return !!(c&&c.st==='withdrawn');}catch(e){return false;}};
const isPick=o=>!!o&&(o.pickup||o.pickup0||/^(Götürmə)/.test(o.how0||o.how||''));
const stK=o=>Math.min(3,(o&&o.stage)||0);
const live=o=>o&&o.id&&!o.demo&&!o.cancelled&&stK(o)<3;
const PST=['Qəbul edildi','Hazırlanır','Hazırdır, götürə bilərsən','Götürüldü'],DST=['Qəbul edildi','Hazırlanır','Yoldadır','Çatdırıldı'];
const stTxt=o=>t((isPick(o)?PST:DST)[stK(o)]);
const readyK=o=>o&&o.when&&o.when.d?o.when.d+' '+(o.when.s||'99'):String((o&&o.at)||'9999')+' 99';
const liveOrders=()=>(S().orders||[]).filter(live).sort((a,b)=>readyK(a)<readyK(b)?-1:readyK(a)>readyK(b)?1:0);
const z1=m=>{try{const Z=M.Z1;return !!(Z&&Z.hasAl()&&Z.unvMeal(m));}catch(e){return false;}};
const MONS=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const dLbl=k=>{const T=today();if(k===T)return t('bu gün');const d=new Date(k+'T12:00:00');if(isNaN(d))return k;const tm=new Date(T+'T12:00:00');tm.setDate(tm.getDate()+1);
 if(d.toDateString()===tm.toDateString())return t('sabah');return d.getDate()+' '+MONS[d.getMonth()];};
function lunchWin(){let a=12,cut=15*60+30;try{const L=(M.OW&&M.OW.get&&M.OW.get('lunch'))||{};const m=/(\d{1,2}):\d{2}/.exec(L.window||'');if(m)a=+m[1];if(L.cutH!=null)cut=(+L.cutH)*60+(+L.cutM||0);}catch(e){}return {a,cut};}
function booking(){
 try{const X=M.E3;const b=X&&X.next&&X.next();if(b){const st=Date.parse(b.start);
  return {go:'#experts-bk-'+b.id,who:X.docName(b.specialist_id),when:X.when(b),sub:[X.fmtName(b.format),X.stName(b.status)].filter(Boolean).join(' · '),soon:!isNaN(st)&&st-Date.now()<36*3600e3,today:!isNaN(st)&&new Date(st).toDateString()===new Date().toDateString()};}}catch(e){}
 try{const q=((M.CARE&&M.CARE.reqs())||[]).find(x=>x&&!x.mx&&x.st!=='x'&&x.st!=='done'&&(x.stg||0)<3);if(q){let who=q.n||'';try{if(q.doc&&M.MX26&&M.MX26.BY[q.doc])who=M.MX26.BY[q.doc].n;}catch(e){}
  return {go:q.doc?'#experts-'+q.doc:'#care-r-'+q.id,who:who||t('Mütəxəssis müraciəti'),when:[q.day?dLbl(q.day):'',t(q.slot||'')].filter(Boolean).join(' · '),sub:'',soon:q.day===today(),today:q.day===today()};}}catch(e){}
 return null;}

function state(){
 const T=today(),now=nowMin(),plan=hasPlan(),locked=plan&&hltOff();
 let n={ms:[],e:[],n:0,done:0};if(plan&&!locked){try{n=M.nutritionToday()||n;}catch(e){}}
 const eaten=new Set(n.e||[]);const ms=(n.ms||[]).filter(Boolean);
 const ords=liveOrders();
 const slots=SLOTS.map((s,i)=>{const mine=ms.filter(m=>s.plan.includes(m.slot));const ate=mine.filter(m=>eaten.has(m.key));
  const o=ords.find(x=>x.when&&x.when.d===T&&slotOfOrder(x.when.s)===i);
  let st='empty';if(mine.length&&ate.length===mine.length)st='eaten';else if(o)st='order';else if(mine.length)st='plan';
  return Object.assign({},s,{i,mine,ate,o,st,past:now>=s.b,cur:slotOfTime(now)===i});});
 return {T,now,plan,locked,n,slots,ords,bk:booking()};}

/* ═════ «Növbəti addım» — bir əsas mesaj */
function nextStep(x){const L=x.slots[1];const dow=new Date().getDay();const wk=dow>=1&&dow<=5;const lw=lunchWin();
 const oToday=x.ords.find(o=>o.when&&o.when.d===x.T)||null;const oAny=x.ords[0]||null;
 const ordStep=o=>({k:'order',ey:t('Sifarişin'),h:stTxt(o),p:[o.when&&o.when.d?dLbl(o.when.d)+(o.when.s?' · '+o.when.s:''):'',o.id].filter(Boolean).join(' · '),cta:t('Statusu izlə'),go:'#track-'+o.id,ref:'o'});
 const bkStep=b=>({k:'appt',ey:t('Görüşün'),h:b.who,p:[b.when,b.sub].filter(Boolean).join(' · '),cta:t('Görüşə bax'),go:b.go,ref:'b'});
 if(oToday)return ordStep(oToday);
 if(x.bk&&x.bk.today)return bkStep(x.bk);
 if(x.locked)return {k:'locked',ey:t('Planım'),h:t('Plan bağlıdır'),p:t('Sağlamlıq razılığı geri götürülüb — planı açmaq üçün razılığı yenidən ver.'),cta:t('Razılığa bax'),go:'#legal'};
 if(!x.plan)return {k:'noplan'}; /* V3.1.321 (sahib 2026-12-07): köhnə «Növbəti addım · Planın hələ yoxdur · Planını qur» kartı və boş «Günün ritmi» silindi — plansız ƏSAS yalnız dizayn ekranıdır */
 if(wk&&L.st!=='eaten'&&L.st!=='order'&&x.now>=11*60&&x.now<lw.cut){const m=L.mine[0];
  return {k:'lunch',ey:t('Nahar vaxtı')+' · '+t('sifariş')+' '+hm(lw.cut)+'-'+t('dək'),h:t('Naharı seç'),p:m?t('Planında')+': '+m.dish:t('LançBox və nahar yeməkləri'),z:m&&z1(m),cta:t('Naharı seç'),
   go:m&&m.mid?'#nutrition-meal-'+m.mid:'',act:m&&m.mid?'':'ti1lunch'};}
 if(oAny)return ordStep(oAny);
 if(x.bk&&x.bk.soon)return bkStep(x.bk);
 const nx=x.slots.find(s=>s.mine.length&&s.st==='plan'&&x.now<s.b);
 if(nx){const m=nx.mine.find(mm=>!nx.ate.includes(mm))||nx.mine[0];return {k:'meal',ey:t('Növbəti öyün')+' · '+hm(nx.at),h:t(nx.full),p:m.dish+(m.kcal?' · '+m.kcal+' '+t('kkal'):''),z:z1(m),cta:t('Planıma bax'),go:'#nutrition-plan'};}
 const left=x.slots.filter(s=>s.st==='plan').length;
 if(left)return {k:'log',ey:t('Günün sonu'),h:t('Yediklərini qeyd et'),p:t('Planda qeyd olunmamış öyün')+': '+left+'. '+t('Qeyd et — sabahkı plan daha dəqiq olsun.'),cta:t('Planıma bax'),go:'#nutrition-plan'};
 if(x.bk)return bkStep(x.bk);
 return {k:'done',ey:t('Bu gün'),h:t('Günün öyünləri qeyd olundu'),p:t('Afərin — sabahın planına baxa bilərsən.'),cta:t('Planıma bax'),go:'#nutrition-plan'};}

/* ═════ HTML */
function heroHTML(x,s){const btn=s.go?`<button class="btn" type="button" data-go="${E(s.go)}">${E(s.cta)}</button>`:`<button class="btn" type="button" data-act="${E(s.act)}">${E(s.cta)}</button>`;
 /* ikinci vacib iş (sifariş və ya görüş) — bir sətir; köhnə ayrıca kartları əvəz edir */
 let sec='';const o=x.ords[0]; /* ikinci sətir varsa «Su və hərəkət» sətri gizlənir (≤10 əməl) */
 if(s.ref!=='o'&&o)sec=`<button class="ti1s" type="button" data-go="#track-${E(o.id)}">${ic('truck',18)}<span><b>${E(t('Sifarişin'))}:</b> ${E(stTxt(o))}${o.when&&o.when.d?' · '+E(dLbl(o.when.d))+(o.when.s?' '+E(o.when.s):''):''}</span><i aria-hidden="true">→</i></button>`;
 else if(s.ref!=='b'&&x.bk)sec=`<button class="ti1s" type="button" data-go="${E(x.bk.go)}">${ic('team',18)}<span><b>${E(t('Görüşün'))}:</b> ${E(x.bk.who)}${x.bk.when?' · '+E(x.bk.when):''}</span><i aria-hidden="true">→</i></button>`;
 return `<div class="ti-hero ti1h" role="group" aria-label="${E(t('Növbəti addım'))}"><span class="ti-eyebrow"><span class="ti-dot" aria-hidden="true"></span>${E(s.ey)}</span>
 <h2>${E(s.h)}</h2><p>${E(s.p)}</p>${s.z?`<em class="ti1z">⚠ ${E(t('tərkib təsdiqlənməyib'))}</em>`:''}<div class="ti1a">${btn}</div>${sec}</div>`;}
function slotHTML(x,s){const m=s.mine.find(mm=>!s.ate.includes(mm))||s.mine[0];let st,ds='',go,dot,say;
 if(s.st==='eaten'){st=t('Yeyildi');dot=ic('check',15);ds=s.mine.length>1?s.mine.length+' '+t('yemək'):(m?m.dish:'');go='#nutrition-plan';say=t('Plana bax');}
 else if(s.st==='order'){st=stTxt(s.o);dot=ic('truck',15);ds=(s.o.when&&s.o.when.s)||s.o.id;go='#track-'+s.o.id;say=t('Statusu izlə');}
 else if(s.st==='plan'){st=s.ate.length?s.ate.length+'/'+s.mine.length+' '+t('yeyildi'):(s.past?t('Qeyd yoxdur'):t('Planda'));dot=ic('dot',15);ds=m?m.dish:'';go='#nutrition-plan';say=t('Plana bax');}
 else{st=x.plan&&!x.locked?t('Planda yoxdur'):s.past?t('Qeyd yoxdur'):t('Seç');dot=ic('plus',14);go=s.k==='l'?'':'#nutrition-mk';say=t('Menyuya bax');}
 const zz=s.st==='plan'&&m&&z1(m);const tm=hm(s.at);
 const lab=`${t(s.full)}, ${tm}${s.cur?' ('+t('indi')+')':''}: ${st}${ds?' — '+ds:''}${zz?' — '+t('tərkib təsdiqlənməyib'):''}. ${say}`;
 const nav=go?`data-go="${E(go)}"`:'data-act="ti1lunch"';
 return `<li><button type="button" class="${s.st}${s.cur?' cur':''}" ${nav} aria-label="${E(lab)}"${s.cur?' aria-current="time"':''}><span class="tm" aria-hidden="true">${tm}</span><span class="dt" aria-hidden="true">${dot}</span><span class="nm" aria-hidden="true">${E(t(s.n))}</span><span class="st" aria-hidden="true">${E(st)}</span>${ds?`<span class="ds" aria-hidden="true">${E(ds)}</span>`:''}${zz?`<em class="z" aria-hidden="true">⚠ ${E(t('tərkib'))}</em>`:''}</button></li>`;}
const fmtN=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
function vitals(x){const out=[];const pf=S().profile||{};let l=null;try{l=(S().log||{})[x.T]||null;}catch(e){}if(l&&l.demo)l=null;
 if(x.plan&&!x.locked&&x.n.n){out.push([t('Plan icrası'),x.n.done+' / '+x.n.n+' '+t('öyün'),x.n.done/x.n.n]);}
 if(l&&(+l.water||0)>0){const g=+pf.water||8;out.push([t('Su'),(+l.water)+' / '+g+' '+t('stəkan'),(+l.water)/g]);}
 if(l&&(+l.steps||0)>0){const g=+pf.steps||7000;out.push([t('Hərəkət'),fmtN(+l.steps)+' '+t('addım'),(+l.steps)/g]);}
 else if(l&&(+l.act||0)>0){const g=+pf.act||30;out.push([t('Hərəkət'),(+l.act)+' / '+g+' '+t('dəq'),(+l.act)/g]);}
 return out;}
function html(x){const s=nextStep(x);
 if(s.k==='noplan'){let k='',inner='';try{if(M.F1&&M.F1.heroKind){k=M.F1.heroKind()||'';inner=k?M.F1.heroHTML(k):'';}}catch(e){console.error('ti1 np',e);}
  return `<div class="ti-hero ti1h"${k?` data-f1k="${E(k)}"`:''} role="group" aria-label="${E(t('Əsas'))}">${inner}</div>`;}
 const p=pos(x.now);
 /* xəttin dolu hissəsi: birinci sütun mərkəzindən «indi»yə qədər (12.5 %–87.5 % aralığına görə) */
 const fill=Math.max(0,Math.min(100,(p-12.5)/75*100));
 const V=vitals(x);
 const vt=V.length?`<ul class="ti1v" aria-label="${E(t('Bu günün göstəriciləri'))}">${V.map(([a,b,r])=>`<li><small>${E(a)}</small><b>${E(b)}</b><span class="br" aria-hidden="true"><i style="width:${Math.round(Math.max(0,Math.min(1,r))*100)}%"></i></span></li>`).join('')}</ul>`:'';
 const lf=`<button class="ti1lf" type="button" data-go="#lifestyle"><span>${E(t('Su və hərəkəti qeyd et'))}</span><span class="k521ar" aria-hidden="true"></span></button>`;
 const hero=heroHTML(x,s);const two=hero.indexOf('class="ti1s"')>=0;
 return hero+`<div class="ti1r" role="group" aria-labelledby="ti1rh"><div class="ti1hd"><span class="ti-eyebrow" id="ti1rh">${E(t('Günün ritmi'))}</span><small>${E(t('indi'))} ${hm(x.now)}</small></div>
 <div class="ti1w"><span class="ti1ln" aria-hidden="true"><i style="width:${fill.toFixed(1)}%"></i></span>${[12.5,37.5,62.5,87.5].some(c=>Math.abs(c-p)<7)?'':`<span class="ti1now" style="left:${p.toFixed(1)}%" aria-hidden="true"></span>`}
 <ol class="ti1t" aria-label="${E(t('Bu günün öyünləri'))}">${x.slots.map(z=>slotHTML(x,z)).join('')}</ol></div>${vt}${two?'':lf}</div>`;}

/* ═════ Nahar menyusu: LançBox kateqoriyası (yoxdursa — Menyu) */
const A=M.ACT||{};
A.ti1lunch=()=>{try{if(A.v61cat){A.v61cat(null,'lunch');setTimeout(()=>{if(!/^#nutrition-(kitchen|mk)/.test(location.hash))M.go('#nutrition-mk');},60);return;}}catch(e){}M.go('#nutrition-mk');};

/* ═════ Render (ti-base qarmağı) — idempotent: imza eynidirsə və yerindədirsə toxunulmur */
let seen=false;
const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return s.length+':'+h.toString(36);};
function render(v,hash){const h=String(hash||'#home').split('?')[0];
 if(h!=='#home'){root.classList.remove('ti1on');return;}
 const box=v.querySelector(':scope > .h50');const hi=box&&box.querySelector(':scope > .hi50w');if(!hi){root.classList.remove('ti1on');return;}
 style();let x;try{x=state();}catch(e){console.error('ti1',e);root.classList.remove('ti1on');return;}
 const out=html(x);const sig=hsh(out);let w=box.querySelector(':scope > section.ti1');
 if(w&&w.dataset.sig===sig&&w.previousElementSibling===hi){root.classList.add('ti1on');keep(box);return;}
 if(!w){w=document.createElement('section');w.className='ti1'+(seen?'':' ti1new');w.setAttribute('data-ti-own','');w.setAttribute('aria-label',t('Bu gün'));seen=true;}
 w.dataset.sig=sig;w.innerHTML=out;if(w.previousElementSibling!==hi)hi.after(w);root.classList.add('ti1on');keep(box);}
TI.on('today',render);
/* ana ekranın sonrakı qatları (.h50 daxilində) bölmələri yenidən düzür — «Günün ritmi» həmişə salamdan dərhal sonra qalır */
const OBS=new WeakSet();
function keep(box){if(OBS.has(box))return;OBS.add(box);
 new MutationObserver(()=>{if(!root.classList.contains('ti1on'))return;const hi=box.querySelector(':scope > .hi50w'),w=box.querySelector(':scope > section.ti1');if(hi&&w&&w.previousElementSibling!==hi)hi.after(w);}).observe(box,{childList:true});}
/* «indi» nişanı dəqiqədə bir yenilənir (yalnız ana ekran görünəndə) */
setInterval(()=>{if(document.hidden||TI.owner())return;if((location.hash||'#home').split('?')[0]!=='#home')return;const v=document.getElementById('view');if(v&&root.dataset.ti==='today'){/* V3.1.327 (sahib: «plan aktiv olanda ara sıra belə ekran çıxır»): yalnız render yox — bütün qatlar (f1-today «choose», ds256, sg325) yenidən tətbiq olunsun, yoxsa köhnə «Növbəti öyün · Günün ritmi» dəqiqədə bir qayıdırdı */if(window.TI&&TI.refresh)TI.refresh();else render(v,'#home');}},60000);
})();
