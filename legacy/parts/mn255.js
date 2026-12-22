/* MyKAHI V3.1.255 · Portfelin yerləşdirilməsi (Master direktiv §06–09, §23, §63–64). Söndürücü: ?s255=0
   MENYU = KAHI mətbəxi: «Hər həyat tərzinə uyğun KAHI» (4 qapı) bölməsi əvəzinə — Nahar abunəliyi (Fərdi · Korporativ), HomeStyle, KAHI Kids.
   PLANIM (planı olmayan) = fərdi qidalanma proqramları: GoFitt, DrNourish, Mom360 (mövcud #abune-* səhifələri — heç nə silinmir).
   Aktiv abunələr, köhnə marşrutlar, B modeli toxunulmur (B aktivdirsə bu fayl Menyuya toxunmur). */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&](s255|s246)=0\b/.test(QS))return;
const M=window.MK;if(!M||!M.ROUTES)return;
const R=M.ROUTES;const t=s=>(M.t?M.t(s):s);const sv=(k,n)=>M.sv?M.sv(k,n):'';
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IMG=k=>(window.IMGD||{})[k]||'';
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const onB=()=>{try{return !!(M.AB245&&M.AB245.on&&M.AB245.on());}catch(e){return false;}};
const hasPlan=()=>{try{const p=M.ST.profile||{};return !!(p.setup&&M.goal&&M.goal());}catch(e){return false;}};
const subOn=()=>{const s=M.ST.sub;return !!(s&&(s.status==='active'||s.status==='paused'));};

const card=(go,img,ti,d,cta,act)=>`<button class="mn255c" ${act?`data-act="${act}"`:`data-go="${go}"`}>${IMG(img)?`<img src="${E(IMG(img))}" alt="" loading="lazy">`:'<span class="ph"></span>'}<span class="t"><b>${E(t(ti))}</b><small>${E(t(d))}</small><span class="go">${E(t(cta))}<span class="k521ar" aria-hidden="true"></span></span></span></button>`;
/* V3.1.330 (sahib 2026-12-07): «Hər gün sağlam nahar» — paket satışı yox, ofis naharı abunəsi. Məqsəd: hər gün tək sifariş / restorana gəlməklə abunə arasındakı fərqi göstərmək (qiymət + sağlamlıq).
   Fərdi → «Özüm üçün nahar» (#sub-nahar); Korporativ → «Komanda naharı» (10+ əməkdaş əlavə endirim). ?s330=0 köhnə */
const S330=!/[?&]s330=0\b/.test(QS);
/* V3.1.331 (QA-A P1 dürüst müqayisə): tək sifariş qiyməti onlayn LançBox endirimi (owner › lbOnline.pct) çıxılmaqla — abunə qənaəti şişirdilmir */
const LBD=()=>{let p=0;try{const o=M.OW&&M.OW.get&&M.OW.get('lbOnline');p=o&&+o.pct||0;}catch(e){}return /[?&]s331=0\b/.test(QS)?0:p;};
const LB=()=>{const d=1-LBD()/100,P=[14,17,20].map(x=>Math.round(x*d*100)/100);return {lo:Math.min(...P),hi:Math.max(...P),avg:Math.round(P.reduce((a,b)=>a+b,0)/P.length*10)/10};};
const SUBM=()=>{let m=250;try{if(M.OW&&M.OW.has('price.lunch'))m=+M.OW.get('price.lunch');}catch(e){}return m;};
const DAYS=20;const fm=n=>(Math.round(n*100)/100).toFixed(n%1?2:0).replace('.',',');
const day=()=>SUBM()/DAYS;const save=()=>Math.round((LB().avg-day())*DAYS);const pct=()=>Math.round((1-day()/LB().avg)*100);
const CT=[[10,10],[30,15]];/* 10+ əməkdaş −10%, 30+ −15% (abunə gün qiymətindən); DEMO — sahib təsdiqi gözlənilir */
function sub330(){return `<div class="mn255sub mn330${S319?' mn319g':''}"><div class="hd">${sv('cal',20)}<h2 id="mn255h">${t('Hər gün sağlam nahar')}</h2></div>
 <p>${t('Ofisdə hər gün sağlam nahar — tək sifarişdən sərfəli, restorana getmədən.')}</p>
 ${subOn()?`<button class="mn255act" data-go="#sub-active">${sv('check',18)} <span>${t('Abunən aktivdir')}</span><span class="k521ar" aria-hidden="true"></span></button>`:''}
 <div class="mn330vs" role="group" aria-label="${E(t('Qiymət müqayisəsi'))}"><span class="a"><small>${t('Hər gün tək sifariş (onlayn)')}</small><s>${fm(LB().avg)} ₼</s></span><span class="ar" aria-hidden="true">→</span><span class="b"><small>${t('Abunə ilə')}</small><b>${fm(day())} ₼</b><em>${t('gündə')}</em></span><span class="sv">−${pct()}%<small>${t('ayda')} ~${save()} ₼ ${t('qənaət')}</small></span></div>
 <ul class="mn330b"><li>${sv('check',16)}${t('Dietoloq balanslı nahar — fast-food əvəzinə')}</li><li>${sv('check',16)}${t('Növbə və yol yoxdur — masana çatdırılır')}</li><li>${sv('check',16)}${t('Menyunu hər gün özün seçirsən')}</li></ul>
 <div class="two mn330two"><button data-go="#sub-nahar">${sv('user',20)}<b>${t('Özüm üçün nahar')}</b><small>${fm(day())} ₼ / ${t('gün')} · ${DAYS} ${t('iş günü')}</small></button><button data-go="#sub-korp">${sv('store',20)}<b>${t('Komanda naharı')}</b><small>${t('10+ əməkdaş')} · ${t('əlavə')} −${CT[0][1]}%</small></button></div>
 <button class="lnk" data-go="#lunchbox">${t('Bu həftənin nahar menyusuna bax')}<span class="k521ar" aria-hidden="true"></span></button></div>`;}
function menuSec(){return `<section class="mn255" aria-labelledby="mn255h">
 ${S330?sub330():`<div class="mn255sub${S319?' mn319g':''}"><div class="hd">${sv('cal',20)}<h2 id="mn255h">${t(S319||/[?&]s318=0\b/.test(QS)?'Hər gün sağlam nahar':'ÖZ NAHARINI FƏRDİLƏŞDİR')}</h2></div>
  <p>${t(S319?'Özün və ya şirkətin üçün müntəzəm nahar xidməti.':'Özün və ya şirkətin üçün müntəzəm nahar — hər gün fərqli menyu, sabahkı yeməyi əvvəlcədən seçirsən.')}</p>
  ${subOn()?`<button class="mn255act" data-go="#sub-active">${sv('check',18)} <span>${t('Abunən aktivdir')}</span><span class="k521ar" aria-hidden="true"></span></button>`:''}
  <div class="two"><button data-go="#abune-balans">${sv('user',18)}<b>${t('Fərdi abunəlik')}</b></button><button data-go="#sub-korp">${sv('store',18)}<b>${t('Korporativ')}</b></button></div>
  <button class="lnk" data-go="#abune-balans">${t(S319?'Nümunə menyulara bax':'Necə işləyir, qaydalar və qiymət')}<span class="k521ar" aria-hidden="true"></span></button></div>`}
 ${card('','m_salmon_avo.webp','HomeStyle','Ev yeməklərinin dadı — ailə üçün birdəfəlik sifariş.','Menyunu kəşf et','e2home')}
 ${card('#abune-kids','wr_chicken.webp','KAHI Kids','3–14 yaş, məktəb qutusu · tezliklə — növbəyə yazıl.','Övladın üçün bax')}
 ${/[?&]s325=0\b/.test(QS)?`<button class="mn255pl" data-go="#nutrition-plan">${sv('target',18)}<span>${t('Fərdi məqsədin var? GoFitt, DrNourish və Mom360 Planım bölməsindədir.')}</span><span class="k521ar" aria-hidden="true"></span></button>`:`<button class="mn325pl" data-go="#nutrition-plan"><span class="e">${t('Fərdi proqramlar')}</span><b>${t('Fərdi məqsədin var?')}</b><span class="lg">${['drnorish','mom360','gofit'].map(k=>(window.PKLOGO||{})[k]?`<img src="${window.PKLOGO[k]}" alt="">`:'').join('')}</span><small>${t('Arıqlamaq, hamiləlik, xüsusi sağlamlıq ehtiyacı — həkim və dietoloq nəzarətində proqramlar.')}</small><span class="go">${t('Proqramlara bax')}<span class="k521ar" aria-hidden="true"></span></span></button>`}</section>`;}
const S319=!/[?&]s319=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
/* V3.1.319 (sahib 2026-12-07, nümunə «PLANIM — planı olmayan»): paket kartları sadə — loqo, ad, bir sətir, sağda ox; sıra DrNourish · Mom360 · GoFitt. ?s319=0 köhnə */
const CHV='<svg class="pk319c" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const lg319=(k)=>((window.PKLOGO||{})[k]||'');
const card319=(go,k,ti,d)=>`<button class="pk319" data-go="${go}">${lg319(k)?`<img class="pk319l" src="${E(lg319(k))}" alt="${E(ti)}" loading="lazy">`:'<span class="pk319l"></span>'}<span class="pk319t"><span class="pk319n">${E(ti)}</span><small>${E(t(d))}</small></span>${CHV}</button>`;
const S325p=!/[?&]s325=0\b/.test(QS);/* V3.1.325 (sahib «daha vizual, auditoriyaya uyğun CTA»): kim üçün çipləri + öz düyməsi; ?s325=0 → sadə kart */
const card325=(go,k,ti,d,ch,cta)=>`<div class="pk325"><button class="pk319 pk325h" data-go="${go}">${lg319(k)?`<img class="pk319l" src="${E(lg319(k))}" alt="${E(ti)}" loading="lazy">`:'<span class="pk319l"></span>'}<span class="pk319t"><span class="pk319n">${E(ti)}</span><small>${E(t(d))}</small></span></button><p class="pk325k">${E(t('Kimə uyğundur'))}</p><ul class="pk325c">${ch.map(x=>`<li>${E(t(x))}</li>`).join('')}</ul><button class="pk325b" data-go="${go}">${E(t(cta))}<span class="k521ar" aria-hidden="true"></span></button></div>`;
function planSec319(){return `<section class="mn255 mn255p pk319s s231keep" aria-labelledby="mn255ph"><h2 id="mn255ph">${t('Xüsusi qidalanma istiqamətləri')}</h2>
 ${S325p?card325('#abune-mutexessis','drnorish','DrNourish','Xüsusi sağlamlıq ehtiyaclarına uyğun qidalanma.',['Həzm','Qan şəkəri','Hormon və metabolizm'],'Mütəxəssislə planla'):card319('#abune-mutexessis','drnorish','DrNourish','Xüsusi sağlamlıq ehtiyaclarına uyğun qidalanma.')}
 ${S325p?card325('#abune-mom360','mom360','Mom360','Analığın müxtəlif mərhələlərinə uyğun dəstək.',['Hamiləlik','Doğuşdan sonra','Südvermə'],'Mərhələni seç'):card319('#abune-mom360','mom360','Mom360','Analığın müxtəlif mərhələlərinə uyğun dəstək.')}
 ${S325p?card325('#abune-gofitt','gofit','GoFitt','Fərdi çəki və fiziki forma məqsədlərinə uyğun qidalanma.',['Arıqla','Əzələ yığ','Formada qal','Performans'],'Məqsədini seç'):card319('#abune-gofitt','gofit','GoFitt','Fərdi çəki və fiziki forma məqsədlərinə uyğun qidalanma.')}
 <button class="lnk" data-go="#abune-secim">${t('Hansı mənə uyğundur?')}<span class="k521ar" aria-hidden="true"></span></button></section>`;}
{const st=document.createElement('style');st.id='pk319';const P='html body:not(#_a):not(#_b):not(#_c)';st.textContent=`
${P} #view section.pk319s{display:grid;gap:10px}
${P} #view button.pk319{display:flex;align-items:center;gap:14px;width:100%;min-height:84px;padding:12px 14px 12px 12px;border-radius:16px;background:#fff;border:1px solid #E8DFD4;font:inherit;text-align:left;color:#22191D;cursor:pointer}
${P} #view img.pk319l,${P} #view span.pk319l{flex:none;width:64px;height:64px;border-radius:12px;object-fit:contain;background:#fff;border:1px solid #E8DFD4;padding:6px;box-sizing:border-box}
${P} #view div.pk325{display:grid;gap:8px;padding:12px 14px 14px;border-radius:16px;background:#fff;border:1px solid #E8DFD4;box-shadow:0 8px 24px rgba(34,25,29,.08)}
${P} #view div.pk325 button.pk325h{min-height:0;padding:0;border:0;border-radius:0;background:none}
${P} #view div.pk325 .pk325k{margin:2px 0 0;font-size:.75rem;font-weight:600;color:#62575B}
${P} #view div.pk325 ul.pk325c{display:flex;flex-wrap:wrap;gap:6px;margin:0;padding:0;list-style:none}
${P} #view div.pk325 ul.pk325c li{padding:6px 10px;border-radius:999px;background:#F3EDE4;border:1px solid #E8DFD4;font-size:.8125rem;font-weight:600;color:#22191D}
${P} #view div.pk325 button.pk325b{min-height:44px;margin-top:4px;border-radius:12px;background:#fff;border:1.5px solid #A02240;color:#A02240;font:inherit;font-weight:700;font-size:.9375rem;cursor:pointer}
${P} #view .pk319t{flex:1;min-width:0;display:grid;gap:3px}
${P} #view .pk319n{font-size:calc(1rem * var(--ts,1));font-weight:700;line-height:1.375}
${P} #view .pk319t small{font-size:calc(.875rem * var(--ts,1));line-height:1.429;color:#62575B}
${P} #view .pk319c{flex:none;color:#62575B}
${P} #view button.mn255pl,${P} #view button.mn255pl *{font-size:calc(.875rem * var(--ts,1))!important}`;if(S319)document.head.appendChild(st);}
function planSec(){if(S319)return planSec319();return `<section class="mn255 mn255p" aria-labelledby="mn255ph"><h2 id="mn255ph">${t('Xüsusi qidalanma istiqamətləri')}</h2>
 ${card('#abune-gofitt','b_protein.webp','GoFitt','Çəkini azaltmaq, qorumaq, sağlam artırmaq, əzələ — fərdi kalori və zülal.','Məqsədini seç')}
 ${card('#abune-mutexessis','m_salmon_avo.webp','DrNourish','Xüsusi sağlamlıq ehtiyacları üçün — mütəxəssis nəzarətində.','Ətraflı')}
 ${card('#abune-mom360','b_fit.webp','Mom360','Hamiləlik və doğuşdan sonrakı dövr üçün təhlükəsiz qidalanma.','Ətraflı')}
 <button class="lnk" data-go="#abune-secim">${t('Hansı mənə uyğundur?')}<span class="k521ar" aria-hidden="true"></span></button></section>`;}

const nO=R.nutrition;
R.nutrition=(b,c)=>{const r=nO(b,c);if(owner()||!r||typeof r[1]!=='string')return r;
 try{if(/^(mk|kitchen)$/.test(b||'')&&!onB()){let h=r[1];
   if(h.indexOf('class="pf6s"')>=0)h=h.replace(/<section class="pf6s"[\s\S]*?<\/section>/,menuSec());
   r[1]=h;}
  if(b==='plan'&&!hasPlan()&&r[1].indexOf('mn255p')<0)r[1]+=planSec();}catch(e){console.error('mn255',e);}return r;};
/* §64: «Məqsəd yoxdur — düzgün yemək» → müsbət ifadə (Balans səhifələri, seçim köməkçisi) */
const FIX=[[/Məqsəd yoxdur — düzgün yemək/g,'Hər gün balanslı və dadlı'],[/Arıqla, forma, çəki, əzələ/g,'Sağlam çəki, forma, əzələ']];
const fix=r=>{try{if(r&&typeof r[1]==='string')FIX.forEach(([a,b])=>{r[1]=r[1].replace(a,E(t(b)));});}catch(e){}return r;};
['abune','pk','nutrition'].forEach(k=>{const o=R[k];if(o)R[k]=function(){return fix(o.apply(this,arguments));};});

/* §13 Korporativ müraciət: form → KAHI WhatsApp-a hazır mətn (istifadəçi özü göndərir; maketdə serverə yazılmır) */
const F=[['co','Şirkətin adı','organization'],['nm','Əlaqə şəxsi','name'],['ph','Telefon','tel'],['n','Təxmini işçi sayı','off'],['ad','Çatdırılma ünvanı','street-address'],['tm','Arzu olunan saat','off'],['nt','Qeyd (könüllü)','off']];
const KF=()=>{const u=M.ST.ui=M.ST.ui||{};return u.korp255=u.korp255||{};};
function cta(){const v=KF();const C=window.KAHI_CONTACT||M.KAHI_CONTACT||{phone:'+994502521040',whatsapp:'994502521040'};const ok=['co','nm','ph','n'].every(k=>String(v[k]||'').trim());
 const msg=t('Korporativ nahar müraciəti')+'\n'+F.filter(f=>String(v[f[0]]||'').trim()).map(f=>t(f[1])+': '+String(v[f[0]]).trim()).join('\n');
 const wa=C.whatsapp?'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(msg):'';
 return ok&&wa?`<a class="btn full" href="${E(wa)}" target="_blank" rel="noopener">${t('WhatsApp-da göndər')}</a>`:`<button class="btn full" disabled>${t('WhatsApp-da göndər')}</button><small class="muted">${t('* olan sahələri doldur.')}</small>`;}
function nahar(){const MODS=[['Ətli','b_roastbeef.webp'],['Toyuqlu','b_chicken.webp'],['Balıqlı','b_salmon.webp']];
 return ['nutrition',`${M.back?M.back('#nutrition-mk','Menyu'):''}<header><p class="ti-eyebrow">${t('Nahar abunəsi')} · ${t('Özüm üçün')}</p><h1 class="h1">${t('Hər iş günü sağlam nahar')}</h1><p class="lead">${t('Tək sifarişdən sərfəli, restorana getmədən. Menyunu hər gün özün seçirsən.')}</p></header>
 <section class="mn330cmp" aria-label="${E(t('Müqayisə'))}"><div class="r h"><span></span><b>${t('Tək sifariş')}</b><b class="k">${t('Abunə')}</b></div>
  <div class="r"><span>${t('Bir nahar')}</span><span>${fm(LB().lo)}–${fm(LB().hi)} ₼</span><b class="k">${fm(day())} ₼</b></div>
  <div class="r"><span>${t('Ayda')} (${DAYS} ${t('gün')})</span><span>~${Math.round(LB().avg*DAYS)} ₼</span><b class="k">${SUBM()} ₼</b></div>
  <div class="r"><span>${t('Vaxt')}</span><span>${t('hər gün sifariş, gözləmə')}</span><b class="k">${t('bir dəfə qurulur')}</b></div>
  <div class="r"><span>${t('Sağlamlıq')}</span><span>${t('təsadüfi seçim')}</span><b class="k">${t('dietoloq balansı')}</b></div>
  <p class="sv">${t('Ayda')} ~${save()} ₼ ${t('qənaət')} · −${pct()}%</p></section>
 <h2 class="mn330h">${t('Necə işləyir')}</h2>
 <ol class="mn255st">${['Abunəni başlat — 20 iş günü','Hər gün nahar modelini seç: ətli, toyuqlu, balıqlı','Sabahkı naharı bu gün 14:00-dək dəyiş','Allergiyanı və sevmədiyin tərkibləri qeyd et — menyu sənə uyğunlaşır'].map(x=>`<li>${t(x)}</li>`).join('')}</ol>
 <div class="mn330m">${MODS.map(([n,im])=>`<span>${IMG(im)?`<img src="${E(IMG(im))}" alt="" loading="lazy">`:''}<b>${t(n)}</b></span>`).join('')}</div>
 <button class="btn full" data-act="mn330go" data-c120="cta">${t('Nahar abunəsini başlat')} · ${SUBM()} ₼ / ${t('ay')}</button>
 <button type="button" class="lnk" data-go="#lunchbox">${t('Bu həftənin nahar menyusuna bax')}<span class="k521ar" aria-hidden="true"></span></button>`];}
A330();function A330(){const A=M.ACT||{};A.mn330go=()=>{try{if(A.ab322k)A.ab322k(null,'lunch');}catch(e){}M.go('#abune-balans');};}
function korp(){const v=KF();const C=window.KAHI_CONTACT||M.KAHI_CONTACT||{phone:'+994502521040',whatsapp:'994502521040'};
 return ['nutrition',`${M.back?M.back('#nutrition-mk','Menyu'):''}<header><p class="ti-eyebrow">${t('Korporativ nahar')}</p><h1 class="h1">${t('Şirkətin üçün təklif al')}</h1><p class="lead">${t('Məlumatları yaz — KAHI komandası şərtləri, menyunu və qiyməti səninlə razılaşdırır. Sonra əməkdaşlar abunə kodu ilə qoşulur.')}</p></header>
 <ol class="mn255st">${['Müraciət et','KAHI şərtləri razılaşdırır','Əməkdaşlar kodla qoşulur','Hər gün sabahkı naharı seçirlər'].map(x=>`<li>${t(x)}</li>`).join('')}</ol>
 ${S330?`<section class="mn330tier" aria-label="${E(t('Komanda qiyməti'))}"><h2 class="mn330h">${t('Komanda böyüdükcə qiymət enir')}</h2>
  <div class="tg"><span><small>${t('Fərdi abunə')}</small><b>${fm(day())} ₼</b><em>${t('gündə')}</em></span>${CT.map(([n,p])=>`<span class="on"><small>${n}+ ${t('əməkdaş')}</small><b>${fm(day()*(1-p/100))} ₼</b><em>−${p}%</em></span>`).join('')}</div>
  <p class="nt">${t('Bir nahar üçün, abunə ilə. Şirkət payı və əməkdaş payı müqavilədə razılaşdırılır.')} ${(()=>{try{return localStorage.getItem('kahi_sahib')==='1'}catch(e){return false}})()?`<i>${t('DEMO qiymət — sahib təsdiqi gözlənilir.')}</i>`:`${t('Dəqiq qiymət təklifdə göstərilir.')}`}</p></section>
 <section class="mn330per"><h2 class="mn330h">${t('Hər əməkdaş öz menyusunu fərdiləşdirir')}</h2>
  <ul class="mn330b">${['Nahar modelini siyahıdan seçir — ətli, toyuqlu, balıqlı və s.','Seçimi əvvəlki gün 14:00-dək dəyişə bilir','Allergiyasını qeyd edir — allergenli yemək ona düşmür','Sevmədiyi tərkibləri qeyd edir — menyu ona görə uyğunlaşır'].map(x=>`<li>${sv('check',16)}${t(x)}</li>`).join('')}</ul>
  <p class="nt">${t('Şirkət əməkdaşın nə yediyini və sağlamlıq məlumatını görmür — yalnız sifariş sayını.')}</p></section>`:''}
 <form class="mn255f" onsubmit="return false">${F.map(([k,l,ac])=>`<label>${t(l)}${['co','nm','ph','n'].includes(k)?' *':''}<input data-k="${k}" value="${E(v[k]||'')}" autocomplete="${ac}" ${k==='ph'?'inputmode="tel"':k==='n'?'inputmode="numeric"':''}></label>`).join('')}</form>
 <div class="mn255cta">${cta()}</div>
 ${C.phone?`<a class="btn o full" href="tel:${E(C.phone)}">${t('Zəng et')}</a>`:''}
 <button type="button" class="lnk" data-go="#corp">${t('Şirkət kodun var? Kodla qoşul')}<span class="k521ar" aria-hidden="true"></span></button>
 ${M.note?M.note(t('Mesajı sən özün göndərirsən — tətbiq heç nə avtomatik göndərmir. Maketdə müraciət serverdə saxlanmır.')):''}`];}
document.addEventListener('input',e=>{const i=e.target.closest&&e.target.closest('.mn255f input');if(!i)return;KF()[i.dataset.k]=i.value;try{M.save();}catch(x){}
 const c=document.querySelector('.mn255cta');if(c)c.innerHTML=cta();});
const sO=R.sub;R.sub=function(b,c){if(b==='nahar'&&S330)return nahar();if(b==='korp')return korp();return sO?sO.apply(this,arguments):korp();};
const css=`.mn330 .mn330vs{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;padding:12px;border-radius:16px;background:#FFFFFF;border:1px solid #E8DFD4}
.mn330vs .a,.mn330vs .b{display:flex;flex-direction:column;gap:2px}.mn330vs small{font-size:.75rem;color:#62575B}
.mn330vs s{font-size:1.125rem;color:#62575B}.mn330vs .b b{font-size:1.5rem;font-weight:700;color:#195435;line-height:1.1}.mn330vs em{font-style:normal;font-size:.75rem;color:#62575B}
.mn330vs .ar{color:#8F8278;font-size:1.25rem}
.mn330vs .sv{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding-top:8px;border-top:1px dashed #E8DFD4;font-weight:700;color:#195435;font-size:.9375rem}.mn330vs .sv small{font-weight:600;color:#195435}
.mn330b{list-style:none;margin:0;padding:0;display:grid;gap:6px}.mn330b li{display:flex;gap:8px;align-items:flex-start;font-size:.875rem;line-height:1.4;color:#22191D}.mn330b li svg{flex:none;color:#195435;margin-top:2px}
.mn330two button{flex-direction:column;align-items:flex-start!important;text-align:left;gap:4px!important;padding:12px!important;min-height:96px}
.mn330two button small{font-size:.75rem;color:#62575B;font-weight:600}
.mn330cmp{background:#FFFFFF;border:1px solid #E8DFD4;border-radius:16px;padding:6px 14px 12px;margin:12px 0}
.mn330cmp .r{display:grid;grid-template-columns:1.1fr 1fr 1fr;gap:8px;padding:10px 0;border-bottom:1px solid #F3EDE4;font-size:.8125rem;color:#62575B;align-items:center}
.mn330cmp .r.h{font-size:.75rem}.mn330cmp .r b{color:#22191D}.mn330cmp .r .k{color:#195435}
.mn330cmp .sv{margin:10px 0 0;font-weight:700;color:#195435}
.mn330h{font-size:1.0625rem;margin:18px 0 8px}
.mn330m{display:flex;gap:10px;margin:12px 0 16px}.mn330m span{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:.8125rem}
.mn330m img{width:72px;height:72px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #FFFFFF,0 0 0 4px #E8DFD4}
.mn330tier .tg{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.mn330tier .tg span{display:flex;flex-direction:column;gap:2px;padding:10px;border-radius:14px;background:#FFFFFF;border:1px solid #E8DFD4}
.mn330tier .tg span.on{border-color:#195435}.mn330tier .tg b{font-size:1.125rem;color:#22191D}.mn330tier .tg span.on b{color:#195435}
.mn330tier .tg small,.mn330tier .tg em{font-size:.75rem;color:#62575B;font-style:normal}
.mn330tier .nt,.mn330per .nt{font-size:.75rem;color:#62575B;margin:8px 0 0}.mn330tier .nt i{font-style:normal;color:#8A4B00}
.mn255{display:grid;gap:12px;margin:16px 0}.mn255 h2{font-size:1.0625rem;font-weight:700;margin:0}
.mn255sub{display:grid;gap:10px;padding:16px;border-radius:20px;background:var(--ti-bg,#FBEBDD);border:1px solid var(--ti-line,#F6E6DA)}
.mn255sub .hd{display:flex;align-items:center;gap:8px;color:var(--ti,#A4502A)}.mn255sub .hd h2{color:var(--ink)}.mn255sub p{margin:0;color:var(--muted,#555)}
.mn255sub .two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.mn255sub .two button{display:grid;justify-items:center;gap:6px;min-height:72px;padding:12px 6px;border-radius:16px;background:#fff;border:1px solid var(--ti-line,#F6E6DA);font:inherit;color:var(--ink)}
.mn255sub .two svg{color:var(--ti,#A4502A)}.mn255 .lnk{justify-self:start;color:var(--ti,#A4502A);font-weight:600;background:none;border:0;padding:6px 0;font:inherit;min-height:44px}
.mn255act{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:12px;background:#fff;border:1px solid var(--ti-line);font:inherit;color:var(--ink)}.mn255act span{flex:1;text-align:left;font-weight:600}
.mn255c{display:flex;gap:12px;align-items:stretch;width:100%;text-align:left;padding:10px;border-radius:16px;background:#fff;border:1px solid var(--line,#E7E1D8);font:inherit;color:var(--ink)}
.mn255c img,.mn255c .ph{flex:none;width:96px;height:96px;border-radius:16px;object-fit:cover;background:var(--ti-soft,#f4efe8)}
.mn255c .t{display:grid;gap:4px;align-content:center;min-width:0}.mn255c b{font-size:1.0625rem}.mn255c small{color:var(--muted,#666)}.mn255c .go{color:var(--ti,#A4502A);font-weight:600;font-size:14px}
.mn255st{margin:8px 0 14px;padding-left:20px;display:grid;gap:4px}.mn255f{display:grid;gap:10px;margin-bottom:12px}.mn255f label{display:grid;gap:4px;font-weight:600;font-size:14px}.mn255f input{min-height:44px;padding:8px 12px;border-radius:12px;border:1px solid var(--line,#ddd);font:inherit;font-size:16px}
.mn325pl{display:grid;gap:6px;width:100%;margin:4px 0;padding:16px;border-radius:16px;border:1px solid #E8DFD4;background:#FFFFFF;box-shadow:0 8px 24px rgba(34,25,29,.08);font:inherit;color:#22191D;text-align:left;cursor:pointer}.mn325pl .e{font-size:.75rem;font-weight:600;color:#4F6A1E}.mn325pl b{font-size:1.125rem;font-weight:700}.mn325pl .lg{display:flex;gap:8px;margin:4px 0}.mn325pl .lg img{width:64px;height:48px;object-fit:contain;padding:4px;border:1px solid #E8DFD4;border-radius:12px;background:#FFFFFF}.mn325pl small{font-size:.8125rem;color:#62575B;line-height:1.4}.mn325pl .go{font-size:.875rem;font-weight:700;color:#A02240}
.mn255pl{display:flex;align-items:center;gap:10px;padding:12px;border-radius:12px;font-size:calc(.875rem * var(--ts,1));border:1px dashed var(--ti-line,#ddd);background:transparent;font:inherit;color:var(--ink);text-align:left}.mn255pl span{flex:1;font-size:calc(.875rem * var(--ts,1))}`+(S330?`
html body #view .k34:has(#v133p) .k34hero,html body #view .k34:has(#v133p) .k34hd [data-cm233],html body #view .k34:has(#v133p) .k34hd [data-go="#fav"],html body #view .v61vl>.row.sp{display:none!important}
html body #view .k34:has(#v133p) .k34hd{margin:0 0 4px!important;justify-content:flex-end}
html body #view .s234ch.c330{display:block!important;margin:4px -16px 12px!important;padding:6px 0 8px!important}
html body #view .c330 .s234cs{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:12px!important;overflow-x:auto!important;scrollbar-width:none;padding:2px 16px}
html body #view .c330 .s234cs::-webkit-scrollbar{display:none}
html body #view .c330 .c330i,html body #view .c330 .f1chip{flex:none!important;width:72px!important;min-height:0!important;display:flex!important;flex-direction:column!important;align-items:center!important;gap:6px!important;background:none!important;border:0!important;box-shadow:none!important;outline:0!important;padding:0!important;font-size:.75rem!important;line-height:1.2!important;color:#22191D!important;text-align:center;white-space:normal!important}
html body #view .c330 .c330p,html body #view .c330 .f1chip::before{width:60px;height:60px;border-radius:50%;border:2px solid #E8DFD4;background:#FFFFFF;padding:2px;display:grid;place-items:center;color:#A02240;box-sizing:border-box;overflow:hidden}
html body #view .c330 .f1chip::before{content:'';background:#FBEAED center/26px no-repeat;border-color:#FBEAED}
html body #view .c330 .f1chip[data-v="chef"]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23A02240' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 14a4 4 0 1 1 1.5-7.7A5 5 0 0 1 16.5 6.3 4 4 0 1 1 18 14v5H6z'/%3E%3Cpath d='M6 17h12'/%3E%3C/svg%3E")}
html body #view .c330 .f1chip[data-v="codes"]::before{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23A02240' stroke-width='1.8' stroke-linecap='round'%3E%3Cpath d='M19 5 5 19'/%3E%3Ccircle cx='7' cy='7' r='2.5'/%3E%3Ccircle cx='17' cy='17' r='2.5'/%3E%3C/svg%3E")}
html body #view .c330 .c330p img{width:100%;height:100%;border-radius:50%;object-fit:cover}
html body #view .c330 [aria-pressed="true"] .c330p,html body #view .c330 .f1chip[aria-pressed="true"]::before{border-color:#A02240}
html body #view .c330 [aria-pressed="true"]{font-weight:600!important;color:#A02240!important}
html body #view .v61vl .chips{flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none;margin:0 -16px 8px!important;padding:2px 16px!important}
html body #view .v61vl .chips::-webkit-scrollbar{display:none}html body #view .v61vl .chips>*{flex:none!important}
html body:not(#_a):not(#_b):not(#_c):not(#_d) #view #v170q{border:0!important;box-shadow:none!important;background:transparent!important;outline:0!important}
html body #view .v61vl .v170s:focus-within{box-shadow:0 0 0 2px #A02240!important}
`:'');
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
/* V3.1.256-dizayn: Menyu yuxarısı konsept üslubunda — «KAHI Kitchen» alt yazısı + Səhər / Nahar / Şam foto kartları (real KAHI yeməkləri). ?s257=0 */
/* V3.1.262: Menyu konseptə daha yaxın — iri başlıq, kiçik şəkil (160 px), kalori çipləri gizli, tərkib 2 sətir. ?s262=0 */
const N262=!/[?&]s262=0\b/.test(QS);
const N268=!/[?&]s268=0\b/.test(QS);
if(!/[?&]s257=0\b/.test(QS)&&window.TI){
 const MEAL=[['morning','bf_avoomelette.webp','Səhər'],['lunch','s_chicken.webp','Nahar'],['home','lunch_beef.webp','Şam']];
 const tiles=()=>`<div class="mn257" data-mn257="1">${MEAL.map(([v,img,n])=>`<button type="button" data-act="v61cat" data-v="${v}">${IMG(img)?`<img src="${IMG(img)}" alt="" loading="lazy">`:''}<b>${t(n)}</b></button>`).join('')}</div>`;
 TI.on('menu',(v,h)=>{if(!/^#nutrition-(mk|kitchen)$/.test(String(h).split('?')[0])||owner())return;
  const hd=v.querySelector('.k34hero');if(hd&&!v.querySelector('.mn257l'))hd.insertAdjacentHTML('afterend',N262?`<p class="mn257l mn262"><b>${t('Hər gün sağlam və dadlı.')}</b>${t('KAHI mətbəxindən süfrənə.')}</p>`:`<p class="mn257l">${t('Hər gün sağlam və dadlı — KAHI mətbəxindən süfrənə.')}</p>`);
  const hero=v.querySelector('section.tim-hero')||v.querySelector('.k34hero');if(hero&&!v.querySelector('[data-mn257]'))hero.insertAdjacentHTML('afterend',tiles());
  /* V3.1.268 (§61 C): KAHI təklifləri — yalnız mövcud səhifələr; endirim faizi təsdiqlənməyib → açıq yazılır. ?s268=0 */
  if(N268&&!v.querySelector('.mn268')){const tl=v.querySelector('[data-mn257]');if(tl)tl.insertAdjacentHTML('afterend',`<section class="mn268"><div class="hd"><b>${t('KAHI təklifləri')}</b></div><div class="row">
   <button type="button" data-go="#kitchen-deals">${IMG('quinoa.webp')?`<img src="${IMG('quinoa.webp')}" alt="" loading="lazy">`:''}<span><b>${t('Həftənin təklifləri')}</b><small>${t('Nümunə · endirim faizi təsdiqlənməyib')}</small></span></button>
   <button type="button" data-go="#codes">${IMG('d_tiramisu.webp')?`<img src="${IMG('d_tiramisu.webp')}" alt="" loading="lazy">`:''}<span><b>${t('Bonuslar və promokodlar')}</b><small>${t('Kodunu daxil et, bonusunu gör')}</small></span></button></div></section>`);}});
 const c3=document.createElement('style');c3.textContent=`.mn257l{margin:-4px 0 12px;color:var(--muted,#666)}.mn257{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:12px 0}
.mn257 button{display:grid;padding:0;overflow:hidden;border-radius:16px;background:#fff;border:1px solid var(--line,#E7E1D8);font:inherit;color:var(--ink)}
.mn257 img{width:100%;height:78px;object-fit:cover;display:block}.mn257 b{padding:8px 4px 10px;text-align:center;font-size:1rem}
.k34hero img{max-height:190px;object-fit:cover}
.mn268{margin:4px 0 14px;display:grid;gap:8px}.mn268 .hd b{font-size:1.0625rem}.mn268 .row{display:grid;grid-template-columns:1fr 1fr;gap:8px}.mn268 button{display:grid;padding:0;overflow:hidden;border-radius:16px;background:#fff;border:1px solid var(--line,#E7E1D8);font:inherit;color:var(--ink);text-align:left}.mn268 img{width:100%;height:72px;object-fit:cover;display:block}.mn268 span{display:grid;gap:2px;padding:8px 10px 10px}.mn268 small{color:var(--muted,#666);font-size:.75rem}
${N262?`.mn262 b{display:block;font-size:1.375rem;line-height:1.25;color:var(--ink,#1d1d1b);margin-bottom:2px}
#view section.tim-hero .tim-ph{height:160px!important;min-height:0!important;max-height:160px!important;aspect-ratio:auto!important;overflow:hidden}#view section.tim-hero .tim-ph img{width:100%;height:160px!important;max-height:160px!important;object-fit:cover}
#view section.tim-hero .tim-kv{display:none!important}
#view section.tim-hero .tim-d{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}`:''}`;document.head.appendChild(c3);}
M.MN255={menuSec,planSec,on:()=>!owner()&&!onB()};/* V3.1.303: ta297 MENYU A görünüşü menuSec-i istifadə edir */
})();
