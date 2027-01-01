/* MyKAHI V3.1.237 · Abunə mərkəzi (Master audit 2 · E2): 3 kateqoriya, seçim köməkçisi, öyün sayı seçimi. Söndürücü: ?s237=0 */
/* Mənbə: docs/eval2/D2_ABUNE_PAKETLERI_GTM.md. Yalnız müştəri rejimi. Ekranlar: #abune · #abune-balans/-aktiv/-mutexessis · #abune-sec-1/2/3/r → #sub-start → -delivery → -pay → -active.
   Qiymət bir mənbədən: M.B56.pr (owner.js progp). 'gofit' daxili id-dir (köhnə abunələr pozulmur); ayrıca menyusu yoxdur — fərq yalnız M.PLAN kalori pilləsidir.
   V3.1.244 (M1, docs/QERARLAR_REYESTRI.md A Q2–Q10; ?s244=0 — V3.1.237 qayıdır): 2 yol — KAHI Balans (Yüngül·Standart·Aktiv = 1400/1700/2000;
   Standart → 'std', digərləri → 'gofit'+tier) və DrNourish; −10% yoxdur → ilk aylıq abunəyə +1 bonus gün (sub.bonus, M.S11.endKey +1 iş günü,
   ləğvdə qaytarma bonussuz); DrNourish qiyməti 2 sətir: Yemək (KAHI Balans) + Mütəxəssis müşayiəti. */
(function(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
if(/[?&]s237=0\b/.test(qs()))return;
if(!M.CM230||!M.CM230.customer||!M.CM230.customer())return; /* customer-mode söndürülüb (?s230=0) və ya sahib rejimi */
const B=M.B56;if(!B||!B.PROG||!B.pr)return;
const {t,E,sv}=M;const R=M.ROUTES,A=M.ACT,OW=M.OW;const S=()=>M.ST;const PROG=B.PROG;
const save=()=>{try{M.save();}catch(e){}};
const go=h=>M.go(h);
const upd=(fn,msg)=>M.upd(fn,msg,true);
const fm=n=>{const r=Math.round((+n)*100)/100;return String(r).replace('.',',')+' ₼';}; /* #sub-start ilə eyni yazılış: 12,5 ₼ */
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const SD=()=>{const u=ui();u.subd=u.subd||{};return u.subd;};
const ST=()=>{const u=ui();u.e2=u.e2||{};const e=u.e2;e.k=e.k||{std:'lunch',gofit:'two',drnorish:'full'};e.d=e.d||{std:20,gofit:20,drnorish:20};e.tier=e.tier||'1700';e.q=e.q||{};return e;};
const subOn=()=>{const s=S().sub;return !!(s&&s.status&&s.status!=='none'&&s.status!=='cancelled');};
const back=(h,l)=>M.back(h,l);
const ic=(n,s)=>sv(n,s||18);

/* ── Adlar və mətnlər: bir yerdə (müştəri rejimi) */
if(PROG.gofit){PROG.gofit.n='Balans · Aktiv məqsəd';PROG.gofit.who='Məşq edən, çəki və ya forma hədəfi olanlar';PROG.gofit.inc='KAHI Balans menyusu · kalori pilləsi 1400 / 1700 / 2000 kkal';}
if(PROG.std){PROG.std.inc='KAHI Balans menyusu · ~1700 kkal əsasında';}
if(PROG.drnorish){PROG.drnorish.n='DrNourish';PROG.drnorish.inc='Dietoloqla başlanğıc konsultasiyası, sonra plan · yeməyi KAHI mətbəxi hazırlayır';
 PROG.drnorish.ctl='Dietoloqla başlanğıc konsultasiyasından sonra başlayır';}
try{OW.set({lvl3:{specFee:'İstifadəçi KAHI-ya yalnız yemək abunəsini ödəyir; mütəxəssisin öz qəbulu mütəxəssislə pasiyent arasındadır. myKAHI ilə NutriDoc arasında komissiya yoxdur — yalnız yönləndirmə izlənir'}});}catch(e){}

/* ── Kateqoriyalar */
const CAT={
 balans:{id:'std',ey:'Gündəlik rahat qidalanma',n:'KAHI Balans',ic:'leaf',col:'#2E6B3A',
  val:'Hər iş günü balanslı KAHI menyusu — seçmək, hesablamaq yoxdur.',
  who:'Vaxtı az olan, sadəcə sağlam və balanslı yemək istəyənlər (ofis, ev).',
  get:['Hazır KAHI menyusu, ~1700 kkal gün əsasında','Gündə 1, 2 və ya 3 öyün — özün seçirsən','Sabahkı günü 14:00-dək dəyiş və ya burax'],
  diff:'Kalori pilləsi sabitdir (~1700 kkal). Mütəxəssis iştirak etmir. Ən sadə başlanğıc.',
  spec:'Yoxdur',cta:'Balansla başla'},
 aktiv:{id:'gofit',ey:'Fitness · Pilates · Wellness',n:'Balans · Aktiv məqsəd',ic:'spark',col:'#8A5300',
  val:'Eyni KAHI menyusu, sənin kalori pilləndə — məşq ritminə uyğun porsiya.',
  who:'Məşq edən (fitness, pilates), çəki və ya forma hədəfi olanlar.',
  get:['Kalori pilləsi: 1400 · 1700 · 2000 kkal','Hər pillədə gündəlik kalori və zülal (q) əvvəlcədən görünür','Gündə 1, 2 və ya 3 öyün'],
  diff:'Balansdan fərqi yalnız kalori pilləsidir: menyu KAHI Balans menyusudur (1700 kkal pilləsi Balansın özüdür), 1400 və 2000 kkal pillələrində yeməklər və porsiyalar dəyişir. Ayrıca «zülalı yüksək» menyu hələ yoxdur. Qiymət Balans ilə eynidir.',
  spec:'Yoxdur',cta:'Kalori pilləmi seç'},
 mutexessis:{id:'drnorish',ey:'Mütəxəssis müşayiəti ilə',n:'DrNourish',ic:'heart',col:'#8A2B1E',
  val:'Dietoloqla başlanğıc konsultasiyası, sonra plan — yeməyi KAHI mətbəxi hazırlayır.',
  who:'Həkim tövsiyəsi, diaqnozu və ya xüsusi sağlamlıq ehtiyacı olanlar.',
  get:['Əvvəl müraciət: KAHI koordinatoru zəng edir, dietoloqla konsultasiya vaxtını razılaşdırır','Plan konsultasiyadan sonra qurulur','Abunə və ödəniş — konsultasiyadan sonra'],
  diff:'Burada hazır menyu dərhal alınmır: əvvəl konsultasiya, sonra plan və abunə. Tətbiqdə bu addım hazırda koordinatora sorğudur.',
  spec:'Başlanğıc konsultasiya',cta:'Konsultasiya istə'}};
const CK=['balans','aktiv','mutexessis'];
/* ── V3.1.244 */
const N4=!/[?&]s244=0\b/.test(qs());
const TN={'1400':'Yüngül','1700':'Standart','2000':'Aktiv'},TK=['1400','1700','2000'];
const TD={'1400':'Daha kiçik porsiya','1700':'KAHI Balans menyusu','2000':'Daha böyük porsiya · çox hərəkət edənlər üçün'};
const pn=(id,tr)=>id==='drnorish'?'DrNourish':'KAHI Balans · '+(id==='gofit'?(TN[tr]||'Aktiv'):'Standart');
const bon=()=>N4&&!S().firstMonthly;
let NOB=0;const BNH=l=>`<small class="e2bn">${ic('check',14)} ${l?t('+1 bonus gün — ilk aylıq abunə: 20 iş günü ödənilir, 21-ci gün pulsuzdur'):t('+1 bonus gün — ilk aylıq abunə')}</small>`;
if(N4){try{const fr=String(OW.get('ref.friend')||'').split(';')[0];OW.set({first:{sub:0},lvl3:{specFee:'Komissiya yoxdur — yalnız yönləndirmə statistikası izlənir'},ref:fr?{friend:fr+'. '+'Aylıq abunədə endirim yoxdur — ilk aylıq abunəyə +1 bonus gün'}:{}});}catch(e){}
 if(PROG.std)PROG.std.n=pn('std');
 if(PROG.gofit){PROG.gofit.logo=null;try{Object.defineProperty(PROG.gofit,'n',{configurable:true,enumerable:true,set(){},get(){const s=S().sub;return pn('gofit',subOn()&&s.prog==='gofit'?s.tier:ST().tier);}});}catch(e){}}
 if(PROG.drnorish){PROG.drnorish.inc='Yemək (KAHI Balans) + mütəxəssis müşayiəti · ilk konsultasiya koordinatorla razılaşdırılır';PROG.drnorish.ctl='Konsultasiya və plandan sonra başlayır';}
 Object.assign(CAT.balans,{ey:'Hazır sağlam menyu',val:'Hər iş günü balanslı KAHI menyusu — seçmək, hesablamaq yoxdur.',who:'Vaxtı az olan, sağlam yemək istəyən, kalori məqsədi olanlar (ofis, ev, məşq).',
  get:['Məqsədini seç: Yüngül · Standart · Aktiv','Gündə 1, 2 və ya 3 öyün — özün seçirsən','Sabahkı günü 14:00-dək dəyiş və ya burax'],
  diff:'Hazır menyu: pilləni və öyün sayını sən seçirsən, mütəxəssis iştirak etmir. Pillələr eyni KAHI menyusudur — porsiya və bəzi yeməklər dəyişir. Qiymət hər pillədə eynidir.'});
 Object.assign(CAT.mutexessis,{ey:'Mütəxəssislə',val:'Dietoloqla planını qur — yeməyi KAHI hər gün hazırlasın.',
  get:['Əvvəl müraciət: KAHI koordinatoru zəng edir','İlk konsultasiya koordinatorla razılaşdırılır','Plan konsultasiyadan sonra qurulur; abunə və ödəniş — sonra'],
  diff:'Hazır menyu dərhal alınmır: əvvəl konsultasiya, sonra plan və abunə. Qiymət iki hissədir: yemək (KAHI Balans) və mütəxəssis müşayiəti.'});}
const catOf=id=>N4&&id==='gofit'?'balans':CK.find(k=>CAT[k].id===id)||'balans';
const KN={lunch:'Nahar',two:'2 öyün',full:'Tam gün'};
const KD={lunch:'Yalnız nahar · 12:00–16:00 çatdırılır',two:'Nahar + şam · səhər 07:00–08:30 birlikdə çatdırılır',full:'Səhər · nahar · şam · səhər 07:00–08:30 çatdırılır'};
const KSL={lunch:['Nahar'],two:['Nahar','Şam yeməyi'],full:['Səhər yeməyi','Nahar','Şam yeməyi']};
const KO=['lunch','two','full'];
const TIERS=[['1400','çəki azaltmaq üçün'],['1700','formanı saxlamaq üçün'],['2000','çox məşq edənlər üçün']];
const pr=(id,k,d)=>{const v=B.pr(id,k,d===5?5:20);return v==null||isNaN(v)?null:+v;};
const first=()=>{const v=OW.get('first.sub');return v?+v:0;};
const money=v=>v==null?t('Qiymət dəqiqləşdirilir'):fm(v);
const perDay=(v,d)=>v==null?null:v/(d===5?5:20);
function fromLine(id){const m=pr(id,'lunch',20);if(m==null)return t('Qiymət dəqiqləşdirilir');return `${t('gündə')} <b>${fm(perDay(m,20))}</b>-${t('dən')} · ${t('ayda')} ${fm(m)}-${t('dən')}`;}

/* ── Data: nümunə gün (M.PLAN) */
const nextDay=()=>{let k=M.addDays(M.TODAY(),1);for(let i=0;i<14&&!(window.kahiWD||(k=>M.isoDow(k)<=5))(k);i++)k=M.addDays(k,1);return k;};
const SO=['Səhər yeməyi','Nahar','Şam yeməyi'];
const dayMeals=(tier,kind,dow)=>(((M.PLAN||{})[tier]||{})[String(dow)]||[]).filter(m=>KSL[kind].includes(m.slot)).slice().sort((a,b)=>SO.indexOf(a.slot)-SO.indexOf(b.slot));
function avg(tier,kind){let kc=0,p=0,n=0;for(let d=1;d<=5;d++){const L=dayMeals(tier,kind,d);if(!L.length)continue;n++;L.forEach(m=>{kc+=+m.kcal||0;p+=+m.p||0;});}
 return n?{kc:Math.round(kc/n),p:Math.round(p/n)}:null;}
function sample(tier,kind){const k=nextDay();const L=dayMeals(tier,kind,M.isoDow(k));if(!L.length)return '';
 let kc=0,p=0;L.forEach(m=>{kc+=+m.kcal||0;p+=+m.p||0;});
 const dl=(()=>{try{const d=new Date(k+'T12:00:00');return d.getDate()+' '+['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'][d.getMonth()];}catch(e){return k;}})();
 return `<section class="card e2sm"><div class="row sp"><b class="h2">${t('Nümunə gün')}</b><small class="muted">${E(dl)} · ${E(tier)} ${t('kkal pilləsi')}</small></div>
  <div class="list">${L.map(m=>`<div class="li"><span class="t"><small class="muted">${E(t(m.slot))}</small><b>${E(m.dish)}</b></span><small class="e2nm">${Math.round(m.kcal)} ${t('kkal')}${m.p!=null?' · '+Math.round(m.p)+' q '+t('zülal'):''}</small></div>`).join('')}</div>
  <small class="muted">${t('Cəmi')}: ${Math.round(kc)} ${t('kkal')} · ${Math.round(p)} q ${t('zülal')}. ${t('Menyu hər gün dəyişir. Allergiyanı növbəti addımda soruşuruq.')}</small></section>`;}

/* ── Ümumi qaydalar (owner.js-dən) */
function rules(){const z=String(OW.get('delivery.zones')||'').split('·')[0].trim();const fee=OW.get('delivery.fee');
 const L=[['Dəyiş və ya burax',OW.get('cutoff.text')||t('çatdırılmadan əvvəlki gün 14:00')],
  ['Sınaq həftəsi',t('5 iş günü, avtomatik yenilənmir')],
  ['Aylıq',t('20 iş günü; yenilənmədən 3 gün əvvəl xatırladırıq')],
  ['Fasilə',t('İstənilən vaxt, ən çox 90 gün; ödənilmiş günlər itmir')],
  ['Ləğv',t('Cərimə yoxdur; qalan günlərin dəyəri')+' '+(OW.get('refund')||'')],
  ['Çatdırılma',(fee===0?t('pulsuz')+' · ':'')+z],
  ['Götürmə',OW.get('delivery.pickupHours')||'']];
 return `<details class="card e2rl"><summary><b>${t('Bütün proqramlarda eynidir')}</b><small class="muted">${t('dəyiş, fasilə, ləğv, çatdırılma')}</small></summary>
  <dl class="e2dl">${L.filter(x=>x[1]).map(([k,v])=>`<dt>${t(k)}</dt><dd>${E(v)}</dd>`).join('')}</dl></details>`;}

/* ── Müqayisə cədvəli */
function compare(){const row=k=>{const c=CAT[k];const m=pr(c.id,'lunch',20);
  return `<tr><th scope="row"><b>${E(t(c.n))}</b><small>${E(t(c.ey))}</small></th><td>${E(t(k==='balans'?'Hazır menyu, ~1700 kkal':k==='aktiv'?'Eyni menyu + kalori pilləsi (1400–2000)':'Konsultasiya, sonra plan'))}</td><td>${E(t(c.spec))}</td><td><b>${m==null?t('Qiymət dəqiqləşdirilir'):fm(perDay(m,20))}</b><small>${t('-dən')}</small></td></tr>`;};
 return `<section class="card e2cmp" aria-labelledby="e2cmph"><b class="h2" id="e2cmph">${t('Müqayisə')}</b>
  <table class="e2t"><thead><tr><th scope="col">${t('Proqram')}</th><th scope="col">${t('Nə daxildir')}</th><th scope="col">${t('Mütəxəssis')}</th><th scope="col">${t('Gündə')}</th></tr></thead><tbody>${CK.map(row).join('')}</tbody></table>
  <small class="muted">${t('Gündəlik qiymət — Nahar, aylıq abunə (20 iş günü). 2 öyün və Tam gün daha bahadır; hər proqramın içində görünür.')}</small></section>`;}

/* ── Mərkəz: #abune */
const cHead=(k,c)=>`<section class="card e2c" style="--e2c:${c.col}" aria-labelledby="e2c-${k}"><div class="e2ch"><span class="e2ci">${ic(c.ic,20)}</span><span><small class="e2ey">${E(t(c.ey))}</small><b class="h2" id="e2c-${k}">${E(t(c.n))}</b></span>${k==='mutexessis'?`<span class="pill w">${t('əvvəl konsultasiya')}</span>`:''}</div>`;
function catCard(k){const c=CAT[k];
 return `${cHead(k,c)}
  <p class="e2v">${E(t(c.val))}</p>
  <div class="e2kv"><small class="muted">${t('Kim üçün')}</small><span>${E(t(c.who))}</span></div>
  <div class="e2kv"><small class="muted">${t('Nə alırsan')}</small><ul class="e2ul">${c.get.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul></div>
  <div class="e2pr">${fromLine(c.id)}</div>
  <button class="btn full" data-go="#abune-${k}">${E(t(c.cta))} ${ic('chev',16)}</button></section>`;}
const actCard=()=>{const s=S().sub;return subOn()?`<button class="card flat li e2act" data-go="#sub-active"><span class="ic">${ic('check',20)}</span><span class="t"><b>${t('Abunən aktivdir')}</b><small class="muted">${E((PROG[s.prog]||PROG.std).n)} · ${E(t(KN[s.kind]||'Tam gün'))}</small></span><span class="chev">${ic('chev',16)}</span></button>`:'';};
const tail=()=>`<section class="card e2soon" aria-labelledby="e2sh"><b class="h2" id="e2sh">${t('Tezliklə')}</b><small class="muted">${t('Bu proqramlar hazırlanır — hələ satışda deyil, sifariş və ödəniş qəbul olunmur.')}</small>
   <div class="list"><div class="li"><span class="t"><b>Mom360</b><small class="muted">${t('Hamiləlik və analıq dövrü üçün')}</small></span><span class="pill">${t('Tezliklə')}</span></div>
   <div class="li"><span class="t"><b>KAHI Kids</b><small class="muted">${t('Məktəblilər üçün')}</small></span><span class="pill">${t('Tezliklə')}</span></div></div></section>
  <section class="card e2one" aria-labelledby="e2oh"><b class="h2" id="e2oh">${t('Abunəsiz, birdəfəlik')}</b>
   <button class="card flat li" data-act="e2home"><span class="ic">${ic('pot',20)}</span><span class="t"><b>HomeStyle</b><small class="muted">${t('Ev yeməkləri — abunə deyil, Menyudan birdəfəlik sifariş')}</small></span><span class="chev">${ic('chev',16)}</span></button>
   <button class="card flat li" data-go="#nutrition-mk"><span class="ic">${ic('bowl',20)}</span><span class="t"><b>${t('KAHI Mətbəxi')}</b><small class="muted">${t('Bu gün nə istəyirsənsə — tək sifariş')}</small></span><span class="chev">${ic('chev',16)}</span></button>
   <button class="lnk fit" data-go="#corp">${t('Şirkət kodun var? Kodla qoşul')} ${ic('chev',14)}</button></section>`;
/* V3.1.244: mərkəz — 2 yol + «Əmin deyiləm — 3 sual» */
const VALS=['Zəmanətli çatdırılma vaxtı — seçdiyin saat aralığında','Sabahkı menyunu əvvəlcədən gör','Pulsuz «günü burax» və fasilə'];
const vals=()=>`<section class="card e2val"><b class="h2">${t('Hər abunədə')}</b><ul class="e2ul">${VALS.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul></section>`;
function drSplit(k,d,nt){const a=pr('std',k,d),b=pr('drnorish',k,d);if(a==null||b==null)return `<div class="e2pr">${t('Qiymət dəqiqləşdirilir')}</div>`;
 return `<div class="e2pr e2sp"><div class="row sp"><span>${t('Yemək (KAHI Balans)')}</span><b>${fm(a)}</b></div><div class="row sp"><span>${t('Mütəxəssis müşayiəti')}</span><b>${fm(b-a)}</b></div>${nt?'':`<div class="row sp"><small class="muted">${t('Cəmi')} · ${E(t(KN[k]))} · ${d===5?t('5 iş günü'):t('20 iş günü')}</small><b>${fm(b)}</b></div>`}</div>`;}
const recName=r=>r.c==='mutexessis'?'DrNourish · '+t(KN[r.k]||''):'KAHI Balans'+(r.tier&&TN[r.tier]?' · '+t(TN[r.tier]):'')+' · '+t(KN[r.k]||'');
function card4(k){const c=CAT[k];const dr=k==='mutexessis';
 const pl=dr?drSplit('full',20):`<div class="e2pr e2p3">${KO.map(x=>{const v=pr('std',x,20);return `<span><small>${E(t(KN[x]))}</small><b>${v==null?'—':fm(v/20)}</b></span>`;}).join('')}</div><small class="muted">${t('gündə, aylıq abunə (20 iş günü)')}</small>`;
 return `${cHead(k,c)}
  <p class="e2v">${E(t(c.val))}</p>${dr?`<small>${t('İlk konsultasiya koordinatorla razılaşdırılır')}</small>`:`<small>${t('Məqsədini seç')}: <b>${TK.map(v=>E(t(TN[v]))).join(' · ')}</b></small>`}
  ${pl}<button class="btn full" data-go="#abune-${k}">${E(t(c.cta))} ${ic('chev',16)}</button></section>`;}
function cmp4(){const f=id=>{const v=pr(id,'full',20);return v==null?'—':fm(v/20);};
 const L=[['Kim seçir','Sən','Dietoloq səninlə'],['Menyu','Hazır, 3 pillə','Konsultasiyadan sonra plan'],['Başlamaq','Dərhal abunə','Əvvəl konsultasiya'],['Mütəxəssis','—','İlk konsultasiya koordinatorla razılaşdırılır'],['Gündə (Tam gün)',f('std'),f('drnorish')]];
 return `<details class="card e2rl e2cmp"><summary><b>${t('Fərq nədir?')}</b><small class="muted">${t('KAHI Balans və DrNourish')}</small></summary>
  <table class="e2t e2t2"><thead><tr><th scope="col"><span class="e2sr">${t('Müqayisə')}</span></th><th scope="col">KAHI Balans</th><th scope="col">DrNourish</th></tr></thead><tbody>${L.map(r=>`<tr><th scope="row">${E(t(r[0]))}</th><td>${E(t(r[1]))}</td><td>${E(t(r[2]))}</td></tr>`).join('')}</tbody></table></details>`;}
function hub4(){const rec=(ST().q||{}).rec;
 return ['nutrition',`${back('#nutrition-mk','Menyu')}<header><p class="ey">${t('Abunə')}</p><h1 class="h1">${t('Necə qidalanmaq istəyirsən?')}</h1><p class="lead">${t('Sınaq həftəsi avtomatik yenilənmir · fasilə və ləğv cərimsiz')}</p></header>
  ${actCard()}${card4('balans')}${card4('mutexessis')}
  <button class="card flat li e2unk" data-act="e2qstart"><span class="ic">${ic('target',20)}</span><span class="t"><b>${t('Əmin deyiləm — 3 sual')}</b><small class="muted">${rec?E(t('Son tövsiyə'))+': '+E(recName(rec)):t('~30 saniyə · istəyə bağlıdır')}</small></span><span class="chev">${ic('chev',16)}</span></button>
  ${rec?`<button class="lnk fit" data-go="#abune-sec-r">${t('Tövsiyəyə bax')} ${ic('chev',14)}</button>`:''}
  ${vals()}${cmp4()}${rules()}${tail()}`];}
function tier4(e){const k=e.k.std||'lunch';
 return `<section class="card e2st"><b class="h2">${t('Məqsədin')}</b><div class="list opts313" role="radiogroup" aria-label="${E(t('Məqsədin'))}">${TK.map(v=>{const a=avg(v,k);
   return radio('e2tier',v,e.tier===v,E(t(TN[v])),v+' '+t('kkal pilləsi')+' · '+E(t(TD[v])),a?`<b>~${a.kc} ${t('kkal')}</b><small>${a.p} q ${t('zülal')}</small><small>${E(t(KN[k]))}, ${t('gündə, orta')}</small>`:'');}).join('')}</div>
  <small class="muted">${t('Sağda — seçdiyin öyünlərin real kalorisi (KAHI menyu datası, 5 günün ortası). Pillə rəqəmi ara öyünlər daxil tam günə aiddir, abunəyə ara öyün daxil deyil. Qiymət eynidir.')}</small></section>`;}
/* ═════ V3.1.322 (sahib 2026-12-07, 5 ekran şəkli): KAHI Balans — bir səhifədə Paketini seç · Qida allergiyan var? · Müddət + Başlama tarixi · Cəmi
   → altda sabit zolaq «Davam: çatdırılma» (#sub-delivery; sonrakı addımlar dəyişmir). Köhnə bloklar (pillə, öyün radio, nümunə gün, «Hər abunədə», «Seçimin») göstərilmir.
   İlk aylıq abunə endirimi: OW 'first.sub' təsdiqlənibsə o, yoxdursa sahib dizaynındakı −10% (reyestr). Söndürücü ?s322=0 */
const S322=!/[?&]s322=0\b/.test(qs());
const S327=!/[?&]s326=0\b/.test(qs()); /* V3.1.327 sahib: «Müddət kartları artıqdır» + «paketə daxil olan menyu görünsün» + «aktiv abunədə yalnız artırmaq» */
const PK322=[['lunch','Başla','Yalnız nahar · iş günü',1],['two','Aktiv','Nahar + şam',2],['full','Tam gün','Səhər · nahar · şam',3]];
const disc322=()=>S().firstMonthly?0:(first()||10);
const DW322=['B','B.e','Ç.a','Ç','C.a','C','Ş'],MO322=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const kd322=k=>new Date(k+'T12:00:00');
const add322=(k,n)=>{const d=kd322(k);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);};
const wd322=k=>window.kahiWD?window.kahiWD(k):(d=>d.getDay()>0&&d.getDay()<6)(kd322(k));
function days322(){const out=[];const t0=M.TODAY();for(let i=1;i<=30;i++){const k=add322(t0,i);if(wd322(k))out.push(k);}return out;}
const dl322=k=>{const d=kd322(k);return {w:t(DW322[d.getDay()]),n:d.getDate(),m:t(MO322[d.getMonth()])};};
function bal322(){const c=CAT.balans,e=ST(),u=SD(),p=S().profile||{};e.tier='1700';
 let k=KN[e.k.std]?e.k.std:'lunch';if(S327&&e.d.std===5)e.d.std=20;const sb327=S().sub||{};const act327=S327&&/^(active|paused)$/.test(sb327.status||'');const lv327=act327?Math.max(0,PK322.findIndex(x=>x[0]===sb327.kind)):0;const gift327=act327&&ui().ab327who==='gift';const PKL=gift327?PK322:PK322.filter((x,ix)=>ix>=lv327);if(act327&&!gift327&&PK322.findIndex(x=>x[0]===e.k.std)<lv327){e.k.std=PK322[lv327][0];k=e.k.std;}const d=e.d.std===5?5:20;const D=days322();if(!u.start||!D.includes(u.start))u.start=D[0];
 const al=(p.allergies||[]).length?'yes':(p.noAllergy?'no':(ui().ab322al||''));
 const pk=`<section class="card ab322c"><div class="ab322h"><b class="h2">${t('Paketini seç')}</b><small>${t('20 iş günü')}</small></div>
  <div class="ab322pk" role="radiogroup" aria-label="${E(t('Paketini seç'))}">${(S327?PKL:PK322).map(([x,n,s])=>{const v=pr('std',x,20);const on=x===k;
   return `<div class="ab322p${on?' on':''}"><b>${E(t(n))}</b><small>${E(t(s))}</small><span class="pr">${v==null?'—':`<b>${N322(v)} ₼</b><small>/ ${t('ay')}</small>`}</span>
   <button type="button" class="ab322b" role="radio" aria-checked="${on}" data-act="ab322k" data-v="${x}" data-stay="1">${t(on?'Seçildi':'Seç')}</button></div>`;}).join('')}</div>
  <small class="muted">${t('Qiymətlər ƏDV daxil. Paketi istənilən vaxt dəyişə bilərsən.')}</small></section>`;
 const alc=`<section class="card ab322c"><b class="h2">${t('Qida allergiyan var?')}</b>
  <div class="ab322yn" role="radiogroup" aria-label="${E(t('Qida allergiyan var?'))}"><button type="button" role="radio" aria-checked="${al==='no'}" data-act="ab322al" data-v="no" data-stay="1">${t('Yoxdur')}</button><button type="button" role="radio" aria-checked="${al==='yes'}" data-act="ab322al" data-v="yes" data-stay="1">${t('Var')}</button></div>
  ${al==='yes'?`<div class="ab322ch">${(M.ALLERGENS||[]).map(a=>`<button type="button" class="chip" aria-pressed="${(p.allergies||[]).includes(a)}" data-act="ab322ax" data-v="${E(a)}" data-stay="1">${E(t(a))}</button>`).join('')}</div>
   <small class="muted">${(p.allergies||[]).length?t('Seçdiyin allergen menyuya düşmür.'):t('Allergeni seç.')}</small>`:al==='no'?`<small class="muted">${t('Allergiyan olsa, istənilən vaxt Profildən əlavə edə bilərsən.')}</small>`:`<small class="muted">${t('Davam etmək üçün birini seç.')}</small>`}</section>`;
 const f=gift327?15:disc322();const m=pr('std',k,20),w=pr('std',k,5);const ml=(PK322.find(x=>x[0]===k)||[])[3]||1;
 const tot=d===5?w:(m==null?null:m*(1-f/100));const more=!!ui().ab322more;const DS=more?D:D.slice(0,6);
 const du=`<section class="card ab322c">${S327?'':`<b class="h2">${t('Müddət')}</b>`}
  ${S327?'':`<div class="ab322du" role="radiogroup" aria-label="${E(t('Müddət'))}">
   <button type="button" class="ab322d${d===5?' on':''}" role="radio" aria-checked="${d===5}" data-act="ab322d" data-v="5" data-stay="1"><span class="rb" aria-hidden="true">${d===5?sv('check',14):''}</span><b>${t('Sınaq həftəsi')}</b><small>${t('5 iş günü · öhdəlik yoxdur')}</small><small>${t('Dad, sonra qərar ver')}</small></button>
   <button type="button" class="ab322d${d===20?' on':''}" role="radio" aria-checked="${d===20}" data-act="ab322d" data-v="20" data-stay="1"><span class="rb" aria-hidden="true">${d===20?sv('check',14):''}</span><b>${t('Aylıq')}</b><small>${t('20 iş günü · B.e – Cümə')}</small>${f?`<small class="ok">${t('İlk ay')} −${f}%</small>`:''}</button></div>`}
  <div class="ab322h"><b class="h3">${t('Başlama tarixi')}</b><small>${t('ən tezi')} <span translate="no">${(x=>x.w)(dl322(D[0]))}</span>, ${(x=>x.n+' '+x.m)(dl322(D[0]))}</small></div>
  <div class="ab322dt" role="radiogroup" aria-label="${E(t('Başlama tarixi'))}">${DS.map(x=>{const q=dl322(x);const on=x===u.start;return `<button type="button" role="radio" aria-checked="${on}" class="${on?'on':''}" data-act="ab322s" data-v="${x}" data-stay="1"><small>${E(q.w)}</small><b>${q.n}</b><small>${E(q.m)}</small></button>`;}).join('')}</div>
  ${D.length>6?`<button type="button" class="ab322mo" data-act="ab322mo" data-stay="1">${more?t('Daha az göstər'):t('Başqa tarix · 30 günə qədər')}</button>`:''}
  <hr class="ab322hr">
  <div class="ab322t"><span>${t('Cəmi')} · ${d} ${t('iş günü')}</span><span>${d===20&&f&&m!=null?`<s>${N322(m)} ₼</s> `:''}<b>${tot==null?'—':N322(tot)+' ₼'}</b></span></div>
  ${d===20&&f?`<span class="ab322pl">${gift327?t('Dosta hədiyyə'):t('İlk aylıq abunə')} · −${f}%</span>`:''}
  ${tot!=null?`<div class="ab322r"><span>${t('Gündə')} · ${ml} ${t('öyün')}</span><b>${N322(tot/d)} ₼</b></div><div class="ab322r"><span>${t('Bir öyün')}</span><b>${N322(tot/d/ml)} ₼</b></div>`:''}${S327?menu327(k,u.start):''}</section>`;
 const q=dl322(u.start);
 const bar=`<div class="ab322bar"><small>${d} ${t('iş günü')} · <b>${tot==null?'—':N322(tot)+' ₼'}</b> · ${t('başlama')} ${q.n} ${E(q.m)}</small><button type="button" class="btn full" data-act="ab322go">${t('Davam: çatdırılma')}</button></div>`;
 const hd=`${back('#abune','Abunə')}<header><p class="ey">${E(t(c.ey))}</p><h1 class="h1">${E(t(c.n))}</h1><p class="lead">${t('Hər iş günü KAHI mətbəxindən hazır sağlam yemək. Paketini seç, allergiyanı de — qalanını biz hazırlayırıq.')}</p></header>`;
 const gu=ui().ab327g||{};const who327=act327?`<section class="card ab322c"><b class="h2">${t('Kimin üçün?')}</b><div class="ab322yn" role="radiogroup" aria-label="${E(t('Kimin üçün?'))}"><button type="button" role="radio" aria-checked="${!gift327}" data-act="ab327who" data-v="me" data-stay="1">${t('Özüm üçün')}</button><button type="button" role="radio" aria-checked="${gift327}" data-act="ab327who" data-v="gift" data-stay="1">${t('Dostuma hədiyyə')} · −15%</button></div><small class="muted">${gift327?t('Hər abunəçinin bir paketi olur. İkinci paketi yalnız dostuna sifariş edə bilərsən — 15% endirimlə.'):t('Aktiv abunən var — yalnız daha böyük paketə keçə bilərsən. İkinci paket dostuna hədiyyə kimi −15%.')}</small>${gift327?`<label class="f">${t('Dostunun adı')}<input id="ab327fn" type="text" maxlength="40" autocomplete="off" value="${E(gu.name||'')}"></label><label class="f">${t('Dostunun nömrəsi')}<span class="row"><span class="pref">+994</span><input id="ab327fp" type="tel" inputmode="tel" placeholder="50 312 48 96" value="${E(gu.phone||'')}"></span></label>`:''}</section>`:'';
 css322();return ['nutrition',`${hd}<div class="ab322">${who327}${pk}${alc}${du}${bar}</div>`];}

function css327(){if(document.getElementById('ab327s'))return;const st=document.createElement('style');st.id='ab327s';st.textContent=`
html body #view .ab327m{margin-top:14px;padding:12px;border-radius:16px;background:#FAF6EF;border:1px solid #E8DFD4;display:flex;flex-direction:column;gap:10px}
html body #view .ab327h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}html body #view .ab327h b{font-size:.9375rem;color:#22191D}html body #view .ab327h small{font-size:.75rem;color:#62575B}
html body #view .ab327r{display:flex;align-items:center;gap:12px}html body #view .ab327r img,html body #view .ab327ph{width:52px;height:52px;border-radius:12px;object-fit:cover;flex:none;background:#F3EDE4}
html body #view .ab327r>span{flex:1;min-width:0;display:flex;flex-direction:column}html body #view .ab327r small{font-size:.75rem;color:#4F6A1E;font-weight:700}html body #view .ab327r b{font-size:.9375rem;line-height:1.3;color:#22191D}
html body #view .ab327r em{font-style:normal;font-size:.8125rem;color:#62575B;flex:none}`;document.head.appendChild(st);}
function menu327(k,day){css327();let L=[];try{L=dayMeals('1700',k,M.isoDow(day))||[];}catch(e){}if(!L.length)return '';
 const IM=m=>{try{let it=m.mid&&M.BYID&&M.BYID[m.mid];if(!it&&M.kahiOf){const r=M.kahiOf(m);it=r&&(r.item||r.it||(r.id&&M.BYID[r.id])||(typeof r==='string'&&M.BYID[r]));}if(!it&&M.MENU)it=M.MENU.find(x=>x.n===m.dish);return it&&it.img&&(window.IMGD||{})[it.img]||'';}catch(e){return '';}};
 const q=dl322(day);let kc=0;L.forEach(m=>kc+=+m.kcal||0);
 return `<div class="ab327m"><div class="ab327h"><b>${t('Paketə daxil olan menyu')}</b><small>${E(q.w)}, ${q.n} ${E(q.m)} · ${Math.round(kc)} ${t('kkal')}</small></div>
  ${L.map(m=>{const ph=IM(m);return `<div class="ab327r">${ph?`<img src="${ph}" alt="">`:`<span class="ab327ph" aria-hidden="true"></span>`}<span><small>${E(t(m.slot))}</small><b>${E(t(m.dish))}</b></span><em>${Math.round(+m.kcal||0)} ${t('kkal')}</em></div>`;}).join('')}
  <small class="muted">${t('Menyu hər iş günü dəyişir — qeyd etdiyin allergen olan yemək çıxarılır.')}</small></div>`;}
setTimeout(()=>{const oP=A.subpay;if(!oP||oP.__g327)return;A.subpay=function(){const u=ui().subd||{};if(!(S327&&u.gift))return oP.apply(this,arguments);
 const keep=JSON.parse(JSON.stringify(S().sub||{}));const g=u.gift;const r=oP.apply(this,arguments);
 try{const ns=S().sub||{};S().gifts=S().gifts||[];S().gifts.push(Object.assign({},ns,{gift:g,disc:15,kind:u.kind}));S().sub=keep;delete u.gift;save();M.toast&&M.toast(t('Hədiyyə abunəsi rəsmiləşdi')+' — '+g.name);}catch(e){}return r;};A.subpay.__g327=1;},0);
const N322=v=>{const r=Math.round((+v)*100)/100;return String(r).replace('.',',');};
A.ab322k=(a,v)=>{if(!KN[v])return;upd(()=>{ST().k.std=v;});};
A.ab322d=(a,v)=>{upd(()=>{ST().d.std=+v===5?5:20;});};
A.ab322s=(a,v)=>{upd(()=>{SD().start=v;});};
A.ab322mo=()=>{upd(()=>{ui().ab322more=!ui().ab322more;});};
A.ab322al=(a,v)=>{upd(()=>{const p=S().profile;ui().ab322al=v;if(v==='no'){p.noAllergy=true;p.allergies=[];}else{p.noAllergy=false;}});};
A.ab322ax=(a,v)=>{upd(()=>{const p=S().profile;p.allergies=p.allergies||[];const i=p.allergies.indexOf(v);if(i>=0)p.allergies.splice(i,1);else p.allergies.push(v);p.noAllergy=false;ui().ab322al='yes';});};
A.ab327who=(a,v)=>{upd(()=>{ui().ab327who=v==='gift'?'gift':'me';});};
A.ab322go=()=>{const e=ST(),u=SD(),p=S().profile||{};
 /* V3.1.327 hədiyyə: dostun adı və nömrəsi; endirim 15% */
 {const sb=S().sub||{};const g=S327&&/^(active|paused)$/.test(sb.status||'')&&ui().ab327who==='gift';if(g){const n=(document.getElementById('ab327fn')||{}).value||'',ph=String((document.getElementById('ab327fp')||{}).value||'').replace(/\D/g,'').replace(/^994/,'').replace(/^0/,'');ui().ab327g={name:n.trim(),phone:ph};
  if(!n.trim()||!/^(10|50|51|55|60|70|77|99)\d{7}$/.test(ph)){M.toast&&M.toast(t('Dostunun adını və nömrəsini yaz'));save();return;}u.gift={name:n.trim(),phone:ph};}else delete u.gift;}const al=(p.allergies||[]).length?'yes':(p.noAllergy?'no':ui().ab322al);
 if(!al||(al==='yes'&&!(p.allergies||[]).length)){M.toast&&M.toast(t(al==='yes'?'Allergeni seç.':'Qida allergiyan var? — «Yoxdur» və ya «Var» seç'));const x=document.querySelector('#view .ab322yn');if(x)x.scrollIntoView({block:'center',behavior:'smooth'});return;}
 const k=KN[e.k.std]?e.k.std:'lunch';const d=e.d.std===5?5:20;
 u.prog='std';u.kind=k;u.days=d;u.e2='balans';u.disc322=u.gift?15:(d===20?disc322():0);if(!u.start)u.start=days322()[0];save();go('#sub-delivery');};
function css322(){if(document.getElementById('ab322s'))return;const s=document.createElement('style');s.id='ab322s';const P='html body:not(#_a):not(#_b) #view .ab322';
 s.textContent=`${P}{display:grid;gap:16px}
${P} .ab322c{display:grid;gap:12px;padding:20px 16px;border-radius:16px;background:#fff;border:1px solid #E8DFD4}
${P} .h2{font-size:calc(1.125rem * var(--ts,1));line-height:1.3;font-weight:700;color:#22191D;margin:0}
${P} .h3{font-size:calc(1rem * var(--ts,1));line-height:1.35;font-weight:700;color:#22191D}
${P} small,${P} .muted{font-size:calc(.875rem * var(--ts,1));line-height:1.45;color:#62575B;font-weight:400}
${P} .ab322h{display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap}
${P} .ab322pk{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
${P} .ab322p{display:flex;flex-direction:column;gap:4px;padding:14px 10px 10px;border:1.5px solid #E8DFD4;border-radius:12px;background:#fff;min-width:0}
${P} .ab322p.on{border:2px solid #A02240}
${P} .ab322p>b{font-size:calc(1rem * var(--ts,1));line-height:1.3;font-weight:700;color:#22191D;overflow-wrap:anywhere}
${P} .ab322p>small{font-size:calc(.75rem * var(--ts,1));line-height:1.4;flex:1}
${P} .ab322p .pr{display:flex;align-items:baseline;gap:2px;flex-wrap:wrap;margin:4px 0}
${P} .ab322p .pr b{font-size:calc(1rem * var(--ts,1));font-weight:700;color:#22191D}
${P} .ab322p .pr small{font-size:calc(.75rem * var(--ts,1))}
${P} .ab322b{min-height:44px;border-radius:12px;border:1.5px solid #E8DFD4;background:#fff;color:#22191D;font-weight:700;font-size:calc(.875rem * var(--ts,1));padding:0 6px}
${P} .ab322p.on .ab322b{background:#A02240!important;border-color:#A02240!important;color:#fff!important}
${P} .ab322yn{display:grid;grid-template-columns:1fr 1fr;gap:8px}
${P} .ab322yn button{min-height:48px;border-radius:99px;border:1.5px solid #E8DFD4;background:#fff;color:#22191D;font-weight:700;font-size:calc(1rem * var(--ts,1))}
${P} .ab322yn button[aria-checked="true"]{background:#22191D;border-color:#22191D;color:#fff}
${P} .ab322ch{display:flex;flex-wrap:wrap;gap:8px}
${P} .ab322ch .chip{min-height:44px;border-radius:99px;border:1.5px solid #E8DFD4;background:#fff;color:#22191D;font-weight:600;font-size:calc(.875rem * var(--ts,1));padding:0 16px}
${P} .ab322ch .chip[aria-pressed="true"]{background:#A02240;border-color:#A02240;color:#fff}
${P} .ab322du{display:grid;grid-template-columns:1fr 1fr;gap:8px}
${P} .ab322d{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:4px;text-align:left;padding:14px 12px;border:1.5px solid #E8DFD4;border-radius:12px;background:#fff;color:#22191D;min-width:0}
${P} .ab322d.on{border:2px solid #A02240;background:#F3EDE4}
${P} .ab322d>b{font-size:calc(1rem * var(--ts,1));font-weight:700;padding-right:28px}
${P} .ab322d .ok{color:#2F7A4E;font-weight:700}
${P} .ab322d .rb{position:absolute;top:12px;right:12px;width:24px;height:24px;border-radius:99px;border:2px solid #E8DFD4;display:grid;place-items:center;color:#fff}
${P} .ab322d.on .rb{background:#A02240;border-color:#A02240}
${P} .ab322dt{display:flex;gap:8px;overflow-x:auto;padding:2px 0 4px;scrollbar-width:none}
${P} .ab322dt::-webkit-scrollbar{display:none}
${P} .ab322dt button{flex:0 0 64px;display:flex;flex-direction:column;align-items:center;gap:2px;padding:10px 4px;border:1.5px solid #E8DFD4;border-radius:12px;background:#fff;color:#22191D}
${P} .ab322dt button b{font-size:calc(1.375rem * var(--ts,1));line-height:1.2;font-weight:700}
${P} .ab322dt button small{font-size:calc(.75rem * var(--ts,1));color:inherit}
${P} .ab322dt button.on{background:#22191D!important;border-color:#22191D!important;color:#fff!important}
${P} .ab322mo{justify-self:start;background:none;border:0;padding:8px 0;min-height:44px;color:#A02240;font-weight:700;font-size:calc(.875rem * var(--ts,1))}
${P} .ab322hr{border:0;border-top:1px solid #E8DFD4;margin:4px 0;width:100%}
${P} .ab322t{display:flex;justify-content:space-between;align-items:baseline;gap:8px;font-size:calc(1rem * var(--ts,1));color:#22191D}
${P} .ab322t s{color:#62575B;font-weight:600}${P} .ab322t b{font-size:calc(1.125rem * var(--ts,1));font-weight:700}
${P} .ab322pl{justify-self:start;padding:4px 12px;border-radius:99px;background:#E8F1E4;color:#195435;font-weight:700;font-size:calc(.75rem * var(--ts,1))}
${P} .ab322r{display:flex;justify-content:space-between;gap:8px;font-size:calc(.875rem * var(--ts,1));color:#62575B}${P} .ab322r b{color:#22191D;font-weight:700}
${P} .ab322bar{position:sticky;bottom:84px;z-index:5;display:grid;gap:8px;margin:0 -16px;padding:12px 16px 16px;background:#F3EDE4;border-top:1px solid #E8DFD4;border-radius:16px 16px 0 0;text-align:center}
${P} .ab322bar small{color:#62575B}${P} .ab322bar small b{color:#22191D}
${P} .ab322bar .btn{min-height:52px;border-radius:99px;background:#A02240!important;border-color:#A02240!important;color:#fff!important;font-weight:700;font-size:calc(1rem * var(--ts,1))}`;document.head.appendChild(s);}
function balPage(){const c=CAT.balans,e=ST();if(!TN[e.tier])e.tier='1700';
 if(S322)return bal322();
 return ['nutrition',`${head('balans')}${tier4(e)}${kindSel(c,e)}${daysSel(c,e)}${sample(e.tier,e.k.std||'lunch')}${vals()}${summary(c,e)}${rules()}`];}
function hub(){if(N4)return hub4();const e=ST();const s=S().sub;const q=e.q||{};const rec=q.rec;
 const act=actCard();
 const sel=`<section class="card e2q0"><div class="e2ch"><span class="e2ci">${ic('target',20)}</span><span><b class="h2">${t('Hansı mənə uyğundur?')}</b><small class="muted">${t('3 sual · ~30 saniyə · istəyə bağlıdır')}</small></span></div>
  ${rec?`<small>${t('Son tövsiyə')}: <b>${E(t(CAT[rec.c].n))} · ${E(t(KN[rec.k]))}</b></small>`:''}
  <div class="row e2q0b"><button class="btn sm" data-act="e2qstart">${rec?t('Yenidən cavabla'):t('3 suala cavab ver')}</button>${rec?`<button class="btn o sm" data-go="#abune-sec-r">${t('Tövsiyəyə bax')}</button>`:''}</div></section>`;
 return ['nutrition',`${back('#nutrition-mk','Menyu')}<header><p class="ey">${t('Abunə')}</p><h1 class="h1">${t('Hər iş günü hazır yemək')}</h1>
  <p class="lead">${t('Proqramı seç, sonra gündə neçə öyün istədiyini. Sınaq həftəsi avtomatik yenilənmir; fasilə və ləğv cərimsizdir.')}</p></header>
  ${act}${sel}
  <h2 class="h2 e2h">${t('3 proqram')}</h2>${CK.map(catCard).join('')}
  ${compare()}${rules()}${tail()}`];}

/* ── Proqram səhifəsi: #abune-balans / -aktiv / -mutexessis */
function radio(act,v,on,title,sub,right){return `<button class="li opt313 e2o" role="radio" data-act="${act}" data-v="${E(v)}" aria-checked="${on}"><span class="bx rnd${on?' on':''}">${on?sv('check',12):''}</span><span class="t"><b>${title}</b>${sub?`<small class="muted">${sub}</small>`:''}</span>${right?`<span class="e2r">${right}</span>`:''}</button>`;}
function kindSel(c,e){const id=c.id;const cur=e.k[id]||'lunch';const d=e.d[id]===5?5:20;
 return `<section class="card e2st"><b class="h2">${t('Gündə neçə öyün?')}</b>${c.id==='drnorish'?`<small class="muted">${t('Təxmini seçim — format konsultasiyada dəqiqləşə bilər.')}</small>`:''}
  <div class="list opts313" role="radiogroup" aria-label="${E(t('Gündə neçə öyün?'))}">${KO.map(k=>{const v=pr(id,k,d);
   return radio('e2kind',id+':'+k,k===cur,E(t(KN[k])),E(t(KD[k])),v==null?E(t('Qiymət dəqiqləşdirilir')):`<b>${fm(perDay(v,d))}</b><small>${t('gündə')}</small><small>${fm(v)} / ${d===5?t('5 gün'):t('ay')}</small>`);}).join('')}</div></section>`;}
function daysSel(c,e){const id=c.id;const k=e.k[id]||'lunch';const d=e.d[id]===5?5:20;const w=pr(id,k,5),m=pr(id,k,20);const f=first();
 return `<section class="card e2st"><b class="h2">${t('Müddət')}</b><div class="list opts313" role="radiogroup" aria-label="${E(t('Müddət'))}">
  ${radio('e2days',id+':5',d===5,t('Sınaq həftəsi'),t('5 iş günü · avtomatik yenilənmir · fasilə yoxdur, günü buraxmaq olar'),w==null?E(t('Qiymət dəqiqləşdirilir')):`<b>${fm(w)}</b><small>${fm(perDay(w,5))} / ${t('gün')}</small>`)}
  ${radio('e2days',id+':20',d===20,t('Aylıq'),t('20 iş günü · fasilə və ləğv cərimsiz')+(bon()?' · '+t('ilk aylıq abunədə +1 bonus gün'):'')+(f?' · '+t('ilk aylıq abunədə')+' −'+f+'% '+t('ödənişdə tətbiq olunur'):''),m==null?E(t('Qiymət dəqiqləşdirilir')):`<b>${fm(m)}</b><small>${fm(perDay(m,20))} / ${t('gün')}</small>`)}
  </div>${w!=null&&m!=null&&perDay(w,5)>perDay(m,20)?`<small class="muted">${t('Sınaq həftəsində gündəlik qiymət aylıqdan bir az yüksəkdir — öhdəlik yoxdur.')}</small>`:''}</section>`;}
function tierSel(e){const k=e.k.gofit||'two';
 return `<section class="card e2st"><b class="h2">${t('Kalori pilləsi')}</b><small class="muted">${t('Sağdakı rəqəmlər seçdiyin öyünlər üçün 5 iş gününün ortalamasıdır (KAHI menyu datası). Pillə adı ara öyünlər daxil tam günə aiddir; abunəyə ara öyün daxil deyil, ona görə rəqəm pillədən aşağıdır.')}</small>
  <div class="list opts313" role="radiogroup" aria-label="${E(t('Kalori pilləsi'))}">${TIERS.map(([v,l])=>{const a=avg(v,k);
   return radio('e2tier',v,e.tier===v,v+' '+t('kkal pilləsi'),E(t(l))+(v==='1700'?' · '+t('Balans menyusu ilə eyni'):''),a?`<b>${a.kc} ${t('kkal')}</b><small>${a.p} q ${t('zülal')}</small><small>${t('gündə, orta')}</small>`:'');}).join('')}</div>
  <small class="muted">${t('Dəqiq kalori hədəfi istəyirsənsə, pulsuz fərdi plan (5 sual) sonra da qurula bilər.')}</small></section>`;}
function summary(c,e){const id=c.id;const k=e.k[id]||'lunch';const d=e.d[id]===5?5:20;const v=pr(id,k,d);const b4=N4&&id==='std';
 return `<section class="card e2sum"><small class="muted">${t('Seçimin')}</small><b>${b4?'KAHI Balans · '+E(t(TN[e.tier]||'Standart')):E(t(c.n))} · ${E(t(KN[k]))}${id==='gofit'?' · '+E(e.tier)+' '+t('kkal'):''} · ${d===5?t('Sınaq həftəsi'):t('Aylıq')}</b>
  <div class="row sp"><span>${v==null?E(t('Qiymət dəqiqləşdirilir')):`<b class="e2big">${fm(v)}</b> <small class="muted">${d===5?t('5 iş günü'):t('20 iş günü')} · ${t('gündə')} ${fm(perDay(v,d))}</small>`}</span></div>
  ${b4&&d===20&&bon()?BNH():''}
  ${subOn()?`<p class="note w">${sv('info',16)}<span>${t('Aktiv abunən var — format və fasilə «Abunəm» bölməsində dəyişir.')}</span></p><button class="btn full" data-go="#sub-active">${t('Abunəmə keç')}</button>`
  :`<button class="btn full" data-act="e2next" data-v="${c===CAT.mutexessis?'mutexessis':catOf(id)}">${t('Davam: allergiya, başlama tarixi, çatdırılma')} ${ic('chev',16)}</button>
  <small class="muted">${t('Növbəti addımlar: allergiya və başlama tarixi → çatdırılma və ya götürmə → ödəniş.')}</small>`}</section>`;}
function head(k){const c=CAT[k];
 return `${back('#abune','Abunə')}<header><p class="ey">${E(t(c.ey))}</p><h1 class="h1">${E(t(c.n))}</h1><p class="lead">${E(t(c.val))}</p></header>
 <section class="card e2inf"><div class="e2kv"><small class="muted">${t('Kim üçün')}</small><span>${E(t(c.who))}</span></div>
  <div class="e2kv"><small class="muted">${t('Nə alırsan')}</small><ul class="e2ul">${c.get.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul></div>
  <div class="e2kv"><small class="muted">${t('Fərq nədir?')}</small><span>${E(t(c.diff))}</span></div></section>`;}
function progPage(k){const c=CAT[k];const e=ST();if(k==='mutexessis')return drPage();if(N4)return balPage();
 const tier=c.id==='gofit'?e.tier:'1700';
 return ['nutrition',`${head(k)}${c.id==='gofit'?tierSel(e):''}${kindSel(c,e)}${daysSel(c,e)}${sample(tier,e.k[c.id]||'lunch')}${summary(c,e)}${rules()}`];}

/* ── DrNourish: sorğu (telefon + razılıq) → konsultasiya → abunə */
const phOk=s=>{try{const H=M.S231C&&M.S231C.phone;if(H&&H.norm){const r=H.norm(s);return r&&r.ok&&r.d&&r.d.length===9?'+994'+r.d:null;}}catch(e){} /* E1 ortaq yoxlayıcısı (cm-commerce.js) */
 const d=String(s||'').replace(/\D/g,'');let n=d;if(n.startsWith('994'))n=n.slice(3);else if(n.startsWith('0'))n=n.slice(1);
 return n.length===9&&/^(10|50|51|55|60|70|77|99)/.test(n)?'+994'+n:null;};
const phShow=p=>p?p.replace(/^\+994(\d{2})(\d{3})(\d{2})(\d{2})$/,'+994 $1 $2 $3 $4'):'';
function drPage(){const c=CAT.mutexessis;const e=ST();const r=e.dr;const k=e.k.drnorish||'full';
 const steps=`<section class="card e2st"><b class="h2">${t('Hazırda necə işləyir')}</b><ol class="e2ol">
  <li>${t('Bu səhifədən müraciət göndərirsən.')}</li><li>${N4?t('KAHI koordinatoru zəng edir. İlk konsultasiya koordinatorla razılaşdırılır.'):t('KAHI koordinatoru zəng edir və dietoloqla başlanğıc konsultasiyasının vaxtını səninlə razılaşdırır.')}</li>
  <li>${t('Plan konsultasiyadan sonra qurulur.')}</li><li>${t('Abunəni təsdiqləyib ödəyirsən — ilk çatdırılma plan hazır olandan sonra.')}</li></ol>
  <p class="note">${sv('info',16)}<span>${N4?t('Qiymət iki hissədir: yemək (KAHI Balans) və mütəxəssis müşayiəti. KAHI ilə mütəxəssis arasında komissiya yoxdur. Diaqnoz və dərman təyinatı yalnız həkimlədir.'):t('Konsultasiya haqqı mütəxəssislə razılaşdırılır; KAHI-ya yalnız yemək abunəsini ödəyirsən. KAHI ilə mütəxəssis arasında komissiya yoxdur. Diaqnoz və dərman təyinatı yalnız həkimlədir.')}</span></p></section>`;
 const dp=N4?`<section class="card e2st"><b class="h2">${t('Qiymət')}</b>${drSplit(k,20)}<small class="muted">${t('Aylıq abunə (20 iş günü). Ödəniş konsultasiyadan və plandan sonra.')}</small></section>`:'';
 const form=r?`<section class="card e2rq" aria-live="polite"><div class="row sp"><b class="h2">${t('Sorğun qeydə alınıb')}</b><span class="pill ok">${t('maket')}</span></div>
   <small>${t('Koordinator bu nömrə ilə əlaqə saxlayacaq')}: <b>${E(phShow(r.ph))}</b> · ${E(t(KN[r.k]||''))}</small>
   <small class="muted">${t('Maketdə sorğu heç yerə göndərilmir.')}</small>
   <b>${t('Konsultasiya olub?')}</b><small class="muted">${t('Dietoloqla danışandan sonra abunəni burada başlat — ödəniş, başlama tarixi və çatdırılma növbəti addımlardadır.')}</small>
   ${subOn()?`<button class="btn full" data-go="#sub-active">${t('Abunəmə keç')}</button>`:`<button class="btn full" data-act="e2next" data-v="mutexessis">${t('Konsultasiyadan sonra: abunəni başlat')} ${ic('chev',16)}</button>`}
   <button class="lnk fit" data-act="e2reqx">${t('Sorğunu geri götür')}</button></section>`
 :`<section class="card e2rq"><b class="h2">${t('Konsultasiya sorğusu')}</b>
   <label class="fl" for="e2ph">${t('Telefon nömrən')}</label><input id="e2ph" class="in" type="tel" inputmode="tel" autocomplete="tel" placeholder="050 312 48 96" value="${E(e.drph||'')}" aria-describedby="e2pherr">
   <p class="err" id="e2pherr" role="alert">${e.drerr?E(t(e.drerr)):''}</p>
   <label class="e2cb"><input type="checkbox" id="e2cons"${e.drcons?' checked':''}> <span>${t('KAHI koordinatorunun konsultasiya üçün bu nömrə ilə mənimlə əlaqə saxlamasına razıyam. Sağlamlıq məlumatı bu sorğu ilə göndərilmir.')}</span></label>
   <button class="btn full" data-act="e2req">${t('Müraciət göndər')}</button>
   <button class="lnk fit" data-go="#care">${t('Mütəxəssislərə bax')} ${ic('chev',14)}</button></section>`;
 /* V3.1.281 (5-ci direktiv, inventar PL-abune-mutexessis): GoFitt/Mom360 konsept dili — marka başlığı, KAHI fotosu, nömrəli addımlar,
    müraciət yuxarıda; porsiya, qiymət və qaydalar açılan blokda. ?s281=0 — köhnə */
 if(!/[?&]s281=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(z){return ''}})()))){
  /* V3.1.318 (sahib 2026-12-07): addım 3–4 yeni mətn; «Diaqnoz… komissiya yoxdur» qeydi götürüldü. ?s318=0 köhnə */
  const S318=!/[?&]s318=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(z){return ''}})()));
  const im=(window.IMGD||{})['drnorish.webp']||(window.IMGD||{})['m_salmon_avo.webp']||'';
  const st4=[t('Bu səhifədən müraciət göndərirsən.'),N4?t('KAHI koordinatoru zəng edir. İlk konsultasiya koordinatorla razılaşdırılır.'):t('KAHI koordinatoru zəng edir və dietoloqla başlanğıc konsultasiyasının vaxtını səninlə razılaşdırır.'),...(S318?[t('Dietoloq KAHI menyusundan fərdi planı yoxlayıb təsdiqləyir.'),t('KAHI mətbəxi hazırlayır və çatdırır; təkrar görüşdə plan izlənir.')]:[t('Plan konsultasiyadan sonra qurulur.'),t('Abunəni təsdiqləyib ödəyirsən — ilk çatdırılma plan hazır olandan sonra.')])];
  return ['nutrition',`${back('#nutrition-plan','Planım')}<section class="pf275 pf281">
  <div class="pf275hd"><span class="pf275br">DrNourish</span><span class="pf275ic">${ic('team',20)}</span></div>
  <h1 class="pf275h1">${t('Sağlamlığına uyğun qidalanma — dietoloqla')}</h1><p class="pf275ld">${t('Diaqnoz, analiz və ya həkim tövsiyəsi varsa — menyunu dietoloq qurur, KAHI bişirir.')}</p>
  ${im?`<img class="pf281im" src="${E(im)}" alt="" loading="lazy">`:''}
  <h2 class="pf275h2">${t('Necə işləyir')}</h2>
  <ol class="pf280s">${st4.map((x,i)=>`<li><span>${i+1}</span>${x}</li>`).join('')}</ol>
  ${S318?`<dl class="pkf pf318w"><dt>${t('Kimə uyğundur')}</dt><dd>${t('Xüsusi sağlamlıq vəziyyəti olanlar və ya mütəxəssis nəzarəti ilə qidalanmaq istəyənlər.')}</dd><dt>${t('Nə qazandırır')}</dt><dd>${t('Menyu sənin vəziyyətinə görə mütəxəssis tərəfindən uyğunlaşdırılır və izlənir.')}</dd></dl>`:''}
  ${S318?'':`<p class="pf275cap">${ic('info',14)} ${t('Diaqnoz və dərman təyinatı yalnız həkimlədir. KAHI ilə mütəxəssis arasında komissiya yoxdur.')}</p>`}</section>
  ${form}
  <details class="card pf275d"><summary>${t('Porsiya, qiymət və qaydalar')}</summary>${kindSel(c,e)}${dp}${rules()}</details>`];}
 return ['nutrition',`${head('mutexessis')}${steps}${kindSel(c,e)}${dp}${form}${rules()}`];}

/* ── Seçim köməkçisi: #abune-sec-1/2/3/r */
const QS={1:{k:'goal',h:'Əsas məqsədin nədir?',o:[['rahat','Rahatlıq','Vaxtım azdır, sadəcə sağlam yemək istəyirəm'],['forma','Forma','Çəki və ya məşq hədəfim var'],['saglam','Sağlamlıq vəziyyəti','Diaqnoz və ya həkim tövsiyəsi var']]},
 2:{k:'act',h:'Nə qədər məşq edirsən?',o:[['0','Demək olar etmirəm','Gün çox oturaq keçir'],['1','Həftədə 1–2 dəfə','Yüngül və ya orta aktivlik'],['3','Həftədə 3+ dəfə','Fitness, pilates, idman']]},
 3:{k:'spec',h:'Mütəxəssis lazımdırmı?',o:[['yes','Bəli','Dietoloqla başlamaq istəyirəm'],['no','Xeyr','Hazır menyu kifayətdir'],['unk','Əmin deyiləm','']]}};
function recommend(q){const why=[];let c='balans',k='lunch',tier=null;
 if(q.spec==='yes'||(q.goal==='saglam'&&q.spec==='unk')){c='mutexessis';k='full';
  why.push(q.spec==='yes'?'Mütəxəssislə başlamaq istədin — plan konsultasiyadan sonra qurulur.':'Sağlamlıq vəziyyəti var və əmin deyilsən — əvvəl dietoloqla danışmaq daha təhlükəsizdir.');
  why.push('Tam gün təxmini seçimdir: fərdi plan bütün günü əhatə edəndə daha ardıcıl olur. Dietoloq dəyişə bilər.');}
 else if(q.goal==='forma'){c='aktiv';
  if(q.act==='3'){tier='2000';k='full';why.push('Həftədə 3+ məşq — 2000 kkal pilləsi və Tam gün (səhər · nahar · şam) enerjini gün boyu bölür.');}
  else if(q.act==='1'){tier='1700';k='two';why.push('Həftədə 1–2 məşq — 1700 kkal pilləsi (Balans menyusu) və 2 öyün (nahar + şam).');}
  else{tier='1400';k='two';why.push('Çəki hədəfi və az hərəkət — 1400 kkal pilləsi, 2 öyün (nahar + şam).');}
  why.push('Pillə təxminidir; dəqiq hədəf üçün pulsuz fərdi plan sonra da qurula bilər.');}
 else{c='balans';k='lunch';why.push(q.goal==='saglam'?'Mütəxəssis lazım deyil dedin — sadə balanslı menyu ilə başlaya bilərsən.':'Rahatlıq istəyirsən — Balans hazır menyudur, heç nə hesablamırsan.');
  why.push('Nahar ən sadə başlanğıcdır; istəsən 2 öyün və ya Tam günə keçirsən.');
  if(q.act==='3')why.push('Çox məşq edirsən — «Aktiv məqsəd»də kalori pilləsini də seçə bilərsən.');
  if(q.goal==='saglam')why.push('Diaqnoz və ya həkim tövsiyəsi varsa, «Mütəxəssis müşayiəti ilə» daha uyğundur.');}
 return {c,k,tier,why};}
function rec4(q){const why=[];let c='balans',k='lunch',tier='1700';
 if(q.spec==='yes'||(q.goal==='saglam'&&q.spec==='unk')){const r=recommend(q);return {c:'mutexessis',k:'full',tier:null,why:r.why};}
 if(q.goal==='forma'){
  if(q.act==='3'){tier='2000';k='full';why.push('Həftədə 3+ məşq — Aktiv pillə (2000 kkal) və Tam gün (səhər · nahar · şam) enerjini gün boyu bölür.');}
  else if(q.act==='1'){k='two';why.push('Həftədə 1–2 məşq — Standart pillə (1700 kkal, Balans menyusu) və 2 öyün (nahar + şam).');}
  else{tier='1400';k='two';why.push('Çəki hədəfi və az hərəkət — Yüngül pillə (1400 kkal), 2 öyün (nahar + şam).');}
  why.push('Pillə təxminidir; dəqiq hədəf üçün pulsuz fərdi plan sonra da qurula bilər.');}
 else{if(q.act==='3')tier='2000';
  why.push(q.goal==='saglam'?'Mütəxəssis lazım deyil dedin — sadə balanslı menyu ilə başlaya bilərsən.':'Rahatlıq istəyirsən — Balans hazır menyudur, heç nə hesablamırsan.');
  why.push(q.act==='3'?'Çox məşq edirsən — Aktiv pillə (2000 kkal) daha böyük porsiyadır.':'Standart pillə (1700 kkal) — KAHI Balans menyusu.');
  why.push('Nahar ən sadə başlanğıcdır; istəsən 2 öyün və ya Tam günə keçirsən.');
  if(q.goal==='saglam')why.push('Diaqnoz və ya həkim tövsiyəsi varsa, DrNourish (mütəxəssislə) daha uyğundur.');}
 return {c,k,tier,why};}
const recOf=q=>N4?rec4(q):recommend(q);
function selPage(step){const e=ST();const q=e.q;
 if(step==='r'){if(!q.goal||!q.act||!q.spec)return selPage('1');
  const r=recOf(q);q.rec={c:r.c,k:r.k,tier:r.tier};save();const c=CAT[r.c];const v=pr(c.id,r.k,20);
  return ['nutrition',`${back('#abune','Abunə')}<header><p class="ey">${t('Tövsiyə')}</p><h1 class="h1">${N4?E(recName(r)):`${E(t(c.n))} · ${E(t(KN[r.k]))}${r.tier?' · '+r.tier+' '+t('kkal'):''}`}</h1><p class="lead">${E(t(c.val))}</p></header>
   <section class="card e2c" style="--e2c:${c.col}"><div class="e2ch"><span class="e2ci">${ic(c.ic,20)}</span><span><small class="e2ey">${E(t(c.ey))}</small><b class="h2">${E(t(c.n))}</b></span></div>
    ${N4&&r.c==='mutexessis'?drSplit(r.k,20):`<div class="e2pr">${v==null?t('Qiymət dəqiqləşdirilir'):`${E(t(KN[r.k]))}: ${t('gündə')} <b>${fm(perDay(v,20))}</b> · ${t('ayda')} ${fm(v)}`}${N4&&r.tier?`<small class="muted e2blk">${E(t(TN[r.tier]))} · ${r.tier} ${t('kkal pilləsi')}</small>`:''}</div>`}
    <b>${t('Niyə bu?')}</b><ul class="e2ul">${r.why.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul>
    <button class="btn full" data-act="e2qapply">${r.c==='mutexessis'?t('Konsultasiya sorğusuna keç'):t('Bu seçimlə davam et')} ${ic('chev',16)}</button>
    <button class="btn o full" data-go="#abune">${t('Bütün proqramlara bax')}</button></section>
   <button class="lnk fit" data-act="e2qstart">${t('Yenidən cavabla')}</button>`];}
 const n=QS[+step]?+step:1;const Q=QS[n];
 return ['nutrition',`${back(n>1?'#abune-sec-'+(n-1):'#abune',n>1?'Əvvəlki sual':'Abunə')}<header><p class="ey">${t('Sual')} ${n} / 3</p><h1 class="h1">${E(t(Q.h))}</h1></header>
  <div class="e2pg" aria-hidden="true"><i style="width:${Math.round(n/3*100)}%"></i></div>
  <section class="card"><div class="list opts313" role="radiogroup" aria-label="${E(t(Q.h))}">${Q.o.map(([v,l,s])=>radio('e2q',Q.k+':'+v,q[Q.k]===v,E(t(l)),s?E(t(s)):'','')).join('')}</div></section>
  <button class="btn o full" data-go="#abune">${t('Keç — proqramları özüm seçəcəm')}</button>`];}

/* ── Route-lar */
const abO=R.abune;
/* gizli nişan: cm-commerce.js DrNourish-ə «nəzarət» alt yazısı qoşmasın */
const NOX='<small class="s235bx" data-b="DrNourish" hidden></small><small class="s235bx" data-b="DrNourish" hidden></small>';
const mark=r=>{if(r&&typeof r[1]==='string'&&r[1].indexOf('data-b="DrNourish"')<0)r[1]+=NOX;return r;};
/* #abune-aktiv → Balans, pillə Aktiv (girişdə bir dəfə) */
let inA=0;window.addEventListener('hashchange',()=>{if(location.hash!=='#abune-aktiv')inA=0;});
R.abune=(b,c)=>{try{if(!b)return mark(hub());if(N4&&b==='aktiv'&&!inA){inA=1;ST().tier='2000';save();}if(CAT[b])return mark(progPage(b));if(b==='sec')return mark(selPage(c||'1'));}catch(e){console.error('e2',e);}
 return abO?abO(b,c):mark(hub());};
/* köhnə #pk, #pk-<id>, #kids → yeni ekran (location.replace srcdoc-da işləmir) */
const PKMAP={std:'balans',gofit:'aktiv',drnorish:'mutexessis'};
const pkO=R.pk;if(pkO)R.pk=(b,c)=>{try{if(!b||b==='mom360'||b==='kids'||b==='homestyle')return mark(hub());if(PKMAP[b])return mark(progPage(PKMAP[b]));}catch(e){console.error('e2 pk',e);}
 return pkO(b,c);};
const kO=R.kids;if(kO)R.kids=()=>mark(hub());

/* Menyu tabı: iki abunə kartı → BİR «Abunə» girişi */
const ENTRY=()=>{const m=pr('std','lunch',20);
 return `<section class="e2en" aria-label="${E(t('Abunə'))}"><button class="e2eb" data-go="#abune"><span class="e2ei">${ic('cal',22)}</span><span class="e2et"><i>${t('Abunə')}</i><b>${t('Hər iş günü hazır yemək')}</b><small>${N4?t('Hazır menyu və ya mütəxəssislə'):t('3 proqram: Balans · Aktiv məqsəd · Mütəxəssislə')}</small></span>${m!=null?`<span class="e2ep"><i>${N4?t('Nahar, gündə'):t('gündə')}</i><b>${fm(perDay(m,20))}</b><i>-${t('dən')}</i></span>`:''}</button></section>`;};
/* Q9: N4 — giriş «Bu günün masası»ndan sonra */
const nO=R.nutrition;R.nutrition=(b,c)=>{const r=nO(b,c);if(!r||typeof r[1]!=='string'||!/^(mk|kitchen)$/.test(b||''))return r;let h=r[1];
 if(N4){h=h.replace(/<section class="v141ab[^"]*"[\s\S]*?<\/section>/,'');if(!subOn()&&h.indexOf('class="e2en"')<0){const en=ENTRY();const m=h.match(/<div class="k34hero[^"]*"><div class="k34ht">[\s\S]*?<\/div><\/div>/);const j=h.search(/<nav class="s234ch/);
   h=m?h.replace(m[0],m[0]+en):j>=0?h.slice(0,j)+en+h.slice(j):h+en;}}
 else h=h.replace(/<section class="v141ab[^"]*"[\s\S]*?<\/section>/,subOn()?'':ENTRY());
 h=h.replace(/<button class="v61k([^"]*)" data-act="v61cat" data-v="monthly"[^>]*>([\s\S]*?)<\/button>/,(m0,cl,inner)=>`<button class="v61k${cl.replace(/\bon\b/,'')} e2chip" data-go="#abune">${inner.replace(/<span>[^<]*<\/span>\s*$/,'<span>'+E(t('Abunə'))+'</span>')}</button>`);
 h=h.replace(/(HomeStyle<\/b><small[^>]*>[^<]*?) · abunə proqramı da var/,'$1 · '+E(t('birdəfəlik sifariş')));
 r[1]=h;return r;};
/* #nutrition-packages (köhnə «Proqramlar» kataloqu) → abunə mərkəzi */
{const nO2=R.nutrition;R.nutrition=(b,c)=>{if(b==='packages'){try{return mark(hub());}catch(e){console.error('e2 pkg',e);}}return nO2(b,c);};}
const catO=A.v61cat;if(catO)A.v61cat=(a,v)=>{if(v==='monthly'){go('#abune');return;}return catO(a,v);};

/* Mövcud alış addımları (#sub-start / #sub-pay / #sub-active): proqram adı, Dəyiş, dürüst DrNourish mətni */
function selCard(){const u=SD();const id=PROG[u.prog]?u.prog:'std';const k=catOf(id);const e=ST();
 return `<section class="card e2sel"><div class="row sp"><span class="t"><small class="muted">${t('Proqram')}</small><b>${E(PROG[id].n)}${id==='gofit'||(N4&&id==='std')?' · '+E(id==='std'?'1700':e.tier)+' '+t('kkal'):''}</b><small class="muted">${E(t(CAT[k].ey))}</small></span><button class="btn o sm" data-go="#abune-${k}">${t('Dəyiş')}</button></div></section>`;}
const sO=R.sub;R.sub=(b,c)=>{const r=sO(b,c);if(!r||typeof r[1]!=='string')return r;let h=r[1];
 try{
 if(!b||b==='start'){if(!subOn()){
   h=h.replace(/<section class="card b56pg">[\s\S]*?<\/section>/,'');
   h=h.replace(/<button class="back[^"]*"[^>]*>[\s\S]*?<\/button>/,back('#abune-'+catOf(SD().prog||'std'),'Abunə'));
   if(h.indexOf('e2sel')<0)h=h.replace(/(<\/header>)/,'$1'+selCard());
   const GN=E(t('Gündə neçə öyün?'));h=h.replace(/(<h2 class="v93sp">)[^<]*(<\/h2>)/,'$1'+GN+'$2').replace(/(aria-label=")Paketini seç(")/g,'$1'+GN+'$2').replace(/(<b class="h2"[^>]*>)Paketini seç(<\/b>)/,'$1'+GN+'$2').replace('Paketini seç, allergiyanı de','Öyün sayını yoxla, allergiyanı de');}}
 else if(b==='pay'){const u=SD();if(u.prog==='gofit')h=h.replace(/(<div class="row sp b56pp"><span>[^<]*<\/span><b>)([^<]*)(<\/b>)/,(m0,a,x,z)=>a+x.replace(E(PROG.gofit.n),E(PROG.gofit.n)+' · '+E(ST().tier)+' '+E(t('kkal')))+z);}
 else if(b==='active'){const s=S().sub||{};
   if(s.prog==='gofit'&&!s.e2t){s.tier=N4?s.tier||'2000':ST().tier||s.tier;s.e2t=1;save();}
   if(s.prog==='gofit')h=h.replace(/(<p class="lead b56al1">[^<]*?)( · (?:Aylıq|Sınaq həftəsi))/,(m0,a,z)=>a+' · '+E(s.tier||'1700')+' '+E(t('kkal'))+z);
   h=h.replace(/Dietoloq təsdiqi gözlənilir — ilk çatdırılma təsdiqdən sonra başlayır\. Nəzarət bu proqramın qaydasıdır\./,E(t('Dietoloqla konsultasiya və plan gözlənilir — ilk çatdırılma plan hazır olandan sonra başlayır. Koordinator səninlə əlaqə saxlayır.')));
   h=h.replace(/Maket: dietoloq təsdiqlədi/,E(t('Maket: plan hazırdır')));}
 if(subOn()){const s=S().sub;const p=PROG[s.prog]||PROG.std;h=h.replace(/(<p class="v118pg">)[^<]*(<\/p>)/,'$1'+E(p.n+(s.prog==='gofit'?' · '+(s.tier||'1700')+' '+t('kkal'):''))+'$2');
   if(s.prog==='drnorish'&&s.review==='pending'&&h.indexOf('b56rv')<0&&h.indexOf('e2rv')<0)h=h.replace(/(<p class="v118pg">[^<]*<\/p>)/,'$1'+`<div class="e2rv">${M.note(E(t('Dietoloqla konsultasiya və plan gözlənilir — ilk çatdırılma plan hazır olandan sonra başlayır; tarixi koordinator səninlə dəqiqləşdirir. Aşağıdakı tarixlər plan hazır olanda qüvvədədir.')),'w')}<button class="btn o sm fit" data-act="b56rev">${E(t('Maket: plan hazırdır'))}</button></div>`);}
 if(N4){const u=SD();const BN=BNH(1);
  if((!b||b==='start')&&!subOn()&&h.indexOf('e2s4')<0){const x=(u.days===20&&bon()?BN:'')+(u.prog==='drnorish'?drSplit(u.kind||'full',u.days===5?5:20,1):'');if(x)h=h.replace(/(<div class="row sp sum42">[\s\S]*?<\/div>)/,`$1<div class="e2s4">${x}</div>`);}
  if(b==='pay'){if(u.prog==='drnorish'){const k=u.kind||'full',d=u.days===5?5:20,a=pr('std',k,d),z=pr('drnorish',k,d);
     if(a!=null&&z!=null)h=h.replace(/<div class="row sp"><span>Abunə · ([^<]*)<\/span><span class="ow">[^<]*<\/span><\/div>/,(m0,x)=>`<div class="row sp"><span>${t('Yemək (KAHI Balans)')} · ${x}</span><span class="ow">${fm(a)}</span></div><div class="row sp"><span>${t('Mütəxəssis müşayiəti')}</span><span class="ow">${fm(z-a)}</span></div>`);}
   if(u.days===20&&bon()&&h.indexOf('e2bnr')<0)h=h.replace(/(<div class="row sp"><b>Cəmi<\/b>)/,`<div class="row sp e2bnr"><span>${t('Bonus · ilk aylıq abunə')}</span><b class="ok47">+1 ${t('iş günü')}</b></div>$1`);
   h=h.replace(/ilk abunə endirimi daha böyükdür/,E(t('aylıq abunədə endirim yoxdur')));}
  if((b==='active'||b==='paid')&&(S().sub||{}).bonus&&h.indexOf('+1 bonus gün')<0)h=h.replace(/(Aylıq · 20 iş günü)(?! ·)/,'$1 · '+E(t('+1 bonus gün')));
  h=h.replace(/4 həftə bitəndə/g,E(t('20 iş günü bitəndə')));}
 }catch(e){console.error('e2 sub',e);}
 r[1]=h;return mark(r);};
const payO=A.subpay;if(payO)A.subpay=function(a,v){const was=subOn();const fm0=!S().firstMonthly;const res=payO.apply(this,arguments);
 try{const s=S().sub;if(!was&&subOn()&&s){if(N4&&fm0&&s.days===20){s.bonus=1;save();}if(s.prog==='gofit'){s.tier=ST().tier;s.e2t=1;save();}if(s.bonus||s.prog==='gofit')M.render(true);}}catch(e){}return res;};
/* Q3: bonus gün */
if(N4&&M.S11&&M.S11.endKey){const S11=M.S11,eK=S11.endKey,iD=S11.isDelDay;
 S11.endKey=function(){const k=eK.apply(this,arguments);const s=S().sub||{};if(!k||!s.bonus||NOB)return k;let x=M.addDays(k,1);for(let i=0;i<14&&(!(window.kahiWD||(k=>M.isoDow(k)<=5))(x)||(s.skips||[]).includes(x));i++)x=M.addDays(x,1);return x;};
 if(iD)S11.isDelDay=function(k){return iD.apply(this,arguments)||(!!(S().sub||{}).bonus&&S().sub.status==='active'&&k===S11.endKey());};
 const cO=A.subcancel;if(cO)A.subcancel=function(){NOB=1;try{return cO.apply(this,arguments);}finally{NOB=0;}};}

/* ── Hərəkətlər */
A.e2kind=(a,v)=>{const [id,k]=String(v).split(':');if(!KN[k])return;upd(()=>{ST().k[id]=k;});};
A.e2days=(a,v)=>{const [id,d]=String(v).split(':');upd(()=>{ST().d[id]=+d===5?5:20;});};
A.e2tier=(a,v)=>{if(!TIERS.some(x=>x[0]===v))return;upd(()=>{ST().tier=v;});};
A.e2next=(a,v)=>{const c=CAT[v]||CAT.balans;const e=ST();const u=SD();let id=c.id;
 if(N4&&id==='std'){if(!TN[e.tier])e.tier='1700';id=e.tier==='1700'?'std':'gofit';e.k.gofit=e.k.std;e.d.gofit=e.d.std;}
 u.prog=id;u.kind=e.k[id]||'full';u.days=id==='drnorish'?20:(e.d[id]===5?5:20);u.e2=v;save();go('#sub-start');};
A.e2qstart=()=>{ST().q={};save();go('#abune-sec-1');};
A.e2q=(a,v)=>{const [k,x]=String(v).split(':');const q=ST().q;q[k]=x;delete q.rec;save();const n={goal:2,act:3,spec:'r'}[k];go('#abune-sec-'+n);};
A.e2qapply=()=>{const e=ST();const q=e.q;if(!q.goal)return go('#abune');const r=recOf(q);const c=CAT[r.c];e.k[c.id]=r.k;if(r.tier)e.tier=r.tier;save();go('#abune-'+r.c);};
/* Q3/Q6/Q8: mətn təmizliyi bütün ekranlarda */
const SCR=[[/(?<![\w\/.-])(DrNorish|DrNourish|Dr\.? Norish)(?![\w.])/g,'DrNourish'],[/([İi])lk aylıq abunə(?:də|yə) 10%(?: endirim)?/g,'$1lk aylıq abunəyə +1 bonus gün'],[/ · ilk ay −10%/g,''],[/4 həftə bitəndə/g,'20 iş günü bitəndə']];
if(N4)Object.keys(R).forEach(n=>{const o=R[n];if(typeof o!=='function')return;R[n]=function(){const r=o.apply(this,arguments);try{if(r&&typeof r[1]==='string'&&!/^#?m3d/.test(n))SCR.forEach(([x,y])=>{r[1]=r[1].replace(x,y);});}catch(e){}return r;};});
A.e2home=()=>{try{if(A.ta297cat&&!/[?&]s331=0\b/.test(location.search)){const f=()=>A.ta297cat({dataset:{v:'home'}});if(location.hash.split('?')[0]!=='#nutrition-mk'){go('#nutrition-mk');setTimeout(f,250);}else f();return;}A.v61cat(null,'home');}catch(e){go('#nutrition-mk');}}; /* V3.1.331 (QA-A P1): HomeStyle kartı tam HomeStyle siyahısını açır (Şam plitəsi ilə eyni yol) */
A.e2req=()=>{const e=ST();const inp=document.getElementById('e2ph');const cb=document.getElementById('e2cons');const raw=inp?inp.value:'';e.drph=raw;e.drcons=!!(cb&&cb.checked);
 const ph=phOk(raw);
 if(!ph){e.drerr='Nömrəni yoxla — məs. 050 312 48 96 və ya +994 50 312 48 96';save();M.render(true);setTimeout(()=>{const i=document.getElementById('e2ph');if(i){i.focus();i.scrollIntoView({block:'center'});}},30);return;}
 if(!e.drcons){e.drerr='Əlaqə üçün razılığı işarələ';save();M.render(true);setTimeout(()=>{const i=document.getElementById('e2cons');if(i){i.focus();i.scrollIntoView({block:'center'});}},30);return;}
 e.drerr='';e.dr={ph,k:e.k.drnorish||'full',at:new Date().toISOString()};upd(()=>{},t('Sorğu qeydə alındı — koordinator əlaqə saxlayacaq (maket: heç yerə göndərilmir)'));};
A.e2reqx=()=>upd(()=>{ST().dr=null;},t('Sorğu geri götürüldü'));

/* ── Üslub */
(function(){if(document.getElementById('e2css'))return;const st=document.createElement('style');st.id='e2css';st.textContent=`
.e2h{margin:6px 0 -4px}
.e2c{border-left:4px solid var(--e2c,var(--g))}
.e2ch{display:flex;align-items:center;gap:10px}.e2ch>span:nth-child(2){flex:1;min-width:0;display:grid;gap:1px}
.e2ci{width:38px;height:38px;border-radius:12px;display:grid;place-items:center;background:var(--gl);color:var(--e2c,var(--g));flex:none}
.e2ey{font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--e2c,var(--g))}
.e2v{margin:0;font-weight:600}
.e2kv{display:grid;gap:2px}.e2kv>span{font-size:14px}
.e2ul{margin:0;padding-left:18px;display:grid;gap:3px;font-size:14px}
.e2ol{margin:0;padding-left:20px;display:grid;gap:6px;font-size:14px}
.e2pr{font-size:14px;background:#FAF6EF;border-radius:12px;padding:8px 10px}.e2pr b{font-size:16px}
.e2q0b{gap:8px;flex-wrap:wrap}
.e2t{width:100%;border-collapse:collapse;font-size:calc(.875rem * var(--ts,1));table-layout:fixed}
.e2t th,.e2t td{padding:8px 4px;border-top:1px solid var(--line);text-align:left;vertical-align:top;overflow-wrap:break-word;hyphens:auto}
.e2t thead th{font-size:calc(.75rem * var(--ts,1));color:var(--mu);font-weight:700;border-top:0}
.e2t th[scope=row] b{display:block;font-size:calc(.875rem * var(--ts,1))}.e2t small{display:block;color:var(--mu);font-size:calc(.75rem * var(--ts,1))}
.e2t th:first-child{width:29%}.e2t th:nth-child(4),.e2t td:nth-child(4){width:19%}
.e2rl summary{display:grid!important;grid-template-columns:1fr auto;align-items:center;gap:2px 8px;cursor:pointer;list-style:none}.e2rl summary small{grid-column:1}.e2rl summary:after{content:'+';grid-column:2;grid-row:1/3;font-size:22px;color:var(--g)}.e2rl[open] summary:after{content:'−'}.e2rl summary::-webkit-details-marker{display:none}
.e2dl{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;margin:8px 0 0;font-size:13px}.e2dl dt{color:var(--mu);font-weight:600}.e2dl dd{margin:0}
.e2o .t{min-width:0}.e2r{display:grid;justify-items:end;text-align:right;gap:0;margin-left:auto}.e2r b{font-size:15px}.e2r small{font-size:11.5px;color:var(--mu)}
.e2o{flex-wrap:nowrap}.e2o .t small{display:block}
.e2nm{color:var(--mu);font-size:12px;text-align:right;flex:none;max-width:42%}
.e2sum{position:sticky;bottom:calc(76px + env(safe-area-inset-bottom,0px));z-index:5;box-shadow:0 -4px 18px rgba(29,36,32,.10)}
.e2big{font-size:20px}
.e2sel .t{display:grid;gap:1px}
.e2pg{height:6px;border-radius:9px;background:var(--line);overflow:hidden}.e2pg i{display:block;height:100%;background:var(--g)}
.e2cb{display:flex;gap:10px;align-items:flex-start;font-size:13.5px}.e2cb input{width:22px;height:22px;flex:none;margin-top:1px}
.e2rq .in{width:100%}
.e2en{margin:4px 0}
.e2eb{display:flex;align-items:center;gap:12px;width:100%;text-align:left;border:1px solid var(--line);background:#fff;border-radius:16px;padding:14px;box-shadow:var(--sh)}
.e2ei{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;background:var(--gl);color:var(--g);flex:none}
.e2et{flex:1;min-width:0;display:grid;gap:1px}.e2et i{font-style:normal;font-size:11px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--g)}.e2et b{font-size:16px}.e2et small{color:var(--mu);font-size:12.5px}
.e2ep{display:grid;justify-items:end;flex:none}.e2ep i{font-style:normal;font-size:11px;color:var(--mu)}.e2ep b{font-size:16px}
.e2soon .li,.e2one .li{width:100%}
.e2rv{display:grid;gap:8px;margin:6px 0 10px}
.e2bn{display:flex;gap:6px;align-items:center;color:#1E5B33;font-weight:600;font-size:13px}
.e2sp{display:grid;gap:4px}.e2sp .row{gap:8px}.e2sp b{font-size:15px}.e2s4{display:grid;gap:8px;margin:8px 0}
.e2blk{display:block;margin-top:2px}.e2unk{width:100%;text-align:left}.e2unk .t{display:grid;gap:1px}
.e2t2 th:first-child{width:30%}.e2t2 th,.e2t2 td{width:auto}.e2sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}
.e2cmp summary{min-height:44px}.e2p3{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;text-align:center}.e2p3 span{display:grid}.e2p3 small{font-size:12px;color:var(--mu)}
`;document.head.appendChild(st);})();
})();
