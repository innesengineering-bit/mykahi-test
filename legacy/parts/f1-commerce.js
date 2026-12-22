/* MyKAHI V3.1.240 · Faza 1 · Ticarət — abunə idarəsi, sifarişin öyünü və statusu, vahid çatdırılma qaydaları (Roadmap 1.3, 1.4, 1.5). Söndürücü: ?s240=0. Mənbə: docs/product-audit/07 */
/* G2 (V3.1.240): 1) M.F1.DELIVERY_RULES — götürmə/çatdırılma qaydalarının BİR mənbəyi («TODO sahib» = sahib qərarı gözlənilir); zona = Bakı rayonları.
   2) sifarişin öyünü + vaxta görə status simulyasiyası (maket). 3) Abunəm: gələn günlərin yeməyi, bitmə, ünvan/vaxt dəyiş. 4) filial: yalnız 28 May.
   H1 (V3.1.241, Tur 7 U2/U6/U8–U12/U16–U18/U21/U22): M.F1.lunchStatus(now) — nahar vaxtının BİR mənbəyi (Menyu hero, səbət, Bu gün).
   M2 (V3.1.244, ?s244=0): çatdırılma qaydaları — vəkalətlə qərar 2026-12-04 (QERARLAR_REYESTRI D). */
(function(){'use strict';
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
if(/[?&]s240=0\b/.test(qs()))return;
const N=!/[?&]s244=0\b/.test(qs()); /* M2 V3.1.244 */
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
if(!M.CM230||!M.CM230.customer||!M.CM230.customer())return;
const cust=()=>{try{return localStorage.getItem('kahi_sahib')!=='1';}catch(e){return true;}};
const R=M.ROUTES,A=M.ACT,S=()=>M.ST||{};
const t=x=>(M.t?M.t(x):x),E=M.E||(x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const save=()=>{try{M.save();}catch(e){}};
const toast=m=>{try{M.toast(t(m));}catch(e){}};
const H=()=>(location.hash||'#home').split('?')[0];
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const SD=()=>{const u=ui();u.subd=u.subd||{};return u.subd;};

/* ── tarix/vaxt köməkçiləri */
const p2=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate());
const dOf=k=>new Date(k+'T12:00:00');
const addK=(k,n)=>{const d=dOf(k);d.setDate(d.getDate()+n);return key(d);};
const dowK=k=>{const w=dOf(k).getDay();return w===0?7:w;};
const T0=()=>key(new Date());
const hm=m=>p2(Math.floor(m/60))+':'+p2(m%60);
const mins=s=>{const m=/(\d{1,2}):(\d{2})/.exec(s||'');return m?(+m[1])*60+(+m[2]):null;};
const endM=s=>mins(String(s||'').split('–')[1]||'');
const nowM=()=>{const n=new Date();return n.getHours()*60+n.getMinutes();};
const WDS=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];
const MON=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const dayFull=k=>{const d=dOf(k);return WDS[d.getDay()]+', '+d.getDate()+' '+MON[d.getMonth()];};
const dayWord=k=>k===T0()?t('bu gün'):k===addK(T0(),1)?t('sabah'):WDS[dOf(k).getDay()].toLocaleLowerCase('az');
const wdK=k=>window.kahiWD?window.kahiWD(k):dowK(k)<=5; /* V3.1.250: bayramlar */
const nextWork=k=>{let x=k;for(let i=0;i<16;i++){x=addK(x,1);if(wdK(x))return x;}return x;};

/* ═════ 1 · DELIVERY_RULES — BİR mənbə */
const HRS=()=>(M.S231C&&M.S231C.KAHI_HOURS)||{kitchen:7,open:8,close:19,hsCut:20};
function lunchCfg(){let a=12,b=16,cut=15*60+30,ct='15:30';
 try{const L=(M.OW&&M.OW.get&&M.OW.get('lunch'))||{};const m=/(\d{1,2}):\d{2}\D+(\d{1,2}):\d{2}/.exec(L.window||'');if(m){a=+m[1];b=+m[2];}
  if(L.cutH!=null)cut=(+L.cutH)*60+(+L.cutM||0);ct=L.cutoff||hm(cut);}catch(e){}
 return {a,b,cut,ct,txt:p2(a)+':00–'+p2(b)+':00'};}
/* zona: 5 rayon; digər Bakı — sorğu ilə; kənar — götürmə */
const SERVED=['Nəsimi','Yasamal','Nərimanov','Səbail','Xətai'];
const BAKU=['Binəqədi','Qaradağ','Nərimanov','Nəsimi','Nizami','Pirallahı','Sabunçu','Səbail','Suraxanı','Xətai','Xəzər','Yasamal'];
const OUTSIDE='Bakıdan kənar (Sumqayıt, Abşeron və s.)';
const OTHER=BAKU.filter(x=>!SERVED.includes(x)).concat([OUTSIDE]);
/* zona, vaxt, hazırlıq, haqq, minimum: vəkalətlə qərar 2026-12-04 (QERARLAR_REYESTRI D) */
const RULES={
 get pickupHours(){const h=HRS();return {open:h.open,close:h.close,kitchen:h.kitchen,txt:hm(h.open*60)+'–'+hm(h.close*60)};}, /* sahib 26.11 */
 get lunchWindow(){const L=lunchCfg();return {a:L.a,b:L.b,txt:L.txt};}, /* owner.js › lunch.window */
 get lunchCutoff(){return lunchCfg().ct;}, /* owner.js › lunch.cutoff */
 deliveryWindows:{
  oneOff:{a:10,b:20,step:120},
  subMorning:{a:'07:00',b:'08:30',step:30},
  get subLunch(){const L=lunchCfg();return {a:p2(L.a)+':00',b:p2(L.b)+':00',step:60};}},
 prepMinutes:{pickup:60,delivery:90,lunch:30},
 fee:N?3:null,freeFrom:N?30:null,minOrder:N?10:null,subFee:N?0:null,menuCut:'14:00',
 feeText:N?'Çatdırılma 3 ₼ · 30 ₼-dan pulsuz · minimum sifariş 10 ₼':'Çatdırılma haqqı: dəqiqləşdirilir',
 subFeeText:N?'Abunədə çatdırılma daxildir':'Çatdırılma haqqı: dəqiqləşdirilir',
 planLunch:'13:00', /* plan nahar saatı (A5-07) */
 zones:SERVED.map(n=>({n,on:true})).concat(OTHER.map(n=>({n,on:false}))),
 zoneOk:n=>(N?BAKU:SERVED).includes(String(n||'').trim()),
 zoneReq:n=>N&&BAKU.includes(n=String(n||'').trim())&&!SERVED.includes(n),
 zoneMsg:N?'Bakıdan kənara çatdırılma yoxdur — yalnız götürmə (KAHI 28 May)':'Bu ərazi hələ xidmət zonasında deyil — götürmə seç',
 reqMsg:'Sorğu ilə: sifariş qəbul olunur. Koordinator 30 dəqiqə ərzində təsdiq edəcək.',
 branches:['28 May'] /* K-06 */
};
const zl=()=>N?t('Tam xidmət')+': '+SERVED.join(', ')+' · '+t('digər Bakı rayonları — sorğu ilə')+' · '+t('Bakıdan kənar — yalnız götürmə'):t('Xidmət zonası')+': '+SERVED.join(', ');
const feeLine=sb=>t(sb?RULES.subFeeText:RULES.feeText)+' · '+zl();
const feeOf=s=>s>=RULES.freeFrom?0:RULES.fee;
const mon=v=>M.money?M.money(v):v+' ₼';
const cTot=()=>{try{return +M.cartTotal()||0;}catch(e){return 0;}};
const isDel=()=>(S().profile||{}).fulfil==='delivery';
function rayonOf(){const a=String((S().profile||{}).addr||'');const x=(S().addrs||[]).find(z=>z&&(z.a===a||(z.n+' — '+z.a)===a));const r=x&&x.str&&x.str.rayon;if(r)return String(r).trim();
 return /Sumqayıt|Abşeron|Xırdalan|Bakıdan kənar/i.test(a)?OUTSIDE:BAKU.find(n=>a.indexOf(n)>=0)||'';}
/* V3.1.250 (audit FN-03, BL-04 · qərar D): LançBox yalnız götürmə ilə */
const cartLB=()=>(S().cart||[]).some(c=>/^LB-/.test(c.id)||((M.BYID||{})[c.id]||{}).c==='Biznes lunch');
/* V3.1.525 AU1-a (sahib 2026-12-21): tək nahar (LançBox) KAHI-nın öz çatdırılması ilə də — mövcud qayda: 3 ₼, 30 ₼-dan pulsuz, minimum 10 ₼.
   Yalnız «LançBox yalnız götürmə» budağı söndürülür; zona yoxlaması (Bakıdan kənar → götürmə) və minimum toxunulmazdır (06a M3). ?s525=0 — köhnə */
const AU1A=!/[?&]s525=0\b/.test(qs());
function delBlock(){if(!N||!cust()||!isDel()||!(S().cart||[]).length)return null;if(!/[?&]s250=0\b/.test(qs())&&cartLB()&&!AU1A)return {k:'lunch',m:t('LançBox yalnız götürmə ilə verilir — götürməni seç və ya LançBox-u səbətdən çıxar.')};const r=rayonOf();if(r&&!RULES.zoneOk(r))return {k:'zone',m:t(RULES.zoneMsg)};
 const s=cTot();if(s<RULES.minOrder)return {k:'min',m:t('Çatdırılma üçün minimum sifariş')+' '+mon(RULES.minOrder)+' — '+t('daha')+' '+mon(Math.round((RULES.minOrder-s)*100)/100)+' '+t('əlavə et və ya götürməni seç.')};return null;}
/* ən tez vaxt — cm-commerce avail() ilə eyni hesab (aralıq + hazırlıq) */
function earliest(kind){const h=RULES.pickupHours,w=RULES.deliveryWindows.oneOff;
 const c=kind==='pick'?{a:h.open*60,b:h.close*60,st:60,lead:RULES.prepMinutes.pickup}:{a:w.a*60,b:w.b*60,st:w.step,lead:RULES.prepMinutes.delivery};
 const k=T0();const m=Math.max(nowM(),h.kitchen*60);
 /* V3.1.250 (qərar D, audit PR-06): bu gün menyu yeməyi — sifariş 14:00-dək, götürmə 14:00-dan, çatdırılma 16:00-dan (cm-commerce avail ilə eyni) */
 const d250=!/[?&]s250=0\b/.test(qs());const lo=d250?(kind==='pick'?14*60:16*60):0;
 if(wdK(k)&&!(d250&&nowM()>=14*60))for(let s=c.a;s+c.st<=c.b;s+=c.st)if(s>=m+c.lead&&s>=lo)return {d:k,s,today:true,txt:hm(s)};
 const n=nextWork(k);return {d:n,s:c.a,today:false,txt:hm(c.a)};}
function earliestTxt(){const P=earliest('pick'),D=earliest('del');
 const one=(x,w)=>(x.today?'':dayWord(x.d)+' ')+x.txt+' '+t(w);
 return (dowK(T0())>5?t('Şənbə və bazar KAHI bağlıdır')+' · ':'')+t('Ən tez')+': '+one(P,'götürmə')+' · '+one(D,'çatdırılma');}
/* V3.1.525 U-23 + AU1-a: nahar üçün BİR vaxt cümləsi (səbət və təsdiq). Mənbə — mövcud dəyərlər: lunch.window (12–16), lunch.cutoff (15:30),
   prepMinutes.delivery (90), prepMinutes.lunch (30). Çatdırılmanın son vaxtı = pəncərənin sonu − 90 dəq (14:30) — yeni rəqəm deyil, törəmədir;
   mətbəx təsdiqi gözlənilir (reyestr AU3, 06a M4). */
function lunchSentence(now){const d=now instanceof Date?now:new Date();const k=key(d),L=lunchCfg(),pm=RULES.prepMinutes,m=d.getHours()*60+d.getMinutes();
 const cutDel=L.b*60-pm.delivery,nd=nextWork(k),ndw=nd===addK(k,1)?t('sabah'):dayWord(nd),win=hm(L.a*60)+'–'+hm(L.b*60);
 if(!wdK(k))return {state:'closed',cutDel:hm(cutDel),text:t('Bu gün KAHI bağlıdır')+' — '+t('nahar')+' '+ndw+' '+win};
 if(m>=L.cut)return {state:'late',cutDel:hm(cutDel),text:t('Bu günün sifarişi bağlandı — sabah üçün seç')};
 const P=lunchStatus(d).earliestPickup;const pick=P?P.split('–')[0]:hm(Math.max(L.a*60,Math.ceil((m+pm.lunch)/15)*15));
 if(m>cutDel)return {state:'pickup',cutDel:hm(cutDel),pickup:pick,text:t('Çatdırılma')+' — '+ndw+' '+win+', '+t('götürmə bu gün')+' '+L.ct+'-'+t('dək')};
 const del=Math.max(L.a*60,Math.ceil((m+pm.delivery)/30)*30);
 return {state:'open',cutDel:hm(cutDel),pickup:pick,delivery:hm(del)+'–'+hm(L.b*60),text:t('İndi sifariş etsən')+': '+t('götürmə')+' '+pick+'-'+t('dan')+', '+t('çatdırılma')+' '+hm(del)+'–'+hm(L.b*60)};}
/* U6: səbətin avail() hesabı ilə eyni; nahar = aralıq lunch.window ilə kəsişir */
function lunchStatus(now){const d=now instanceof Date?now:new Date();const k=key(d),h=HRS(),L=lunchCfg(),w=RULES.deliveryWindows.oneOff,pm=RULES.prepMinutes;
 const m=Math.max(d.getHours()*60+d.getMinutes(),h.kitchen*60),wd=wdK(k)/* V3.1.271: bayram da bağlıdır */,lo=L.a*60,end=L.b*60;
 const sl=(a,b,st,lead)=>{let f=null,by=null;for(let s=a;s+st<=b;s+=st){if(s+st<=lo||s>=end)continue;by=s-lead;if(!f&&s>=m+lead)f=hm(s)+'–'+hm(s+st);}return {f,by:by==null?null:hm(by)};};
 const P=wd?sl(h.open*60,h.close*60,60,pm.pickup):{},D=wd?sl(w.a*60,w.b*60,w.step,pm.delivery):{};
 const open=!!(P.f||D.f),nd=open?null:nextWork(k),lb=wd&&m<L.cut,q=x=>' ('+t('sifariş')+' '+x+'-'+t('dək')+')';let x;const df=z=>(!/[?&]s514=0\b/.test(qs())&&z===addK(k,1)?dayFull(z).replace(/^[^,]+/,t('sabah')):dayFull(z).replace(/^[^,]+/,y=>y.toLocaleLowerCase('az')));/* V3.1.514a CL P9-F10: «sabah, 21 dek» — earliestTxt ilə eyni söz */
 if(!wd)x=t(dowK(k)<=5?'Bayram günü KAHI bağlıdır':'Şənbə və bazar KAHI bağlıdır')+' — '+t('ən tezi')+' '+df(nd)+', '+t('nahar')+' '+L.txt;
 else if(!open)x=t('Bu günün naharı üçün gecdir')+' — '+(nd===addK(k,1)?t('sabaha'):df(nd)+' '+t('üçün'))+' '+t('sifariş et')+(nd!==addK(k,1)?' ('+t('şənbə və bazar bağlıdır')+')':'');
 else x=t('Bu gün nahar · ən tez')+': '+[P.f?t('götürmə')+' '+P.f+q(P.by):t('götürmə bu gün gecdir'),D.f?t('çatdırılma')+' '+D.f+q(D.by):t('çatdırılma bu gün nahar üçün gecdir')].join(' · ');
 if(lb&&!(open&&D.f))x+=' · LançBox '+L.ct+'-'+t('dək');
 let ln=null;if(N&&wd){/* V3.1.271: bayram/həftə sonu bu günün kəsim saatları göstərilmir */const mc=mins(RULES.menuCut),lt=' — '+t('bu gün üçün keçib'),n1=nextWork(k);ln=[t('Menyu yeməyi: bu günə sifariş '+RULES.menuCut+'-dək (götürmə 14:00-dan, çatdırılma 16:00-dan)'),t('LançBox: sifariş '+L.ct+'-dək (yalnız götürmə)')];
  if(wd&&m>=mc)ln[0]+=lt;if(wd&&!lb)ln[1]+=lt;
  const hd=!wd?x:m>=mc&&!lb?t('Bu günün naharı üçün gecdir')+' — '+(n1===addK(k,1)?t('sabaha'):df(n1)+' '+t('üçün'))+' '+t('sifariş et'):'';x=[hd].concat(ln).filter(Boolean).join('\n');}
 return {lines:ln,open,weekend:!wd,cutoff:wd?[P.by,D.by].filter(Boolean).sort().pop()||null:null,cutoffPickup:P.by||null,cutoffDelivery:D.by||null,cutoffLunchBox:wd?L.ct:null,lunchBoxOpen:lb,
  earliestPickup:P.f||null,earliestDelivery:D.f||null,nextDay:nd,window:L.txt,text:x};}

/* ═════ 2 · Sifariş: öyün + status simulyasiyası */
const isPick=o=>!!o&&(o.pickup||o.pickup0||/^(Götürmə)/.test(o.how0||o.how||''));
const MAINC=['Bowllar','Salatlar','Şorbalar','Sandviç və wrap','İsti yeməklər','Diet yeməklər','Plan&eat','Biznes lunch'];
function mealByTime(m){if(m==null)return null;if(m<11*60)return 'Səhər yeməyi';if(m<15*60+30)return 'Nahar';if(m<18*60)return 'Qəlyanaltı';return 'Şam yeməyi';}
function planMeal(o){const d=(o.when&&o.when.d)||o.at;if(!d||!M.dayMeals)return null;let L=[];try{L=M.dayMeals(dowK(d))||[];}catch(e){return null;}
 const ids=(o.items||[]).map(x=>x.id);
 for(const m of L){let id=m.mid||null;try{const kp=M.kahiOf&&M.kahiOf(m);if(kp&&kp.item)id=kp.item.id;}catch(e){}if(id&&ids.includes(id))return m.slot;}
 return null;}
function orderMeal(o){if(!o)return null;if(o.meal)return o.meal;
 const pm=planMeal(o);if(pm)return pm;
 const its=(o.items||[]).map(x=>(M.BYID||{})[x.id]||{});
 if((o.items||[]).some(x=>/^LB-/.test(x.id))||its.some(i=>i.c==='Biznes lunch'||i.c==='LançBox'))return 'Nahar';
 if(its.length&&its.every(i=>i.c==='Səhər yeməyi'))return 'Səhər yeməyi';
 return mealByTime(mins(o.when&&o.when.s))||'Nahar';}

function orderStage(o){if(!o||o.cancelled||o.demo)return null;const w=o.when||{};const d=w.d||o.at;if(!d)return null;const T=T0();
 if(d<T)return 3;if(d>T)return 0;const a=mins(w.s);if(a==null)return null;const b=endM(w.s)||a+60;const n=nowM();
 const prep=isPick(o)?RULES.prepMinutes.pickup:RULES.prepMinutes.delivery;
 const k=n>=b+(isPick(o)?60:0)?3:n>=a?2:n>=a-prep?1:0;

 return k&&o.f1t&&Date.now()-o.f1t<5*60000&&k<3?0:k;}

/* ═════ 3 · Abunə */
const sub=()=>S().sub||{};
const subOn=()=>/^(active|paused)$/.test(sub().status||'');
const KSL={full:['Səhər yeməyi','Nahar','Şam yeməyi'],two:['Nahar','Şam yeməyi'],lunch:['Nahar']};
const progName=()=>{try{return ((M.B56&&M.B56.PROG||{})[sub().prog]||{}).n||'KAHI Balans';}catch(e){return 'KAHI Balans';}};
const hasAl=()=>{const p=S().profile||{};return (p.allergies||[]).length>0||!!String(p.allergyNote||'').trim();};
function dishes(k){const s=sub();const sl=KSL[s.kind||'full']||KSL.full;let L=[],sample=false;
 try{if(M.S11&&M.S11.meals)L=M.S11.meals(k).filter(x=>x&&x.m&&sl.includes(x.m.slot)).map(x=>({slot:x.m.slot,n:x.n,id:x.id}));}catch(e){L=[];}
 if(!L.length){sample=true;const P=M.PLAN||{};const tier=String((S().profile||{}).tier||s.tier||'1700');const day=((P[tier]||P['1700']||{})[String(dowK(k))])||[];const seen={};
  day.forEach(m=>{if(m&&sl.includes(m.slot)&&!seen[m.slot]){seen[m.slot]=1;L.push({slot:m.slot,n:m.dish,id:m.mid});}});
  L.sort((x,y)=>sl.indexOf(x.slot)-sl.indexOf(y.slot));}
 L.forEach(x=>{if(!hasAl())return;const it=(M.BYID||{})[x.id];let r='unk';try{r=it&&M.F0&&M.F0.risk?M.F0.risk(it):'unk';}catch(e){}x.chk=r!=='ok';});
 return {L,sample};}
const SHORT={'Səhər yeməyi':'Səhər','Nahar':'Nahar','Şam yeməyi':'Şam'};
function subNext(){const s=sub();if(!subOn()||s.status==='paused'||!s.start||!M.S11||!M.S11.isDelDay)return null;
 let k=T0();let end=null;try{end=M.S11.endKey();}catch(e){}
 for(let i=0;i<60;i++){if(end&&k>end)return null;
  if(M.S11.isDelDay(k)&&(k!==T0()||nowM()<(endM(s.slot)||24*60)))break;k=addK(k,1);if(i===59)return null;}
 const ds=dishes(k);
 return {date:k,slot:s.fulfil==='pickup'&&s.kind!=='lunch'?RULES.pickupHours.txt:s.slot||'',program:progName(),dish:ds.L.map(x=>x.n).join(' · ')||null,meals:ds.L,sample:ds.sample,pickup:s.fulfil==='pickup',kind:s.kind||'full'};}

/* ═════ vəziyyətin normallaşdırılması (render-dən əvvəl) */
function sync(){if(!cust())return false;let ch=false;
 const st=S();
 (st.orders||[]).forEach(o=>{if(!o||!o.id||o.demo)return;
  if(!o.f1t&&o.at===T0()&&(o.stage||0)===0){o.f1t=Date.now();ch=true;}
  if(!o.meal){const m=orderMeal(o);if(m){o.meal=m;ch=true;}}
  const k=orderStage(o);if(k!=null&&k>(o.stage||0)){o.stage=k;o.f1sim=1;ch=true;}});
 const s=st.sub;if(s&&subOn()){
  if((s.kind==='lunch')&&s.fulfil!=='pickup'&&(mins(s.slot)==null||mins(s.slot)<lunchCfg().a*60)){s.slot=p2(lunchCfg().a)+':00–'+p2(lunchCfg().a+1)+':00';ch=true;}
  if(s.fulfil==='pickup'&&s.loc&&!RULES.branches.includes(s.loc)){s.loc='28 May';ch=true;}}
 const pf=st.profile;if(pf&&pf.loc&&!RULES.branches.includes(pf.loc)){pf.loc='28 May';ch=true;}
 const k27=(st.ui||{}).kit27;if(k27&&k27.loc&&!RULES.branches.includes(k27.loc)){k27.loc='28 May';ch=true;}
 const ud=(st.ui||{}).subd;if(ud&&ud.loc&&!RULES.branches.includes(ud.loc)){ud.loc='28 May';ch=true;}
 if(ch)save();return ch;}
/* bütün marşrutlar render-dən əvvəl sinxronlaşır */
Object.keys(R).forEach(k=>{const f=R[k];if(typeof f!=='function')return;R[k]=function(){try{sync();}catch(e){console.error('f1 sync',e);}return f.apply(this,arguments);};});

/* CSS → f0-safety.js (#f1c240), M2 */

/* ═════ Abunə marşrutu */
function defaultKind(ud){if(ud.src==='nd'||(ud.e2&&ud.kind))return false;if(!ud.kind||(ud.kind==='full'&&ud.f1pick!=='full')){ud.kind='two';return true;}return false;}
['entry','s232kind'].forEach(n=>{const o=A[n];if(typeof o!=='function')return;A[n]=function(a,v){try{SD().f1pick=v;}catch(e){}return o.apply(this,arguments);};});
/* U2: fixDelivery slotu 07:00-a qaytarır — f1sl bərpa edir */
const LSL=()=>{const L=lunchCfg(),o=[];for(let h=L.a;h<L.b;h++)o.push(p2(h)+':00–'+p2(h+1)+':00');return o;};
function fixSl(){const ud=SD();if(ud.kind!=='lunch')return false;const L=LSL();if(L.includes(ud.slot))return false;ud.slot=L.includes(ud.f1sl)?ud.f1sl:L[0];return true;}
if(A.sslot){const oSl=A.sslot;A.sslot=function(a,v){try{if(cust()&&SD().kind==='lunch'&&LSL().includes(v))SD().f1sl=v;}catch(e){}return oSl.apply(this,arguments);};}
['subnext2','subpay'].forEach(n=>{const o=A[n];if(typeof o!=='function')return;A[n]=function(){try{if(cust()&&fixSl())save();}catch(e){}return o.apply(this,arguments);};});
/* U8 həftəlik qiymət; U18 kkal */
function weekX(h){const ud=SD();if(ud.days!==5||!M.OW)return h;
 return h.replace(/<button[^>]*data-act="entry" data-v="(\w+)"[\s\S]*?<\/button>/g,(m0,k)=>{const kk='price.week.'+k;if(!M.OW.has(kk))return m0;const p=+M.OW.get(kk);
  return m0.replace(/(<span class="ow"[^>]*>)[^<]*(<\/span><small[^>]*>)\/ ay/,'$1'+p+' ₼$2/ '+t('həftə')).replace(/≈ [\d.,]+ ₼ \/ gün/g,'≈ '+String(Math.round(p/5*10)/10).replace('.',',')+' ₼ / '+t('gün'));});}
function kcalLbl(g){let pl=null;try{pl=M.target&&M.target();}catch(e){}if(!pl)return null;pl=Math.round(pl/10)*10;const go=g||SD().prog==='gofit';const tr=+(go?((ui().e2||{}).tier||1700):1700);
 if(pl>2100)return t('Planın')+' ~'+pl+' '+t('kkal')+' — '+t('abunənin ən yüksək pilləsi')+' 2000 '+t('kkal')+(go?'':' ('+t('bu proqram')+' ~'+tr+')')+'; '+t('qalanını əlavə öyünlə tamamla');
 return t('Abunə menyusu')+' ~'+tr+' '+t('kkal pilləsi')+' · '+t('planın')+' ~'+pl+' '+t('kkal')+(Math.abs(pl-tr)>150&&!go?' — '+t('başqa pillə: «Aktiv məqsəd»'):'');}
function kcalX(v,g){const L=kcalLbl(g);if(!L)return;const b=v.querySelector('.v68g b');if(b&&b.textContent!==L)b.textContent=L;
 const tg=v.querySelector('[data-act="e2tier"]');let k=v.querySelector('.f1kc');if(tg&&/^Planın/.test(L)){if(!k){k=document.createElement('small');k.className='f1lbl f1kc';k.setAttribute('data-ti-own','');tg.parentNode.before(k);}if(k.textContent!==L)k.textContent=L;}else if(k)k.remove();}
function emptySub(){const L=S().s232subs||[];const last=L[L.length-1];
 const bk=M.back?M.back('#abune','Abunə'):'';
 return `${bk}<header><p class="ey">${t('Abunə')}</p><h1 class="h1">${t('Abunən yoxdur')}</h1><p class="lead">${last&&last.at?t('Son abunən ləğv edilib')+' ('+E(dayFull(last.at))+').':t('Hazırda aktiv abunən yoxdur.')}</p></header>
 <section class="card"><b class="h2">${t('Yenidən başla')}</b><small class="muted">${t('Paketi, müddəti və başlama tarixini yenidən seçirsən. Ödəniş yalnız təsdiqdən sonra.')}</small>
 <div class="f1sa"><button class="btn" data-act="f1restart">${t('Abunəni yenidən başlat')}</button><button class="btn o" data-go="#abune">${t('Proqramlara bax')}</button></div></section>`;}
A.f1restart=()=>{const L=S().s232subs||[];const last=L[L.length-1]||{};const ud=SD();ud.kind=last.kind||'two';ud.f1pick=ud.kind;if(last.days)ud.days=last.days;save();M.go('#sub-start');};
function daysX(h){const i=h.indexOf('id="s231days"');if(i<0)return h;const a=h.lastIndexOf('<section',i);const b=h.indexOf('</section>',i);if(a<0||b<0)return h;
 let sec=h.slice(a,b);let sample=false,chk=false;
 sec=sec.replace(/<div class="li"><span class="t">([\s\S]*?)<\/span>(?=[\s\S]*?data-v="(\d{4}-\d{2}-\d{2})")/g,(m0,inner,k)=>{if(inner.indexOf('f1dish')>=0)return m0;
  const ds=dishes(k);if(!ds.L.length)return m0;if(ds.sample)sample=true;if(ds.L.some(x=>x.chk))chk=true;
  const line=ds.L.map(x=>`<i>${E(t(SHORT[x.slot]||x.slot))}:</i> ${E(x.n)}${x.chk?' *':''}`).join(' · ');
  return `<div class="li"><span class="t">${inner}<small class="f1dish">${line}</small></span>`;});
 const lbl=`<small class="f1lbl">${sample?t('Nümunə menyu — dəqiq menyu bir gün əvvəl'):t('Planına uyğun menyu — dəqiq menyu bir gün əvvəl')}${chk?' · * '+t('allergiyana görə tərkib koordinatorla yoxlanılacaq'):''}</small>`;
 if(sec.indexOf('f1lbl')<0)sec=sec.replace(/(<div class="list">)/,lbl+'$1');
 return h.slice(0,a)+sec+h.slice(b);}
function activeX(h){const s=sub();let end=null;try{end=M.S11&&M.S11.endKey&&M.S11.endKey();}catch(e){}
 if(end&&h.indexOf('f1end')<0)h=h.replace(/(<div class="v118r"><span[^>]*>Başlanğıc<\/span><b[^>]*>[^<]*<\/b><\/div>)/,`$1<div class="v118r f1end"><span>${t('Bitir')}</span><b>${E(dayFull(end))}</b></div>`);
 if(h.indexOf('f1sa')<0){const pk=s.fulfil==='pickup';
  h=h.replace(/(<div class="v118a">)/,`<div class="f1sa"><button class="btn o sm" data-act="f1addr">${pk?t('Götürmə yeri / ünvan'):t('Ünvanı dəyiş')}</button><button class="btn o sm" data-act="f1slot">${t('Vaxtı dəyiş')}</button></div>$1`);}
 return daysX(h);}
function deliveryX(h){const ud=SD();const kind=ud.kind||'full';
 h=h.replace(/<button[^>]*data-act="sloc" data-v="([^"]*)"[^>]*>[\s\S]*?<\/button>/g,(m0,v)=>RULES.branches.includes(v)?m0:'');
 if(kind!=='lunch'){const lim=mins(RULES.deliveryWindows.subMorning.b);h=h.replace(/<button[^>]*data-act="sslot" data-v="([^"]*)"[^>]*>[\s\S]*?<\/button>/g,(m0,v)=>endM(v)!=null&&endM(v)>lim?'':m0);}
 if(kind==='two')h=h.replace(/3 ö[ğy]ün bir çatdırılmada gəlir/g,t('2 öyün (nahar + şam) bir çatdırılmada gəlir'));
 if(h.indexOf('f1fee')<0)h=h.replace(/(<section class="card sd46")/,`<small class="f1fee">${E(feeLine(1))}</small>$1`);
 return h;}
if(R.sub){const oS=R.sub;R.sub=function(b){if(!cust())return oS.apply(this,arguments);
 const ud=SD();
 if(!b||b==='start'){if(defaultKind(ud))save();}
 if(b==='delivery'){const kind=ud.kind||'full';let ch=false;
  if(ud.loc&&!RULES.branches.includes(ud.loc)){ud.loc='28 May';ch=true;}
  if(ud.slot&&kind!=='lunch'&&endM(ud.slot)>mins(RULES.deliveryWindows.subMorning.b)){delete ud.slot;ch=true;}
  if(fixSl())ch=true;if(ch)save();}
 if(b==='pay'){if(fixSl())save();if(ud.ar===undefined){ud.ar=false;save();}} /* U16 */
 if(b==='active'&&!subOn())return ['nutrition',emptySub()];
 const r=oS.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;let h=r[1];
 try{if(b==='active')h=activeX(h);
  else if(b==='delivery')h=deliveryX(h);
  else if(!b||b==='start')h=weekX(h);
  if(b==='pay'&&ud.kind==='lunch'&&(ud.ful||'')==='pickup')h=h.replace(/(<span[^>]*>Götürmə · [^<,]+)(<\/span>)/,'$1, '+E(ud.slot||'')+'$2');
  if(b==='active'&&sub().fulfil==='pickup'&&sub().kind==='lunch')h=h.split(t('08:00–19:00 arası')).join(E(sub().slot||''));
  if(!N&&(b==='pay'||b==='start'))h=h.replace(/ · (çatdırılma daxil)/g,''); /* U17; M2: abunədə daxildir */
  else if(b==='paid')h=h.replace(/<section class="card flat"><b>Növbəti addım<\/b><small>[^<]*<\/small><\/section>/,`<section class="card flat"><b>${t('Növbəti addım')}</b><small>${t('İstəsən yeməkləri dəyiş — son vaxt çatdırılmadan əvvəlki gün 14:00.')}</small><button class="btn o sm" data-act="f1menu" style="margin-top:8px;min-height:44px">${sub().start&&sub().start!==addK(T0(),1)?dOf(sub().start).getDate()+' '+MON[dOf(sub().start).getMonth()]+' '+t('menyusuna bax'):t('Sabahkı menyuna bax')}</button></section>`);
 }catch(e){console.error('f1 sub',e);}
 r[1]=h;return r;};}
A.f1menu=()=>{M.go('#sub-active');[120,400].forEach(ms=>setTimeout(()=>{const e=document.getElementById('s231days');if(e)e.scrollIntoView({block:'start'});},ms));};

/* Ünvan/Vaxt dəyiş */
const sheet=(h,b)=>M.S231C&&M.S231C.sheet?M.S231C.sheet(h,b):null;
function radio(w,attr){w.querySelectorAll('.f1o').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
 w.querySelectorAll('.f1o').forEach(x=>x.setAttribute('aria-checked',String(x===b)));}));}
A.f1addr=()=>{const s=sub();if(!subOn())return;const L=S().addrs||[];const pk=s.fulfil==='pickup';
 const cur=pk?'pick':String(L.findIndex(x=>(x.n+' — '+x.a)===s.addr||x.a===s.addr));
 const opt=(v,b,sm)=>`<button type="button" class="f1o" role="radio" data-f1v="${v}" aria-checked="${cur===v}"><b>${E(b)}</b><small>${E(sm)}</small></button>`;
 const w=sheet(`<h2 class="h2">${t('Abunənin ünvanı')}</h2><small class="muted">${t('Dəyişiklik son vaxtı keçməmiş ilk gündən keçərlidir (bir gün əvvəl 14:00).')}</small>
  <div role="radiogroup" aria-label="${E(t('Ünvan'))}" style="margin-top:10px">${L.map((x,i)=>opt(String(i),x.n,x.a)).join('')}${opt('pick',t('Özüm götürəcəyəm'),'KAHI 28 May filialı · Rəşid Behbudov küç. · '+RULES.pickupHours.txt)}</div>
  ${M.ADDR220?`<details class="f1new"><summary>+ ${t('Yeni ünvan')}</summary>${M.ADDR220.form('f1a_',{kind:'Ev'})}</details>`:''}
  <small class="f1fee">${E(feeLine(1))}</small><p class="f1err" role="alert"></p>`,
  [[t('Yadda saxla'),w=>saveAddr(w),'pri'],[t('Bağla')]]);if(!w)return;radio(w);
 
 w.querySelectorAll('[data-act="ad220k"]').forEach(b=>{b.removeAttribute('data-act');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();w.querySelectorAll('.ad220 .chips .chip').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));w.dataset.kind=b.dataset.v;});});
 const hs=w.querySelector('#f1a_house');if(hs){hs.removeAttribute('data-act');hs.addEventListener('change',()=>{['f1a_apt','f1a_floor'].forEach(id=>{const e=document.getElementById(id);if(e)e.disabled=hs.checked;});});}};
function saveAddr(w){const s=sub();const err=w.querySelector('.f1err');const nw=w.querySelector('.f1new');
 const street=(document.getElementById('f1a_street')||{}).value||'';
 if(nw&&nw.open&&street.trim()&&M.ADDR220){const d=M.ADDR220.read('f1a_',{kind:w.dataset.kind||'Ev'});d.kind=w.dataset.kind||'Ev';const e=M.ADDR220.check(d);const ks=Object.keys(e);
  if(ks.length){err.textContent=t(e[ks[0]]);const f=document.getElementById('f1a_'+ks[0]);if(f)try{f.focus();}catch(z){}return false;}
  const a=M.ADDR220.label(d);const st=S();st.addrs=st.addrs||[];if(!st.addrs.some(x=>x.a===a))st.addrs.push({n:t(d.kind||'Ev'),a,str:d});
  s.fulfil='delivery';s.addr=t(d.kind||'Ev')+' — '+a;save();M.render(true);toast('Abunənin ünvanı yeniləndi');return;}
 const sel=w.querySelector('.f1o[aria-checked="true"]');if(!sel){err.textContent=t('Ünvan seç');return false;}
 const v=sel.dataset.f1v;if(v==='pick'){s.fulfil='pickup';s.loc='28 May';}
 else{const x=(S().addrs||[])[+v];if(!x)return false;s.fulfil='delivery';s.addr=x.n+' — '+x.a;}
 save();M.render(true);toast('Abunənin ünvanı yeniləndi');}
function subSlots(){const s=sub();if(s.fulfil==='pickup'&&s.kind!=='lunch')return [];const L=[];
 const w=s.kind==='lunch'?RULES.deliveryWindows.subLunch:RULES.deliveryWindows.subMorning;
 for(let m=mins(w.a);m+w.step<=mins(w.b);m+=w.step)L.push(hm(m)+'–'+hm(m+w.step));return L;}
A.f1slot=()=>{const s=sub();if(!subOn())return;const L=subSlots();
 if(!L.length){sheet(`<h2 class="h2">${t('Götürmə vaxtı')}</h2><p>${t('Götürmədə sabit vaxt yoxdur — iş günləri')} ${E(RULES.pickupHours.txt)} ${t('arası KAHI 28 May filialından götürə bilərsən.')}</p>`,[[t('Bağla')]]);return;}
 const w=sheet(`<h2 class="h2">${t('Çatdırılma vaxtı')}</h2><small class="muted">${s.kind==='lunch'?t('Nahar abunəsi')+' · '+E(RULES.lunchWindow.txt):t('Səhər çatdırılması')+' · '+E(RULES.deliveryWindows.subMorning.a)+'–'+E(RULES.deliveryWindows.subMorning.b)}. ${t('Dəyişiklik son vaxtı keçməmiş ilk gündən keçərlidir.')}</small>
  <div role="radiogroup" aria-label="${E(t('Vaxt'))}" style="margin-top:10px">${L.map(x=>`<button type="button" class="f1o" role="radio" data-f1v="${x}" aria-checked="${x===s.slot}"><b>${x}</b></button>`).join('')}</div><p class="f1err" role="alert"></p>`,
  [[t('Yadda saxla'),w=>{const b=w.querySelector('.f1o[aria-checked="true"]');if(!b){w.querySelector('.f1err').textContent=t('Vaxt seç');return false;}s.slot=b.dataset.f1v;save();M.render(true);toast('Çatdırılma vaxtı yeniləndi');},'pri'],[t('Bağla')]]);
 if(w)radio(w);};

/* ═════ Sifariş: başlıq statusa bağlı + dürüst simulyasiya qeydi */
const SIMTXT='Maket: status seçdiyin vaxta görə avtomatik simulyasiya olunur — real versiyada mətbəx panelindən gəlir.';
function headOf(o){if(!o)return null;if(o.cancelled)return 'Sifariş ləğv edildi';const k=Math.min(3,o.stage||0);const pk=isPick(o);
 return ['Sifariş qəbul edildi','Sifariş hazırlanır',pk?'Sifarişin hazırdır':'Sifarişin yoldadır',pk?'Sifariş götürüldü':'Sifariş təhvil verildi'][k];}
if(R.nutrition){const oN=R.nutrition;R.nutrition=function(b){const r=oN.apply(this,arguments);if(!cust()||b!=='done'||!r||typeof r[1]!=='string')return r;
 const o=(S().orders||[])[0];const hd=headOf(o);if(hd)r[1]=r[1].replace(/(<h1 class="h1">)Sifariş qəbul edildi(<\/h1>)/,'$1'+t(hd)+'$2');
 if(o&&!o.cancelled&&r[1].indexOf('f1sim')<0)r[1]=r[1].replace(/(<\/dl>)/,`$1<small class="f1sim">${t(SIMTXT)}</small>`);
 if(r[1].indexOf('f1ntd')<0)r[1]=r[1].replace(/(<\/dl>)/,'$1'+noteCard(o));return r;};}
if(R.track){const oT=R.track;R.track=function(b,c){const r=oT.apply(this,arguments);if(!cust()||!r||typeof r[1]!=='string')return r;const id=c?b+'-'+c:b;
 if(id&&id!=='sub'&&r[1].indexOf('f1sim')<0){const x=t('Real tətbiqdə status mətbəxdən gəlir.');
  r[1]=r[1].indexOf(x)>=0?r[1].replace(x,`<span class="f1sim">${t('Status seçdiyin vaxta görə avtomatik simulyasiya olunur;')}</span> ${x}`):r[1]+`<small class="f1sim">${t(SIMTXT)}</small>`;}
 if(r[1].indexOf('f1ntd')<0)r[1]+=noteCard((S().orders||[]).find(o=>o&&o.id===id));return r;};}

/* ═════ Telefon: saxta nömrə yoxlaması səbətdə də (abunədəki qayda) */
const fake=d=>/^(\d)\1+$/.test(d.slice(2))||'1234567'.includes(d.slice(2))||'7654321'.includes(d.slice(2));
['order','ckgo'].forEach(n=>{const o=A[n];if(typeof o!=='function')return;A[n]=function(){try{const P=M.S231C&&M.S231C.phone;if(cust()&&P){const el=document.getElementById('ck42tel')||document.getElementById('ck92tel');
 if(el&&el.closest('#view')&&!/\d/.test(el.value)){phHint(el);return;} /* U21 */
 if(el){const p=P.norm(el.value);if(p.ok&&fake(p.d))return P.fail(el,'Bu nömrə real görünmür — öz mobil nömrəni yaz');}}}catch(e){console.error('f1 tel',e);}return o.apply(this,arguments);};});
function phHint(el){const lab=el.closest('label')||el;let h=lab.parentNode.querySelector('.f1ph');if(!h){h=document.createElement('small');h.className='f1ph';h.setAttribute('role','status');h.setAttribute('data-ti-own','');lab.after(h);}
 h.textContent=t('Əlaqə nömrəni yaz — məs. 050 312 48 96. Sifariş hazır olanda bu nömrəyə xəbər gəlir.');try{el.focus({preventScroll:true});}catch(e){}try{el.scrollIntoView({block:'center'});}catch(e){}}
document.addEventListener('input',e=>{const el=e.target;if(!el||!/^(ck42tel|ck92tel|sd46tel)$/.test(el.id||''))return;const h=el.closest('#view')&&document.querySelector('#view .f1ph');if(h)h.remove();
 if(el.getAttribute('aria-invalid')==='true'){try{M.S231C.phone.clear(el);}catch(z){}}},true);
/* U22 */
if(A.k27add){const oK=A.k27add;A.k27add=function(){const b=JSON.stringify(S().cart||[]);const r=oK.apply(this,arguments);
 try{if(JSON.stringify(S().cart||[])===b){const el=document.getElementById('toast');if(el&&/səbətə əlavə olundu/.test(el.textContent))el.classList.remove('on');}}catch(e){}return r;};}

/* ═════ Zona: ünvan formasında rayon siyahısı */
if(M.ADDR220){const AD=M.ADDR220;const oF=AD.form,oC=AD.check;
 AD.form=function(px,d){let h=oF.apply(this,arguments);if(!cust())return h;const cur=String((d&&d.rayon)||'').trim();const er=d&&d.err&&d.err.rayon;
  const op=x=>`<option${cur===x?' selected':''}>${E(x)}</option>`;
  const sel=`<label class="f">${t('Rayon')} <small class="muted">(${t('xidmət zonası')})</small><select id="${px}rayon" data-f1z="1"${er?' aria-invalid="true"':''}><option value="">${t('Seç')}</option>${(N?[['Tam xidmət',SERVED],['Sorğu ilə (koordinator təsdiqi)',OTHER.slice(0,-1)],['Yalnız götürmə',[OUTSIDE]]]:[['Çatdırılır',SERVED],['Hələ zonada deyil',OTHER]]).map(([l,L])=>`<optgroup label="${E(t(l))}">${L.map(op).join('')}</optgroup>`).join('')}</select>${cur&&!er&&(!RULES.zoneOk(cur)||RULES.zoneReq(cur))?`<small class="f1zh${RULES.zoneReq(cur)?' f1zq':''}">${t(RULES.zoneReq(cur)?RULES.reqMsg:RULES.zoneMsg)}</small>`:''}`;
  const pe=String(px).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  return h.replace(new RegExp('<label class="f">[^<]*<small class="muted">\\([^)]*\\)</small><input id="'+pe+'rayon"[^>]*>'),sel);};
 AD.check=function(d){const e=oC.apply(this,arguments)||{};if(!cust())return e;const r=String((d&&d.rayon)||'').trim();
  if(!r)e.rayon='Rayonu seç';else if(!RULES.zoneOk(r))e.rayon=RULES.zoneMsg;else delete e.rayon;return e;};}
document.addEventListener('change',e=>{const el=e.target;if(!el||!el.matches||!el.matches('select[data-f1z]'))return;
 let h=el.parentNode.querySelector('.f1zh');const bad=el.value&&!RULES.zoneOk(el.value),rq=RULES.zoneReq(el.value);
 if((bad||rq)&&!h){h=document.createElement('small');h.className='f1zh';h.setAttribute('role','alert');el.after(h);}
 if(h){h.classList.toggle('f1zq',!!rq);h.textContent=bad?t(RULES.zoneMsg):rq?t(RULES.reqMsg):'';}},true);

/* ═════ DOM keçidi: menyu, səbət, LançBox */
const hide=el=>{if(el&&!el.classList.contains('f1hid')){el.classList.add('f1hid');el.setAttribute('aria-hidden','true');}};
function menuIA(v){
 v.querySelectorAll('.v93ab.nudge,.v93ab[data-src="hub"],.v93m').forEach(hide);
 const ch=v.querySelector('.s234ch .s234cs')||v.querySelector('.s234ch');const bar=v.querySelector('.v61bar');
 if(ch&&bar&&!bar.classList.contains('f1hid')){
  [['chef',"Chef'SƏN"],['codes','Endirimlər']].forEach(([k,l])=>{if(ch.querySelector(`[data-act="v61cat"][data-v="${k}"]`)||!bar.querySelector(`[data-v="${k}"]`))return;
   const b=document.createElement('button');b.type='button';b.className='chip f1chip';b.dataset.act='v61cat';b.dataset.v=k;b.setAttribute('aria-pressed','false');b.setAttribute('data-ti-own','');b.textContent=t(l);ch.appendChild(b);});
  hide(bar);}
 const sub=v.querySelector('.tim-hero .tim-sub');const want=dowK(T0())>5||nowM()<lunchCfg().b*60?lunchStatus().text:earliestTxt();
 v.querySelectorAll('button.v61x[data-go="#pk-homestyle"]').forEach(b=>{b.removeAttribute('data-go');b.dataset.act='f1hsinfo';const c=b.querySelector('.chev');if(c)c.remove();}); /* U9 */
 if(sub){if(sub.textContent!==want)sub.textContent=want;}
 else{const bd=v.querySelector('.tim-hero .tim-bd');if(bd&&!bd.querySelector('.f1e')){const s=document.createElement('small');s.className='tim-sub f1e';s.textContent=want;const cta=bd.querySelector('.tim-cta');if(cta)bd.insertBefore(s,cta);else bd.appendChild(s);}}}
function feeFix(root){if(!root)return;const sb=/^#sub-/.test(H());const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];let n;while((n=tw.nextNode()))L.push(n);
 L.forEach(n=>{const x=n.nodeValue;if(!x||x.length<4)return;
  if(/Çatdırılma:\s*Pulsuz/i.test(x)){n.nodeValue=feeLine(sb);return;}
  const tr=x.trim();if(/^(Pulsuz|pulsuz|Qiymət tezliklə|(haqqı )?tezliklə)$/i.test(tr)){const row=n.parentNode&&n.parentNode.closest&&n.parentNode.closest('.row,dd,li,div');
   const rt=row?row.textContent:'';if(/Çatdırılma/.test(rt)&&!/Götürmə/.test(rt))n.nodeValue=x.replace(tr,N?(sb?t('daxildir'):tr):/^haqqı/i.test(tr)?t('haqqı: dəqiqləşdirilir'):t('dəqiqləşdirilir'));}});}
function cartX(v){feeFix(v);if(H()==='#nutrition-cart')hsX(v);noteX(v);v.querySelectorAll('select[data-act="loc"] option').forEach(o=>{if(!RULES.branches.includes(o.value||o.textContent))o.remove();});const del=(S().profile||{}).fulfil==='delivery';const sum=v.querySelector('section.card.sum');
 if(N)feeSum(v,sum,del);else{
 if(sum&&del&&!sum.querySelector('.f1fee')){const s=document.createElement('small');s.className='f1fee';s.setAttribute('data-ti-own','');s.textContent=t('Cəmiyə çatdırılma haqqı daxil deyil — dəqiqləşdirilir.');const w=sum.querySelector('.s231when');if(w)sum.insertBefore(s,w);else sum.appendChild(s);}
 if(sum&&!del){const f=sum.querySelector('.f1fee');if(f)f.remove();}}
 late(v);}
/* M2: haqq, cəmi, minimum, sorğu, nahar sətirləri */
const ownEl=(p,cls,tag,ref)=>{let e=p.querySelector(':scope > .'+cls.split(' ')[0]);if(!e){e=document.createElement(tag||'small');e.className=cls;e.setAttribute('data-ti-own','');if(ref)p.insertBefore(e,ref);else p.appendChild(e);}return e;};
const setT=(e,x)=>{if(e&&e.textContent!==x)e.textContent=x;};
const isLbl=(l,az,pre)=>{const L=[az,(M.I18N&&M.I18N.t?M.I18N.t(az):az)].filter((x,i,a)=>x&&a.indexOf(x)===i);return L.some(x=>l===x||(pre&&(l.startsWith(x+' ·')||l.startsWith(x+'·'))));};
function feeSum(v,sum,del){if(!sum)return;const s=cTot(),f=del?feeOf(s):0,w=sum.querySelector('.s231when');
 /* V3.1.499 B-01: dəvət endirimi (eco497) Cəmi və «Ödə» məbləğindən çıxılır */ let rd=0;try{if(sum.querySelector('.rf497d')&&M.REF&&M.REF.best){const b=M.REF.best(s);if(b&&b.disc>0)rd=b.disc;}}catch(e){}
 sum.querySelectorAll(':scope > .row').forEach(r=>{const a=r.firstElementChild,z=r.lastElementChild;if(!a||a===z)return;const l=a.textContent.trim();
  /* V3.1.250 (audit BL-01): etiket RU/EN-ə tərcümə olunanda da tanınsın */
  if(isLbl(l,'Çatdırılma',1)&&del)setT(z,f?mon(f):t('pulsuz')+' ('+RULES.freeFrom+' ₼-'+t('dan')+')');
  else if(isLbl(l,'Cəmi'))setT(z,mon(Math.round((s-rd+f)*100)/100));});
 /* V3.1.248 QA: «Ödə · X ₼» düyməsi «Cəmi» ilə eyni (çatdırılma haqqı daxil) */ const ob=v.querySelector('[data-act="order"]');if(ob&&!ob.children.length){const nx=ob.textContent.replace(/\d[\d\s.,]*\s?₼/,mon(Math.round((s-rd+f)*100)/100));if(nx!==ob.textContent)ob.textContent=nx;}
 const fe=sum.querySelector('.f1fee');if(!del){if(fe)fe.remove();}
 else setT(ownEl(sum,'f1fee','small',w),f?t('Çatdırılma')+' '+mon(f)+' — '+t('sifariş')+' '+RULES.freeFrom+' ₼-'+t('dan olsa pulsuzdur')+' ('+t('daha')+' '+mon(Math.round((RULES.freeFrom-s)*100)/100)+').':t('Çatdırılma pulsuzdur — sifariş')+' '+RULES.freeFrom+' ₼ '+t('və ya daha çoxdur')+'.');
 const b=delBlock(),bx=sum.querySelector(':scope > .f1min');
 if(!b){if(bx)bx.remove();}else if(!bx||bx.dataset.t!==b.m){if(bx)bx.remove();const e=ownEl(sum,'f1min f1late','div',w);e.setAttribute('role','alert');e.dataset.t=b.m;e.innerHTML=`<b>${E(b.m)}</b><div class="f1sa"><button type="button" class="btn sm" data-act="ful" data-v="pickup">${E(t('Götürməyə keç'))}</button></div>`;}
 if(LB514()){const db=v.querySelector('[data-act="ful"][data-v="delivery"]');if(db&&!db.disabled){db.disabled=true;db.setAttribute('aria-disabled','true');db.title=t('LançBox yalnız götürmə ilə verilir — götürməni seç və ya LançBox-u səbətdən çıxar.');db.style.opacity='.45';}
  if(db&&db.parentElement&&!(db.parentElement.nextElementSibling&&db.parentElement.nextElementSibling.classList.contains('lb514'))){const n=document.createElement('small');n.className='muted lb514';n.setAttribute('data-ti-own','');n.textContent=t('LançBox yalnız götürmə ilə verilir — götürməni seç və ya LançBox-u səbətdən çıxar.');db.parentElement.insertAdjacentElement('afterend',n);
   /* V3.1.514 T3 LB: çatdırılma istəyənə alternativ — hər gün ofisə: nahar abunəsi (çatdırılma daxil); bir dəfəlik: menyudan adi yemək */
   if(S514()){const x=document.createElement('div');x.className='lb514 lb514a';x.setAttribute('data-ti-own','');x.style.cssText='display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 2px';x.innerHTML=`<small class="muted" style="flex-basis:100%">${E(t('Çatdırılma lazımdır? Hər gün ofisə — nahar abunəsi (çatdırılma daxildir); bir dəfəlik — menyudan adi yemək sifariş et.'))}</small><button type="button" class="btn sm o" data-go="#naharplan">${E(t('Nahar abunəsi'))}</button><button type="button" class="btn sm o" data-go="#nutrition-mk">${E(t('Menyudan seç'))}</button>`;n.insertAdjacentElement('afterend',x);}}
  if(isDel()){const p=S().profile||{};p.fulfil='pickup';save();setTimeout(()=>{try{M.render(true);}catch(e){}},0);}}
 const rq=del&&RULES.zoneReq(rayonOf()),qx=sum.querySelector(':scope > .f1rq');if(!rq){if(qx)qx.remove();}else setT(ownEl(sum,'f1rq f1lbl','small',w),t(RULES.reqMsg)+' '+t('Maket: təsdiq zəngi simulyasiya olunmur.'));
 const C=S().cart||[],ll=C.length&&!C.every(c=>isHS(c.id)||(S514()&&BRK514(c.id)));/* V3.1.514a CL P9-F10: yalnız səhər yeməyi olan səbətdə nahar sətri göstərilmir («nahar 12:00–16:00» vs «08:00-dan» ziddiyyəti) */const lx=sum.querySelector(':scope > .f1ll');if(!ll){if(lx)lx.remove();}else setT(ownEl(sum,'f1ll f1lbl','small',w),AU1A&&lunchy()?(x=>x.text+(/^(open|pickup)$/.test(x.state)?' · '+t('çatdırılma vaxtı — mətbəx təsdiqi gözlənilir'):''))(lunchSentence()):lunchStatus().text);}
/* V3.1.514 CL P1-F2: LançBox yalnız götürmədir — səbətdə LançBox varsa «Çatdırılma» deaktiv, haqq əlavə olunmur (əvvəl seçilib sonra xəbərdarlıq gəlirdi). ?s514=0 köhnə */
const S514=()=>!/[?&]s514=0\b/.test(qs());const BRK514=id=>((M.BYID||{})[id]||{}).c==='Səhər yeməyi';
const LB514=()=>!AU1A&&!/[?&]s514=0\b/.test(qs())&&!/[?&]s250=0\b/.test(qs())&&N&&cust()&&(S().cart||[]).length&&cartLB();
{const o=A.ful;if(typeof o==='function')A.ful=function(a,v){if(v==='delivery'&&LB514()){toast('LançBox yalnız götürmə ilə verilir — götürməni seç və ya LançBox-u səbətdən çıxar.');return;}return o.apply(this,arguments);};}
['ckgo','order'].forEach(n=>{const o=A[n];if(typeof o!=='function')return;A[n]=function(){try{const b=delBlock();if(b){toast(b.m);if(H()!=='#nutrition-cart')M.go('#nutrition-cart');setTimeout(()=>{const e=document.querySelector('#view .f1min');if(e)e.scrollIntoView({block:'center'});},120);return;}}catch(e){console.error('f1 min',e);}return o.apply(this,arguments);};});
/* A5-07/U6: nahar üçün gecdirsə (lunchStatus) — götürmə və ya sabah */
const lunchy=()=>{const C=(S().cart||[]).map(c=>[c.id,((M.BYID||{})[c.id]||{}).c]);return C.length>0&&C.some(([id,c])=>/^LB-/.test(id)||MAINC.includes(c))&&!C.some(([id])=>isHS(id));};
function late(v){const w=v.querySelector('.s231when');if(!w)return;let box=w.querySelector('.f1late');
 const day=w.querySelector('[data-act="s231d"][aria-checked="true"]');const first=w.querySelector('[data-act="s231s"]');const ls=lunchStatus();const del=(S().profile||{}).fulfil==='delivery';
 const show=lunchy()&&!(S().cart||[]).some(c=>/^LB-/.test(c.id))&&day&&day.dataset.v===T0()&&!(del?ls.earliestDelivery:ls.earliestPickup);
 if(!show){if(box)box.remove();return;}
 const txt=t(del?'Çatdırılma bu gün nahar üçün gecdir':'Bu gün nahar üçün gecdir')+(first?' — '+t('ən tez')+' '+first.dataset.v:'')+'.';
 const alt=del&&ls.earliestPickup?t('Götürmə hələ olur')+': '+ls.earliestPickup+' ('+t('sifariş')+' '+ls.cutoffPickup+'-'+t('dək')+').':'';
 if(box&&box.dataset.t===txt+alt)return;if(box)box.remove();
 box=document.createElement('div');box.className='f1late';box.setAttribute('role','status');box.dataset.t=txt+alt;box.setAttribute('data-ti-own','');
 const nx=nextWork(T0()),tm=nx===addK(T0(),1);
 box.innerHTML=`<b>${E(txt)}</b>${alt?'<br>'+E(alt):''}<br>${E(t('Və ya nahar vaxtına çatsın deyə'))} ${tm?E(t('sabaha')):E(t('növbəti iş gününə'))+' ('+E(dayFull(nx))+')'} ${E(t('sifariş et.'))}<div class="f1sa">${alt?`<button type="button" class="btn sm" data-act="ful" data-v="pickup">${E(t('Götürməyə keç'))}</button>`:''}<button type="button" class="btn ${alt?'o ':''}sm" data-act="f1tmr">${tm?E(t('Sabaha sifariş et')):E(t('Növbəti iş gününə sifariş et'))}</button></div>`;
 const h2=w.querySelector('.h2');if(h2)h2.after(box);else w.prepend(box);}
/* U10: HomeStyle + bugünkü — iki sifariş */
const isHS=id=>['K55','K56'].includes(id)||/\(k[gq]\)/i.test(((M.BYID||{})[id]||{}).n||'');
const todayOk=()=>{if(dowK(T0())>5)return false;if((S().cart||[]).some(c=>/^LB-/.test(c.id)))return nowM()<lunchCfg().cut;return earliest((S().profile||{}).fulfil==='delivery'?'del':'pick').today;};
const own=(cls,html,ref,before)=>{const b=document.createElement('div');b.className='f1late '+cls;b.setAttribute('role','status');b.setAttribute('data-ti-own','');b.innerHTML=html;if(before)ref.before(b);else ref.prepend(b);return b;};
function hsX(v){const u=ui(),C=S().cart||[],hs=C.filter(c=>isHS(c.id)),oth=C.filter(c=>!isHS(c.id)),W=u.s231w||{};const w=v.querySelector('.s231when');
 let b=v.querySelector('.f1hs');const sh=!!(hs.length&&oth.length&&w&&W.d!==T0()&&todayOk());
 if(!sh&&b)b.remove();
 if(sh&&!b)own('f1hs',`<b>${E(t('HomeStyle bir gün əvvəl sifariş olunur — buna görə bütün səbət'))} ${E(W.d?dayFull(W.d):'')} ${E(t('gününə keçib.'))}</b><br>${E(t('Bugünkü yeməyini bu gün almaq üçün iki sifariş et: əvvəl bugünkü, sonra HomeStyle.'))}<div class="f1sa"><button type="button" class="btn sm" data-act="f1hssplit">${E(t('İki sifarişə böl'))}</button></div>`,w,true);
 if(hs.length&&W.d&&W.d!==T0())u.f1hsD=W.d;
 if(!hs.length&&u.f1hsD){const d=u.f1hsD;delete u.f1hsD;save();if(W.d===d&&oth.length&&todayOk()){u.s231w={d:T0(),auto:true};save();setTimeout(()=>{M.render(true);toast('HomeStyle çıxdı — gün yenidən bu gündür, vaxtı seç');},0);}}
 const H0=u.f1hold||[];let hb=v.querySelector('.f1hb');if(!H0.length){if(hb)hb.remove();return;}
 const tx=t('Kənarda saxlanır')+': '+H0.map(c=>((M.BYID||{})[c.id]||{}).n+' × '+c.q).join(', ')+' — '+t('bugünkü sifarişdən sonra səbətə qayıdır.');
 if(hb&&hb.dataset.t===tx)return;if(hb)hb.remove();const sm=v.querySelector('section.card.sum')||v.querySelector('.s231when');if(!sm)return;
 hb=own('f1hb',`${E(tx)}<div class="f1sa"><button type="button" class="btn o sm" data-act="f1hsback">${E(t('İndi səbətə qaytar'))}</button></div>`,sm,true);hb.dataset.t=tx;}
const hsBack=m=>{const u=ui(),H0=u.f1hold||[];if(!H0.length)return;const C=S().cart=S().cart||[];H0.forEach(x=>{const c=C.find(y=>y.id===x.id);if(c)c.q=Math.max(c.q,x.q);else C.push({id:x.id,q:x.q});});delete u.f1hold;save();try{M.render(true);}catch(e){}toast(m);};
A.f1hssplit=()=>{const u=ui(),C=S().cart||[];u.f1hold=(u.f1hold||[]).concat(C.filter(c=>isHS(c.id)));S().cart=C.filter(c=>!isHS(c.id));delete u.f1hsD;u.s231w={d:T0(),auto:true};save();M.render(true);toast('HomeStyle kənara qoyuldu — əvvəl bugünkü sifarişi ver');};
A.f1hsback=()=>hsBack('HomeStyle səbətə qaytarıldı');
A.f1hsinfo=()=>sheet(`<h2 class="h2">${t('HomeStyle — sifariş qaydası')}</h2><p>${t('Ev yeməkləri kq ilə, birdəfəlik sifariş (abunə deyil). Bir gün əvvəl 20:00-dək sifariş et; KAHI şənbə və bazar bağlıdır.')}</p><p>${t('Götürmə')} ${E(RULES.pickupHours.txt)} · ${t('çatdırılma')} 10:00–20:00 · ${E(t(RULES.feeText))}.</p><p>${t('Yeməklər elə bu siyahıdadır — kartdakı «Səbətə» ilə əlavə et.')}</p>`,[[t('Bağla'),null,'pri']]);
document.addEventListener('click',e=>{const g=e.target&&e.target.closest&&e.target.closest('[data-go="#pk-homestyle"]');if(!g||!cust()||!A.v61cat)return;e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();A.v61cat(null,'home');},true);
/* U12 */
const NOTE_TX='Qeyd sifarişə yazılır. Mətbəx onu oxuyub təsdiq etməlidir — allergiya üçün yalnız qeydə güvənmə, şübhədə KAHI-ya zəng et. Maket: qeyd mətbəxə göndərilmir.';
function noteX(v){const btn=v.querySelector('[data-act="ckgo"],[data-act="order"]');if(!btn||v.querySelector('.f1nt'))return;const al=(S().profile||{}).allergies||[];
 const l=document.createElement('label');l.className='f f1nt';l.setAttribute('data-ti-own','');
 l.innerHTML=`<span>${t('Mətbəxə qeyd (allergiya və s.)')} <small class="muted">— ${t('istəyə bağlı')}</small></span><textarea id="f1note" rows="2" maxlength="200" placeholder="${E(al.length?t('məs.')+' '+al.join(', ')+' '+t('allergiyam var'):t('məs. acı olmasın; nəvəm üçündür'))}"></textarea><small class="muted">${t(NOTE_TX)}</small>`;
 const ta=l.querySelector('textarea');ta.value=ui().f1note||'';ta.addEventListener('input',()=>{ui().f1note=ta.value;save();});
 const tm=v.querySelector('[data-act="ck42terms"]');const ref=(tm&&(tm.closest('label')||tm))||btn;ref.before(l);}
const noteCard=o=>(o&&o.f1req?`<section class="card f1ntd f1rqd"><b>${t('Sorğu ilə çatdırılma')}</b><small class="muted">${t(RULES.reqMsg)} ${t('Maket: təsdiq zəngi simulyasiya olunmur.')}</small></section>`:'')+(o&&o.f1note?`<section class="card f1ntd"><b>${t('Mətbəxə qeydin')}</b><p style="margin:6px 0">${E(o.f1note)}</p><small class="muted">${t('Mətbəx təsdiqi gözlənilir.')} ${t(NOTE_TX)}</small></section>`:'');
if(M.svc&&M.svc.createPreviewOrder){const oCP=M.svc.createPreviewOrder;M.svc.createPreviewOrder=function(){const o=oCP.apply(this,arguments);
 try{if(o&&typeof o==='object'&&cust()){const n=String(ui().f1note||'').trim();if(n){o.f1note=n.slice(0,200);delete ui().f1note;save();}
  if((ui().f1hold||[]).length)setTimeout(()=>hsBack('HomeStyle səbətə qaytarıldı — indi ikinci sifarişi ver'),1500);
  if(N&&isDel()&&!o.f1fee&&o.f1fee!==0&&typeof o.total==='number'){const f=feeOf(o.total);o.f1fee=f;o.total=Math.round((o.total+f)*100)/100;if(RULES.zoneReq(rayonOf()))o.f1req=1;}}}catch(e){}return o;};}
A.f1tmr=()=>{const w=document.querySelector('#view .s231when');if(!w||!A.s231d)return;const D=[...w.querySelectorAll('[data-act="s231d"]')].map(b=>b.dataset.v).filter(k=>k>T0());if(!D.length)return;
 A.s231d(null,D[0]);setTimeout(()=>{const L=[...document.querySelectorAll('#view .s231when [data-act="s231s"]')].map(b=>b.dataset.v);const s=L.find(x=>mins(x)>=lunchCfg().a*60)||L[0];if(s&&A.s231s)A.s231s(null,s);toast('Gün dəyişdi — vaxtı yoxla');},0);};
function subDelX(v){const kind=SD().kind||'full',ud=SD();
 const lo=v.querySelector('[data-act="sloc"]'),ps=v.querySelector('.f1ps');if(kind==='lunch'&&(ud.ful||'')==='pickup'&&lo&&!ps){const c=lo.closest('section');if(c){const x=document.createElement('section');x.className='card f1ps';x.setAttribute('data-ti-own','');
  x.innerHTML=`<b>${t('Götürmə vaxtı (nahar)')}</b><div class="chips wrap">${LSL().map(z=>`<button class="chip" data-act="sslot" data-v="${z}" aria-pressed="${z===ud.slot}">${z}</button>`).join('')}</div><small class="muted">${t('Nahar seçdiyin saatda 28 May filialında hazır olur')}.</small>`;c.after(x);}}
 else if(ps&&(kind!=='lunch'||(ud.ful||'')!=='pickup'))ps.remove();
 if(ps)ps.querySelectorAll('[data-act="sslot"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===ud.slot)));v.querySelectorAll('[data-act="sloc"]').forEach(b=>{if(!RULES.branches.includes(b.dataset.v))hide(b);});
 if(kind!=='lunch'){const lim=mins(RULES.deliveryWindows.subMorning.b);v.querySelectorAll('[data-act="sslot"]').forEach(b=>{if(endM(b.dataset.v)>lim)hide(b);});}}
function lbX(v){v.querySelectorAll('[data-act="k27lb"][data-k="loc"]').forEach(b=>{if(!RULES.branches.includes(b.dataset.v))hide(b);});
 const h1=v.querySelector('header .h1'),n=h1&&h1.firstChild;if(n&&n.nodeType===3&&/^Biznes lanç/.test(n.nodeValue))n.nodeValue=t('LançBox (biznes lanç) · iş günləri');} /* U17: bir ad */
let q=false;
function pass(){q=false;if(!cust())return;const v=document.getElementById('view');if(!v)return;const h=H();
 try{if(/^#nutrition-(mk|kitchen)/.test(h))menuIA(v);
  else if(/^#(nutrition-cart|checkout)/.test(h))cartX(v);
  else if(/^#sub-/.test(h)){feeFix(v);if(h==='#sub-delivery'){subDelX(v);if(fixSl())save();}if(h==='#sub-start'||h==='#sub')kcalX(v);}
  else if(h==='#abune-aktiv')kcalX(v,1);
  else if(/^#lunchbox/.test(h))lbX(v);
  document.querySelectorAll('.s231sh .s231pn').forEach(feeFix);}catch(e){console.error('f1 pass',e);}}
const sched=()=>{if(q)return;q=true;setTimeout(pass,0);};
function start(){const v=document.getElementById('view');if(v)new MutationObserver(recs=>{for(const r of recs){if(r.target&&r.target.closest&&r.target.closest('[data-ti-own]')&&r.target!==v)continue;sched();return;}}).observe(v,{childList:true,subtree:true});
 window.addEventListener('hashchange',sched);sched();
 
 setInterval(()=>{if(!cust())return;if(sync()&&/^#(home|profile-orders|track-|nutrition-done|nutrition-mk|plan)/.test(H())){const a=document.activeElement;if(!a||!/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))try{M.render(true);}catch(e){}}},60000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
sync();

M.F1=M.F1||{};Object.assign(M.F1,{lunchSentence,DELIVERY_RULES:RULES,deliveryFee:feeOf,deliveryBlock:delBlock,lunchStatus,subNext,orderMeal,orderStage,earliest,earliestTxt,mealByTime});
})();
