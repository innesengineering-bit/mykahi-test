/* MyKAHI V3.1.35 · Qidalanma tabı = hub / yönləndirici əsas ekran (sahibin analizi, 17.11.2026 08:57).
   Əsas ekranda yalnız ən vacib girişlər:
     1) Fərdi planım (plan varsa: status + kiçik «bu gün plandan» göstəricisi) / Fərdi plan qur
     2) KAHI Mətbəxi → #nutrition-mk (V2 «Sağlam Mətbəx»: Menyu · Reseptlər · Paketlər, Bu gün nə yeyim?, LançBox, seçmələr)
     3) Şərtli: Korporativ qidalanma (yalnız şirkət üzvlüyü olanda) · yoxdursa Bugünkü sifariş/abunə statusu
     4) Sifarişlərim — qısa status bloku
     5) Kompakt alətlər: FoodScan · Sevimlilər · Abunəm · Daha çox
   Daxili səhifələr: #nutrition-mk (KAHI Mətbəxi), #nutrition-myplan (Fərdi planım), #nutrition-stats (Qidalanma göstəricilərim),
   #corp (Korporativ — mövcud), #profile-orders (Sifarişlərim — mövcud).
   Piramida, böyük göstərici paneli, «Bu gün nə yeyim?», populyar yeməklər əsas ekrandan çıxdı — daxili səhifələrdədir.
   InBody və SensiTest maketdə hələ yoxdur — «Tezliklə» kimi göstərilir, nəticə uydurulmur. Sağlamlıq razılığı olmadan
   Fərdi planım və Göstəricilərim açılmır (legal31 qapısı). */
(function(){
'use strict';
const M=window.MK;const {t,E,sv,money}=M;
const S=()=>M.ST;const R=M.ROUTES;
const arrow=`<span class="ar33" aria-hidden="true">→</span>`;
const ready=()=>!!(S().profile&&S().profile.setup&&M.goal());
const subOn=()=>{const s=S().sub;return !!(s&&s.status&&s.status!=='none'&&s.status!=='cancelled');};
const actOrd=()=>(S().orders||[]).filter(o=>o&&(o.stage||0)<3);
const unread=()=>{try{return (S().notif||[]).filter(n=>n&&!n.read).length;}catch(e){return 0;}};
const N0=n=>Math.round(n||0).toLocaleString('az-AZ').replace(/,/g,' ');
const gate=b=>!(M.LEGAL&&M.LEGAL.hltOk&&!M.LEGAL.hltOk());
const st=()=>M.nutritionToday();
const back=(h,l)=>M.back(h,l);
const row=(go,ic,tone,n,d,right)=>`<button class="card li" data-go="${go}"><span class="ic${tone?' '+tone:''}">${sv(ic,20)}</span><span class="t"><b>${t(n)}</b>${d?`<small>${d}</small>`:''}</span>${right||`<span class="chev">${sv('chev',16)}</span>`}</button>`;
const soon=`<span class="pill">${t('Tezliklə')}</span>`;

/* V3.1.37 · Hub — analiz sənədinin sırası ilə, vahid kart üslubu (sahib 17.11 09:28: «məntiqi ardıcıllıq, dizayna özən»).
   Sıra (analiz §3 və §6): Başlıq (loqo + axtarış/bildiriş/profil) → Salamlama (ad, bir cümlə, çatdırılma çipi)
   → 1 Fərdi planım (status + CTA) / Fərdi plan qur → 2 KAHI Mətbəxi (qısa izah + CTA) → 3 Sifarişlərim (aktiv sifariş/abunə önizləmə)
   → 4 Korporativ qidalanma (yalnız şirkət üzvlüyü olanda) → 5 Kompakt alətlər (FoodScan · Sevimlilər · Abunəlik · Daha çox).
   Üslub: bütün kartlar ağ, 1 px xətt, radius 22, eyni kölgə və 16 px daxili boşluq; yalnız əsas kart (Fərdi plan) açıq tintdə;
   bölmə başlıqları eyni ölçüdə; hər kartda bir əsas hərəkət. */
const IMG={mk:'b_salmon_chickpea.webp',plan:'b_veggie.webp'};
const STG=['Qəbul edildi','Hazırlanır','Yoldadır','Çatdırıldı'];
function vHub(){const u=unread();const pl=ready();const g=M.goal();const d=pl?st():null;const nm=(S().profile&&S().profile.name)||'';
 const ad=(S().addrs||[])[0];
 const head=`<header class="nh36t"><img class="nh36lg" src="assets/img/a-3771da14b8.png" alt="KAHI — Diaqnozdan süfrəyə">
  <span class="row"><button class="icb" data-go="#nutrition-kitchen" aria-label="${E(t('Axtar'))}">${sv('search',20)}</button><button class="icb" data-go="#notif" aria-label="${E(t('Bildirişlər'))}${u?' — '+u+' '+E(t('yeni')):''}">${sv('bell',20)}${u?`<span class="dot"></span>`:''}</button><button class="icb pf33" data-go="#profile" aria-label="${E(t('Profilim'))}">${sv('user',20)}</button></span></header>
 <section class="nh36h"><h1 class="hi33">${t('Salam')}${nm?', '+E(nm):''}! <span aria-hidden="true">👋</span></h1>
  <p>${t('KAHI ilə şəxsi qidalanma planın, sağlam mətbəx və sifarişlərin bir yerdə.')}</p>
  <button class="nh36ad" data-go="#nutrition-cart">${sv('truck',16)}<span>${ad?E(t('Çatdırılma'))+': '+E(ad.a||ad.n):E(t('Çatdırılma ünvanı seç'))}</span>${sv('chev',14)}</button></section>`;
 /* 1 · Fərdi plan — əsas kart */
 const pct=d&&d.tot?Math.min(100,Math.round(d.kc/d.tot*100)):0;
 const plan=pl?`<section class="c37 hl37 nh36p" aria-labelledby="p37h">
   <div class="p37top"><div class="p37tx"><span class="ey33 g">${sv('cal',15)} ${t('Fərdi planım')}</span><b class="ct37" id="p37h">${E(t(g.t))}</b><span class="pill ok">${t('Plan aktivdir')}</span></div>
    <span class="nh36r" style="--p:${pct}" role="img" aria-label="${E(t('Bu gün plandan yeyilən'))} ${pct}%"><b>${pct}%</b><small>${t('bu gün')}</small></span></div>
   <div class="p37st"><span><small>${t('Öyün')}</small><b>${d.done}<i>/${d.n}</i></b></span><span><small>${t('Enerji')}</small><b>${N0(d.kc)}<i>/${N0(d.tot)} kkal</i></b></span><span><small>${t('Zülal')}</small><b>${N0(d.pr)}<i>/${N0(d.ptot)} q</i></b></span></div>
   <div class="p37ac"><button class="btn33 full" data-go="#nutrition-myplan">${t('Planıma bax')}</button><button class="b37o" data-go="#nutrition-stats">${t('Göstəricilərim')}</button></div></section>`
  /* V3.1.40 · yeni istifadəçi: aktiv plan kartının eyni quruluşu — plan qurulmayıb, rəqəmlər boş, bir CTA (sahib 17.11 11:19) */
  :`<section class="c37 hl37 nh36p p40n" aria-labelledby="p37h">
   <div class="p37top"><div class="p37tx"><span class="ey33 g">${sv('cal',15)} ${t('Fərdi planım')}</span><b class="ct37" id="p37h">${t('Plan hələ qurulmayıb')}</b><span class="pill">${t('5 addım · ~3 dəq')}</span></div>
    <span class="nh36r" style="--p:0" role="img" aria-label="${E(t('Plan qurulmayıb'))}: 0 / 5 ${E(t('addım'))}"><b>0/5</b><small>${t('addım')}</small></span></div>
   <div class="p37st p40e" aria-hidden="true"><span><small>${t('Öyün')}</small><b>—</b></span><span><small>${t('Enerji')}</small><b>—<i> kkal</i></b></span><span><small>${t('Zülal')}</small><b>—<i> q</i></b></span></div>
   <small class="p40h">${t('Məqsədini, ölçülərini və allergiyalarını de — gündəlik öyün, enerji və zülal hədəfin hesablansın.')}</small>
   <div class="p37ac"><button class="btn33 full" data-go="#nutrition-goal">${t('Fərdi plan qur')}</button></div></section>`;
 /* 2 · KAHI Mətbəxi */
 const ln=M.k34&&M.k34.lunchNow&&M.k34.lunchNow();
 const mk=`<section class="sec37"><h2 class="h37">${t('KAHI Mətbəxi')}</h2>
  <button class="c37 nh36kb" data-go="#nutrition-mk"><span class="k37im"><img src="${(window.IMGD[IMG.mk])||""}" alt="" loading="lazy">${ln?`<span class="nh36kl">${t('Nahar vaxtı · LançBox')}</span>`:''}</span>
   <span class="k37tx"><b class="ct37">${t('Hazır sağlam yemək və reseptlər')}</b><small>${t('Menyu, reseptlər və KAHI paketləri — planına uyğun seçimlərlə.')}</small><span class="cta33 g">${t('Mətbəxə keç')} <span class="ar33" aria-hidden="true">→</span></span></span></button></section>`;
 /* 3 · Sifarişlərim — önizləmə */
 const ao=actOrd();const so=subOn();const o=ao[0];
 const prev=o?`<span class="o37s"><b>${t('Sifariş')} ${E(o.id)}</b> · ${t(STG[o.stage||0])}</span><span class="o37d">${STG.slice(0,3).map((x,i)=>`<i class="${i<=(o.stage||0)?'on':''}"></i>`).join('')}</span>`
  :so?`<span class="o37s"><b>${t('Abunə aktivdir')}</b> · ${t('növbəti çatdırılma abunə səhifəsində')}</span>`:`<span class="o37s">${t('Aktiv sifariş yoxdur')} · ${t('tarixçə və abunələr burada')}</span>`;
 const ord=`<section class="sec37"><h2 class="h37">${t('Sifarişlərim')}</h2><button class="c37 nh35o o37" data-go="#profile-orders"><span class="ic">${sv('list',20)}</span><span class="t">${prev}</span>${ao.length?`<span class="tl32b nh35b">${ao.length}</span>`:''}<span class="chev">${sv('chev',16)}</span></button></section>`;
 /* 4 · Korporativ — şərtli */
 const c=S().corp;
 const corp=c?`<section class="sec37"><h2 class="h37">${t('Korporativ qidalanma')}</h2><button class="c37 nh36c" data-go="#corp"><span class="c37av">${E((c.n||'?').trim()[0])}</span><span class="t"><b>${E(c.n)}</b><small>${E(t(c.lim||''))}</small></span><span class="chev">${sv('chev',16)}</span></button></section>`:'';
 /* 5 · alətlər */
 const T=[['FoodScan','#scan',s=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4M8 12h8"/></svg>`],
  ['Sevimlilər','#fav',s=>sv('heart',s)],['Abunəm',so?'#sub-active':'#sub-start',s=>sv('cal',s)],['Daha çox','#tools',s=>sv('plus',s)]];
 const tools=`<section class="sec37 tl32s"><h2 class="h37 tl32h">${t('Alətlər')}</h2><div class="c37 t37"><div class="tl32g">${T.map(([l,h,ic])=>`<button class="tl32" data-go="${h}"><span class="tl32i">${ic(20)}</span><span>${t(l)}</span></button>`).join('')}</div></div></section>`;
 return `<section class="nh35w nh36 n37">${head}${plan}${mk}${ord}${corp}${tools}</section>`;}

function vMyPlan(){const p=S().profile;const g=M.goal();const pl=ready();
 const hd=`${back('#nutrition','Qidalanma')}<header><p class="ey">${t('Qidalanmam')}</p><h1 class="h1">${t('Fərdi planım')}</h1><p class="lead">${t('Planın sənin məlumatlarına görə qurulur. Hər birini dəyişə bilərsən — plan yenidən hesablanır.')}</p></header>`;
 const top=pl?(()=>{const d=st();return `<section class="c33 hl35 nh35p"><span class="ey33 g">${sv('cal',15)} ${t('Məqsəd')}</span><b class="ct33">${E(t(g.t))}</b><small>${E(t(g.d))}</small>
   <small>${t('Gündəlik plan')}: ${d.n} ${t('öyün')} · ${N0(d.tot)} ${t('kkal')} · ${N0(d.ptot)} ${t('q zülal')}</small>
   <div class="row nh35a"><button class="btn33" data-go="#nutrition-plan">${t('Bu günün planı')} ${arrow}</button><button class="lnk33" data-go="#nutrition-result">${t('Plan nəticəsi')} ${arrow}</button></div></section>`;})()
  :`<section class="c33 hl35 nh35p"><b class="ct33">${t('Plan hələ qurulmayıb')}</b><small>${t('4 qısa addım: məqsəd, ölçülər, məhdudiyyətlər, nəticə.')}</small><div class="nh35a"><button class="btn33" data-go="#nutrition-goal">${t('Planı qur')} ${arrow}</button></div></section>`;
 const sexT={m:'Kişi',f:'Qadın'}[p.sex]||'';
 const meas=[p.height?p.height+' sm':'',p.weight?p.weight+' kq':'',p.age?p.age+' '+t('yaş'):'',sexT?t(sexT):''].filter(Boolean).join(' · ')||t('daxil edilməyib');
 const alg=(p.allergies||[]).length?(p.allergies||[]).map(a=>t(a)).join(', '):t('yoxdur');
 const mine=`<section class="nh35s"><h2 class="h33">${t('Məlumatlarım')}</h2>
  ${row('#nutrition-goal','trend','','Məqsəd',g?E(t(g.t)):t('seçilməyib'))}
  ${row(subOn()?'#sub-active':'#sub-start','cal','','Abunəm',subOn()?t('Abunə aktivdir — çatdırılma, fasilə, menyu'):t('Planına uyğun abunə başlat'))}
  ${row('#nutrition-body','scale','','Boy, çəki, yaş, cins',E(meas))}
  ${row('#nutrition-limits','info','w','Allergiya və məhdudiyyətlər',E(alg))}</section>`;
 const lab=`<section class="nh35s"><h2 class="h33">${t('Analiz və ölçmələr')}</h2>
  ${row('#nutrition-body','book','s','Bədən göstəriciləri',p.inbody?E(p.inbody.file):t('InBody, Tanita və s. — planı dəqiqləşdirir'))}
  ${row('#nutrition-med','book','s','SensiTest (sitotoksik test)',(p.sensi||[]).length?(p.sensi||[]).map(x=>E(t(x.n))+' · '+x.m+' '+t('ay')).join(', '):t('Qida həssaslığı — menyudan çıxarılacaq məhsullar'))}
  ${row('#results','book','s','Laborator analizlərim',t('Kompas › İrəliləyiş'))}</section>`;
 const fem=p.sex==='f'?`<section class="nh35s"><h2 class="h33">${t('Xüsusi hallar')}</h2>
  ${row('#pk-mom360','heart','o','Hamiləlik və ya əmizdirmə',t('Mom360 — mütəxəssis nəzarəti ilə'),soon)}</section>`:'';
 const pk=`<section class="nh35s"><h2 class="h33">${t('Sənə uyğun')}</h2>${row('#nutrition-packages','pkg','','Uyğun KAHI paketi',t('Məqsədinə və planına görə'))}</section>`;
 return hd+top+mine+lab+fem+pk+M.note(t('Maket: SensiTest (PDF və ya şəkil) və bədən göstəriciləri sənədi (PDF) oxunur; hər rəqəm təsdiqdən əvvəl yoxlanır.'));}

function vStats(){const hd=`${back('#nutrition','Qidalanma')}<header><p class="ey">${t('Qidalanmam')}</p><h1 class="h1">${t('Qidalanma göstəricilərim')}</h1><p class="lead">${t('Planına görə bu gün nə qədər yemisən. Rəng qiyməti və diaqnoz yoxdur.')}</p></header>`;
 if(!ready())return hd+`<section class="c33 hl35 nh35p"><b class="ct33">${t('Göstəricilər planla başlayır')}</b><small>${t('Plan qurulandan sonra enerji, zülal, yağ və karbohidrat burada görünəcək.')}</small><div class="nh35a"><button class="btn33" data-go="#nutrition-goal">${t('Planı qur')} ${arrow}</button></div></section>`;
 const d=st();const pct=d.tot?Math.min(100,Math.round(d.kc/d.tot*100)):0;const pp=d.ptot?Math.min(100,Math.round(d.pr/d.ptot*100)):0;
 const k=`<section class="c33 nh35g"><div class="row sp"><b class="ct33">${t('Bu gün plandan')}</b><b class="nh35n">${pct}%</b></div>
  <div class="nh35m"><span><small>${t('Enerji')}</small><b>${N0(d.kc)} / ${N0(d.tot)} ${t('kkal')}</b><span class="bar"><i style="width:${pct}%"></i></span></span>
  <span><small>${t('Zülal')}</small><b>${N0(d.pr)} / ${N0(d.ptot)} q</b><span class="bar"><i style="width:${pp}%"></i></span></span>
  <span><small>${t('Öyün')}</small><b>${d.done} / ${d.n}</b><span class="bar"><i style="width:${d.n?Math.round(d.done/d.n*100):0}%"></i></span></span></div>
  <button class="lnk33" data-go="#nutrition-plan">${t('Öyünü «Yedim» qeyd et')} ${arrow}</button></section>`;
 const py=M.pyramid?M.pyramid(true):'';
 const salt=`<section class="c33 nh35g"><b class="ct33">${t('Duz')}</b><small>${t('Tövsiyə olunan gündəlik hədd')}: ≤ 2 300 ${t('mq natrium')} · ${t('Mənbə: ABŞ qidalanma tövsiyələri (V2 ilə eyni)')}</small></section>`;
 const tip=`<section class="c33 nh35g"><b class="ct33">${t('Gün üçün tövsiyə')}</b><small>${d.done===0?t('Bu gün hələ öyün qeyd olunmayıb — ilk öyündən sonra göstəricilər dolmağa başlayacaq.'):pp<50&&d.done>=d.n/2?t('Zülal planından geridəsən — növbəti öyündə zülallı seçim et.'):t('Plan üzrə gedirsən — növbəti öyünü də qeyd etməyi unutma.')}</small></section>`;
 const res=`<section class="nh35s"><h2 class="h33">${t('Nəticələr')}</h2>
  ${row('#nutrition-body','book','s','Bədən göstəriciləri',S().profile.inbody?t('Bədən yağı')+' '+String(S().profile.inbody.fat).replace('.',',')+'%':t('Əlavə edilməyib'))}
  ${row('#nutrition-med','book','s','SensiTest nəticələri',(S().profile.sensi||[]).length?(S().profile.sensi||[]).length+' '+t('məhsul menyudan çıxarılıb'):t('Əlavə edilməyib'))}
  ${row('#scan','search','','FoodScan yoxlamaları',t('KAHI yeməyinin profilinə uyğunluğu'))}</section>`;
 return hd+k+py+salt+tip+res;}

const nO=R.nutrition;
R.nutrition=(b,c)=>{
 if(!b||b==='hub')return ['nutrition',vHub()];
 if(b==='myplan'||b==='stats'){if(!gate())return nO('plan',c);return ['nutrition',b==='myplan'?vMyPlan():vStats()];}
 return nO(b,c);};
/* Ana səhifənin «Necə qidalanım?» kartı hub-a aparır (#nutrition) — dəyişmir */
})();
