/* MyKAHI V3.1.332 · «Bilirsənmi?» — gündəlik az fakt + viktorina + KAHI hədiyyəsi (sahib 2026-12-08):
   «hər gün limitli məlumat verək, hər gün yenilənsin; aktiv istifadəçiyə köhnələrindən viktorina — qarşılığında KAHI-dan hədiyyə/endirim;
   bizə biliksiz yox, bilikli müştəri lazımdır».
   Qaydalar (reyestr Q1–Q5):
   - Hər gün 3 yeni fakt (30 faktlıq bazadan ardıcıl; 10 gündən sonra dövr təkrarlanır). Oxunanlar «Əvvəl oxuduqların»da qalır.
   - Viktorina: ən azı 6 fakt oxunubsa (≈ 3 fərqli gün gəlib), həftədə 1 dəfə; 3 sual yalnız əvvəlki günlərin faktlarından — «Fakt, yoxsa mif?».
   - 3/3 düz → hədiyyə kodu BILIK-xxxx: növbəti sifarişə −10%, 14 gün (DEMO — məbləğ sahib təsdiqi gözləyir). Kod «Promo kod / Bonuslarım»da görünür.
   - Maketdə endirim ödənişə avtomatik tətbiq olunmur (dürüst qeyd).
   V3.1.444 LF2 (B5, LT-14; sahib 2026-12-13): viktorina alışa bağlanmır — BILIK −10% kodu çıxdı; 3/3 → «Bilik nişanı» + bir pulsuz resept açılır
   (KAHI resept cədvəlindən, allergiyana uyğun olanlardan; alış keçidi yoxdur). Köhnə endirim kodu yalnız ?s444=0 ilə.
   Söndürücü: ?s332=0 (köhnə 30 faktlıq siyahı qayıdır). */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s332=0\b/.test(QS))return;
const M=window.MK;if(!M||!M.Q23||!M.ROUTES||!M.ACT)return;
const R=M.ROUTES,A=M.ACT,DYK=M.Q23.DYK||[];if(!DYK.length)return;
const t=s=>(M.t?M.t(s):s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sv=(n,z)=>(M.sv?M.sv(n,z):'');
const PER=3,QN=3,MIN_SEEN=6,PCT=10,DAYS=14;
const S444=!/[?&]s444=0\b/.test(QS);
const TODAY=()=>(M.TODAY?M.TODAY():new Date().toISOString().slice(0,10));
const dnum=k=>Math.floor(Date.parse(k+'T12:00:00Z')/864e5);
const U=()=>{const u=M.ST.ui;u.dq=u.dq||{};const q=u.dq;q.seen=q.seen||{};q.rw=q.rw||[];if(!q.d0)q.d0=TODAY();return q;};
const wk=k=>{const d=new Date(k+'T12:00:00Z');const day=(d.getUTCDay()+6)%7;d.setUTCDate(d.getUTCDate()-day+3);const y=new Date(Date.UTC(d.getUTCFullYear(),0,4));return d.getUTCFullYear()+'-W'+(1+Math.round(((d-y)/864e5-3+((y.getUTCDay()+6)%7))/7));};
const isOwner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
/* bugünkü 3 fakt: ilk gəlişdən keçən günə görə ardıcıl */
function todayIdx(){const q=U();const n=Math.max(0,dnum(TODAY())-dnum(q.d0));const L=[];for(let i=0;i<PER;i++)L.push((n*PER+i)%DYK.length);return L;}
function markSeen(){const q=U(),T=TODAY();let ch=0;todayIdx().forEach(i=>{if(!q.seen[i]){q.seen[i]=T;ch=1;}});if(ch&&M.save)M.save();}
const isMyth=i=>DYK[i][0]==='m';
function card(i,open){const x=DYK[i];const m=isMyth(i);
 return `<section class="card flat dq332f"><span class="pill s">${t(m?'Mif':'Fakt')}</span><b>${E(x[1])}</b>${open?`<p>${E(x[2])}</p><small class="muted">${E(x[3])}</small>`:''}</section>`;}
function activeRw(){const q=U(),T=TODAY();return q.rw.filter(r=>dnum(r.until)>=dnum(T)&&!r.used);}
function quizState(){const q=U(),T=TODAY();const old=Object.keys(q.seen).filter(i=>q.seen[i]!==T).map(Number);
 const seenN=Object.keys(q.seen).length;const done=q.qw===wk(T);return {old,seenN,done,can:!done&&seenN>=MIN_SEEN&&old.length>=QN};}
function quizHTML(){const q=U();const z=q.qz;if(!z)return '';const k=z.i;
 if(k>=z.qs.length){const ok=z.a.filter(Boolean).length;const r=z.rw;
  return `<section class="card dq332q" aria-live="polite"><b class="h2">${t('Viktorina bitdi')}: ${ok} / ${z.qs.length}</b>
   ${S444&&ok===z.qs.length?`<p>${t(z.rc?'Təbriklər! «Bilik nişanı» qazandın və yeni resept açıldı.':'Təbriklər! «Bilik nişanı» qazandın.')}</p>${badge()}${z.rc?rcpCard(z.rc,1):''}`
   :S444?`<p>${t('Hədiyyə üçün 3 sualın hamısına düz cavab lazımdır. Gələn həftə yeni viktorina açılacaq.')}</p>`
   :r?`<p>${t('Təbriklər! KAHI-dan hədiyyən')}: <b>−${PCT}%</b> ${t('növbəti sifarişə')}</p><p class="dq332c">${E(r.code)}</p><small class="muted">${t('Kod 14 gün etibarlıdır və «Promo kod» bölməsində saxlanılır.')} ${t('Maketdə endirim ödənişə avtomatik tətbiq olunmur.')}</small>${isOwner()?`<small class="muted">${t('DEMO — endirim məbləği sahib təsdiqini gözləyir.')}</small>`:''}<button class="btn o full" data-go="#codes">${t('Kodlarıma bax')}</button>`
   :`<p>${t('Hədiyyə üçün 3 sualın hamısına düz cavab lazımdır. Gələn həftə yeni viktorina açılacaq.')}</p>`}
   <button class="btn l full" data-act="dq332x">${t('Bağla')}</button></section>`;}
 const i=z.qs[k];const ans=z.a[k];
 return `<section class="card dq332q" aria-live="polite"><div class="row sp"><b class="h2">${t('Həftənin viktorinası')}</b><small class="muted">${k+1} / ${z.qs.length}</small></div>
  <p class="dq332s">«${E(DYK[i][1])}»</p><small class="muted">${t('Bu fakt, yoxsa mif?')}</small>
  ${ans==null?`<div class="grid2"><button class="btn o" data-act="dq332a" data-v="f">${t('Fakt')}</button><button class="btn o" data-act="dq332a" data-v="m">${t('Mif')}</button></div>`
  :`<p class="${ans?'dq332ok':'dq332no'}"><b>${ans?t('Düzdür!'):t('Düz deyil.')}</b> ${t(isMyth(i)?'Bu mifdir.':'Bu faktdır.')}</p><p>${E(DYK[i][2])}</p><button class="btn full" data-act="dq332n">${k+1<z.qs.length?t('Növbəti sual'):t('Nəticəni gör')}</button>`}</section>`;}
function view(){markSeen();const q=U();const T=TODAY();const tI=todayIdx();const st=quizState();
 const prev=Object.keys(q.seen).map(Number).filter(i=>!tI.includes(i)).sort((a,b)=>q.seen[b]<q.seen[a]?-1:1);
 const rw=S444?[]:activeRw();const rcp=S444?(q.rcp||[]).filter(k=>(M.REC||{})[k]):[];
 const quiz=q.qz?quizHTML():st.can?`<section class="card dq332i"><b class="h2">${t('Həftənin viktorinası açıqdır')}</b><p>${t(S444?'Oxuduğun faktlardan 3 sual. Hamısına düz cavab ver — «Bilik nişanı» və bir yeni resept qazan.':'Oxuduğun faktlardan 3 sual. Hamısına düz cavab ver — KAHI-dan növbəti sifarişə hədiyyə endirimi qazan.')}</p><button class="btn full" data-act="dq332s">${t('Viktorinaya başla')}</button></section>`
  :st.done?`<section class="card flat dq332i"><b>${t('Bu həftənin viktorinasını keçmisən.')}</b><small class="muted">${t('Yeni viktorina gələn həftə açılacaq.')}</small></section>`
  :`<section class="card flat dq332i"><b>${t('Viktorina')}</b><small class="muted">${t('Hər gün gəl və faktları oxu — 6 fakt oxuyandan sonra həftəlik viktorina açılır.')} ${t('Oxunub')}: ${st.seenN} / ${MIN_SEEN}</small></section>`;
 return `${M.back?M.back('#lifestyle','Lifestyle'):''}<header><p class="ey">${t('Bilirsənmi?')}</p><h1 class="h1">${t('Bu günün 3 faktı')}</h1><p class="lead">${t('Hər gün 3 yeni fakt — elmi mənbə ilə. Sabah yeniləri gələcək.')}</p></header>
 ${rw.length?`<button class="card flat li dq332r" data-go="#codes"><span class="ic">${sv('store',20)}</span><span class="t"><b>${t('Hədiyyə kodun var')}: ${E(rw[0].code)}</b><small class="muted">−${PCT}% · ${t('son gün')} ${E(rw[0].until)}</small></span></button>`:''}
 <div class="dq332l">${tI.map(i=>card(i,1)).join('')}</div>
 ${quiz}
 ${rcp.length?`<section class="card flat dq444s"><div class="row sp"><b class="h2">${t('Açdığın reseptlər')}</b>${badge()}</div>${rcp.slice().reverse().map(k=>rcpCard(k,0)).join('')}</section>`:''}
 ${prev.length?`<details class="card flat dq332p"><summary><b>${t('Əvvəl oxuduqların')}: ${prev.length}</b></summary><div class="dq332l">${prev.map(i=>card(i,1)).join('')}</div></details>`:''}
 ${M.note?M.note(t('Ümumi məlumatdır, şəxsi tibbi tövsiyə deyil.')):''}`;}
/* V3.1.444: nişan + resept (alış keçidi yoxdur) */
const RKEYS=()=>Object.keys(M.REC||{}).sort((a,b)=>a.localeCompare(b,'az'));
function pickRcp(){const K=RKEYS();if(!K.length)return null;const q=U();const got=new Set((q.rcp||[]).map(String));const al=((M.ST.profile||{}).allergies)||[];
 const ok=K.map((k,i)=>[k,i]).filter(([k,i])=>{const r=M.REC[k];return !got.has(k)&&r&&r.kcal<=1500&&r.g<=1200&&!(r.al||[]).some(a=>al.includes(a));});
 if(!ok.length)return null;return ok[dnum(TODAY())%ok.length][0];}
function badge(){const n=(U().rcp||[]).length;return `<div class="dq444b" role="img" aria-label="${E(t('Bilik nişanı'))}"><span aria-hidden="true">${sv('spark',20)}</span><b>${t('Bilik nişanı')}</b>${n>1?`<small>× ${n}</small>`:''}</div>`;}
function rcpCard(k,open){const r=(M.REC||{})[k];if(!r)return '';
 return `<details class="card flat dq444r"${open?' open':''}><summary><span class="pill s">${t('Açılan resept')}</span><b data-i18n-skip>${E(k)}</b><small class="muted">~${Math.round(r.g)} q · ${Math.round(r.kcal)} ${t('kkal')} · ${Math.round(r.p)} ${t('q zülal')}</small></summary>
 <ul class="dq444i">${(r.ing||[]).map(([n,g])=>`<li><span>${E(n)}</span><span class="muted">${Math.round(g)} q</span></li>`).join('')}</ul>
 <small class="muted">${t('Allergenlər')}: ${(r.al||[]).length?E(r.al.join(', ')):t('Resept inqrediyentlərində əsas allergen tapılmadı')}</small></details>`;}
const oldDyk=R.dyk;R.dyk=()=>{const r=oldDyk?oldDyk():['home',''];return [r[0],view()];};
const pick=(arr,n)=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a.slice(0,n);};
const up=f=>{if(M.upd)M.upd(f);else{f();M.save&&M.save();M.render&&M.render(true);}};
A.dq332s=()=>{const st=quizState();if(!st.can)return;up(()=>{U().qz={qs:pick(st.old,QN),a:[],i:0};});};
A.dq332a=(a,v)=>{const z=U().qz;if(!z)return;const i=z.qs[z.i];up(()=>{z.a[z.i]=((v==='m')===isMyth(i));});};
A.dq332n=()=>{const q=U();const z=q.qz;if(!z)return;up(()=>{z.i++;if(z.i>=z.qs.length){q.qw=wk(TODAY());
 if(z.a.every(Boolean)&&S444){q.rcp=q.rcp||[];const k=pickRcp();z.rc=k;if(k)q.rcp.push(k);}
 else if(z.a.every(Boolean)){const code='BILIK-'+String(Math.floor(1000+Math.random()*9000));const u=new Date(TODAY()+'T12:00:00Z');u.setUTCDate(u.getUTCDate()+DAYS);
  z.rw={code,pct:PCT,until:u.toISOString().slice(0,10)};q.rw.push(z.rw);}}});};
A.dq332x=()=>up(()=>{delete U().qz;});
/* «Bonuslarım · Promokodlar»da hədiyyə kodu */
const oldCodes=R.codes;if(oldCodes&&!S444)R.codes=()=>{const r=oldCodes();const rw=activeRw();if(!rw.length)return r;
 const add=`<section class="card dq332r2"><b class="h2">${t('Bilik hədiyyələri')}</b><div class="list">${rw.map(x=>`<div class="li"><span class="t"><b>${E(x.code)}</b><small class="muted">−${x.pct}% ${t('növbəti sifarişə')} · ${t('son gün')} ${E(x.until)}</small></span></div>`).join('')}</div><small class="muted">${t('Maketdə endirim ödənişə avtomatik tətbiq olunmur.')}</small></section>`;
 const h=r[1];const i=h.indexOf('<section class="card"><b class="h2">');return [r[0],i>0?h.slice(0,i)+add+h.slice(i):h+add];};
const st=document.createElement('style');st.textContent=`.dq332l{display:grid;gap:var(--k-s-2)}.dq332f b{display:block;margin:6px 0 4px}.dq332f p{margin:0 0 6px}
.dq332q .grid2{margin-top:10px}.dq332s{font-weight:600;margin:8px 0 2px}.dq332ok b{color:var(--k-green)}.dq332no b{color:var(--k-error)}
.dq332c{font-size:var(--k-t-title);font-weight:700;letter-spacing:.06em;text-align:center;padding:var(--k-s-3);border:1px dashed var(--k-line-strong);border-radius:var(--k-r-tile);margin:var(--k-s-2) 0}
.dq444b{display:inline-flex;align-items:center;gap:6px;padding:6px 12px;border-radius:999px;background:#FBEAED;color:#6E1426;margin:6px 0}.dq444b b{color:#6E1426}.dq444b small{color:#6E1426}
.dq444r summary{cursor:pointer;display:grid;gap:4px;min-height:44px;list-style:none}.dq444r summary b{display:block}.dq444i{list-style:none;padding:0;margin:8px 0;display:grid;gap:4px}.dq444i li{display:flex;justify-content:space-between;gap:8px}.dq444s{display:grid;gap:var(--k-s-2)}
.dq332p summary{cursor:pointer;min-height:44px;display:flex;align-items:center}.dq332r{width:100%;text-align:left}`;document.head.appendChild(st);
})();
