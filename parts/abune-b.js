/* MyKAHI V3.1.245 · Abunə modeli B (alternativ, demo müqayisəsi): «Bir abunə + əlavələr» — tək ekranlı konfiqurator. Söndürücü: ?s245=0 */
/* Sənəd: docs/menu-strategy/02_ALTERNATIV_MODEL_B.md. Model A (cm-packages.js, 2 yol) dəyişdirilmir — burada yalnız sarğı (wrap).
   Bayraq: localStorage.kahi_abune_variant==='B' → Menyu giriş kartı və #abune / #abune-* B konfiqutoruna aparır; başqa halda A toxunulmazdır.
   Marşrutlar: #abuneb (konfiqurator) · #abuneb-nece (model necə qurulub). Alış mövcud axınla: #sub-start → #sub-delivery → #sub-pay → #sub-active
   (ST.ui.subd {prog,kind,days} və ST.ui.e2 {tier,k,d} — A ilə eyni forma; ST.sub-a yalnız əlavə işarə abv:'B' yazılır).
   Qiymətlər bir mənbədən: M.B56.pr (owner.js progp). Mütəxəssis müşayiəti = progp.drnorish − progp.std (A Q5 ilə eyni iki sətir).
   Ailə üzvü = owner.js fam.price / fam.priceWeek — yalnız Tam gün (data yalnız Tam gün üçündür). Ara öyün — qiymət yoxdur: «qiymət dəqiqləşdirilir», ödənişə düşmür.
   Allergiya: mövcud #sub-start və F0 ödəniş bloku; xüsusi hal (M.SP49.needsDoc) → mütəxəssis müşayiəti məcburi, hamiləlik/əmizdirmədə Yüngül yoxdur.
   Demo və test alətləri (#demotest): «Abunə modeli (müqayisə üçün)» kartı buradan əlavə olunur (R.demotest sarğısı). */
(function(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
if(/[?&]s245=0\b/.test(qs()))return;
const B=M.B56;if(!B||!B.PROG||!B.pr)return;
const {t,E}=M;const R=M.ROUTES,A=M.ACT,OW=M.OW;const S=()=>M.ST;const PROG=B.PROG;
const sv=(n,s)=>{try{return M.sv(n,s||18);}catch(e){return '';}};
const save=()=>{try{M.save();}catch(e){}};
const go=h=>M.go(h);
const upd=fn=>M.upd(fn,null,true);
const LSK='kahi_abune_variant';
const lsGet=()=>{try{return localStorage.getItem(LSK);}catch(e){return null;}};
const lsSet=v=>{try{if(v)localStorage.setItem(LSK,v);else localStorage.removeItem(LSK);}catch(e){}};
const VAR=()=>lsGet()==='B'?'B':(lsGet()==='A'?'A':'');
const cust=()=>!!(M.CM230&&M.CM230.customer&&M.CM230.customer());
const onB=()=>VAR()==='B'&&cust();
const N4=!/[?&]s244=0\b/.test(qs());
const fm=n=>{const r=Math.round((+n)*100)/100;return String(r).replace('.',',')+' ₼';};
const pr=(id,k,d)=>{const v=B.pr(id,k,d===5?5:20);return v==null||isNaN(v)?null:+v;};
const subOn=()=>{const s=S().sub;return !!(s&&s.status&&s.status!=='none'&&s.status!=='cancelled');};
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const BS=()=>{const u=ui();const b=u.ab245=u.ab245||{};if(!KN[b.k])b.k='lunch';if(b.d!==5)b.d=20;if(!TN[b.tier])b.tier='1700';b.spec=!!b.spec;b.snack=!!b.snack;return b;};
const FAMN=()=>(S().fam||[]).length;
const SP=()=>{const p=S().profile||{};return p.special||[];};
const needsDoc=()=>{try{return !!(M.SP49&&M.SP49.needsDoc&&M.SP49.needsDoc());}catch(e){return false;}};
const pregBf=()=>SP().includes('preg')||SP().includes('bf');

const KN={lunch:'Nahar',two:'2 öyün',full:'Tam gün'},KO=['lunch','two','full'];
const KD={lunch:'12:00–16:00 çatdırılır',two:'Nahar + şam · səhər 07:00–08:30 birlikdə',full:'Səhər · nahar · şam · səhər 07:00–08:30'};
const KSL={lunch:['Nahar'],two:['Nahar','Şam yeməyi'],full:['Səhər yeməyi','Nahar','Şam yeməyi']};
const TN={'1400':'Yüngül','1700':'Standart','2000':'Aktiv'},TK=['1400','1700','2000'];
const TD={'1400':'Daha kiçik porsiya','1700':'KAHI Balans menyusu','2000':'Daha böyük porsiya'};

/* ── data: seçilən öyünlərin real orta kalorisi (M.PLAN, 5 iş günü) */
function avg(tier,kind){let kc=0,p=0,n=0;const P=((M.PLAN||{})[tier])||{};
 for(let d=1;d<=5;d++){const L=(P[String(d)]||[]).filter(m=>KSL[kind].includes(m.slot));if(!L.length)continue;n++;L.forEach(m=>{kc+=+m.kcal||0;p+=+m.p||0;});}
 return n?{kc:Math.round(kc/n),p:Math.round(p/n)}:null;}

/* ── hesab: baza + əlavələr (bütün rəqəmlər owner.js-dən) */
function calc(){const b=BS();const spec=b.spec||needsDoc();const k=b.k,d=b.d;
 const base=pr('std',k,d);const dr=pr('drnorish',k,d);const specFee=base!=null&&dr!=null?dr-base:null;
 const fk=d===5?'fam.priceWeek':'fam.price';const famP=OW.has&&OW.has(fk)?+OW.get(fk):null;const fn=FAMN();
 const famOk=k==='full'&&famP!=null;const famSum=fn&&famOk?fn*famP:0;
 const bonus=N4&&d===20&&!S().firstMonthly;
 const tot=base==null?null:base+(spec?(specFee||0):0)+famSum;
 return {k,d,spec,base,specFee,famP,fn,famOk,famSum,bonus,tot,block:fn>0&&!famOk,tbd:base==null||(spec&&specFee==null)};}

/* ── UI parçaları */
const badge=v=>`<span class="ab5bd${v==='A'?' a':''}" aria-label="${E(t('Abunə modeli'))} ${v}">${t('Model')} ${v}</span>`;
const opt=(act,v,on,title,sub,right,dis)=>`<button type="button" role="radio" aria-checked="${on}" class="ab5o${on?' on':''}" data-act="${act}" data-v="${v}"${dis?' disabled aria-disabled="true"':''}><span class="ab5r" aria-hidden="true"></span><span class="t"><b>${title}</b>${sub?`<small>${sub}</small>`:''}</span>${right?`<span class="ab5p">${right}</span>`:''}</button>`;
const stp=(n,h,body,id)=>`<section class="card ab5s" aria-labelledby="ab5h${id}"><div class="ab5hd"><span class="ab5n">${n}</span><b class="h2" id="ab5h${id}">${E(t(h))}</b></div>${body}</section>`;

function sKind(b){return stp(1,'Gündə neçə öyün?',`<div class="ab5g" role="radiogroup" aria-label="${E(t('Gündə neçə öyün?'))}">${KO.map(k=>{const m=pr('std',k,20);
  return opt('ab5k',k,b.k===k,E(t(KN[k])),E(t(KD[k])),m==null?E(t('Qiymət dəqiqləşdirilir')):`<b>${fm(m/20)}</b><small>${t('gündə')}</small>`);}).join('')}</div>
 <small class="muted">${t('Gündəlik qiymət — aylıq abunə (20 iş günü), çatdırılma daxil.')}</small>`,'k');}

function sTier(b,c){const doc=c.spec;
 return stp(2,'Porsiya məqsədi',`<div class="ab5g" role="radiogroup" aria-label="${E(t('Porsiya məqsədi'))}">${TK.map(v=>{const a=avg(v,b.k);const dis=v==='1400'&&pregBf();
  return opt('ab5t',v,b.tier===v,E(t(TN[v])),v+' '+t('kkal pilləsi')+' · '+E(t(TD[v])),a?`<b>~${a.kc}</b><small>${t('kkal')} · ${a.p} q ${t('zülal')}</small>`:'',dis);}).join('')}</div>
 <small class="muted">${t('Sağda — seçdiyin öyünlərin real orta kalorisi (KAHI menyu datası, 5 iş günü). Pillələr eyni KAHI menyusudur, porsiya dəyişir. Qiymət eynidir.')}</small>
 ${doc?`<small class="ab5w">${t('Mütəxəssis müşayiətində pilləni dietoloq dəqiqləşdirir — seçimin başlanğıc nöqtəsidir.')}</small>`:''}
 ${pregBf()?`<small class="ab5w">${t('Hamiləlik və əmizdirmə dövründə Yüngül pillə seçilmir.')}</small>`:''}`,'t');}

function sDays(b){const row=d=>{const v=pr('std',b.k,d);return v==null?E(t('Qiymət dəqiqləşdirilir')):`<b>${fm(v)}</b><small>${d===5?t('5 iş günü'):t('20 iş günü')}</small>`;};
 return stp(3,'Müddət',`<div class="ab5g" role="radiogroup" aria-label="${E(t('Müddət'))}">
  ${opt('ab5d','5',b.d===5,E(t('Sınaq həftəsi')),E(t('5 iş günü · avtomatik yenilənmir')),row(5))}
  ${opt('ab5d','20',b.d===20,E(t('Aylıq')),E(t('20 iş günü · fasilə və ləğv cərimsiz'))+(N4&&!S().firstMonthly?' · '+E(t('ilk aylıqda +1 bonus gün')):''),row(20))}</div>`,'d');}

function sAdd(b,c){const doc=needsDoc();const fn=c.fn;
 const spR=c.specFee!=null?`<b>+${fm(c.specFee)}</b><small>${b.d===5?t('5 iş günü'):t('20 iş günü')}</small>`:E(t('Qiymət dəqiqləşdirilir'));
 const fP=c.famP!=null?`<b>+${fm(c.famP)}</b><small>${t('hər nəfər')}</small>`:E(t('Qiymət dəqiqləşdirilir'));
 return stp(4,'Əlavələr (istəyə bağlı)',`<div class="ab5g">
  <button type="button" role="checkbox" aria-checked="${c.spec}" class="ab5o ab5c${c.spec?' on':''}" data-act="ab5sp"${doc?' disabled aria-disabled="true"':''}><span class="ab5x" aria-hidden="true">${c.spec?sv('check',14):''}</span><span class="t"><b>${t('Mütəxəssis müşayiəti')}</b><small>${t('Dietoloqla konsultasiya və plan; yeməyi KAHI hazırlayır. İlk konsultasiya koordinatorla razılaşdırılır.')}${c.spec?' '+t('İlk çatdırılma plan hazır olandan sonra.'):''}</small></span><span class="ab5p">${spR}</span></button>
  ${doc?`<small class="ab5w">${t('Profilində xüsusi hal qeyd olunub — bu halda mütəxəssis müşayiəti məcburidir və plan dietoloq təsdiqindən sonra aktivləşir.')}</small>`:''}
  <div class="ab5o ab5f${c.famOk?'':' off'}"><span class="ab5x" aria-hidden="true">${sv('people',16)}</span><span class="t"><b>${t('Ailə üzvü')}${fn?' · '+fn:''}</b><small>${c.famOk||b.k==='full'?t('Eyni çatdırılma; hər üzvün allergiyası ayrıca yoxlanılır.'):t('Ailə üzvü qiyməti yalnız Tam gün üçün təsdiqlənib — Nahar və 2 öyündə qiymət dəqiqləşdirilir.')}</small>
   <button type="button" class="btn o sm ab5fb" data-act="ab5fam">${fn?t('Üzvləri idarə et'):t('Üzv əlavə et')}</button></span><span class="ab5p">${b.k==='full'?fP:E(t('Qiymət dəqiqləşdirilir'))}</span></div>
  <button type="button" role="checkbox" aria-checked="${b.snack}" class="ab5o ab5c${b.snack?' on':''}" data-act="ab5sn"><span class="ab5x" aria-hidden="true">${b.snack?sv('check',14):''}</span><span class="t"><b>${t('Ara öyün')}</b><small>${t('Tezliklə. İndi yalnız marağını qeyd edirik — ödənişə daxil deyil.')}</small></span><span class="ab5p">${E(t('Qiymət dəqiqləşdirilir'))}</span></button>
 </div>`,'a');}

function allergyLine(){const p=S().profile||{};const al=(p.allergies||[]);
 return M.note?M.note(al.length?E(t('Allergiyaların'))+': <b>'+E(al.map(a=>t(a)).join(', '))+'</b> — '+E(t('növbəti addımda menyu yoxlanılır; risk olsa ödənişdən əvvəl xəbər veririk.')):E(t('Allergiyanı növbəti addımda soruşuruq; risk olsa ödənişdən əvvəl xəbər veririk.'))):'';}

function summary(b,c){const kd=c.d===5?t('5 iş günü'):t('20 iş günü');
 const L=[[t('Yemək')+' · '+t(KN[c.k])+' · '+kd,c.base==null?t('Qiymət dəqiqləşdirilir'):fm(c.base)]];
 if(c.spec)L.push([t('Mütəxəssis müşayiəti'),c.specFee==null?t('Qiymət dəqiqləşdirilir'):fm(c.specFee)]);
 if(c.fn&&c.famOk)L.push([t('Ailə üzvü')+' × '+c.fn,fm(c.famSum)]);
 if(b.snack)L.push([t('Ara öyün'),t('qiymət dəqiqləşdirilir · daxil deyil')]);
 const cta=subOn()?`<button class="btn full" data-go="#sub-active">${t('Abunəmi idarə et')} ${sv('chev',16)}</button>`
  :c.block?`<p class="ab5w" role="alert">${t('Ailə üzvü ilə hazırda yalnız Tam gün mümkündür: formatı Tam gün et və ya üzvləri çıxar.')}</p><div class="row ab5bt"><button class="btn sm" data-act="ab5k" data-v="full">${t('Tam günə keç')}</button><button class="btn o sm" data-act="ab5fam">${t('Üzvləri idarə et')}</button></div>`
  :`<div class="ab5bar"><span class="ab5bt2"><small>${t('Cəmi')}</small><b>${c.tot==null?E(t('Qiymət dəqiqləşdirilir')):fm(c.tot)}</b></span><button class="btn ab5cta" data-act="ab5go">${t('Davam et')} ${sv('chev',16)}</button></div>`;
 return `<section class="card ab5sum" aria-labelledby="ab5sh"><b class="h2" id="ab5sh">${t('Sənin abunən')}</b>
  <div class="list ab5l">${L.map(([a,v])=>`<div class="row sp"><span>${E(a)}</span><span>${E(v)}</span></div>`).join('')}
  ${c.bonus?`<div class="row sp ab5ok"><span>${t('Bonus · ilk aylıq abunə')}</span><b>+1 ${t('iş günü')}</b></div>`:''}
  <div class="row sp ab5tot"><b>${t('Cəmi')}</b><b>${c.tot==null?E(t('Qiymət dəqiqləşdirilir')):fm(c.tot)}</b></div></div>
  ${c.tot!=null?`<small class="muted">${c.fn&&c.famOk?'':`${t('Gündə')} ~${fm(Math.round(c.tot/c.d*10)/10)} · `}${t('qiymətlər ƏDV və çatdırılma daxil')}. ${t('Növbəti addım: allergiya və çatdırılma.')}</small>`:''}</section>${cta}`;}

function actCard(){const s=S().sub;if(!subOn())return '';const p=PROG[s.prog]||PROG.std;
 return `<button class="card flat li ab5act" data-go="#sub-active"><span class="ic">${sv('check',20)}</span><span class="t"><b>${t('Abunən aktivdir')}</b><small class="muted">${E(p.n)} · ${E(t(KN[s.kind]||'Tam gün'))}</small></span><span class="chev">${sv('chev',16)}</span></button>`;}

function vConf(){const b=BS();if(pregBf()&&b.tier==='1400')b.tier='1700';const c=calc();
 return ['nutrition',`${M.back('#nutrition-mk','Menyu')}<header><p class="ey">${t('Abunə')} ${badge('B')}</p><h1 class="h1">${t('Abunəni qur')}</h1>
  <p class="lead">${t('Bir abunə: öyün sayı, porsiya, müddət. Əlavələri istəsən qoşursan — qiymət dərhal görünür.')}</p></header>
  ${actCard()}${sKind(b)}${sTier(b,c)}${sDays(b)}${sAdd(b,c)}${allergyLine()}${summary(b,c)}
  <button class="lnk fit ab5lk" data-go="#abuneb-nece">${t('Bu abunə necə qurulub?')} ${sv('chev',14)}</button>
  <section class="card flat ab5one"><b>${t('Abunəsiz, birdəfəlik')}</b><button class="card flat li" data-go="#nutrition-mk"><span class="ic">${sv('bowl',20)}</span><span class="t"><b>${t('KAHI Mətbəxi')}</b><small class="muted">${t('Bu gün nə istəyirsənsə — tək sifariş')}</small></span><span class="chev">${sv('chev',16)}</span></button></section>`];}

function vHow(){const r=[['Dəyiş və ya burax',OW.get('cutoff.text')||''],['Sınaq həftəsi',t('5 iş günü, avtomatik yenilənmir')],['Aylıq',t('20 iş günü; yenilənmədən 3 gün əvvəl xatırladırıq')],['Ləğv',t('Cərimə yoxdur; qalan günlərin dəyəri')+' '+(OW.get('refund')||'')]];
 return ['nutrition',`${M.back('#abuneb','Abunə')}<header><p class="ey">${t('Abunə')} ${badge('B')}</p><h1 class="h1">${t('Bu abunə necə qurulub?')}</h1></header>
  <section class="card"><ol class="ab5ol"><li><b>${t('Bir məhsul')}</b> — ${t('KAHI Balans menyusu. Ayrı «proqram» seçmirsən.')}</li>
   <li><b>${t('Baza')}</b> — ${t('gündə neçə öyün və müddət qiyməti müəyyən edir. Porsiya pilləsi qiyməti dəyişmir.')}</li>
   <li><b>${t('Əlavələr')}</b> — ${t('mütəxəssis müşayiəti və ailə üzvü ayrıca sətirdə görünür; qiyməti olmayan əlavə ödənişə düşmür.')}</li></ol></section>
  <section class="card"><b class="h2">${t('Dürüst qeydlər')}</b><ul class="ab5ul"><li>${t('Yüngül, Standart və Aktiv eyni KAHI menyusudur — porsiya və bəzi yeməklər dəyişir.')}</li>
   <li>${t('Mütəxəssis müşayiəti: ilk konsultasiya koordinatorla razılaşdırılır. Bu, tibbi xidmət deyil; ciddi vəziyyətdə həkiminlə məsləhətləş.')}</li>
   <li>${t('Endirim yoxdur. İlk aylıq abunəyə +1 bonus gün.')}</li></ul></section>
  <section class="card"><dl class="ab5dl">${r.filter(x=>x[1]).map(([k,v])=>`<dt>${E(t(k))}</dt><dd>${E(v)}</dd>`).join('')}</dl></section>`];}

/* ── marşrutlar */
R.abuneb=(b)=>{try{return b==='nece'?vHow():vConf();}catch(e){console.error('ab5',e);return ['nutrition',`${M.back('#nutrition-mk','Menyu')}<p class="note">${t('Abunə açılmadı')}</p>`];}};
const abO=R.abune;R.abune=(b,c)=>{if(onB()){return R.abuneb(b==='nece'?'nece':undefined);}return abO?abO(b,c):R.abuneb();};
/* köhnə #pk-… girişləri də B-yə */
const pkO=R.pk;if(pkO)R.pk=(b,c)=>onB()?R.abuneb():pkO(b,c);

/* Menyu giriş kartı */
const nO=R.nutrition;R.nutrition=(b,c)=>{const r=nO(b,c);try{if(onB()&&r&&typeof r[1]==='string'&&r[1].indexOf('class="e2en"')>=0){
  r[1]=r[1].replace(/(<button class="e2eb" data-go=")#abune(")/,'$1#abuneb$2')
   .replace(/(<span class="e2et"><i>)([^<]*)(<\/i>)/,'$1$2 · '+E(t('Model B'))+'$3')
   .replace(/(<span class="e2et">[\s\S]*?<small>)[^<]*(<\/small>)/,'$1'+E(t('Bir abunə: öyün sayı, müddət, əlavələr'))+'$2');}}catch(e){console.error('ab5 nut',e);}return r;};

/* Alış ekranlarında nişan + geri düyməsi */
const sO=R.sub;R.sub=(b,c)=>{const r=sO(b,c);try{const v=cust()?VAR():'';if(v&&r&&typeof r[1]==='string'){let h=r[1];
  if(h.indexOf('ab5bd')<0)h=h.replace(/(<header[^>]*>[\s\S]*?<p class="ey">)([\s\S]*?)(<\/p>)/,(m0,a,x,z)=>a+x+' '+badge(v)+z);
  if(h.indexOf('ab5bd')<0)h=h.replace(/(<header[^>]*>)/,'$1<p class="ey">'+badge(v)+'</p>');
  if(v==='B'&&(!b||b==='start')&&!subOn())h=h.replace(/(<button class="back[^"]*" data-go=")#abune[^"]*(")/,'$1#abuneb$2');
  r[1]=h;}}catch(e){console.error('ab5 sub',e);}return r;};

/* alış: A ilə eyni vəziyyət forması */
A.ab5k=(a,v)=>{if(!KN[v])return;upd(()=>{BS().k=v;});};
A.ab5t=(a,v)=>{if(!TN[v]||(v==='1400'&&pregBf()))return;upd(()=>{BS().tier=v;});};
A.ab5d=(a,v)=>upd(()=>{BS().d=+v===5?5:20;});
A.ab5sp=()=>{if(needsDoc())return;upd(()=>{const b=BS();b.spec=!b.spec;});};
A.ab5sn=()=>upd(()=>{const b=BS();b.snack=!b.snack;b.snackAt=b.snack?new Date().toISOString():null;});
A.ab5fam=()=>{try{if(A.fm20from){A.fm20from({dataset:{}},'#abuneb');return;}}catch(e){}go('#family');};
A.ab5go=()=>{const b=BS();const c=calc();if(c.block||c.tbd||subOn())return;
 const u=ui();const sd=u.subd=u.subd||{};const e2=u.e2=u.e2||{};e2.k=e2.k||{};e2.d=e2.d||{};e2.q=e2.q||{};
 let id;if(c.spec)id='drnorish';else{e2.tier=b.tier;id=b.tier==='1700'?'std':'gofit';}
 if(!c.spec)e2.tier=b.tier;e2.k[id]=b.k;e2.d[id]=b.d;
 sd.prog=id;sd.kind=b.k;sd.days=b.d;sd.e2=c.spec?'mutexessis':'balans';sd.abv='B';save();go('#sub-start');};
const payO=A.subpay;if(payO)A.subpay=function(){const was=subOn();const res=payO.apply(this,arguments);
 try{const s=S().sub;if(!was&&subOn()&&s&&((ui().subd||{}).abv==='B')&&onB()){s.abv='B';save();}}catch(e){}return res;};
/* #family → geri #abuneb */
const fO=R.family;if(fO)R.family=function(){const r=fO.apply(this,arguments);try{if(((ui().fam20)||{}).from==='#abuneb'&&r&&typeof r[1]==='string')r[1]=r[1].replace(/(<button class="back" data-go="#abuneb">[\s\S]*?)Seçimlərim/,'$1'+E(t('Abunə')));}catch(e){}return r;};

/* ── Demo və test alətləri: model açarı */
A.ab5var=(a,v)=>{if(v!=='A'&&v!=='B')return;lsSet(v);save();try{M.render(true);}catch(e){}try{M.toast(v==='B'?'Model B aktivdir — Menyuda bax':'Model A aktivdir — Menyuda bax');}catch(e){}};
function dtCard(){const v=VAR()||'A';const own=!cust();
 const o=(k,ttl,d)=>`<button type="button" role="radio" class="dt242o${v===k?' on':''}" data-act="ab5var" data-v="${k}" aria-checked="${v===k}"><b>${E(t(ttl))}</b><small>${E(t(d))}</small></button>`;
 return `<section class="card dt242c ab5dt" aria-labelledby="ab5dth"><h2 class="h2" id="ab5dth">${t('Abunə modeli (müqayisə üçün)')}</h2>
  <small class="muted">${t('Eyni məhsul və qiymətlər, iki fərqli seçim yolu. Yalnız bu cihazda.')}</small>
  <div class="dt242g" role="radiogroup" aria-label="${E(t('Abunə modeli'))}">${o('A','Model A — iki yol','KAHI Balans və ya DrNourish kartı, sonra konfiqurasiya (tövsiyə olunan)')}${o('B','Model B — bir abunə + əlavələr','Bir ekranda öyün sayı, porsiya, müddət; mütəxəssis və ailə üzvü — əlavə')}</div>
  ${own?`<small class="ab5w">${t('Model B yalnız müştəri rejimində işləyir.')}</small>`:''}
  <button type="button" class="lnk dt242l" data-go="#nutrition-mk">${t('Menyuda bax')} ${sv('chev',14)}</button></section>`;}
const dO=R.demotest;if(dO)R.demotest=function(){const r=dO.apply(this,arguments);try{if(r&&typeof r[1]==='string'&&r[1].indexOf('ab5dt')<0){const i=r[1].indexOf('<section class="card dt242c" aria-labelledby="dt242h4"');
  r[1]=i>=0?r[1].slice(0,i)+dtCard()+r[1].slice(i):r[1].replace(/(<\/div>)(\s*)$/,dtCard()+'$1$2');}}catch(e){console.error('ab5 dt',e);}return r;};

/* ── Üslub */
(function(){if(document.getElementById('ab5css'))return;const st=document.createElement('style');st.id='ab5css';st.textContent=`
.ab5bd{display:inline-block;vertical-align:middle;margin-left:6px;padding:2px 8px;border-radius:999px;background:#5B2A86;color:#fff;font-size:11px;font-weight:700;letter-spacing:.04em;text-transform:none}
.ab5bd.a{background:#195435}
.ab5s{display:grid;gap:8px}.ab5hd{display:flex;align-items:center;gap:8px}
.ab5n{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--g,#195435);color:#fff;font-weight:700;font-size:13px;flex:none}
.ab5g{display:grid;gap:8px}
.ab5o{display:flex;align-items:center;gap:10px;width:100%;min-height:56px;text-align:left;padding:10px 12px;border-radius:16px;border:1.5px solid var(--line,rgba(0,0,0,.14));background:#fff;color:inherit;font:inherit;cursor:pointer;box-sizing:border-box}
.ab5o .t{flex:1;min-width:0;display:grid;gap:2px}.ab5o .t small{color:var(--mu,#5d5559);font-size:12.5px;line-height:1.35}
.ab5o.on{border-color:#195435;background:#eef6f0;box-shadow:inset 0 0 0 1px #195435}
.ab5o[disabled]{opacity:.55;cursor:not-allowed}.ab5o.off{background:#faf8f4}
.ab5o:focus-visible,.ab5fb:focus-visible{outline:3px solid #195435;outline-offset:2px}
.ab5r{width:20px;height:20px;border-radius:50%;border:2px solid #8a8287;flex:none;box-sizing:border-box}.ab5o.on .ab5r{border:6px solid #195435}
.ab5x{width:22px;height:22px;border-radius:6px;border:2px solid #8a8287;display:grid;place-items:center;flex:none;color:#fff;box-sizing:border-box}.ab5c.on .ab5x{background:#195435;border-color:#195435}
.ab5f .ab5x{border:0;color:#195435}.ab5f{cursor:default}.ab5fb{justify-self:start;margin-top:4px;min-height:44px}
.ab5p{display:grid;justify-items:end;text-align:right;flex:none;max-width:34%;font-size:12.5px;color:var(--mu,#5d5559)}.ab5p b{font-size:15px;color:#1d1a1c}.ab5p small{font-size:11.5px}
.ab5w{display:block;background:#fff4e0;border-radius:12px;padding:8px 10px;color:#6b4300;font-size:13px;line-height:1.4;margin:0}
.ab5sum{display:grid;gap:8px}
.ab5bar{position:sticky;bottom:calc(var(--s233tb,96px) + 8px);z-index:6;display:flex;align-items:center;gap:10px;background:#fff;border-radius:16px;padding:10px 12px;box-shadow:0 -4px 18px rgba(29,36,32,.14);border:1px solid var(--line,rgba(0,0,0,.08))}
.ab5bt2{flex:1;min-width:0;display:grid}.ab5bt2 small{font-size:11.5px;color:var(--mu,#5d5559)}.ab5bt2 b{font-size:18px}.ab5cta{flex:none;min-height:48px;display:inline-flex;align-items:center;gap:4px;padding:0 18px}
.ab5l{display:grid;gap:4px;font-size:14px}.ab5l .row{gap:8px}.ab5l .row span:last-child{text-align:right}
.ab5tot{border-top:1px solid var(--line,rgba(0,0,0,.1));padding-top:6px;font-size:16px}.ab5ok{color:#1E5B33;font-weight:600}
.ab5bt{gap:8px;flex-wrap:wrap}.ab5bt .btn{min-height:44px}
.ab5lk{min-height:44px;display:inline-flex;align-items:center;gap:4px;color:#195435;font-weight:700}
.ab5one{display:grid;gap:6px}.ab5one .li{width:100%}.ab5act{width:100%}
.ab5ol,.ab5ul{margin:0;padding-left:20px;display:grid;gap:6px;font-size:14px;line-height:1.45}
.ab5dl{display:grid;grid-template-columns:auto 1fr;gap:6px 10px;margin:0;font-size:13px}.ab5dl dt{color:var(--mu,#5d5559);font-weight:600}.ab5dl dd{margin:0}
`;document.head.appendChild(st);})();
M.AB245={variant:VAR,on:onB,calc};
})();
