/* MyKAHI V3.1.242 · Demo və test alətləri — Sahib/test rejimi: planı sıfırla, abunə ssenarisini dəyiş, tam demo sıfırlama. Agent D1. Söndürücü: ?s242=0 */
/* Yalnız SAHİB rejimində (localStorage.kahi_sahib==='1') görünür: Profil › «Demo və test alətləri» → #demotest.
   Müştəri rejimində #demotest → #home (heç nə göstərilmir). Sənəd: docs/demo-tools/DEMO_TEST_ALETLERI.md.
   1) Fərdi planı sıfırla — profil (ad, əlaqə, cins/yaş/boy/çəki, allergiyalar, xüsusi hal) qalır; məqsəd, plan, plan günləri,
      dondurulmuş günlər (f1p), «Yedim» qeydləri, hədəflər silinir → #nutrition-goal.
   2) Abunə ssenarisi — ödənişsiz demo abunə: real alış axınının yazdığı ST.sub formasında, demo:true; sifarişlərə toxunulmur.
      «Pulsuz ↔ Abunəçi» müqayisə açarı abunəni ST.dt242.cmpSub-a köçürüb qaytarır.
   3) Tam demo sıfırlama — ilk açılış vəziyyəti; sahib bayrağı, investor ayarları, razılıq AUDİT jurnalı, mətn ölçüsü/dil/bildiriş ayarı,
      3D və komanda paneli (sahib işi) qalır. İstəyə görə hesab (telefon girişi) qalır — yenidən qeydiyyat lazım olmur.
   Hər dəyişiklikdən əvvəl ehtiyat nüsxə: localStorage kahi_demo_bak_<vaxt> (E3 ilə ORTAQ indeks kahi_demo_bak_idx, son 3) →
   «Geri qaytar». Demo yaradılan hər şey demo:true və ST.dt242 jurnalı ilə işarələnir. */
(function(){'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT||!M.fresh||!M.setST)return;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
if(/[?&]s242=0\b/.test(qs()))return;
const {t,E}=M;const R=M.ROUTES,A=M.ACT;const S=()=>M.ST;
const sv=(n,s)=>{try{return M.sv(n,s||18);}catch(e){return '';}};
const lsGet=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
const lsSet=(k,v)=>{try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}};
const owner=()=>lsGet('kahi_sahib')==='1';
const T0=()=>M.TODAY();const addK=(k,n)=>M.addDays(k,n);const dow=k=>M.isoDow(k);
const clone=o=>JSON.parse(JSON.stringify(o));
const save=()=>{try{M.save();}catch(e){}};
const toast=m=>{try{M.toast(m);}catch(e){}};
const ROUTE='demotest',HASH='#demotest';

/* ═════ Müştəri rejimi: marşrut yoxdur kimi davranır */
/* 2026-12-04 (sahib: «gözlə görünən yerdə olsun»): maketdə hamıya açıqdır — Profilin yuxarısında kart. Real tətbiqdə yalnız test hesabları (sənəd §Faza 2). */

/* ═════ Saxlanılan açarlar (sənəd §2) */
const KEEP_LS=/^(kahi_sahib|kahi_inv_|kahi_owner_|kahi_demo_bak_|mykahi_tema|mkp_|mykahi_v31_maket$)/; /* toxunulmur */
const AI_LS=/^(kahi_ai|kahi_asst|kahi_kb_|mk_ai|ai242|kahi_k2)/i;   /* asistan tarixçəsi/konteksti (K2) — tam sıfırlamada silinir */
const RUN_LS=['f1nav_day'];                                         /* ilk açılış naviqasiya bayrağı */
const RUN_SS=['mk_nav52','h3v','h3hr','f1nav240','f1nav_day'];      /* sessiya: naviqasiya tarixçəsi, demo saatı */
const AI_SS=/^(kahi_ai|mk_ai|ai242|k2)/i;                           /* k2log, k2from */
const KEEP_ST=['k3d','admin','events','nset'];                     /* sahib işi və tətbiq ayarı */
const KEEP_UI=['ts','lang','tema'];                                 /* mətn ölçüsü, dil, tema */
const ACC_DOCS=['TOS','PRV','AGE'];                                 /* hesab razılıqları (hesab saxlananda) */

/* ═════ Ehtiyat nüsxə (E3 formatı ilə uyğun: dəyər = ST JSON; əlavə __dt242 = digər açarlar) */
const BAKP='kahi_demo_bak_',BIDX='kahi_demo_bak_idx',BMAX=3,PIN='kahi_demo_bak_real';
const pinAt=()=>{try{const o=JSON.parse(lsGet(PIN)||'null');return o&&o.__dt242?o.__dt242.at:null;}catch(e){return null;}};
const bakL=()=>{try{const L=JSON.parse(lsGet(BIDX)||'[]');return Array.isArray(L)?L.filter(x=>x&&x.k&&lsGet(x.k)):[];}catch(e){return [];}};
const lsKeys=()=>{const o=[];try{for(let i=0;i<localStorage.length;i++)o.push(localStorage.key(i));}catch(e){}return o;};
function extras(){const ls={},ss={};lsKeys().forEach(k=>{if(k&&(AI_LS.test(k)||RUN_LS.includes(k)))ls[k]=lsGet(k);});
 try{for(let i=0;i<sessionStorage.length;i++){const k=sessionStorage.key(i);if(k&&(RUN_SS.includes(k)||AI_SS.test(k)))ss[k]=sessionStorage.getItem(k);}}catch(e){}return {ls,ss};}
function backup(why){try{const at=new Date().toISOString();const k=BAKP+at.replace(/[:.]/g,'-');
  const o=clone(S());o.__dt242=Object.assign(extras(),{why:String(why||''),at});const raw=JSON.stringify(o);
  let L=bakL();const w=()=>localStorage.setItem(k,raw);
  try{w();}catch(e){while(L.length){const x=L.pop();lsSet(x.k,null);try{w();break;}catch(e2){}}if(!lsGet(k))return null;}
  if(!S().dt242){try{localStorage.setItem(PIN,raw);}catch(e){}} /* demodan əvvəlki (real) vəziyyət — fırlanmır, yalnız növbəti real vəziyyət onu əvəz edir */
  L.unshift({k,at,why:String(why||''),dt:1});while(L.length>BMAX){const x=L.pop();lsSet(x.k,null);}lsSet(BIDX,JSON.stringify(L));return k;}
 catch(e){console.error('dt242 backup',e);return null;}}
const dlog=(act,note)=>{try{const lg=M.LEGAL;if(lg&&lg.log)lg.log('DEMO',act,'Sahib · Demo alətləri',{v:'1.0',note:note||''});}catch(e){}};
function jlog(kind,note){const s=S();const d=s.dt242=s.dt242||{demo:true,log:[]};d.demo=true;d.log=(d.log||[]).slice(-19);d.log.push({at:new Date().toISOString(),kind,note:note||''});}
function navReset(){RUN_SS.forEach(k=>{try{sessionStorage.removeItem(k);}catch(e){}});try{if(M.NAV52&&Array.isArray(M.NAV52.st))M.NAV52.st=['#home'];}catch(e){}}
function closeSheet(){document.querySelectorAll('.dt242sh').forEach(x=>x.remove());}
function finish(go,msg){closeSheet();save();if(go&&location.hash!==go)location.hash=go;else M.render();if(msg)setTimeout(()=>toast(msg),60);}

function restore(k){const raw=lsGet(k);let o=null;try{o=JSON.parse(raw);}catch(e){}
 if(!o||typeof o!=='object'||!o.profile){toast(t('Ehtiyat nüsxə oxunmadı — fayl zədələnib, başqa nüsxə seç'));return false;}
 const cur=S();const aud=cur&&cur.legal&&Array.isArray(cur.legal.audit)?cur.legal.audit:null;backup('bərpadan əvvəl');
 const x=o.__dt242||null;delete o.__dt242;
 if(aud){o.legal=o.legal||{};o.legal.audit=aud;} /* audit yalnız əlavə olunur — cari jurnal (köhnənin üst çoxluğu) saxlanılır */
 M.setST(o);
 lsKeys().forEach(q=>{if(q&&(AI_LS.test(q)||RUN_LS.includes(q))&&!(x&&x.ls&&q in x.ls))lsSet(q,null);});
 if(x&&x.ls)Object.keys(x.ls).forEach(q=>lsSet(q,x.ls[q]));
 navReset();if(x&&x.ss)Object.keys(x.ss).forEach(q=>{if(q!=='mk_nav52')try{sessionStorage.setItem(q,x.ss[q]);}catch(e){}});
 dlog('demo vəziyyəti ehtiyatdan bərpa olundu',k.slice(BAKP.length));save();return true;}

/* ═════ Vəziyyət xülasəsi */
const KN={lunch:'Nahar',two:'2 öyün',full:'Tam gün'};
const PN={std:'KAHI Balans',gofit:'KAHI Balans · Aktiv',drnorish:'DrNourish'};
const realOrders=()=>(S().orders||[]).filter(o=>o&&!o.demo);
const aiCount=()=>{const s=S();let n=0;Object.keys(s).forEach(k=>{if(/^ai/i.test(k)&&s[k]){const a=s[k];['hist','msgs','chat','sent','h'].forEach(f=>{if(Array.isArray(a[f]))n+=a[f].length;});}});
 lsKeys().forEach(k=>{if(!k||!AI_LS.test(k)||/seen/i.test(k))return;let h=null;try{const o=JSON.parse(lsGet(k));h=o&&Array.isArray(o.hist)?o.hist.length:Array.isArray(o)?o.length:null;}catch(e){}n+=h==null?1:h;});try{if(M.AI&&typeof M.AI.count==='function')n+=+M.AI.count()||0;}catch(e){}return n;};
function subInfo(){const s=S();const b=s.sub||{};const dr=((s.ui||{}).e2||{}).dr;
 if(/^(active|paused)$/.test(b.status||'')){const nm=(b.days===5?t('Sınaq həftəsi')+' · ':'')+t(PN[b.prog]||'KAHI Balans')+' · '+t(KN[b.kind||'full']||'');
  return {k:b.status==='paused'?'pause':b.days===5?'trial':b.prog==='gofit'?'akt':'bal',txt:(b.status==='paused'?t('Fasilədə')+' · ':'')+nm,demo:!!b.demo};}
 if(dr)return {k:'dr',txt:t('DrNourish — konsultasiya sorğusu gözləyir'),demo:!!dr.demo};
 const cx=(s.s232subs||[])[0];if(cx&&cx.at===T0())return {k:'cx',txt:t('Ləğv olunub')+' · '+E(cx.at),demo:!!cx.demo};
 return {k:'none',txt:t('Yoxdur — pulsuz istifadəçi'),demo:false};}
function info(){const s=S(),p=s.profile||{};const G=M.GOALS||{};
 const eat=Object.keys(s.eaten||{}).filter(d=>(s.eaten[d]||[]).length&&!((s.log||{})[d]||{}).demo).length;
 const bk=(Array.isArray(s.bk37)?s.bk37:[]).filter(b=>b&&!/cancel/.test(b.status||'')).length;
 return {name:p.name||'',plan:p.goal?(t((G[p.goal]||{}).t||p.goal)+(p.setup?'':' · '+t('qurulmayıb'))):'',
  frz:Object.keys(((s.f1p||{}).frz)||{}).length,eat,orders:realOrders().length,dorders:(s.orders||[]).filter(o=>o&&o.demo).length,bk,
  ai:aiCount(),sub:subInfo(),persona:(s.dt242||{}).persona||'',al:(p.allergies||[]).length};}

/* ═════ 1 · Fərdi planı sıfırla */
const PLAN_P=['goal','tier','tierNeed','setup','kcalAdj','target','targetAt','specialOk'];
const PLAN_ST=['f1p','st5','lvl','hp45','xch45','mt48pend'];
const PLAN_UI=['fitGoal','pv42','f0pd','s233pl','wk18','nut','howOpen','f1tg','cm231kc'];
function resetPlan(){const bk=backup('plan sıfırlanmadan əvvəl');const s=S(),p=s.profile;
 PLAN_P.forEach(k=>{delete p[k];});Object.keys(p).forEach(k=>{if(/^(target|goal|plan)/i.test(k))delete p[k];});
 p.goal=null;p.tier=null;p.setup=false;
 PLAN_ST.forEach(k=>delete s[k]);const u=s.ui||(s.ui={});PLAN_UI.forEach(k=>delete u[k]);
 const keep={};Object.keys(s.eaten||{}).forEach(d=>{if(s.log&&s.log[d]&&s.log[d].demo)keep[d]=s.eaten[d];});s.eaten=keep;
 s.eatSnap={};s.swaps={};s.choice={};s.adj={};s.adjLog=[];s.home=[];s.shopChk={};s.planDay=dow(T0());s.planView='day';
 if(s.sub&&s.sub.status&&s.sub.status!=='none')s.sub.planless=true;
 jlog('plan','fərdi plan sıfırlandı');dlog('fərdi plan sıfırlandı (demo)',bk?bk.slice(BAKP.length):'');navReset();
 finish('#nutrition-goal',t('Plan sıfırlandı — yeni fərdi plan qur. «Geri qaytar» Demo alətlərindədir.'));}

/* ═════ 2 · Abunə ssenarisi (real alış axını ilə eyni forma: app-v31 A.subpay + cm-commerce/f1-commerce sarğıları) */
const SC=[['none','Yoxdur','Pulsuz istifadəçi — abunə yoxdur'],['trial','Sınaq həftəsi','KAHI Balans · Nahar · 5 iş günü'],
 ['bal','KAHI Balans aylıq','20 iş günü — öyün sayını aşağıda seç'],['akt','KAHI Balans · Aktiv','Aktiv pillə (2000 kkal) · 2 öyün'],
 ['dr','DrNourish (gözləyir)','Konsultasiya sorğusu göndərilib — abunə hələ başlamayıb'],['pause','Fasilədə','Aylıq abunə · 7 günlük fasilə'],
 ['cx','Ləğv olunub','Abunə bu gün ləğv edilib — ləğv təsdiq ekranı']];
const startBack=n=>{let k=T0(),c=0;while(c<n){k=addK(k,-1);if(dow(k)<=5)c++;}return k;};
function subObj(kind,prog,days){const s=S(),p=s.profile||{};let tier='1700';if(prog==='gofit'){try{tier=String(M.tier()||'1700');}catch(e){}}
 return {status:'active',start:startBack(days===5?2:6),fulfil:'pickup',addr:'',slot:kind==='lunch'?'12:00–13:00':'07:00–07:30',loc:'28 May',skips:[],track:0,
  days,kind,prog,tier,lvl:1,fam:[],planless:!(p.goal&&p.setup),demo:true,dtAt:new Date().toISOString()};}
function clearDemoSub(s){const u=s.ui||(s.ui={});if(u.e2&&u.e2.dr&&u.e2.dr.demo)u.e2.dr=null;
 if(Array.isArray(s.s232subs))s.s232subs=s.s232subs.filter(x=>!(x&&x.demo));if(s.dt242)delete s.dt242.cmpSub;}
function applySub(sc,kind,quiet){const s=S();const bk=quiet?null:backup('abunə ssenarisindən əvvəl');clearDemoSub(s);const u=s.ui||(s.ui={});kind=KN[kind]?kind:'lunch';
 if(sc==='trial')s.sub=subObj('lunch','std',5);
 else if(sc==='bal')s.sub=subObj(kind,'std',20);
 else if(sc==='akt')s.sub=subObj('two','gofit',20);
 else if(sc==='pause'){s.sub=subObj(kind,'std',20);s.sub.status='paused';s.sub.pauseAt=T0();s.sub.pauseUntil=addK(T0(),7);}
 else if(sc==='dr'){s.sub={status:'none'};const e=u.e2=u.e2||{};e.k=e.k||{std:'lunch',gofit:'two',drnorish:'full'};e.d=e.d||{std:20,gofit:20,drnorish:20};e.q=e.q||{};
  e.dr={ph:(s.acct&&s.acct.phone)||'+994500000000',k:'full',at:new Date().toISOString(),demo:true};}
 else if(sc==='cx'){s.sub={status:'none'};const H=s.s232subs=Array.isArray(s.s232subs)?s.s232subs:[];
  H.unshift({kind,days:20,start:startBack(6),fulfil:'pickup',prog:'std',at:T0(),paid:null,left:14,back:null,demo:true});}
 else s.sub={status:'none'};
 if(s.sub.status==='active'||s.sub.status==='paused'){if(!s.firstPay)s.firstPay=T0();if(!s.firstMonthly&&s.sub.days===20)s.firstMonthly=T0();}
 const d=s.dt242=s.dt242||{demo:true,log:[]};d.sub=sc;d.kind=kind;
 if(!quiet){jlog('sub','ssenari: '+sc+(sc==='bal'||sc==='pause'||sc==='cx'?' · '+kind:''));dlog('demo abunə ssenarisi','ssenari: '+sc+(bk?' · ehtiyat: '+bk.slice(BAKP.length):''));}}
function cmpSet(mode){const s=S();const d=s.dt242=s.dt242||{demo:true,log:[]};const on=/^(active|paused)$/.test((s.sub||{}).status||'');
 if(mode==='free'){if(on){d.cmpSub=clone(s.sub);s.sub={status:'none'};}}
 else if(!on){if(d.cmpSub){s.sub=d.cmpSub;delete d.cmpSub;}else applySub('bal','lunch',true);}
 d.cmp=mode;jlog('cmp',mode);finish(HASH,mode==='free'?t('Pulsuz görünüş — abunə müvəqqəti ayrıldı'):t('Abunəçi görünüşü'));}

/* ═════ 3 · Tam demo sıfırlama / Demo istifadəçi */
function keepLegal(g,keepAcc){if(!g)return undefined;const c={};if(keepAcc)ACC_DOCS.forEach(k=>{if(g.c&&g.c[k])c[k]=g.c[k];});
 return {cur:g.cur||{},c,audit:Array.isArray(g.audit)?g.audit:[],chg:g.chg||{},mkt:{app:false,sms:false,email:false,wa:false},migr:1};}
function freshKeep(keepAcc){const old=S();const f=M.fresh();
 KEEP_ST.forEach(k=>{if(old[k]!=null)f[k]=old[k];});const u=old.ui||{};KEEP_UI.forEach(k=>{if(u[k]!=null)f.ui[k]=u[k];});
 if(keepAcc&&old.acct){f.acct=clone(old.acct);if(old.addrs)f.addrs=clone(old.addrs);if(old.reg)f.reg=clone(old.reg);if(old.profile&&old.profile.name)f.profile.name=old.profile.name;}
 const kl=keepLegal(old.legal?clone(old.legal):null,keepAcc&&!!old.acct);if(kl)f.legal=kl;return f;}
function clearSide(){lsKeys().forEach(k=>{if(k&&!KEEP_LS.test(k)&&(AI_LS.test(k)||RUN_LS.includes(k)))lsSet(k,null);});
 try{const L=[];for(let i=0;i<sessionStorage.length;i++){const k=sessionStorage.key(i);if(k&&AI_SS.test(k))L.push(k);}L.forEach(k=>sessionStorage.removeItem(k));}catch(e){}
 [M.AI,M.K2].forEach(a=>{try{if(a)['clear','reset','clearHistory'].some(f=>{if(typeof a[f]==='function'){a[f]();return true;}return false;});}catch(e){}}); /* K2: kahi_k2 (hist), kahi_k2_seen, ss k2log/k2from */
 navReset();}
function resetAll(keepAcc){const bk=backup('tam demo sıfırlamadan əvvəl');const f=freshKeep(keepAcc);M.setST(f);clearSide();
 jlog('full',keepAcc?'hesab saxlanıldı':'hesab da sıfırlandı');dlog('tam demo sıfırlama',(keepAcc?'hesab saxlanıldı':'hesabsız')+(bk?' · ehtiyat: '+bk.slice(BAKP.length):''));
 finish('#home',t('Tam demo sıfırlama — tətbiq ilk açılış vəziyyətindədir'));}

const IT=()=>(M.ITEMS||[]).filter(i=>/Biznes lunch|Bowllar|Salatlar/.test(i.c||'')).slice(0,2);
const dOrd=ago=>{const L=IT();return {id:'DEMO-'+(500+Math.floor(Math.random()*400)),at:addK(T0(),-ago),stage:3,items:L.map(i=>({id:i.id,n:i.n,q:1})),total:L.reduce((a,i)=>a+(+i.p||0),0),meal:'Nahar',fulfil:'pickup',demo:true};};
const PERS=[
 ['aysel','Aysel — ofis, nahar','Plan yoxdur · iş günü nahar sifariş edir',s=>{Object.assign(s.profile,{name:'Aysel',sex:'f',age:29});s.ui.f1seg='lunch';s.orders=[dOrd(1),dOrd(3)];}],
 ['leyla','Leyla — süd allergiyası, arıqlama','Fərdi plan · çəki azaltmaq · Süd allergiyası',s=>{Object.assign(s.profile,{name:'Leyla',sex:'f',age:34,height:165,weight:72,goal:'lose',setup:true,activity:'light',allergies:['Süd'],noAllergy:false});s.ui.f1seg='plan';s.ui.cm230hlt=true;},1],
 ['rashad','Rəşad — prediabet','Xroniki hal · dietoloq yoxlaması · DrNourish sorğusu',s=>{Object.assign(s.profile,{name:'Rəşad',sex:'m',age:47,height:176,weight:94,goal:'keep',setup:true,activity:'sit',special:['med'],specialOk:false,noAllergy:true});s.ui.f1seg='plan';s.ui.cm230hlt=true;},1,'dr'],
 ['murad','Murad — əzələ yığmaq','Fərdi plan · KAHI Balans · Aktiv abunəsi (2 öyün)',s=>{Object.assign(s.profile,{name:'Murad',sex:'m',age:27,height:181,weight:78,goal:'muscle',setup:true,activity:'high',noAllergy:true});s.ui.f1seg='plan';s.ui.cm230hlt=true;},1,'akt']];
function persona(v){const P=PERS.find(x=>x[0]===v);if(!P)return;const bk=backup('demo istifadəçi: '+P[0]);const f=freshKeep(false);P[3](f);
 f.dt242={demo:true,persona:v,log:[]};M.setST(f);clearSide();
 if(P[4]){try{if(M.LEGAL&&M.LEGAL.give)M.LEGAL.give('HLT','Sahib · Demo istifadəçi ('+P[1]+')');}catch(e){}}
 if(P[5])applySub(P[5],'two',true);
 jlog('persona',v);dlog('demo istifadəçi seçildi','persona: '+v+(bk?' · ehtiyat: '+bk.slice(BAKP.length):''));
 finish('#home',t('Demo istifadəçi')+': '+t(P[1]));}

/* V3.1.497: demo hesablar (eco497) persona məlumatını eyni qaydada qursun — naviqasiya və ehtiyat nüsxə yox */
M.DT242B={list:()=>PERS.map(p=>[p[0],p[1],p[2]]),build:v=>{const P=PERS.find(x=>x[0]===v);if(!P)return false;const f=M.fresh();P[3](f);f.dt242={demo:true,persona:v,log:[]};M.setST(f);
 if(P[4]){try{if(M.LEGAL&&M.LEGAL.give)M.LEGAL.give('HLT','Demo hesab ('+P[1]+')');}catch(e){}}if(P[5])applySub(P[5],'two',true);return true;}};
/* ═════ Təsdiq pəncərəsi */
function sheet(title,html,yes,onYes,danger){closeSheet();const w=document.createElement('div');w.className='dt242sh';
 w.innerHTML=`<div class="dt242bd"></div><div class="dt242pn" role="dialog" aria-modal="true" aria-labelledby="dt242st"><b class="h2" id="dt242st">${E(title)}</b>${html}
 <div class="dt242bt"><button type="button" class="btn full${danger?' danger':''}" data-k="y">${E(yes)}</button><button type="button" class="btn o full" data-k="n">${E(t('Ləğv et'))}</button></div></div>`;
 const prev=document.activeElement;const close=()=>{w.remove();try{prev&&prev.focus&&prev.focus();}catch(e){}};
 w.querySelector('[data-k="y"]').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const r=onYes(w);if(r!==false)w.remove();});
 w.querySelector('[data-k="n"]').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();close();});
 w.querySelector('.dt242bd').addEventListener('click',close);
 w.addEventListener('keydown',e=>{if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...w.querySelectorAll('button,input')];const i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}});
 document.body.appendChild(w);setTimeout(()=>{const b=w.querySelector('[data-k="n"]');if(b)b.focus();},30);return w;}
const ul=(h,L,cls)=>`<p class="dt242k ${cls||''}">${E(h)}</p><ul class="dt242ul">${L.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul>`;
const BAKNOTE=()=>`<p class="dt242n">${sv('info',16)}<span>${E(t('Əvvəl ehtiyat nüsxə yaradılır. «Geri qaytar» ilə əvvəlki vəziyyət tam qayıdır (razılıq auditi yalnız əlavə olunur).'))}</span></p>`;

A.dt242plan=()=>sheet(t('Fərdi planı sıfırla?'),
 ul(t('Silinir'),['Məqsəd, kalori pilləsi, hədəf çəki','Plan günləri və dondurulmuş keçmiş günlər','«Yedim» qeydləri və qəbul snapşotları','Əvəzləmələr, düzəlişlər, alış siyahısı işarələri'],'r')+
 ul(t('Qalır'),['Ad, əlaqə, hesab','Cins, yaş, boy, çəki və çəki tarixçəsi','Allergiyalar, xüsusi hal, analizlər','Sifarişlər, abunə, görüşlər, razılıqlar'],'g')+BAKNOTE(),
 t('Planı sıfırla'),()=>{resetPlan();},true);

A.dt242sc=(a,v)=>{const s=S();const d=s.dt242=s.dt242||{demo:true,log:[]};d.pick=v;save();M.render(true);};
A.dt242kind=(a,v)=>{const s=S();const d=s.dt242=s.dt242||{demo:true,log:[]};d.pkind=v;save();M.render(true);};
A.dt242sub=()=>{const s=S();const d=s.dt242||{};const sc=d.pick||'bal';const kind=d.pkind||'lunch';const P=SC.find(x=>x[0]===sc)||SC[2];
 const cur=s.sub||{};const realOn=/^(active|paused)$/.test(cur.status||'')&&!cur.demo;
 sheet(t('Abunə ssenarisi')+': '+t(P[1]),
  `<p>${E(t(P[2]))}${sc==='bal'||sc==='pause'||sc==='cx'?' · '+E(t(KN[kind])):''}</p>`+
  ul(t('Dəyişir'),['Yalnız abunə vəziyyəti (Abunəm, Bu gün, Planım kartları)','Demo qeydi: demo:true — real ödəniş yoxdur, pul alınmır'],'r')+
  ul(t('Toxunulmur'),['Sifarişlər (real və demo)','Profil, plan, görüşlər, razılıqlar'],'g')+
  (realOn?`<p class="dt242w">${E(t('Diqqət: hazırkı abunə demo deyil — o, ehtiyat nüsxədə saxlanacaq və «Geri qaytar» ilə qayıdacaq.'))}</p>`:'')+BAKNOTE(),
  t('Ssenarini tətbiq et'),()=>{applySub(sc,kind);finish(sc==='cx'?'#sub-cancelled':HASH,t('Abunə ssenarisi')+': '+t(P[1])+' — '+t('maket, ödəniş yoxdur'));});};
A.dt242cmp=(a,v)=>cmpSet(v==='free'?'free':'sub');

A.dt242all=()=>{const s=S();const hasAcc=!!(s.acct&&s.acct.verified);
 sheet(t('Tam demo sıfırlama?'),
 ul(t('Sıfırlanır'),['Profil, plan, seçimlər, «Yedim» qeydləri','İlk açılış seçimi və onboarding bayraqları','Sifarişlər, abunə, görüşlər, müraciətlər','Demo razılıqlar (audit jurnalı qalır)','Asistan tarixçəsi və şəxsiləşdirmə konteksti'],'r')+
 ul(t('Qalır'),['Sahib rejimi (PIN təkrar lazım deyil)','İnvestor təqdimatı ayarları','Razılıq audit jurnalı (+ «DEMO» qeydi)','Mətn ölçüsü, dil, bildiriş ayarları','3D menyu və Komanda paneli məlumatı'],'g')+
 (hasAcc?`<label class="dt242cb"><input type="checkbox" id="dt242acc" checked> <span>${E(t('Hesabı (telefon girişi və hesab razılıqları) saxla — yenidən qeydiyyat lazım olmasın'))}</span></label>`:'')+BAKNOTE(),
 t('Tam sıfırla'),w=>{const cb=w.querySelector('#dt242acc');resetAll(!!(cb&&cb.checked));},true);};

A.dt242pers=(a,v)=>{const P=PERS.find(x=>x[0]===v);if(!P)return;
 sheet(t('Demo istifadəçi')+': '+t(P[1]),`<p>${E(t(P[2]))}</p>`+
  ul(t('Dəyişir'),['Cari istifadəçinin bütün məlumatı yeni demo istifadəçi ilə əvəz olunur (sifariş, abunə, görüş, asistan tarixçəsi daxil)','Sağlamlıq razılığı demo mənbəli kimi auditə yazılır'],'r')+
  ul(t('Qalır'),['Sahib rejimi, investor ayarları, audit jurnalı, mətn ölçüsü'],'g')+BAKNOTE(),t('Bu istifadəçi ilə başla'),()=>{persona(v);});};

A.dt242back=(a,v)=>{const L=bakL();const x=v?L.find(b=>b.k===v):L[0];if(!x){toast(t('Ehtiyat nüsxə yoxdur'));return;}
 sheet(t('Geri qaytar?'),`<p>${E(t('Ehtiyat nüsxə'))}: <b>${E(fmtAt(x.at))}</b>${x.why?' · '+E(x.why):''}</p>`+
  ul(t('Nə olur'),['Profil, plan, sifariş, abunə, görüş və asistan tarixçəsi həmin ana qayıdır','Hazırkı vəziyyət də ehtiyata yazılır — fikrini dəyişsən, yenidən qaytara bilərsən','Razılıq audit jurnalı silinmir (yalnız əlavə olunur)'],'g'),
  t('Geri qaytar'),()=>{if(restore(x.k))finish(HASH,t('Əvvəlki vəziyyət bərpa olundu'));});};
A.dt242real=()=>{const at=pinAt();if(!at){toast(t('Ehtiyat nüsxə yoxdur'));return;}
 sheet(t('Demodan əvvəlki vəziyyətə qayıt?'),`<p>${E(t('Demo alətləri ilk dəfə işlədilməzdən əvvəlki vəziyyət'))}: <b>${E(fmtAt(at))}</b></p>`+
  ul(t('Nə olur'),['Bütün demo dəyişiklikləri geri alınır — real istifadəçi məlumatı qayıdır','Hazırkı (demo) vəziyyət ehtiyata yazılır','Razılıq audit jurnalı silinmir'],'g'),
  t('Real vəziyyətə qayıt'),()=>{if(restore(PIN))finish(HASH,t('Demodan əvvəlki vəziyyət bərpa olundu'));});};
A.dt242cust=()=>sheet(t('Müştəri kimi bax?'),`<p>${E(t('Sahib rejimindən çıxılır və tətbiq müştərinin gördüyü kimi açılır. Geri qayıtmaq: Profilin ən aşağısındakı versiya yazısına 5 dəfə toxun → PIN.'))}</p>`,
 t('Müştəri görünüşünə keç'),()=>{lsSet('kahi_sahib',null);try{sessionStorage.removeItem('kahi_owner_ok');}catch(e){}location.hash='#home';location.reload();});
if(A.h3pers&&!A.h3pers.__dt242){const oP=A.h3pers;A.h3pers=function(a,v){if(!S().dt242)backup('köhnə ssenari paneli: '+v);const r=oP.apply(this,arguments);try{const s=S();s.dt242={demo:true,persona:'h3:'+v,log:[]};save();}catch(e){}return r;};A.h3pers.__dt242=1;}
A.dt242old=()=>{try{if(A.h3demo){if(document.getElementById('h3dm'))A.h3demo();A.h3demo();}}catch(e){}};

/* ═════ Ekran #demotest */
const MON=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];const p2=n=>String(n).padStart(2,'0');
const fmtAt=iso=>{try{const d=new Date(iso);if(isNaN(d))return iso;return d.getDate()+' '+MON[d.getMonth()]+' '+p2(d.getHours())+':'+p2(d.getMinutes());}catch(e){return iso;}};
const kv=(l,v,pill)=>`<div class="dt242r"><span>${E(t(l))}</span><b>${v}${pill?` <span class="pill dt242p">demo</span>`:''}</b></div>`;
function view(){const I=info();const s=S();const d=s.dt242||{};const pick=d.pick||I.sub.k||'bal';const kind=d.pkind||'lunch';const L=bakL();
 const subOn=/^(active|paused)$/.test((s.sub||{}).status||'');const cmp=subOn?'sub':'free';
 const state=`<section class="card dt242c" aria-labelledby="dt242h0"><h2 class="h2" id="dt242h0">${t('Hazırkı vəziyyət')}</h2>
  ${kv('İstifadəçi',I.name?E(I.name):'—',!!I.persona)}${kv('Fərdi plan',I.plan?E(I.plan):E(t('yoxdur')))}
  ${kv('Plan günləri (dondurulmuş)',I.frz)}${kv('«Yedim» olan günlər',I.eat)}
  ${kv('Abunə',I.sub.txt,I.sub.demo)}${kv('Sifarişlər',I.orders+(I.dorders?' · '+t('demo')+' '+I.dorders:''))}
  ${kv('Görüşlər',I.bk)}${kv('Asistan tarixçəsi / yaddaşı',I.ai)}${kv('Ehtiyat nüsxələr',L.length+' / '+BMAX)}</section>`;
 const pers=`<section class="card dt242c" aria-labelledby="dt242h1"><h2 class="h2" id="dt242h1">${t('Demo istifadəçi seç')}</h2>
  <small class="muted">${t('Hazır ssenariyə keç — cari vəziyyət ehtiyata yazılır.')}</small>
  <div class="dt242g">${PERS.map(([k,n,dd])=>`<button type="button" class="dt242o${I.persona===k?' on':''}" data-act="dt242pers" data-v="${k}" aria-pressed="${I.persona===k}"><b>${E(t(n))}</b><small>${E(t(dd))}</small></button>`).join('')}</div>
  ${A.h3demo?`<button type="button" class="lnk dt242l" data-act="dt242old">${t('Köhnə «Demo ssenari» paneli (saat, böyük mətn)')} ${sv('chev',14)}</button>`:''}</section>`;
 const plan=`<section class="card dt242c" aria-labelledby="dt242h2"><div class="dt242hd"><span class="dt242no">1</span><h2 class="h2" id="dt242h2">${t('Fərdi planı sıfırla')}</h2></div>
  <small class="muted">${t('Profil və allergiyalar qalır; məqsəd, plan günləri, dondurulmuş günlər, «Yedim» qeydləri və hədəflər silinir — yeni plan qurulur.')}</small>
  <button type="button" class="btn o full danger" data-act="dt242plan"${I.plan||I.frz||I.eat?'':' disabled'}>${t('Planı sıfırla…')}</button></section>`;
 const sub=`<section class="card dt242c" aria-labelledby="dt242h3"><div class="dt242hd"><span class="dt242no">2</span><h2 class="h2" id="dt242h3">${t('Abunə ssenarisini dəyiş')}</h2></div>
  <small class="muted">${t('Ödənişsiz demo abunə — real alışın yazdığı formada, «demo» işarəli. Sifarişlərə toxunulmur.')}</small>
  <div class="dt242g" role="radiogroup" aria-label="${E(t('Abunə ssenarisi'))}">${SC.map(([k,n,dd])=>`<button type="button" role="radio" class="dt242o${pick===k?' on':''}" data-act="dt242sc" data-v="${k}" aria-checked="${pick===k}"><b>${E(t(n))}</b><small>${E(t(dd))}</small></button>`).join('')}</div>
  ${pick==='bal'||pick==='pause'||pick==='cx'?`<div class="dt242seg" role="radiogroup" aria-label="${E(t('Öyün sayı'))}">${Object.keys(KN).map(k=>`<button type="button" role="radio" class="${kind===k?'on':''}" data-act="dt242kind" data-v="${k}" aria-checked="${kind===k}">${E(t(KN[k]))}</button>`).join('')}</div>`:''}
  <button type="button" class="btn full" data-act="dt242sub">${t('Ssenarini tətbiq et…')}</button>
  <b class="dt242k2">${t('Müqayisə: pulsuz vs abunəçi')}</b><small class="muted">${t('Abunəni müvəqqəti ayırır və geri qaytarır — eyni ekranları iki halda göstərmək üçün.')}</small>
  <div class="dt242seg" role="radiogroup" aria-label="${E(t('Görünüş'))}"><button type="button" role="radio" class="${cmp==='free'?'on':''}" data-act="dt242cmp" data-v="free" aria-checked="${cmp==='free'}">${t('Pulsuz')}</button><button type="button" role="radio" class="${cmp==='sub'?'on':''}" data-act="dt242cmp" data-v="sub" aria-checked="${cmp==='sub'}">${t('Abunəçi')}</button></div>
  ${subOn?`<button type="button" class="lnk dt242l" data-go="#sub-active">${t('Abunəmə bax')} ${sv('chev',14)}</button>`:''}</section>`;
 const all=`<section class="card dt242c" aria-labelledby="dt242h4"><div class="dt242hd"><span class="dt242no">3</span><h2 class="h2" id="dt242h4">${t('Tam demo sıfırlama')}</h2></div>
  <small class="muted">${t('İlk açılış vəziyyəti. Sahib rejimi, investor ayarları, audit jurnalı və tətbiq ayarları qalır.')}</small>
  <button type="button" class="btn o full danger" data-act="dt242all">${t('Tam sıfırla…')}</button></section>`;
 const back=`<section class="card dt242c" aria-labelledby="dt242h5"><h2 class="h2" id="dt242h5">${t('Geri qaytar')}</h2>
  ${L.length?`<button type="button" class="btn full" data-act="dt242back">${t('Son ehtiyatı qaytar')} · ${E(fmtAt(L[0].at))}</button>
  ${L.length>1?`<details class="dt242d"><summary>${t('Digər ehtiyatlar')} (${L.length-1})</summary>${L.slice(1).map(x=>`<button type="button" class="btn o sm full" data-act="dt242back" data-v="${E(x.k)}">${E(fmtAt(x.at))}${x.why?' · '+E(x.why):''}</button>`).join('')}</details>`:''}
  <small class="muted">${t('Son ehtiyat')}: ${E(L[0].why||'—')}</small>`:`<small class="muted">${t('Hələ ehtiyat nüsxə yoxdur — ilk sıfırlamada yaranacaq.')}</small>`}
  ${pinAt()&&s.dt242?`<button type="button" class="btn o full" data-act="dt242real">${t('Demodan əvvəlki vəziyyət')} · ${E(fmtAt(pinAt()))}</button><small class="muted">${t('Demo alətlərindən əvvəlki real məlumat ayrıca saxlanır və fırlanan 3 ehtiyata düşmür.')}</small>`:''}</section>`;
 const foot=`${owner()?`<button type="button" class="btn o full" data-act="dt242cust">${t('Müştəri kimi bax')}</button>`:''}
  <p class="dt242n">${sv('info',16)}<span>${t('Hamısı yalnız bu cihazda (maket). Real sistemdə demo hesablar ayrıca demo mühitdə olacaq — istehsal məlumatına toxunulmur.')}</span></p>`;
 return `${M.back?M.back('#profile','Profil'):''}<header><p class="ey">${t(owner()?'Sahib · test':'Maket · test')}</p><h1 class="h1">${t('Demo və test alətləri')}</h1>
  <p class="lead">${t(owner()?'Ssenariləri sına, sıfırla və geri qaytar.':'Maketdə ssenariləri sınamaq üçün: planı sıfırla, abunə ssenarisini dəyiş, hər şeyi sıfırla və geri qaytar. Real tətbiqdə bu bölmə yalnız test hesablarına görünəcək.')}</p></header><div class="dt242">${state}${pers}${plan}${sub}${all}${back}${foot}</div>`;}
R[ROUTE]=function(){try{return ['profile',view()];}catch(e){console.error('dt242',e);return ['profile',`${M.back?M.back('#profile','Profil'):''}<p class="note">${t('Demo alətləri açılmadı')}</p>`];}};

/* ═════ Profil › Parametrlər: giriş (E3 «Demo (yalnız sahib)» kartını əvəz edir — eyni ehtiyat indeksi) */
function entry(){if(!/^#profile$/.test(location.hash||''))return;const v=document.getElementById('view');if(!v)return;
 if(!v.querySelector('.dt242e')){const c=document.createElement('section');c.className='card dt242e';
  c.innerHTML=`<button type="button" class="li dt242eb" data-go="${HASH}"><span class="t"><b>${t('Demo və test alətləri')}</b><small>${t('Planı sıfırla · abunə ssenarisi · tam sıfırlama · geri qaytar')}</small></span>${sv('chev',18)}</button>`;
  c.classList.add('dt242top');const hd=v.querySelector(':scope > header')||v.querySelector('header');
  if(hd)hd.after(c);else v.prepend(c);} /* ən yuxarıda — görünən yerdə */
 /* V3.1.503 D-14: yuxarıdakı kart kifayətdir — Parametrlərdə ikinci giriş yox */
 const set=null;if(set&&!set.querySelector('.dt242s')){const L=set.querySelector('.list');if(L){const b=document.createElement('button');b.type='button';b.className='li dt242s';b.dataset.go=HASH;
  b.innerHTML=`<span class="t"><b>${t('Demo və test alətləri')}</b><small>${t('Maket · test')}</small></span>${sv('chev',16)}`;L.prepend(b);}}}
const go=()=>requestAnimationFrame(entry);
const st0=()=>{const v=document.getElementById('view');if(v)new MutationObserver(go).observe(v,{childList:true});go();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',st0);else st0();
window.addEventListener('hashchange',()=>{closeSheet();setTimeout(go,0);});
document.documentElement.classList.add('dt242on');

const css=document.createElement('style');css.id='dt242css';css.textContent=`
html.dt242on .cm237dm{display:none!important}
.dt242top{border:1.5px dashed #A02240;background:#FFF7F5}.dt242top b{color:#6E1426}
.dt242{display:flex;flex-direction:column;gap:12px}.dt242c{display:flex;flex-direction:column;gap:8px}
.dt242c small.muted,.dt242e small{color:#5d5559;font-size:13px;line-height:1.4}
.dt242r{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid rgba(0,0,0,.06);font-size:14px}.dt242r:last-child{border-bottom:0}
.dt242r span{color:#5d5559}.dt242r b{text-align:right;overflow-wrap:anywhere}.dt242p{font-size:11px;vertical-align:middle}
.dt242g{display:grid;grid-template-columns:1fr;gap:8px}
.dt242o{display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;min-height:48px;padding:10px 12px;border-radius:12px;border:1.5px solid rgba(0,0,0,.14);background:#fff;color:#1d1a1c;font:inherit;cursor:pointer}
.dt242o small{color:#5d5559;font-size:12.5px}.dt242o.on{border-color:#195435;background:#eef6f0;box-shadow:inset 0 0 0 1px #195435}
.dt242o:focus-visible,.dt242seg button:focus-visible,.dt242eb:focus-visible{outline:3px solid #195435;outline-offset:2px}
.dt242seg{display:flex;gap:6px;flex-wrap:wrap}.dt242seg button{flex:1 1 0;min-width:0;min-height:44px;border-radius:12px;border:1.5px solid rgba(0,0,0,.16);background:#fff;color:#1d1a1c;font:inherit;font-weight:600;cursor:pointer}
.dt242seg button.on{background:#195435;border-color:#195435;color:#fff}
.dt242hd{display:flex;align-items:center;gap:8px}.dt242no{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:#195435;color:#fff;font-weight:700;font-size:13px;flex:none}
.dt242k2{margin-top:6px}.dt242l{min-height:44px;display:inline-flex;align-items:center;gap:4px;align-self:flex-start;color:#195435;font-weight:700}
.dt242d summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;color:#195435}.dt242d .btn{margin-top:6px}
.dt242n{display:flex;gap:8px;align-items:flex-start;font-size:13px;color:#5d5559;line-height:1.4;margin:4px 0}
.dt242e{padding:0}.dt242eb{width:100%;min-height:56px;display:flex;align-items:center;gap:10px;text-align:left;background:none;border:0;font:inherit;color:inherit;padding:12px 14px;cursor:pointer}.dt242eb .t{flex:1;display:grid;gap:2px}
.dt242s{width:100%;min-height:48px;text-align:left;background:none;border:0;font:inherit;color:inherit;cursor:pointer}
.dt242sh{position:fixed;inset:0;z-index:9000;display:flex;align-items:flex-end;justify-content:center}
.dt242bd{position:absolute;inset:0;background:rgba(20,16,18,.45)}
.dt242pn{position:relative;background:#fff;color:#1d1a1c;width:100%;max-width:480px;max-height:88vh;overflow:auto;border-radius:18px 18px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:6px;box-sizing:border-box}
.dt242pn p{margin:4px 0;font-size:14px;line-height:1.45}.dt242k{font-weight:700;margin:8px 0 0!important}.dt242k.r{color:#8A2B1E}.dt242k.g{color:#195435}
.dt242ul{margin:2px 0 4px;padding-left:20px;font-size:14px;line-height:1.45}.dt242w{background:#fff4e0;border-radius:12px;padding:8px 10px;color:#6b4300}
.dt242cb{display:flex;gap:10px;align-items:flex-start;font-size:14px;min-height:44px;padding:6px 0;cursor:pointer}.dt242cb input{width:22px;height:22px;flex:none;margin-top:1px}
.dt242bt .btn.danger{background:#8A2B1E;border-color:#8A2B1E;color:#fff}
.dt242bt{display:flex;flex-direction:column;gap:8px;margin-top:10px}.dt242bt .btn{min-height:48px}
@media (prefers-reduced-motion:no-preference){.dt242pn{animation:dt242up .18s ease-out}@keyframes dt242up{from{transform:translateY(24px);opacity:.6}to{transform:none;opacity:1}}}`;
document.head.appendChild(css);

M.DT242={info,backups:bakL,backup,restore,resetPlan,applySub,resetAll,persona,SC:SC.map(x=>x[0]),PERS:PERS.map(x=>x[0])};
})();
