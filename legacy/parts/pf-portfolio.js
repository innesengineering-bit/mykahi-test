/* MyKAHI V3.1.246 · Fərdi qidalanma portfeli — 4 qapı, GoFitt 5 məqsəd, Mom360 müraciət, KAHI Kids növbə, seçim köməkçisi. Söndürücü: ?s246=0 */
/* Qərarlar: docs/QERARLAR_REYESTRI.md G1–G12 · fakt: docs/portfolio/01 · nümunələr: docs/portfolio/02.
   Müştəri rejimi (cm-packages.js A modeli üstündə sarğı): Menyu giriş kartı → «Hər həyat tərzinə uyğun KAHI» (4 qapı) · #abune = qapılar mərkəzi.
   Marşrutlar (hamısı #abune-*, Menyu tabı): #abune-gofitt (5 məqsəd) → #abune-gofitt-plan (hədəf + öyün sayı → mövcud #sub-start → -delivery → -pay → -active, proqram 'gofit')
   · #abune-mom360 (mərhələ, hamiləlik süzgəci, müraciət — heç yerə göndərilmir) · #abune-kids (yaş qrupu, prinsiplər, nümunə qutu, növbə — mövcud v61kint)
   · #abune-secim (7 ehtiyac → qapı + səbəb; köhnə «3 sual» #abune-sec-* buraya gəlir). Köhnə #abune-aktiv/#pk-gofit → GoFitt, #pk-mom360 → Mom360, #pk-kids/#kids-school → Kids.
   KAHI Balans: bir menyu (1700) — Yüngül/Aktiv pillə seçimi müştəri UI-dan çıxır (köhnə 'gofit'+tier abunələri olduğu kimi işləyir və göstərilir).
   GoFitt hesabı mövcud plan mühərrikidir (MKCalc.need: Mifflin-St Jeor × aktivlik × məqsəd, kişi 1500 / qadın 1200 kkal alt həddi, <18 yaş — yox).
   «Çəki yığ» (gain) mühərrikin 'keep' TDEE-si + 10% kkal, zülal 1,4 q/kq — 🩺 Dr. Emil təsdiqi gözləyir. Menyu dəsti = MKCalc.pickTier(kkal) (1400/1700/2000).
   Qiymətlər yalnız owner.js progp-dən (M.B56.pr): gofit 250/490/690, mom360 290/560/790 («sahib təsdiqi gözləyir»); Kids — qiymət göstərilmir.
   Protein əlavəsi: datada ara öyün/əlavə qiyməti yoxdur → göstərilmir. Sahib rejimi: yalnız «İlk ay −10%» → +1 bonus gün (Q3). B modeli (demo keçid) toxunulmur. */
(function(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
if(/[?&]s246=0\b/.test(qs()))return;
const B=M.B56;if(!B||!B.PROG||!B.pr)return;
const {E}=M;const t=s=>M.t(s);const R=M.ROUTES,A=M.ACT,OW=M.OW;const S=()=>M.ST;const PROG=B.PROG;
const sv=(n,s)=>{try{return M.sv(n,s||18);}catch(e){return '';}};
const save=()=>{try{M.save();}catch(e){}};
const go=h=>M.go(h);
const upd=(fn,msg)=>M.upd(fn,msg||null,true);
const fm=n=>{const r=Math.round((+n)*100)/100;return String(r).replace('.',',')+' ₼';};
const pr=(id,k,d)=>{const v=B.pr(id,k,d===5?5:20);return v==null||isNaN(v)?null:+v;};
const subOn=()=>{const s=S().sub;return !!(s&&s.status&&s.status!=='none'&&s.status!=='cancelled');};
const cust=()=>!!(M.CM230&&M.CM230.customer&&M.CM230.customer());
const CUST=cust();
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const SD=()=>{const u=ui();u.subd=u.subd||{};return u.subd;};
const E2=()=>{const u=ui();u.e2=u.e2||{};const e=u.e2;e.k=e.k||{std:'lunch',gofit:'two',drnorish:'full'};e.d=e.d||{std:20,gofit:20,drnorish:20};e.tier=e.tier||'1700';e.q=e.q||{};return e;};
const PF=()=>{const u=ui();const p=u.pf246=u.pf246||{};p.body=p.body||{};p.mom=p.mom||{};if(!p.k)p.k='lunch';if(p.d!==5)p.d=20;return p;};
const IMG=k=>(window.IMGD||{})[k]||'';
const back=(h,l)=>M.back(h,l);
/* V3.1.271 (AUD-01): GoFitt/Mom360/seçim köməkçisi Planım tabındadır, Kids Menyudadır — «geri» köhnə 4 qapılı #abune-yə aparmır (?s271=0 / ?s255=0 köhnə) */
const N271=!/[?&](s255|s271)=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()));
const BK=w=>N271?(w==='kids'?back('#nutrition-mk','Menyu'):back('#nutrition-plan','Planım')):back('#abune','Abunə');
const KN={lunch:'Nahar',two:'2 öyün',full:'Tam gün'},KO=['lunch','two','full'];
const KD={lunch:'Yalnız nahar · 12:00–16:00 çatdırılır',two:'Nahar + şam · səhər 07:00–08:30 birlikdə çatdırılır',full:'Səhər · nahar · şam · səhər 07:00–08:30 çatdırılır'};
const KSL={lunch:['Nahar'],two:['Nahar','Şam yeməyi'],full:['Səhər yeməyi','Nahar','Şam yeməyi']};
const SO=['Səhər yeməyi','Nahar','Şam yeməyi'];
const N0=n=>String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
/* cm-commerce.js DrNourish-ə «nəzarət» alt yazısı qoşmasın (cm-packages ilə eyni gizli nişan) */
const NOX=['DrNourish','DrNourish','Mom360','GoFitt','GoFitt'].map(b=>`<small class="s235bx pf6nox" data-b="${b}" hidden></small>`).join('');
const mark=r=>{if(r&&typeof r[1]==='string'&&r[1].indexOf('pf6nox')<0)r[1]+=NOX;return r;};

/* ═════ Sahib rejimi: «İlk ay −10%» → +1 bonus gün (Q3) ═════ */
if(!CUST){
 try{OW.set({first:{sub:0}});}catch(e){}
 const SCR=[[/([İi])lk aylıq abunə(?:də|yə) 10%(?: endirim)?/g,'$1lk aylıq abunəyə +1 bonus gün'],[/ · ilk ay −10%/g,''],[/[İi]lk ay −10%/g,'+1 bonus gün'],[/ilk abunə endirimi daha böyükdür/g,'aylıq abunədə endirim yoxdur']];
 const fix=r=>{try{if(r&&typeof r[1]==='string')SCR.forEach(([x,y])=>{r[1]=r[1].replace(x,y);});}catch(e){}return r;};
 ['sub','pk','abune'].forEach(n=>{const o=R[n];if(typeof o==='function')R[n]=function(){return fix(o.apply(this,arguments));};});
 let NOB=0;
 const sO=R.sub;R.sub=function(b){const r=sO.apply(this,arguments);try{const u=SD();
   if(r&&typeof r[1]==='string'&&b==='pay'&&u.days===20&&!S().firstMonthly&&r[1].indexOf('pf6bn')<0)r[1]=r[1].replace(/(<div class="row sp"><b>Cəmi<\/b>)/,`<div class="row sp pf6bn"><span>${t('Bonus · ilk aylıq abunə')}</span><b class="ok47">+1 ${t('iş günü')}</b></div>$1`);
   if(r&&typeof r[1]==='string'&&(b==='active'||b==='paid')&&(S().sub||{}).bonus&&r[1].indexOf('+1 bonus gün')<0)r[1]=r[1].replace(/(Aylıq · 20 iş günü)(?! ·)/,'$1 · '+E(t('+1 bonus gün')));}catch(e){}return r;};
 const payO=A.subpay;if(payO)A.subpay=function(){const was=subOn();const fm0=!S().firstMonthly;const res=payO.apply(this,arguments);
  try{const s=S().sub;if(!was&&subOn()&&s&&fm0&&s.days===20){s.bonus=1;save();M.render(true);}}catch(e){}return res;};
 if(M.S11&&M.S11.endKey){const S11=M.S11,eK=S11.endKey,iD=S11.isDelDay;
  S11.endKey=function(){const k=eK.apply(this,arguments);const s=S().sub||{};if(!k||!s.bonus||NOB)return k;let x=M.addDays(k,1);for(let i=0;i<14&&(!(window.kahiWD||(k=>M.isoDow(k)<=5))(x)||(s.skips||[]).includes(x));i++)x=M.addDays(x,1);return x;};
  if(iD)S11.isDelDay=function(k){return iD.apply(this,arguments)||(!!(S().sub||{}).bonus&&S().sub.status==='active'&&k===S11.endKey());};
  const cO=A.subcancel;if(cO)A.subcancel=function(){NOB=1;try{return cO.apply(this,arguments);}finally{NOB=0;}};}
 return;}

/* ═════ Müştəri rejimi — A modeli (cm-packages.js) olmalıdır ═════ */
if(/[?&]s237=0\b/.test(qs())||/[?&]s244=0\b/.test(qs())||!A.e2next||!A.e2kind)return;
const onB=()=>{try{return !!(M.AB245&&M.AB245.on&&M.AB245.on());}catch(e){return false;}};
const P=()=>S().profile||{};
const SP=()=>P().special||[];
const needsDoc=()=>{try{return !!(M.SP49&&M.SP49.needsDoc&&M.SP49.needsDoc());}catch(e){return false;}};
const C=()=>window.MKCalc;

/* ── GoFitt: 5 məqsəd (mühərrik açarları: lose/keep/muscle/energy; gain — keep + 10%) */
const G5={lose:{n:'Arıqla',d:'Sağlam tempdə çəki azalt',eng:'lose',img:'s_vitamin.webp',how:'−15% kalori · zülal 1,4 q/kq'},
 keep:{n:'Formada qal',d:'Çəkini və enerjini sabit saxla',eng:'keep',img:'b_fit.webp',how:'Ehtiyac qədər kalori · zülal 1,2 q/kq'},
 gain:{n:'Çəki yığ',d:'Sağlam yolla çəki artır',eng:'keep',img:'b_batat.webp',how:'+10% kalori · zülal 1,4 q/kq'},
 muscle:{n:'Əzələ yığ',d:'Məşqlə birgə daha çox zülal',eng:'muscle',img:'b_protein.webp',how:'+10% kalori · zülal 1,8 q/kq'},
 energy:{n:'Performans',d:'Çox məşq edənlər: enerji və bərpa',eng:'energy',img:'bf_oatmeal.webp',how:'Ehtiyac qədər kalori · zülal 1,4 q/kq'}};
const GK=['lose','keep','gain','muscle','energy'];
const GN=k=>(G5[k]||{}).n||'';
const ACTL={sit:'Oturaq (az hərəkət)',light:'Yüngül (həftədə 1–3 gün)',mid:'Orta (həftədə 3–5 gün)',high:'Yüksək (həftədə 6–7 gün)'};
const full=p=>!!(p&&p.weight&&p.height&&p.age&&p.sex);
/* bədən məlumatı: profil (plan qurulubsa — yenidən soruşulmur) və ya GoFitt formu */
function body(){const p=P();const f=PF();if(!f.edit&&full(p))return {sex:p.sex,age:+p.age,height:+p.height,weight:+p.weight,activity:p.activity||'light',src:'profile'};
 return full(f.body)&&!f.edit?Object.assign({src:'form'},f.body):null;}
const r5=v=>Math.round(v/5)*5;
function target(goal,b){const c=C();if(!c||!b||!G5[goal])return null;
 if(c.MINOR&&c.MINOR(b))return {minor:1};
 const bmi=b.weight/Math.pow(b.height/100,2);
 if(goal==='lose'&&bmi<18.5)return {lowbmi:1,bmi};
 let n=c.need(Object.assign({},b,{goal:G5[goal].eng}));if(!n)return null;n=Object.assign({},n);
 if(goal==='gain'){const floor=b.sex==='m'?1500:1200;let kcal=r5(n.tdee*1.10);n.floored=kcal<floor;if(n.floored)kcal=floor;
  n.kcal=kcal;n.adj=0.10;n.p=Math.round(1.4*b.weight);n.f=Math.round(kcal*0.30/9);n.c=Math.max(0,Math.round((kcal-n.p*4-n.f*9)/4));}
 /* V3.1.250 (audit BL-06): kiçik bədəndə 1200 alt həddi gündəlik ehtiyacdan (TDEE) çox və ya ona yaxın olur — «−15%» yalan olur. Arıqlama hədəfi verilmir, mütəxəssisə yönləndirilir */
 if(goal==='lose'&&n.tdee&&n.kcal>n.tdee*0.95&&N250P())return {nodef:1,tdee:Math.round(n.tdee),bmi};
 n.tier=c.pickTier(n.kcal);n.goal=goal;n.bmi=bmi;n.hi=n.kcal>2150;return n;}

/* 03 §5.4: 2000 dəstinin naharı 1700-dən az zülallıdır (31 vs 39 q) → əzələ / çəki yığ / performans + yalnız Nahar = 1700 naharı */
const HIP=['muscle','gain','energy'];
const effTier=(n,k)=>n&&n.tier==='2000'&&k==='lunch'&&HIP.includes(n.goal)?'1700':n&&n.tier;
/* ── menyu datası (M.PLAN) */
const nextDay=()=>{let k=M.addDays(M.TODAY(),1);for(let i=0;i<14&&!(window.kahiWD||(k=>M.isoDow(k)<=5))(k);i++)k=M.addDays(k,1);return k;};
const dayMeals=(tier,kind,dow)=>(((M.PLAN||{})[tier]||{})[String(dow)]||[]).filter(m=>KSL[kind].includes(m.slot)).slice().sort((a,b)=>SO.indexOf(a.slot)-SO.indexOf(b.slot));
function avg(tier,kind){let kc=0,p=0,n=0;for(let d=1;d<=5;d++){const L=dayMeals(tier,kind,d);if(!L.length)continue;n++;L.forEach(m=>{kc+=+m.kcal||0;p+=+m.p||0;});}return n?{kc:Math.round(kc/n),p:Math.round(p/n)}:null;}
const dl=k=>{try{const d=new Date(k+'T12:00:00');return d.getDate()+' '+['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'][d.getMonth()];}catch(e){return k;}};

/* ── Hamiləlik təhlükəsizlik süzgəci (🩺 siyahı Dr. Emil təsdiqi gözləyir) — yemək adı + tərkib açar sözləri */
const PRX=[[/tuna|ton balı/i,'Tuna — növü dəqiqləşməyib (civə limiti: dietoloqla)','preg,bf'],[/hisə verilmiş|hissə verilmiş|füme|suşi|sushi/i,'Hisə verilmiş və ya çiy balıq','preg'],
 [/benedikt|benedict|göz yumurta/i,'Az bişmiş yumurta (sarısı axır)','preg'],[/sezar sousu/i,'Çiy yumurta ola bilən sous','preg'],
 [/ciyər|paştet|pate\b/i,'Ciyər və paştet','preg'],[/brie|kamamber|camembert|gorgonzola|rokfor|pasterizə olunmamış/i,'Yumşaq və ya pasterizə olunmamış pendir','preg'],
 [/rostbif|roast ?beef|az bişmiş|qanlı/i,'Az bişmiş ət','preg'],[/tiramisu|san sebastian/i,'Az bişmiş yumurtalı desert','preg']];
const ingOf=d=>{const r=(M.REC||{})[d]||(window.V3REC||{})[d];return r&&r.ing?r.ing.map(x=>Array.isArray(x)?x[0]:x).join(', '):'';};
function why(dish,stage){if(stage==='post')return null;for(const [rx,l,st] of PRX){if(!st.split(',').includes(stage))continue;if(rx.test(dish)||rx.test(ingOf(dish)))return l;}return null;}
M.pregWhy=why; /* V3.1.331 (A–Z audit, klinik QA-C): süzgəc ümumi plana da (app.html issuesOf) */
const MTIER='2000'; /* Mom360 menyu mənbəyi — owner.js PROG.mom360.tier */
function momDay(stage,kind){const k=nextDay();const dow=M.isoDow(k);const L=dayMeals(MTIER,kind,dow);const out=[];
 L.forEach(m=>{const w=why(m.dish,stage);if(!w){out.push({m});return;}
  /* əvəz: eyni öyün, başqa gün, süzgəcdən keçən, kalorisi ən yaxın */
  let best=null;for(let d=1;d<=7;d++){if(d===dow)continue;(((M.PLAN||{})[MTIER]||{})[String(d)]||[]).forEach(x=>{if(x.slot!==m.slot||why(x.dish,stage)||L.some(y=>y.dish===x.dish))return;if(!best||Math.abs(x.kcal-m.kcal)<Math.abs(best.kcal-m.kcal))best=x;});}
  out.push({m,why:w,alt:best});});
 return {k,L:out};}

const DWN=['','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə','Bazar'];
function momWeek(stage,kind){const out=[];for(let d=1;d<=7;d++){const L=dayMeals(MTIER,kind,d);L.forEach(m=>{const w=why(m.dish,stage);if(!w)return;
  let best=null;for(let e=1;e<=7;e++){if(e===d)continue;(((M.PLAN||{})[MTIER]||{})[String(e)]||[]).forEach(x=>{if(x.slot!==m.slot||why(x.dish,stage)||L.some(y=>y.dish===x.dish))return;if(!best||Math.abs(x.kcal-m.kcal)<Math.abs(best.kcal-m.kcal))best=x;});}
  out.push({d:DWN[d],m,why:w,alt:best});});}return out;}
/* ═════ UI parçaları ═════ */
function radio(act,v,on,title,sub,right){return `<button class="li opt313 e2o" role="radio" data-act="${act}" data-v="${E(v)}" aria-checked="${on}"><span class="bx rnd${on?' on':''}">${on?sv('check',12):''}</span><span class="t"><b>${title}</b>${sub?`<small class="muted">${sub}</small>`:''}</span>${right?`<span class="e2r">${right}</span>`:''}</button>`;}
const from=()=>{const m=pr('std','lunch',20);return m==null?t('Qiymət dəqiqləşdirilir'):t('Ayda '+fm(m)+'-dan')+' · '+t('nahar');}; /* V3.1.248: qiymət + müddət (brif §12, H10) */
/* V3.1.464 MN15 (sahib: «Lite/Power-a birləşsin»): gündəlik nahar paketi = Lite/Power nahar abunəsi (#naharplan); ?s464=0 köhnə KAHI Balans */
const S464=!/[?&]s464=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
const DOORS=[
 S464?{k:'balans',no:'1',ey:'Hər gün sağlam',n:'Nahar abunəsi · Lite / Power',d:'Məqsəd yoxdur — hər iş günü hazır nahar',img:'b_fit.webp',col:'#2E6B3A',pr:()=>t('Ayda 225 ₼-dan')+' · '+t('nahar'),cta:'Planı seç',go:'#naharplan'}:{k:'balans',no:'1',ey:'Hər gün sağlam',n:'KAHI Balans · Ev yeməkləri',d:'Məqsəd yoxdur — düzgün yemək',img:'b_fit.webp',col:'#2E6B3A',pr:from,cta:'Paketə bax',go:'#abune-balans'},
 {k:'gofitt',no:'2',ey:'Məqsədimə görə',n:'GoFitt',d:'Arıqla, forma, çəki, əzələ',sub:'İdman etsən də, etməsən də — hədəfin varsa',img:'b_protein.webp',col:'#8A5300',pr:()=>{const m=pr('gofit','lunch',20);return m==null?t('Qiymət dəqiqləşdirilir'):t('Ayda '+fm(m)+'-dan')+' · '+t('nahar');},cta:'Məqsədini seç',go:'#abune-gofitt'},
 {k:'spec',no:'3',ey:'Mütəxəssislə',n:'DrNourish · Mom360',d:'Sağlamlıq, hamiləlik',img:'m_salmon_avo.webp',col:'#8A2B1E',pr:()=>t('müraciət ilə')},
 {k:'kids',no:'4',ey:'Uşağım üçün',n:'KAHI Kids',d:'3–14 yaş, məktəb qutusu',img:'wr_chicken.webp',col:'#2C4F73',pr:()=>t('Tezliklə'),cta:'Növbəyə yazıl',go:'#abune-kids',soon:1}];
function door(d){const img=IMG(d.img);
 const cta=d.k==='spec'?`<div class="pf6two"><button class="btn o sm" data-go="#abune-mutexessis" aria-label="DrNourish — ${E(t('Paketə bax'))}">DrNourish ${sv('chev',14)}</button><button class="btn o sm" data-go="#abune-mom360" aria-label="Mom360 — ${E(t('Paketə bax'))}">Mom360 ${sv('chev',14)}</button></div>`
  :`<button class="btn sm full pf6cta" data-go="${d.go}">${E(t(d.cta))} ${sv('chev',14)}</button>`;
 return `<article class="pf6d" style="--pf6c:${d.col}" aria-labelledby="pf6d-${d.k}">${img?`<img class="pf6i" src="${E(img)}" alt="" loading="lazy">`:'<span class="pf6i"></span>'}${d.soon?`<span class="pill pf6soon">${t('Tezliklə')}</span>`:''}
  <div class="pf6b"><small class="pf6e"><span class="pf6no" aria-hidden="true">${d.no}</span><span>${E(t(d.ey))}</span></small><span class="pf6t">${E(t(d.d))}</span>${d.sub?`<small class="pf6gl">${E(t(d.sub))}</small>`:''}<b class="pf6n" id="pf6d-${d.k}">${E(d.n)}</b>
  <small class="pf6p">${E(d.pr())}</small></div><div class="pf6f">${cta}</div></article>`;}
const actCard=()=>{const s=S().sub;if(!subOn())return '';const p=PROG[s.prog]||PROG.std;
 return `<button class="card flat li e2act pf6act" data-go="#sub-active"><span class="ic">${sv('check',20)}</span><span class="t"><b>${t('Abunən aktivdir')}</b><small class="muted">${E(p.n)} · ${E(t(KN[s.kind]||'Tam gün'))}</small></span><span class="chev">${sv('chev',16)}</span></button>`;};
const guide=()=>`<button class="pf6q" data-act="e2qstart"><span class="pf6qi">${sv('target',20)}</span><span class="t"><b>${t('Hansı mənə uyğundur?')}</b><small>${t('30 saniyə · 1 sual')}</small></span>${sv('chev',16)}</button>`;
function doorsSec(){return `<section class="pf6s" aria-labelledby="pf6h"><div class="pf6hd"><h2 class="h2" id="pf6h">${t('Hər həyat tərzinə uyğun KAHI')}</h2><small class="muted">${t('Qidalanma ehtiyacına uyğun həlli seç')}</small></div>
 ${actCard()}${guide()}<div class="pf6g">${DOORS.map(door).join('')}</div>
 <button class="lnk pf6sub" data-act="e2home">${sv('pot',14)} <span>${t('Ev yeməkləri — birdəfəlik sifariş')}</span></button>
 <button class="lnk pf6all" data-go="#abune">${t('Abunə: qaydalar və müqayisə')} ${sv('chev',14)}</button></section>`;}
const VALS=['Zəmanətli çatdırılma vaxtı — seçdiyin saat aralığında','Sabahkı menyunu əvvəlcədən gör','Pulsuz «günü burax» və fasilə','İlk aylıq abunəyə +1 bonus gün'];
function rules(){const z=String(OW.get('delivery.zones')||'').split('·')[0].trim();
 const L=[['Dəyiş və ya burax',OW.get('cutoff.text')||t('çatdırılmadan əvvəlki gün 14:00')],['Sınaq həftəsi',t('5 iş günü, avtomatik yenilənmir')],['Aylıq',t('20 iş günü; yenilənmədən 3 gün əvvəl xatırladırıq')],
  ['Fasilə',t('İstənilən vaxt, ən çox 90 gün; ödənilmiş günlər itmir')],['Ləğv',t('Cərimə yoxdur; qalan günlərin dəyəri')],['Çatdırılma',z]];
 return `<details class="card e2rl"><summary><b>${t('Bütün proqramlarda eynidir')}</b><small class="muted">${t('dəyiş, fasilə, ləğv, çatdırılma')}</small></summary>
  <dl class="e2dl">${L.filter(x=>x[1]).map(([k,v])=>`<dt>${E(t(k))}</dt><dd>${E(v)}</dd>`).join('')}</dl></details>`;}
function cmp(){const rows=S464?[['Kim üçün','Konkret hədəfi olmayan, vaxtı az olan','Arıqlamaq, forma, çəki, əzələ, çox məşq'],['Hesablama','Yoxdur — Lite və ya Power seçirsən','Boy, çəki, aktivlik → şəxsi kalori və zülal'],['Öyün','Yalnız nahar, iş günləri','Nahar, 2 öyün və ya tam gün'],['Menyu','Həftənin menyusunu KAHI seçir, dəyişə bilərsən','Məqsədə uyğun menyu dəsti (1400 / 1700 / 2000)'],['İzləmə','—','Həftəlik çəki qeydi'],['Qiymət','Ayda 225 ₼-dan','Ayda 250 ₼-dan']]:[['Kim üçün','Konkret hədəfi olmayan, vaxtı az olan','Arıqlamaq, forma, çəki, əzələ, çox məşq'],['Hesablama','Yoxdur — bir menyu (~1700 kkal)','Boy, çəki, aktivlik → şəxsi kalori və zülal'],['Menyu','KAHI Balans menyusu','Məqsədə uyğun menyu dəsti (1400 / 1700 / 2000)'],['İzləmə','—','Həftəlik çəki qeydi'],['Qiymət','Eyni','Eyni']];
 return `<details class="card e2rl e2cmp"><summary><b>${t(S464?'Nahar abunəsi və GoFitt — fərq nədir?':'KAHI Balans və GoFitt — fərq nədir?')}</b><small class="muted">${t(S464?'fərq hesablama, öyün sayı və izləmədədir':'qiymət eynidir, fərq hesablama və izləmədədir')}</small></summary>
  <table class="e2t e2t2"><thead><tr><th scope="col"><span class="e2sr">${t('Müqayisə')}</span></th><th scope="col">${S464?'Lite / Power':'KAHI Balans'}</th><th scope="col">GoFitt</th></tr></thead><tbody>${rows.map(r=>`<tr><th scope="row">${E(t(r[0]))}</th><td>${E(t(r[1]))}</td><td>${E(t(r[2]))}</td></tr>`).join('')}</tbody></table></details>`;}
function hub(){return ['nutrition',`${back('#nutrition-mk','Menyu')}<header><p class="ey">${t('Abunə')}</p><h1 class="h1">${t('Hər həyat tərzinə uyğun KAHI')}</h1><p class="lead">${t('Qidalanma ehtiyacına uyğun həlli seç')}</p></header>
 ${actCard()}${guide()}<div class="pf6g">${DOORS.map(door).join('')}</div>
 <section class="card e2val"><b class="h2">${t('Hər abunədə')}</b><ul class="e2ul">${VALS.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul></section>${cmp()}${rules()}
 <section class="card e2one"><b class="h2">${t('Abunəsiz, birdəfəlik')}</b>
  <button class="card flat li" data-act="e2home"><span class="ic">${sv('pot',20)}</span><span class="t"><b>${t('Ev yeməkləri')}</b><small class="muted">${t('HomeStyle kolleksiyası — abunə deyil, Menyudan birdəfəlik sifariş')}</small></span><span class="chev">${sv('chev',16)}</span></button>
  <button class="lnk fit" data-go="#corp">${t('Şirkət kodun var? Kodla qoşul')} ${sv('chev',14)}</button></section>`];}

/* ═════ KAHI Balans: bir menyu (Yüngül/Aktiv pillələri çıxır → GoFitt) ═════ */
function balPatch(r){if(!r||typeof r[1]!=='string')return r;let h=r[1];
 h=h.replace(/<section class="card e2st"><b class="h2">[^<]*<\/b><div class="list opts313" role="radiogroup" aria-label="[^"]*">(?:(?!<\/section>)[\s\S])*?data-act="e2tier"[\s\S]*?<\/section>/,'');
 h=h.replace(/(<p class="ey">)Hazır sağlam menyu(<\/p>)/,'$1'+E(t('Hər gün sağlam'))+'$2')
  .replace(/Vaxtı az olan, sağlam yemək istəyən, kalori məqsədi olanlar \(ofis, ev, məşq\)\./,E(t('Vaxtı az olan, konkret hədəfi olmayan, sadəcə sağlam və balanslı yemək istəyənlər (ofis, ev).')))
  .replace(/<li>Məqsədini seç: [^<]*<\/li>/,`<li>${E(t('Bir menyu: KAHI Balans · ~1700 kkal gün əsasında'))}</li>`)
  .replace(/(<span>)Hazır menyu: pilləni[^<]*(<\/span>)/,'$1'+E(t('Hazır menyu, hesablama yoxdur — öyün sayını sən seçirsən, mütəxəssis iştirak etmir. Konkret hədəfin varsa (arıqlamaq, əzələ, çəki yığmaq) — GoFitt: qiymət eynidir, hədəf şəxsidir.'))+'$2')
  .replace(/(<b>KAHI Balans · )(?:Yüngül|Aktiv)( · )/,'$1Standart$2');
 if(h.indexOf('class="ab322"')>=0){r[1]=h;return r;} /* V3.1.322: yeni KAHI Balans səhifəsində köhnə GoFitt/HomeStyle keçid kartları yoxdur */
 const x=`<section class="card pf6x"><button class="card flat li" data-go="#abune-gofitt"><span class="ic">${sv('target',20)}</span><span class="t"><b>${t('Konkret hədəfin var?')}</b><small class="muted">${t('GoFitt — şəxsi kalori və zülal hədəfi, eyni qiymət')}</small></span><span class="chev">${sv('chev',16)}</span></button>
  <button class="card flat li" data-act="e2home"><span class="ic">${sv('pot',20)}</span><span class="t"><b>${t('Ev yeməkləri')}</b><small class="muted">${t('HomeStyle kolleksiyası — birdəfəlik sifariş')}</small></span><span class="chev">${sv('chev',16)}</span></button></section>`;
 const i=h.indexOf('</section>',h.indexOf('class="card e2inf"'));h=i>0?h.slice(0,i+10)+x+h.slice(i+10):h+x;
 r[1]=h;return r;}

/* ═════ GoFitt ═════ */
function gfTiles(cur){return `<div class="pf6gt" role="radiogroup" aria-label="${E(t('Məqsədin'))}">${GK.map(k=>{const g=G5[k];const on=k===cur;const img=IMG(g.img);
  return `<button class="pf6gtl${on?' on':''}" role="radio" aria-checked="${on}" data-act="pfgoal" data-v="${k}">${img?`<img src="${E(img)}" alt="" loading="lazy">`:''}<b>${E(t(g.n))}</b><small>${E(t(g.d))}</small></button>`;}).join('')}</div>`;}
/* V3.1.275 (sahibin GoFitt konsepti): bir məhsul — 4 məqsəd foto plitəsi (KAHI menyusunun fotoları), Performans ayrıca sətir; detallar açılan blokda. ?s275=0 — köhnə */
const N280=!/[?&]s280=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()));
const N275=!/[?&]s275=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()));
const G4={lose:['s_chicken.webp','Sağlam çəki azalt','Balanslı enerji qəbulu'],keep:['s_quinoa_salmon.webp','Formada qal','Mövcud formanı qoru'],
 gain:['b_teriyaki.webp','Sağlam çəki artır','Fərdi enerji ehtiyacına uyğun'],muscle:['m_tenderloin.webp','Əzələ kütləni artır','Məşq məqsədlərinə uyğun']};
/* V3.1.315 (sahib 2026-12-07: «yemək şəkli, ikon, yoxsa motivasiya şəkli?» → ikon): məqsəd nəticədir, yemək deyil; bədən şəkli stiqma riski. Söndürücü ?s315=0 — köhnə foto plitələr. */
const S315=!/[?&]s315=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()));
const GI={lose:['#EEF5EA','#4F6A1E','<path d="M4 7l6 6 4-4 6 6"/><path d="M15 15h5v-5"/>'],
 keep:['#E7EEF6','#2C4F73','<path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'],
 gain:['#FFF2DE','#8A4B00','<path d="M4 17l6-6 4 4 6-6"/><path d="M15 9h5v5"/>'],
 muscle:['#FBEAED','#A02240','<path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"/>'],
 preg:['#FBEAED','#A02240','<circle cx="11" cy="4.5" r="2"/><path d="M11 8c-2 0-3 1.5-3 4v3h2v6M11 8c1.5 0 2.5 1 3 2.5 2.5.5 3.5 2.5 3 4.5-.4 1.6-2 2.3-4 2V21"/>'],
 post:['#EEE8F4','#6B5689','<circle cx="12" cy="12.5" r="7.5"/><path d="M12 5c0-1.6 1.6-2.4 2.6-1.6"/><path d="M9.3 11.5h.01M14.7 11.5h.01"/><path d="M9.8 15c1.2 1 3.2 1 4.4 0"/>'],
 bf:['#E7EEF6','#2C4F73','<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/><path d="M9.5 14.5a2.6 2.6 0 0 0 2.5 2.5"/>']};
const gic=k=>{const g=GI[k];return `<span class="pf315ic" style="background:${g[0]};color:${g[1]}" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${g[2]}</svg></span>`;};
/* V3.1.318 (sahib 2026-12-07): GoFitt — hər məqsədin elmi əsaslı qidalanma qaydası + KAHI menyusundan nümunə gün.
   Mənbə: docs/portfolio/GOFITT_ELMI_ESAS.md (WHO, EFSA, NHS, ISSN, ACSM/IOC). Rəqəmlər bələdçidir — Dr. Emil təsdiqi gözlənilir. ?s318=0 */
const S318=!/[?&]s318=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
const GFR={
 lose:{k:'Ehtiyacdan 15–20% az; qadın ≥1200, kişi ≥1500 kkal',p:'1,2–1,6 q/kq',c:'Qalan enerji: tam taxıl, tərəvəz, paxlalı',f:'Enerjinin 20–30%-i',m:4,
  r:['Həftədə 0,5–1 kq itir — daha sürətlisi əzələni aparır','Hər öyündə 20–40 q zülal','Boşqabın yarısı tərəvəz','Öyün buraxma — sonra çox yeyirsən','Su: qadın 2 L, kişi 2,5 L; şirin içki yox','Desert həftədə 1–2 dəfə, kiçik porsiya'],
  s:['K124','K10','K109','K81','K157'],src:'NHS · ISSN (Helms 2014, Jäger 2017)'},
 keep:{k:'Ehtiyac qədər (±5%); 2–4 həftədən bir çəkiyə görə düzəlt',p:'1,0–1,2 q/kq',c:'Enerjinin 45–60%-i',f:'Enerjinin 20–30%-i; doymuş yağ <10%',m:4,
  r:['Hər gün ≥400 q meyvə-tərəvəz','Həftədə 2 dəfə balıq','Şəkər enerjinin 10%-dən az, duz gündə 5 q-dan az','Zeytun yağı, qoz-fındıq, paxlalı — Aralıq dənizi modeli','Su: qadın 2 L, kişi 2,5 L'],
  s:['K133','K18','K157','K107','K165'],src:'WHO · EFSA · PREDIMED'},
 gain:{k:'Ehtiyacdan +300–500 kkal; həftədə ~0,25–0,5 kq',p:'1,2–1,6 q/kq',c:'Enerjinin 45–60%-i',f:'Enerjinin 25–35%-i',m:6,
  r:['Gündə 5–6 kiçik öyün','Hər öyündə zülal: yumurta, balıq, paxlalı, süd, ət','Qoz-fındıq, pendir, toxum əlavə et','İçkini yeməkdən əvvəl yox, öyünlər arasında iç','Tort və şirin içki ilə çəki yığma','Güc məşqi və ya yoqa — çəki əzələ kimi gəlsin'],
  s:['K132','K120','K16','K157','K130','K165','K151'],src:'NHS · WHO · ISSN'},
 muscle:{k:'Ehtiyacdan +10–20%; həftədə çəkinin 0,25–0,5%-i',p:'1,6–2,2 q/kq',c:'≥3–5 q/kq; qalan enerji',f:'0,5–1,5 q/kq (~20–35%)',m:5,
  r:['Həftədə ≥3 güc məşqi olmadan bu məqsəd işləmir','Hər öyündə 0,3–0,4 q/kq zülal, 3–4 saatdan bir','Məşqdən 1–2 saat əvvəl və ya sonra zülallı öyün','Yuxudan əvvəl 30–40 q zülal (məs. kəsmik)','Çox artıq kalori yox — əsasən yağ yığılır','2,2 q/kq-dan çox zülalın əlavə faydası sübut olunmayıb'],
  s:['K133','K10','K102','K165','K129'],src:'ISSN (Jäger 2017) · Iraki 2019 · Aragon 2017'},
 energy:{k:'Məşq xərcini də örtən qədər; kalori azaltmırıq',p:'1,2–2,0 q/kq',c:'Məşq yükünə görə 3–12 q/kq',f:'Enerjinin 20–35%-i; 20%-dən az yox',m:6,
  r:['Karbohidrat məşq yükünə görə: ~1 saat/gün → 5–7 q/kq','Məşqdən 1–4 saat əvvəl karbohidratlı, az yağlı yemək','Məşqdən sonra 0,3 q/kq zülal + karbohidrat','Məşqdə çəkinin 2%-dən çoxunu su ilə itirmə','Hər itirilən 1 kq üçün 1,25–1,5 L maye','Yorğunluq, zədə, aybaşı pozulması — mütəxəssisə yaz'],
  s:['K132','K120','K113','K165','K10','K111'],src:'ACSM/AND/DC 2016 · IOC REDs 2023 · ISSN'}};
function gfRules(k){const g=GFR[k];if(!g)return `<p class="pf318gh">${sv('info',16)}<span>${E(t('Məqsəd seç — onun qidalanma qaydası və nümunə menyusu burada görünəcək.'))}</span></p>`;
 const its=g.s.map(id=>(M.ITEMS||[]).find(x=>x.id===id)).filter(Boolean);
 const sum=its.reduce((a,x)=>(a[0]+=+x.kcal||0,a[1]+=+x.pr||0,a),[0,0]);const nm=(G4[k]||[])[1]||(k==='energy'?'Performans':'');
 const row=(a,b)=>`<div><dt>${E(t(a))}</dt><dd>${E(t(b))}</dd></div>`;
 return `<section class="pf318g s231keep" aria-label="${E(t('Qidalanma qaydası'))}">
 <span class="pf318e">${E(t('Elmi əsaslı plan'))}</span><h2 class="pf318h">${E(t(nm))} — ${E(t('qidalanma qaydası'))}</h2>
 <dl class="pf318m">${row('Kalori',g.k)}${row('Zülal',g.p)}${row('Karbohidrat',g.c)}${row('Yağ',g.f)}${row('Lif','≥25 q/gün')}${row('Öyün sayı',String(g.m))}</dl>
 <ul class="pf318r">${g.r.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul>
 <h3 class="pf318h3">${E(t('Menyu tərkibi · nümunə gün'))}</h3>
 <div class="pf318l">${/* V3.1.514 T3 YENİ-9: müştəri adında daxili kod «(BL)», «(CitoMed)» yox */''}${its.map(x=>{const im=x.img?IMG(x.img):'';return `<a class="pf318i" data-go="#nutrition-meal-${E(x.id)}">${im?`<img src="${E(im)}" alt="" loading="lazy">`:'<span class="pf318ph"></span>'}<span><b>${E(t(String(x.n||'').replace(/\s*\((BL|CitoMed|Citomed)\)\s*$/,'')))}</b><small>${Math.round(+x.kcal||0)} ${E(t('kkal'))} · ${Math.round(+x.pr||0)} ${E(t('q zülal'))}</small></span>${sv('chev',16)}</a>`;}).join('')}</div>
 <p class="pf318t">${E(t('Cəmi təxminən'))} <b>${Math.round(sum[0])} ${E(t('kkal'))}</b> · <b>${Math.round(sum[1])} ${E(t('q zülal'))}</b> — ${E(t('porsiya sənin hədəfinə görə dəyişir'))}</p>
 <small class="pf318s">${E(t('Mənbə'))}: ${E(g.src)} · WHO · EFSA. ${E(t('Rəqəmlər bələdçidir; KAHI dietoloqu təsdiqləyir. Hamiləlik, xəstəlik və 18 yaşdan aşağı — mütəxəssislə.'))}</small></section>`;}
(function(){if(document.getElementById('pf318css'))return;const st=document.createElement('style');st.id='pf318css';const P='html body:not(#_a):not(#_b):not(#_c)';st.textContent=`
${P} #view section.pf318g{margin:14px 0;padding:16px;border-radius:16px;background:#fff;border:1px solid #E8DFD4;display:grid;gap:10px;text-align:left}
${P} #view .pf318e{font-size:calc(.75rem * var(--ts,1));font-weight:600;letter-spacing:.01em;color:#435A19}
${P} #view .pf318h{margin:0;font-size:calc(1.125rem * var(--ts,1));font-weight:700;line-height:1.333;color:#22191D}
${P} #view .pf318h3{margin:6px 0 0;font-size:calc(1rem * var(--ts,1));font-weight:700;color:#22191D}
${P} #view dl.pf318m{margin:0;display:grid;grid-template-columns:1fr 1fr;gap:8px}
${P} #view dl.pf318m>div:first-child{grid-column:1/-1}
${P} #view dl.pf318m>div{background:#F3EDE4;border-radius:12px;padding:8px 10px}
${P} #view dl.pf318m dt{font-size:calc(.75rem * var(--ts,1));color:#62575B;margin:0}
${P} #view dl.pf318m dd{margin:2px 0 0;font-size:calc(.875rem * var(--ts,1));font-weight:600;line-height:1.429;color:#22191D}
${P} #view ul.pf318r{margin:0;padding-left:20px;display:grid;gap:4px;font-size:calc(.875rem * var(--ts,1));line-height:1.429;color:#22191D}
${P} #view .pf318l{display:grid;gap:8px}
${P} #view a.pf318i{display:flex;align-items:center;gap:10px;min-height:56px;padding:6px 8px;border-radius:12px;border:1px solid #E8DFD4;cursor:pointer;color:#22191D;text-decoration:none}
${P} #view a.pf318i img,${P} #view .pf318ph{width:48px;height:48px;border-radius:12px;object-fit:cover;flex:none;background:#F3EDE4}
${P} #view a.pf318i>span{flex:1;min-width:0;display:grid}
${P} #view a.pf318i b{font-size:calc(1rem * var(--ts,1));font-weight:600;line-height:1.375}
${P} #view a.pf318i small{font-size:calc(.875rem * var(--ts,1));color:#62575B}
${P} #view .pf318t{margin:0;font-size:calc(.875rem * var(--ts,1));color:#22191D}
${P} #view .pf318s{font-size:calc(.75rem * var(--ts,1));line-height:1.333;color:#62575B}
${P} #view .pf318gh{display:flex;gap:8px;align-items:flex-start;margin:12px 0;font-size:calc(.875rem * var(--ts,1));color:#62575B}`;document.head.appendChild(st);})();
function gfPage275(){const f=PF();const m=pr('gofit','lunch',20);const cur=f.goal;
 const tile=k=>{const [im,a,b]=G4[k];const img=S315?'':IMG(im);const on=k===cur;
  return `<button class="pf275t${S315?' pf315t':''}${on?' on':''}" role="radio" aria-checked="${on}" data-act="pfgoal" data-v="${k}">${S315?gic(k):''}${img?`<img src="${E(img)}" alt="" loading="lazy">`:''}${on?`<span class="pf275ck">${sv('check',14)}</span>`:''}<span class="pf275x"><b>${E(t(a))}</b><small>${E(t(b))}</small></span></button>`;};
 const en=cur==='energy';
 return ['nutrition',`${BK('plan')}<section class="pf275">
 <div class="pf275hd"><span class="pf275br">GoFitt</span><span class="pf275ic">${sv('trend',20)}</span></div>
 <h1 class="pf275h1">${t('Hədəfinə uyğun qidalan')}</h1><p class="pf275ld">${t('Hər məqsəd fərqlidir. Qidalanman da sənə uyğun olmalıdır.')}</p>
 <h2 class="pf275h2">${t('Qidalanma məqsədin nədir?')}</h2>
 <div class="pf275g" role="radiogroup" aria-label="${E(t('Məqsədin'))}">${['lose','keep','gain','muscle'].map(tile).join('')}</div>
 <button class="pf275pf${en?' on':''}" role="radio" aria-checked="${en}" data-act="pfgoal" data-v="energy"><span class="ic">${sv('bolt',18)}</span><span class="t"><b>${t('Performans')}</b><small>${t('Çox məşq edənlər üçün: enerji və bərpa')}</small></span>${en?sv('check',16):''}</button>
 <button class="pf275cta" data-act="pfplan">${t('Məqsədimə uyğun plan qur')}</button>
 <p class="pf275cap">${t('Fərdi ehtiyaclarına uyğun menyu, porsiya və qidalanma planı.')}</p></section>${S318?gfRules(cur):''}
 <details class="card pf275d"><summary>${t('Nə alırsan və qiymət')}</summary><ul class="e2ul">
  <li>${t('Şəxsi kalori və zülal hədəfi (boy, çəki, aktivlik)')}</li><li>${t('Məqsədə uyğun menyu dəsti: 1400 · 1700 · 2000 kkal')}</li><li>${t('Həftəlik çəki qeydi — Abunəm-də')}</li><li>${t('Gündə 1, 2 və ya 3 öyün')}</li></ul>
  <p>${t('Balans — bir menyu, hesablama yoxdur. GoFitt — hədəf sənə görə hesablanır və izlənir. Qiymət eynidir.')}</p>
  <div class="e2pr">${m==null?t('Qiymət dəqiqləşdirilir'):t('Nahar '+fm(m)+'-dan')} <small class="muted">${t('aylıq abunə, 20 iş günü')}</small></div></details>
 <p class="note w">${sv('info',16)}<span>${t('🩺 hesablama təxminidir, dietoloq yoxlayır · sürətli nəticə vədi yoxdur')}</span></p>${cmp()}`];}
function gfPage(){if(N275)return gfPage275();const f=PF();const m=pr('gofit','lunch',20);
 return ['nutrition',`${BK('plan')}<header><p class="ey">GoFitt · ${t('Məqsədimə görə')}</p><h1 class="h1">${t('Hədəfinə uyğun qidalan')}</h1><p class="lead">${t('Bir məhsul, 5 məqsəd. İdman etməsən də uyğundur — hədəfi boyun, çəkin və aktivliyin müəyyən edir.')}</p></header>
 <section class="card"><b class="h2">${t('Məqsədini seç')}</b>${gfTiles(f.goal)}</section>
 <section class="card e2inf"><div class="e2kv"><small class="muted">${t('Nə alırsan')}</small><ul class="e2ul">
  <li>${t('Şəxsi kalori və zülal hədəfi (boy, çəki, aktivlik)')}</li><li>${t('Məqsədə uyğun menyu dəsti: 1400 · 1700 · 2000 kkal')}</li><li>${t('Həftəlik çəki qeydi — Abunəm-də')}</li><li>${t('Gündə 1, 2 və ya 3 öyün')}</li></ul></div>
  <div class="e2kv"><small class="muted">${t('KAHI Balansdan fərqi')}</small><span>${t('Balans — bir menyu, hesablama yoxdur. GoFitt — hədəf sənə görə hesablanır və izlənir. Qiymət eynidir.')}</span></div>
  <div class="e2pr">${m==null?t('Qiymət dəqiqləşdirilir'):t('Nahar '+fm(m)+'-dan')} <small class="muted">${t('aylıq abunə, 20 iş günü')}</small></div></section>
 <p class="note w">${sv('info',16)}<span>${t('🩺 hesablama təxminidir, dietoloq yoxlayır · sürətli nəticə vədi yoxdur')}</span></p>
 <button class="btn full" data-act="pfplan">${t('Məqsədimə uyğun plan qur')} ${sv('chev',16)}</button>${cmp()}`];}
function bodyForm(f,b0){const d=Object.assign({},f.body,f.draft||{});const p=P();const v=k=>d[k]!=null&&d[k]!==''?d[k]:(p[k]||'');const sex=d.sex||p.sex;const act=d.activity||(full(p)?p.activity:'')||'';
 return `<section class="card pf6bf"><b class="h2">${t('Bədən göstəriciləri')}</b><small class="muted">${t('Bir dəfə soruşuruq — plan qurulubsa profilindən götürülür.')}</small>
  <small class="muted">${t('Cins')}</small><div class="grid2" role="radiogroup" aria-label="${E(t('Cins'))}">${[['f','Qadın'],['m','Kişi']].map(([k,l])=>`<button class="chip big" role="radio" data-act="pfsex" data-v="${k}" aria-checked="${sex===k}" aria-pressed="${sex===k}">${t(l)}</button>`).join('')}</div>
  <div class="pf6in"><label><span>${t('Yaş')}</span><input id="pfa" class="in" type="number" inputmode="numeric" min="14" max="90" value="${E(v('age'))}"></label>
  <label><span>${t('Boy, sm')}</span><input id="pfh" class="in" type="number" inputmode="numeric" min="130" max="220" value="${E(v('height'))}"></label>
  <label><span>${t('Çəki, kq')}</span><input id="pfw" class="in" type="number" inputmode="decimal" min="35" max="250" step="0.1" value="${E(v('weight'))}"></label></div>
  <small class="muted">${t('Aktivlik')}</small><div class="list opts313" role="radiogroup" aria-label="${E(t('Aktivlik'))}">${Object.keys(ACTL).map(k=>radio('pfact',k,act===k,E(t(ACTL[k])),'','')).join('')}</div>
  <p class="err" role="alert">${f.err?E(t(f.err)):''}</p>
  <button class="btn full" data-act="pfcalc">${t('Hədəfimi hesabla')}</button>${b0?`<button class="lnk fit" data-act="pfedit" data-v="0">${t('Ləğv et')}</button>`:''}</section>`;}
function gfPlan(){const f=PF();if(!G5[f.goal])f.goal='keep';const g=G5[f.goal];const b=body();
 const hd=`${back('#abune-gofitt','GoFitt')}<header><p class="ey">GoFitt · ${E(t(g.n))}</p><h1 class="h1">${t('Sənin hədəfin')}</h1></header>`;
 const tiles=`<section class="card pf6gs"><small class="muted">${t('Məqsəd')}</small><div class="chips wrap">${GK.map(k=>`<button class="chip" data-act="pfgoal" data-v="${k}" data-stay="1" aria-pressed="${k===f.goal}">${E(t(G5[k].n))}</button>`).join('')}</div></section>`;
 if(needsDoc())return ['nutrition',`${hd}<section class="card w"><b class="h2">${t('Bu hal üçün mütəxəssislə başlamaq lazımdır')}</b><p>${t('Profilində hamiləlik, əmizdirmə və ya xroniki xəstəlik qeyd olunub. Avtomatik kalori hədəfi vermirik — dietoloq qərar verir.')}</p>
  ${SP().includes('preg')||SP().includes('bf')?`<button class="btn full" data-go="#abune-mom360">Mom360 — ${t('müraciət et')}</button>`:''}<button class="btn o full" data-go="#abune-mutexessis">DrNourish — ${t('konsultasiya istə')}</button></section>`];
 if(!b)return ['nutrition',`${hd}${tiles}${bodyForm(f,full(P())||full(f.body))}`];
 const n=target(f.goal,b);
 const who=`<section class="card pf6who"><div class="row sp"><span class="t"><small class="muted">${b.src==='profile'?t('Profilindən'):t('Sənin məlumatın')}</small><b>${E(t(b.sex==='m'?'Kişi':'Qadın'))} · ${b.age} ${t('yaş')} · ${b.height} ${t('sm')} · ${String(b.weight).replace('.',',')} ${t('kq')}</b><small class="muted">${E(t(ACTL[b.activity]||ACTL.light))}</small></span><button class="btn o sm" data-act="pfedit" data-v="1">${t('Dəyiş')}</button></div></section>`;
 if(!n||n.minor)return ['nutrition',`${hd}${who}<section class="card w"><b class="h2">${t('18 yaşdan kiçiklər üçün avtomatik hədəf vermirik')}</b><p>${t('Uşaq və yeniyetmə qidalanması mütəxəssislə qurulur.')}</p><button class="btn full" data-go="#abune-kids">KAHI Kids</button><button class="btn o full" data-go="#abune-mutexessis">DrNourish</button></section>`];
 if(n.nodef)return ['nutrition',`${hd}${tiles}${who}<section class="card w"><b class="h2">${t('Arıqlama hədəfi təklif etmirik')}</b><p>${t('Gündəlik ehtiyacın')} ~${N0(n.tdee)} ${t('kkal')}. ${t('Bundan təhlükəsiz şəkildə azaltmaq üçün yer azdır — 1200 kkal-dan aşağı təklif etmirik. «Formada qal» seç və ya mütəxəssislə danış.')}</p><button class="btn o full" data-go="#abune-mutexessis">DrNourish — ${t('konsultasiya istə')}</button></section>`];
 if(n.lowbmi)return ['nutrition',`${hd}${tiles}${who}<section class="card w"><b class="h2">${t('Arıqlama hədəfi təklif etmirik')}</b><p>${t('Bədən kütlə indeksin 18,5-dən aşağıdır. «Formada qal» və ya «Çəki yığ» seç, ya da mütəxəssislə danış.')}</p><button class="btn o full" data-go="#abune-mutexessis">DrNourish — ${t('konsultasiya istə')}</button></section>`];
 const k=KN[f.k]?f.k:'lunch',d=f.d===5?5:20;const et=effTier(n,k);const a=avg(et,k);const v=pr('gofit',k,d);const s=S().sub||{};const mine=subOn()&&s.prog==='gofit';
 const res=`<section class="card pf6res" aria-live="polite"><div class="pf6big"><span><b>${N0(n.kcal)}</b><small>${t('kkal / gün')}</small></span><span><b>${n.p} q</b><small>${t('zülal / gün')}</small></span><span><b>${n.tier}</b><small>${t('menyu dəsti')}</small></span></div>
  <small class="muted">${E(t(g.how))} · ${t('Mifflin-St Jeor × aktivlik')} (${String(n.act).replace('.',',')})</small>
  ${n.floored?`<p class="note w">${sv('info',16)}<span>${t('Hədəf minimum həddə qaldırıldı')}: ${b.sex==='m'?1500:1200} ${t('kkal')}. ${t('Bundan aşağı təklif etmirik.')}</span></p>`:''}
  ${n.hi?`<p class="note">${sv('info',16)}<span>${t('Ehtiyacın 2000 kkal-dan çoxdur: abunədə ən böyük dəst 2000 kkal-dır, qalanını ara öyünlə tamamla.')}</span></p>`:''}
  <b>${t('Daxildir')}</b><ul class="e2ul"><li>${t('Şəxsi hədəf')}: ${N0(n.kcal)} ${t('kkal')} · ${n.p} q ${t('zülal')}</li><li>${t('Məqsədə uyğun menyu dəsti')}: ${n.tier} ${t('kkal')}</li><li>${t('Həftəlik çəki qeydi — Abunəm-də')}</li></ul>
  <p class="note w">${sv('info',16)}<span>${t('🩺 hesablama təxminidir, dietoloq yoxlayır · sürətli nəticə vədi yoxdur')}</span></p></section>`;
 const kinds=`<section class="card e2st"><b class="h2">${t('Gündə neçə öyün?')}</b><div class="list opts313" role="radiogroup" aria-label="${E(t('Gündə neçə öyün?'))}">${KO.map(x=>{const pv=pr('gofit',x,d);const av=avg(effTier(n,x),x);
   return radio('pfk',x,x===k,E(t(KN[x])),E(t(KD[x]))+(av?` · ~${av.kc} ${t('kkal')} · ${av.p} q ${t('zülal')}`:''),pv==null?E(t('Qiymət dəqiqləşdirilir')):`<b>${fm(pv/d)}</b><small>${t('gündə')}</small>`);}).join('')}</div>
  ${a?`<small class="muted">${t('Seçdiyin öyünlər hədəfin bir hissəsidir')}: ~${a.kc} ${t('kkal')} · ${a.p} q ${t('zülal')} (${t('KAHI menyu datası, 5 günün ortası')}). ${t('Qalanı — öz yeməyin; Planım-da izləyə bilərsən.')}</small>`:''}
  ${et!==n.tier?`<p class="note">${sv('info',16)}<span>${t('Yalnız nahar seçəndə nahar 1700 dəstindən gəlir: orada zülal daha çoxdur.')}</span></p>`:''}</section>`;
 const days=`<section class="card e2st"><b class="h2">${t('Müddət')}</b><div class="list opts313" role="radiogroup" aria-label="${E(t('Müddət'))}">
  ${radio('pfd','5',d===5,t('Sınaq həftəsi'),t('5 iş günü · avtomatik yenilənmir'),pr('gofit',k,5)==null?'':`<b>${fm(pr('gofit',k,5))}</b>`)}
  ${radio('pfd','20',d===20,t('Aylıq'),t('20 iş günü · fasilə və ləğv cərimsiz')+(!S().firstMonthly?' · '+t('ilk aylıq abunədə +1 bonus gün'):''),pr('gofit',k,20)==null?'':`<b>${fm(pr('gofit',k,20))}</b>`)}</div></section>`;
 const sum=`<section class="card e2sum"><small class="muted">${t('Seçimin')}</small><b>GoFitt · ${E(t(g.n))} · ${E(t(KN[k]))} · ${et} ${t('kkal')} · ${d===5?t('Sınaq həftəsi'):t('Aylıq')}</b>
  <div class="row sp"><span>${v==null?E(t('Qiymət dəqiqləşdirilir')):`<b class="e2big">${fm(v)}</b> <small class="muted">${d===5?t('5 iş günü'):t('20 iş günü')} · ${t('gündə')} ${fm(v/d)}</small>`}</span></div>
  ${mine?`<button class="btn full" data-act="pfapply">${t('Abunəmdə bu məqsədi tətbiq et')}</button><button class="btn o full" data-go="#sub-active">${t('Abunəmə keç')}</button>`
   :subOn()?`<p class="note w">${sv('info',16)}<span>${t('Aktiv abunən var — format və fasilə «Abunəm» bölməsində dəyişir.')}</span></p><button class="btn full" data-go="#sub-active">${t('Abunəmə keç')}</button>`
   :`<button class="btn full" data-act="pfgo">${t('Davam: allergiya, başlama tarixi, çatdırılma')} ${sv('chev',16)}</button>`}</section>`;
 return ['nutrition',`${hd}${tiles}${who}${res}${kinds}${days}${sum}`];}

/* ═════ Mom360 ═════ */
/* V3.1.514b CL P5-F2/N1: trimestr (istəyə bağlı) — müraciətdə və Görüşlərim-də göstərilir. ?s514=0 köhnə */
const S514=!/[?&]s514=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
const TRI={t1:'1-ci trimestr',t2:'2-ci trimestr',t3:'3-cü trimestr'};
const momReqLbl=r=>r?[t((MST.find(x=>x[0]===r.stage)||[])[1]||''),r.tri&&TRI[r.tri]?t(TRI[r.tri]):''].filter(Boolean).join(' · '):'';
M.PF514={momReqLbl};
const MST=[['preg','Hamiləlik','Trimestrdən asılı olmayaraq təhlükəli yeməklər menyuya düşmür'],['post','Doğuşdan sonra','Bərpa dövrü — mütəxəssis planı fərdi qurur'],['bf','Əmizdirmə','Civəli balıq menyuya düşmür']];
const phOk=s=>{try{const H=M.S231C&&M.S231C.phone;if(H&&H.norm){const r=H.norm(s);return r&&r.ok&&r.d&&r.d.length===9?'+994'+r.d:null;}}catch(e){}
 const d=String(s||'').replace(/\D/g,'');let n=d;if(n.startsWith('994'))n=n.slice(3);else if(n.startsWith('0'))n=n.slice(1);return n.length===9&&/^(10|50|51|55|60|70|77|99)/.test(n)?'+994'+n:null;};
const phShow=p=>p?p.replace(/^\+994(\d{2})(\d{3})(\d{2})(\d{2})$/,'+994 $1 $2 $3 $4'):'';
function momPage(){const f=PF();const m=f.mom;if(!m.stage)m.stage=SP().includes('bf')?'bf':SP().includes('preg')?'preg':'';const st=m.stage;const k=KN[m.k]?m.k:'full';
 const D=st?momDay(st,k):null;
 const day=D?`<section class="card pf6md"><div class="row sp"><b class="h2">${t('Nümunə gün — süzgəcdən sonra')}</b><small class="muted">${E(dl(D.k))}</small></div>
  <div class="chips">${KO.map(x=>`<button class="chip" data-act="pfmk" data-v="${x}" data-stay="1" aria-pressed="${x===k}">${E(t(KN[x]))}</button>`).join('')}</div>
  <div class="list">${D.L.map(x=>x.why?`<div class="li pf6rm"><span class="t"><small class="muted">${E(t(x.m.slot))}</small><b><s>${E(x.m.dish)}</s></b><small class="pf6wh">⚠ ${E(t(x.why))}</small>${x.alt?`<small>${t('Əvəz')}: <b>${E(x.alt.dish)}</b> · ${Math.round(x.alt.kcal)} ${t('kkal')}</small>`:`<small>${t('Əvəzi mütəxəssis seçəcək')}</small>`}</span></div>`
   :`<div class="li"><span class="t"><small class="muted">${E(t(x.m.slot))}</small><b>${E(x.m.dish)}</b></span><small class="e2nm">${Math.round(x.m.kcal)} ${t('kkal')}</small></div>`).join('')}</div>
  ${(()=>{const W=momWeek(st,k);return W.length?`<details class="pf6wk"><summary><b>${t('Bu həftə süzgəcdən çıxan yeməklər')}: ${W.length}</b></summary><div class="list">${W.map(x=>`<div class="li"><span class="t"><small class="muted">${E(t(x.d))} · ${E(t(x.m.slot))}</small><b><s>${E(x.m.dish)}</s></b><small class="pf6wh">⚠ ${E(t(x.why))}</small>${x.alt?`<small>${t('Əvəz')}: <b>${E(x.alt.dish)}</b></small>`:''}</span></div>`).join('')}</div></details>`:`<small class="muted">${t('Bu həftənin menyusunda süzgəcə düşən yemək yoxdur.')}</small>`;})()}
  <small class="muted">${t('Mənbə: KAHI menyusu, 2000 kkal dəsti. Son plan mütəxəssis təsdiqindən sonra.')}</small></section>`:'';
 /* V3.1.514b CL P6-F4: «Doğuşdan sonra» nümunə günü hamiləlik ilə eyni deyil — Mom360 doğuşdan sonra menyusundan (m360data.js menus.pp; DEMO, dietoloq təsdiqi gözləyir) */
 const PP=S514&&st==='post'&&window.M360DATA&&window.M360DATA.menus&&window.M360DATA.menus.pp;
 const dayPP=PP?(()=>{const X=window.M360DATA;const BYR={};X.recipes.forEach(r=>{BYR[r.id]=r;});const di=(new Date().getDay()+6)%7;const dd=PP.days[di]||PP.days[0];const sc=dd.sc||1;
  const want={lunch:['lunch'],two:['lunch','dinner'],full:['breakfast','lunch','dinner']}[k]||['lunch'];const SLN={breakfast:'Səhər yeməyi',lunch:'Nahar',dinner:'Şam yeməyi'};
  const lg=(()=>{try{if(localStorage.getItem('kahi_sahib')==='1')return 'az';const l=localStorage.getItem('kahi_lang');return l==='ru'||l==='en'?l:'az';}catch(e){return 'az';}})();const nmR=r=>(r.n&&(r.n[lg]||r.n.az))||r.id;
  const L=dd.r.map((id,i)=>({id,slot:X.slots[i],r:BYR[id]})).filter(x=>x.r&&want.includes(x.slot));
  return `<section class="card pf6md"><div class="row sp"><b class="h2">${t('Nümunə gün — doğuşdan sonra')}</b></div>
  <div class="chips">${KO.map(x=>`<button class="chip" data-act="pfmk" data-v="${x}" data-stay="1" aria-pressed="${x===k}">${E(t(KN[x]))}</button>`).join('')}</div>
  <div class="list">${L.map(x=>`<button type="button" class="li" data-go="#mom360-resept-${E(x.id)}"><span class="t"><small class="muted">${E(t(SLN[x.slot]))}</small><b data-i18n-skip>${E(nmR(x.r))}</b></span><small class="e2nm">${Math.round(x.r.k*sc)} ${t('kkal')}</small></button>`).join('')}</div>
  <small class="muted">${t('Mənbə: Mom360 doğuşdan sonra menyusu (evdə bişirmək üçün reseptlər), porsiya')} ×${String(sc).replace('.',',')}. ${t('Son plan mütəxəssis təsdiqindən sonra.')}</small>
  <button class="lnk" data-go="#mom360-menyu-pp">${t('Həftəlik menyu')} ›</button></section>`;})():'';
 const rules=`<section class="card pf6sf"><b class="h2">${t('Təhlükəsizlik süzgəci')}</b><span class="pill w">🩺 ${t('siyahını dietoloq yoxlayır')}</span>
  <ul class="e2ul">${PRX.filter(x=>!st||st==='post'?true:x[2].split(',').includes(st)).map(x=>`<li>${E(t(x[1]))}${x[2]==='preg'?' — '+t('hamiləlikdə'):''}</li>`).join('')}</ul>
  <small class="muted">${t('Süzgəc yemək adına və tərkibinə görə işləyir. Allergiyan varsa ayrıca nəzərə alınır.')}</small></section>`;
 const L=['lunch','two','full'].map(x=>[x,pr('mom360',x,20)]);
 const price=`<section class="card"><b class="h2">${t('Qiymət')}</b><div class="e2pr e2p3">${L.map(([x,v])=>`<span><small>${E(t(KN[x]))}</small><b>${v==null?'—':fm(v)}</b></span>`).join('')}</div>
  <small class="muted">${t('Aylıq, 20 iş günü. Ödəniş yalnız mütəxəssis planı təsdiqləyəndən sonra.')}</small></section>`;
 const form=m.req?`<section class="card e2rq" aria-live="polite"><div class="row sp"><b class="h2">${t('Müraciətin qeydə alınıb')}</b><span class="pill ok">${t('maket')}</span></div>
   <small>${t('Koordinator bu nömrə ilə əlaqə saxlayacaq')}: <b>${E(phShow(m.req.ph))}</b> · ${E(S514?momReqLbl(m.req):t((MST.find(x=>x[0]===m.req.stage)||[])[1]||''))}</small>
   <small class="muted">${t('Maketdə müraciət heç yerə göndərilmir.')}</small><small class="muted">${t('Abunə və ödəniş — mütəxəssis planı təsdiqləyəndən sonra.')}</small>
   <button class="lnk fit" data-act="pfmreqx">${t('Müraciəti geri götür')}</button></section>`
  :`<section class="card e2rq"><b class="h2">${t('Mütəxəssisə müraciət')}</b>
   ${S514&&st==='preg'?`<b class="fl">${t('Trimestr (istəyə bağlı)')}</b><div class="chips" role="group" aria-label="${E(t('Trimestr (istəyə bağlı)'))}">${Object.keys(TRI).map(x=>`<button class="chip" data-act="pfmtri" data-v="${x}" data-stay="1" aria-pressed="${m.tri===x}">${E(t(TRI[x]))}</button>`).join('')}</div>`:''}
   <label class="fl" for="pfmph">${t('Telefon nömrən')}</label><input id="pfmph" class="in" type="tel" inputmode="tel" autocomplete="tel" placeholder="050 312 48 96" value="${E(m.ph||'')}" aria-describedby="pfmerr">
   <p class="err" id="pfmerr" role="alert">${m.err?E(t(m.err)):''}</p>
   <label class="e2cb"><input type="checkbox" id="pfmcons"${m.cons?' checked':''}> <span>${t('KAHI koordinatorunun Mom360 üçün bu nömrə ilə mənimlə əlaqə saxlamasına razıyam. Sağlamlıq məlumatı bu müraciətlə göndərilmir.')}</span></label>
   <button class="btn full" data-act="pfmreq">${t('Mütəxəssisə müraciət et')}</button></section>`;
 /* V3.1.280 (5-ci direktiv, inventar PL-abune-mom360): GoFitt konsept dilində — marka başlığı, mərhələ foto plitələri (KAHI fotoları),
    müraciət yuxarıda, süzgəc/qiymət açılan blokda. ?s280=0 — köhnə görünüş */
 if(N280){const MI={preg:'m_salmon_avo.webp',post:'so_lentil.webp',bf:'bf_oatmeal.webp'};
  const SD={preg:'Təhlükəli yeməklər menyuya düşmür',post:'Bərpa dövrü — fərdi plan',bf:'Civəli balıq menyuya düşmür'};
  const tile=([x,l])=>{const d=SD[x];const img=S315?'':IMG(MI[x]);const on=st===x;return `<button class="pf275t${S315?' pf315t':''}${on?' on':''}" role="radio" aria-checked="${on}" data-act="pfmst" data-v="${x}" data-stay="1">${S315?gic(x):''}${img?`<img src="${E(img)}" alt="" loading="lazy">`:''}${on?`<span class="pf275ck">${sv('check',14)}</span>`:''}<span class="pf275x"><b>${E(t(l))}</b><small>${E(t(d))}</small></span></button>`;};
  const steps=['Mərhələni seçib müraciət edirsən.','Koordinator zəng edir.','Mütəxəssis planı təsdiqləyir.','Sonra abunə və ödəniş.'];
  return ['nutrition',`${BK('plan')}<section class="pf275 pf280">
  <div class="pf275hd"><span class="pf275br">Mom360</span><span class="pf275ic">${sv('heart',20)}</span></div>
  <h1 class="pf275h1">${t('Hər mərhələdə sənə uyğun qidalanma')}</h1><p class="pf275ld">${t('Hamiləlik, doğuşdan sonra və əmizdirmə dövründə — mütəxəssis nəzarəti ilə.')}</p>
  <h2 class="pf275h2">${t('Hansı mərhələdəsən?')}</h2>
  <div class="pf275g" role="radiogroup" aria-label="${E(t('Mərhələn'))}">${MST.map(tile).join('')}</div>
  <ol class="pf280s">${steps.map((x,i)=>`<li><span>${i+1}</span>${t(x)}</li>`).join('')}</ol>
  <p class="pf275cap">${sv('info',14)} ${t('Tətbiq tibbi qərar vermir. Diaqnoz və dərman yalnız həkimlədir.')}</p></section>
  ${form}${dayPP||day}
  <details class="card pf275d"><summary>${t('Təhlükəsizlik süzgəci və qiymət')}</summary>${rules.replace('<section class="card pf6sf">','<div class="pf6sf">').replace(/<\/section>$/,'</div>')}${price.replace('<section class="card">','<div>').replace(/<\/section>$/,'</div>')}</details>`];}
 return ['nutrition',`${BK('plan')}<header><p class="ey">${t('Mütəxəssislə')} · Mom360</p><h1 class="h1">Mom360</h1><p class="lead">${t('Hamiləlik, doğuşdan sonra və əmizdirmə dövründə qidalanma — mütəxəssis nəzarəti ilə.')}</p></header>
 <section class="card e2inf"><div class="e2kv"><small class="muted">${t('Kim üçün')}</small><span>${t('Hamilə, yeni doğmuş və ya əmizdirən analar.')}</span></div>
  <div class="e2kv"><small class="muted">${t('Hazırda necə işləyir')}</small><ol class="e2ol"><li>${t('Mərhələni seçib müraciət edirsən.')}</li><li>${t('Koordinator zəng edir.')}</li><li>${t('Mütəxəssis planı təsdiqləyir.')}</li><li>${t('Sonra abunə və ödəniş.')}</li></ol></div>
  <p class="note">${sv('info',16)}<span>${t('Tətbiq tibbi qərar vermir. Diaqnoz və dərman yalnız həkimlədir.')}</span></p></section>
 <section class="card e2st"><b class="h2">${t('Mərhələn')}</b><div class="list opts313" role="radiogroup" aria-label="${E(t('Mərhələn'))}">${MST.map(([x,l,s])=>radio('pfmst',x,st===x,E(t(l)),E(t(s)),'')).join('')}</div></section>
 ${rules}${dayPP||day}${price}${form}`];}

/* ═════ KAHI Kids ═════ */
const KAGE=['3–6 yaş','7–10 yaş','11–14 yaş'];
function kidsPage(){const k=S().kid61=S().kid61||{};const on=!!k.interest;const rec=(M.REC||{})['Toyuq roll']||{};const al=(rec.al||['Qlüten','Süd']);
 const it=[['Əsas','Toyuq roll','wr_chicken.webp'],['Tərəvəz','Kök',''],['İçki','Ayran','ayran.webp']];
 return ['nutrition',`${BK('kids')}<header><p class="ey">${t('Uşağım üçün')} · ${t('Tezliklə')}</p><h1 class="h1">KAHI Kids</h1><p class="lead">${t('Valideynlər üçün: yaşa uyğun məktəb qutusu — uşağın sevdiyi formada.')}</p></header>
 <section class="card"><b class="h2">${t('Uşağının yaş qrupu')}</b><div class="chips">${KAGE.map(a=>`<button class="chip big" data-act="pfkage" data-v="${E(a)}" data-stay="1" aria-pressed="${k.pfAge===a}">${E(t(a))}</button>`).join('')}</div></section>
 <section class="card"><b class="h2">${t('Necə hazırlayırıq')}</b><ul class="e2ul"><li>${t('Yaşa uyğun porsiya')}</li><li>${t('Allergen nəzarəti — uşağın allergiyası profildə qeyd olunur')}</li><li>${t('Şirniyyat və qızartma azdır')}</li><li>${t('Uşağın sevdiyi forma: roll, kiçik dilimlər, rəngli tərəvəz')}</li></ul></section>
 <section class="card pf6kb"><b class="h2">${t('Nümunə qutu')}</b><div class="list">${it.map(([s,n,img])=>`<div class="li">${img&&IMG(img)?`<img class="thumb" src="${E(IMG(img))}" alt="" loading="lazy" width="48" height="48">`:`<span class="ic">${sv('leaf',20)}</span>`}<span class="t"><small class="muted">${E(t(s))}</small><b>${E(n)}</b></span></div>`).join('')}</div>
  <small class="muted">${t('Allergenlər')}: ${al.map(x=>E(t(x))).join(', ')} · ${t('nümunədir — menyunu baş aşpaz və dietoloq yoxlayır')}</small></section>
 <section class="card"><b class="h2">${t('Hələ hazır olmayan')}</b><small class="muted">${t('Satış açılmayıb, qiymət dəqiqləşdirilir. Məktəbə çatdırılma razılaşma ilə sonra.')}</small>
  ${on?`<p class="pill ok pf6ok">✓ ${t('Növbədəsən')}${k.pfAge?' · '+E(t(k.pfAge)):''}</p><button class="lnk fit" data-act="pfkx">${t('Növbədən çıx')}</button>`:`<button class="btn full" data-act="pfkint">${t('Növbəyə yazıl')}</button>`}</section>`];}

/* ═════ Seçim köməkçisi «Sənə nə lazımdır?» (7 ehtiyac) ═════ */
const NEED7=[['easy','Sağlam və rahat yemək — vaxtım azdır'],['lose','Çəki azaltmaq'],['grow','Çəki və ya əzələ yığmaq'],['perf','Çox məşq edirəm — enerji və bərpa'],['health','Sağlamlıq vəziyyətim və ya həkim tövsiyəm var'],['mom','Hamiləyəm, yeni doğmuşam və ya əmizdirirəm'],['kid','Uşağım üçün']];
function rec(need){const r={easy:S464?{door:'Hər gün sağlam',p:'Nahar abunəsi · Lite / Power',why:'Hazır menyu — hesablamaq və seçmək lazım deyil. Həftənin menyusunu KAHI seçir, istəsən dəyişirsən.',go:'#naharplan',cta:'Nahar abunəsinə bax'}:{door:'Hər gün sağlam',p:'KAHI Balans',why:'Hazır menyu — hesablamaq və seçmək lazım deyil. Ev yeməkləri də var.',go:'#abune-balans',cta:'KAHI Balansa bax'},
 lose:{door:'Məqsədimə görə',p:'GoFitt · Arıqla',why:'Kalori hədəfi sənin boyuna, çəkinə və aktivliyinə görə hesablanır; sürətli nəticə vədi yoxdur.',goal:'lose',cta:'Hədəfimi hesabla'},
 grow:{door:'Məqsədimə görə',p:'GoFitt · Çəki yığ / Əzələ yığ',why:'«Çəki yığ» — +10% kalori; «Əzələ yığ» — +10% kalori və daha çox zülal (məşqlə). Birini seç.',go:'#abune-gofitt',cta:'Məqsədimi seç'},
 perf:{door:'Məqsədimə görə',p:'GoFitt · Performans',why:'Çox məşq üçün enerji və bərpa — ayrıca paket deyil, GoFitt məqsədidir.',goal:'energy',cta:'Hədəfimi hesabla'},
 health:{door:'Mütəxəssislə',p:'DrNourish',why:'Sağlamlıq vəziyyətində tövsiyəni tətbiq yox, dietoloq verir — əvvəl konsultasiya.',go:'#abune-mutexessis',cta:'Konsultasiya istə',safe:1},
 mom:{door:'Mütəxəssislə',p:'Mom360',why:'Hamiləlik və əmizdirmə dövründə plan mütəxəssislə qurulur; tətbiq məsləhət vermir.',go:'#abune-mom360',cta:'Mom360-a bax',safe:1},
 kid:{door:'Uşağım üçün',p:'KAHI Kids',why:'Uşaq qidası ayrıca hazırlanır — kalori və pəhriz yoxdur; hələlik növbə.',go:'#abune-kids',cta:'KAHI Kids-ə bax',safe:1}}[need];return r||null;}
/* profil/plan məlumatı: yenidən soruşmuruq */
function hint(){const p=P();const sp=SP();
 if(sp.includes('preg')||sp.includes('bf'))return ['mom','Profilində hamiləlik və ya əmizdirmə qeyd olunub'];
 if(sp.includes('med'))return ['health','Profilində xroniki xəstəlik və ya dərman qeyd olunub'];
 if(p.age!=null&&+p.age<18)return ['kid','Profildəki yaş 18-dən azdır'];
 const g={lose:'lose',muscle:'grow',energy:'perf',keep:'easy'}[p.goal];return g?[g,'Planındakı məqsəd: '+(((M.GOALS||{})[p.goal]||{}).t||'')]:null;}
function selPage(){const f=PF();const h=hint();const cur=f.need||(h&&h[0]);const r=rec(cur);
 const res=r?`<section class="card e2c pf6rec" aria-live="polite"><small class="e2ey">${t('Tövsiyə')} · ${E(t(r.door))}</small><b class="h2">${E(t(r.p))}</b><span>${E(t(r.why))}</span>
  ${r.safe?`<p class="note">${sv('info',16)}<span>${t('Bu, tibbi tövsiyə deyil — qərarı mütəxəssis verir.')}</span></p>`:''}
  <button class="btn full" data-act="pfrec" data-v="${E(cur)}">${E(t(r.cta))} ${sv('chev',16)}</button></section>`:'';
 return ['nutrition',`${BK('plan')}<header><p class="ey">${t('Seçim köməkçisi')}</p><h1 class="h1">${t(N250P()?'Sənə hansı yol uyğundur?':'Sənə nə lazımdır?')}</h1><p class="lead">${t('Birini seç — uyğun yolu və səbəbini göstərəcəyik.')}</p></header>
 ${h&&!f.need?`<p class="note">${sv('info',16)}<span>${E(t(h[1].split(':')[0]))}${h[1].indexOf(':')>0?': '+E(t(h[1].split(':')[1].trim())):''} — ${t('yenidən soruşmuruq')}.</span></p>`:''}
 <section class="card"><div class="list opts313" role="radiogroup" aria-label="${E(t('Sənə nə lazımdır?'))}">${NEED7.map(([v,l])=>radio('pfneed',v,cur===v,E(t(l)),'','')).join('')}</div></section>
 ${res}<button class="btn o full" data-go="#abune">${t('Bütün yollara bax')}</button>`];}

/* ═════ Marşrutlar ═════ */
const abO=R.abune;
R.abune=(b,c)=>{try{
  if(b==='gofitt')return mark(c==='plan'?gfPlan():gfPage());
  if(b==='aktiv')return mark(gfPage());
  if(b==='mom360')return mark(momPage());
  if(b==='kids')return mark(kidsPage());
  if(b==='secim'||b==='sec')return mark(selPage());
  if(!onB()){if(!b)return mark(hub());if(b==='balans'){E2().tier='1700';return balPatch(abO(b,c));}}
 }catch(e){console.error('pf6',e);}
 return abO(b,c);};
const pkO=R.pk;if(pkO)R.pk=(b,c)=>{try{if(b==='gofit')return mark(gfPage());if(b==='mom360')return mark(momPage());if(b==='kids')return mark(kidsPage());
  if(!onB()){if(b==='homestyle'){E2().tier='1700';return balPatch(abO('balans'));}if(!b)return mark(hub());}}catch(e){console.error('pf6 pk',e);}return pkO(b,c);};
if(R.kids)R.kids=()=>mark(kidsPage());
/* Menyu: abunə giriş kartı → 4 qapı (B modeli aktivdirsə toxunulmur) */
const nO=R.nutrition;R.nutrition=(b,c)=>{if(b==='packages'&&!onB()){try{return mark(hub());}catch(e){console.error('pf6 pkg',e);}}
 const r=nO(b,c);if(onB()||!r||typeof r[1]!=='string'||!/^(mk|kitchen)$/.test(b||''))return r;
 try{let h=r[1];if(h.indexOf('class="pf6s"')<0){const sec=doorsSec();
   if(h.indexOf('<section class="e2en"')>=0)h=h.replace(/<section class="e2en"[\s\S]*?<\/section>/,sec);
   else{const m=h.match(/<div class="k34hero[^"]*"><div class="k34ht">[\s\S]*?<\/div><\/div>/);const j=h.search(/<nav class="s234ch/);h=m?h.replace(m[0],m[0]+sec):j>=0?h.slice(0,j)+sec+h.slice(j):h+sec;}}
  r[1]=h+(h.indexOf('pf6nox')<0?NOX:'');}catch(e){console.error('pf6 nut',e);}return r;};
/* B modeli konfiquratoru: dürüst mətn (porsiya dəyişmir — yemək dəsti dəyişir) */
const HON=r=>{try{if(r&&typeof r[1]==='string')r[1]=r[1].replace(/Daha (?:kiçik|böyük) porsiya(?: · çox hərəkət edənlər üçün)?/g,E(t('Məqsədə uyğun menyu dəsti')));}catch(e){}return r;};
if(R.abuneb){const o=R.abuneb;R.abuneb=function(){return HON(o.apply(this,arguments));};}

/* Alış: GoFitt seçimi mövcud axına (#sub-start → -delivery → -pay → -active) */
const isGF=()=>{const u=SD();return u.prog==='gofit'&&u.e2==='gofitt';};
const nD=Object.getOwnPropertyDescriptor(PROG.gofit||{},'n');
if(PROG.gofit){try{Object.defineProperty(PROG.gofit,'n',{configurable:true,enumerable:true,set(){},get(){const s=S().sub;
  if(subOn()&&s.prog==='gofit')return s.pfGoal?'GoFitt · '+t(GN(s.pfGoal)):(nD&&nD.get?nD.get():'KAHI Balans');
  if(isGF())return 'GoFitt · '+t(GN(PF().goal));return nD&&nD.get?nD.get():(nD&&nD.value)||'KAHI Balans';}});}catch(e){}
 PROG.gofit.inc='GoFitt: şəxsi kalori və zülal hədəfi · məqsədə uyğun menyu dəsti 1400 / 1700 / 2000 kkal';}
function gfCard(){const s=S().sub||{};if(!s.pfGoal)return '';const L=(s.pfLog||[]).slice(-4).reverse();
 return `<section class="card pf6ac"><div class="row sp"><b class="h2">GoFitt · ${E(t(GN(s.pfGoal)))}</b><button class="btn o sm" data-go="#abune-gofitt-plan">${t('Məqsədi dəyiş')}</button></div>
  <small>${t('Hədəf')}: <b>${N0(s.pfKcal||0)} ${t('kkal')}</b> · <b>${s.pfProt||0} q</b> ${t('zülal')} · ${t('menyu dəsti')} <b>${E(s.tier||'1700')}</b></small>
  <b>${t('Həftəlik çəki qeydi')}</b><div class="row pf6wr"><input id="pfwt" class="in" type="number" inputmode="decimal" step="0.1" min="35" max="250" placeholder="${E(t('kq'))}" aria-label="${E(t('Bu həftənin çəkisi, kq'))}"><button class="btn sm" data-act="pfwlog">${t('Yadda saxla')}</button></div>
  ${L.length?`<div class="list">${L.map(x=>`<div class="li"><span class="t"><small class="muted">${E(dl(x.d))}</small><b>${String(x.w).replace('.',',')} ${t('kq')}</b></span></div>`).join('')}</div>`:`<small class="muted">${t('Həftədə bir dəfə eyni vaxtda çəkil — tempi birlikdə izləyək.')}</small>`}
  <small class="muted">${t('🩺 hesablama təxminidir, dietoloq yoxlayır · sürətli nəticə vədi yoxdur')}</small></section>`;}
const sO=R.sub;R.sub=(b,c)=>{const r=sO(b,c);if(!r||typeof r[1]!=='string')return r;let h=r[1];
 try{if((!b||b==='start')&&!subOn()&&isGF()){h=h.replace(/data-go="#abune-balans"/g,'data-go="#abune-gofitt-plan"');
   h=h.replace(/(<section class="card e2sel">[\s\S]*?<\/b><small class="muted">)[^<]*(<\/small>)/,'$1'+E(t('Məqsədimə görə'))+'$2');}
  if(b==='active'&&subOn()&&h.indexOf('pf6ac')<0){const x=gfCard();if(x){const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+x+h.slice(i+9):x+h;}}
 }catch(e){console.error('pf6 sub',e);}
 r[1]=h;return isGF()||(subOn()&&(S().sub||{}).pfGoal)?mark(r):r;};
const payO=A.subpay;if(payO)A.subpay=function(){const was=subOn();const gf=isGF();const res=payO.apply(this,arguments);
 try{const s=S().sub;if(!was&&subOn()&&s&&gf&&s.prog==='gofit'){const f=PF();const n=target(f.goal,body());if(n&&!n.minor&&!n.lowbmi&&!n.nodef){s.pfGoal=f.goal;s.pfKcal=n.kcal;s.pfProt=n.p;s.tier=effTier(n,s.kind||f.k);s.e2t=1;}save();M.render(true);}}catch(e){console.error('pf6 pay',e);}return res;};

/* ═════ Hərəkətlər ═════ */
const keepForm=()=>{const f=PF();const g=id=>{const e=document.getElementById(id);return e?e.value:null;};const a=g('pfa'),h=g('pfh'),w=g('pfw');
 if(a!=null||h!=null||w!=null){f.draft=Object.assign(f.draft||{},{age:a,height:h,weight:w});}};
A.pfgoal=(a,v)=>{if(!G5[v])return;keepForm();upd(()=>{PF().goal=v;});};
A.pfplan=()=>{const f=PF();if(!G5[f.goal]){try{M.toast(t('Əvvəl məqsədini seç'));}catch(e){}return;}go('#abune-gofitt-plan');};
A.pfsex=(a,v)=>{keepForm();upd(()=>{const f=PF();f.draft=Object.assign(f.draft||{},{sex:v==='m'?'m':'f'});});};
A.pfact=(a,v)=>{if(!ACTL[v])return;keepForm();upd(()=>{const f=PF();f.draft=Object.assign(f.draft||{},{activity:v});});};
A.pfedit=(a,v)=>upd(()=>{const f=PF();f.edit=v==='1'?1:0;f.err='';if(f.edit){const b=full(f.body)?f.body:P();f.draft={sex:b.sex,age:b.age,height:b.height,weight:b.weight,activity:b.activity};}});
A.pfcalc=()=>{keepForm();const f=PF();const d=f.draft||{};const p=P();
 const x={sex:d.sex||p.sex,age:+String(d.age||'').replace(',','.'),height:+String(d.height||'').replace(',','.'),weight:+String(d.weight||'').replace(',','.'),activity:d.activity||(full(p)?p.activity:'')};
 let err='';if(!x.sex)err='Cinsi seç';else if(!(x.age>=10&&x.age<=90))err='Yaşı yoxla (10–90)';else if(!(x.height>=130&&x.height<=220))err='Boyu yoxla (130–220 sm)';else if(!(x.weight>=35&&x.weight<=250))err='Çəkini yoxla (35–250 kq)';else if(!ACTL[x.activity])err='Aktivliyi seç';
 upd(()=>{f.err=err;if(!err){f.body=x;f.edit=0;f.draft=null;}});};
A.pfk=(a,v)=>{if(!KN[v])return;upd(()=>{PF().k=v;});};
A.pfd=(a,v)=>upd(()=>{PF().d=+v===5?5:20;});
A.pfgo=()=>{const f=PF();const n=target(f.goal,body());if(!n||n.minor||n.lowbmi||n.nodef||subOn())return;const e=E2();const u=SD();
 e.tier=effTier(n,f.k);e.k.gofit=f.k;e.d.gofit=f.d;u.prog='gofit';u.kind=f.k;u.days=f.d;u.e2='gofitt';save();go('#sub-start');};
A.pfapply=()=>{const f=PF();const n=target(f.goal,body());const s=S().sub;if(!n||n.minor||n.lowbmi||n.nodef||!s||s.prog!=='gofit')return;
 upd(()=>{const et=effTier(n,s.kind||'full');s.pfGoal=f.goal;s.pfKcal=n.kcal;s.pfProt=n.p;s.tier=et;s.e2t=1;E2().tier=et;},t('Məqsəd yeniləndi — növbəti menyular yeni dəstlə'));};
A.pfwlog=()=>{const el=document.getElementById('pfwt');const w=+String(el&&el.value||'').replace(',','.');if(!(w>=35&&w<=250)){try{M.toast(t('Çəkini yoxla (35–250 kq)'));}catch(e){}return;}
 upd(()=>{const s=S().sub;const L=s.pfLog=s.pfLog||[];const d=M.TODAY();const i=L.findIndex(x=>x.d===d);if(i>=0)L[i].w=w;else L.push({d,w});},t('Çəki qeyd olundu'));};
A.pfmst=(a,v)=>{if(!MST.some(x=>x[0]===v))return;upd(()=>{PF().mom.stage=v;});};
A.pfmk=(a,v)=>{if(!KN[v])return;upd(()=>{PF().mom.k=v;});};
A.pfmreq=()=>{const m=PF().mom;const inp=document.getElementById('pfmph');const cb=document.getElementById('pfmcons');m.ph=inp?inp.value:'';m.cons=!!(cb&&cb.checked);
 const ph=phOk(m.ph);const fail=(msg,id)=>{m.err=msg;save();M.render(true);setTimeout(()=>{const i=document.getElementById(id);if(i){i.focus();i.scrollIntoView({block:'center'});}},30);};
 if(!m.stage)return fail('Mərhələni seç','pfmph');if(!ph)return fail('Nömrəni yoxla — məs. 050 312 48 96 və ya +994 50 312 48 96','pfmph');if(!m.cons)return fail('Əlaqə üçün razılığı işarələ','pfmcons');
 m.err='';m.req={ph,stage:m.stage,at:new Date().toISOString()};if(S514&&m.stage==='preg'&&TRI[m.tri])m.req.tri=m.tri; /* V3.1.514b CL P5-F2: trimestr müraciətdə saxlanır */upd(()=>{},t('Müraciət qeydə alındı — koordinator əlaqə saxlayacaq (maket: heç yerə göndərilmir)'));};
A.pfmtri=(a,v)=>{const m=PF().mom;const inp=document.getElementById('pfmph');const cb=document.getElementById('pfmcons');if(inp)m.ph=inp.value;if(cb)m.cons=!!cb.checked;upd(()=>{m.tri=m.tri===v?'':(TRI[v]?v:'');});};
A.pfmreqx=()=>upd(()=>{PF().mom.req=null;},t('Müraciət geri götürüldü'));
A.pfkage=(a,v)=>{if(!KAGE.includes(v))return;upd(()=>{const k=S().kid61=S().kid61||{};k.pfAge=v;});};
A.pfkint=()=>{const k=S().kid61=S().kid61||{};if(A.v61kint)A.v61kint();else{k.interest=true;save();}try{M.render(true);}catch(e){}};
A.pfkx=()=>upd(()=>{const k=S().kid61=S().kid61||{};k.interest=false;},t('Növbədən çıxdın'));
/* V3.1.250 (audit UX-05): tövsiyə kartı ekranın altında açılırdı — indi ona sürüşdürülür; başlıq köhnə qatda «3 istiqamət»ə çevrilirdi */
const N250P=()=>{let q=location.search;try{q+=parent.location.search||'';}catch(e){}return !/[?&]s250=0\b/.test(q);};
A.pfneed=(a,v)=>{if(!rec(v))return;upd(()=>{PF().need=v;});if(N250P())setTimeout(()=>{const c=document.querySelector('#view .pf6rec');if(c)c.scrollIntoView({block:'center',behavior:'smooth'});},120);};
A.pfrec=(a,v)=>{const r=rec(v);if(!r)return;if(r.goal){PF().goal=r.goal;save();go('#abune-gofitt-plan');return;}go(r.go);};
/* köhnə «Əmin deyiləm — 3 sual» → bir seçim köməkçisi (təkrar test yoxdur) */
A.e2qstart=()=>go('#abune-secim');
/* KAHI Balans → həmişə 1700 (std); GoFitt seçimi təmizlənir */
const nxO=A.e2next;A.e2next=function(a,v){try{if(v==='balans'){E2().tier='1700';}const u=SD();if(u.e2==='gofitt')u.e2=v;}catch(e){}return nxO.apply(this,arguments);};
const bgO=A.ab5go;if(bgO)A.ab5go=function(){try{const u=SD();if(u.e2==='gofitt')u.e2='balans';}catch(e){}return bgO.apply(this,arguments);};

/* ═════ Üslub (ds.js tokenləri) ═════ */
(function(){if(document.getElementById('pf6css'))return;const st=document.createElement('style');st.id='pf6css';st.textContent=`
.pf6s{display:grid;gap:10px;margin:6px 0}
.pf6hd{display:grid;gap:2px}.pf6hd .h2{margin:0}
.pf6g{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
.pf6d{position:relative;display:grid;grid-template-rows:auto 1fr auto;gap:8px;padding:0 0 10px;border-radius:var(--ds-r-card,20px);border:1px solid var(--ds-outline,#E8DFD4);background:var(--ds-surface,#fff);border-top:4px solid var(--pf6c,var(--ds-brand,#195435));box-sizing:border-box;min-width:0;overflow:hidden}
.pf6i{width:100%;height:84px;object-fit:cover;background:var(--ds-surface-2,#FAF6EF);display:block}
.pf6soon{position:absolute;top:8px;right:8px;background:#fff!important}
.pf6b{display:grid;gap:3px;min-width:0;align-content:start;padding:0 10px}
.pf6e{display:flex;align-items:center;gap:5px;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--pf6c,var(--ds-brand,#195435));line-height:1.2}
.pf6no{display:inline-grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--pf6c,#195435);color:#fff;font-size:11px;letter-spacing:0;flex:none}
.pf6n{font-size:14px;line-height:1.25;overflow-wrap:anywhere}.pf6t{font-size:15px;font-weight:600;line-height:1.3;color:var(--ds-ink,#22191D)}
.pf6gl{font-size:12px;line-height:1.3;color:var(--ds-ink-2,#62575B)}
.pf6p{font-size:12.5px;font-weight:700;color:var(--ds-ink-2,#62575B)}
.pf6sub{justify-self:start;min-height:44px;display:inline-flex;align-items:center;gap:6px;font-size:13.5px;padding:0}
.pf6f{min-width:0;padding:0 10px}.pf6cta{min-height:44px;width:100%;justify-content:center}
.pf6two{display:grid;gap:6px}.pf6two .btn{min-height:44px;width:100%;justify-content:center}
.pf6q{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;text-align:left;padding:10px 14px;border-radius:var(--ds-r-card,20px);border:1.5px dashed var(--ds-brand,#195435);background:var(--ds-brand-c,#E8F1E4);color:var(--ds-ink,#22191D);font:inherit;cursor:pointer;box-sizing:border-box}
.pf6q .t{flex:1;min-width:0;display:grid}.pf6q small{color:var(--ds-ink-2,#62575B);font-size:12.5px}.pf6qi{color:var(--ds-brand,#195435);display:grid;place-items:center}
.pf6all{min-height:44px;justify-self:start}
.pf6act{width:100%}
.pf6x{display:grid;gap:6px}.pf6x .li{width:100%}
.pf6gt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:6px}
.pf275{display:grid;gap:12px;padding:16px;border-radius:20px;background:#fff;border:1px solid var(--ds-outline,#E8DFD4);margin-bottom:12px}
.pf275hd{display:flex;align-items:center;justify-content:space-between}.pf275br{font-size:1.75rem;font-weight:700;color:#2F7A4E;letter-spacing:-.01em}.pf275ic{color:#2F7A4E;display:grid;place-items:center;width:36px;height:36px;border:1.5px solid #2F7A4E;border-radius:12px}
.pf275h1{font-size:1.375rem;line-height:1.25;margin:2px 0 0;font-weight:700}.pf275ld{margin:0;color:var(--ds-ink-2,#62575B);font-size:.9375rem}.pf275h2{font-size:1.0625rem;margin:6px 0 0;font-weight:600}
.pf275g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.pf275t{position:relative;display:grid;align-content:start;text-align:left;padding:0;border-radius:16px;border:1px solid var(--ds-outline,#E8DFD4);background:#fff;overflow:hidden;font:inherit;color:inherit;min-width:0}
.pf275t img{width:100%;aspect-ratio:16/9;object-fit:cover;display:block}.pf275x{display:grid;gap:2px;padding:10px 10px 12px}.pf275x b{font-size:.9375rem;line-height:1.25}.pf275x small{font-size:.75rem;color:var(--ds-ink-2,#62575B);line-height:1.3}
.pf315t{padding:14px 12px 12px;min-height:150px;gap:10px}.pf315t .pf315ic{width:52px;height:52px;border-radius:16px;display:grid;place-items:center}.pf315t .pf315ic svg{width:30px!important;height:30px!important;stroke-width:2}.pf315t .pf275x{padding:0}.pf280 .pf275g>.pf315t:nth-child(3){grid-template-columns:auto 1fr;align-items:center;min-height:0}.pf315t .pf275x b{font-size:1rem;font-weight:600}.pf315t .pf275x small{font-size:.8125rem}
.pf275t.on{border:2px solid #2F7A4E;box-shadow:0 0 0 2px #E3F1EA}.pf275ck{position:absolute;top:8px;right:8px;width:24px;height:24px;border-radius:50%;background:#2F7A4E;color:#fff;display:grid;place-items:center}
.pf275pf{display:flex;align-items:center;gap:10px;text-align:left;padding:10px 12px;border-radius:16px;border:1px solid var(--ds-outline,#E8DFD4);background:#fff;font:inherit;color:inherit;min-height:52px}.pf275pf .ic{width:36px;height:36px;border-radius:12px;display:grid;place-items:center;background:#E3F1EA;color:#2F7A4E;flex:none}.pf275pf .t{flex:1;display:grid}.pf275pf small{color:var(--ds-ink-2,#62575B);font-size:.75rem}.pf275pf.on{border:2px solid #2F7A4E}
.pf280 .pf275br,.pf280 .pf275ic{color:#A02240}.pf280 .pf275ic{border-color:#A02240}.pf280 .pf275t.on{border-color:#A02240!important;box-shadow:0 0 0 1.5px #A02240 inset}.pf280 .pf275ck{background:#A02240}
.pf280 .pf275g>.pf275t:nth-child(3){grid-column:1/-1}.pf280 .pf275g>.pf275t:nth-child(3) img{aspect-ratio:auto!important;height:96px!important}
.pf280s{list-style:none;margin:14px 0 6px;padding:0;display:grid;gap:8px}.pf280s li{display:flex;gap:10px;align-items:center;font-size:.875rem;line-height:1.3}.pf280s li span{flex:none;width:24px;height:24px;border-radius:50%;background:#F6E7EC;color:#A02240;font-weight:700;font-size:.75rem;display:grid;place-items:center}
.pf280 .pf275cap{display:flex;gap:6px;align-items:flex-start}
.pf281 .pf275br,.pf281 .pf275ic{color:#2C4F73}.pf281 .pf275ic{border-color:#2C4F73}.pf281 .pf280s li span{background:#E7EEF6;color:#2C4F73}.pf281 .pf275cap{display:flex;gap:6px;align-items:flex-start}
.pf281im{display:block;width:100%;height:150px;object-fit:cover;border-radius:16px;margin:12px 0 4px}
.pf275cta{width:100%;min-height:52px;border:0;border-radius:16px;background:#2F7A4E;color:#fff;font:inherit;font-weight:600;font-size:1rem}
.pf275cap{margin:0;text-align:center;color:var(--ds-ink-2,#62575B);font-size:calc(.875rem * var(--ts,1))}
.pf275d summary{font-weight:600;cursor:pointer;min-height:44px;display:flex;align-items:center}
html body:not(#_a):not(#_b) #view dl.pf318w{margin:18px 0 0;padding:0}
html body:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e) #view dl.pf318w dt{margin:14px 0 4px;font-size:calc(.875rem * var(--ts,1))!important;font-weight:700!important;letter-spacing:0;color:#A02240!important}
html body:not(#_a):not(#_b) #view dl.pf318w dt:first-child{margin-top:0}
html body:not(#_a):not(#_b) #view dl.pf318w dd{margin:0;font-size:1rem!important;line-height:1.5;color:#22191D!important}
/* V3.1.318 (sahib): «Porsiya, qiymət və qaydalar» — ortada, başlıq kimi */
html body:not(#_a):not(#_b) #view .pf275d > summary{justify-content:center!important;gap:8px;text-align:center;font-size:calc(1.125rem * var(--ts,1))!important;font-weight:700!important;color:#22191D!important;list-style:none;min-height:48px}
html body:not(#_a):not(#_b) #view .pf275d > summary::-webkit-details-marker{display:none}
html body:not(#_a):not(#_b) #view .pf275d > summary::after{content:'';flex:none;width:28px;height:28px;border-radius:50%;background:#FBEAED url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23A02240' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E") center/16px no-repeat;transition:transform .2s}
html body:not(#_a):not(#_b) #view .pf275d[open] > summary::after{transform:rotate(180deg)}
html body:not(#_a):not(#_b) #view .pf275d > summary::before{content:'';width:4px;height:18px;border-radius:2px;background:#A02240}
.pf6gtl{display:grid;gap:2px;align-content:start;text-align:left;padding:0 0 10px;border-radius:16px;border:1.5px solid var(--ds-outline,#E8DFD4);background:#fff;overflow:hidden;font:inherit;color:inherit;cursor:pointer;min-height:44px;min-width:0}
.pf6gtl img{width:100%;height:84px;object-fit:cover;display:block;margin-bottom:6px}.pf6gtl b,.pf6gtl small{padding:0 10px}.pf6gtl small{font-size:12px;color:var(--ds-ink-2,#62575B);line-height:1.3}
.pf6gtl.on{border-color:var(--ds-brand,#195435);box-shadow:inset 0 0 0 1.5px var(--ds-brand,#195435);background:var(--ds-brand-c,#E8F1E4)}
.pf6gtl:last-child:nth-child(odd){grid-column:1/-1}.pf6gtl:last-child:nth-child(odd) img{height:96px}
.pf6gtl:focus-visible,.pf6q:focus-visible{outline:3px solid var(--ds-brand,#195435);outline-offset:2px}
.pf6in{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.pf6in label{display:grid;gap:3px;font-size:13px;min-width:0}.pf6in .in{width:100%;min-height:44px;box-sizing:border-box}
.pf6bf{display:grid;gap:8px}
.pf6who .t{display:grid;gap:1px;min-width:0}
.pf6res{display:grid;gap:8px}
.pf6big{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;text-align:center}.pf6big span{display:grid;background:var(--ds-surface-2,#FAF6EF);border-radius:16px;padding:10px 4px}
.pf6big b{font-size:22px;line-height:1.1}.pf6big small{font-size:12px;color:var(--ds-ink-2,#62575B)}
.pf6gs .chips{gap:6px}.pf6gs .chip{min-height:44px}
.pf6rm s{color:var(--ds-ink-2,#62575B)}.pf6wh{color:var(--ds-warning,#8A4B00);font-weight:600}
.pf6sf{display:grid;gap:6px}.pf6sf .pill{justify-self:start}
.pf6md{display:grid;gap:8px}.pf6md>.row.sp{flex-wrap:wrap;row-gap:2px}html body:not(#_a):not(#_b) #view .pf6md>.row.sp>.h2{white-space:normal!important;min-width:0;flex:1 1 12em;overflow-wrap:anywhere}.pf6wk summary{min-height:44px;display:flex;align-items:center;cursor:pointer}.pf6md .chip{min-height:44px}
.pf6kb .thumb{width:48px;height:48px;border-radius:12px;object-fit:cover}
.pf6ok{display:inline-block;margin:6px 0}
.pf6ac{display:grid;gap:8px}.pf6wr{gap:8px;flex-wrap:nowrap}.pf6wr .in{flex:1;min-width:0;min-height:44px}.pf6wr .btn{min-height:44px;flex:none}
.pf6rec{display:grid;gap:6px;border-left:4px solid var(--ds-brand,#195435)}
#view .chip.big[data-act="pfkage"]{min-height:44px}
@media (max-width:340px){.pf6g{grid-template-columns:1fr}}
`;document.head.appendChild(st);})();
M.PF246={target,G5,body,rec,why};
/* V3.1.250 (audit UX-03): hamiləlik/əmizdirmə qeyd olunubsa yemək səhifəsində Mom360 süzgəci — «Niyə sənə uyğundur» gizlənir,
   əvəzində «Hamiləlikdə tövsiyə olunmur» xəbərdarlığı (🩺 siyahı Dr. Emil təsdiqi gözləyir). ?s250=0 — köhnə */
{const nM=R.nutrition;R.nutrition=(b,c)=>{const r=nM(b,c);
 try{if(b!=='meal'||!N250P()||!r||typeof r[1]!=='string')return r;const it=(M.BYID||{})[c];if(!it)return r;
  const sp=((S().profile||{}).special)||[];const st=sp.includes('preg')?'preg':sp.includes('bf')?'bf':'';if(!st)return r;
  const txt=[it.n,it.d,(it.ing||[]).join(', ')].join(' · ');let w=null;for(const [rx,l,ss] of PRX){if(ss.split(',').includes(st)&&rx.test(txt)){w=l;break;}}
  if(!w)return r;let h=r[1].replace(/<section class="card flat why12">[\s\S]*?<\/section>/,'');
  const box=`<section class="card pf250w" role="alert"><b class="h3">${sv('info',16)} ${t(st==='preg'?'Hamiləlikdə tövsiyə olunmur':'Əmizdirmə dövründə tövsiyə olunmur')}</b><span>${E(t(w))}. ${t('Qərarı həkimin və ya dietoloqun verir.')}</span><button class="btn o sm" data-go="#abune-mom360">Mom360 — ${t('təhlükəsiz menyu')}</button></section>`;
  const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+box+h.slice(i+9):box+h;return [r[0],h];}catch(e){console.error('pf250 preg',e);return r;}};
 const st2=document.createElement('style');st2.textContent='.pf250w{border:2px solid var(--ty-c-error,#b3261e);display:grid;gap:8px}.pf250w b{color:var(--ty-c-error,#b3261e)}';document.head.appendChild(st2);}
})();
