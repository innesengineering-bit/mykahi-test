/* MyKAHI V3.1.240 · Faza 1 · Bu gün — «Bu gün» qeyd mərkəzi, seqment girişi, abunə kartı (Roadmap 1.1, 1.2, 1.3-Bu gün). Söndürücü: ?s240=0. Mənbə: docs/product-audit/07 */
/* G1 (V3.1.240). ti-today.js-i əvəz etmir — TI.on('today') qarmağından SONRA onun DOM-unu genişləndirir (idempotent, data-f1 işarələri).
   1) Ritm öyününə toxunuş → alt pəncərə: «Yedim ✓» (A.eat — F0 snapşotu ST.eatSnap işləyir), «Başqa şey yedim» (ST.f1extra — istifadəçinin öz qeydi),
      «Sifariş et» (yemək səhifəsi → mövcud «add» yolu, allergiya yoxlaması F0-da), «Dəyiş» (#nutrition-swap-…), «Planımda bax» (öyünə sürüşmə).
      Su +1 / addım +1000 Bu gün-də (köhnə #lifestyle sətri əvəzinə). A1-07, A5-10, A5-22.
   2) Axşam «Günü bağla» (20:00-dən və ya son öyün +90 dəq): qeyd olunan öyünlər + su; qeydsiz öyünlər üçün «Yediklərini qeyd et». A1-17, A5-17.
   3) Fasilədən qayıdış (≥3 gün; ST.ui.f1lv — son ziyarət): «Xoş gəldin» — «Çəkini yenilə», «Planı yoxla». A5-17.
   4) İlk açılış (plan, sifariş, abunə yoxdur): «Bu gün nə istəyirsən?» (ST.ui.f1seg); plansız istifadəçiyə iş günü nahar vaxtı nahar addımı; dəyər cümləsi; ad. A1-08, A1-12, A1-21, A5-20.
   5) Aktiv/fasilədə abunə: növbəti çatdırılma, proqram, «Abunəm». A5-04.
   H3 (V3.1.241, tur 7): U5 — bir öyün sayı: salam altı, «Günü bağla» və «Plan icrası» eyni mənbədən (M.nutritionToday: yeyilən / plandakı öyün; G3 mealCount ilə eyni 5);
      ritmdə bir düyündə 2 yemək varsa «×2». U6 — nahar mətni H1 M.F1.lunchStatus(now)-dan (yoxdursa köhnə hesab); həftəsonu bağlı olduğu əvvəlcədən deyilir.
   Ana ekran ≤10 əməl: artıq olanda əvvəl Sürətli keçidlərdəki FoodScan (o, «Başqa şey yedim»dədir), sonra boş «Sifarişlərim», sonra addım düyməsi gizlənir. */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s240=0\b/.test(QS)){window.F1_TODAY_OFF=true;return;}
const S318=!/[?&]s318=0\b/.test(QS);
const M=window.MK,TI=window.TI;if(window.TI_OFF||!M||!TI)return;
const F1=M.F1=M.F1||{};
F1.heroKind=()=>heroKind();F1.heroHTML=k=>heroHTML(k); /* V3.1.321: ti-today plansız istifadəçidə köhnə kartı çəkməsin — dizayn hero-sunu birbaşa çəkir */
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const S=()=>M.ST||{};
const UI=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const save=()=>{try{M.save();}catch(e){}};
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const root=document.documentElement;
const pad=n=>String(n).padStart(2,'0');
const hm=m=>pad(Math.floor(m/60))+':'+pad(m%60);
const today=()=>{try{return M.TODAY();}catch(e){const d=new Date();return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}};
const nowMin=()=>{const d=new Date();return d.getHours()*60+d.getMinutes();};
const dayDiff=(a,b)=>Math.round((Date.parse(b+'T12:00:00')-Date.parse(a+'T12:00:00'))/864e5);
const go=h=>{try{M.go(h);}catch(e){location.hash=h;}};
const rerender=()=>{try{TI.refresh();}catch(e){}};

/* ═════ Öyünlər (ti-today ilə eyni sıra) */
const SL=[{k:'b',n:'Səhər yeməyi',at:8*60,plan:['Səhər yeməyi']},{k:'l',n:'Nahar',at:13*60,plan:['Nahar']},
 {k:'s',n:'Ara öyün',at:16*60,plan:['Qəlyanaltı','Ara öyün','Ara öyün']},{k:'d',n:'Şam yeməyi',at:19*60,plan:['Şam yeməyi','Şam yeməyi']}];
const hasPlan=()=>{try{const p=S().profile||{};return !!(p.setup&&M.goal&&M.goal());}catch(e){return false;}};
const hltOff=()=>{try{const c=M.LEGAL.L().c.HLT;return !!(c&&c.st==='withdrawn');}catch(e){return false;}};
const planOn=()=>hasPlan()&&!hltOff();
function nt(){if(!planOn())return {ms:[],e:[],n:0,done:0};try{return M.nutritionToday()||{ms:[],e:[]};}catch(e){return {ms:[],e:[]};}}
function slotMeals(i,n){n=n||nt();const s=SL[i];const ms=(n.ms||[]).filter(m=>m&&s.plan.includes(m.slot));const e=new Set(n.e||[]);
 return {ms,ate:ms.filter(m=>e.has(m.key)),left:ms.filter(m=>!e.has(m.key))};}
const liveOrd=o=>o&&o.id&&!o.demo&&!o.cancelled&&Math.min(3,o.stage||0)<3;
const orders=()=>(S().orders||[]).filter(liveOrd);
const realOrders=()=>(S().orders||[]).filter(o=>o&&o.id&&!o.demo);
const slotOfOrder=s=>{const x=/^(\d{1,2}):(\d{2})/.exec(String(s||''));if(!x)return -1;const h=+x[1];return h<11?0:h<16?1:h<17?2:3;};
const orderIn=i=>orders().find(o=>o.when&&o.when.d===today()&&slotOfOrder(o.when.s)===i)||null;
const subOn=()=>{const s=S().sub;return !!(s&&(s.status==='active'||s.status==='paused'));};
const name=()=>{const n=String((S().profile||{}).name||'').trim();return n.split(/\s+/)[0]||'';};

/* ═════ «Başqa şey yedim» — istifadəçinin öz qeydi (plan icrasına qatılmır; kkal təxminidir) */
/* Vahid anbar: G3 M.F1.logOther/otherOn (ST.f1p.other — Planım-ın «Qəbul edilib» cəminə düşür). Yoxdursa — köhnə ST.f1extra (ehtiyat). */
const G3f=()=>typeof F1.logOther==='function'&&typeof F1.otherOn==='function';
const G3SL=['Səhər yeməyi','Nahar','Ara öyün','Şam yeməyi'];
const idxOf=sl=>{const i=SL.findIndex(s=>s.k===sl||s.plan.includes(sl)||s.n===sl);return i>=0?i:(/Ara|Qəlyanaltı/.test(sl||'')?2:-1);};
const tHM=a=>{if(typeof a==='string')return a;const d=new Date(+a||0);return isNaN(d)?'':hm(d.getHours()*60+d.getMinutes());};
function xStore(){const s=S();if(!s.f1extra||typeof s.f1extra!=='object')s.f1extra={};return s.f1extra;}
function raw(d){d=d||today();if(G3f()){try{return F1.otherOn(d)||[];}catch(e){return [];}}return xStore()[d]||[];}
const extraOf=d=>raw(d).map(x=>({slot:(SL[idxOf(x.slot)]||{}).k||'',n:x.name||x.n||'',kcal:+x.kcal>0?+x.kcal:null,at:tHM(x.at),src:'user'}));
F1.extraOf=extraOf;
/* bir dəfəlik köçürmə: ST.f1extra → G3 anbarı, sonra ST.f1extra silinir */
function migrate(){if(!G3f())return;const s=S();const X=s.f1extra;if(!X||typeof X!=='object')return;let ok=true;
 Object.keys(X).forEach(d=>{(X[d]||[]).forEach(x=>{const i=idxOf(x.slot);try{if(!F1.logOther(G3SL[i>=0?i:1],{name:x.n,kcal:+x.kcal||0,p:0},d))ok=false;}catch(e){ok=false;}});});
 if(ok){delete s.f1extra;save();}}
function addExtra(i,n,kcal){if(G3f()){try{F1.logOther(G3SL[i],{name:n,kcal:kcal>0?Math.round(kcal):0,p:0});return;}catch(e){}}
 const st=xStore();const k=today();const L=st[k]=st[k]||[];
 L.push({slot:SL[i].k,n:String(n).slice(0,80),kcal:kcal>0?Math.round(kcal):null,src:'user',at:hm(nowMin())});
 const lim=M.addDays?M.addDays(k,-60):'';Object.keys(st).forEach(d=>{if(lim&&d<lim)delete st[d];});save();}
function delExtra(i,j){const L=raw();let c=-1;for(let x=0;x<L.length;x++){if(idxOf(L[x].slot)===i&&++c===j){L.splice(x,1);break;}}save();}
const extraIn=i=>extraOf().filter(x=>x.slot===SL[i].k);
F1.logged=i=>{const sm=slotMeals(i);return sm.ate.length>0||extraIn(i).length>0;};
/* U5 · vahid öyün sayı (G3 M.F1.mealCount): salam altı, «Günü bağla» və «Plan icrası» eyni rəqəm. «Başqa şey yedim» öyün sayına qatılmır. */
function mealsDone(n){n=n||nt();const ms=n.ms||[];const e=new Set(n.e||[]);
 let mc=null;try{if(typeof F1.mealCount==='function')mc=F1.mealCount();}catch(x){}
 if(mc&&mc.total&&ms.length){/* G3: əsas öyün = slot (bütün yeməkləri yeyilibsə «yeyildi»), ara öyün = hər yemək */
  const snk=m=>/Qəlyanaltı|Ara ö/i.test(m.slot||'');const main={};let sd=0;ms.forEach(m=>{if(snk(m)){if(e.has(m.key))sd++;}else{const o=main[m.slot]=main[m.slot]||{a:0,b:0};o.a++;if(e.has(m.key))o.b++;}});
  const md=Object.values(main).filter(o=>o.a&&o.b===o.a).length;return {done:Math.min(md+sd,mc.total),tot:mc.total};}
 const tot=+n.n||ms.length;const done=n.done!=null?+n.done:ms.filter(m=>e.has(m.key)).length;return {done:Math.min(done,tot),tot};}
F1.mealsDone=()=>mealsDone();

/* ═════ Son ziyarət və fasilə (≥3 gün) */
const BOOT={prev:null,gap:0};
function visit(){const u=UI();const T=today();if(u.f1lv===T)return;BOOT.prev=u.f1lv||null;
 if(BOOT.prev){const g=dayDiff(BOOT.prev,T);if(g>=3){u.f1wb=T;u.f1wbg=g;}}u.f1lv=T;save();}
const welcome=()=>{const u=UI();return u.f1wb===today()&&!u.f1wbx;};

/* ═════ Abunə — növbəti çatdırılma */
function subNext(){try{if(typeof F1.subNext==='function'&&F1.subNext!==subNextOwn){const r=F1.subNext();
 if(r&&r.date)return {status:'active',date:r.date,slot:r.slot||'',prog:r.program||r.prog||'',dish:r.dish||'',sample:!!r.sample,how:r.pickup?t('götürmə'):t('çatdırılma')};}}catch(e){}return subNextOwn();}
function subNextOwn(){const s=S().sub;if(!s||!(s.status==='active'||s.status==='paused'))return null;
 let prog='';try{const P=M.B56&&M.B56.PROG;const p=P&&(P[s.prog]||P.std);if(p)prog=p.n+(s.prog==='gofit'&&s.tier?' · '+s.tier+' '+t('kkal'):'');}catch(e){}
 const slot=s.slot||'';let d=null;
 if(s.status==='active'){try{const X=M.S11;const T=today();const end=/(\d{1,2}):(\d{2})\s*$/.exec(slot);const endM=end?(+end[1])*60+(+end[2]):12*60;
  let k=nowMin()<endM?T:(M.addDays?M.addDays(T,1):T);for(let i=0;i<30&&X&&X.isDelDay;i++){if(X.isDelDay(k)){d=k;break;}k=M.addDays(k,1);}}catch(e){}}
 return {status:s.status,prog,slot,date:d,how:s.fulfil==='pickup'?t('götürmə'):t('çatdırılma')};}
const MONS=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const dLbl=k=>{const T=today();if(k===T)return t('bu gün');if(M.addDays&&k===M.addDays(T,1))return t('sabah');const d=new Date(k+'T12:00:00');return isNaN(d)?k:d.getDate()+' '+MONS[d.getMonth()];};

/* ═════ Stil */
const CSS=`
.f1sh{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-end;justify-content:center}
.f1sh .bd{position:absolute;inset:0;background:rgba(20,16,18,.45)}
.f1sh .pn{position:relative;width:100%;max-width:520px;max-height:86%;overflow:auto;background:#fff;border-radius:22px 22px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -6px 24px rgba(0,0,0,.18);animation:f1up .2s ease-out}
@keyframes f1up{from{transform:translateY(24px)}to{transform:none}}
@media (prefers-reduced-motion:reduce){.f1sh .pn{animation:none}.f1fx{animation:none!important}}
.f1sh .ey{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#195435}
.f1sh h3{margin:4px 0 6px;font-size:19px;line-height:1.25;color:#14281C}
.f1sh p{margin:0 0 8px;font-size:14px;line-height:1.45;color:#3E4A42}
.f1sh .mk{font-size:12.5px;color:#5d5559}
.f1sh .bt{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.f1sh .bt .btn{min-height:48px;width:100%}
.f1sh ul{list-style:none;margin:6px 0 0;padding:0;display:flex;flex-direction:column;gap:6px}
.f1sh li{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #F3EDE4;border-radius:16px;font-size:14px;color:#22191D}
.f1sh li span{flex:1;min-width:0}.f1sh li small{display:block;color:#5d5559;font-size:12px}
.f1sh li .btn{min-height:44px;width:auto;flex:0 0 auto;padding:0 14px}
.f1sh label{display:block;font-size:13px;font-weight:600;color:#22191D;margin:10px 0 4px}
.f1sh input{width:100%;box-sizing:border-box;min-height:44px;padding:8px 12px;border:1px solid #E8DFD4;border-radius:12px;font:inherit;font-size:16px;background:#fff;color:#22191D}
.f1sh .ok{color:#195435;font-weight:700}
.f1q{display:flex;gap:8px;margin:8px 4px 0;padding-top:8px;border-top:1px solid #F1EBE2}
.f1q button{flex:1 1 0;min-width:0;min-height:44px;display:flex;align-items:center;justify-content:center;gap:6px;border:1px solid var(--ti-line);border-radius:16px;background:var(--ti-soft);font:inherit;font-size:13.5px;font-weight:700;color:#195435;cursor:pointer}
.f1q button small{font-weight:600;color:#3E4A42}
.f1q button:focus-visible,.f1sub button:focus-visible,.f1ch button:focus-visible{outline:2px solid var(--ti);outline-offset:1px}
.ti1t .f1x{font-size:11px;line-height:1.2;color:#195435;font-weight:600}
.f1sub{display:flex;align-items:center;gap:10px;margin-top:12px;padding:12px 12px;background:#fff;border:1px solid #F3EDE4;border-radius:16px}
.f1sub .t{flex:1;min-width:0}.f1sub .t b{display:block;font-size:14.5px;color:#22191D}.f1sub .t small{display:block;font-size:12.5px;line-height:1.35;color:#3E4A42}
.f1sub .ey{font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-weight:700;color:#195435}
.f1sub button{min-height:44px;flex:0 0 auto;padding:0 14px;border-radius:12px;border:1px solid var(--ti-line);background:var(--ti-soft);font:inherit;font-size:13.5px;font-weight:700;color:#195435;cursor:pointer}
.f1sub.f329{display:block;padding:14px}
.f329t{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
.f329 .ey{color:#A02240}
.f1sub .f329b{min-height:36px;padding:0 12px;border-radius:999px;border:1px solid #8F8278;background:#FFFFFF;color:#22191D;font-size:.8125rem}
.f329r{display:flex;align-items:center;gap:12px}
.f329d{flex:none;width:56px;height:60px;border-radius:14px;background:#FBEAED;color:#6E1426;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.f329d b{font-size:1.5rem;font-weight:800}.f329d small{font-size:.75rem;font-weight:700;margin-top:3px;text-transform:uppercase;letter-spacing:.04em}
.f329dp{color:#A02240}
.f329i{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.f329l{display:inline-flex;align-items:center;gap:6px;font-size:.8125rem;color:#62575B}
.f329w{font-size:1.25rem;font-weight:800;color:#22191D;line-height:1.2}
.f329m{list-style:none;margin:12px 0 0;padding:12px 0 0;border-top:1px dashed #E8DFD4;display:flex;flex-direction:column;gap:8px}
.f329m li{display:flex;align-items:center;gap:10px;font-size:.875rem;color:#22191D;line-height:1.3}
.f329m img{width:40px;height:40px;border-radius:50%;object-fit:cover;flex:none;box-shadow:0 0 0 2px #FFFFFF,0 0 0 3px #E8DFD4}
.f329n{width:40px;height:40px;border-radius:50%;background:#F3EDE4;color:#8F8278;display:grid;place-items:center;flex:none}
.f329s{display:block;margin-top:8px;font-size:.75rem;color:#62575B}
/* V3.1.329 (sahib: «kartlar arası çox boşluq»): ƏSAS-da görünməyən boş cm230w bloku flex gap-ı ikiqat edirdi (48px → 24px) */
html body #view .h50>div.cm230w{display:contents!important}
.f1ch{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.f1ch button{min-height:48px;display:flex;align-items:center;gap:10px;padding:8px 14px;border-radius:16px;border:1px solid var(--ti-line);background:#fff;font:inherit;text-align:left;color:#22191D;cursor:pointer}
.f1ch button b{display:block;font-size:14.5px}.f1ch button small{display:block;font-size:12.5px;color:#3E4A42}
.f1ch button span{flex:1;min-width:0}.f1ch button i{font-style:normal;font-weight:700;color:#195435}
.ti1h .f1sm{display:block;margin-top:6px;font-size:13px;color:#3E4A42}
.ti1h .f1wk{margin:6px 0 2px;font-weight:600;color:#5A3B12}.ti1t .f1n{font-weight:600;color:#195435}
html[data-ti="today"] body #view>.h50 section.ti1[data-f1] .ti1lf{display:none!important}
html[data-ti="today"] body #view .f1hid:not(#_a):not(#_b){display:none!important}
html.th82 .f1sub,.app.th82 .f1sub,.app.th82 .f1ch button{background:rgba(255,255,255,.06);border-color:rgba(255,255,255,.12);color:inherit}
`;
function style(){if(document.getElementById('f1tcss'))return;const s=document.createElement('style');s.id='f1tcss';s.textContent=CSS;document.head.appendChild(s);}

/* ═════ Alt pəncərə */
function closeSheet(){document.querySelectorAll('.f1sh').forEach(x=>x.remove());}
window.addEventListener('hashchange',closeSheet);
function sheet(id,html,btns,onMount){closeSheet();style();const w=document.createElement('div');w.className='f1sh cm230keep';w.setAttribute('data-ti-own','');
 w.innerHTML=`<div class="bd"></div><div class="pn" role="dialog" aria-modal="true" aria-labelledby="${id}">${html}<div class="bt"></div></div>`;
 const bt=w.querySelector('.bt');
 (btns||[]).forEach(([l,fn,k])=>{const b=document.createElement('button');b.type='button';b.className='btn full'+(k==='pri'?'':' o');b.textContent=l;
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(fn&&fn(w)===false)return;closeSheet();});bt.appendChild(b);});
 w.querySelector('.bd').addEventListener('click',closeSheet);
 w.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();});
 w.addEventListener('click',e=>{e.stopPropagation();}); /* tətbiqin data-go/data-act ötürücüsünə getməsin */
 document.body.appendChild(w);if(onMount)onMount(w);setTimeout(()=>{const f=w.querySelector('input,ul .btn,.bt button');if(f)f.focus();},30);return w;}

/* ═════ Planım-da öyünə sürüşmə (G3 M.F1.planFocus verirsə — o) */
function planFocus(i,key){try{if(typeof F1.planFocus==='function'){F1.planFocus(['breakfast','lunch','snack','dinner'][i],key);return;}}catch(e){}
 UI().f1pf={key:key||'',slot:SL[i].plan[0],at:Date.now()};go('#nutrition-plan');}
function doFocus(v){const u=UI();const f=u.f1pf;if(!f)return;if(Date.now()-f.at>8000){delete u.f1pf;return;}
 let el=null;if(f.key)el=v.querySelector(`[data-act="eat"][data-k="${CSS.escape?CSS.escape(f.key):f.key}"]`);
 if(!el){const all=[...v.querySelectorAll('[data-act="eat"][data-k]')];el=all.find(b=>{const c=b.closest('.slotg');return c&&c.textContent.indexOf(f.slot)>=0;})||null;}
 if(!el)return;delete u.f1pf;const c=el.closest('.slotg,.meal,.card,article,li')||el;
 const sc=()=>{try{c.scrollIntoView({block:'center'});}catch(e){c.scrollIntoView();}};
 setTimeout(()=>{sc();c.style.outline='3px solid var(--ti,#4F6A1E)';c.style.outlineOffset='2px';setTimeout(()=>{c.style.outline='';c.style.outlineOffset='';},1800);},60);
 setTimeout(()=>{if(c.isConnected){const r=c.getBoundingClientRect();if(r.top<0||r.top>innerHeight*.7)sc();}},450);}
TI.on('plan',(v,h)=>{if(/^#nutrition-plan/.test(String(h||'')))doFocus(v);});

/* ═════ Öyün vərəqi */
function eat(key){try{const A=M.ACT;if(A&&A.eat)A.eat({dataset:{k:key}});}catch(e){console.error('f1 eat',e);}}
function orderGo(i,m){try{const kp=m&&M.kahiOf&&M.kahiOf(m);if(kp&&kp.item&&kp.item.id){go('#nutrition-meal-'+kp.item.id);return;}}catch(e){}
 if(i===1&&M.ACT&&M.ACT.ti1lunch){M.ACT.ti1lunch();return;}go('#nutrition-mk');}
function swapGo(m){const p=String(m.key||'').split(':');const d=m.d!=null?m.d:p[0],ix=m.i!=null?m.i:p[1];go('#nutrition-swap-'+d+'_'+ix);}
function slotSheet(i){const s=SL[i];const n=nt();const sm=slotMeals(i,n);const o=orderIn(i);const ex=extraIn(i);const plan=planOn();
 const st=sm.ms.length&&!sm.left.length?t('Qeyd olundu'):o?t('Sifariş var'):sm.ms.length?(nowMin()>=s.at+90?t('Qeyd yoxdur'):t('Planda')):t('Planda yoxdur');
 const z=m=>{try{return !!(M.Z1&&M.Z1.hasAl()&&M.Z1.unvMeal(m));}catch(e){return false;}};
 const li=sm.ms.map(m=>{const on=sm.ate.includes(m);return `<li><span>${E(m.dish)}<small>${m.kcal?E(m.kcal)+' '+E(t('kkal'))+' · ':''}${on?`<b class="ok">${E(t('yedim ✓'))}</b>`:E(t('planda'))}${z(m)?' · ⚠ '+E(t('tərkib təsdiqlənməyib')):''}</small></span><button type="button" class="btn${on?' o':''}" data-f1eat="${E(m.key)}">${on?E(t('Geri götür')):E(t('Yedim ✓'))}</button></li>`;}).join('')
  +ex.map((x,j)=>`<li><span>${E(x.n)}<small>${E(t('öz qeydin'))}${x.kcal?' · ~'+E(x.kcal)+' '+E(t('kkal')):''} · ${E(x.at)}</small></span><button type="button" class="btn o" data-f1del="${j}">${E(t('Sil'))}</button></li>`).join('');
 const m0=sm.left[0]||sm.ms[0]||null;const B=[];
 B.push([t('Başqa şey yedim'),()=>{freeSheet(i);return false;}]);
 if(o)B.push([t('Statusu izlə'),()=>go('#track-'+o.id)]);
 else B.push([t('Sifariş et'),()=>orderGo(i,m0)]);
 if(plan&&sm.left.length)B.push([t('Dəyiş'),()=>swapGo(sm.left[0])]);
 if(plan&&sm.ms.length)B.push([t('Planımda bax'),()=>planFocus(i,(m0||{}).key)]);
 if(!hasPlan())B.push([t('Şəxsi plan qur'),()=>go('#nutrition-goal')]);
 B.push([t('Bağla'),null]);
 const w=sheet('f1ssh',`<span class="ey">${E(hm(s.at))} · ${E(st)}</span><h3 id="f1ssh">${E(t(s.n))}</h3>${li?`<ul>${li}</ul>`:`<p>${E(plan?t('Bu öyün planında yoxdur.'):t('Planın yoxdur — yediyini özün qeyd edə və ya KAHI-dan sifariş edə bilərsən.'))}</p>`}`,B);
 w.querySelectorAll('[data-f1eat]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();eat(b.dataset.f1eat);closeSheet();
  try{M.toast(sm.ate.some(m=>m.key===b.dataset.f1eat)?t('Qeyd geri götürüldü'):t('Qeyd olundu ✓'));}catch(e2){}rerender();}));
 w.querySelectorAll('[data-f1del]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();delExtra(i,+b.dataset.f1del);closeSheet();rerender();try{M.render(true);}catch(e2){}}));}
function freeSheet(i){const s=SL[i];
 const w=sheet('f1fsh',`<span class="ey">${E(t(s.n))}</span><h3 id="f1fsh">${E(t('Başqa şey yedim'))}</h3><p class="mk">${E(G3f()?t('Öz qeydindir: KAHI yoxlamır, kalori sənin təxminindir (boş qalsa 0 sayılır). Planım-da «Qəbul edilib» cəminə əlavə olunur.'):t('Öz qeydindir: KAHI yoxlamır, kalori sənin təxminindir. Plan icrasına qatılmır.'))}</p>
  <label for="f1fn">${E(t('Nə yedin?'))}</label><input id="f1fn" type="text" maxlength="80" autocomplete="off" placeholder="${E(t('məs. toyuqlu salat'))}">
  <label for="f1fk">${E(t('Təxmini kalori (istəyə görə)'))}</label><input id="f1fk" type="number" inputmode="numeric" min="0" max="3000" placeholder="${E(t('bilmirəmsə — boş saxla'))}">`,
 [[t('Yadda saxla'),w2=>{const n=(w2.querySelector('#f1fn').value||'').trim();const k=parseInt(w2.querySelector('#f1fk').value,10);
   if(!n){try{M.toast(t('Nə yediyini yaz'));}catch(e){}w2.querySelector('#f1fn').focus();return false;}
   addExtra(i,n,k>0&&k<=3000?k:0);try{M.toast(t('Qeyd olundu ✓'));}catch(e){}setTimeout(()=>{rerender();try{M.render(true);}catch(e){}},0);},'pri'],
  [t('FoodScan ilə yoxla'),()=>go('#scan')],[t('Bağla'),null]]);
 w.querySelector('#f1fk').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();w.querySelector('.bt button').click();}});}
F1.slotSheet=k=>{const i=SL.findIndex(s=>s.k===k);if(i>=0)slotSheet(i);};

/* ritm öyününə toxunuş — ti-today-in data-go keçidindən əvvəl tutulur */
window.addEventListener('click',e=>{if(owner())return;const b=e.target&&e.target.closest&&e.target.closest('section.ti1 ol.ti1t button');if(!b)return;
 if((location.hash||'#home').split('?')[0]!=='#home')return;const li=b.closest('li');const i=li?[...li.parentNode.children].indexOf(li):-1;if(i<0||i>3)return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();slotSheet(i);},true);

/* ═════ Axşam «Günü bağla» */
function evening(){const now=nowMin();const n=nt();const last=SL.slice().reverse().find((s,ri)=>slotMeals(3-ri,n).ms.length);
 return now>=20*60||(last&&now>=last.at+90&&now>=17*60);}
function closeSheetDay(){const n=nt();const rows=SL.map((s,i)=>({s,i,sm:slotMeals(i,n),ex:extraIn(i)})).filter(r=>r.sm.left.length&&!r.ex.length);
 const li=rows.map(r=>r.sm.left.map(m=>`<li><span>${E(t(r.s.n))}<small>${E(m.dish)}</small></span><button type="button" class="btn" data-f1eat="${E(m.key)}">${E(t('Yedim ✓'))}</button></li>`).join('')
  +`<li><span>${E(t(r.s.n))}<small>${E(t('başqa şey yemisənsə'))}</small></span><button type="button" class="btn o" data-f1oth="${r.i}">${E(t('Başqa'))}</button></li>`).join('');
 const w=sheet('f1csh',`<span class="ey">${E(t('Günü bağla'))}</span><h3 id="f1csh">${E(t('Yediklərini qeyd et'))}</h3><p class="mk">${E(t('Yalnız həqiqətən yediyini qeyd et — sabahkı plan buna görə dəqiqləşir.'))}</p><ul>${li}</ul>`,[[t('Hazırdır'),null,'pri']]);
 w.querySelectorAll('[data-f1eat]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();eat(b.dataset.f1eat);b.disabled=true;b.textContent=t('Qeyd olundu ✓');b.className='btn o';rerender();}));
 w.querySelectorAll('[data-f1oth]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();freeSheet(+b.dataset.f1oth);}));}

/* ═════ Hero variantları (ti-today hero-nun içi dəyişdirilir; onun ikinci sətri .ti1s saxlanılır) */
const SEGS0=[['lunch','Nahar sifariş et',/[?&]s250=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()))?'Günün yeməyi və LançBox · KAHI mətbəxi':'LançBox — götürmə · menyu yeməyi — çatdırılma 16:00-dan'],['plan','Şəxsi plan qur','5 sual · ~3 dəq · pulsuz'],['expert','Mütəxəssislə danış','Dietoloq və həkim']];
const N254=!/[?&]s254=0\b/.test(QS);
const N263=!/[?&]s263=0\b/.test(QS); /* V3.1.263: ƏSAS State E (NutriDoc kodu) + prioritet qaydası F */
const docOn=()=>{try{return !!(S().acct||{}).doctor;}catch(e){return false;}}; /* V3.1.254: ƏSAS — ekosistem girişi (4 yol, Lifestyle daxil) */
const SEGS=N254?[['plan','Mənə uyğun planı qur','5 sual · ~3 dəq · pulsuz'],['lunch','Sağlam yemək seç','KAHI mətbəxi — səhər, nahar, şam'],['expert','Mütəxəssisdən dəstək al','Dietoloq və həkim'],['ls','Sağlam vərdişlə başla','Hərəkət, yuxu, su · 7 günlük çağırış']]:SEGS0;
function segGo(k){UI().f1seg=k;save();if(k==='lunch'){if(M.ACT&&M.ACT.ti1lunch)M.ACT.ti1lunch();else go('#nutrition-mk');}else if(k==='plan')go('#nutrition-goal');else if(k==='ls')go('#lifestyle');else go('#care');}
F1.seg=()=>UI().f1seg||'';
/* U6 · nahar statusu: H1 M.F1.lunchStatus(now) varsa — o (Menyu/səbət ilə eyni hesab); yoxdursa köhnə hesab (iş günü 11:00 – kəsmə saatı) */
const toM=x=>{if(x==null||x==='')return null;if(typeof x==='number')return x>=0&&x<1440?x:null;const m=/(\d{1,2}):(\d{2})/.exec(String(x));return m?(+m[1])*60+(+m[2]):null;};
const workDay=d=>{const w=new Date((d||today())+'T12:00:00').getDay();return w>0&&w<6;}; /* KAHI: iş günləri (B.e–Cümə) */
function lunchSt(){let r=null;try{if(typeof F1.lunchStatus==='function')r=F1.lunchStatus(new Date());}catch(e){r=null;}
 if(r&&typeof r==='object'){const cut=toM(r.cutoff!=null?r.cutoff:r.cut!=null?r.cut:r.until);const fs=[r.earliestPickup,r.earliestDelivery,r.earliest].map(toM).filter(x=>x!=null);
  return {src:'h1',open:!!r.open,closed:!!(r.weekend||r.closed),cut,earliest:fs.length?hm(Math.min(...fs)):'',text:String(r.text||''),next:''};}
 if(typeof r==='string'&&r)return {src:'h1',open:true,text:r,cut:null,earliest:'',closed:false,next:''};
 if(!workDay())return {src:'own',open:false,closed:true,cut:null,earliest:'',text:'',next:''};
 let cut=15*60+30;try{const L=(M.OW&&M.OW.get&&M.OW.get('lunch'))||{};if(L.cutH!=null)cut=(+L.cutH)*60+(+L.cutM||0);}catch(e){}
 const n=nowMin();return {src:'own',open:n>=11*60&&n<cut,closed:false,cut,earliest:'',text:'',next:''};}
F1.lunchInfo=lunchSt;
function lunchEy(){const L=lunchSt();if(L.src==='h1'&&L.text)return L.open&&!L.closed?t('Nahar vaxtı'):t('Nahar');const a=[t('Nahar vaxtı')];if(L.earliest)a.push(t('ən tez')+' '+L.earliest);if(L.cut!=null)a.push(t('sifariş')+' '+hm(L.cut)+'-'+t('dək'));return a.join(' · ');}
function lunchTime(){const L=lunchSt();if(!L.open||L.closed)return null;const n=nowMin();return n>=11*60?(L.cut!=null?L.cut:n+1):null;}
const weekendNote=()=>{if(workDay())return '';const n=nowMin();if(n>=20*60)return '';const L=lunchSt();return L.src==='h1'&&L.closed&&L.text?L.text+'.':t('KAHI mətbəxi həftəsonu bağlıdır — sifariş bazar ertəsi üçün qəbul olunur.');};
function heroKind(){/* V3.1.319 (sahib 2026-12-07 «yenə ekran dəyişdi»): plansız istifadəçidə ƏSAS həmişə dizayn ekranında qalır — abunə, bugünkü sifariş/görüş, «xoş gəldin» onu köhnə «Növbəti addım · Günün ritmi»nə keçirmir (sifariş statusu Alətlər → Sifarişlər «N aktiv»). ?s318=0 köhnə */
 /* V3.1.325 (sahib 2026-12-07 «belə bir səhifə olmasın»): planı olanda da ƏSAS dizayn ekranında qalır — plan yalnız PLANIM-də. ?s325=0 köhnə */
 if(S318&&(!/[?&]s325=0\b/.test(QS)||!hasPlan()))return 'choose';
 const T=today();const ord=orders();const oToday=ord.some(o=>o.when&&o.when.d===T);
 const bkToday=(()=>{try{const b=M.E3&&M.E3.next&&M.E3.next();return !!(b&&new Date(Date.parse(b.start)).toDateString()===new Date().toDateString());}catch(e){return false;}})();
 if(oToday||bkToday||hltOff())return '';
 if(welcome())return 'welcome';
 const plan=hasPlan();
 /* V3.1.318 (sahib 2026-12-07: «ƏSAS tez-tez başqa rejimə keçir»): plansız istifadəçidə dizayn ekranı qalır — kart seçimi (f1seg) və keçmiş sifariş onu söndürmür. ?s318=0 köhnə */
 if(!plan&&(S318||(!UI().f1seg&&!realOrders().length))&&!subOn()&&!(N263&&docOn()))return 'choose';
 if(!plan&&N263&&docOn())return 'doc';
 if(!plan&&lunchTime())return 'lunch';
 if(plan&&evening())return 'close';
 if(N263&&docOn())return 'doc'; /* State E: NutriDoc / mütəxəssis kodu. Prioritet F: bugünkü sifariş/görüş > xoş gəldin > seçim > (plansız) mütəxəssis planı > nahar vaxtı > axşam > mütəxəssis planı > adi */
 return '';}
function heroHTML(k){const ey=(x)=>`<span class="ti-eyebrow"><span class="ti-dot" aria-hidden="true"></span>${E(x)}</span>`;
 if(k==='choose')return ey(t('Xoş gəldin'))+`<h2>${E(t(N254?'Haradan başlayaq?':'Bu gün nə istəyirsən?'))}</h2><p>${E(t(N254?'Qeydiyyatsız baxa bilərsən — birini seç, sonra dəyişə bilərsən.':'Birini seç — sonra dəyişə bilərsən.'))}</p><div class="f1ch">${SEGS.map(([s,a,b])=>`<button type="button" data-f1seg="${s}"><span><b>${E(t(a))}</b><small>${E(t(b))}</small></span><i aria-hidden="true">→</i></button>`).join('')}</div>`;
 if(k==='lunch'){const LS=lunchSt();return ey(lunchEy())+(LS.src==='h1'&&LS.text?`<span class="f1sm f1lt">${E(LS.text)}</span>`:'')+`<h2>${E(t('Bu gün nahar KAHI mətbəxindən'))}</h2><p>${E(t('Günün yeməyi və LançBox — KAHI mətbəxində hazır bişirilir.'))}</p><div class="ti1a"><button class="btn" type="button" data-f1do="lunch">${E(t('Naharı seç'))}</button></div><button class="ti1s" type="button" data-f1do="plan"><span><b>${E(t('Şəxsi plan qur'))}</b> · ${E(t('5 sual, pulsuz'))}</span><i aria-hidden="true">→</i></button>`;}
 if(k==='welcome'){const g=UI().f1wbg||3;const plan=hasPlan();return ey(t('Xoş gəldin'))+`<h2>${E(name()?t('Yenidən salam')+', '+name():t('Yenidən salam'))}</h2><p>${E(t('Son ziyarətindən'))+' '+g+' '+E(t('gün keçib. Hər şey yerindədir — qaldığın yerdən davam et.'))}</p><div class="ti1a">${plan?`<button class="btn" type="button" data-f1do="weight">${E(t('Çəkini yenilə'))}</button><button class="btn o" type="button" data-f1do="planchk">${E(t('Planı yoxla'))}</button>`:`<button class="btn" type="button" data-f1do="plan">${E(t('Planını qur'))}</button>`}</div>`;}
 if(k==='doc'){const d=(S().acct||{}).doctor;const pl=hasPlan();return ey(t('Mütəxəssis planı')+' · NutriDoc')+`<h2>${E(t(pl?'Planın mütəxəssisinlə bağlıdır':'Mütəxəssisinin planı gözlənilir'))}</h2><p>${E(t(pl?'Dəyişiklikləri mütəxəssisinin tövsiyəsi ilə et — sual yaranarsa yaz.':'Kod qoşulub. Plan NutriDoc-dan gələndə burada görünəcək.'))} <small class="f1sm">${E(t('Kod'))}: ${E(d)} · ${E(t('maketdə nümunə'))}</small></p><div class="ti1a"><button class="btn" type="button" data-f1do="${pl?'tomorrow':'plan'}">${E(t(pl?'Planıma bax':'Özüm başlayım'))}</button></div><button class="ti1s" type="button" data-f1do="docmsg"><span><b>${E(t('Mütəxəssisə yaz'))}</b> · ${E(t('Görüşlərim'))}</span><i aria-hidden="true">→</i></button>`;}
 if(k==='close'){const n=nt();const L=SL.map((s,i)=>({sm:slotMeals(i,n),ex:extraIn(i)}));const ws=L.filter(r=>r.sm.left.length&&!r.ex.length).length;const {done,tot}=mealsDone(n);
  let w=0;try{const l=(S().log||{})[today()];if(l&&!l.demo)w=+l.water||0;}catch(e){}const left=ws?tot-done:0;
  const p=t('Qeyd olunan öyün')+': '+done+' / '+tot+(w?' · '+t('su')+': '+w+' '+t('stəkan'):'');
  return ey(t('Günü bağla'))+`<h2>${E(left?t('Bu gün necə keçdi?'):done>=tot?t('Günün öyünləri qeyd olundu'):t('Günün qeydi tamamdır'))}</h2><p>${E(p)}</p>${left?`<span class="f1sm">${E(t('Qeydsiz öyün'))}: ${left}</span>`:''}<div class="ti1a">${left?`<button class="btn" type="button" data-f1do="close">${E(t('Yediklərini qeyd et'))}</button>`:`<button class="btn" type="button" data-f1do="tomorrow">${E(t('Planıma bax'))}</button>`}</div>`;}
 return '';}
function heroAct(k){if(k==='lunch'){if(M.ACT&&M.ACT.ti1lunch)M.ACT.ti1lunch();else go('#nutrition-mk');}
 else if(k==='plan')go('#nutrition-goal');
 else if(k==='weight'){UI().f1wbx=1;save();go('#nutrition-body');}
 else if(k==='planchk'){UI().f1wbx=1;save();go('#nutrition-plan');}
 else if(k==='close')closeSheetDay();
 else if(k==='tomorrow')go('#nutrition-plan');
 else if(k==='docmsg')go('#care-inbox');
 else if(k==='sub')go(subOn()?'#sub-active':'#sub-start');}
document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('section.ti1 [data-f1do],section.ti1 [data-f1seg],section.ti1 [data-f1q]');if(!b||owner())return;
 e.preventDefault();e.stopPropagation();
 if(b.dataset.f1seg)segGo(b.dataset.f1seg);else if(b.dataset.f1do)heroAct(b.dataset.f1do);
 else if(b.dataset.f1q){const A=M.ACT||{};const f=A[b.dataset.f1q==='w'?'water':'steps'];if(f)f({dataset:{d:b.dataset.f1q==='w'?'1':'1000'}});}},true);

/* ═════ Salam, dəyər cümləsi */
function greet(box){const hi=box.querySelector(':scope > .hi50w');if(!hi)return;const h=hi.querySelector('h1');const p=hi.querySelector('.v115d')||hi.querySelector('p:not(.v115e)');
 const nm=name();if(h&&nm&&h.textContent.indexOf(nm)<0&&/^\s*(Salam|Sabahın xeyir|Günortan xeyir|Axşamın xeyir)/.test(h.textContent)){h.textContent=h.textContent.replace(/[!\s]*$/,'')+', '+nm;}
 if(!p)return;let line;const plan=planOn();
 if(!plan&&!realOrders().length&&!subOn())line=t(N254?'Qidalanma, fərdi plan, mütəxəssis dəstəyi və gündəlik sağlam vərdişlər — hamısı bir yerdə.':'Sənə uyğun planı qururuq, KAHI mətbəxi bişirir, lazım olanda həkim yoxlayır.');
 else if(subOn()&&!(plan&&(()=>{const x=subNext();return x&&x.status!=='paused'&&x.date&&x.date!==today()&&mealsDone().tot>0;})())){const x=subNext(); /* V3.1.276: bu gün plan öyünü varsa «sabah» sətri yox — plan sətri */line=x&&x.status==='paused'?t('Abunən fasilədədir — istədiyin vaxt davam et.'):x&&x.date?t('Növbəti yeməyin')+': '+dLbl(x.date)+(x.slot?' · '+x.slot:''):t('Abunən aktivdir.');}
 else if(plan&&(()=>{try{return !!(M.SP49&&M.SP49.needsDoc&&M.SP49.needsDoc());}catch(e){return false;}})())line=t('Planın dietoloq yoxlamasını gözləyir — təsdiqdən sonra tam aktiv olacaq.');
 else if(plan){const {done,tot}=mealsDone();
  line=evening()?t('Günü bağlamaq vaxtıdır — yediklərini qeyd et.'):done?t('Bu gün')+' '+done+' / '+tot+' '+t('öyün qeyd olundu.'):t('Bu gün planında')+' '+((M.F1&&M.F1.mealLabel)?M.F1.mealLabel():tot+' '+t('öyün'))+' '+t('var — yedikcə qeyd et.');} /* lead: vahid öyün sayı (G3 mealLabel); «x / y» — «Plan icrası» ilə eyni (U5) */
 else line=t('KAHI mətbəxindən hazır, balanslı yemək — sifarişini izlə.');
 hi.__f1l=line;if(p.textContent!==line)p.textContent=line;guardHi(hi);}
/* köhnə qatlar (V3.1.147/171/199) salam altını sonradan yenidən yazır — dəyər cümləsini qoruyuruq (yalnız mətn fərqlidirsə, saniyədə ≤5 dəfə) */
const HIO=new WeakSet();
function guardHi(hi){if(HIO.has(hi))return;HIO.add(hi);let n=0,t0=Date.now();
 new MutationObserver(()=>{if(owner()||!hi.__f1l||!hi.isConnected)return;const p=hi.querySelector('.v115d')||hi.querySelector('p:not(.v115e)');if(!p||p.textContent===hi.__f1l)return;
  if(Date.now()-t0>1000){t0=Date.now();n=0;}if(++n>5)return;p.textContent=hi.__f1l;}).observe(hi,{childList:true,subtree:true,characterData:true});}

/* ═════ Render (ti-today-dən SONRA) */
const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36);};
/* V3.1.329 (sahib: «bunu vizuallaşdır»): abunə kartı — təqvim plitəsi, vaxt, yeməklər foto ilə. ?s329=0 köhnə */
const S329=!/[?&]s329=0\b/.test(QS);
function sub329(x){const svg=(p,z)=>`<svg viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;const d=x.date?new Date(x.date+'T12:00:00'):null;const T=today();const rel=x.date===T?t('bu gün'):(M.addDays&&x.date===M.addDays(T,1))?t('sabah'):'';
 const tile=d&&!isNaN(d)?`<span class="f329d"><b>${d.getDate()}</b><small>${E(t(MONS[d.getMonth()]))}</small></span>`:`<span class="f329d f329dp">${svg(IC.truck,22)}</span>`;
 const pk=/götür/.test(x.how||'');
 const names=x.status==='paused'?[]:String(x.dish||'').split(' · ').map(z=>z.trim()).filter(Boolean).slice(0,3);
 const IM=(window.IMGD||{});const find=n=>{try{const it=(M.ITEMS||[]).find(i=>i.n===n)||(M.ITEMS||[]).find(i=>i.n&&i.n.replace(/\s*\([^)]*\)\s*$/,'')===n.replace(/\s*\([^)]*\)\s*$/,''));return it&&IM[it.img]||'';}catch(e){return '';}};
 const dishes=names.length?`<ul class="f329m">${names.map(n=>{const im=find(n);return `<li>${im?`<img src="${im}" alt="" loading="lazy">`:`<span class="f329n">${svg(IC.dot,12)}</span>`}<span>${E(n.replace(/\s*\((BL)\)\s*/,' ').trim())}</span></li>`;}).join('')}</ul>`:'';
 const head=x.status==='paused'?`<b class="f329w">${E(t('Fasilədədir'))}</b>`:x.date?`<span class="f329l">${svg(IC.truck,15)}${E(pk?t('Növbəti götürmə'):t('Növbəti çatdırılma'))}${rel?' · '+E(rel):''}</span><b class="f329w">${E(x.slot||dLbl(x.date))}</b>`:`<b class="f329w">${E(t('Növbəti çatdırılma tarixi Abunəm-də'))}</b>`;
 return `<div class="f1sub f329" role="group" aria-label="${E(t('Abunəm'))}"><div class="f329t"><span class="ey">${E(t('Abunəm'))}${x.prog?' · '+E(x.prog):''}</span><button type="button" class="f329b" data-f1do="sub">${E(t('Dəyiş'))} ›</button></div>
 <div class="f329r">${tile}<span class="f329i">${head}</span></div>${dishes}${x.sample?`<small class="f329s">${E(t('nümunə menyu'))}</small>`:''}</div>`;}
function subHTML(){if(!subOn())return '';const x=subNext();if(!x)return '';if(S329)return sub329(x);
 const when=x.status==='paused'?t('Fasilədədir'):x.date?t('Növbəti')+' '+x.how+': '+dLbl(x.date)+(x.slot?' · '+x.slot:''):t('Növbəti çatdırılma tarixi Abunəm-də');
 return `<div class="f1sub" role="group" aria-label="${E(t('Abunəm'))}"><span class="t"><span class="ey">${E(t('Abunəm'))}${x.prog?' · '+E(x.prog):''}</span><b>${E(when)}</b><small>${x.dish&&x.status!=='paused'?E(x.dish)+(x.sample?' · '+E(t('nümunə menyu')):'')+'<br>':''}${E(t('Menyunu, ünvanı və vaxtı Abunəm-də dəyiş.'))}</small></span><button type="button" data-f1do="sub">${E(t('Abunəm'))}</button></div>`;}
/* ═════ Sifarişin öyünü (A5-05): G2 M.F1.orderMeal / orderStage; yoxdursa — saata görə (ti-today ilə eyni) */
const PST=['Qəbul edildi','Hazırlanır','Hazırdır, götürə bilərsən','Götürüldü'],DST=['Qəbul edildi','Hazırlanır','Yoldadır','Çatdırıldı'];
const isPick=o=>!!o&&(o.pickup||o.pickup0||/^(Götürmə)/.test(o.how0||o.how||''));
const stageOf=o=>{let k=null;try{if(typeof F1.orderStage==='function')k=F1.orderStage(o);}catch(e){}if(k==null)k=o.stage||0;return Math.max(0,Math.min(3,+k||0));};
const stTxt=o=>t((isPick(o)?PST:DST)[stageOf(o)]);
function mealIdx(o){try{if(typeof F1.orderMeal==='function'){const m=F1.orderMeal(o);const i=SL.findIndex(s=>s.plan.includes(m)||s.n===m||(s.k==='d'&&m==='Şam')||(s.k==='b'&&m==='Səhər'));if(i>=0)return i;}}catch(e){}return slotOfOrder(o.when&&o.when.s);}
const IC={check:'<path d="m5 12.5 4.2 4L19 7"/>',truck:'<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',dot:'<circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none"/>',plus:'<path d="M12 7v10M7 12h10"/>'};
const ic=k=>`<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;
const SHN=['Səhər','Nahar','Qəlyanaltı','Şam'];
function slotBtn(i,o){const s=SL[i];const sm=slotMeals(i);const now=nowMin();const past=now>=[11,16,17.5,22][i]*60;const plan=planOn();const m=sm.left[0]||sm.ms[0];
 let cls,st,ds='',dot;
 if(sm.ms.length&&!sm.left.length){cls='eaten';st=t('Yeyildi');dot='check';ds=sm.ms.length>1?sm.ms.length+' '+t('yemək'):m.dish;}
 else if(o){cls='order';st=stTxt(o);dot='truck';ds=(o.when&&o.when.s)||o.id;}
 else if(sm.ms.length){cls='plan';st=sm.ate.length?sm.ate.length+'/'+sm.ms.length+' '+t('yeyildi'):(past?t('Qeyd yoxdur'):t('Planda'));dot='dot';ds=m?m.dish:'';}
 else{cls='empty';st=plan?t('Planda yoxdur'):past?t('Qeyd yoxdur'):t('Seç');dot='plus';}
 const cur=(now<11*60?0:now<16*60?1:now<17*60+30?2:3)===i;const tm=hm(s.at);
 return {cls:cls+(cur?' cur':''),go:o&&cls==='order'?'#track-'+o.id:'#nutrition-plan',lab:`${t(s.n)}, ${tm}: ${st}${ds?' — '+ds:''}`,
  html:`<span class="tm" aria-hidden="true">${tm}</span><span class="dt" aria-hidden="true">${ic(dot)}</span><span class="nm" aria-hidden="true">${E(t(SHN[i]))}</span><span class="st" aria-hidden="true">${E(st)}</span>${ds?`<span class="ds" aria-hidden="true">${E(ds)}</span>`:''}`};}
function fixOrders(r){const T=today();const ords=orders().filter(o=>o.when&&o.when.d===T);
 const want=[null,null,null,null],ti=[null,null,null,null];
 ords.forEach(o=>{const a=mealIdx(o),b=slotOfOrder(o.when.s);if(a>=0&&!want[a])want[a]=o;if(b>=0&&!ti[b])ti[b]=o;});
 const lis=r.querySelectorAll('ol.ti1t > li');
 lis.forEach((li,i)=>{const b=li.querySelector('button');if(!b)return;
  const same=want[i]===ti[i]&&!(want[i]&&b.classList.contains('order')&&b.querySelector('.st')&&b.querySelector('.st').textContent!==stTxt(want[i])&&!b.classList.contains('eaten'));
  if(same)return;const x=slotBtn(i,want[i]);b.className=x.cls;b.innerHTML=x.html;b.dataset.go=x.go;b.removeAttribute('data-act');delete b.dataset.f1al;b.setAttribute('aria-label',x.lab+'.');});}
function render(v,hash){const h=String(hash||'#home').split('?')[0];if(h!=='#home')return;
 const box=v.querySelector(':scope > .h50');const w=box&&box.querySelector(':scope > section.ti1');if(!w)return;style();
 try{greet(box);}catch(e){console.error('f1 greet',e);}
 let k='';try{k=heroKind();}catch(e){console.error('f1',e);}
 const hero=w.querySelector('.ti1h');const r=w.querySelector('.ti1r');
 let lw=0,ls=0;try{const l=(S().log||{})[today()];if(l&&!l.demo){lw=+l.water||0;ls=+l.steps||0;}}catch(e){}
 const xs=SL.map((s,i)=>extraIn(i).map(x=>x.n).join(', '));
 const wkn=weekendNote(),lE=lunchEy(),md=mealsDone();
 const mine=k+'|'+heroHTML(k)+'|'+subHTML()+'|'+lw+'|'+ls+'|'+xs.join('/')+'|'+wkn+'|'+lE+'|'+md.done+'/'+md.tot+'|'+(w.dataset.sig||'');const sig=hsh(mine);
 if(w.dataset.f1===sig&&w.querySelector('[data-f1own]'))return budget(box);
 if(hero&&!k&&hero.hasAttribute('data-f1k')){delete w.dataset.sig;delete w.dataset.f1;rerender();return;} /* ti-today öz hero-sunu yenidən çəksin */
 if(hero&&k){const keep=hero.querySelector(':scope > .ti1s');hero.innerHTML=heroHTML(k);if(keep&&!hero.querySelector('.ti1s'))hero.appendChild(keep);hero.setAttribute('data-f1k',k);}
 if(hero){/* U6: ti-today-in nahar başlığı da eyni nahar statusundan; həftəsonu bağlı olduğu əvvəlcədən */
  const ey=hero.querySelector('.ti-eyebrow');const tn=ey&&[...ey.childNodes].find(x=>x.nodeType===3&&/^\s*Nahar( vaxtı)?\b/.test(x.nodeValue));if(tn&&tn.nodeValue!==lE)tn.nodeValue=lE;
  hero.querySelectorAll('.f1wk,.f1lt').forEach(x=>x.remove());const LS=lunchSt();if(tn&&LS.src==='h1'&&LS.text&&!wkn){const sp=document.createElement('span');sp.className='f1sm f1lt';sp.textContent=LS.text;const a=hero.querySelector(':scope > .ti1a');if(a)a.before(sp);else hero.appendChild(sp);}
  if(wkn){const sp=document.createElement('span');sp.className='f1sm f1wk';sp.textContent=wkn;const a=hero.querySelector(':scope > .ti1a');if(a)a.before(sp);else hero.appendChild(sp);}}
 {/* U5: «Plan icrası» — eyni tərif (ti-today ilə eyni rəqəm; burada məcburi) */
  w.querySelectorAll('ul.ti1v li').forEach(li=>{const sm=li.querySelector('small');const b=li.querySelector('b');if(sm&&b&&/^\s*Plan icrası/.test(sm.textContent)&&md.tot){const x=md.done+' / '+md.tot+' '+t('öyün');if(b.textContent!==x)b.textContent=x;}});}
 if(r){/* «Başqa şey yedim» qeydləri ritm öyününün altında */
  r.querySelectorAll('ol.ti1t > li').forEach((li,i)=>{const b=li.querySelector('button');if(!b)return;b.querySelectorAll('.f1x').forEach(x=>x.remove());const tx=xs[i];
   if(tx){const sp=document.createElement('span');sp.className='f1x';sp.setAttribute('aria-hidden','true');sp.textContent='+ '+tx;b.appendChild(sp);}
   if(b.dataset.f1al==null)b.dataset.f1al=(b.getAttribute('aria-label')||'').replace(/\.\s*[^.]*$/,'');
   const cn=i===2?slotMeals(i).ms.length:0; /* ara öyünlər bir düyündə — hər biri ayrıca öyündür */if(cn>1){let ds=b.querySelector('.ds');if(!ds){ds=document.createElement('span');ds.className='ds';ds.setAttribute('aria-hidden','true');b.appendChild(ds);}const x=cn+' '+t('ara öyün');if(ds.textContent!==x)ds.textContent=x;ds.classList.add('f1n');}
   b.setAttribute('aria-label',b.dataset.f1al+(cn>1?'. '+cn+' '+t('yemək'):'')+(tx?'. '+t('Öz qeydin')+': '+tx:'')+'. '+t('Qeyd et və ya sifariş et'));});
  try{fixOrders(r);}catch(e){console.error('f1 orders',e);}
  {const ey=w.querySelector('.ti1h .ti-eyebrow');const m=ey&&/Növbəti öyün · (\d\d):(\d\d)/.exec(ey.textContent);
   if(m&&nowMin()>=(+m[1])*60+(+m[2])){const tn=[...ey.childNodes].find(n=>n.nodeType===3&&/Növbəti öyün/.test(n.nodeValue));if(tn)tn.nodeValue=tn.nodeValue.replace('Növbəti öyün',t('İndi'));}}
  r.querySelectorAll('[data-f1own]').forEach(x=>x.remove());
  const q=document.createElement('div');q.className='f1q';q.setAttribute('data-f1own','');q.setAttribute('role','group');q.setAttribute('aria-label',t('Sürətli qeyd'));
  q.innerHTML=`<button type="button" data-f1q="w" aria-label="${E(t('Su: bir stəkan əlavə et'))}${lw?', '+lw+' '+E(t('stəkan qeyd olunub')):''}">💧 ${E(t('Su +1'))}${lw?` <small>· ${lw}</small>`:''}</button><button type="button" data-f1q="s" data-f1steps aria-label="${E(t('Hərəkət: 1000 addım əlavə et'))}">${E(t('Addım +1000'))}</button>`;
  const lf=r.querySelector('.ti1lf');if(lf)lf.before(q);else r.appendChild(q);}
 w.querySelectorAll(':scope > .f1sub').forEach(x=>x.remove());
 const sh=subHTML();if(sh){const d=document.createElement('div');d.innerHTML=sh;const el=d.firstElementChild;el.setAttribute('data-f1own','');w.appendChild(el);}
 w.dataset.f1=sig;budget(box);}

/* ═════ ≤10 əməl (üst başlıq və tab sırası sayılmır) */
function budget(box){budget0(box);clearTimeout(budget.t);budget.t=setTimeout(()=>{if(box.isConnected)budget0(box);},350);}
function budget0(box){const vis=el=>!!el&&el.getClientRects().length>0;
 const ql=box.querySelector('nav.ql52');const noOrd=!realOrders().length;
 const cand=[ql&&ql.querySelector('.ql52i[data-go="#scan"]'),noOrd||box.querySelector('section.ti1 .ti1s[data-go^="#track-"]')?ql&&ql.querySelector('.ql52i[data-go="#profile-orders"]'):null,box.querySelector('[data-f1steps]')].filter(Boolean);
 const set=new Set();box.querySelectorAll('button,a[href],[data-go],[data-act]').forEach(el=>{if(el.closest('header.top50')||cand.includes(el)||!vis(el))return;const o=el.parentElement&&el.parentElement.closest('button,a[href],[data-go],[data-act]');if(o&&box.contains(o))return;set.add(el);});
 let n=set.size;const hide=new Set();for(let k=cand.length-1;k>=0;k--){if(n<10)n++;else hide.add(cand[k]);}
 box.querySelectorAll('.f1hid').forEach(x=>{if(!hide.has(x))x.classList.remove('f1hid');});hide.forEach(x=>{if(!x.classList.contains('f1hid'))x.classList.add('f1hid');});}
F1.homeActions=()=>{const v=document.getElementById('view');const box=v&&v.querySelector(':scope > .h50');if(!box)return -1;const set=new Set();
 box.querySelectorAll('button,a[href],[data-go],[data-act]').forEach(el=>{if(el.closest('header.top50')||!el.getClientRects().length)return;const o=el.parentElement&&el.parentElement.closest('button,a[href],[data-go],[data-act]');if(o&&box.contains(o))return;set.add(el);});return set.size;};

let booted=false;
TI.on('today',(v,h)=>{if(!booted){booted=true;try{visit();}catch(e){}}try{migrate();}catch(e){}try{render(v,h);}catch(e){console.error('f1 today',e);}});
})();
