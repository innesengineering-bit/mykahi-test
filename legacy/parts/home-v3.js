/* MyKAHI V3 · Ana səhifə — Daily Hub (P1): salam, bugünkü 3 prioritet, icmal, iki xidmət, myKAHI yolu (real statuslar), Academy & Club «Tezliklə». */
(function(){
'use strict';
const M=window.MK;const {t,E,money,TODAY,RNG,sv,note,back,bar,ring}=M;
const S=()=>M.ST;
function greet(){const h=new Date().getHours();return h<12?'Sabahın xeyir':h<18?'Günortan xeyir':'Axşamın xeyir';}
function nextMeal(){if(!M.goal())return null;const n=M.nutritionToday();const m=n.ms.find(x=>!n.e.includes(x.key));return m||null;}
function priorities(){const out=[];const l=M.logOf(TODAY())||{};const cm=M.cmp;
 const nm=nextMeal();const kp=nm&&M.kahiOf(nm);const ch=nm&&S().choice[nm.key];
 if(nm)out.push(['bowl',`${t('Növbəti öyün')}: ${nm.slot}`,`${nm.dish} · ${nm.kcal} ${t('kkal')} · ${ch==='home'?t('evdə hazırlayırsan'):kp?t('KAHI-da var'):t('evdə hazırla')}`,'#nutrition-plan']);
 else out.push(['check',t('Bugünkü öyünlər qeyd olunub'),t('Sabahın planına bax'),'#nutrition-plan']);
 out.push(['drop',`${t('Su')}: ${l.water||0} / ${S().profile.water} ${t('stəkan')}`,(l.water||0)>=S().profile.water?t('Hədəf tamamdır'):t('Bir toxunuşla qeyd et'),'#compass-today']);
 out.push(['trend',`${t('Bu həftə')}: ${cm.weekAvg()}% ${t('vərdiş icrası')}`,`${cm.goodDays()}/7 ${t('gün ≥60%')} · ${t('xülasə və düzəliş')}`,'#compass-week']);
 return out;}
function journey(){const n=M.goal()?M.nutritionToday():null;const ap=M.cmp.activeProg();const la=M.cmp.lastAdj();const gd=M.cmp.goodDays();
 const S0=[['Qidalanma',M.goal()?`${t('Plan aktivdir')} · ${M.tier()}`:t('plan yarat'),!!M.goal(),M.goal()?'#nutrition-plan':'#nutrition-goal'],
  ['Sağlam vərdişlər',`${t('Bu həftə')} ${gd}/7 ${t('gün')}`,gd>=4,'#compass-today'],
  ['Sağlam həyat irəliləyişi',ap?`${M.cmp.PROGS[ap].t.split(' ').slice(0,2).join(' ')} · ${M.cmp.progPct(ap)}%`:t('proqram seç'),!!ap&&M.cmp.progPct(ap)>0,ap?'#compass-program-'+ap:'#compass-programs'],
  ['Daha yaxşı həyat tərzi',la?t('düzəliş tətbiq edildi'):t('həftəlik düzəliş'),!!la,'#compass-week']];
 const cur=S0.findIndex(s=>!s[2]);
 return `<section class="card" aria-label="${E(t('myKAHI yolu'))}"><div class="row sp"><b class="h2">${t('myKAHI yolun')}</b><small class="muted">${cur<0?t('bütün mərhələlər aktivdir'):t('sən buradasan')+': '+t(S0[cur][0])}</small></div>
  <div class="journey">${S0.map((s,i)=>`<button class="jstep${s[2]?' ok':''}${i===cur?' cur':''}" data-go="${s[3]}"${i===cur?' aria-current="step"':''}><span class="n">${s[2]?sv('check',14):i+1}</span><span>${E(t(s[0]))}</span><small>${E(s[1])}</small></button>`).join('')}</div>
  <small class="muted">${t('Qidalanma → sağlam vərdişlər → sağlam həyat irəliləyişi → daha yaxşı həyat tərzi. Statuslar sənin qeydlərindən hesablanır.')}</small></section>`;}
function adjCard(){if(!M.goal())return '';const la=M.cmp.lastAdj();
 if(la)return `<section class="card flat row"><span class="ic">${sv('check',20)}</span><span class="t grow"><b>${t('Həftəlik düzəliş tətbiq edildi')}</b><small class="muted">${E(la.t)}</small></span><button class="lnk" data-go="#compass-week">${t('Bax')} ${sv('chev',14)}</button></section>`;
 const s=M.cmp.summary();if(S().sugSeen===M.cmp.weekId()+':'+s.sug.id)return '';
 return `<button class="card flat sug li" data-go="#compass-week"><span class="ic w">${sv('trend',20)}</span><span class="t"><b>${t('Həftəlik xülasə hazırdır — 1 düzəliş təklifi')}</b><small>${E(s.sug.t)}</small></span><span class="chev">${sv('chev',16)}</span></button>`;}
function services(primary){return `<section class="grid2">
  <article class="card"><span class="ic">${sv('bowl',22)}</span><b class="h2">${t('Nutrition & Kitchen')}</b><small class="muted">${t('Fərdi plan, sağlam yeməklər, qida izləmə və KAHI mətbəxi.')}</small><button class="btn ${primary?'':'o '}sm" data-go="#nutrition">${t('Qidalanmaya keç')}</button></article>
  <article class="card"><span class="ic s">${sv('compass',22)}</span><b class="h2">${t('Health & Wellness')}</b><small class="muted">${t('Sağlamlıq Kompasım: vərdişlər, yuxu, aktivlik, stress qeydləri.')}</small><button class="btn ${primary?'':'o '}sm" data-go="#compass">${t('Kompasıma keç')}</button></article></section>`;}
const acad=()=>`<section class="card acad" aria-label="Academy &amp; Club"><div class="row sp"><span class="row"><span class="ic inv">${sv('book',22)}</span><b class="h2">Academy &amp; Club</b></span><span class="pill">${t('Tezliklə')}</span></div>
  <p class="lead">${t('Təhsil, şəxsi inkişaf, ekspert proqramları və icma imkanları.')}</p><button class="btn w sm" data-go="#academy">${t('Nə planlaşdırılır?')}</button></section>`;
function vHome(){const P0=S().profile;const nm=P0.name?E(P0.name):t('dostum');const h=M.habits(TODAY());
 const top=`<header class="top"><img src="assets/img/a-3771da14b8.png" alt="KAHI — Diaqnozdan süfrəyə"><span class="tsub">myKAHI · Health &amp; Wellness</span></header>
 <section><p class="ey">${E(M.fdate(TODAY()))}</p><h1 class="h1">${t(greet())}, ${nm}!</h1><p class="lead">${M.goal()?t('Bu gün kiçik addımlar kifayətdir — planın və vərdişlərin bir yerdədir.'):t('Sağlam qidalanmadan başla: 3 dəqiqəyə öz planını al.')}</p></section>`;
 if(!M.goal())return top+`<section class="card g hero"><b class="h2">${t('Fərdi qidalanma planın 3 dəqiqəyə hazırdır')}</b>
  <ol class="hsteps"><li>${t('Məqsəd və ölçülər')}</li><li>${t('Təxmini gündəlik ehtiyac və KAHI şablonu')}</li><li>${t('Hər öyün: KAHI-dan al və ya evdə hazırla')}</li></ol>
  <button class="btn w full" data-go="#nutrition-goal">${t('Planımı yarat')}</button></section>
  ${services(false)}${journey()}${acad()}
  ${note(t('Bu, Preview-dur: sifarişlər göndərilmir, ödəniş alınmır, tibbi qiymətləndirmə aparılmır. Məlumat yalnız bu cihazda saxlanılır.'))}`;
 const pr=priorities();const n=M.nutritionToday();
 return top+`<section class="card g" aria-label="${E(t('Bugünkü 3 prioritet'))}"><div class="row sp"><b class="h2">${t('Bugünkü 3 prioritet')}</b>${ring(h.pct,t('Vərdiş tamamlanması'))}</div>
  <div class="list">${pr.map(p=>`<button class="li inv" data-go="${p[3]}"><span class="ic inv">${sv(p[0],20)}</span><span class="t"><b>${E(p[1])}</b><small>${E(p[2])}</small></span><span class="chev">${sv('chev',16)}</span></button>`).join('')}</div>
  <small>${t('Halqa — bu günün 5 vərdiş hədəfindən neçəsi tamamlanıb; tibbi qiymət deyil.')}</small></section>
 ${M.cartCount()?`<button class="card flat li" data-go="#nutrition-cart"><span class="ic w">${sv('cart',20)}</span><span class="t"><b>${t('Səbətdə')} ${M.cartCount()} ${t('məhsul')}</b><small>${money(M.cartTotal())} · ${t('sifarişi tamamla')}</small></span><span class="chev">${sv('chev',16)}</span></button>`:''}
 ${adjCard()}
 <section class="grid2" aria-label="${E(t('Bugünkü icmal'))}">
  <button class="card flat opt" data-go="#nutrition-plan"><span class="row"><span class="ic">${sv('bowl',20)}</span><b>${t('Qidalanma planı')}</b></span>
   <small class="muted">${E(t(M.goal().t))} · ${E(RNG[M.tier()]||'')} ${t('kkal')}</small>${bar(n.tot?n.kc/n.tot*100:0,'',t('Kalori'))}<small><b>${n.kc}</b> / ${n.tot} ${t('kkal')} · ${n.done}/${n.n} ${t('öyün')}</small></button>
  <button class="card flat opt" data-go="#compass-today"><span class="row"><span class="ic s">${sv('compass',20)}</span><b>${t('Vərdişlər')}</b></span>
   <small class="muted">${h.it.filter(x=>x[1]).map(x=>t(x[2])).join(', ')||t('Hələ qeyd yoxdur')}</small>${bar(h.pct,'s',t('Vərdişlər'))}<small><b>${h.done}</b> / 5 ${t('hədəf')}</small></button></section>
 <section class="card" aria-label="${E(t('Bugünkü öyünlər'))}"><div class="row sp"><b class="h2">${t('Bugünkü öyünlər')}</b><button class="lnk" data-go="#nutrition-plan">${t('Plan')} ${sv('chev',14)}</button></div>
  <div class="list">${n.ms.map(m=>{const on=n.e.includes(m.key);return `<div class="li"><span class="t"><small>${E(m.slot)}</small><b>${E(m.dish)}</b></span><button class="chk" data-act="eat" data-k="${m.key}" aria-pressed="${on}"><span class="bx">${on?sv('check',12):''}</span>${on?t('Yedim'):m.kcal+' '+t('kkal')}</button></div>`;}).join('')}</div></section>
 ${services(false)}${journey()}${acad()}
 ${note(t('Bu, Preview-dur: sifarişlər göndərilmir, ödəniş alınmır, tibbi qiymətləndirmə aparılmır. Məlumat yalnız bu cihazda saxlanılır.'))}`;}
function vAcademy(){return `${back('#home','Ana səhifə')}
 <section class="card acad"><span class="pill">${t('Tezliklə')}</span><h1 class="h1">Academy &amp; Club</h1><p class="lead">${t('myKAHI ekosisteminin üçüncü sütunu — planlaşdırılır, hələ aktiv deyil.')}</p></section>
 <section class="card"><b class="h2">${t('Nə planlaşdırılır')}</b><div class="list">
  ${[['book','Təhsil','Sağlam qidalanma və həyat tərzi üzrə qısa kurslar'],['spark','Şəxsi inkişaf','Vərdiş, motivasiya və gündəlik ritm'],['team','Ekspert proqramları','Mütəxəssislərlə tematik proqramlar'],['people','İcma','Eyni məqsədə gedənlərlə klub görüşləri']].map(x=>`<div class="li"><span class="ic o">${sv(x[0],20)}</span><span class="t"><b>${t(x[1])}</b><small>${t(x[2])}</small></span><span class="pill">${t('Tezliklə')}</span></div>`).join('')}</div></section>
 <section class="card flat"><b>${t('Ekosistemdə yeri')}</b><small class="muted">${t('Nutrition & Kitchen (aktiv) → Health & Wellness (aktiv) → Academy & Club (planlaşdırılır). Gələcək üzvlük modeli biznes planındadır; qiymət və tarix hələ yoxdur.')}</small></section>
 ${note(t('Academy hələ istifadəyə verilməyib; qeydiyyat və ya bildiriş abunəsi bu Preview-da yoxdur.'))}`;}
M.ROUTES.home=()=>['home',vHome()];M.ROUTES.academy=()=>['home',vAcademy()];
})();
