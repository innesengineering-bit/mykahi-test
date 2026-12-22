/* MyKAHI V3.1 · Məhsul maketi — PROMPT_V3_1.md.
   V3 modullarının üzərinə: köhnə myKAHI Ana səhifə dizaynı, qida piramidası, hesab (telefon → SMS → razılıq → həkim kodu),
   aylıq abunə (seç → çatdırılma → ödəniş → aktiv), sifariş statusu, bildirişlər, Sağlamlıq Alyansı, «7 gündə şəkəri azalt».
   Real sifariş, ödəniş, SMS və bildiriş YOXDUR — hamısı maket vəziyyətidir. Təsdiqlənməmiş dəyərlər «[təsdiqlənməyib]». */
(function(){
'use strict';
const M=window.MK;const {C,BYID,t,E,money,num,TODAY,addDays,isoDow,fdate,sv,note,back,bar,ring,est,go,upd,toast}=M;
const S=()=>M.ST;const P=()=>M.ST.profile;
const TBD=`<span class="tbd">[${t('təsdiqlənməyib')}]</span>`;
/* ── əlavə vəziyyət (köhnə yaddaşla uyğun) */
function X(){const s=S();
 s.acct=s.acct||{phone:'',verified:false,consent:null,doctor:''};
 s.sub=s.sub||{status:'none'};s.notifs=s.notifs||[];s.nset=s.nset||{menu:true,habit:false};s.addrs=s.addrs||[];
 s.ui.auth=s.ui.auth||{};s.ui.subd=s.ui.subd||{};return s;}
const loggedIn=()=>{const a=X().acct;return a.verified&&a.consent;};
function notify(tt,sub,kind){X().notifs.unshift({id:'n'+Date.now()+Math.random().toString(36).slice(2,5),at:TODAY(),t:tt,s:sub,k:kind||'info',read:false});X().notifs=X().notifs.slice(0,30);}
function needAuth(ret){if(loggedIn())return false;X().after=ret;X().gate={back:location.hash||'#home',to:ret};M.save();toast('Davam etmək üçün hesabına daxil ol');go('#auth-phone');return true;}
const WD=['B','B.e','Ç.a','Ç','C.a','C','Ş'];
const nextWorkdays=n=>{const out=[];let k=addDays(TODAY(),1);while(out.length<n){if(window.kahiWD?window.kahiWD(k):isoDow(k)<=5)out.push(k);k=addDays(k,1);}return out;};
const shortDate=k=>{const d=new Date(k+'T12:00:00');return WD[d.getDay()]+', '+d.getDate()+' '+['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'][d.getMonth()];};
function workdaysBetween(a,b){let n=0;let k=a;while(k<=b){if(window.kahiWD?window.kahiWD(k):isoDow(k)<=5)n++;k=addDays(k,1);}return n;}
function subDay(){const s=X().sub;if(s.status==='none'||!s.start)return 0;if(TODAY()<s.start)return 0;return Math.min(X().sub.days||20,workdaysBetween(s.start,TODAY())-(s.skips||[]).filter(k=>k<=TODAY()).length);}

/* ═════ Qida piramidası ═════ */
M.pyramid=c=>pyramid(c);
const LAYERS=[['c','Karbohidrat','#C9D27A'],['p','Protein','#2E6B3A'],['f','Yağ','#E0A54A']];
function pyrData(){const n=M.nutritionToday();const eaten=n.ms.filter(m=>n.e.includes(m.key));
 return LAYERS.map(([k,l,col])=>{const tot=n.ms.reduce((a,m)=>a+(m[k]||0),0);const got=eaten.reduce((a,m)=>a+(m[k]||0),0);
  return {k,l,col,tot,got,pct:tot?Math.min(1,got/tot):0,from:eaten.filter(m=>m[k]>0).map(m=>m.dish)};});}
/* V3.1.3 · Ana səhifə: heç nə qeyd olunmayıbsa boş piramida əvəzinə yığcam zolaqlar */
function pyrEmpty(L,onPlan){return `<section class="card pyr pyr0"><div class="row sp"><b class="h2">${t('Qida piramidam')}</b><small class="muted">${t('bu gün')}</small></div>
  <div class="pyb">${L.map(x=>`<span class="pyc"><small>${t(x.l)}</small><span class="trk"><i style="background:${x.col};width:0"></i></span><b>0 / ${Math.round(x.tot)} q</b></span>`).join('')}</div>
  ${onPlan?`<small class="muted">${t('Aşağıda öyünü «Qeyd et» ilə işarələ — piramida dolmağa başlayacaq.')}</small>`:`<button class="lnk sm fit" data-go="#nutrition-plan">${t('İlk öyünü «Yedim» qeyd et — piramida dolmağa başlayacaq')} ${sv('chev',14)}</button>`}</section>`;}
function pyramid(compact){if(!M.goal())return '';const L=pyrData();if(L.every(x=>x.got<=0))return pyrEmpty(L,!compact);const W=300,H=compact?120:200,lh=H/3;const sel=S().ui.pyr;
 /* hər qat trapesiya: əsas aşağıda (karbohidrat), uc yuxarıda */
 const shapes=L.map((x,i)=>{const yb=H-i*lh,yt=yb-lh+3;const wb=W*(1-i/3),wt=W*(1-(i+1)/3);const xb=(W-wb)/2,xt=(W-wt)/2;
  const poly=(f)=>{const xr=xb+wb*f,xtr=xt+wt*f;return `${xb},${yb} ${xr},${yb} ${xtr},${yt} ${xt},${yt}`;};
  return `<polygon points="${poly(1)}" fill="#E7E2D6"/>${x.pct>0?`<polygon points="${poly(x.pct)}" fill="${x.col}"/>`:''}`;}).join('');
 const legend=L.map(x=>`<button class="pyl${sel===x.k?' on':''}" data-act="pyr" data-v="${x.k}" aria-pressed="${sel===x.k}"><i style="background:${x.col}"></i><span class="grow">${t(x.l)}</span><b>${Math.round(x.got)} / ${Math.round(x.tot)} q</b><small class="muted">${Math.round(x.pct*100)}%</small></button>`).join('');
 const cur=L.find(x=>x.k===sel);
 return `<section class="card pyr${compact?' pyrc':''}"><div class="row sp"><b class="h2">${t('Qida piramidam')}</b><small class="muted">${t('bu gün')}</small></div>
  <div class="pyrw"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${E(t('Qida piramidam: bu gün yeyilən hissə hədəfə nisbətdə'))}">${shapes}</svg></div>
  <div class="list">${legend}</div>
  ${cur?`<small class="muted">${E(t(cur.l))}: ${cur.from.length?E(cur.from.join(', ')):t('hələ heç bir öyün qeyd olunmayıb')}</small>`:''}
  <small class="muted">${t('Rəngli hissə — «Yedim» qeyd etdiyin öyünlər, boz — planda qalan. Hədəf bugünkü plandır (təxmini).')}</small></section>`;}
M.ACT.pyr=(a,v)=>upd(()=>{S().ui.pyr=S().ui.pyr===v?null:v;});

/* ═════ Ana səhifə — köhnə myKAHI dizaynı ═════ */
const DOCS=M.DOCS=[['EH','Dr. Emil Hidayətli','Həkim-dietoloq · KAHI elmi rəhbəri'],['TZ','Dr. Tutu Zeynalova','Həkim-dietoloq'],['NN','Dr. Nərmin Novruzova','Piylənmənin müalicəsi üzrə mütəxəssis, qastroenteroloq']];
function greet(){const h=new Date().getHours();return h<12?'Sabahın xeyir':h<18?'Günortan xeyir':'Axşamın xeyir';}
function subCard(){const s=X().sub;
 if(s.status==='active'||s.status==='paused'){const d=subDay();return `<button class="card flat li subc" data-go="#sub-active"><span class="ic">${sv('cal',20)}</span><span class="t"><b>${t('Abunəm')} · ${s.status==='paused'?t('fasilədə'):d+' / '+(s.days||20)+' '+t('gün')}</b><small class="muted">${s.status==='paused'?t('Davam etdirmək üçün toxun'):t('Sabahkı menyu və çatdırılma')}</small></span><span class="chev">${sv('chev',16)}</span></button>`;}
 return `<section class="card subc"><div class="row sp"><b class="h2">${t('Aylıq qidalanma abunəsi')}</b><span class="pill s">${t('3 öyün × 20 gün')}</span></div><small class="muted">${t('Planına uyğun yeməklər hər iş günü KAHI mətbəxindən — ofisə və ya evə.')}</small><button class="btn sm" data-go="#sub-start">${t('Abunəyə bax')}</button></section>`;}
/* V3.1.3 · Ana səhifədə abunə — bir sətir (aktiv abunə kartı dəyişmir) */
function subHome(){const s=X().sub;if(s.status==='active'||s.status==='paused')return subCard();
 return `<button class="card flat li subc sub313" data-go="#sub-start"><span class="ic">${sv('cal',20)}</span><span class="t"><b>${t('Aylıq qidalanma abunəsi')}</b><small class="muted">${t('3 öyün × 20 gün')} · ${t('planına uyğun, ofisə və ya evə')}</small></span><span class="lnk">${t('Bax')} ${sv('chev',14)}</span></button>`;}
function vHome(){const P0=P();const has=!!M.goal();const unread=X().notifs.filter(n=>!n.read).length;
 const top=`<header class="top31"><span class="brand"><img src="assets/img/a-3771da14b8.png" alt="KAHI — Diaqnozdan süfrəyə"><small>${t('Daha sağlam gələcək üçün')}</small></span>
  <span class="row"><button class="icb" data-go="#nutrition-kitchen" aria-label="${E(t('Axtar'))}">${sv('search',20)}</button><button class="icb" data-go="#notif" aria-label="${E(t('Bildirişlər'))}${unread?' — '+unread+' '+E(t('yeni')):''}">${sv('bell',20)}${unread?`<span class="dot"></span>`:''}</button></span></header>`;
 /* V3.1.3 · 1-ci ekran: tanıtım plan qurulandan sonra bir sətirə enir; yeni istifadəçidə «Planımı yarat» ilə bir kartdadır */
 const cmIco=`<svg viewBox="0 0 64 40" width="30" height="19" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 22h12l4-8 6 16 4-8h6"/><circle cx="48" cy="20" r="12"/><path d="m43 20 4 4 7-8"/></svg>`;
 const hero=has?'':`<section class="card g hero hero313"><p class="ey lime">${t('KAHI yanaşması')} · <span lang="en">Culinary Medicine</span></p><b class="h2 big2">${t('Fərdi qidalanma planın 3 dəqiqəyə hazırdır')}</b>
  <small>${t('Elmi əsaslı qidalanma, tibbi yanaşma və mütəxəssis dəstəyi — bir platformada.')}</small>
  <ol class="hsteps"><li>${t('Məqsəd və ölçülər')}</li><li>${t('Gündəlik istiqamət')}</li><li>${t('Hər öyün: KAHI-dan al və ya evdə hazırla')}</li></ol>
  <button class="btn w full" data-go="#nutrition-goal">${t('Planımı yarat')}</button><button class="lnk inv sm fit" data-go="#how">${t('Necə işləyir?')} ${sv('chev',14)}</button></section>`;
 const cmRow=has?`<button class="card flat li cm313" data-go="#how"><span class="ic">${cmIco}</span><span class="t"><small class="ey">${t('KAHI yanaşması')}</small><b><span lang="en">Culinary Medicine</span> · ${t('Diaqnozdan Süfrəyə')}</b></span><span class="chev">${sv('chev',16)}</span></button>`:'';
 const h=M.habits(TODAY());
 const today=has?(()=>{const pr=[];const n=M.nutritionToday();const nm=n.ms.find(x=>!n.e.includes(x.key));
   pr.push(['bowl',nm?`${t('Növbəti öyün')}: ${nm.slot}`:t('Bugünkü öyünlər qeyd olunub'),nm?`${nm.dish} · ${nm.kcal} ${t('kkal')}`:t('Sabahın planına bax'),'#nutrition-plan']);
   const l=M.logOf(TODAY())||{};pr.push(['drop',`${t('Su')}: ${l.water||0} / ${P0.water} ${t('stəkan')}`,t('Bir toxunuşla qeyd et'),'#compass-today']);
   pr.push(['trend',`${t('Bu həftə')}: ${M.cmp.weekAvg()}% ${t('vərdiş icrası')}`,t('xülasə və düzəliş'),'#compass-week']);
   return `<section class="card g"><div class="row sp"><span><b class="h2">${t('Bugünkü 3 prioritet')}</b></span>${ring(h.pct,t('Vərdiş tamamlanması'))}</div>
   <div class="list">${pr.map(p=>`<button class="li inv" data-go="${p[3]}"><span class="ic inv">${sv(p[0],20)}</span><span class="t"><b>${E(p[1])}</b><small>${E(p[2])}</small></span><span class="chev">${sv('chev',16)}</span></button>`).join('')}</div></section>`;})():'';
 const tiles=`<section class="card"><b class="h2">${t('Sağlamlığın sənin seçiminlə başlayır')}</b><div class="tiles t313">
  ${[...(has?[['heart','Vərdişlər','Bugünkü qeydlər','#compass-today'],['team','Mütəxəssisim','Analiz və menyu','#nd'],['trend','Nəticələrim','Son 90 gün','#results']]:[['pot','Sağlam Mətbəx','133 yemək','#nutrition-kitchen'],['heart','Vərdişlər','Öz ritmini yarat','#compass-today'],['team','Mütəxəssis','Doğru dəstəyi tap','#compass-alliance']])].map(x=>`<button class="tile" data-go="${x[3]}">${sv(x[0],22)}<b>${t(x[1])}</b><small>${t(x[2])}</small></button>`).join('')}</div></section>`;
 /* «Qidalanma planını qur» kartı silindi (V3.1.3): plan çağırışı yalnız 1-ci ekrandadır */
 const cart=M.cartCount()?`<button class="card flat li" data-go="#nutrition-cart"><span class="ic w">${sv('cart',20)}</span><span class="t"><b>${t('Səbətdə')} ${M.cartCount()} ${t('məhsul')}</b><small>${money(M.cartTotal())} · ${t('sifarişi tamamla')}</small></span><span class="chev">${sv('chev',16)}</span></button>`:'';
 const docs=`<section><div class="row sp"><b class="h2">${t('KAHI tərəfdaş mütəxəssisləri')}</b><button class="lnk" data-go="#compass-alliance">${t('Bütün mütəxəssislər')} ${sv('chev',14)}</button></div>
  <div class="hscroll">${DOCS.map(d=>`<button class="doc" data-go="#compass-alliance"><span class="av">${d[0]}</span><b>${t(d[1])}</b><small>${t(d[2])}</small></button>`).join('')}</div></section>`;
 const ch=M.cmp.PROGS.sugar;const chs=S().progs.sugar;
 const chal=`<section class="card chal ch313"><div class="row sp"><span class="ey">KAHI çağırışları</span><span class="pill lime">${t('pulsuz')}</span></div><b class="big2">${t(ch.t)}</b><small>${t('Hər gün 1 KAHI yeməyi, 2 dəqiqəlik dərs və 1 vərdiş. Bir gün buraxmaq problem deyil.')}</small>
  <div class="chips">${[7,14,21,28].map(n=>`<button class="chip" data-act="chdays" data-v="${n}" aria-pressed="${(S().ui.chDays||7)===n}">${n} ${t('gün')}</button>`).join('')}</div>
  <div class="row wrap">${chs&&!chs.completed?`<button class="btn sm" data-go="#compass-program-sugar">${t('Gün')} ${M.cmp.progDay('sugar')} / ${ch.days} · ${t('davam et')}</button>`:`<button class="btn sm" data-act="chstart">${t('Pulsuz başla')} ${sv('chev',16)}</button>`}<button class="lnk" data-go="#compass-programs">${t('Bütün proqramlar')}</button></div></section>`;
 const quick=`<section><b class="h2">${t('Sürətli keçidlər')}</b><div class="quick31">${[['cal','Abunəm',X().sub.status==='none'?'#sub-start':'#sub-active'],['pkg','Sifarişlərim','#profile-orders'],['list','Alış siyahısı','#nutrition-shop'],['bell','Bildirişlər','#notif']].map(x=>`<button class="qk" data-go="${x[2]}">${sv(x[0],20)}<span>${t(x[1])}</span></button>`).join('')}</div></section>`;
 const kitchen=`<button class="card flat li" data-go="#nutrition-kitchen"><span class="ic o">${sv('pot',20)}</span><span class="t"><b>${t('Sağlam Mətbəx')}</b><small class="muted">${t('KAHI ilə sağlam qidalanmanın dadı — 133 yemək')}</small></span><span class="lnk">${t('Menyuya bax')} ${sv('chev',14)}</span></button>`;
 const brands=`<section class="card" data-k="brands"><div class="row"><span class="ic">${sv('leaf',20)}</span><span class="t"><b>${t('KAHI brendləri')}</b><small class="muted">${t('Etibarlı məhsullar, daha sağlam həyat')}</small></span></div><div class="tiles">${[['GoFitt','Forma və enerji'],['HomeStyle','Ev yeməkləri'],['DrNourish','Həkim nəzarətli qidalanma']].map(b=>`<span class="tile st"><b>${b[0]}</b><small>${t(b[1])}</small></span>`).join('')}</div></section>`;
 const acad=`<button class="card li acad acad313" data-go="#academy"><span class="ic inv">${sv('book',20)}</span><span class="t"><b>Academy &amp; Club</b><small>${t('Təhsil, ekspert proqramları və icma')}</small></span><span class="pill">${t('Nümunə')}</span></button>`;
 const greetL=`<section class="greet313"><p class="ey">${E(fdate(TODAY()))}</p><h2 class="h2">${E(t(greet()))}, ${P0.name?E(P0.name):t('dostum')}!</h2></section>`;
 /* V3.1.3c · alt hissə: sürətli keçidlər abunədən sonra, tədbir (m5 «<!--ev-->» yerinə qoyur) mütəxəssislərdən sonra; ayrıca «Sağlam Mətbəx» sətri çıxarıldı (kafel + axtarış + Qidalanma tabı) */
 return top+greetL+journeyMini()+hero+today+cart+adjCard()+cmRow+(has?pyramid(true):'')+tiles+subHome()+quick+docs+'<!--ev-->'+chal+brands+acad+note(t('Maket: sifarişlər mətbəxə göndərilmir, ödəniş alınmır, SMS göndərilmir. Məlumat yalnız bu cihazda saxlanılır.'));}
function adjCard(){if(!M.goal())return '';const la=M.cmp.lastAdj();
 if(la)return `<section class="card flat row"><span class="ic">${sv('check',20)}</span><span class="t grow"><b>${t('Həftəlik düzəliş tətbiq edildi')}</b><small class="muted">${E(la.t)}</small></span><button class="lnk" data-go="#compass-week">${t('Bax')} ${sv('chev',14)}</button></section>`;
 const s=M.cmp.summary();if(S().sugSeen===M.cmp.weekId()+':'+s.sug.id)return '';
 return `<button class="card flat sug li" data-go="#compass-week"><span class="ic w">${sv('trend',20)}</span><span class="t"><b>${t('Həftəlik xülasə hazırdır — 1 düzəliş təklifi')}</b><small>${E(s.sug.t)}</small></span><span class="chev">${sv('chev',16)}</span></button>`;}
function journey(){const n=M.goal();const ap=M.cmp.activeProg();const la=M.cmp.lastAdj();const gd=M.cmp.goodDays();
 const S0=[['Qidalanma',n?`${t('Plan aktivdir')} · ${M.tier()}`:t('plan yarat'),!!n,n?'#nutrition-plan':'#nutrition-goal'],['Süfrə',X().sub.status!=='none'?t('abunə aktivdir'):t('KAHI-dan al'),X().sub.status!=='none'||S().orders.length>0,X().sub.status!=='none'?'#sub-active':'#sub-start'],['Vərdişlər',`${gd}/7 ${t('gün')}`,gd>=4,'#compass-today'],['Düzəliş',la?t('tətbiq edildi'):t('həftəlik'),!!la,'#compass-week']];
 const cur=S0.findIndex(s=>!s[2]);
 return `<section class="card"><div class="row sp"><b class="h2">${t('myKAHI yolun')}</b><small class="muted">${cur<0?t('bütün mərhələlər aktivdir'):t('sən buradasan')+': '+t(S0[cur][0])}</small></div>
  <div class="journey">${S0.map((s,i)=>`<button class="jstep${s[2]?' ok':''}${i===cur?' cur':''}" data-go="${s[3]}"${i===cur?' aria-current="step"':''}><span class="n">${s[2]?sv('check',14):i+1}</span><span>${E(t(s[0]))}</span><small>${E(s[1])}</small></button>`).join('')}</div>
  <small class="muted">${t('Diaqnozdan Süfrəyə: plan → süfrə → vərdiş → düzəliş. Statuslar sənin qeydlərindən hesablanır.')}</small></section>`;}
/* V3.1.3 · Yığcam «myKAHI yolun»: 4 nöqtəli xətt, salamın altında */
function journeyMini(){const n=M.goal();const la=M.cmp.lastAdj();const gd=M.cmp.goodDays();const sub=X().sub.status!=='none';
 const S0=[['Plan',n?'#nutrition-plan':'#nutrition-goal',!!n],['Süfrə',sub?'#sub-active':'#sub-start',sub||S().orders.length>0],['Vərdiş','#compass-today',gd>=4],['Düzəliş','#compass-week',!!la]];
 const cur=S0.findIndex(s=>!s[2]);const done=S0.filter(s=>s[2]).length;
 return `<section class="jmini" aria-label="${E(t('myKAHI yolun'))}"><div class="row sp"><b>${t('myKAHI yolun')}</b><small class="muted">${cur<0?t('bütün mərhələlər aktivdir'):t('sən buradasan')+': '+t(S0[cur][0])} · ${done}/4</small></div>
  <ol class="jline">${S0.map((s,i)=>`<li><button class="jdot${s[2]?' ok':''}${i===cur?' cur':''}" data-go="${s[1]}"${i===cur?' aria-current="step"':''} aria-label="${E(t(s[0]))}${s[2]?' — '+E(t('tamamdır')):''}"><span class="n">${s[2]?sv('check',12):i+1}</span><span class="l">${E(t(s[0]))}</span></button></li>`).join('')}</ol></section>`;}
function vHow(){return `${back('#home','Ana səhifə')}<header><p class="ey">${t('KAHI yanaşması')}</p><h1 class="h1">${t('Diaqnozdan Süfrəyə')}</h1><p class="lead">${t('Culinary Medicine: elmi qidalanmanı hər gün süfrənə gətirən yanaşma.')}</p></header>
 <div class="dishes">${[['target','Anla','Məqsədin, ölçülərin və məhdudiyyətlərin — təxmini gündəlik ehtiyac.','#nutrition-goal'],['cal','Planla','KAHI-nın 7 günlük şablonundan sənə uyğun plan.','#nutrition-plan'],['bowl','Süfrə','Hər öyün: KAHI-dan al, abunə ol və ya evdə hazırla.','#sub-start'],['compass','Dəstək','Kompasım, proqramlar və mütəxəssislər.','#compass']].map((x,i)=>`<button class="card flat li" data-go="${x[3]}"><span class="ic">${sv(x[0],20)}</span><span class="t"><b>${i+1}. ${t(x[1])}</b><small class="muted">${t(x[2])}</small></span><span class="chev">${sv('chev',16)}</span></button>`).join('')}</div>
 ${note(t('Ümumi qidalanma tövsiyəsidir; diaqnoz və müalicə həkimdədir.'))}`;}
M.ACT.chdays=(a,v)=>upd(()=>{S().ui.chDays=+v;});
M.ACT.chstart=()=>{const d=S().ui.chDays||7;M.cmp.PROGS.sugar.days=d;upd(()=>{S().progs.sugar={start:TODAY(),done:{},shift:0,days:d};notify('Çağırış başladı',M.cmp.PROGS.sugar.t+' · '+d+' gün','habit');},'Çağırış başladı');go('#compass-program-sugar');};

/* «7 gündə şəkəri azalt» proqramı */
M.cmp.PROGS.sugar={t:'7 gündə şəkəri azalt',days:7,goal:'Gizli şəkəri azaltmaq: hər gün 1 KAHI yeməyi, 2 dəqiqəlik dərs və 1 vərdiş',ic:'leaf',
 acts:['Şirin içkini su ilə əvəz et','Plan öyünlərindən birini KAHI-dan ye','2 dəqiqəlik dərs: etiketdə gizli şəkəri tanı'],
 auto:[l=>(l.water||0)>=S().profile.water,null,null]};
(()=>{const s=S().progs&&S().progs.sugar;if(s&&s.days)M.cmp.PROGS.sugar.days=s.days;})();

/* ═════ Hesab: telefon → SMS → razılıq → həkim kodu ═════ */
const step=(n,tot)=>`<p class="ey">${t('Addım')} ${n} / ${tot}</p>`;
function vAuth(b){const A=X().acct;const u=X().ui.auth;
 if(b==='otp')return `${back('#auth-phone','Nömrəni dəyiş')}<header>${step(2,3)}<h1 class="h1">${t('Kodu daxil et')}</h1><p class="lead">${t('6 rəqəmli kod')} +994 ${E(A.phone.slice(0,2))} ••• •• ${E(A.phone.slice(-2))} ${t('nömrəsinə göndərildi.')}</p></header>
  <section class="card"><label class="f">${t('Təsdiq kodu')}<input id="otp" type="text" inputmode="numeric" autocomplete="one-time-code" maxlength="6" placeholder="••••••" class="otp" data-enter='[data-act="otpok"]'></label>
  <p class="err" role="alert">${u.err?E(t(u.err)):''}</p><button class="btn full" data-act="otpok">${t('Təsdiqlə')}</button>
  <div class="row sp"><small class="muted">${t('Kod gəlmədi?')}</small><button class="lnk" data-act="otpre">${t('Yenidən göndər')}</button></div></section>
  ${note(t('Maket: SMS göndərilmir — istənilən 6 rəqəm qəbul olunur. Real versiyada 5 səhvdən sonra 10 dəqiqə gözləmə.'))}`;
 if(b==='consent'){const c=u.c||{terms:false,age:false,health:false,notif:false};const ck=(k,l,req)=>`<button class="chk wide" data-act="cons" data-v="${k}" aria-pressed="${!!c[k]}"><span class="bx">${c[k]?sv('check',12):''}</span><span class="grow">${l}</span><span class="pill ${req?'w':'ok'}">${t(req?'məcburi':'istəyə görə')}</span></button>`;const ok=c.terms&&c.age&&c.health;
  return `${back('#auth-otp')}<header>${step(3,3)}<h1 class="h1">${t('Məlumatların necə istifadə olunur')}</h1><p class="lead">${t('Hər birini ayrıca seçirsən. Sonradan Profildə dəyişə bilərsən.')}</p></header>
  <section class="card">${ck('terms',t('İstifadə şərtləri və Məxfilik siyasəti ilə razıyam'),true)}${ck('age',t('18 yaşım tamamdır'),true)}${ck('health',t('Ölçülərim, allergiyalarım və gündəlik qeydlərim planımı fərdiləşdirmək üçün istifadə olunsun'),true)}${ck('notif',t('Sifariş, menyu və vərdiş xatırlatmaları (bildirişlər)'),false)}</section>
  ${note(t('Maketdə sağlamlıq məlumatın yalnız bu telefonda saxlanılır (şifrələnmir), heç kimə verilmir (mütəxəssisə yalnız hər dəfə ayrıca razılığınla) və reklam üçün istifadə olunmur. FoodScan fotosu təhlil üçün ABŞ serverinə göndərilir. İstənilən vaxt «Hesabımı sil».'))}
  <button class="btn full" data-act="consok" ${ok?'':'disabled'}>${t('Razıyam, davam et')}</button>`;}
 if(b==='doctor')return `${back('#auth-consent')}<header><p class="ey">${t('İstəyə görə')}</p><h1 class="h1">${t('Səni həkim və ya dietoloq yönləndirib?')}</h1><p class="lead">${t('Həkimin verdiyi kodu yaz — hesabın onunla əlaqələnsin.')}</p></header>
  <section class="card"><label class="f">${t('Həkim kodu')}<input id="dk" type="text" autocomplete="off" placeholder="${E(t('məs.'))} ND-4821" maxlength="12" data-enter='[data-act="docok"]'></label><p class="err" role="alert">${u.err?E(t(u.err)):''}</p><button class="btn full" data-act="docok">${t('Qoşul')}</button></section>
  ${note(t('Kod yalnız səni həkiminə bağlayır; sağlamlıq məlumatın avtomatik paylaşılmır. Həkimin planı tətbiqə sonrakı versiyada gələcək.'))}
  <button class="btn o full" data-act="docskip">${t('Kodum yoxdur — keç')}</button>`;
 const gt=X().gate&&X().gate.to===X().after?X().gate:null;/* V3.1.42c — ödəniş/sifariş qapısı: geri — gəldiyi addıma, girişdən sonra qaldığı yerə */
 return `${gt?back(gt.back,'Geri'):back('#home','Ana səhifə')}<header>${step(1,3)}<h1 class="h1">${t('Hesabına daxil ol')}</h1><p class="lead">${gt?t('Ödənişdən əvvəl nömrəni təsdiqlə — sifariş və abunə sənin adına yazılır. Sonra qaldığın addıma qayıdırsan.'):t('Planın, sifarişlərin və abunən bütün cihazlarda yadda qalsın.')}</p></header>
 <section class="card"><label class="f">${t('Telefon nömrən')}<span class="row"><span class="pref">+994</span><input id="tel" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="50 312 48 96" value="${E(A.phone)}" data-enter='[data-act="telok"]'></span></label>
 <p class="err" role="alert">${u.err?E(t(u.err)):''}</p><button class="btn full" data-act="telok">${t('SMS kodu göndər')}</button><small class="muted">${t('Nömrə yalnız giriş və sifariş əlaqəsi üçün istifadə olunur.')}</small></section>
 ${M.goal()?note(t('Qonaq kimi qurduğun plan hesabına köçürüləcək.')):''}
 ${gt?'':`<button class="btn o full" data-go="${E(X().after||'#home')}">${t('Qonaq kimi davam et')}</button>`}`;}
const A=M.ACT;
A.telok=()=>{const v=(document.getElementById('tel')||{}).value||'';const d=v.replace(/\D/g,'');const u=X().ui.auth;
 if(!/^(10|50|51|55|60|70|77|99)\d{7}$/.test(d)){u.err='Nömrəni 9 rəqəmlə yaz: məs. 50 312 48 96';M.save();M.render(true);return;}
 u.err='';X().acct.phone=d;M.save();toast('Kod göndərildi (maket)');go('#auth-otp');};
A.otpre=()=>toast('Kod yenidən göndərildi (maket)');
A.otpok=()=>{const v=((document.getElementById('otp')||{}).value||'').replace(/\D/g,'');const u=X().ui.auth;if(v.length!==6){u.err='Kod 6 rəqəmdən ibarətdir';M.save();M.render(true);return;}u.err='';X().acct.verified=true;u.c=u.c||{terms:false,age:false,health:false,notif:false};M.save();go('#auth-consent');};
A.cons=(a,v)=>upd(()=>{const c=X().ui.auth.c=X().ui.auth.c||{};c[v]=!c[v];});
A.consok=()=>{const c=X().ui.auth.c||{};if(!(c.terms&&c.age&&c.health))return;X().acct.consent=Object.assign({at:TODAY()},c);X().nset.menu=!!c.notif;X().nset.habit=!!c.notif;M.save();go('#auth-doctor');};
function finishAuth(){notify('Hesab yaradıldı','Planın və qeydlərin hesabına köçürüldü','info');const r=X().after||'#home';X().after=null;X().gate=null;M.save();toast('Xoş gəldin!');go(r);}
A.docok=()=>{const v=((document.getElementById('dk')||{}).value||'').trim().toUpperCase();const u=X().ui.auth;if(!/^[A-Z]{2}-?\d{3,6}$/.test(v)){u.err='Kod formatı: iki hərf və rəqəmlər (məs. ND-4821)';M.save();M.render(true);return;}u.err='';X().acct.doctor=v;finishAuth();};
A.docskip=()=>finishAuth();
A.logout=()=>upd(()=>{X().acct={phone:'',verified:false,consent:null,doctor:''};},'Hesabdan çıxdın — cihazdakı plan qalır');

/* ═════ Abunə ═════ */
function tomorrowKey(){return nextWorkdays(1)[0];}
function subMenu(k){const d=isoDow(k);return M.dayMeals(d).filter(m=>m.slot!=='Qəlyanaltı').map(m=>{const kp=M.kahiOf(m);return {m,kp};});}
function vSub(b){const s=X().sub;const P0=P();const g=M.goal();const ud=X().ui.subd;
 if(b==='delivery'){const ful=ud.ful||'delivery';const addrs=X().addrs;
  return `${back('#sub-start')}<header><p class="ey">${t('Abunə')} · 2 / 3</p><h1 class="h1">${t('Necə almaq istəyirsən?')}</h1></header>
  <div class="grid2"><button class="chip big" data-act="sful" data-v="delivery" aria-pressed="${ful==='delivery'}">${sv('truck',16)} ${t('Çatdırılma')}</button><button class="chip big" data-act="sful" data-v="pickup" aria-pressed="${ful==='pickup'}">${sv('store',16)} ${t('Götürmə')}</button></div>
  ${ful==='delivery'?`<section class="card"><b>${t('Ünvan')}</b>${addrs.length?`<div class="list opts313" role="radiogroup" aria-label="${E(t('Ünvan'))}">${addrs.map((x,i)=>`<button class="li opt313" role="radio" data-act="saddr" data-v="${i}" aria-checked="${ud.addr===i}" aria-pressed="${ud.addr===i}"><span class="bx rnd${ud.addr===i?' on':''}">${ud.addr===i?sv('check',12):''}</span><span class="t"><b>${E(x.n)}</b><small class="muted">${E(x.a)}</small></span></button>`).join('')}</div>`:`<small class="muted">${t('Hələ ünvan yoxdur.')}</small>`}
   ${(()=>{const form=`<div class="grid2"><label class="f">${t('Ad')}<input id="an" type="text" placeholder="${E(t('Ofis'))}" maxlength="20"></label><label class="f">${t('Ünvan')}<input id="aa" type="text" placeholder="${E(t('Küçə, bina, mərtəbə'))}" maxlength="120"></label></div><button class="btn o sm" data-act="addaddr">+ ${t('Ünvanı əlavə et')}</button>`;
    /* V3.1.3i: ünvan varsa forma «+ Yeni ünvan» arxasındadır */
    return addrs.length?`<details class="newaddr"><summary>+ ${t('Yeni ünvan')}</summary>${form}</details>`:form;})()}</section>
   <section class="card"><b>${t('Gündəlik çatdırılma vaxtı')}</b><div class="chips wrap">${['07:00–08:30','08:30–10:00'].map(x=>`<button class="chip" data-act="sslot" data-v="${x}" aria-pressed="${(ud.slot||'07:00–08:30')===x}">${x}</button>`).join('')}</div><small class="muted">${t('3 öyün bir çatdırılmada gəlir.')} ${t('Vaxt pəncərələri və çatdırılma zonaları')} ${M.OW.txt('delivery.zones')}</small></section>`
  :`<section class="card"><b>${t('KAHI məkanı')}</b><div class="chips wrap">${['28 May','Azur','Ağ Şəhər'].map(x=>`<button class="chip" data-act="sloc" data-v="${x}" aria-pressed="${(ud.loc||'28 May')===x}">${x}</button>`).join('')}</div><small class="muted">${t('Götürmə saatı')} ${M.OW.txt('delivery.pickupHours')}</small></section>`}
  <button class="btn full" data-act="subnext2">${t('Davam: ödəniş')}</button>`;}
 if(b==='pay'){const ful=ud.ful||'delivery';const ad=X().addrs[ud.addr];
  /* V3.1.10: qiymətlər sahib qərarlarından (js/owner.js) */const OW=M.OW;const wk=ud.days===5;const kd=(wk?'price.week.':'price.')+(ud.kind||'full');const lvp=wk?'trial.pk':'price.pk'+((ud.lvl)||(X().lvl&&X().lvl.pick)||1);const df=wk?'delivery.feeWeek':'delivery.fee';
  const tot=OW.sum([lvp,kd].concat(ful==='delivery'?[df]:[]));const pc=OW.has('pause')&&OW.has('cancel');
  return `${back('#sub-delivery')}<header><p class="ey">${t('Abunə')} · 3 / 3</p><h1 class="h1">${t('Təsdiq və ödəniş')}</h1></header>
  <section class="card sum"><div class="row sp"><span>${t('Abunə · 3 öyün × 20 iş günü')}</span>${OW.money(kd)}</div>
   <div class="row sp"><span>${ful==='delivery'?t('Çatdırılma')+' · '+E(ad?ad.n:'')+', '+E(ud.slot||'07:00–08:30'):t('Götürmə')+' · '+E(ud.loc||'28 May')}</span>${ful==='delivery'?OW.money(df):`<span>${t('pulsuz')}</span>`}</div>
   <div class="row sp"><span>${t('Başlama')}</span><span>${E(fdate(ud.start||nextWorkdays(1)[0]).split(',')[0])}</span></div>
   <div class="row sp"><b>${t('Cəmi')}</b>${tot===null?TBD:`<b class="ow">${OW.fmt(tot)}</b>`}</div><small class="muted">${t('ƏDV (18%) qiymətə daxildir.')}</small></section>
  <section class="card"><b>${t('Ödəniş üsulu')}</b><div class="list"><div class="li"><span class="bx rnd on">${sv('check',12)}</span><span class="t"><b>${t('Bank kartı')}</b><small>${t('Ödəniş provayderi')} ${OW.txt('provider')}</small></span></div></div></section>
  ${note((pc?t('Fasilə')+': '+E(t(OW.plain('pause')))+' '+t('Ləğv')+': '+E(t(OW.plain('cancel')))+' ':t('Yenilənmə, pauza və ləğv şərtləri hələ təsdiqlənməyib.')+' ')+t('Maketdə ödəniş alınmır; real versiyada ödəniş uğursuz olarsa abunə başlamır.'),'w')}
  <button class="btn full" data-act="subpay">${t('Ödə və abunəni başlat')} · ${t('maket')}</button>`;}
 if(b==='active'){if(s.status==='none')return vSub('start');const d=subDay();const tk=tomorrowKey();const sk=(s.skips||[]).includes(tk);const menu=subMenu(tk);
  return `<header><p class="ey">${t('Qidalanma')}</p><h1 class="h1">${t('Abunəm')}</h1></header>
  <section class="card ${s.status==='paused'?'w paused313':'g'}"><div class="row sp"><b class="h2">${s.status==='paused'?t('Abunə fasilədədir'):TODAY()<s.start?t('Abunə başlayır')+': '+E(shortDate(s.start)):t('Abunən aktivdir')}</b><span class="pill lime">${d} / ${s.days||20} ${t('gün')}</span></div>${bar(d/(s.days||20)*100,'lime',t('Abunə günləri'))}
   <small>${s.fulfil==='pickup'?t('Götürmə')+' · '+E(s.loc):t('Çatdırılma')+' · '+E(s.addr)+' · '+E(s.slot)}</small><small>${t('Ödəniş')}: <b>${t('Maket — alınmayıb')}</b></small></section>
  ${s.status==='active'?`<section class="card"><div class="row sp"><b class="h2">${t('Sabahkı menyu')} · ${E(shortDate(tk))}</b>${sk?`<span class="pill w">${t('buraxılır')}</span>`:''}</div>
   ${sk?`<small class="muted">${t('Sabah çatdırılma olmayacaq; gün abunədən çıxılmır, sona əlavə olunur.')}</small>`:`<div class="list">${menu.map(({m,kp})=>`<div class="li"><span class="t"><small>${E(m.slot)}</small><b>${E(kp?kp.item.n:m.dish)}</b><small class="muted">${kp?kp.item.kcal:m.kcal} ${t('kkal')}${kp&&kp.type==='similar'?' · '+t('plana oxşar'):''}${kp?'':' · '+t('mətbəx seçimi')+' [təsdiqlənməyib]'}</small>${!kp&&M.issuesOf(m).bad?`<span class="pill r">⚠ ${t('profilinə uyğun deyil — dəyiş')}</span>`:''}</span><button class="btn o sm" data-go="#nutrition-swap-${m.d}_${m.i}">${t('Dəyiş')}</button></div>`).join('')}</div>
   <small class="muted">${t('Dəyişiklik üçün son vaxt: bu gün 20:00')} ${TBD}</small>`}
   <button class="btn o sm" data-act="subskip">${sk?t('Sabahı geri qaytar'):t('Sabahı burax')}</button></section>
   ${TODAY()>=s.start?`<button class="card flat li" data-go="#track-sub"><span class="ic">${sv('truck',20)}</span><span class="t"><b>${t('Bugünkü çatdırılmanı izlə')}</b><small class="muted">${E(STAGES[(s.track||0)][0])}</small></span><span class="chev">${sv('chev',16)}</span></button>`:''}`:''}
  <section class="card mng313"><b class="h2">${t('İdarə et')}</b><div class="list">
   <button class="li" data-act="subpause"><span class="ic ${s.status==='paused'?'':'w'}">${sv(s.status==='paused'?'check':'cal',18)}</span><span class="t"><b>${s.status==='paused'?t('Davam etdir'):t('Fasilə ver')}</b><small class="muted">${s.status==='paused'?t('çatdırılma bərpa olunur'):t('çatdırılma müvəqqəti dayanır')}</small></span><span class="chev">${sv('chev',16)}</span></button>
   <button class="li" data-go="#sub-delivery"><span class="ic">${sv('truck',18)}</span><span class="t"><b>${t('Çatdırılmanı dəyiş')}</b><small class="muted">${t('ünvan, vaxt və ya götürmə')}</small></span><span class="chev">${sv('chev',16)}</span></button>
   <button class="li danger313" data-act="subcancel"><span class="ic r">${sv('x',18)}</span><span class="t"><b>${t('Abunəni ləğv et')}</b><small class="muted">${t('iki dəfə toxunmaqla təsdiq')}</small></span></button></div>
   <small class="muted">${t('Fasilə və ləğv şərtləri')} ${TBD}</small></section>`;}
 /* start */
 const days=nextWorkdays(3);const st=ud.start||days[0];
 return `${back('#nutrition-packages','Paketlər')}<header><p class="ey">${t('Qidalanma · Paketlər')}</p><h1 class="h1">${t('Aylıq qidalanma abunəsi')}</h1><p class="lead">${t('Planına uyğun yeməklər hər iş günü KAHI mətbəxindən.')}</p></header>
 ${g?`<section class="card g"><small>${t('Sənin planın')}</small><b class="h2">${E(M.tier())} ${t('kkal')} · ${E(t(g.t))}</b><small>${P0.allergies.length?t('Allergiya')+': '+E(P0.allergies.join(', '))+' — '+t('menyuda nəzərə alınır'):t('Allergiya qeyd olunmayıb')}${P0.diet==='meatless'?' · '+t('ətsiz'):''}</small></section>`
  :`<section class="card">${note(t('Əvvəl planını qur — abunə menyusu ona görə yığılır.'),'w')}<button class="btn sm" data-go="#nutrition-goal">${t('Planımı yarat')}</button></section>`}
 <section class="card"><div class="row sp"><b>${t('Gündə 3 öyün')}</b><small class="muted">${t('səhər · nahar · şam')}</small></div><div class="row sp"><b>${t('Ayda 20 iş günü')}</b><small class="muted">${t('B.e – Cümə')}</small></div>
  <b>${t('Başlama tarixi')}</b><div class="chips wrap">${days.map(k=>`<button class="chip" data-act="sstart" data-v="${k}" aria-pressed="${st===k}">${E(shortDate(k))}</button>`).join('')}</div>
  <div class="row sp"><span>${t('Aylıq qiymət')}</span>${TBD}</div></section>
 <button class="btn full" data-act="subnext1" ${g?'':'disabled'}>${t('Davam: çatdırılma')}</button>
 <button class="btn o full" data-go="#nutrition-packages">${t('Bunun əvəzinə həftəlik nahar paketi')}</button>`;}
A.sstart=(a,v)=>upd(()=>{X().ui.subd.start=v;});
A.subnext1=()=>{if(!M.goal())return;go('#sub-delivery');}; /* V3.1.42c: giriş çatdırılmada yox, ödənişdən əvvəl */
A.sful=(a,v)=>upd(()=>{X().ui.subd.ful=v;});
A.sslot=(a,v)=>upd(()=>{X().ui.subd.slot=v;});
A.sloc=(a,v)=>upd(()=>{X().ui.subd.loc=v;});
A.saddr=(a,v)=>upd(()=>{X().ui.subd.addr=+v;});
A.addaddr=()=>{const n=((document.getElementById('an')||{}).value||'').trim()||t('Ünvan');const ad=((document.getElementById('aa')||{}).value||'').trim();if(ad.length<5){toast('Ünvanı tam yaz');return;}upd(()=>{X().addrs.push({n,a:ad});X().ui.subd.addr=X().addrs.length-1;},'Ünvan əlavə olundu');};
A.subnext2=()=>{const ud=X().ui.subd;if((ud.ful||'delivery')==='delivery'&&(ud.addr==null||!X().addrs[ud.addr])){toast('Çatdırılma üçün ünvan seç və ya əlavə et');return;}go('#sub-pay');}; /* V3.1.44: nömrə ödəniş addımının içində təsdiqlənir (plan42.js) */
A.subpay=()=>{const ud=X().ui.subd;const ful=ud.ful||'delivery';const ad=X().addrs[ud.addr];
 upd(()=>{X().sub={status:'active',start:ud.start||nextWorkdays(1)[0],fulfil:ful,addr:ad?ad.n+' — '+ad.a:'',slot:ud.slot||'07:00–08:30',loc:ud.loc||'28 May',skips:[],track:0,days:ud.days===5?5:20};
  notify('Abunə başladı (maket)','Başlama: '+shortDate(X().sub.start)+' · ödəniş alınmayıb','order');notify('Sabahkı menyun hazırdır','Dəyişiklik son vaxtı: '+M.OW.plain('cutoff.text'),'menu');},'Abunə başladı — maket, ödəniş alınmadı');go('#sub-active');};
A.subskip=()=>{const tk=tomorrowKey();upd(()=>{const L0=X().sub.skips=X().sub.skips||[];const i=L0.indexOf(tk);if(i>=0)L0.splice(i,1);else L0.push(tk);},X().sub.skips&&X().sub.skips.includes(tk)?'Sabah geri qaytarıldı':'Sabah buraxılır');};
A.subpause=()=>upd(()=>{X().sub.status=X().sub.status==='paused'?'active':'paused';},X().sub.status==='paused'?'Abunə davam edir':'Abunəyə fasilə verildi');
let cArm=0;A.subcancel=()=>{if(Date.now()-cArm>4000){cArm=Date.now();toast('Təsdiq üçün bir daha toxun — abunə ləğv olunacaq');return;}cArm=0;upd(()=>{X().sub={status:'none'};},'Abunə ləğv olundu');go('#nutrition-packages');};

/* ═════ Sifariş statusu ═════ */
const STAGES=[['Qəbul edildi','mətbəx sifarişi gördü'],['Hazırlanır','yeməklər qablaşdırılır'],['Yoldadır','kuryer çıxdı'],['Çatdırıldı','təhvil verildi']];
function vTrack(id){const isSub=id==='sub';const o=isSub?null:S().orders.find(x=>x.id===id);if(!isSub&&!o)return `${back('#profile-orders','Sifarişlər')}<div class="empty"><b>${t('Sifariş tapılmadı')}</b></div>`;
 const k=isSub?(X().sub.track||0):(o.stage||0);
 return `${back(isSub?'#sub-active':'#profile-orders',isSub?'Abunəm':'Sifarişlər')}<header><p class="ey">${isSub?t('Abunə çatdırılması'):t('Sifariş')+' · '+E(o.id)}</p><h1 class="h1">${t(STAGES[k][0])}</h1><p class="lead">${isSub?E(X().sub.fulfil==='pickup'?t('Götürmə')+' · '+X().sub.loc:X().sub.addr):E(o.how)}</p></header>
 <section class="card"><ol class="tl">${STAGES.map((s,i)=>`<li class="${i<k?'done':i===k?'cur':''}"><span class="d">${i<k||k===3?sv('check',12):''}</span><span><b>${t(s[0])}</b><small class="muted">${t(s[1])}</small></span></li>`).join('')}</ol></section>
 ${k<3?`<button class="btn o sm" data-act="trnext" data-v="${E(id)}">${t('Demo: növbəti status')}</button>`:''}
 ${!isSub?`<section class="card flat"><small>${o.items.map(x=>E(x.n)+' × '+x.q).join(', ')}</small><div class="row sp"><span>${t('Cəmi')}</span><b>${money(o.total)}</b></div><span class="pill w">${t('Ödəniş: maket — alınmayıb')}</span></section>`:''}
 <button class="btn o full" data-act="support">${t('Problem var? KAHI ilə əlaqə')}</button>
 ${note(t('Real versiyada statuslar mətbəx panelindən (ortaq sifariş nüvəsi) gəlir və bildiriş göndərilir.'))}`;}
A.trnext=(a,v)=>{upd(()=>{let k;if(v==='sub'){k=X().sub.track=Math.min(3,(X().sub.track||0)+1);}else{const o=S().orders.find(x=>x.id===v);k=o.stage=Math.min(3,(o.stage||0)+1);}notify((v==='sub'?'Abunə çatdırılması: ':'Sifariş '+v+': ')+STAGES[k][0],STAGES[k][1],'order');});};
A.support=()=>toast('Dəstək: WhatsApp / zəng — real əlaqə nömrəsi [təsdiqlənməyib]');
/* sifariş: hesab tələb olunur, status izlənir */
const ordOrig=A.order;A.order=()=>{if(needAuth('#nutrition-cart'))return;const n0=S().orders.length;ordOrig();const o=S().orders[0];if(S().orders.length>n0&&o){o.stage=0;o.status='preview';notify('Sifariş qəbul edildi (maket)',o.id+' · '+money(o.total),'order');M.save();}};

/* ═════ Bildirişlər ═════ */
function vNotif(){const N=X().notifs;const ns=X().nset;
 const auto=[];if(M.goal()&&M.cmp.summary&&!M.cmp.lastAdj())auto.push({id:'wk',t:t('Həftəlik xülasə hazırdır'),s:t('1 düzəliş təklifi')+': '+M.cmp.summary().sug.t,at:TODAY(),k:'habit',go:'#compass-week'});
 const all=auto.concat(N);
 return `${back('#home','Ana səhifə')}<header><h1 class="h1">${t('Bildirişlər')}</h1></header>
 ${all.length?`<section class="card"><div class="list">${all.map(n=>`<button class="li" data-act="nread" data-v="${E(n.id)}" data-to="${E(n.go||(n.k==='order'?(X().sub.status!=='none'?'#sub-active':'#profile-orders'):n.k==='menu'?'#sub-active':n.k==='habit'?'#compass-today':'#profile'))}">${n.read?'<span class="nd off"></span>':'<span class="nd"></span>'}<span class="t"><b>${E(n.t)}</b><small class="muted">${E(n.s)}</small></span><small class="muted">${E(shortDate(n.at))}</small></button>`).join('')}</div></section>
 <button class="btn o sm" data-act="nall">${t('Hamısını oxunmuş et')}</button>`:`<div class="empty">${sv('bell',28)}<b>${t('Hələ bildiriş yoxdur')}</b><span>${t('Sifariş, abunə və vərdiş xəbərləri burada görünəcək.')}</span></div>`}
 <section class="card"><b class="h2">${t('Nə barədə xəbər alım?')}</b>
  <div class="li"><span class="t"><b>${t('Sifariş statusu')}</b><small class="muted">${t('həmişə açıq')}</small></span><span class="pill ok">${t('açıq')}</span></div>
  ${[['menu','Menyu və dəyişmə son vaxtı'],['habit','Su və vərdiş xatırlatmaları']].map(([k,l])=>`<button class="li" data-act="nset" data-v="${k}" aria-pressed="${!!ns[k]}"><span class="t"><b>${t(l)}</b></span><span class="sw${ns[k]?' on':''}" aria-hidden="true"><i></i></span></button>`).join('')}</section>
 ${note(t('Maket: push bildirişi göndərilmir; siyahı tətbiqdaxili hadisələrdən yığılır.'))}`;}
A.nread=(a,v)=>{const n=X().notifs.find(x=>x.id===v);if(n){n.read=true;M.save();}go(a.dataset.to||'#home');};
A.nall=()=>upd(()=>{X().notifs.forEach(n=>n.read=true);},'Hamısı oxundu');
A.nset=(a,v)=>upd(()=>{X().nset[v]=!X().nset[v];});

/* ═════ Sağlamlıq Alyansı (köhnə myKAHI) ═════ */
function vAlliance(){/* V3.1.4a: Alyans artıq Kompas tabı deyil — «Mütəxəssisimlə»yə gedən yol (4d-də birləşir) */const head=`${back('#compass-programs','Proqramlar')}<header><p class="ey">${t('Kompasım')}</p><h1 class="h1">${t('Mütəxəssisimlə')}</h1><p class="lead">${t('Həkim və dietoloqla işləmək — 3-cü səviyyə: Diaqnozdan Süfrəyə.')}</p></header>`;
 return head+`
 <section class="card"><div class="row sp"><b class="h2">${t('Sağlamlıq Alyansı')}</b><span class="pill s">${t('Diaqnozdan Süfrəyə')}</span></div><p class="lead">${t('Mütəxəssis səni anlayır, KAHI süfrəni qurur, Kompas irəliləyişini izləyir.')}</p>
  <div class="journey">${[['Ölçmə','analiz, check-up',0],['Mütəxəssis','plan və məqsəd',0],['Süfrə','KAHI mətbəxi',1],['İzləmə','Kompasım',1]].map((x,i)=>`<div class="jstep${x[2]?' ok':''}"><span class="n">${x[2]?sv('check',14):i+1}</span><span>${t(x[0])}</span><small>${t(x[1])}</small></div>`).join('')}</div></section>
 <section><div class="row sp"><b class="h2">${t('KAHI tərəfdaş mütəxəssisləri')}</b></div><div class="dishes">${DOCS.map(d=>`<div class="card flat row"><span class="av">${d[0]}</span><span class="t grow"><b>${t(d[1])}</b><small class="muted">${t(d[2])}</small></span><button class="btn o sm" data-act="docbook" data-v="${E(d[1])}">${t('Qəbul')}</button></div>`).join('')}</div></section>
 <section class="card"><b class="h2">${t('Planlaşdırılan xidmətlər')}</b><div class="list">${[['team','Digər mütəxəssislər','Endokrinoloq, kardioloq, mammoloq'],['store','Klinikalar','Müayinə və check-up'],['info','Laboratoriya','Analizlər və izah'],['heart','Həkim kodu','NutriDoc ilə əlaqə — Profildə']].map(x=>`<div class="li"><span class="ic o">${sv(x[0],20)}</span><span class="t"><b>${t(x[1])}</b><small class="muted">${t(x[2])}</small></span><span class="pill">${t('Tezliklə')}</span></div>`).join('')}</div></section>
 ${note(t('Klinika və laboratoriya tərəfdaşlarının adları yalnız rəsmi razılaşmadan sonra göstəriləcək. Sağlamlıq məlumatın heç vaxt avtomatik paylaşılmır.'))}`;}
A.docbook=(a,v)=>toast(v+' — qəbul sistemi sonrakı versiyada (NutriDoc). Qiymət və vaxt [təsdiqlənməyib]');

/* ═════ Mövcud ekranlara əlavələr ═════ */
const R=M.ROUTES;
R.home=()=>['home',vHome()];R.how=()=>['home',vHow()];R.notif=()=>['home',vNotif()];
R.auth=b=>['profile',vAuth(b)];R.sub=b=>['nutrition',vSub(b||'start')];R.track=(b,c)=>['nutrition',vTrack(c?b+'-'+c:b)];
const cmpO=R.compass;R.compass=(b,c)=>{if(b==='alliance')return ['compass',vAlliance()];return cmpO(b,c);};
const nutO=R.nutrition;R.nutrition=(b,c)=>{const r=nutO(b,c);const sub=b||S().ui.nut;
 if(sub==='plan'&&!b||b==='plan'){if(false/* V3.1.42: piramida Planım-da yoxdur (sahib 17.11.2026) */&&M.goal())r[1]=r[1].replace('<section class="card"><div class="row sp"><b class="h2">'+t('Bu gün')+'</b>',pyramid(false)+'<section class="card"><div class="row sp"><b class="h2">'+t('Bu gün')+'</b>');}
 if(b==='packages'||(!b&&S().ui.nut==='packages'))r[1]=r[1].replace('<header><p class="ey">','<header><p class="ey">').replace(/(<\/div>)(<section class="card[^"]*">)/,'$1'+subHome()+'$2');
 if(b==='done'){const o=S().orders[0];if(o)r[1]=r[1].replace(/<button class="btn o" data-go="#profile-orders">[^<]*<\/button>/,`<button class="btn o" data-go="#track-${E(o.id)}">${t('Statusu izlə')}</button>`).replace(/Preview sifarişi yaradıldı/g,'Sifariş qəbul edildi (maket)');}
 return r;};
const prO=R.profile;R.profile=b=>{const r=prO(b);
 if(b==='orders'){r[1]=r[1].replace(/<section class="card flat"><div class="row sp"><b>([^<]+)<\/b>/g,(m0,id)=>`<section class="card flat"><div class="row sp"><button class="lnk" data-go="#track-${id}"><b>${id}</b> ${sv('chev',14)}</button>`);return r;}
 if(b)return r;const A0=X().acct;const s=X().sub;
 const acct=loggedIn()?`<section class="card"><div class="row sp"><b class="h2">${t('Hesab')}</b><span class="pill ok">${t('daxil olmusan')}</span></div><small class="muted">+994 ${E(A0.phone)}${A0.doctor?' · '+t('Həkim kodu')+': '+E(A0.doctor):''}</small><div class="row wrap"><button class="btn o sm" data-go="#notif">${t('Bildirişlər')}</button>${A0.doctor?'':`<button class="btn o sm" data-go="#auth-doctor">${t('Həkim kodu əlavə et')}</button>`}<button class="btn o sm" data-act="logout">${t('Çıx')}</button></div></section>`
  :`<section class="card g"><b class="h2">${t('Hesab yarat')}</b><small>${t('Sifariş, abunə və cihazlar arası sinxron üçün.')}</small><button class="btn w sm fit" data-act="authgo">${t('Telefonla daxil ol')}</button></section>`;
 const subS=`<button class="card flat li" data-go="${s.status==='none'?'#sub-start':'#sub-active'}"><span class="ic">${sv('cal',20)}</span><span class="t"><b>${t('Abunə')}</b><small>${s.status==='none'?t('Aktiv abunə yoxdur'):s.status==='paused'?t('Fasilədə'):t('Aktiv')+' · '+subDay()+' / 20 '+t('gün')}</small></span><span class="chev">${sv('chev',16)}</span></button>`;
 r[1]=r[1].replace('<section class="card"><b class="h2">',acct+subS+'<section class="card"><b class="h2">').replace(/<section class="card"><b class="h2">[^<]*<\/b><div class="row sp"><span>[^<]*<\/span><span class="pill s">[^<]*<\/span><\/div><small class="muted">[^<]*<\/small><\/section>/,'');return r;};
A.authgo=()=>{X().after='#profile';M.save();go('#auth-phone');};
/* resetdə yeni vəziyyət də silinir */
const rs=A.reset;A.reset=a=>{rs(a);};
/* ikonlar */
})();
