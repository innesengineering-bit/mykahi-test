/* MyKAHI V3.1.230 · Müştəri rejimi (Yol 1). Founder təsdiqi 2026-12-01 — MVP strategiyası 2.
   İcra tapşırığı: docs/ux-audit/05_ICRA_TAPSIRIGI_YOL1.md · audit: docs/ux-audit/01_AUDIT_HESABATI.md (K-01…K-19).
   Qaydalar: BİR fayl, BİR MutationObserver (#view + #tabs), heç nə silinmir — yalnız gizlədilir, yönləndirilir, mətn dəyişir.
   Mümkün olan yerdə route/ACT funksiyaları render-dən ƏVVƏL sarğılanır; DOM yalnız başqa qatların sonradan çəkdiyi hissələr üçün.
   Rejimlər:
     – Müştəri rejimi (default): sahib/investor/demo gizli, 4 tab (Bu gün · Menyu · Planım · Mütəxəssislər), sadə «Bu gün».
     – Sahib rejimi: localStorage['kahi_sahib']='1' — hər şey V3.1.229-dakı kimi. Giriş: Profil → ən aşağıda «Sahib girişi» → PIN.
       V3.1.231 (F20): «Sahib girişi» düyməsi görünmür — Profilin ən aşağısındakı versiya yazısına 5 toxunuş → PIN (?s231=0 — köhnə düymə).
       PIN (2026) TƏHLÜKƏSİZLİK DEYİL — yalnız sahib alətlərini müştəri gözündən ayırmaq üçündür (maket, server yoxdur).
   Söndürmək: ?s230=0 (tətbiqin və ya önizləmə qabığının ünvanında) — köhnə davranış tam qayıdır.
   V3.1.232 (cm-care.js ilə, ?s231=0 ilə sönür): ana ekran plan kartında bir kalori rəqəmi (fərdi hədəf) və öyün sayı, bir vərdiş kartı,
   razılıq geri götürülübsə plan kartı bağlı; «Vaxtı dəyiş» razılığı həmin həkimə bağlayır (okFor).
   V3.1.233 (Tur 4, G4b): versiya yazısı 3.1.233; ana ekran «Görüşün» kartı vaxtı dəyişəndən sonra yeni günü və slotu eyni qeyddən oxuyur (R3-P1-01).
   V3.1.237 (E3, Master audit 2): versiya 3.1.237; «Görüşün» kartı birbaşa görüşdən (M.E3, cm-care.js), köməkçinin adı hər yerdə «AI Asistan»
     («Maketdə hazır cavablar»), yemək səhifəsində «TEST»/AR dev ünvanı müştəridə gizli, köhnə #nutrition keçidləri → Planım,
     sahib rejimində «Demo: istifadəçi seç / yenidən başla» (ST ehtiyat nüsxəsi localStorage kahi_demo_bak_*; razılıq auditi, sahib bayrağı, investor ayarları qalır).
   V3.1.236 (Tur 7, G7): versiya yazısı 3.1.236 (geri tələsi və «Dəyiş» qayıdışı cm-commerce.js V1-də, bir razılıq qeydi və qaralamalar cm-care.js-də).
   V3.1.235 (Tur 6, G6b): versiya yazısı 3.1.235 (W1–W8 cm-care.js-də).
   V3.1.234 (Tur 5, G5b): versiya yazısı 3.1.234; Z1 — ana ekran plan kartında allergiyası olan istifadəçiyə tərkibi təsdiqlənməmiş yeməyin yanında nişan
   (bayraq cm-care.js M.Z1.unvMeal — plan sətri ilə eyni funksiya; R4-P2-12). */
(function(){
'use strict';
const M=window.MK;if(!M)return;
const {t,E,sv}=M;const R=M.ROUTES,A=M.ACT;const S=()=>M.ST;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
const S445=!/[?&]s445=0\b/.test(qs()); /* V3.1.445 SG1: 5-ci tab «Sağlamlığım» (sg445.js); ?s445=0 köhnə «Mütəxəssis» */
const OFF=/[?&]s230=0\b/.test(qs());
const N231=!/[?&]s231=0\b/.test(qs()); /* V3.1.231 (cm-care.js ilə birlikdə) — ?s231=0 bu fayldakı 231 dəyişikliklərini də söndürür */
const VER=N231?(/[?&]s246=0\b/.test(qs())?'3.1.245':(/[?&]s248=0\b/.test(qs())?'3.1.247':((()=>{try{const b=(parent&&parent.KAHI_BUILD)||window.KAHI_BUILD;return /^3\.1\.\d+$/.test(b||'')?b:'';}catch(e){return '';}})()||'3.1.250'))):'3.1.231';
const LSK='kahi_sahib';
const lsGet=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
const lsSet=(k,v)=>{try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}};
const owner=()=>lsGet(LSK)==='1';
const PIN='2026'; /* maket PIN-i — təhlükəsizlik deyil (yuxarıdakı şərhə bax) */

/* ═════ K-03 · Yeni istifadəçinin 6 günlük nümunə tarixçəsi (fresh() → log[*].demo:true)
   Məlumat silinmir: müştəri rejimində ST.cm230demo-ya köçürülür (göstərilmir), sahib rejimində və ?s230=0-da geri qaytarılır. */
function stash(){const s=S();if(!s||!s.log)return false;let ch=false;const box=s.cm230demo=s.cm230demo||{log:{},eaten:{}};
 Object.keys(s.log).forEach(k=>{const l=s.log[k];if(l&&l.demo){box.log[k]=l;if(s.eaten&&s.eaten[k]){box.eaten[k]=s.eaten[k];delete s.eaten[k];}delete s.log[k];ch=true;}});
 if(ch)try{M.save();}catch(e){}return ch;}
function unstash(){const s=S();const box=s&&s.cm230demo;if(!box)return;
 Object.keys(box.log||{}).forEach(k=>{if(!s.log[k])s.log[k]=box.log[k];});Object.keys(box.eaten||{}).forEach(k=>{if(!s.eaten[k])s.eaten[k]=box.eaten[k];});
 delete s.cm230demo;try{M.save();}catch(e){}}

if(OFF){unstash();return;}
const CM=!owner();
M.CM230={owner,customer:()=>!owner(),PIN_NOTE:'maket PIN-i təhlükəsizlik deyil'};
const H=()=>(location.hash||'#home').split('?')[0];
const root=h=>(h||'#home').replace(/^#\/?/,'').split(/[-\/]/)[0]||'home';

/* ═════ Stil (yalnız html.cm230 altında işləyir; sahib rejimində bu sinif yoxdur) */
/* V3.1.287 (sahibin «Korporativ nahar MVP» arxitekturası, addım 4–5): əməkdaş hissəsi (#corp — kodla qoşul, sabahın naharı; #corp-hr — şirkətə izah)
   müştəri rejimində açıqdır. Şirkət/KAHI Admin hissəsi (#corp-portal…, #corp-da) sahib rejimində qalır. ?s287=0 — köhnə (bütün #corp gizli). */
const C287=!/[?&]s287=0\b/.test(qs());
const GUARD=['admin','investor','k3d','kmx','ndpro','spec','gn','biz'].concat(C287?[]:['corp']);
const CORPX=['portal','da','admin'];
const goSel=GUARD.map(k=>`html.cm230 [data-go="#${k}"],html.cm230 [data-go^="#${k}-"],html.cm230 [data-go^="#${k}/"]`).concat(C287?CORPX.map(x=>`html.cm230 [data-go^="#corp-${x}"]`):[]).join(',');
const css=document.createElement('style');css.id='cm230css';
css.textContent=`
${goSel},html.cm230 .cm230x,html.cm230 .tbd:not(.cm230p),html.cm230 .h3dbi,html.cm230 #h3dm,html.cm230 .ndx-dm,html.cm230 .pill.demo,html.cm230 .ormd,html.cm230 .k3dwarn,html.cm230 .lw196,html.cm230 .s228inv,html.cm230 .s231dev,html.cm230 .c62sim{display:none!important}
html.cm230[data-cm230r="home"] #view>.h50>:not(.top50):not(.hi50w):not(section.h3):not(.cm230c):not(nav.ql52){display:none!important}
html.cm230[data-cm230r="home"] #view section.h3>:not(article.h3n){display:none!important}
html.cm230[data-cm230r="home"] #view article.h3n details.h3y{display:none!important}
html.cm230[data-cm230r="home"] #view nav.ql52 .ql52i:not([data-go="#profile-orders"]):not([data-go="#scan"]):not([data-go="#rmd"]):not(.s228m3d):not(.all199){display:none!important}
html.cm230[data-cm230r="home"] #view nav.ql52 .ql52t .ql52all{display:none!important}
.cm230c{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:#fff;border:1px solid #F3EDE4;border-radius:16px;padding:14px 16px;margin:12px 0 0;font:inherit;color:#22191D;box-shadow:0 1px 2px rgba(34,25,29,.04)}
button.cm230c{cursor:pointer}.cm230c .t{display:flex;flex-direction:column;gap:2px;min-width:0;flex:1}.cm230c .t b{font-size:16px}.cm230c .t small{font-size:13px;color:#5d5559;line-height:1.35}
.cm230c .ey{font-size:11.5px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#195435}.cm230c .ic{width:40px;height:40px;border-radius:12px;display:grid;place-items:center;flex:none;background:#EAF2EC;color:#195435}
.cm230c .go{flex:none;font-weight:700;font-size:13.5px;color:#195435;white-space:nowrap}.cm230c ul{margin:4px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:2px}.cm230c li{font-size:13px;color:#22191D}.cm230c li i{font-style:normal;color:#5d5559}
.cm230ver{display:block;margin:28px auto 8px;background:none;border:0;font:inherit;font-size:12px;color:#8a8185;padding:10px 16px;min-height:44px;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.cm230own{display:block;margin:28px auto 8px;background:none;border:0;font:inherit;font-size:12px;color:#9a9195;opacity:.7;padding:8px 12px;min-height:36px}
.cm230pin{display:flex;gap:8px;align-items:center;justify-content:center;margin:0 auto 16px;max-width:280px}.cm230pin input{min-height:40px;border:1px solid #E6DED2;border-radius:12px;padding:0 10px;font:inherit;font-size:16px;width:120px;text-align:center;letter-spacing:.3em}
.cm230pin button{min-height:40px;border-radius:12px;border:0;background:#195435;color:#fff;font:inherit;font-size:14px;padding:0 14px}.cm230pin small{display:block;text-align:center;color:#A24F3C;font-size:12px}
.cm230e{text-align:center;padding:28px 16px}.cm230e .ic{margin:0 auto 10px;width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:#EAF2EC;color:#195435}
.cm230e h1{margin:0 0 6px}.cm230e p{color:#5d5559;margin:0 0 16px}.cm230e .btn{max-width:320px;margin:0 auto}
.cm230ok{display:flex;flex-direction:column;gap:8px;margin-top:8px}.cm230ok .row{display:flex;gap:8px;flex-wrap:wrap}
details.cm230more{margin:6px 0 2px}details.cm230more>summary{cursor:pointer;font-size:13px;font-weight:700;color:#195435;min-height:32px;display:flex;align-items:center}
.cm230sub{font-size:12.5px;color:#5d5559;margin-top:6px;display:block}
.f2lk{display:inline;min-height:0;padding:0;font:inherit;font-weight:700;color:#195435;text-decoration:underline;background:none;border:0}
.f2mk{display:block;margin-top:4px;font-size:12px;color:#7A4B00;line-height:1.35}.f2hon{margin:10px 0}
.cm230sw{display:block;margin-top:8px;padding:10px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:13px;line-height:1.4;color:#22191D}
`;
document.head.appendChild(css);
if(CM)document.documentElement.classList.add('cm230');
const setR=()=>{try{document.documentElement.dataset.cm230r=root(H());}catch(e){}};setR();

/* ═════ Ümumi köməkçilər */
const hasPlan=()=>{try{const p=S().profile||{};return !!(p.setup&&M.goal());}catch(e){return false;}};
const LEG=()=>M.LEGAL||{};
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const hideEl=e=>{if(e&&!e.classList.contains('cm230x')&&!e.closest('.cm230keep'))e.classList.add('cm230x');};
const ICO={list:'<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1 1 2-2M3.5 12l1 1 2-2M3.5 18l1 1 2-2"/>',
 truck:'<path d="M3 6h11v9H3zM14 9h4l3 3v3h-7"/><circle cx="7" cy="17" r="1.6"/><circle cx="17" cy="17" r="1.6"/>',
 lotus:'<path d="M12 19c-3.5 0-7-2-8.5-5 2.5-.5 5 .3 6.5 2"/><path d="M12 19c3.5 0 7-2 8.5-5-2.5-.5-5 .3-6.5 2"/><path d="M12 19c-2.2-2-3-4.5-3-7 0-2.5 1.2-4.8 3-6.5 1.8 1.7 3 4 3 6.5 0 2.5-.8 5-3 7Z"/>',
 leaf:'<path d="M5 19c0-8 6-13 14-14 0 8-5 14-13 14Z"/><path d="M5 19 13 11"/>',team:'<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.8-3.4 3-5 6-5s5.2 1.6 6 5"/><circle cx="17" cy="9" r="2.6"/><path d="M16 15c2.6 0 4.3 1.4 5 4"/>',
 home:'<path d="M4 11.5 12 5l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1Z"/>',hpulse:'<path d="M12 20.5s-8-4.9-8-11a4.3 4.3 0 0 1 8-2.3 4.3 4.3 0 0 1 8 2.3c0 6.1-8 11-8 11Z"/><path d="M4.5 12.5H8l1.6-3 2.6 5.5 1.6-2.5h5.7"/>',bowl:'<path d="M4 12h16a8 8 0 0 1-16 0Z"/><path d="M9 4c0 2 2 2 2 4M13 4c0 2 2 2 2 4"/>'};
const ic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||20}" height="${s||20}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]||''}</svg>`;

/* ═════ K-01 · Route qoruması (sahib/peşəkar/B2B ekranları) — route çağırılmadan əvvəl, toast yoxdur */
if(C287&&R.corp){const oc=R.corp;R.corp=function(b,c){if(!owner()&&CORPX.includes(b)){setTimeout(()=>{if(/^#corp-(portal|da|admin)/.test(H()))location.hash='#corp';},0);return oc.call(this);}return oc.apply(this,arguments);};}
GUARD.forEach(k=>{const o=R[k];if(!o)return;R[k]=function(b,c){if(!owner()){setTimeout(()=>{if(root(H())===k)location.hash='#home';},0); /* location.replace() srcdoc iframe-ini qabıq səhifəsinə aparır — istifadə edilmir */return R.home();}return o.apply(this,arguments);};});

if(!CM){/* Sahib rejimi: yalnız Profilin altında «Sahib rejimindən çıx» + nümunə tarixçəsini qaytar */
 unstash();
 /* ═════ V3.1.237 (E3, sahib sorğusu §14) · «Demo: istifadəçi seç / yenidən başla»: mövcud «Demo ssenari» pəncərəsini (A.h3demo, #h3dm) açır.
    Persona seçiləndə: əvvəlki ST tam nüsxəsi localStorage «kahi_demo_bak_<vaxt>»-a yazılır (son 3; «Əvvəlki vəziyyəti bərpa et» ilə qaytarılır),
    yeni demo istifadəçi M.fresh() + persona; razılıq AUDİT jurnalı köçürülür (razılıqların özü yeni istifadəçidə boşdur), sahib bayrağı (kahi_sahib),
    investor ayarları (kahi_inv_*) və digər localStorage açarları toxunulmur. Bərpada da audit qorunur (cari jurnal saxlanılır). */
 const BAKP='kahi_demo_bak_',BIDX='kahi_demo_bak_idx',BMAX=3;
 const bakL=()=>{try{const L=JSON.parse(lsGet(BIDX)||'[]');return Array.isArray(L)?L.filter(x=>x&&x.k&&lsGet(x.k)):[];}catch(e){return [];}};
 const keepLegal=g=>g?{cur:g.cur||{},c:{},audit:Array.isArray(g.audit)?g.audit:[],chg:g.chg||{},mkt:{app:false,sms:false,email:false,wa:false},migr:1}:undefined;
 function backup(why){try{const at=new Date().toISOString();const k=BAKP+at.replace(/[:.]/g,'-');const raw=JSON.stringify(S());
   let L=bakL();const tryW=()=>{localStorage.setItem(k,raw);};
   try{tryW();}catch(e){while(L.length){const x=L.pop();lsSet(x.k,null);try{tryW();break;}catch(e2){}}if(!lsGet(k))return null;}
   L.unshift({k,at,why:String(why||'')});while(L.length>BMAX){const x=L.pop();lsSet(x.k,null);}lsSet(BIDX,JSON.stringify(L));return k;}catch(e){console.error('demo bak',e);return null;}}
 const dlog=(act,note)=>{try{const lg=M.LEGAL;if(lg&&lg.log)lg.log('DEMO',act,'Sahib · Demo',{v:'1.0',note:note||''});}catch(e){}};
 if(A.h3pers&&!A.h3pers.__e3){const oP=A.h3pers;A.h3pers=function(a,v){const old=S();const g=old&&old.legal?JSON.parse(JSON.stringify(old.legal)):null;const bk=backup('ssenari: '+v);
   const r=oP.apply(this,arguments);
   try{const s=S();if(s&&s!==old){const kl=keepLegal(g);if(kl)s.legal=kl;dlog('demo istifadəçi yenidən başladı','ssenari: '+v+(bk?' · ehtiyat: '+bk.slice(BAKP.length):''));M.save();}}catch(e){console.error('demo reset',e);}
   try{sessionStorage.removeItem('mk_nav52');}catch(e){}if(M.NAV52&&Array.isArray(M.NAV52.st))M.NAV52.st=['#home'];
   return r;};A.h3pers.__e3=1;}
 function restore(k){const raw=lsGet(k);if(!raw)return;let o=null;try{o=JSON.parse(raw);}catch(e){}if(!o||typeof o!=='object'){M.toast&&M.toast(t('Ehtiyat nüsxə oxunmadı — fayl zədələnib, başqa nüsxə seç'));return;}
  const cur=S();const g=cur&&cur.legal;backup('bərpadan əvvəl');
  if(g&&Array.isArray(g.audit)){o.legal=o.legal||{};o.legal.audit=g.audit;} /* audit yalnız əlavə olunur — cari jurnal (köhnənin üst çoxluğu) saxlanılır */
  M.setST(o);dlog('əvvəlki demo vəziyyəti bərpa olundu',k.slice(BAKP.length));M.save();try{sessionStorage.removeItem('mk_nav52');}catch(e){}
  if(location.hash!=='#home')location.hash='#home';else M.render();M.toast&&M.toast(t('Əvvəlki vəziyyət bərpa olundu'));}
 const fmtAt=iso=>{try{const d=new Date(iso);return d.toLocaleString('az-AZ',{timeZone:'Asia/Baku',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});}catch(e){return iso;}};
 const demoBox=v=>{if(v.querySelector('.cm237dm'))return;const d=document.createElement('section');d.className='card cm237dm';
  const L=bakL();d.innerHTML=`<b>${t('Demo (yalnız sahib)')}</b><small>${t('İstifadəçini seç və ya yeni istifadəçi kimi onboarding-dən başla. Sahib rejimi, investor ayarları və razılıq auditi qalır; əvvəlki vəziyyət ehtiyat nüsxədə saxlanır.')}</small>
  <button type="button" class="btn full cm237go">${t('Demo: istifadəçi seç / yenidən başla')}</button>
  ${L.length?`<details class="cm237rs"><summary>${t('Əvvəlki vəziyyəti bərpa et')} (${L.length})</summary>${L.map(x=>`<button type="button" class="btn o sm cm237r" data-k="${E(x.k)}">${E(fmtAt(x.at))}${x.why?' · '+E(x.why):''}</button>`).join('')}</details>`:''}`;
  d.querySelector('.cm237go').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(A.h3demo){if(document.getElementById('h3dm'))A.h3demo();A.h3demo();}});
  d.querySelectorAll('.cm237r').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();if(b.dataset.arm!=='1'){b.dataset.arm='1';b.textContent=t('Təsdiq üçün bir daha toxun');setTimeout(()=>{delete b.dataset.arm;},4000);return;}restore(b.dataset.k);}));
  const ex=v.querySelector('.cm230own');if(ex)ex.before(d);else v.appendChild(d);};
 const dcss=document.createElement('style');dcss.textContent='.cm237dm{display:flex;flex-direction:column;gap:8px;margin:20px 0 4px}.cm237dm small{color:#5d5559;font-size:13px;line-height:1.4}.cm237rs summary{cursor:pointer;font-weight:700;color:#195435;min-height:36px;display:flex;align-items:center}.cm237rs .btn{display:block;width:100%;margin-top:6px}';document.head.appendChild(dcss);
 const fixO=()=>{if(H()!=='#profile')return;const v=document.getElementById('view');if(!v||v.querySelector('.cm230own'))return;
  const b=document.createElement('button');b.className='cm230own';b.type='button';b.textContent=t('Sahib rejimindən çıx');
  b.addEventListener('click',()=>{lsSet(LSK,null);try{sessionStorage.removeItem('kahi_owner_ok');}catch(e){}location.hash='#profile';location.reload();});v.appendChild(b);demoBox(v);};
 /* F2 (V3.1.239): razılıq/hüquqi mətnlərin statusu — YALNIZ sahibə görünür (müştəriyə yox) */
 const fixL=()=>{if(!/^#legal/.test(H()))return;const v=document.getElementById('view');if(!v||v.querySelector('.f2own'))return;const p=document.createElement('p');p.className='note w f2own';
  p.textContent=t('Sahib qeydi: razılıq və hüquqi mətnlər v1.0 · hüquqşünas təsdiqi gözlənilir (görüş/sorğu razılığı, sağlamlıq məlumatı, TOS/PRV/18+ qapısı).');const hd=v.querySelector('header');if(hd)hd.after(p);else v.prepend(p);};
 const fixAll=()=>{fixO();fixL();};
 const v=document.getElementById('view');if(v)new MutationObserver(()=>requestAnimationFrame(fixAll)).observe(v,{childList:true});
 window.addEventListener('hashchange',()=>setTimeout(fixL,0));
 window.addEventListener('hashchange',()=>setTimeout(fixO,0));setTimeout(fixO,0);
 return;}

/* ───────────── Aşağıdakı hər şey yalnız MÜŞTƏRİ rejimindədir ───────────── */
stash();

/* ═════ K-03 · Təsdiqlənməmiş qiymət/məlumat: funksiyanın özü əvəz olunur (DOM sonradan təmizlənmir)
   Qiymət → «Qiymət tezliklə»; digər yerlərdə mötərizəli qeyd gizli (cümlə qalır). Sahib qərarı: qiymətlər gizlədilir (müvəqqəti). */
if(M.OW){const OW=M.OW;const oTxt=OW.txt,oPlain=OW.plain,oMoney=OW.money;
 OW.money=p=>OW.has(p)?oMoney(p):`<span class="ow cm230p">${t('Qiymət tezliklə')}</span>`;
 OW.txt=p=>{if(!OW.has(p))return '';if(p==='delivery.pickupHours')return `<span class="ow">${E(t(String(OW.get(p)).replace(/^28 May və Azur\s*·\s*/,'')))}</span>`;return oTxt(p);};
 OW.plain=p=>OW.has(p)?oPlain(p):(/price|fee|bonus|discount|Fee/.test(p)?t('tezliklə'):'');}

/* ═════ K-06 · Götürmə yeri: yalnız «KAHI 28 May filialı» (Azur müştəriyə göstərilmir — founder qərarı Q37) */
const BR='KAHI 28 May filialı';
(()=>{const p=S().profile;if(p&&p.loc&&p.loc!=='28 May'){p.loc='28 May';try{M.save();}catch(e){}}const ud=(S().ui||{}).subd;if(ud&&ud.loc&&ud.loc!=='28 May'){ud.loc='28 May';try{M.save();}catch(e){}}})();
const isPick=o=>!!o&&(o.pickup||/^(Götürmə)/.test(o.how||''));
/* götürmə statusları: Qəbul edildi → Hazırlanır → Hazırdır, götürə bilərsən → Götürüldü */
const PST=[['Qəbul edildi','mətbəx sifarişi gördü'],['Hazırlanır','yeməklər qablaşdırılır'],['Hazırdır, götürə bilərsən','KAHI 28 May filialında səni gözləyir'],['Götürüldü','sifarişi götürdün']];
const DST=['Qəbul edildi','Hazırlanır','Yoldadır','Çatdırıldı'];
const stageTxt=o=>{const k=Math.min(3,o.stage||0);return isPick(o)?PST[k][0]:DST[k];};
if(A.order){const oO=A.order;A.order=function(){const n0=(S().orders||[]).length;const r=oO.apply(this,arguments);
 try{const o=S().orders[0];if(S().orders.length>n0&&o&&S().profile.fulfil==='pickup'){o.pickup=true;o.how=t('Götürmə')+' · '+BR;M.save();M.render(true);}}catch(e){}return r;};}

/* ═════ K-05 · Plan → səbət: əvəzlənmə açıq göstərilir (founder qərarı: müvəqqəti açıq göstər).
   Kkal mənbəyi: KAHI menyusu (BYID) — səbətdə də eyni rəqəm görünür. */
const subsOf=keys=>{const out=[];try{keys.forEach(k=>{const [d,i]=String(k).split(':');const ms=M.dayMeals(+d)||[];const m=ms[+i];if(!m)return;const kp=M.kahiOf(m);
  if(kp&&kp.item&&kp.type!=='exact'&&kp.item.n!==m.dish)out.push({from:m.dish,to:kp.item.n,kc:kp.item.kcal});});}catch(e){}return out;};
const subMsg=L=>L.map(x=>`${t('Plandakı')} «${x.from}» ${t('KAHI menyusunda yoxdur — yerinə')} «${x.to}» (${x.kc} ${t('kkal')}) ${t('əlavə olundu')}`);
function showSubs(L){if(!L.length)return;ui().cm230sw=subMsg(L);try{M.save();}catch(e){}M.toast(L.length===1?subMsg(L)[0]:t('Plandakı')+' '+L.length+' '+t('yemək KAHI menyusunda yoxdur — oxşarları əlavə olundu (səbətdə bax)'));}
if(A.buy){const oB=A.buy;A.buy=function(a){const r=oB.apply(this,arguments);if(N231)return r; /* V3.1.232: mövqeyə görə axtarış səhv yeməyi tapırdı (X1) — əvəzləmə mesajını cm-commerce.js verir */try{const [d,i]=String(a.dataset.k||'').split(':');const m=(M.dayMeals(+d)||[])[+i];const it=M.BYID[a.dataset.id];
 if(m&&it&&it.n!==m.dish)showSubs([{from:m.dish,to:it.n,kc:it.kcal}]);}catch(e){}return r;};}
if(A.pv42day){const oD=A.pv42day;A.pv42day=function(a,v){const c0=JSON.stringify(S().cart);const r=oD.apply(this,arguments);
 try{if(JSON.stringify(S().cart)!==c0){const d=+v||M.todayDow();const ms=M.dayMeals(d)||[];showSubs(subsOf(ms.map((m,i)=>d+':'+i)));}}catch(e){}return r;};}

/* ═════ K-14 · Yemək səhifəsi: miqdar seçicisi səbətə yazmır; yalnız «Səbətə əlavə et» seçilmiş miqdarı əlavə edir */
const QS={};const onMeal=()=>/^#nutrition-meal-/.test(H());
if(A.qty){const oQ=A.qty;A.qty=function(a){if(onMeal()&&a.closest&&a.closest('.step')&&!a.closest('.cart, .cl, [data-cart]')){const id=a.dataset.id;QS[id]=Math.max(1,Math.min(20,(QS[id]||1)+(+a.dataset.d||0)));
  const o=a.parentElement&&a.parentElement.querySelector('output');if(o)o.textContent=QS[id];return;}return oQ.apply(this,arguments);};}
if(A.add){const oA=A.add;A.add=function(a){const id=a.dataset.id;const n=onMeal()&&a.classList.contains('btn')?(QS[id]||1):1;const r=oA.apply(this,arguments);
 if(n>1){try{M.addCart(id,n-1);M.save();M.render(true);M.toast(n+' × '+((M.BYID[id]||{}).n||'')+' — '+t('səbətə əlavə olundu'));}catch(e){}}if(onMeal())QS[id]=1;return r;};}

/* ═════ K-07 · Mütəxəssis: endokrinoloq boş vəziyyəti, ləğvdə təsdiq, «Vaxtı dəyiş» */
const MX=()=>{const s=S();s.mx26=s.mx26||{req:[]};s.mx26.req=s.mx26.req||[];return s.mx26;};
const MU=()=>{const u=ui();u.mx26=u.mx26||{};return u.mx26;};
if(R.experts){const oE=R.experts;R.experts=function(b,c){
 /* yarımçıq «Vaxtı dəyiş» başqa ekrana keçəndə bərpa olunur */
 const u=MU();if(u.cm230edit&&!(b&&b===u.cm230doc)){const x=MX().req.find(z=>z.id===u.cm230edit);if(x&&x.st==='e230')x.st='sent';delete u.cm230edit;delete u.cm230doc;u.ok=false;u.okFor='';}
 const r=oE.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;let h=r[1];
 if((!b||b==='all')&&u.tp==='metab'){const tp=document.createElement('template');tp.innerHTML=h;
  const ds=tp.content.querySelector('.dishes');if(ds){const sec=document.createElement('section');sec.className='card flat';sec.innerHTML=`<small class="muted">${t('Hələ endokrinoloq yoxdur — tezliklə')}</small><button class="lnk" data-act="mx26clr">${t('Süzgəci sıfırla')}</button>`;ds.replaceWith(sec);
   const cnt=sec.parentElement&&sec.parentElement.querySelector('.row.sp small.muted');if(cnt)cnt.textContent='0';}
  h=tp.innerHTML;}
 if(b&&b!=='all'){
  if(u.cm230edit&&u.cm230doc===b)h=h.replace(/(<section class="card"><b class="h2">[^<]*<\/b><div class="chips">)/,`<section class="card cm230keep"><b>${t('Vaxtı dəyişirsən')}</b><small class="muted">${t('Yeni gün və vaxtı seç — köhnə müraciət yenilənəcək.')}</small><button class="lnk" data-act="cm230rsx">${t('Dəyişmədən çıx')}</button></section>$1`);
  h=h.replace(/<button class="btn o sm" data-act="mx26x" data-v="([^"]+)">([^<]*)<\/button>/,(m0,id)=>u.cm230x===id
   ?`<div class="cm230ok" role="alertdialog" aria-label="${E(t('Müraciəti ləğv etmək istəyirsən?'))}"><b>${t('Müraciəti ləğv etmək istəyirsən?')}</b><div class="row"><button class="btn sm danger" data-act="cm230xok" data-v="${id}">${t('Müraciəti ləğv et')}</button><button class="btn o sm" data-act="cm230xno">${t('Xeyr, saxla')}</button></div></div>`
   :`<div class="cm230ok"><div class="row"><button class="btn o sm" data-act="cm230rs" data-v="${id}">${t('Vaxtı dəyiş')}</button><button class="btn o sm" data-act="mx26x" data-v="${id}">${t('Müraciəti ləğv et')}</button></div></div>`);}
 return [r[0],h];};}
if(A.mx26x){const oX=A.mx26x;A.cm230xok=function(a,v){const u=MU();delete u.cm230x;return oX(a,v);};
 A.mx26x=(a,v)=>{MU().cm230x=v;M.save();M.render(true);};A.cm230xno=()=>{delete MU().cm230x;M.save();M.render(true);};}
A.cm230rs=(a,v)=>{const x=MX().req.find(z=>z.id===v);if(!x)return;const u=MU();Object.assign(u,{svc:x.svc,day:x.day,slot:x.slot,msg:x.msg||'',ok:true,okFor:x.doc,err:'',tab:'book',tabFor:x.doc,cm230edit:x.id,cm230doc:x.doc});x.st='e230';M.save();M.render(true);};
A.cm230rsx=()=>{const u=MU();const x=MX().req.find(z=>z.id===u.cm230edit);if(x&&x.st==='e230')x.st='sent';delete u.cm230edit;delete u.cm230doc;u.ok=false;u.okFor='';M.save();M.render(true);};
if(A.mx26req){const oR=A.mx26req;A.mx26req=function(a,v){const u=MU();const eid=u.cm230edit;const n0=MX().req.length;const r=oR.apply(this,arguments);
 if(eid){const L=MX().req;if(L.length>n0){const nw=L[0];const old=L.find(z=>z.id===eid);if(old&&nw&&nw.id!==eid){Object.assign(old,{svc:nw.svc,day:nw.day,slot:nw.slot,msg:nw.msg,st:'sent',at:nw.at});L.splice(0,1);}
  delete u.cm230edit;delete u.cm230doc;M.save();M.render(true);M.toast(t('Vaxt yeniləndi — koordinator yeni vaxtı təsdiqləyəcək'));}}return r;};}

/* ═════ F2 (V3.1.239, A1-02) · «Həftəlik xülasə hazırdır» bildirişi yalnız ≥7 günlük REAL qeyd olanda (nümunə tarixçəsi sayılmır).
   Bildiriş app-v31.js vNotif-də M.cmp.summary varsa yaranır — route çağırılarkən müvəqqəti söndürülür (funksiya özü dəyişmir). */
const realDays7=()=>{try{const s=S();const d=new Set();Object.keys(s.log||{}).forEach(k=>{const l=s.log[k];if(l&&!l.demo&&Object.keys(l).some(z=>z!=='demo'&&l[z]!=null&&l[z]!==''))d.add(k);});
 Object.keys(s.eaten||{}).forEach(k=>{if((s.eaten[k]||[]).length)d.add(k);});return d.size;}catch(e){return 0;}};
const noSum=fn=>function(){const c=M.cmp;if(!c||!c.summary||realDays7()>=7)return fn.apply(this,arguments);const o=c.summary;c.summary=undefined;try{return fn.apply(this,arguments);}finally{c.summary=o;}};
if(R.notif)R.notif=noSum(R.notif);
/* ═════ F2 (V3.1.239, A1-03, M08/M09) · checkout və sifariş izləmə: BİR dürüst sətir (görünür qalır) */
const HON='Maket — sifariş mətbəxə göndərilmir, ödəniş alınmır';
const honLine=()=>`<p class="note f2hon cm230keep" role="note">${E(t(HON))}</p>`;

/* ═════ K-02 · Sağlamlıq razılığı qapısı: mətn vəziyyətə görə; hub və plan eyni yoxlama */
const withdrawn=()=>{try{const c=LEG().L().c.HLT;return !!(c&&c.st==='withdrawn');}catch(e){return false;}};
const fixGate=h=>{if(typeof h!=='string'||h.indexOf(t('Sağlamlıq razılığı geri götürülüb'))<0||withdrawn())return h;
 return h.replace(t('Sağlamlıq razılığı geri götürülüb'),t('Sağlamlıq razılığı lazımdır'))
  .replace(t('Fərdi plan, Kompas və Nəticələrim sağlamlıq məlumatın olmadan işləmir. KAHI mətbəxindən sifariş etmək olar.'),t('Fərdi planı göstərmək üçün sağlamlıq məlumatından istifadəyə icazə ver.'));};
/* ═════ Planım (K-04) + K-12 + K-02 hub */
if(R.nutrition){const oN=R.nutrition;R.nutrition=function(b,c){
 if(N231)syncHlt(); /* F6: razılıq reyestrə route-dan ƏVVƏL yazılır — reload/giriş sonrası qapı bir anlıq da görünmür */
 if(b==='plan'&&!hasPlan())return ['nutrition',`<section class="cm230e"><div class="ic">${ic('list',28)}</div><h1 class="h1">${t('Planın hələ yoxdur')}</h1><p>${t('5 sual · ~3 dəq · pulsuz. Məqsədinə, ölçülərinə və allergiyana görə KAHI menyusundan plan qurulur.')}</p><button class="btn full" data-go="#nutrition-goal">${t('Planını qur')}</button></section>`];
 let r;const lg=LEG();
 if(!b&&hasPlan()&&lg.hltOk&&!lg.hltOk())r=oN.call(this,'plan');else r=oN.apply(this,arguments);
 if(r&&typeof r[1]==='string')r=[r[0],fixGate(r[1])];return r;};}
if(R.compass){const oC=R.compass;R.compass=function(){if(N231)syncHlt();const r=oC.apply(this,arguments);return r&&typeof r[1]==='string'?[r[0],fixGate(r[1])]:r;};}

/* ═════ Mütəxəssislər tabının kökü (#care): başlıq «Mütəxəssislər» */
if(R.care){const oCa=R.care;R.care=function(b){const r=oCa.apply(this,arguments);if(b||!r||typeof r[1]!=='string')return r;
 return [r[0],r[1].replace(/(<h1 class="v115t">)[^<]*(<\/h1>)/,'$1'+E(t('Mütəxəssislər'))+'$2').replace(/(<p class="v115e v171e">)[^<]*(<\/p>)/,'$1'+E(t('Həkim, dietoloq və analizlər'))+'$2')];};}

/* ═════ K-12 · Geri = gəldiyin yer: plan ekranından qurulum addımlarına qayıtmır (NAV52 yığını təmizlənir) */
const FLOW=/^#nutrition-(goal|body|limits|med|result)\b/;
window.addEventListener('hashchange',()=>{setR();const N=M.NAV52;if(!N||!Array.isArray(N.st))return;const h=H();
 if(h==='#nutrition-plan'||h==='#nutrition'){const st=N.st.filter((x,i)=>i===N.st.length-1||!FLOW.test(x));if(st.length<2&&st[0]!=='#home')st.unshift('#home');N.st=st;}
 if(N.ttl){N.ttl['#home']=t(N253?'Əsas':'Bu gün');if(N253)N.ttl['#lifestyle']=t('Lifestyle');N.ttl['#nutrition-plan']=t('Planım');N.ttl['#care']=t(S445?'Sağlamlığım':'Mütəxəssislər');}try{sessionStorage.setItem('mk_nav52',JSON.stringify({st:N.st.slice(-40),ttl:N.ttl,tabLast:N.tabLast,tab:N.tab}));}catch(e){}});

/* ═════ Naviqasiya: 4 tab (K-04, K-08, K-11) — V3.1.173 tab dəsti əvəz olunur (v173t sinfi saxlanır ki, o qat təkrar çəkməsin) */
const PRO=/^#(alyans|mutexessis|care|alliance|experts|nd|ai-spec|compass-hp|compass-alliance|sensi|clinic|partner|bc|lab|doctor|nutrition-med)/;
const PLANR=/^#(nutrition(-(plan|goal|body|limits|result|myplan|stats|week|month|day|shop|swap|recipe|pdf)[^]*)?$|chx-plan)/;
const MENUR=/^#(nutrition-(mk|kitchen|meal|cart|checkout|packages|cat|lunch)|kitchen|checkout|track|lunchbox|balans|naharplan|pk|abune|sub|shop|weekend|fav|daily|recipes|kids|qp|profile-orders)/;
const N253=!/[?&]s253=0\b/.test(qs()); /* V3.1.253: 5 tab — MENYU · PLANIM · ƏSAS (mərkəz) · Mütəxəssis · Lifestyle */
const N265=!/[?&]s265=0\b/.test(qs()); /* V3.1.265 (sahib 2026-12-05): ƏSAS · MENYU · PLANIM · Lifestyle · Mütəxəssis — ƏSAS solda; ?s265=0 = ƏSAS ortada */
const TABS=N253?(N265?[['today','Əsas','home','#home'],['menu','Menyu','bowl','#nutrition-mk'],['plan','Planım','list','#nutrition-plan'],['ls','Lifestyle','lotus','#lifestyle'],['pro',S445?'Sağlamlığım':'Mütəxəssis',S445?'hpulse':'team','#care']]:[['menu','Menyu','bowl','#nutrition-mk'],['plan','Planım','list','#nutrition-plan'],['today','Əsas','home','#home'],['pro','Mütəxəssis','team','#care'],['ls','Lifestyle','lotus','#lifestyle']]):[['today','Bu gün','home','#home'],['menu','Menyu','bowl','#nutrition-mk'],['plan','Planım','list','#nutrition-plan'],['pro','Mütəxəssislər','team','#care']];
const TABA={pro:S445?'Sağlamlığım':'Mütəxəssislər'};
const tabOf=h=>{if(/^#profile($|-(?!orders))/.test(h)||/^#(legal|auth|start)/.test(h))return '';if(N231&&/^#compass-week/.test(h))return 'plan'; /* F12: İrəliləyiş Planım-dan açılır */if(PRO.test(h))return 'pro';if(/^#naharplan-aktiv/.test(h))return 'plan';if(MENUR.test(h))return 'menu';if(PLANR.test(h))return 'plan';return 'today';};
/* V3.1.250 (audit TX-01): f1-nav.js (V3.1.240) da aktiv tabı təyin edir; iki fərqli hesab bir-birini əvəz edirdi → sonsuz dövrə (#notif, #ai, #compass…). Varsa onun hesabı əsasdır */
const tabCur=()=>{try{if(!/[?&]s250=0\b/.test(location.search+(()=>{try{return parent.location.search||''}catch(e){return ''}})())&&M.F1&&M.F1.tabOf&&!/[?&]s240=0\b/.test(location.search))return M.F1.tabOf(H());}catch(e){}return tabOf(H());};
function tabsHTML(){const cur=tabCur();const n=M.cartCount();
 return TABS.map(([k,l,i,h])=>`<button class="tab v173t cm230t" data-go="${h}" data-cm230tab="${k}"${N253&&TABA[k]?` aria-label="${E(t(TABA[k]))}"`:''}${k===cur?' aria-current="page"':''}>${ic(i,22)}<span>${E(t(l))}</span>${k==='menu'&&n?`<span class="bd" aria-label="${n} ${E(t('məhsul səbətdə'))}">${n}</span>`:''}</button>`).join('');}
function tabs(){const el=document.getElementById('tabs');if(!el)return;const f=el.firstElementChild;
 if(!f||!f.classList.contains('cm230t')){el.innerHTML=tabsHTML();el.dataset.h=location.hash;return;}
 const cur=tabCur();const n=M.cartCount();
 el.querySelectorAll('.cm230t').forEach(b=>{const on=b.dataset.cm230tab===cur;if(on&&b.getAttribute('aria-current')!=='page')b.setAttribute('aria-current','page');else if(!on&&b.hasAttribute('aria-current'))b.removeAttribute('aria-current');
  if(b.dataset.cm230tab==='menu'){const bd=b.querySelector('.bd');const want=n?String(n):'';if((bd?bd.textContent:'')!==want){if(bd)bd.remove();if(n)b.insertAdjacentHTML('beforeend',`<span class="bd" aria-label="${n} ${E(t('məhsul səbətdə'))}">${n}</span>`);}}});}
/* tab toxunuşu: NAV52 tab yaddaşı (köhnə daxili ekranı açması) bizim tablara tətbiq olunmur — pəncərə səviyyəsində tutulur */
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#tabs .cm230t');if(!b)return;if(M.NV290&&M.NV290.guard&&M.NV290.guard(e))return; /* V3.1.290: yadda saxlanmamış dəyişiklik */e.preventDefault();e.stopPropagation();
 const h=b.dataset.go;const N=M.NAV52;if(N){N.st=[h];N.click=0;}if(location.hash===h){if(M.NV296&&M.NV296.top){M.NV296.top();return;} /* V3.1.296: kökdə təkrar toxunuş → yuxarı */M.render();}else location.hash=h;},true);

/* ═════ «Bu gün» ana ekranı (K-08): Salam · növbəti addım · Planım · aktiv sifariş/görüş · bir vərdiş · Alətlər */
const hltWd232=()=>{try{const c=LEG().L().c.HLT;return !!(c&&c.st==='withdrawn');}catch(e){return false;}};
function planCard(){if(N231&&hasPlan()&&hltWd232())return `<button class="cm230c cm230plan" data-go="#legal"><span class="ic">${ic('list')}</span><span class="t"><span class="ey">${t('Planım')}</span><b>${t('Plan bağlıdır')}</b><small>${t('Sağlamlıq razılığı geri götürülüb — planı açmaq üçün razılığı yenidən ver.')}</small></span><span class="go">${t('Bax')}<span class="k521ar" aria-hidden="true"></span></span></button>`;
 if(!hasPlan())return ''; /* V3.1.321 (sahib): ƏSAS-da köhnə «Planın hələ yoxdur» kartı yoxdur */
 let n;try{n=M.nutritionToday();}catch(e){n={ms:[],done:0,n:0};}const ms=(n.ms||[]).filter(Boolean);const kc=ms.reduce((a,m)=>a+(m.kcal||0),0);
 const main=ms.filter(m=>!/Qəlyanaltı|Ara/.test(m.slot||'')).slice(0,3);
 /* V3.1.232 (X10): bir rəqəm — fərdi hədəf (nəticə, plan, profil ilə eyni); «öyün» = öyün vaxtı, «yemək» = ayrı yeməklər */
 let head=`${ms.length} ${t('öyün')} · ${kc} ${t('kkal')}`;if(N231){const C=M.CM232;const tg=C&&C.tg&&C.tg();const sl=(C&&C.slots&&C.slots())||new Set(ms.map(m=>m.slot).filter(Boolean)).size||ms.length;head=`${sl} ${t('öyün')} · ~${tg?tg.kcal:kc} ${t('kkal')}`;}
 return `<button class="cm230c cm230plan" data-go="#nutrition-plan"><span class="ic">${ic('list')}</span><span class="t"><span class="ey">${t('Planım')} · ${t('bu gün')}</span><b>${head}</b>${main.length?`<ul>${main.map(m=>`<li><i>${E(t(m.slot||''))}:</i> ${E(m.dish||'')}${z1b(m)}</li>`).join('')}</ul>`:''}<small>${n.done||0} / ${n.n||ms.length} ${N231?t('yemək qeyd olunub'):t('öyün qeyd olunub')}</small></span><span class="go">${t('Planıma bax')}<span class="k521ar" aria-hidden="true"></span></span></button>`;}
/* Z1 (V3.1.234): allergiya varsa — tərkibi təsdiqlənməmiş plan yeməyinin yanında nişan (müsbət iddia yoxdur; bayraq M.Z1.unvMeal) */
const z1b=m=>{try{const Z=M.Z1;return Z&&Z.hasAl()&&Z.unvMeal(m)?` <em class="z1b">⚠ ${t('tərkib təsdiqlənməyib')}</em>`:'';}catch(e){return '';}};
const MONS=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const dmy=k=>{const d=k?new Date(k+'T12:00:00'):null;return d&&!isNaN(d)?d.getDate()+' '+MONS[d.getMonth()]:'';};
/* F7: ana ekranda görüş kartı — aktiv sifarişlə YANAŞI (əvvəl ya biri, ya digəri) */
function apptCard(nextGo){let rq=[];try{rq=(M.CARE&&M.CARE.reqs())||[];}catch(e){}const q=rq.find(x=>x&&!x.mx&&x.st!=='x'&&x.st!=='done'&&(x.stg||0)<3);if(!q)return '';
 const go=q.doc?'#experts-'+q.doc:'#care-r-'+q.id;if(go===nextGo)return '';const st={sent:'Göndərildi',ok:'Təsdiqləndi',e230:'Vaxt dəyişdirilir'}[q.st]||['Göndərildi','Koordinator baxır','Təsdiqləndi'][q.stg||0]||'Aktiv';
 let who=q.n||'';try{if(q.doc&&M.MX26&&M.MX26.BY[q.doc])who=M.MX26.BY[q.doc].n;}catch(e){}
 /* V3.1.233 (R3-P1-01): vaxt «Vaxtı dəyiş»in yazdığı qeyddən — müraciət sorğu detalından dəyişilibsə (care qeydi, mx bağlı) onun günü və slotu */
 let day=q.day,slot=q.slot;if(N231)try{const c=((S().care||{}).req||[]).find(r=>r&&r.mx===q.id&&r.st!=='x');if(c&&(c.chg||'')>=(q.chg||'')){day=c.day||day;slot=c.slot||slot;}}catch(e){}
 return `<button class="cm230c cm230act cm231ap" data-go="${E(go)}"><span class="ic">${ic('team')}</span><span class="t"><span class="ey">${t('Sorğun')}</span><b>${E(who)}</b><small>${[dmy(day),t(slot||'')].filter(Boolean).map(E).join(' · ')} · ${E(t(st))}</small>${MKN('Maket: sorğu real deyil — heç kim zəng etməyəcək')}</span><span class="go">${t('Bax')}<span class="k521ar" aria-hidden="true"></span></span></button>`;}
/* F2 (V3.1.239, A4-04/26): kartda «Sorğun» (koordinator təsdiqləməyib) vs «Görüşün»; simulyasiya açıq yazılır (cm230keep — HIDE_T «Maket:» bunu gizlətmir) */
const MKN=s=>`<small class="f2mk cm230keep">${E(t(s))}</small>`;
/* V3.1.237 (E3): birbaşa görüş (cm-care.js M.E3) — ən yaxın aktiv görüş; yoxdursa köhnə müraciət kartı */
function e3Card(nextGo){const X=M.E3;let b=null;try{b=X&&X.next&&X.next();}catch(e){}if(!b)return '';const go='#experts-bk-'+b.id;if(go===nextGo)return '';
 const rq=X.isReq?X.isReq(b):true;
 return `<button class="cm230c cm230act cm231ap" data-go="${E(go)}"><span class="ic">${ic('team')}</span><span class="t"><span class="ey">${t(rq?'Sorğun':'Görüşün')}</span><b>${E(X.docName(b.specialist_id))}</b><small>${E(X.when(b))} · ${E(X.fmtName(b.format))} · ${E(X.stName(b))}</small>${MKN(X.MK_NOTE||'Maket: görüş real deyil — heç kim zəng etməyəcək')}</span><span class="go">${t('Bax')}<span class="k521ar" aria-hidden="true"></span></span></button>`;}
function activeCard(nextGo){const o=(S().orders||[]).find(x=>x&&!x.demo&&(x.stage||0)<3);
 if(N231){let h='';if(o){const go='#track-'+o.id;if(go!==nextGo)h+=`<button class="cm230c cm230act" data-go="${E(go)}"><span class="ic">${ic('truck')}</span><span class="t"><span class="ey">${t('Aktiv sifariş')}</span><b>${E(t(stageTxt(o)))}</b><small>${E(o.id)} · ${E(o.how||'')}</small></span><span class="go">${t('İzlə')}<span class="k521ar" aria-hidden="true"></span></span></button>`;}
  return h+(e3Card(nextGo)||apptCard(nextGo));}
 if(o){const go='#track-'+o.id;if(go===nextGo)return '';return `<button class="cm230c cm230act" data-go="${E(go)}"><span class="ic">${ic('truck')}</span><span class="t"><span class="ey">${t('Aktiv sifariş')}</span><b>${E(t(stageTxt(o)))}</b><small>${E(o.id)} · ${E(o.how||'')}</small></span><span class="go">${t('İzlə')}<span class="k521ar" aria-hidden="true"></span></span></button>`;}
 let rq=[];try{rq=(M.CARE&&M.CARE.reqs())||[];}catch(e){}const q=rq.find(x=>x&&x.st!=='x'&&x.st!=='done');
 if(q){const go=q.doc?'#experts-'+q.doc:'#care';if(go===nextGo)return '';const st={sent:'Göndərildi',ok:'Təsdiqləndi',e230:'Vaxt dəyişdirilir'}[q.st]||'Aktiv';
  return `<button class="cm230c cm230act" data-go="${E(go)}"><span class="ic">${ic('team')}</span><span class="t"><span class="ey">${t('Mütəxəssis müraciəti')}</span><b>${E(t(st))}</b><small>${q.day?E(q.day)+' · ':''}${E(t(q.slot||''))}</small></span><span class="go">${t('Bax')}<span class="k521ar" aria-hidden="true"></span></span></button>`;}
 return '';}
function habitCard(skip){let L=[];try{L=M.three()||[];}catch(e){}const h=L.find(x=>x&&!x.done&&x.n!==skip)||L.find(x=>x&&x.n!==skip);if(!h)return '';
 return `<button class="cm230c cm230hab" data-go="#lifestyle"><span class="ic">${ic('leaf')}</span><span class="t"><span class="ey">${t('Bu günün vərdişi')}</span><b>${E(t(h.n))}</b><small>${E(t(h.m||''))}</small></span><span class="go">→</span></button>`;}
function home(v){const box=v.querySelector(':scope > .h50');if(!box)return;const hi=box.querySelector(':scope > .hi50w');if(!hi)return;
 const nx=box.querySelector('article.h3n');const nb=nx&&nx.querySelector('[data-go]');const nextGo=nb?nb.dataset.go:'';const nextName=nx?((nx.querySelector('#h3nt')||{}).textContent||'').trim():'';
 const ac=activeCard(nextGo);const two=N231&&(ac.match(/class="cm230c cm230act/g)||[]).length>1; /* iki kart varsa vərdiş kartı çıxır — ana ekran ≤10 hərəkət */
 const lifeNext=N231&&!!nx&&nx.dataset.area==='life'; /* V3.1.232 (X20): «Bugünkü addımın» artıq vərdişdirsə — ikinci vərdiş kartı yox */
 const html=planCard()+ac+(two||lifeNext?'':habitCard(nextName));
 const sig=String(html.length)+'|'+html.replace(/<[^>]+>/g,'').length;let w=box.querySelector(':scope > .cm230c.cm230w');
 const anchor=box.querySelector(':scope > section.h3')||hi;
 if(w&&w.dataset.sig===sig&&w.previousElementSibling===anchor)return;
 if(!w){w=document.createElement('div');w.className='cm230c cm230w';w.style.cssText='display:block;padding:0;border:0;background:none;box-shadow:none;margin:0';}
 w.dataset.sig=sig;w.innerHTML=html;anchor.after(w);}

/* ═════ Profil: K-15 telefon, sahib girişi, maket mətni */
function profile(v){if(H()!=='#profile')return;
 const sum=[...v.querySelectorAll('details > summary')].find(s=>/maket alətləri/.test(s.textContent));if(sum&&sum.textContent.trim()!==t('Parametrlər'))sum.textContent=t('Parametrlər');
 if(N231){/* F20: sahib girişi görünmür — versiya yazısına 5 toxunuş (3 s ərzində) → PIN */
  if(!v.querySelector('.cm230ver')){const b=document.createElement('button');b.className='cm230ver';b.type='button';b.textContent='myKAHI · '+t('versiya')+' '+VER;b.setAttribute('aria-label','myKAHI '+t('versiya')+' '+VER);v.appendChild(b);}
  return;}
 if(!v.querySelector('.cm230own')){const b=document.createElement('button');b.className='cm230own';b.type='button';b.dataset.cm230='own';b.textContent=t('Sahib girişi');v.appendChild(b);}}
/* PIN forması (sahib girişi) */
let taps=[];
document.addEventListener('click',e=>{const vb=e.target.closest&&e.target.closest('.cm230ver');if(vb){e.preventDefault();e.stopPropagation();const n=Date.now();taps=taps.filter(x=>n-x<3000);taps.push(n);
  if(taps.length>=5){taps=[];pinForm(vb);}return;}},true);
function pinForm(b){if(b.nextElementSibling&&b.nextElementSibling.classList.contains('cm230pin'))return;
 const f=document.createElement('div');f.className='cm230pin';f.innerHTML=`<input type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${E(t('Sahib PIN-i'))}" placeholder="PIN"><button type="button">${t('Daxil ol')}</button>`;b.after(f);
 const inp=f.querySelector('input');setTimeout(()=>inp.focus(),0);
 const ok=()=>{if(inp.value===PIN){lsSet(LSK,'1');location.hash='#profile';location.reload();}else{let s=f.nextElementSibling;if(!s||s.tagName!=='SMALL'){s=document.createElement('small');s.className='cm230pin';f.after(s);}s.textContent=t('PIN yanlışdır');inp.value='';}};
 f.querySelector('button').addEventListener('click',ok);inp.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();ok();}});}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.cm230own');if(!b)return;e.preventDefault();e.stopPropagation();
 if(b.nextElementSibling&&b.nextElementSibling.classList.contains('cm230pin'))return;
 const f=document.createElement('div');f.className='cm230pin';f.innerHTML=`<input type="password" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${E(t('Sahib PIN-i'))}" placeholder="PIN"><button type="button">${t('Daxil ol')}</button>`;b.after(f);
 const inp=f.querySelector('input');setTimeout(()=>inp.focus(),0);
 const ok=()=>{if(inp.value===PIN){lsSet(LSK,'1');location.hash='#profile';location.reload();}else{let s=f.nextElementSibling;if(!s||s.tagName!=='SMALL'){s=document.createElement('small');s.className='cm230pin';f.after(s);}s.textContent=t('PIN yanlışdır');inp.value='';}};
 f.querySelector('button').addEventListener('click',ok);inp.addEventListener('keydown',ev=>{if(ev.key==='Enter'){ev.preventDefault();ok();}});},true);

/* ═════ Mətn qaydaları (K-03, K-06, K-13, K-15, K-17, K-11) — mətn düyünlərində, idempotent */
const K17='Maket: məlumat yalnız bu telefonda saxlanılır. Real tətbiqdə harada saxlanacağı razılıq mətnində göstəriləcək.'; /* V3.1.521 PK10: server yeri hələ qərarlaşmayıb (docs/server/01) — iddia çıxdı */
const REPL=[
 [/Sağlamlıq məlumatın Azərbaycandakı serverlərdə saxlanılır, /g,K17+' Sağlamlıq məlumatın '],
 [/Məlumat Azərbaycandakı serverlərdə, şifrələnmiş saxlanır/g,K17],
 [/\s*\[Dr\. Emil təsdiqi gözlənilir\]/g,''],[/,?\s*Dr\. Emil təsdiqi gözlənilir/g,''],
 [/(qiymət|Qiymət|qiyməti|Məbləğlər|məbləğ)\s*\[təsdiqlənməyib\]/g,'$1 tezliklə'],[/\s*\[təsdiqlənməyib\]/g,''],
 [/Dequstasiya/g,'Dadma günü'],[/dequstasiya/g,'dadma günü'],
 [/Götürmə · 28 May\b(?! filialı)/g,'Götürmə · '+BR],[/KAHI · 28 May\b/g,BR],
 [/Planım 3 addımda/g,'Vərdiş planım 3 addımda'],
 ...(S445?[[/^MÜTƏXƏSSİSLƏR$/,'Mütəxəssislər']]:[[/^(\s*)Sağlamlığım(\s*)$/,'$1Mütəxəssislər$2'],[/^(?:SAĞLAMLIĞIM|MÜTƏXƏSSİSLƏR)$/,'Mütəxəssislər']]),
 [/ · maket\b/g,''],[/\s*\(maket\)/g,''],[/\bPreview sifarişi\b/g,'sifariş'],[/\bPreview sifarişləri\b/g,'sifarişlər'],
 [/\+994\s*\+?\s*994\s*(?=(?:\d\s*){9}(?!\d))/g,'+994 '],
 /* F2 (V3.1.239, A5-09, A1-03): daxili qeydlər müştəriyə yox; BİR dürüst sətir qalır — «Maket — sifariş mətbəxə göndərilmir, ödəniş alınmır» */
 [/,?\s*sahib qərarı ilə\s*(\([^)]*\))?/g,''],[/,?\s*(hüquqşünas|hüquqçu) (yoxlaması|təsdiqi) (gözlənilir|lazım)/g,''],[/\s*\(sahib təsdiqini gözləyir\)/g,''],[/\s*\(sahib təsdiqi gözlənilir\)/g,''],[/,?\s*sahib təsdiqi(?:ni gözləyir| gözlənilir)/g,''],
 [/Bu, Preview-dur: sifarişlər göndərilmir, ödəniş alınmır/g,'Maket — sifariş mətbəxə göndərilmir, ödəniş alınmır'],
 [/Preview sifarişini yarat/g,'Sifarişi yarat'],[/Preview sifarişi yaradıldı/g,'Sifariş yaradıldı (maket)'],[/Preview sifarişləri mətbəxə göndərilmir və ödəniş tələb etmir\./g,'Maket — sifariş mətbəxə göndərilmir, ödəniş alınmır.'],
 [/\s*Preview-da sifariş göndərilmir\./g,''],
 /* V3.1.250 (audit PR/UX): daxili təsdiq statusları müştəriyə müştəri dilində */
 [/Məzmun Dr\. Emil təsdiqi gözlə(?:yir|nilir)/g,'Məzmunu dietoloq yoxlayır'],[/\s*\[?\(?Dr\. Emil təsdiqi gözlə(?:yir|nilir)\)?\]?/g,''],[/,?\s*Dr\. Emil təsdiqi gözlə(?:yir|nilir)/g,''],[/\s*·\s*sahib təsdiqi gözlə(?:yir|nilir)\.?/g,'.'],[/\s*\(?sahib təsdiqi gözlə(?:yir|nilir)\)?/g,''],[/Bütün Preview məlumatı/g,'Bütün maket məlumatı'],[/demo yeni istifadəçi vəziyyətinə qayıdır/g,'tətbiq ilk açılış vəziyyətinə qayıdır'],[/^Maketdə ödəniş alınmır və sifariş mətbəxə göndərilmir\./,'Maket — sifariş mətbəxə göndərilmir, ödəniş alınmır.'],[/\bbu Preview-da\b/g,'hələ'],[/\bPreview-da\b/g,'maketdə'],
];
/* V3.1.237 (D1-22): köməkçinin BİR adı — «AI Asistan», alt yazı «Maketdə hazır cavablar» (e3screen-də, .cm230keep daxilində də) */
const AIR=[
 [/Maketdə hazır kataloq/g,'Maketdə hazır cavablar'],[/^\s*Tətbiq bələdçisi və mütəxəssis sualları\s*$/,'Maketdə hazır cavablar'],
 [/Mütəxəssis(in)? AI asistanı/g,'Mütəxəssisin sual-cavab köməkçisi'],[/Mütəxəssis asistanı/g,'Mütəxəssis köməkçisi'],[/\bAI As+istant\b/g,'AI Asistan'],[/\bAI asistan(?![a-zəıöüğşç])/g,'AI Asistan']];
const fmtPh=s=>s.replace(/\+994\s*(\d{2})\s*-?\s*(\d{3})\s*-?\s*(\d{2})\s*-?\s*(\d{2})\b/g,'+994 $1 $2 $3 $4');
const HIDE_T=/^\s*(Maket:|Demo:|Demo ·|Demo sınaq|Demo ssenari|Status:\s*Göndərilmədi|Göndərilmədi · Preview|Ödəniş: maket|Sınaq üçün|Maket kodları|Test kodları|Preview-da sifariş göndərilmir)/; /* F2: «Sınaq üçün…», «Maket kodları» (M31, A1-03) */
const SMALLTAGS=new Set(['SMALL','P','SPAN','B','DD','DT','LI','SUMMARY','BUTTON','EM','LABEL','STRONG','I']);
function texts(v){const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;const hide=[];
 while((n=tw.nextNode())){let s=n.nodeValue;if(!s||!s.trim())continue;const p=n.parentElement;if(!p||p.closest('.cm230keep,script,style,textarea'))continue;
  if(s.indexOf('Maket: məlumat yalnız bu telefonda')<0&&HIDE_T.test(s)){hide.push(p);continue;}
  let o=s;REPL.forEach(([rx,to])=>{if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,to);}rx.lastIndex=0;});if(/\+994/.test(o))o=fmtPh(o);
  if(o!==s)n.nodeValue=o;
  if(o.indexOf(K17)>=0){const c=p.closest('p.note,small,li,p');if(c)c.classList.add('cm230keep');}}
 hide.forEach(p=>{let e=p;
  if(e.tagName==='SPAN'&&e.parentElement&&e.parentElement.matches('p.note'))e=e.parentElement;
  else if(e.tagName==='SUMMARY'&&e.parentElement&&e.parentElement.tagName==='DETAILS')e=e.parentElement;
  else if((e.tagName==='B'||e.tagName==='SPAN')&&e.parentElement&&e.parentElement.tagName==='BUTTON'&&HIDE_T.test(e.parentElement.textContent))e=e.parentElement;
  if(!SMALLTAGS.has(e.tagName)&&e.tagName!=='DETAILS'&&!e.matches('p.note'))return;
  hideEl(e);if(e.tagName==='DD'&&e.previousElementSibling&&e.previousElementSibling.tagName==='DT')hideEl(e.previousElementSibling);});
 /* qiymət yerindəki [təsdiqlənməyib] → «Qiymət tezliklə» */
 v.querySelectorAll('.price > .tbd:not(.cm230p), .ow-price .tbd:not(.cm230p)').forEach(x=>{x.textContent=t('Qiymət tezliklə');x.classList.add('cm230p');});
 v.querySelectorAll('.tbd:not(.cm230p)').forEach(x=>{const pr=x.previousSibling;if(pr&&pr.nodeType===3&&/(qiymət|Qiymət|qiyməti|məbləğ)\s*:?\s*$/.test(pr.nodeValue)){x.textContent=t('tezliklə');x.classList.add('cm230p');}});
 /* DEMO nişanları */
 v.querySelectorAll('.pill,.tag,small,b,span').forEach(x=>{if(x.children.length===0&&/^(DEMO|Demo|demo|nümunə · demo)$/.test(x.textContent.trim()))hideEl(x);});}

/* ═════ V3.1.237 (E3) · D1-22 köməkçi adı (aria), D1-23 yemək səhifəsində «TEST» və AR dev ünvanı, D1-12 köhnə #nutrition mərkəzi */
const AI_ARIA=/^(AI asistan|AI Assistant|AI Asistant|Asistan)$/i;
function e3screen(v){
 {const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;const L=[];while((n=tw.nextNode()))L.push(n);
  L.forEach(nd=>{const x=nd.nodeValue;if(!x||!/sistan|Kataloq · real AI|bələdçisi və mütəxəssis/.test(x))return;const pe=nd.parentElement;if(!pe||pe.closest('textarea,script,style'))return;
   let o=x;const enL=!/[?&]s472=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})())&&(document.documentElement.lang||'az')!=='az';/* V3.1.472: RU/EN-də «AI Assistant»ı AZ «AI Asistan»a çevirmə */AIR.forEach(([rx,to])=>{if(enL&&to==='AI Asistan')return;rx.lastIndex=0;if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,to);}rx.lastIndex=0;});if(o!==x)nd.nodeValue=o;});}
 document.querySelectorAll('[aria-label]').forEach(e=>{if(AI_ARIA.test((e.getAttribute('aria-label')||'').trim()))e.setAttribute('aria-label',t('AI Asistan — maketdə hazır cavablar'));});
 if(onMeal()){v.querySelectorAll('em.k3dtag,a.ar229b').forEach(hideEl);
  v.querySelectorAll('small,p').forEach(e=>{if(/kahi-ar-demo|Claude tətbiqinin içində AR/.test(e.textContent))hideEl(e);});}
 /* köhnə «Şəxsi qidalanma mərkəzi» (#nutrition) tab sistemini təkrarlayır — müştəridə keçidlər Planım-a */
 v.querySelectorAll('[data-go="#nutrition"]').forEach(b=>{b.dataset.go='#nutrition-plan';const tn=[...b.childNodes].find(n=>n.nodeType===3&&/Qidalanma/.test(n.nodeValue));if(tn)tn.nodeValue=tn.nodeValue.replace('Qidalanma',t('Planım'));});}
/* ═════ F2 (V3.1.239, A4-04/26) · «Bu gün» (ti-today.js «Günün ritmi»): görüş sorğusu «Görüşün» yox, «Sorğun»; simulyasiya qeydi kartda.
   ti-today öz çıxışının heşini saxlayır (DOM düzəlişi onu yenidən çəkdirmir); yenidən çəkiləndə bu funksiya təkrar işləyir (idempotent). */
function f2home(v){const X=M.E3;let b=null;try{b=X&&X.next&&X.next();}catch(e){}let isReq=true,note='Maket: sorğu real deyil — heç kim zəng etməyəcək';
 if(b){isReq=X.isReq?X.isReq(b):true;note=X.MK_NOTE||'Maket: görüş real deyil — heç kim zəng etməyəcək';}
 else{let q=null;try{q=((M.CARE&&M.CARE.reqs())||[]).find(x=>x&&!x.mx&&x.st!=='x'&&x.st!=='done'&&(x.stg||0)<3);}catch(e){}if(!q)return;}
 const lbl=t(isReq?'Sorğun':'Görüşün');
 v.querySelectorAll('.ti1h').forEach(hero=>{const ey=hero.querySelector('.ti-eyebrow');const isB=!!hero.querySelector('[data-go^="#experts-bk-"],[data-go^="#care-r-"],[data-go^="#experts-"]')&&ey&&/Görüşün|Sorğun/.test(ey.textContent);
  if(isB){const tn=[...ey.childNodes].find(n=>n.nodeType===3&&/Görüşün|Sorğun/.test(n.nodeValue));if(tn&&tn.nodeValue!==lbl)tn.nodeValue=lbl;
   const bt=hero.querySelector('.ti1a .btn');if(bt&&isReq&&bt.textContent!==t('Sorğuya bax'))bt.textContent=t('Sorğuya bax');
   if(!hero.querySelector(':scope > .f2mk')){const s=document.createElement('small');s.className='f2mk cm230keep';s.textContent=t(note);const p=hero.querySelector(':scope > p');if(p)p.after(s);else hero.appendChild(s);}}
  hero.querySelectorAll('.ti1s').forEach(sx=>{const bb=sx.querySelector('b');if(bb&&/^(Görüşün|Sorğun):$/.test(bb.textContent.trim())){if(bb.textContent!==lbl+':')bb.textContent=lbl+':';
   if(!sx.querySelector('.f2mk')){const s=document.createElement('small');s.className='f2mk cm230keep';s.textContent=t(note);(sx.querySelector('span')||sx).appendChild(s);}}});});}
/* ═════ F2 (V3.1.239, M08/A1-03) · şərtlər qutusunda «İstifadə şərtləri» və «Məxfilik» — #legal-doc keçidləri; checkout və izləmədə BİR dürüst sətir */
function f2shop(v,h){
 v.querySelectorAll('label.chkl').forEach(lb=>{if(lb.dataset.f2l||!lb.querySelector('#ck42terms'))return;const sp=lb.querySelector(':scope > span');if(!sp||!/İstifadə şərtləri/.test(sp.textContent))return;lb.dataset.f2l='1';
  const tx=sp.textContent;const m=/^(.*?)İstifadə şərtləri(.*?)Məxfilik (bildirişi|siyasəti)(.*)$/.exec(tx);if(!m)return;
  sp.innerHTML=`${E(m[1])}<button type="button" class="lnk f2lk" data-go="#legal-doc-TOS">${E(t('İstifadə şərtləri'))}</button>${E(m[2])}<button type="button" class="lnk f2lk" data-go="#legal-doc-PRV">${E(t('Məxfilik '+m[3]))}</button>${E(m[4])}`;});
 const tr=/^#track-(?!sub)/.test(h);
 if((h==='#checkout'||tr)&&!v.querySelector('.f2hon')&&!/Maketdə ödəniş alınmır|Maket — sifariş mətbəxə (real )?göndərilmir/.test(v.textContent)){const z=document.createElement('template');z.innerHTML=honLine();const el=z.content.firstElementChild;
  const ob=v.querySelector('[data-act="order"]');if(ob)ob.before(el);else{const hd=v.querySelector('header')||v.querySelector('h1');if(hd)hd.after(el);else v.prepend(el);}}}
/* ═════ Ekran-spesifik düzəlişlər */
function screen(v){const h=H();
 if(h==='#home'){home(v);f2home(v);}
 f2shop(v,h);
 if(h==='#profile'){profile(v);v.querySelectorAll('.li > .t > b').forEach(b=>{if(b.textContent.trim()==='Nümunə (demo)')hideEl(b.closest('.li'));});} /* F2: nümunə tarixçəsi müştəri rejimində göstərilmir (K-03) — sətir də yox */
 /* #rmd: sahibin iş xatırlatmaları (CSS .ormd) — burada əlavə heç nə */
 e3screen(v);
 /* K-06: götürmə yeri seçimi — yalnız 28 May filialı */
 v.querySelectorAll('select[data-act="loc"]').forEach(sel=>{if(sel.dataset.cm230)return;sel.dataset.cm230='1';
  [...sel.options].forEach(o=>{if(o.text==='28 May'||o.value==='28 May'){o.value='28 May';o.text=BR;}else o.remove();});sel.value='28 May';
  const lb=sel.closest('label');if(lb){const tn=[...lb.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());if(tn)tn.nodeValue=t('Götürmə yeri')+' ';}});
 v.querySelectorAll('[data-act="sloc"]').forEach(b=>{if(b.dataset.v!=='28 May')hideEl(b);else{const x=b.querySelector('b');if(x&&x.textContent!==BR)x.textContent=BR;else if(!x&&b.textContent.trim()==='28 May')b.textContent=BR;}});
 /* K-06: götürmə sifarişinin statusları (treker) */
 const m=/^#track-(.+)$/.exec(h);if(m&&m[1]!=='sub'){const o=(S().orders||[]).find(x=>x.id===m[1]);if(isPick(o)){const k=Math.min(3,o.stage||0);
  const h1=v.querySelector('h1');if(h1&&h1.textContent!==t(PST[k][0]))h1.textContent=t(PST[k][0]);
  v.querySelectorAll('ol.tl > li').forEach((li,i)=>{const b=li.querySelector('b'),s=li.querySelector('small');if(b&&PST[i]&&b.textContent!==t(PST[i][0]))b.textContent=t(PST[i][0]);if(s&&PST[i]&&s.textContent!==t(PST[i][1]))s.textContent=t(PST[i][1]);});}}
 /* K-06: digər yerlərdə (Sifarişlərim, ana ekran) götürmə sifarişi «Yoldadır/Çatdırıldı» yox */
 const pick=(S().orders||[]).filter(isPick);const actO=(S().orders||[]).filter(o=>o&&(o.stage||0)<3);const allPick=actO.length>0&&actO.every(isPick)&&!((S().sub||{}).status&&S().sub.status!=='none');if(pick.length&&!m){const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let tn;const L=[];while((tn=tw.nextNode()))if(/Yoldadır|Çatdırıldı|kuryer çıxdı/.test(tn.nodeValue))L.push(tn);
  L.forEach(tn=>{const el=tn.parentElement;if(!el)return;const tx=tn.nodeValue;
   const box=el.closest('section,article,.card')||el.closest('.li,li');if(!box)return;const bt=box.textContent;
   if(!pick.some(o=>bt.indexOf(o.id)>=0)&&!(allPick&&!/Abunə|abunə|çatdırılma/.test(bt)))return;
   const nt=tx.replace(/Yoldadır/g,t(PST[2][0])).replace(/Çatdırıldı/g,t(PST[3][0])).replace(/kuryer çıxdı/g,t(PST[2][1]));if(nt!==tx)tn.nodeValue=nt;});}
 /* K-05: səbətdə son əvəzlənmə qeydi */
 if(h==='#nutrition-cart'){const L=ui().cm230sw;const cur=v.querySelector('.cm230sw');
  if(L&&L.length&&!cur){const d=document.createElement('div');d.className='cm230sw cm230keep';d.innerHTML=L.map(x=>E(x)).join('<br>')+` <button class="lnk" data-act="cm230swx">${t('Anladım')}</button>`;const hd=v.querySelector('header')||v.querySelector('h1');if(hd)hd.after(d);else v.prepend(d);}}
 /* K-10: plan ekranında bir əsas kkal rəqəmi, qalanı «Ətraflı» altında; K-11: başlıq «Planım» */
 const gh1=[...v.querySelectorAll('h1')].find(x=>x.textContent.trim()===t('Sağlamlıq razılığı lazımdır'));
 if(gh1){const ld=gh1.parentElement&&gh1.parentElement.querySelector('p.lead');const want=t('Fərdi planı göstərmək üçün sağlamlıq məlumatından istifadəyə icazə ver.');if(ld&&ld.textContent!==want)ld.textContent=want;}
 if(h==='#nutrition-plan'&&!gh1){const h1=v.querySelector('h1.v115t,header h1');if(h1&&h1.textContent!==t('Planım'))h1.textContent=t('Planım');
  const day=[...v.querySelectorAll('section.card')].find(s=>s.querySelector('.kc313')||s.querySelector('p.tg189'));
  if(day&&!day.querySelector('details.cm230more')){const parts=[...day.querySelectorAll(':scope > .v119, :scope > p.tg189')];const gh=v.querySelector('section.gh313 .row.sp.wrap');
   if(parts.length||gh){const d=document.createElement('details');d.className='cm230more';d.innerHTML=`<summary>${t('Ətraflı: hədəf və hesablama')}</summary>`;
    if(gh)d.appendChild(gh);parts.forEach(x=>d.appendChild(x));const kc=day.querySelector('.kc313');if(kc)kc.before(d);else day.appendChild(d);}}}
 /* geri düymələrində «Sağlamlığım» → «Mütəxəssislər», «Salam» → «Bu gün» */
 v.querySelectorAll('button.back').forEach(b=>{const tn=[...b.childNodes].find(n=>n.nodeType===3&&n.nodeValue.trim());if(!tn)return;const l=tn.nodeValue.trim();
  if(l==='Sağlamlığım'&&b.dataset.go==='#care'&&!S445)tn.nodeValue=' '+t('Mütəxəssislər');else if(l==='Salam'||l==='Əsas'&&b.dataset.go==='#home'&&/[?&]s253=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})())))tn.nodeValue=' '+t('Bu gün'); /* V3.1.489: 5 tabda «Əsas» qalır — dh279 ilə ping-pong yox */});
 /* tab kökü tabdan açılıbsa — geri düyməsi yox */
 if(['#nutrition-mk','#nutrition-plan','#care'].includes(h)){const N=M.NAV52;const bk=v.querySelector(':scope > button.back');if(bk&&N&&Array.isArray(N.st)&&N.st.length<=1)hideEl(bk);}
 /* K-14: yemək səhifəsində miqdar göstəricisi seçimi göstərir (səbət sayı yox) */
 if(onMeal()){v.querySelectorAll('.step output').forEach(o=>{const bt=o.parentElement.querySelector('[data-act="qty"]');const id=bt&&bt.dataset.id;if(!id)return;const want=String(QS[id]||1);if(o.textContent!==want)o.textContent=want;
  const add=v.querySelector(`.btn[data-act="add"][data-id="${id}"]`);const inC=((S().cart||[]).find(c=>c.id===id)||{}).q||0;let cap=v.querySelector('.cm230incart');
  const txt=inC?t('Səbətdə artıq')+': '+inC:'';if(add&&txt){if(!cap){cap=document.createElement('small');cap.className='cm230sub cm230incart';add.after(cap);}if(cap.textContent!==txt)cap.textContent=txt;}else if(cap&&!txt)cap.remove();});}
 /* K-02: plan qurulumunun son addımında (hesab varsa) razılıq soruşulur */
 if(h==='#nutrition-result'&&N231){const fin=v.querySelector('[data-act="finish"]');const on=hltYes();const reg=hltReg();const er=!on&&!!ui().cm231herr;let d=v.querySelector('.cm230hlt');
  if(fin&&!d){d=document.createElement('section');d.className='card cm230hlt cm230keep';fin.before(d);}
  const sig=[on,reg?reg.at:'',er].join('|');
  if(d&&d.dataset.on!==sig){d.dataset.on=sig;
   d.innerHTML=reg?`<div class="cm231hok"><span class="bx on">${sv('check',14)}</span><span class="grow"><b>${t('Sağlamlıq razılığı verilib')}</b><br><small class="muted">${E(M.fdate?M.fdate(reg.at).split(',')[0]:reg.at)} · ${t('idarə etmək: Profil → Hüquqi və məxfilik')}</small></span></div>`
    :`<button class="chk wide cm231chk" data-act="cm230hlt" aria-pressed="${on}"${er?' aria-invalid="true" aria-describedby="cm231herr"':''}><span class="bx">${on?sv('check',14):''}</span><span class="grow"><b>${t('Sağlamlıq razılığı')}</b><br><small class="muted">${t('Fərdi planı göstərmək üçün sağlamlıq məlumatımdan (məqsəd, ölçülər, allergiya) istifadəyə icazə verirəm.')}</small></span></button>${er?`<p class="err cm231err" id="cm231herr" role="alert">${t('Planı görmək üçün bu qutunu işarələ')}</p>`:''}<button class="lnk" data-go="#legal-doc-HLT">${t('Razılıq mətni')}</button>`;}
  if(fin){const off=!on;if(fin.classList.contains('cm231off')!==off){fin.classList.toggle('cm231off',off);if(off)fin.setAttribute('aria-disabled','true');else fin.removeAttribute('aria-disabled');}}}
 else if(h==='#nutrition-result'){const fin=v.querySelector('[data-act="finish"]');const on=hltYes();let d=v.querySelector('.cm230hlt');
  if(fin&&!d){d=document.createElement('section');d.className='card cm230hlt cm230keep';fin.before(d);}
  if(d&&d.dataset.on!==String(on)){d.dataset.on=String(on);d.innerHTML=`<button class="chk wide" data-act="cm230hlt" aria-pressed="${on}"><span class="bx">${on?sv('check',12):''}</span><span class="grow"><b>${t('Sağlamlıq razılığı')}</b><br><small class="muted">${t('Fərdi planı göstərmək üçün sağlamlıq məlumatımdan (məqsəd, ölçülər, allergiya) istifadəyə icazə verirəm.')}</small></span></button><button class="lnk" data-go="#legal-doc-HLT">${t('Razılıq mətni')}</button>`;}}}
/* K-02: razılıq plan qurulumunun son addımında soruşulur; hesab sonradan (məs. sifarişdə) açılanda bu razılıq reyestrə yazılır,
   ona görə plan qurulduqdan sonra «razılıq» qapısı ilə bağlanmır. Razılıq geri götürülübsə, avtomatik yazılmır. */
/* F6 (V3.1.231): BİR mənbə — razılıq reyestri (M.LEGAL, ST.legal). Qurulumdakı qutu yalnız forma vəziyyətidir (ui.cm230hlt);
   «Planımı göstər» basılanda (və ya plan artıq qurulubsa) reyestrə «verdi» + audit qeydi yazılır — qonaq üçün də. Giriş, reload, checkout bunu dəyişmir.
   #legal-da geri götürüləndə forma vəziyyəti də silinir (yenidən avtomatik yazılmır). ?s231=0 — köhnə məntiq. */
const hltReg=()=>{try{const lg=LEG();return lg.st?lg.st('HLT'):null;}catch(e){return null;}};
const hltYes=()=>{if(N231){if(hltReg())return true;return !!ui().cm230hlt;}try{const lg=LEG();if(lg.loggedIn&&lg.loggedIn()&&lg.st&&lg.st('HLT'))return true;}catch(e){}return !!ui().cm230hlt;};
function syncHlt(){try{const lg=LEG();if(!ui().cm230hlt||!lg.st||lg.st('HLT'))return;
 if(N231){if(!(S().profile||{}).setup)return;lg.give('HLT','plan qurulumu');M.save();return;}
 if(!lg.loggedIn||!lg.loggedIn()||withdrawn())return;lg.give('HLT','plan qurulumu');M.save();}catch(e){}}
A.cm230hlt=()=>{const u=ui();if(N231&&hltReg())return;if(hltYes()&&u.cm230hlt){delete u.cm230hlt;}else{u.cm230hlt=M.TODAY();delete u.cm231herr;}syncHlt();M.save();M.render(true);};
if(A.finish){const oF=A.finish;A.finish=function(){if(!hltYes()){
  if(N231){ui().cm231herr=1;M.save();M.render(true);requestAnimationFrame(()=>{const e=document.querySelector('#view .cm230hlt');if(e)e.scrollIntoView({behavior:'smooth',block:'center'});});return;}
  M.toast(t('Planı göstərmək üçün sağlamlıq razılığını işarələ'));const e=document.querySelector('#view .cm230hlt');if(e)e.scrollIntoView({behavior:'smooth',block:'center'});return;}
 if(N231){delete ui().cm231herr;try{const lg=LEG();if(ui().cm230hlt&&lg.st&&!lg.st('HLT'))lg.give('HLT','plan qurulumu');}catch(e){}}
 syncHlt();return oF.apply(this,arguments);};}
if(N231&&A.lgwd){const oW=A.lgwd;A.lgwd=function(a,v){const r=oW.apply(this,arguments);try{if((v||'HLT')==='HLT'&&withdrawn()){delete ui().cm230hlt;M.save();}}catch(e){}return r;};}
A.cm230swx=()=>{delete ui().cm230sw;M.save();M.render(true);};

/* ═════ BİR MutationObserver (#view + #tabs) */
let q=false;const run=()=>{q=false;const v=document.getElementById('view');if(!v)return;try{stash();syncHlt();screen(v);texts(v);}catch(e){console.error('cm230',e);}try{tabs();}catch(e){console.error('cm230 tabs',e);}};
const sched=()=>{if(q)return;q=true;requestAnimationFrame(run);};
const mo=new MutationObserver(recs=>{for(const r of recs){if(r.target&&r.target.id==='tabs'&&r.type==='childList'){try{tabs();}catch(e){}break;}}sched();});
const start=()=>{const v=document.getElementById('view'),tb=document.getElementById('tabs');
 if(v)mo.observe(v,{childList:true,subtree:true});if(tb)mo.observe(tb,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});tabs();sched();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.addEventListener('hashchange',()=>{setR();sched();});
})();
