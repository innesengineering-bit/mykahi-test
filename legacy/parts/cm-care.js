/* MyKAHI V3.1.237 · E3 (Master audit 2 · D3/D1/INTEGRATION_CONTRACT nutridoc-mykahi/0.3): mütəxəssis birbaşa görüş (SİMULYASİYA slotlar), klinik/qeyri-klinik rol, iki ayrı razılıq (booking · health_data), ehtiyac seçimi + sinonim axtarışı, #care tək giriş, klinika Zəng/Xəritə/Paylaş, tədbir «Maraqlanıram» telefon + razılıq. Blok: faylda «V3.1.237 · E3». */
/* MyKAHI V3.1.236 · Tur 7 (G7): R6-P4-01/02/11 vaxt dəyişimi/ləğv/silmə BİR razılıq qeydində (güzgü id → əsl müraciət), R6-P4-03 sağlamlıq qaralamaları yalnız yaddaşda, R6-P4-04 audit sahə adları + silmədə lokal analiz dəyərləri silinir, R6-P6-01 köhnə geri keçidi söndürülüb, R6-P6-02 «Xülasə» geri düyməsi. Mənbə: docs/ux-audit/raw/tur6_P4_nergiz.md, tur6_P6_murad.md. */
/* MyKAHI V3.1.235 · Tur 6 (G6b): W1 checkout allergen təsdiqi, W2 məlum allergenli yemək hər yerdən təsdiqlə, W3 plan toplu pəncərəsi, W4 bir bayraq, W5 məxfilik, W6 analiz → müraciət forması, W7 aşağı BKİ/kq, W8 dil. Mənbə: docs/ux-audit/11_TUR5_NETICE_VE_TUR6_TAPSIRIGI.md · xam: raw/tur5_P2/P4/P5/P6. */
/* MyKAHI V3.1.234 · Tur 5 (G5b): Z1 allergiya (həmişə işləyir), Z7, Z8, Z9, Z10 — aşağıda. V3.1.233 · Tur 4 (G4b): X21 allergiya təhlükəsizliyi (tərkibi təsdiqlənməmiş yemək heç bir «uyğun» siyahısında yox), X22 qurulum qaralaması, X23 SHR razılıqları,
   X24 plan sadə dil, X25 razılıq düymədən yuxarı, X26 bir kalori rəqəmi, X27 məqsəd/ölçü, X28 İrəliləyiş boş vəziyyəti, X29 demo düyməsi gizli, X30 mütəxəssis,
   X31 dil və ölçü, X32 AI/yaş/profil. Mənbə: docs/ux-audit/09_TUR3_NETICE_VE_TUR4_TAPSIRIGI.md. Söndürücü eyni: ?s231=0 */
/* MyKAHI V3.1.231 · Qayğı: qurulum, razılıq, mütəxəssis, dil, profil, tablar (Tur 2 · F6, F7, F11, F12, F15–F20). Söndürücü: ?s231=0 */
/* V3.1.232 · Tur 3 (G3b): X3 təsdiqlənməmiş tərkib, X4 razılığı geri götür + yalnız SHR + yerli audit vaxtı, X5 analiz dəyərləri, X8 razılıq handler-də,
   X9 geri tələsi (srcdoc-da replaceState mümkün deyil → axın addımları geri ilə keçilir), X10 bir kalori rəqəmi, X14 müraciətlər, X15 AI tibbi niyyət,
   X16 sadə nəticə + tab 13 px + brend izahı, X20 kiçik düzəlişlər. Mənbə: docs/ux-audit/07_TUR2_NETICE_VE_TUR3_TAPSIRIGI.md. Söndürücü eyni: ?s231=0 */
/* Mənbə: docs/ux-audit/06_TUR1_NETICE_VE_TUR2_TAPSIRIGI.md (F-siyahı) · xam: docs/ux-audit/raw/tur1_P1…P6.
   Yalnız MÜŞTƏRİ rejimində işləyir (sahib rejimində və ?s230=0-da heç nə etmir). customer-mode.js-dəki 231 hissələri (razılıq mənbəyi,
   ana ekran görüş kartı, versiya yazısına 5 toxunuşla sahib girişi) də ?s231=0 ilə söndürülür.
   Qaydalar: route/ACT funksiyaları render-dən ƏVVƏL sarğılanır; DOM yalnız başqa qatların sonradan çəkdiyi hissələr üçün; BİR MutationObserver (#view);
   heç nə silinmir — gizlədilir, köçürülür, mətn dəyişir. */
/* ═════════════ V3.1.234 · Tur 5 (G5b): Z1 allergiya — müsbət iddia yoxdur (P0), Z7 BKİ < 18,5 + arıqlama, Z8 bir qiymət cümləsi, Z9 #legal mətnləri,
   Z10 nadir allergenlər + mütəxəssis sinonimləri. Mənbə: docs/ux-audit/10_TUR4_NETICE_VE_TUR5_TAPSIRIGI.md · xam: raw/tur4_P2/P4/P5/P6.
   Z1 TƏHLÜKƏSİZLİKDİR, UI təcrübəsi deyil: aşağıdakı Z1 bloku HƏMİŞƏ işləyir — müştəri rejimində, sahib rejimində, ?s231=0 və ?s230=0 ilə də.
   Bu faylın qalan hissəsi (qayğı UI) əvvəlki kimi ?s231=0 / ?s230=0 / sahib rejimində sönür. */
/* ═════ Z1 (V3.1.234) · ALLERGİYA: MÜSBƏT İDDİA YOXDUR (R4-P2-01…04, R4-P2-10).
   Kök səbəb: menyu datası aşpaz tərəfindən təsdiqlənməyib. Qayda: istifadəçinin HƏR HANSI allergiyası (çip və ya pulsuz mətn) varsa,
   tətbiq heç yerdə «allergen yoxdur / allergiya yoxlanıb / profilinə görə yoxlanıb / uyğundur» demir. Əvəzinə neytral:
   «Tərkib məlumatında {allergen} qeyd olunmayıb — mətbəx tərəfindən təsdiqlənməyib. Əmin olmaq üçün KAHI-ya zəng et» + əlaqə (cm-commerce A.s231contact).
   Məlum allergenli yeməklərdə mövcud ⚠ xəbərdarlıqlar qalır.
   «Təsdiqlənməyib» bayrağı BİR funksiyadadır: M.Z1.unvItem(it) — yeməyin BÜTÜN mətni (ad, təsvir/alt-başlıq «d», tərkib, alInf):
   sous, sousu, souslu, özəl sous, sezar, dressing, marinad, marinə, granola, müsli, şokolad, pralin, nutella, pesto (+ teriyaki, caesar).
   Plan yeməyi: M.Z1.unvMeal(m) = resept bayrağı VƏ YA sətrin açdığı KAHI yeməyinin bayrağı. Bütün siyahılar bunu işlədir:
   M.freeHit/M.conflicts (menyu kartı, «Allergiyama uyğun» süzgəci, axtarış, «Sənə uyğun», plan sifarişi, səbət), MKCalc.okFor/kahiPath/nearestKahi/swapOptions
   (əvəzləmə, «KAHI-da buna yaxın», AI «Mənə yemək təklif et»), yemək səhifəsi, plan sətri, ana ekran plan kartı (customer-mode.js), checkout.
   Aşpaz tərkibi təsdiqləyəndə (data-da sous açılır, alInf boşalır) bayraq özü çəkilir; müsbət iddianın qayıtması — founder qərarı.
   Data dəyişmir, heç nə silinmir. Route çıxışı sarğısı faylın SONUNDA qeydiyyatdan keçir (ən xarici qat), DOM keçidi bu blokun BİR MutationObserver-indədir. */
(function z1(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT||M.Z1)return;
const t=s=>(M.t?M.t(s):s);const E=M.E||(s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const R=M.ROUTES,A=M.ACT;
const P=()=>((M.ST||{}).profile)||{};
const H=()=>(location.hash||'#home').split('?')[0];
const hasAl=pr=>{pr=pr||P();return (pr.allergies||[]).length>0||!!String(pr.allergyNote||'').trim();};
const alList=pr=>{pr=pr||P();const a=(pr.allergies||[]).map(x=>t(x));const n=String(pr.allergyNote||'').trim();if(n)a.push(n);return a;};
const UNV_RX=/sous|sezar|caesar|dressing|marinad|marinə|granola|m[üu]sli|şokolad|pralin|nutella|pesto|teriyaki/i;
const UNV_L=t('Tərkib təsdiqlənməyib — KAHI-dan soruş');
const ingN=x=>String((Array.isArray(x)?x[0]:x)||'');
const itemText=it=>[it.n,it.d,it.sub,it.desc,it.subtitle,Array.isArray(it.ing)?it.ing.map(ingN).join(', '):'',Array.isArray(it.alInf)?it.alInf.map(x=>Array.isArray(x)?x.join(' '):String(x||'')).join(', '):''].filter(Boolean).join(', ');
/* BİR funksiya: yeməyin tərkibi mətbəx tərəfindən təsdiqlənməyib? */
const PH=window.KAHI_PH||{open:()=>false,of:()=>[]};
function unvRaw(it){if(!it||typeof it!=='object')return false;if(hasAl()&&PH.open(it.id))return true; /* foto şübhəsi: yalnız allergiyası olana */if(Array.isArray(it.alInf)&&it.alInf.length)return true;return UNV_RX.test(itemText(it));}
/* W4 (V3.1.235): plan və menyuda BİR bayraq — KAHI yeməyinin eyni adlı resepti («San Sebastian» ↔ «San Sebastian (dilim)») bayraqlıdırsa, yemək də bayraqlıdır */
let recFM=null,recFN=-1;const recFold=()=>{const R0=window.V3REC||(window.MK&&window.MK.REC)||{};const ks=Object.keys(R0);if(recFM&&recFN===ks.length)return recFM;recFM=new Map();recFN=ks.length;
 ks.forEach(k=>{const f=String(k).toLocaleLowerCase('az').replace(/[ıi̇]/g,'i').replace(/ə/g,'e').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,' ').trim();if(f&&!recFM.has(f))recFM.set(f,Object.assign({n:k},R0[k]));});return recFM;};
function unvItem(it){if(unvRaw(it))return true;if(!it||!it.id||!it.n)return false;try{const b=String(it.n).replace(/\s*\([^)]*\)\s*$/,'').toLocaleLowerCase('az').replace(/[ıi̇]/g,'i').replace(/ə/g,'e').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,' ').trim();
 const r=b&&recFold().get(b);return !!(r&&unvRaw(r));}catch(e){return false;}}
function unvParts(it){if(!it)return [];const o=[];(it.alInf||[]).forEach(x=>{if(x&&x[1])o.push(String(x[1]));});
 [it.d,it.sub,it.desc].forEach(s=>String(s||'').split(/[,;·]/).forEach(p=>{p=p.trim();if(p&&UNV_RX.test(p))o.push(p);}));
 (it.ing||[]).forEach(x=>{const n=ingN(x);if(UNV_RX.test(n))o.push(n);});if(!o.length&&UNV_RX.test(String(it.n||'')))o.push(String(it.n));
 const seen=new Set();return o.filter(x=>{const k=x.toLocaleLowerCase('az');if(seen.has(k))return false;seen.add(k);return true;}).slice(0,4);}
const REC0=()=>window.V3REC||M.REC||{};
const recItem=dish=>{const r=REC0()[dish];return r?Object.assign({n:dish},r):null;};
/* ad müqayisəsi yazılışdan asılı deyil (resept «Sirnik» ↔ KAHI «Sırnik», «İspanaqlı krep.» ↔ «İspanaqlı krep») */
const foldN=x=>String(x||'').toLocaleLowerCase('az').replace(/[ıi̇]/g,'i').replace(/ə/g,'e').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c').replace(/[^a-z0-9]+/g,' ').trim();
const byName=n=>{const L=M.ITEMS||[];const ex=L.find(it=>it&&it.n===n);if(ex)return ex;const f=foldN(n);return f?L.find(it=>it&&foldN(it.n)===f)||null:null;};
/* resept bayrağı: reseptin öz tərkibi VƏ YA eyni adlı KAHI yeməyi (məs. «Sırnik» resepti ↔ KAHI «Sırnik» — giləmeyvəli sous) */
const recU=dish=>{const r=recItem(dish);if(r&&unvItem(r))return true;const k=byName(dish);return !!(k&&unvItem(k));};
/* plan yeməyinin açdığı KAHI yeməyi (plan sətrindəki ad düyməsi ilə eyni: mid → yoxdursa «KAHI-da buna yaxın») */
function linkedOf(m){if(!m)return null;const it=m.mid&&M.BYID?M.BYID[m.mid]:null;if(it)return it;try{const kp=M.kahiOf&&M.kahiOf(m);if(kp&&kp.item)return kp.item;}catch(e){}return REC0()[m.dish]?null:byName(m.dish);}
function unvMeal(m){if(!m)return false;if(recU(m.dish))return true;const li=linkedOf(m);return !!(li&&unvItem(li));}
/* istifadəçinin allergenlərindən bu yeməyin tərkib məlumatında QEYD OLUNMAYANLAR (məlum allergen ⚠ ilə ayrıca göstərilir) */
function notListed(it){const pr=P();const al=(it&&it.al)||[];const C=window.MKCalc||{};
 const L=(pr.allergies||[]).filter(a=>!(C.conflicts?C.conflicts(al,[a]).length:al.includes(a))).map(x=>t(x));const n=String(pr.allergyNote||'').trim();if(n)L.push(n);return L;}
const neu=L=>t('Tərkib məlumatında')+' '+(L&&L.length?L.join(', '):t('allergenin'))+' '+t('qeyd olunmayıb — mətbəx tərəfindən təsdiqlənməyib. Əmin olmaq üçün KAHI-ya zəng et');
const CBTN=()=>`<button class="lnk z1c" data-act="z1call">${t('KAHI ilə əlaqə — zəng et')}</button>`;
/* əlaqə: cm-commerce-in əlaqə vərəqi (müştəri rejimi); yoxdursa (sahib rejimi, ?s231=0) — birbaşa zəng */
A.z1call=function(){if(typeof A.s231contact==='function')return A.s231contact.apply(this,arguments);/* köhnə A.support yalnız «[təsdiqlənməyib]» toast-u verir — birbaşa zəng daha faydalıdır */
 try{location.href='tel:+994502521040';}catch(e){}}; /* nömrə cm-commerce KAHI_CONTACT ilə eyni */
/* ── əsas sarğılar (render-dən ƏVVƏL): toqquşma = «uyğun» siyahılarından çıxır, menyu kartında ⚠ nişanı */
let ingWM=null,ingN0=0;const ingMap=()=>{const L=M.ITEMS||[];if(ingWM&&ingN0===L.length)return ingWM;ingWM=new WeakMap();ingN0=L.length;
 L.concat(Object.values(M.BYID||{})).forEach(it=>{if(it&&Array.isArray(it.ing))ingWM.set(it.ing,it);});return ingWM;};
if(typeof M.freeHit==='function'||M.freeHit==null){const oF=typeof M.freeHit==='function'?M.freeHit:null;
 M.freeHit=function(ings){const r=(oF?oF.apply(this,arguments):[])||[];try{if(ings&&typeof ings==='object'&&hasAl()){const it=ingMap().get(ings);if(it&&unvItem(it)&&r.indexOf(UNV_L)<0)return r.concat([UNV_L]);}}catch(e){}return r;};}
/* W2 (V3.1.235): «təsdiqlənməyib» bayrağı yalnız real yeməyə (id və ya ad) — LançBox hissə yoxlaması ({al,ing:[ad]}) bayrağı «allergen var» kimi göstərib bloklayırdı (R5-P2-02/03) */
if(typeof M.conflicts==='function'){const oC=M.conflicts;M.conflicts=function(it){const r=oC.apply(this,arguments)||[];try{if(it&&(it.id||it.n)&&hasAl()&&unvItem(it)&&r.indexOf(UNV_L)<0)return r.concat([UNV_L]);}catch(e){}return r;};}
(function cal(){const CAL=window.MKCalc;if(!CAL||CAL.__x21)return;CAL.__x21=1;CAL.__z1=1; /* cm-care X21 bloku eyni sarğını təkrar qurmur */
 const fI=(items,prof)=>hasAl(prof)&&Array.isArray(items)?items.filter(it=>!unvItem(it)):items;
 if(typeof CAL.okFor==='function'){const o=CAL.okFor;CAL.okFor=function(it,prof){const r=o.apply(this,arguments);if(!r)return r;try{if(hasAl(prof)&&unvItem(it))return false;/* V3.1.271 A3: pulsuz mətn allergiya + SensiTest — vahid risk funksiyası */if(M.F0&&M.F0.risk&&M.F0.risk(it,prof)==='known')return false;}catch(e){}return r;};}
 if(typeof CAL.nearestKahi==='function'){const o=CAL.nearestKahi;CAL.nearestKahi=function(m,items,prof,tol){return o.call(this,m,fI(items,prof),prof,tol);};}
 if(typeof CAL.kahiPath==='function'){const o=CAL.kahiPath;CAL.kahiPath=function(m,items,byId,prof){const r=o.call(this,m,fI(items,prof),byId,prof);
  /* V3.1.271 A2: dəqiq KAHI yeməyi də eyni süzgəcdən keçir (təsdiqlənməyib / məlum allergen → oxşar yeməyə düşür) */
  try{if(r&&r.type==='exact'&&!CAL.okFor(r.item,prof)){const m2=Object.assign({},m);delete m2.mid;return o.call(this,m2,fI(items,prof),byId,prof);}}catch(e){}return r;};}
 if(typeof CAL.swapOptions==='function'){const o=CAL.swapOptions;CAL.swapOptions=function(m,items,pd,rec,prof,n){if(!hasAl(prof))return o.apply(this,arguments);
  const R0=rec||{};return o.call(this,m,fI(items,prof),(pd||[]).filter(d=>!(d&&((R0[d.dish]&&unvItem(Object.assign({n:d.dish},R0[d.dish])))||recU(d.dish)))),rec,prof,n);};}
 if(typeof CAL.suggest==='function'){const o=CAL.suggest;CAL.suggest=function(items,prof){const a=[].slice.call(arguments);if(hasAl(prof)&&Array.isArray(items))a[0]=fI(items,prof);return o.apply(this,a);};}
})();
/* ── stil (rejimdən asılı deyil) */
const css=document.createElement('style');css.id='z1care';
css.textContent=`html.z1al .v141ok{display:none!important}
.z1n{display:block;margin:10px 0;padding:10px 12px;border-radius:16px;border-left:4px solid #B7791F;background:#FFF6E5;color:#22191D;font-size:14px;line-height:1.45}
.z1n b{display:block;margin-bottom:2px}.z1n small{display:block;font-size:13.5px;line-height:1.45}
.z1u{border-left-color:#B3261E;background:#FDECEA}
button.z1c{display:inline-flex;align-items:center;min-height:44px;padding:0;margin-top:2px;font-weight:700;color:#195435;background:none;border:0;font:inherit;font-weight:700;cursor:pointer;text-decoration:underline}
.z1b{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:999px;background:#FFF6E5;color:#7A4B00;font-size:12px;font-style:normal;font-weight:700;white-space:nowrap}
.w2sh{position:fixed;inset:0;z-index:9999;display:flex;align-items:flex-end;justify-content:center}.w2bd{position:absolute;inset:0;background:rgba(20,14,16,.45)}
.w2pn{position:relative;width:100%;max-width:520px;max-height:88%;overflow:auto;background:#fff;color:#22191D;border-radius:20px 20px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.18);font-size:15px;line-height:1.45}
.w2pn .h2{display:block;font-size:17px;margin-bottom:8px}.w2pn p{margin:8px 0}.w2l{margin:6px 0 4px;padding-left:18px}.w2l li{margin:4px 0}
.w2bt{display:flex;flex-direction:column;gap:8px;margin-top:12px}.w2bt .btn{min-height:48px}.w2bt .w2dg{color:#B3261E!important;border-color:#E8B4AF!important}
.w3tg{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;background:#fff;border:1px solid #E8E1D6;border-radius:16px;padding:10px 12px;margin:6px 0;font:inherit;color:inherit;min-height:48px;cursor:pointer}
.w3tg .bx{flex:none;width:22px;height:22px;border-radius:6px;border:2px solid #195435;display:grid;place-items:center;font-weight:700;color:#195435}.w3tg[aria-pressed="true"] .bx{background:#195435;color:#fff}
.w3tg .tx{display:flex;flex-direction:column;gap:2px}.w3tg small{font-size:13.5px;line-height:1.4;color:#5d5559}.w3tg.w3f small{color:#8A2A20}
.w1cb{display:flex;gap:10px;align-items:center;width:100%;text-align:left;margin-top:10px;padding:10px 12px;min-height:48px;border-radius:12px;border:2px solid #B3261E;background:#fff;color:#22191D;font:inherit;font-weight:700;cursor:pointer}
.w1cb .bx{flex:none;width:22px;height:22px;border-radius:6px;border:2px solid #B3261E;display:grid;place-items:center;color:#fff}.w1cb[aria-checked="true"] .bx{background:#B3261E}
.w4s{font-size:12.5px}`;
document.head.appendChild(css);
/* ── mətn əvəzləri (HTML çıxışında və DOM mətn düyünlərində eyni siyahı) */
function TX(){const L=alList();const N=neu(L);return [
 [/✓?\s*Qeyd etdiyin allergenlər yoxdur:?\s*[^<\n]*/g,N],
 [/Qeyd etdiyin allergen \(([^)]*)\) tərkib məlumatında yoxdur/g,(m0,a)=>neu([a])],
 [/kalori ö[ğy]ün hədəfinə yaxın · allergiya yoxlanıb/g,t('allergen tərkibi mətbəx tərəfindən təsdiqlənməyib — əmin olmaq üçün KAHI-ya zəng et')],
 [/ · allergiya yoxlanıb/g,''],[/allergiya yoxlanıb/g,t('allergen tərkibi təsdiqlənməyib')],[/SensiTest yoxlanıb/g,t('SensiTest nəzərə alınıb')],
 [/səbətdəki yeməklər profilinə görə yoxlanıb\.(?: Allergiyan ciddidirsə, sifarişdən əvvəl KAHI-ya zəng et\.)?/g,N],
 [/KAHI allergen yoxlaması: uyğundur/g,N],
 [/Allergiyama uyğun/g,t('Allergenim qeyd olunmayanlar')],
 [/allergiyana və seçiminə uyğun/g,t('allergenin qeyd olunmayan, seçiminə uyğun')],
 [/— allergiyana uyğun,/g,'— '+t('allergenin qeyd olunmayan')+','],
 [/Allergiyana uyğun bir KAHI yeməyi/g,t('Kaloriyə və zülala görə bir KAHI yeməyi — allergen tərkibini KAHI-dan soruş')],
 [/Allergiyana uyğun avtomatik əvəz/g,t('Allergenli yeməyin avtomatik əvəzi')],[/Allergiyaya uyğun əvəz/g,t('Allergenli yeməyin əvəzi')],
 [/Niyə sənə uyğundur/g,t('Niyə təklif edirik')],[/Sənə uyğun yeməklər/g,t('Kaloriyə görə seçimlər')], /* W4: #nutrition karuseli */
 [/Ən uyğun yığım seçildi/g,t('Standart yığım seçildi')],
 [/✓?\s*Profilində allergiya qeyd olunmayıb/g,N]];} /* yalnız pulsuz mətnli allergiya: «qeyd olunmayıb ✓» səhvdir */ /* LançBox: «ən uyğun» allergiyaya görə iddia kimi oxunur */
const TX0=[[/Tərkibdə allergen yoxdur/g,'Tərkibdə allergen qeyd olunmayıb (mətbəx təsdiqləməyib)'],[/✓ yemək uyğundur/g,'allergeni qeyd olunmayıb — mətbəx təsdiqləməyib']]; /* mətbəx/həkim ekranı — həmişə */
const applyTX=(s,L)=>{let o=s;L.forEach(([rx,to])=>{rx.lastIndex=0;if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,to);}});return o;};
/* «Allergen: Tərkib təsdiqlənməyib…» → «⚠ Tərkib təsdiqlənməyib…»; «Bu yeməkdə … allergen var: <b>…</b>» sətrində yalnız həqiqi allergen */
const X21FIX=[new RegExp('(⚠\\s*)?'+t('Allergen')+':\\s*'+UNV_L.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),'⚠ '+UNV_L];
function unvBox(it){const parts=unvParts(it);return `<section class="card z1n z1u cm232unc cm230keep" role="note"><b>⚠ ${t('Tərkib təsdiqlənməyib — KAHI-dan soruş')}</b><small>${t('Allergiyan')} (${E(notListed(it).join(', '))}) ${t('üçün bu yemək yoxlanmayıb')}. ${t('Bəzi tərkib hissələri')}${parts.length?' ('+E(parts.join(', '))+')':''} ${t('mətbəx tərəfindən hələ təsdiqlənməyib — allergen olub-olmadığı dəqiq deyil. Əmin olmaq üçün KAHI-ya zəng et.')}</small>${CBTN()}</section>`;}
const neuBox=it=>{const L=notListed(it);return L.length?`<section class="card z1n cm230keep" role="note"><small>ⓘ ${E(neu(L))}.</small>${CBTN()}</section>`:'';};
function mealPage(h,it){const nl0=notListed(it);const known=!nl0.length; /* bütün allergenləri tərkibdə yazılıb (⚠) — ikinci, ziddiyyətli sətir yox */
 const u=unvItem(it)&&!known;
 /* «Niyə sənə uyğundur» → «Niyə təklif edirik», allergen sətri çıxır (neytral qutu ayrıca); təsdiqlənməmiş yeməkdə qutu ümumiyyətlə yox */
 let at=-1;h=h.replace(/<section class="card flat why12">([\s\S]*?)<\/section>/,(m0,x,i)=>{at=i;if(u)return '';x=x.replace(/<li[^>]*>[^<]*(?:Qeyd etdiyin allergen|Tərkib məlumatında)[^<]*<\/li>/g,'').replace(/<svg[\s\S]*?<\/svg>/,'');
  return /<li/.test(x)?`<section class="card flat why12">${x}</section>`:'';});
 if(h.indexOf('z1n')<0){const box=u?(h.indexOf('cm232unc')<0?unvBox(it):''):neuBox(it);
  if(box){if(at>=0&&at<=h.length){const j=h.indexOf('</section>',at);const k=h.slice(at,at+40).indexOf('why12')>=0&&j>=0?j+10:at;h=h.slice(0,k)+box+h.slice(k);}
   else if(/<button class="btn o full fv12b"/.test(h))h=h.replace(/(<button class="btn o full fv12b")/,box+'$1');
   else if(/<section class="card flat"><b>[^<]*Allergenlər/.test(h))h=h.replace(/(<section class="card flat"><b>[^<]*Allergenlər)/,box+'$1');
   else{const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+box+h.slice(i+9):box+h;}}}
 if(u&&h.indexOf('cm232unc')>=0&&h.indexOf('z1c')<0)h=h.replace(/(<section class="card cm232unc[^"]*"[^>]*>[\s\S]*?)(<\/section>)/,(m0,a,z)=>/data-act="s231contact"/.test(a)?m0:a+CBTN()+z);
 h=h.replace(/<p class="note r">((?:(?!<\/p>)[\s\S])*?)<b>([^<]*)<\/b>((?:(?!<\/p>)[\s\S])*?)<\/p>/g,(m0,a,lst,z)=>{if(lst.indexOf(UNV_L)<0)return m0;const rest=lst.split(', ').filter(x=>x!==UNV_L&&x.trim());return rest.length?`<p class="note r">${a}<b>${rest.join(', ')}</b>${z}</p>`:'';});
 return h;}
/* plan sətri: bayraq sətrin açdığı yeməkdən; resept bayraqlıdır, açılan KAHI yeməyi isə başqa (bayraqsız) yeməkdirsə — ad düyməsi o yeməyə aparmır
   (aşağıdakı «KAHI-da buna yaxın yemək: …» keçidi qalır — fərqli yemək olduğu yazılıb) */
function planRows(h){if(h.indexOf('m313')<0&&h.indexOf('class="meal')<0)return h;const x=document.createElement('template');x.innerHTML=h;let ch=false;
 x.content.querySelectorAll('.meal').forEach(el=>{const dn=el.querySelector('.dname');const b=dn&&dn.querySelector('b');if(!b)return;const dish=b.textContent.trim();
  const go=dn.dataset&&dn.dataset.go||'';const mid=/^#nutrition-meal-/.test(go)?go.replace('#nutrition-meal-',''):'';const li=mid&&M.BYID?M.BYID[mid]:null;
  const r=recItem(dish);const uR=recU(dish);const uL=!!(li&&unvItem(li));
  const pill=el.querySelector('.un195');
  if(uR&&li&&!uL&&li.n!==dish&&dn.tagName==='BUTTON'){const sp=document.createElement('span');sp.className=dn.className+' z1nl';sp.innerHTML=dn.innerHTML;dn.replaceWith(sp);ch=true;}
  if((uR||uL)&&!pill){const s=document.createElement('small');s.className='pill w un195 cm233u';s.textContent=t('Tərkib təsdiqlənməyib — KAHI-dan soruş');const ps=unvParts(uL?li:(r&&unvItem(r)?r:byName(dish)));if(ps.length)s.title=ps.join(', ');
   const d2=el.querySelector('.dname');if(d2){d2.after(s);ch=true;}}
  el.querySelectorAll('small.why12l').forEach(w=>{const tx=w.textContent;if(!/Qeyd etdiyin allergen|Tərkib məlumatında/.test(tx))return;
   const rest=tx.split(' · ').map(s=>s.trim()).filter(s=>s&&!/Qeyd etdiyin allergen|Tərkib məlumatında|qeyd olunmayıb/.test(s));
   if(rest.length){const sv0=w.querySelector('svg');w.textContent=' '+rest.join(' · ');if(sv0)w.prepend(sv0);}else w.remove();ch=true;});});
 if(!ch)return h;const dv=document.createElement('div');dv.appendChild(x.content);return dv.innerHTML;}
function planNote(h){if(h.indexOf('z1pn')>=0)return h;
 const n=`<section class="card z1n z1pn cm230keep" role="note"><small>⚠ ${t('Allergiyan')}: <b style="display:inline">${E(alList().join(', '))}</b>. ${t('Menyu tərkibləri mətbəx tərəfindən təsdiqlənməyib. «Tərkib təsdiqlənməyib» nişanlı yeməklərdə sous və ya başqa tərkib hissəsi açıq deyil — belə yeməklər sifarişə avtomatik daxil edilmir. Əmin olmaq üçün KAHI-ya zəng et.')}</small>${CBTN()}</section>`;
 const i=h.indexOf('</header>');return i>=0?h.slice(0,i+9)+n+h.slice(i+9):n+h;}
/* «Bu günü sifariş et» xülasəsi: təsdiqlənməmiş yeməklər adları ilə (sifarişə daxil edilmir) */
function dayOrder(h){return h.replace(/(<section class="card oc42">[\s\S]*?)(<button class="btn full[^"]*" data-act="pv42day" data-v="(\d)")/,(m0,a,btn,d)=>{if(a.indexOf('z1oc')>=0)return m0;
 let ms=[];try{ms=(M.dayMeals(+d)||[]).filter(unvMeal);}catch(e){}if(!ms.length)return m0;
 return a+`<p class="note w z1oc cm230keep">⚠ ${t('Tərkibi təsdiqlənməmiş yeməklər sifarişdə öncədən seçilmir')}: <b>${E([...new Set(ms.map(m=>m.dish))].join(', '))}</b>. ${t('Əmin olmaq üçün KAHI-ya zəng et.')}</p>`+btn;});}
function checkoutNote(h){if(h.indexOf('w1ck')>=0)return h;const kn=w1Info();if(kn.length)return w1Note(h,kn);if(h.indexOf('cm232alg')>=0||h.indexOf('z1ck')>=0)return h;let cart=[];try{cart=(M.ST.cart||[]);}catch(e){}if(!cart.length)return h;
 const un=[...new Set(cart.map(c=>M.BYID&&M.BYID[c.id]).filter(it=>it&&unvItem(it)).map(it=>it.n))];const al=alList();
 const n=un.length?`<p class="note w cm232alg z1ck cm230keep">⚠ ${t('Allergiyan')}: <b>${E(al.join(', '))}</b>. ${t('Bu yeməklərin tərkibi mətbəx tərəfindən təsdiqlənməyib')}: <b>${E(un.join(', '))}</b> — ${t('allergen olub-olmadığı dəqiq deyil. Sifarişdən əvvəl KAHI-ya zəng et və ya səbətdən çıxar.')}</p>${CBTN()}`
  :`<p class="note cm232alg z1ck cm230keep">${t('Allergiyan')}: <b>${E(al.join(', '))}</b>. ${E(neu(al))}.</p>${CBTN()}`;
 const i=h.search(/<button class="btn full[^"]*" data-act="order"/);return i>=0?h.slice(0,i)+n+h.slice(i):h;}
function swapNote(h){if(h.indexOf('z1sw')>=0)return h;const n=`<p class="note z1n z1sw cm230keep">${t('Allergiyan')}: <b style="display:inline">${E(alList().join(', '))}</b>. ${t('Tərkibi təsdiqlənməmiş yeməklər (sous, marinad, granola, şokolad…) bu siyahıda yoxdur, qalanların da tərkibi mətbəx tərəfindən təsdiqlənməyib. Əmin olmaq üçün KAHI-ya zəng et.')}</p>`;
 const i=h.indexOf('</header>');return i>=0?h.slice(0,i+9)+n+h.slice(i+9):n+h;}
/* ── ən xarici route sarğısı: faylın sonunda çağırılır (M.Z1.wrapRoutes) — bütün qatlardan SONRA */
function out(k,h,b,c){h=applyTX(h,TX0);
 if(k==='nutrition'&&b==='meal')h=h.replace(/(<section class="card flat gp22s">[\s\S]*?)<\/section>/,m0=>m0.replace(/<span class="tbd">\[?təsdiqlənməyib\]?<\/span>/g,`<span class="pill w w4s">${t('təsdiqlənməyib')}</span>`)); /* W4: boş span-lar (müştəri rejimində .tbd gizlidir) */
 if(!hasAl())return h;const hs=H();
 if(k==='nutrition'&&b==='meal')h=h.replace(/(<section class="card flat gp22s">[\s\S]*?)<span class="pill ok">✓ uyğundur<\/span>/,`$1<span class="muted">${t('hesablanıb')}</span>`); /* W4: allergiyalıya «✓ uyğundur» nişanı yox */
 if((k==='checkout'||(k==='nutrition'&&(b==='cart'||hs==='#nutrition-cart')))&&h.indexOf('k222c')>=0)h=k222fix(h,k==='checkout');
 if(k==='nutrition'&&b==='meal'&&M.BYID&&M.BYID[c])h=mealPage(h,M.BYID[c]);
 if(k==='nutrition'&&(b==='plan'||hs==='#nutrition-plan')&&h.indexOf('pday')>=0){h=planRows(h);h=planNote(h);h=dayOrder(h);}
 else if(h.indexOf('class="meal')>=0)h=planRows(h);
 if(k==='nutrition'&&(b==='swap'||/^#nutrition-swap/.test(hs)))h=swapNote(h);
 if(k==='checkout')h=checkoutNote(h);
 if(k==='lunchbox'&&h.indexOf('z1lb')<0)h=h.replace(/(<small class="muted k222a">[\s\S]*?<\/small>)/,`$1<p class="note z1n z1lb cm230keep">ⓘ ${t('Lanç hissələrinin tərkibi mətbəx tərəfindən təsdiqlənməyib — ⚠ yazılmayan hissədə də allergen ola bilər. Əmin olmaq üçün KAHI-ya zəng et')}.</p>${CBTN()}`); /* LançBox (bağlı/əvvəlcədən sifariş də) */
 if(h.indexOf(UNV_L)>=0)h=applyTX(h,[X21FIX]);
 h=h.replace(/(<p class="v141w">)\s*<svg[\s\S]*?<\/svg>/g,'$1').replace(/(<div class="k34sh"><h2[^>]*>)\s*Sənə uyğun\s*(<\/h2>)/g,'$1'+t('Kaloriyə görə seçimlər')+'$2'); /* «Sənə uyğun · allergiya yoxlanıb» → «· kaloriyə görə» */
 h=h.replace(/(<p class="v141w"[^>]*>)([^<]*)(<\/p>)/g,(m0,a,x,z)=>/təsdiqlənməyib/.test(x)?m0:a+x.replace(/kalori ö[ğy]ün hədəfinə yaxın/,t('allergen tərkibi mətbəx tərəfindən təsdiqlənməyib — əmin olmaq üçün KAHI-ya zəng et'))+(/təsdiqlənməyib/.test(x.replace(/kalori ö[ğy]ün hədəfinə yaxın/,'təsdiqlənməyib'))?'':' · '+t('allergen tərkibi mətbəx tərəfindən təsdiqlənməyib'))+z);
 return applyTX(h,TX());}
let wrapped=false;
function wrapRoutes(){if(wrapped)return;wrapped=true;Object.keys(R).forEach(k=>{const o=R[k];if(typeof o!=='function')return;
 R[k]=function(b,c){const r=o.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;let h=r[1];try{h=out(k,h,b,c);}catch(e){console.error('z1',e);}return h===r[1]?r:[r[0],h];};});}
/* ── DOM keçidi: sonradan çəkilən hissələr (AI «Mənə yemək təklif et» kartı, vərəqlər və s.) — BİR MutationObserver (#view); cm-care UI bloku da buna qoşulur */
const hooks=[];
function dom(){try{cartDiff();}catch(e){console.error('w2 diff',e);}const v=document.getElementById('view');const on=hasAl();document.documentElement.classList.toggle('z1al',on);if(!v)return;
 const L=on?TX0.concat(TX()):TX0;const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;const ns=[];while((n=tw.nextNode()))ns.push(n);
 ns.forEach(nd=>{const s=nd.nodeValue;if(!s||!s.trim())return;const pe=nd.parentElement;if(!pe||/^(TEXTAREA|SCRIPT|STYLE|OPTION)$/.test(pe.tagName))return;const o=applyTX(s,L);if(o!==s)nd.nodeValue=o;});
 if(!on)return;
 /* neytral cümlənin yanında əlaqə düyməsi (düymə içində deyilsə; bir blokda bir dəfə) */
 v.querySelectorAll('p,li,small,div.kact-ok').forEach(e=>{if(e.children.length>3||e.closest('button,a,.why12l,.z1n,[data-act]'))return;if(e.textContent.indexOf('Əmin olmaq üçün KAHI-ya zəng et')<0)return;
  const blk=e.closest('section,.card,li')||e.parentElement;if(!blk||blk.querySelector('.z1c'))return;const d=document.createElement('template');d.innerHTML=CBTN();e.after(d.content);});}
let q=false,qt=0;
function run(){q=false;clearTimeout(qt);try{dom();}catch(e){console.error('z1 dom',e);}hooks.forEach(f=>{try{f();}catch(e){console.error('z1 hook',e);}});}
const sched=()=>{if(q)return;q=true;let done=false;const go=()=>{if(done)return;done=true;run();};try{requestAnimationFrame(go);}catch(e){}qt=setTimeout(go,40);};
const mo=new MutationObserver(sched);
const start=()=>{const v=document.getElementById('view');if(v)mo.observe(v,{childList:true,subtree:true,characterData:false});sched();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.addEventListener('hashchange',sched);
/* ═════ W1/W2/W3 (V3.1.235) · MƏLUM allergen = yeməyin allergen siyahısında (və ya tərkibində pulsuz mətnli allergiya) istifadəçinin allergeni var.
   W2: belə yemək HƏR YERDƏN (yemək səhifəsi, menyu «+», plan, LançBox, AI, təkrar sifariş, paket) səbətə yalnız açıq təsdiqlə düşür:
       M.addCart sarğısı (render-dən əvvəl) + səbət fərqi (birbaşa cart.push edən yollar üçün, eyni MutationObserver-də). Təsdiq səbətdəki yemək üçündür;
       yemək səbətdən çıxanda təsdiq də silinir. Təsdiqlənməmiş (sous/granola…) yeməklər BLOKLANMIR — yalnız neytral qeyd.
   W1: checkout-da məlum allergen varsa neytral «qeyd olunmayıb» sətri yoxdur; «Ödə» yalnız «yenə də sifariş edirəm» təsdiqindən sonra.
   W3: plan toplu pəncərəsi — təsdiqlənməmiş və allergenli yeməklər öncədən seçilmir, səbəb düz yazılır; başlıqda sifarişin tarixi. */
function knownOf(it){if(!it||!hasAl())return [];const pr=P();const al=it.al||[];const C=window.MKCalc||{};const o=[];
 (pr.allergies||[]).forEach(a=>{let hit=false;try{hit=C.conflicts?C.conflicts(al,[a]).length>0:al.includes(a);}catch(e){hit=al.includes(a);}if(hit)o.push(t(a));});
 try{(M.conflicts(it)||[]).forEach(x=>{const m=/^Allergiya:\s*(.+)$/.exec(String(x));if(m&&o.indexOf(m[1])<0)o.push(m[1]);});}catch(e){}return o;}
const w2ok=()=>{const s=M.ST;s.ui=s.ui||{};return s.ui.w2ok=s.ui.w2ok||{};};
const inCart=id=>((M.ST||{}).cart||[]).some(c=>c&&c.id===id&&c.q>0);
let w2busy=false,w2tm=0,w2add=null,lastC=null;const W2=[];
/* V3.1.274 A9 (SF-09): tərkibi təsdiqlənməmiş adi yemək də (LançBox kimi) təsdiqsiz səbətə düşmür; ?s271=0 — köhnə */
const A9=true;/* V3.1.276: təhlükəsizlik söndürücüdən asılı deyil */
const unvOnly=it=>A9&&!/^LB-/.test(String(it.id||''))&&!it.lb&&!knownOf(it).length&&(()=>{try{return !!(M.Z1&&M.Z1.unvItem&&M.Z1.unvItem(it));}catch(e){return false;}})();
function w2need(id){if(w2busy||!hasAl())return false;const it=M.BYID&&M.BYID[id];if(!it)return false;if(knownOf(it).length>0)return true; /* V3.1.277 sahib qərarı A: məlum allergen — sərt blok, köhnə təsdiq (w2ok) keçmir */
 if(w2ok()[id])return false;return unvOnly(it);}
function w2queue(id,q){const x=W2.find(z=>z.id===id);if(x)x.q+=q;else W2.push({id,q});clearTimeout(w2tm);w2tm=setTimeout(w2sheet,0);}
if(typeof M.addCart==='function'&&!M.addCart.__w2){const oA=M.addCart;w2add=oA;
 M.addCart=function(id,q){try{if(+q>0&&!inCart(id)&&w2need(id)){w2queue(id,+q);return;}}catch(e){console.error('w2',e);}return oA.apply(this,arguments);};M.addCart.__w2=1;}
const cartMap=()=>{const o={};((M.ST||{}).cart||[]).forEach(c=>{if(c&&c.q>0)o[c.id]=(o[c.id]||0)+c.q;});return o;};
/* birbaşa cart.push edən yollar (təkrar sifariş, plan günü, köhnə modullar): yeni məlum allergenli sətir səbətdən götürülür və təsdiq soruşulur */
function cartDiff(){let cur=cartMap();
 if(lastC&&hasAl()&&!w2busy){const neu2=Object.keys(cur).filter(id=>!lastC[id]&&w2need(id));
  if(neu2.length){M.ST.cart=(M.ST.cart||[]).filter(c=>!(c&&neu2.includes(c.id)));neu2.forEach(id=>w2queue(id,cur[id]));M.save();lastC=cartMap();try{M.render(true);}catch(e){}return;}}
 const ok=(M.ST&&M.ST.ui&&M.ST.ui.w2ok)||null;if(ok)Object.keys(ok).forEach(id=>{if(!cur[id])delete ok[id];});
 lastC=cur;}
/* öz pəncərəmiz (#view-dan kənarda, hashchange onu bağlamır — çağıran səbətə keçsə də görünür) */
function zClose(){document.querySelectorAll('.w2sh').forEach(x=>x.remove());}
function zSheet(html,btns,lbl){zClose();const w=document.createElement('div');w.className='w2sh cm230keep';
 w.innerHTML=`<div class="w2bd"></div><div class="w2pn" role="alertdialog" aria-modal="true" aria-label="${E(lbl||'')}">${html}<div class="w2bt"></div></div>`;const bt=w.querySelector('.w2bt');
 (btns||[]).forEach(([l,fn,k])=>{const b=document.createElement('button');b.type='button';b.className='btn full'+(k==='pri'?'':k==='danger'?' o w2dg':' o');b.textContent=l;
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const keep=fn&&fn(w)===false;if(!keep)zClose();});bt.appendChild(b);});
 const esc=btns&&btns.find(x=>x[2]==='esc');
 w.querySelector('.w2bd').addEventListener('click',()=>{zClose();if(esc&&esc[1])esc[1](w);});
 w.addEventListener('keydown',e=>{if(e.key==='Escape'){zClose();if(esc&&esc[1])esc[1](w);}});
 document.body.appendChild(w);setTimeout(()=>{const f=w.querySelector('.w2bt button');if(f)f.focus();},30);return w;}
/* foto şübhəsi: müştərinin allergeni ilə üst-üstə düşürsə — adı ilə; yoxsa köhnə ümumi cümlə */
const unvLi=it=>{const d=PH.of(it.id,P());return `<li><b>${E(it.n)}</b> — ${d.length?d.map(x=>`<b>${E(t(x.a))}</b>: <span>${E(t(x.msg))}</span>`).join('<br>'):t('sous və ya qarışıq tərkib mətbəxdə yoxlanmayıb')}</li>`;};
function w2sheet(){if(!W2.length)return;const L=W2.splice(0).filter(x=>M.BYID&&M.BYID[x.id]);if(!L.length)return;
 if(L.every(x=>unvOnly(M.BYID[x.id]))){const nm0=L.map(x=>M.BYID[x.id].n).join(', ');const dA=[...new Set([].concat(...L.map(x=>PH.of(x.id,P()).map(d=>d.a))))];
  /* çağıran artıq «səbətə əlavə olundu» yazıb — yemək isə hələ təsdiq gözləyir */
  if(M.toast)M.toast(`${nm0} — ${t('hələ səbətə əlavə olunmayıb: əvvəl təsdiqlə')}`);
  zSheet(`<b class="h2">⚠ ${dA.length?`<span>${t('Bu yeməkdə allergenin ola bilər')}</span>: <span>${E(dA.map(x=>t(x)).join(', '))}</span>`:t('Tərkib hələ təsdiqlənməyib')}</b><ul class="w2l">${L.map(x=>unvLi(M.BYID[x.id])).join('')}</ul>
   <p>${t('Profilində allergiya qeyd olunub. Bu yeməkdə sənin allergenin ola bilər — əmin deyilsənsə, KAHI-ya zəng et.')}</p>`,
   [[t('Əlavə etmə'),()=>{if(M.toast)M.toast(t('Səbətə əlavə olunmadı — başqa yemək seç'));},'pri'],
    [t('Bilirəm, yenə də əlavə et'),()=>{w2busy=true;try{L.forEach(x=>{w2ok()[x.id]=1;(w2add||M.addCart)(x.id,x.q);});}finally{w2busy=false;}
      M.save();lastC=cartMap();try{M.render(true);}catch(e){}if(M.toast)M.toast(`${nm0} — ${t('səbətə əlavə olundu')}`);},'o'],
    [t('KAHI ilə əlaqə — zəng et'),()=>{A.z1call();},'o'],[t('Bağla'),()=>{if(M.toast)M.toast(t('Səbətə əlavə olunmadı — başqa yemək seç'));},'esc']],t('Tərkib xəbərdarlığı'));
  return;}
 const rows=L.map(x=>({x,it:M.BYID[x.id],k:knownOf(M.BYID[x.id])}));const allK=[...new Set([].concat(...rows.map(r=>r.k)))];const nm=rows.map(r=>r.it.n).join(', ');
 if(M.toast)M.toast(`⚠ ${nm} — ${t('səbətə əlavə olunmadı: tərkibində allergenin var')}`);
 zSheet(`<b class="h2">⚠ ${t('Bu yeməkdə allergenin var')}: ${E(allK.join(', '))}</b>
  <ul class="w2l">${rows.map(r=>!r.k.length?unvLi(r.it):`<li><b>${E(r.it.n)}</b> — ${t('tərkib məlumatında')} <b>${E(r.k.join(', '))}</b> ${t('qeyd olunub')}</li>`).join('')}</ul>
  <p>${t('Profilində bu allergiya qeyd olunub — təhlükəsizliyin üçün bu yemək səbətə əlavə olunmur. Başqa yemək seç; sualın varsa, KAHI-ya zəng et.')}</p>`,
  [[t('Başqa yemək seç'),()=>{if(M.toast)M.toast(t('Səbətə əlavə olunmadı — başqa yemək seç'));},'pri'],
   [t('KAHI ilə əlaqə — zəng et'),()=>{A.z1call();},'o'],[t('Bağla'),()=>{if(M.toast)M.toast(t('Səbətə əlavə olunmadı — başqa yemək seç'));},'esc']],t('Allergen xəbərdarlığı'));}
/* W1 · checkout */
function w1Info(){const L=[];((M.ST||{}).cart||[]).forEach(c=>{const it=c&&M.BYID&&M.BYID[c.id];if(!it||!(c.q>0))return;const k=knownOf(it);if(k.length)L.push({id:c.id,n:it.n,k});});return L;}
const w1sig=L=>L.map(x=>x.id+':'+x.k.join('/')).sort().join(',');
const w1ok=()=>!w1Info().length; /* V3.1.277 (A): məlum allergenli sifariş təsdiqlə keçmir — yemək səbətdən çıxarılmalıdır */
function w1Note(h,kn){h=h.replace(/<p class="note[^"]*cm232alg[^"]*">[\s\S]*?<\/p>(?:<button class="lnk z1c"[^>]*>[^<]*<\/button>)?/g,''); /* X20 neytral sətri — məlum allergenlə ziddiyyət */
 const allK=[...new Set([].concat(...kn.map(x=>x.k)))];const ok=w1ok();
 const un=[...new Set(((M.ST||{}).cart||[]).map(c=>M.BYID&&M.BYID[c.id]).filter(it=>it&&!knownOf(it).length&&unvItem(it)).map(it=>it.n))];
 const n=`<section class="card z1n z1u w1ck cm232alg z1ck cm230keep" role="alert"><b>⚠ ${t('Bu sifarişdə allergenin var')}: ${E(allK.join(', '))}</b>
  <small>${kn.map(x=>`<b style="display:inline">${E(x.n)}</b> — ${E(x.k.join(', '))}`).join('; ')}. ${t('Allergen siyahısı menyu məlumatındandır; çarpaz təmas istisna edilmir.')}${un.length?' '+t('Tərkibi təsdiqlənməmiş')+': '+E(un.join(', '))+'.':''}</small>
  <p class="cm231fe" id="w1err" role="alert"><b>${t('Sifarişi tamamlamaq üçün bu yeməyi səbətdən çıxar.')}</b> ${t('Profilindəki allergiyaya görə KAHI bu yeməyi sənə göndərmir.')}</p>${CBTN()}</section>`;
 const i=h.search(/<button class="btn full[^"]*" data-act="order"/);if(i<0)return n+h;h=h.slice(0,i)+n+h.slice(i);
 if(!ok)h=h.replace(/<button class="btn full([^"]*)" data-act="order"/,(m0,c)=>`<button class="btn full${c.indexOf('cm231off')>=0?c:c+' cm231off'}" aria-disabled="true" data-act="order"`);return h;}
const W1E={on:false}; /* F2 (V3.1.239, M09): «Ödə» bloklananda qutunun altında görünən xəta (səssiz blok yox) */
window.addEventListener('hashchange',()=>{W1E.on=false;});
A.w1ok=()=>{W1E.on=false;const L=w1Info();const u=M.ST.ui=M.ST.ui||{};if(u.w1ok===w1sig(L))delete u.w1ok;else u.w1ok=w1sig(L);M.save();M.render(true);
 setTimeout(()=>{const b=document.querySelector('#view .w1cb');if(b)try{b.focus();}catch(e){}},60);};
if(typeof A.order==='function'){const oO=A.order;A.order=function(){if(hasAl()&&!w1ok()){W1E.on=true;if(M.render)M.render(true);if(M.toast)M.toast(t('Allergenli yeməyi səbətdən çıxar'));
  setTimeout(()=>{const b=document.querySelector('#view .w1ck');if(b)try{b.scrollIntoView({block:'center'});const c=b.querySelector('.w1cb');if(c)c.focus({preventScroll:true});}catch(e){}},60);return;}return oO.apply(this,arguments);};}
/* V3222 «Səbətdə profilindəki allergen var» blokunda yalnız MƏLUM allergen; təsdiqlənməmiş yeməklər ayrıca neytral sətirdə (checkout-da z1ck-də) */
function k222fix(h,ck){return h.replace(/<section class="card k222c" role="alert">([\s\S]*?)<\/section>/,(m0,x)=>{const un=[];
 x=x.replace(/<li><b>([^<]*)<\/b> — ([^<]*)<\/li>/g,(l,n,lst)=>{const a=lst.split(', ');const r=a.filter(s=>s&&s!==UNV_L);if(r.length===a.length)return l;un.push(n);return r.length?`<li><b>${n}</b> — ${r.join(', ')}</li>`:'';});
 const unP=un.length&&!ck?`<p class="note w z1n z1u cm230keep">⚠ ${t('Tərkibi təsdiqlənməmiş')}: <b>${un.join(', ')}</b> — ${t('allergen olub-olmadığı dəqiq deyil. Əmin olmaq üçün KAHI-ya zəng et')}.</p>`:'';
 return (/<li>/.test(x)?`<section class="card k222c" role="alert">${x}</section>`:'')+unP;});}
/* W3 · plan günü → səbət */
const MON3=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
function dayLbl(ds){if(!ds||!/^\d{4}-\d\d-\d\d$/.test(ds))return '';let td='',tm='';try{td=M.TODAY();tm=M.addDays(td,1);}catch(e){}
 const [y,mo,d]=ds.split('-');const s=(+d)+' '+t(MON3[(+mo)-1]||'');return ds===td?t('Bu gün')+', '+s:ds===tm?t('Sabah')+', '+s:s;}
function retitle(lbl){if(!lbl)return;setTimeout(()=>{document.querySelectorAll('.s231sh .s231pn b.h2').forEach(b=>{if(/Bu günün yeməklərini/.test(b.textContent))b.textContent=lbl+' — '+t('yeməkləri səbətə at');});},0);}
if(typeof A.pv42day==='function'){const oPd=A.pv42day;A.pv42day=function(a,v){const lbl=dayLbl(a&&a.dataset&&a.dataset.s234);
 if(!hasAl()){const r=oPd.apply(this,arguments);retitle(lbl);return r;}
 const d=+v||(M.todayDow?M.todayDow():1);const L=[];try{(M.dayMeals(d)||[]).forEach((m,i)=>{let kp=null;try{kp=M.kahiOf(m);}catch(e){}if(kp&&kp.item&&M.BYID&&M.BYID[kp.item.id])L.push({m,key:m.key||d+':'+i,it:kp.item,ex:kp.type==='exact'});});}catch(e){}
 const fl=x=>knownOf(x.it).length?'k':(unvItem(x.it)||(x.ex&&unvMeal(x.m)))?'u':'';
 if(!L.length||!L.some(fl)){const r=oPd.apply(this,arguments);retitle(lbl);return r;}
 const rows=L.map((x,i)=>{const f=fl(x);const kk=knownOf(x.it);const why=f==='k'?`⚠ ${t('Tərkibində')} ${E(kk.join(', '))} ${t('var — öncədən seçilməyib')}`:f==='u'?`⚠ ${t('Tərkib təsdiqlənməyib — KAHI-dan soruş')} · ${t('öncədən seçilməyib')}`
   :x.ex?`${E(t(x.m.slot||''))} · ${x.it.kcal} ${t('kkal')}`:`${t('Planda')}: «${E(x.m.dish)}» — ${t('KAHI-da eyni adla yoxdur, bu oxşarıdır')} · ${x.it.kcal} ${t('kkal')}`;
  return `<button type="button" class="w3tg${f?' w3f':''}" data-i="${i}" aria-pressed="${!f}"><span class="bx" aria-hidden="true">${f?'':'✓'}</span><span class="tx"><b>${E(x.it.n)}</b><small>${why}</small></span></button>`;}).join('');
 const w=zSheet(`<b class="h2">${E(lbl||t('Plan günü'))} — ${t('yeməkləri səbətə at')}</b><p>${t('Allergiyan var: allergenli və tərkibi təsdiqlənməmiş yeməklər öncədən seçilmir. İstəsən işarələ.')}</p>${rows}`,
  [[t('Seçilənləri səbətə at'),sh=>{const sel=L.filter((x,i)=>{const b=sh.querySelector(`.w3tg[data-i="${i}"]`);return b&&b.getAttribute('aria-pressed')==='true';});
    if(!sel.length){if(M.toast)M.toast(t('Heç nə seçilməyib'));return false;}
    const need={};sel.forEach(x=>{need[x.it.id]=(need[x.it.id]||0)+1;});let added=0;const gate=[];
    Object.keys(need).forEach(id=>{if(!inCart(id)&&w2need(id)){gate.push([id,need[id]]);return;}const C=M.ST.cart=M.ST.cart||[];const c=C.find(y=>y.id===id);if(c){if(c.q<need[id]){added+=need[id]-c.q;c.q=need[id];}}else{C.push({id,q:need[id]});added+=need[id];}});
    M.ST.choice=M.ST.choice||{};sel.forEach(x=>{if(!gate.some(g=>g[0]===x.it.id))M.ST.choice[x.key]='kahi';});lastC=cartMap();M.save();
    if(M.toast)M.toast(added?`${added} ${t('yemək səbətdə')}${lbl?' — '+lbl:''}`:t('Seçilən yeməklər artıq səbətdədir'));
    if(M.go)M.go('#nutrition-cart');else M.render(true);if(gate.length)setTimeout(()=>{gate.forEach(([id,q])=>w2queue(id,q));},80);},'pri'],[t('Bağla'),null,'o']],t('Plan yeməkləri'));
 w.querySelectorAll('.w3tg').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.querySelector('.bx').textContent=on?'✓':'';}));};}
M.Z1={unvItem,unvParts,unvMeal,linkedOf,hasAl,alList,notListed,neu,UNV_L,UNV_RX,wrapRoutes,onMut:f=>{if(typeof f==='function')hooks.push(f);},CBTN,knownOf,w1Info,w1ok,zSheet};
})();
(function(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
let own=false;try{own=localStorage.getItem('kahi_sahib')==='1';}catch(e){}
if(own||/[?&]s231=0\b/.test(qs())||/[?&]s230=0\b/.test(qs())){ /* söndürülüb: F16-nın öz əvəzləri plandan götürülür (yalnız bu qaydanın yazdıqları; qeydlər qalır, yenidən açılanda qayda özü qurur) */
 try{const s=M.ST,mk=s&&s.cm231f16;if(mk&&s.swaps){let ch=false;Object.keys(mk).forEach(k=>{if(mk[k]===1&&s.swaps[k]){delete s.swaps[k];ch=true;}});if(ch)M.save();}}catch(e){}return;}
const {t,E,sv}=M;const R=M.ROUTES,A=M.ACT;const S=()=>M.ST;
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const P=()=>S().profile||{};
const LEG=()=>M.LEGAL||{};
const H=()=>(location.hash||'#home').split('?')[0];
const RX=/^(10|50|51|55|60|70|77|99)\d{7}$/;
const digs=v=>String(v||'').replace(/\D/g,'').replace(/^994/,'');
const fmtPh=v=>{const d=digs(v);return d.length===9?d.slice(0,2)+' '+d.slice(2,5)+' '+d.slice(5,7)+' '+d.slice(7):d;};
const MON=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const fd=k=>{const d=k?new Date(k+'T12:00:00'):null;return d&&!isNaN(d)?d.getDate()+' '+MON[d.getMonth()]:'';};
const hasPlan=()=>{try{return !!(P().setup&&M.goal());}catch(e){return false;}};
const raf=fn=>{let done=false;const go=()=>{if(done)return;done=true;fn();};requestAnimationFrame(go);setTimeout(go,60);};
const scrollEl=sel=>raf(()=>{const e=document.querySelector(sel);if(e){e.scrollIntoView({behavior:'smooth',block:'center'});const f=e.matches('input,textarea')?e:e.querySelector&&e.querySelector('input,textarea');if(f)try{f.focus({preventScroll:true});}catch(x){}}});
const wrapR=(k,fn)=>{const o=R[k];if(typeof o!=='function')return;R[k]=function(b,c){const r=o.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;const h=fn(r[1],b,c,r[0]);return h===r[1]?r:[r[0],h];};};
const wrapA=(k,fn)=>{const o=A[k];if(typeof o!=='function')return;A[k]=function(){return fn.call(this,o,arguments);};};
const UIC=['<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.4 4.2-6.5 8-6.5s7 2.1 8 6.5"/></svg>'].join('');

/* ═════ Stil (yalnız html.cm230 — müştəri rejimi) */
const css=document.createElement('style');css.id='cm231care';
css.textContent=`
html.cm230 #tabs>:not(.cm230t){visibility:hidden!important}
html.cm230 #tabs .cm230t>span:not(.bd){font-size:13px!important;line-height:1.2;letter-spacing:-.01em}
html.cm230 .ai196,html.cm230 .av196{position:relative;overflow:visible!important}
html.cm230 .ai196::after,html.cm230 .av196::after{position:absolute;top:calc(100% + 2px);left:50%;transform:translateX(-50%);font-size:11px;font-weight:600;line-height:1;color:#5d5559;white-space:nowrap;pointer-events:none;letter-spacing:0}
html.cm230 .ai196::after{content:"AI Asistan"}html.cm230 .av196::after{content:"Profil"}
html.cm230 .chk.wide,html.cm230 label.chkl{display:flex;align-items:center;gap:12px;min-height:48px;padding:10px 6px;box-sizing:border-box;cursor:pointer;width:100%;text-align:left}
html.cm230 .chk.wide>.bx{width:24px;height:24px;min-width:24px;flex:none}
html.cm230 label.chkl input[type=checkbox]{width:24px;height:24px;min-width:24px;flex:none;margin:0}
html.cm230 label.chkl>span,html.cm230 .chk.wide .grow{font-size:14px;line-height:1.4}
html.cm230 .cm231off{opacity:.45;filter:saturate(.5)}
html.cm230 .cm231err,html.cm230 .cm231fe{display:block;color:#B3261E;font-size:13px;font-weight:600;line-height:1.35;margin:6px 0 0}
html.cm230 [aria-invalid="true"]{border-color:#B3261E!important;box-shadow:0 0 0 1px #B3261E inset}
html.cm230 .chk.wide[aria-invalid="true"]{border-radius:12px;box-shadow:0 0 0 2px #B3261E}
.cm231hok{display:flex;gap:12px;align-items:center;min-height:44px}.cm231hok .bx{width:24px;height:24px;border-radius:6px;background:#195435;color:#fff;display:grid;place-items:center;flex:none}
html.cm230 .v105rs,html.cm230 .v105sm,html.cm230 details.q48.v68n,html.cm230 .c62of{display:none!important}
.se326g{gap:8px!important}
.se326i{display:flex;gap:12px;align-items:flex-start;padding:12px;border:1px solid #E8DFD4;border-radius:16px;background:#fff}
.se326m{flex:0 0 52px;height:52px;border-radius:12px;background:#F6E6DA;color:#A4502A;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.se326m b{font-size:1.375rem;font-weight:800}.se326m small{font-size:.6875rem;font-weight:700;margin-top:2px;color:#A4502A}
.se326t{flex:1;min-width:0;display:flex;flex-direction:column;gap:4px}
.se326t>b{font-size:1.0625rem;color:#22191D}.se326t>small{font-size:.8125rem;color:#62575B}
.se326p{display:block;height:6px;border-radius:999px;background:#F3EDE4;overflow:hidden;margin-top:2px}.se326p>i{display:block;height:100%;border-radius:999px;background:#A4502A}
.se326c{display:flex;flex-wrap:wrap;gap:4px;margin-top:4px}.se326c span{font-size:.75rem;font-weight:600;color:#62575B;background:#F3EDE4;border-radius:999px;padding:3px 9px}
.cm327su .su38r{display:grid!important;grid-template-columns:40px minmax(0,1fr) auto;column-gap:12px;row-gap:1px;align-items:center;padding:12px 0!important}
.cm327su .su38r>.cm327i{grid-column:1;grid-row:1/span 3;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;align-self:center}
.cm327su .su38r>span:not(.cm327i){grid-column:2;grid-row:1;font-size:.75rem!important;color:#62575B!important;font-weight:600;width:auto!important;min-width:0!important}
.cm327su .su38r>b{grid-column:2;grid-row:2;font-size:.9375rem;line-height:1.35}
.cm327su .su38r>:not(.cm327i):not(span):not(b):not(button){grid-column:2}
.cm327su .su38r>button,.cm327su .su38r>a{grid-column:3;grid-row:1/span 3;align-self:center}
.cm327n{padding:16px!important;background:#fff!important;border:1px solid #E8DFD4!important;color:#22191D!important}
.cm327h{display:flex;justify-content:space-between;align-items:flex-start;gap:10px}
.cm327e{margin:0;font-size:.75rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#4F6A1E}
.cm327k{margin:2px 0 0;font-size:2rem;font-weight:800;line-height:1.1;color:#22191D}.cm327k span{font-size:1rem;font-weight:700;color:#62575B}
.cm327s{margin:2px 0 0;font-size:.8125rem;color:#62575B}
.cm327g{flex:none;padding:5px 10px;border-radius:999px;background:#E8F1E4;color:#195435;font-size:.75rem;font-weight:700;max-width:45%;text-align:center}
.cm327m{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:14px;padding-top:12px;border-top:1px solid #E8DFD4}
.cm327m>div{display:flex;flex-direction:column;gap:3px;min-width:0}
.cm327l{display:flex;align-items:center;gap:5px;font-size:.75rem;color:#62575B}.cm327l i{width:8px;height:8px;border-radius:50%;flex:none}
.cm327m b{font-size:1.0625rem;color:#22191D}.cm327m small{font-size:.6875rem;color:#62575B}
.cm327b{display:block;height:5px;border-radius:999px;background:#F3EDE4;overflow:hidden}.cm327b i{display:block;height:100%;border-radius:999px}
.cm327f{margin:10px 0 0;font-size:.75rem;color:#62575B}
.cm326s{border:1px solid #CFE0C8!important;box-shadow:0 6px 18px rgba(25,84,53,.10);padding:4px 14px!important;margin-top:18px!important}
details.cm326s>summary{align-items:center;gap:12px;padding:12px 0;min-height:64px}
details.cm326s>summary::after{display:none}
.cm326i{flex:0 0 48px;height:48px;border-radius:12px;background:#E8F1E4;color:#195435;display:grid;place-items:center}
.cm326t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}
.cm326t em{font-style:normal;font-size:.75rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#195435}
.cm326t b{font-size:1.0625rem;line-height:1.3;color:#22191D;font-weight:700}
.cm326t small{font-size:.8125rem;line-height:1.4;color:#62575B;font-weight:500}
.cm326c{display:flex;gap:6px;margin-top:6px;font-style:normal}.cm326c span{font-size:.75rem;font-weight:600;color:#195435;background:#E8F1E4;border-radius:999px;padding:3px 9px}
.cm326b{flex:0 0 auto;align-self:center;min-height:44px;display:inline-flex;align-items:center;padding:0 16px;border-radius:999px;background:#fff;border:1.5px solid #A02240;color:#A02240;font-size:.875rem;font-weight:700}
details.cm326s[open] .cm326b{background:#FBEAED;color:#6E1426}
@media (max-width:350px){details.cm326s>summary{flex-wrap:wrap}.cm326b{width:100%;justify-content:center}}
details.cm231opt{margin:14px 0 4px;border:1px solid #F3EDE4;border-radius:16px;background:#fff;padding:2px 14px}
details.cm231opt>summary{cursor:pointer;min-height:48px;display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:15px;color:#195435;list-style:none}
details.cm231opt>summary::-webkit-details-marker{display:none}details.cm231opt>summary::after{content:"+";font-size:20px;font-weight:600}details.cm231opt[open]>summary::after{content:"–"}
details.cm231opt>summary small{display:block;font-weight:500;color:#5d5559;font-size:12.5px}
details.cm231opt>section,details.cm231opt>.card{margin-left:0;margin-right:0}
.cm231x{display:block;font-size:12.5px;color:#5d5559;line-height:1.4;margin:2px 0 6px}
.cm231upd{border-left:4px solid #195435!important;background:#F2F8F3!important}.cm231upd b{font-size:16px}.cm231upd small{display:block;color:#5d5559;margin-top:2px}
.cm231cf{display:flex;flex-direction:column;gap:8px;margin:10px 0 6px;padding:12px;border:1px solid #F3EDE4;border-radius:16px;background:#FBF9F5}
.cm231cf label.f{display:flex;flex-direction:column;gap:4px}.cm231cf input{min-height:44px;font-size:16px}
.cm231ph{display:flex;align-items:center;gap:6px}.cm231ph .pref{font-weight:600;color:#5d5559}.cm231ph input{flex:1}
button.li.cm231svc{width:100%;text-align:left;background:none;border:0;font:inherit;color:inherit;cursor:pointer;min-height:48px}
button.li.cm231svc .go{color:#195435;font-weight:700;font-size:13px;white-space:nowrap}
.cm231ok{display:block;margin:8px 0;padding:10px 12px;border-radius:12px;background:#F2F8F3;color:#195435;font-weight:600;font-size:14px}
.cm231hh{display:block;margin:12px 0 4px;font-size:13px;color:#5d5559}
.cm231cx{display:flex;flex-direction:column;gap:8px;margin-top:10px}.cm231cx .row{display:flex;gap:8px;flex-wrap:wrap}
.cm231prog{margin-top:10px}
.cm231rs{margin-top:10px}
html.cm230 #tabs .cm230t{font-size:13px!important}html.cm230 #tabs .cm230t>span.bd{font-size:11px!important}
.cm232lab{margin:4px 0 0;border-top:1px dashed #E6DED2;padding-top:6px}.cm232lab>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700;font-size:14px;color:#195435}
.cm232lab .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}.cm232lab label.f{font-size:13px}.cm232lab input{min-height:44px;font-size:16px;width:100%;box-sizing:border-box}
.cm232unc{border-left:4px solid #B7791F!important;background:#FFF6E5!important}.cm232unc b{display:block;margin-bottom:4px}.cm232unc small{display:block;line-height:1.4}
.cm232act{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border-left:4px solid #195435!important;background:#F2F8F3!important;font:inherit;color:inherit;cursor:pointer}
.cm232act .t{flex:1}.cm232act small{display:block;color:#5d5559}
.cm232ed{display:flex;flex-direction:column;gap:8px;margin:10px 0;padding:12px;border:1px solid #F3EDE4;border-radius:16px;background:#FBF9F5}.cm232ed .chips{display:flex;flex-wrap:wrap;gap:6px}
.cm232bx{display:block;font-size:11px;font-weight:500;line-height:1.2;color:#5d5559;margin-top:2px;white-space:normal;text-align:center}
.cm232kc{display:block;font-size:15px;color:#22191D;margin-top:4px}
html.cm232skip #view{visibility:hidden}
.cm232ai .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
`;
document.head.appendChild(css);

/* ═════ F6 · Razılıq — qeydiyyat (#legal + audit) və qutu/düymə davranışı
   Qurulum razılığının BİR mənbəyi customer-mode.js-dədir (reyestr). Burada: mütəxəssis/klinika müraciətinin razılığı reyestrə yazılır. */
/* X4 (V3.1.232): müraciət formasındakı qutu YALNIZ paylaşma razılığıdır (SHR, alıcı ilə). Sağlamlıq razılığı (HLT) burada verilmir — yalnız plan qurulumunda.
   Eyni müraciət üçün təkrar qeyd yazılmır (rid). Hüquqşünas qərarı gözlənilir: hansı razılıq lazımdır. */
function recordShare(src,to,rid,note){try{const lg=LEG();if(!lg.log||!lg.L)return;const au=lg.L().audit||[];
 if(rid&&au.some(e=>e&&e.code==='SHR'&&e.rid===rid))return;const x={};if(to)x.to=to;if(rid)x.rid=rid;if(note)x.note=note;
 lg.log('SHR','razılıq verdi',src,Object.keys(x).length?x:null);M.save();}catch(e){}}
/* checkout şərt qutusu: qutu işarələnməyibsə «Ödə» vizual deaktiv; toxunanda xəta qutunun altında (V3.1.182) + ora sürüşür */
const ckOff=()=>{const cb=document.getElementById('ck42terms');const b=document.querySelector('#view [data-act="order"]');if(!b)return;const off=(!!cb&&!cb.checked&&!!cb.closest('label:not(.v182h)'))||!!(M.Z1&&M.Z1.w1ok&&M.Z1.hasAl()&&!M.Z1.w1ok()); /* W1: allergen təsdiqi də */
 if(b.classList.contains('cm231off')!==off){b.classList.toggle('cm231off',off);if(off)b.setAttribute('aria-disabled','true');else b.removeAttribute('aria-disabled');}};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='ck42terms')ckOff();},true);
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#view [data-act="order"]');if(!b)return;const cb=document.getElementById('ck42terms');
 if(cb&&!cb.checked&&cb.closest('label:not(.v182h)'))scrollEl('#view label.chkl');},true);

/* ═════ F17 · Qurulum: sahəyə görə xəta, yalnız rəqəm, allergiya seçimi məcburi, plan qurulandan sonra «geri» quruluma qaytarmır */
const BE=()=>ui().cm231be||null;
const FEMSG={nan:'Yalnız rəqəm yaz'};
function feShow(inp,msg){const lb=inp.closest('label')||inp.parentElement;if(!lb)return;let s=lb.querySelector('.cm231fe');if(!msg){if(s)s.remove();inp.removeAttribute('aria-invalid');return;}
 if(!s){s=document.createElement('small');s.className='cm231fe';s.setAttribute('role','alert');lb.appendChild(s);}if(s.textContent!==t(msg))s.textContent=t(msg);inp.setAttribute('aria-invalid','true');}
document.addEventListener('input',e=>{const i=e.target;if(!i||!i.matches||!i.matches('#view input[data-act="body"]'))return;const k=i.dataset.k;
 const v=i.value;const nv=k==='weight'?v.replace(/[^0-9.,]/g,'').replace(/([.,].*)[.,]/g,'$1'):v.replace(/\D/g,'');
 if(nv!==v){i.value=nv;feShow(i,FEMSG.nan);return;}
 const be=BE();if(be&&be[k]){delete be[k];M.save();}feShow(i,'');},true);
const numv=x=>{const n=parseFloat(String(x||'').replace(',','.'));return isNaN(n)?null:n;};
wrapA('bodynext',function(o,args){const v=document.getElementById('view');const get=k=>{const i=v&&v.querySelector(`input[data-act="body"][data-k="${k}"]`);return i?String(i.value).trim():(P()[k]!=null?String(P()[k]):'');};
 const p=P();const er={};const a=numv(get('age')),h=numv(get('height')),w=numv(get('weight'));
 if(!p.sex)er.sex='Cinsini seç: Qadın və ya Kişi';
 if(!p.setup&&!ui().z7act)er.activity='Aktivlik səviyyəsini seç'; /* Z7 (V3.1.234, R4-P6-01): aktivlik məcburidir — default «yüngül» səssiz qəbul olunmur */
 if(a==null)er.age='Yaşını yaz';else if(a<18)er.age='18 yaşdan kiçiklər üçün plan avtomatik qurulmur';else if(a>90)er.age='Yaş 18–90 arası olmalıdır';
 if(h==null)er.height='Boyunu yaz (sm)';else if(h<130||h>220)er.height='Boy 130–220 sm arası olmalıdır';
 if(w==null)er.weight='Çəkini yaz (kq)';else if(w<35||w>250)er.weight='Çəki 35–250 kq arası olmalıdır';
 if(Object.keys(er).length){if(!er.age)p.age=a;if(!er.height)p.height=h;if(!er.weight)p.weight=w; /* V3.1.510: səhv dəyər profilə yazılmır (35 ssenari, N3) */ui().cm231be=er;M.save();M.render(true);scrollEl('#view [aria-invalid="true"],#view .cm231fe');return;}
 delete ui().cm231be;
 /* X22 (V3.1.233): uğurlu «Davam» — qaralama təsdiqlənir; xülasədən/plandan «Dəyiş» ilə gəlibsə həmin ekrana qayıdır (3–4-cü addımlar təkrar keçilmir) */
 const snap=ui().cm233bd;delete ui().cm233bd;const r=o.apply(this,args);
 if(H()==='#nutrition-body'){if(snap)ui().cm233bd=snap;}else{const ret=ui().cm233ret;if(ret){delete ui().cm233ret;M.save();if(!ret236c(ret))M.go(ret);}}
 return r;});
wrapA('sex',function(o,args){const be=BE();if(be)delete be.sex;return o.apply(this,args);});
const alOk=()=>{const p=P();return (p.allergies||[]).length>0||p.noAllergy===true||!!String(p.allergyNote||'').trim();};
window.addEventListener('click',e=>{if(H()!=='#nutrition-limits')return;const b=e.target.closest&&e.target.closest('#view [data-go="#nutrition-med"]');if(!b||b.classList.contains('back'))return;if(alOk())return;
 e.preventDefault();e.stopPropagation();ui().cm231al=1;M.save();M.render(true);scrollEl('#view .al38n');},true);
wrapA('finish',function(o,args){if(!alOk()){ui().cm231al=1;M.save();M.go('#nutrition-limits');scrollEl('#view .al38n');return;}return o.apply(this,args);});
/* geri: plan qurulubsa, brauzerin «geri»si qurulum addımına aparanda (toxunuş olmadan) — plan ekranında qalır */
const FLOW=/^#nutrition-(goal|body|limits|med|result)$/;let intent=0;
['click','touchstart','keydown','submit'].forEach(ev=>window.addEventListener(ev,()=>{intent=Date.now();},true));
/* X9 (V3.1.232): srcdoc iframe-ində history.replaceState HƏMİŞƏ xəta verir (URL fərqli origin sayılır) → köhnə kod location.hash ilə YENİ qeyd
   əlavə edirdi və «geri» hər dəfə eyni plan ekranına qayıdırdı (tələ). İndi: toxunuşsuz (brauzer/qabıq «geri»si) qurulum addımına düşəndə
   addım göstərilmədən bir addım da geri gedilir — axın addımları keçilir, istifadəçi axından əvvəlki ekrana çatır. Tarixçənin başıdırsa → Planım. */
let skipT=0;
const unskip=()=>{clearTimeout(skipT);document.documentElement.classList.remove('cm232skip');};
window.addEventListener('hashchange',()=>{const h=H();if(M.S235NAV&&M.S235NAV.v>=236){unskip();return;} /* V3.1.236 (R6-P6-01): BİR geri mexanizmi — cm-commerce.js V1 (həmişə geri, irəli yox); bu köhnə keçid (450 ms sonra İRƏLİ #nutrition-plan) tələ yaradırdı */
 if(!FLOW.test(h)||!P().setup||Date.now()-intent<1500){unskip();return;}
 const N=M.NAV52;if(N&&Array.isArray(N.st))N.st=N.st.filter(x=>!FLOW.test(x));
 document.documentElement.classList.add('cm232skip');const at=location.hash;clearTimeout(skipT);
 skipT=setTimeout(()=>{if(location.hash===at){unskip();location.hash='#nutrition-plan';}},450);
 try{history.back();}catch(e){unskip();}});

/* ═════ F11 · Qurulumda sadə dil, könüllü bloklar «Əlavə (könüllü)» arxasında, bir «keç» düyməsi */
const SETUP_TX=[
 ['Boy, çəki, yaş, cins və aktivlik — gündəlik ehtiyacı hesablamaq üçün. Bədən göstəriciləri sənədin (InBody, Tanita və s.) varsa, əlavə et.','Boy, çəki, yaş, cins və aktivlik — gündə nə qədər enerji (kalori) lazım olduğunu hesablamaq üçün.'],
 ['Ölçülmüş bazal metabolizm və yağsız kütlə planı dəqiqləşdirir.','Ölçülmüş bazal metabolizm (bədənin istirahətdə sərf etdiyi enerji) və yağsız kütlə (çəkinin yağdan başqa hissəsi: əzələ, sümük, su) planı dəqiqləşdirir.'],
 ['Ümumi istinad dəyərləri (ÜST, IDF) — diaqnoz deyil.','Ümumi istinad dəyərləri (Ümumdünya Səhiyyə Təşkilatı və Beynəlxalq Diabet Federasiyasının normaları) — diaqnoz deyil.'],
 ['Könüllüdür. İki ayrı bölmə: analizlər mütəxəssis üçündür, SensiTest isə menyunu süzür.','Könüllüdür. Analiz və ya test nəticən yoxdursa, sadəcə davam et — plan onsuz da tam qurulur.'],
 ['SensiTest (sitotoksik test)','SensiTest — qida həssaslığı testi'],
 ['Analiz və test nəticələri tibbi diaqnoz yerinə keçmir. Eliminasiya müddəti bitəndə məhsul menyuya özü qayıdır.','Analiz və test nəticələri tibbi diaqnoz yerinə keçmir. Testə görə menyudan çıxarılan qida müəyyən müddətdən sonra menyuya özü qayıdır.'],
 ['ölçülmüş bazal metabolizm və yağsız kütlə — kalori və zülal dəqiqləşir','cihazla ölçülmüş enerji sərfi və əzələ kütləsi — kalori və zülal dəqiqləşir'],
 ['Analizsiz davam et — planımı göstər','Davam et — planımı göstər']];
const SETUP_EX={ /* termin yanında 1 cümləlik izah */
 'BKİ':'BKİ — bədən kütləsi indeksi: çəkinin boya nisbəti',
 'İstinad dəyərləri':'Sağlam böyüklər üçün qəbul olunmuş ümumi normal aralıqlar.',
 'SensiTest — qida həssaslığı testi':'Bədənin hansı qidalara həssas olduğunu göstərən laboratoriya testi. Nəticən varsa, həmin qidalar menyudan çıxarılır.',
 'Analizlərim':'Qan və digər laboratoriya nəticələrin — onlara yalnız mütəxəssis baxır.'};
function txReplace(root,L){const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const out=[];while((n=tw.nextNode()))out.push(n);
 out.forEach(n=>{let s=n.nodeValue;if(!s||!s.trim())return;let o=s;L.forEach(([a,b])=>{if(o.indexOf(t(a))>=0)o=o.split(t(a)).join(t(b));});if(o!==s)n.nodeValue=o;});}
function addEx(v){v.querySelectorAll('small,b').forEach(el=>{if(el.children.length)return;const k=el.textContent.trim();const ex=SETUP_EX[k];if(!ex)return;
 if(k==='BKİ'){if(el.textContent!==t(ex))el.textContent=t(ex);return;}
 const host=el.closest('.row.sp')||el;if(host.nextElementSibling&&host.nextElementSibling.classList.contains('cm231x'))return;const s=document.createElement('small');s.className='cm231x';s.textContent=t(ex);host.after(s);});}
/* V3.1.321 (sahib: «SensiTest PDF seçirsən — sona çatmır»): fayl yükləndikdən sonra ekran yenilənir və bu bölmə bağlanırdı — oxunma, təsdiq və ya xəta kartı gizli qalırdı. İndi: istifadəçi açıbsa və ya içində status/xəta/nəticə varsa, açıq qalır. */
const OPT321={};
function optOpen(d,h){if(!d||d.dataset.o321)return;d.dataset.o321='1';d.addEventListener('toggle',()=>{OPT321[h]=d.open;});}
function optBox(v,anchor,sum,sub){let d=v.querySelector('details.cm231opt');if(!d&&anchor){d=document.createElement('details');d.className='cm231opt cm230keep';d.innerHTML=`<summary><span>${E(t(sum))}<small>${E(t(sub))}</small></span></summary>`;anchor.after(d);}return d;}
function optKeep(d,h){if(!d)return;optOpen(d,h);const busy=d.querySelector('.se54w,.se54s,.se54h,.v140a .pill.ok,.ib38 .pill.ok,[role="alert"]:not(:empty)');if((OPT321[h]||busy)&&!d.open)d.open=true;}
function setup(v){const h=H();
 if(h==='#nutrition-body'){txReplace(v,SETUP_TX);
  const nb=v.querySelector('[data-act="bodynext"]');const items=[...v.querySelectorAll('.v220opt,section.ib38,section.ref53,section.bc49')].filter(x=>!x.closest('details.cm231opt'));
  if(nb&&items.length){const d=optBox(v,nb,'Əlavə (könüllü)','Bədən analizi sənədi və istinad dəyərləri — yoxdursa, keç');if(d)items.forEach(x=>{if(x.parentElement!==d)d.appendChild(x);});optKeep(d,h);}
  addEx(v);
  const PH={age:'18–90',height:'130–220 sm',weight:'35–250 kq'};v.querySelectorAll('input[data-act="body"][data-k]').forEach(i=>{const p=PH[i.dataset.k];if(p&&i.placeholder!==p)i.placeholder=p;});}
 if(h==='#nutrition-result'&&S326){ /* V3.1.327 (sahib: «daha vizual»): «Plan bunları nəzərə alır» — hər sətirdə rəngli ikon, kiçik başlıq üstdə, dəyər qalın */
   const su=v.querySelector('section.su38');if(su){su.classList.add('cm327su');
    const IC={target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',body:'<circle cx="12" cy="6" r="2.6"/><path d="M7 21v-6l-2-4h14l-2 4v6M12 11v10"/>',warn:'<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17v.5"/>',flask:'<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/>',scale:'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 10a3.5 3.5 0 0 1 7 0M12 10l1.5-2"/>'};
    const MAP=[[/Məqsəd|Цель|Goal/i,'target','#E8F1E4','#195435'],[/Bioloji|Биолог|Biolog/i,'body','#E7EEF6','#2C4F73'],[/Allergiya|Аллерг|Allerg/i,'warn','#FDECEA','#B3261E'],[/SensiTest/i,'flask','#EEE8F4','#6B5689'],[/çəki|вес|weight/i,'scale','#F6E6DA','#A4502A']];
    su.querySelectorAll('.su38r').forEach(r=>{if(r.querySelector('.cm327i'))return;const lb=(r.firstElementChild&&r.firstElementChild.textContent)||'';const m=MAP.find(x=>x[0].test(lb))||[0,'target','#F3EDE4','#62575B'];
     r.insertAdjacentHTML('afterbegin',`<span class="cm327i" style="background:${m[2]};color:${m[3]}" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[m[1]]}</svg></span>`);});}
 /* V3.1.327 (sahib: «daha yığcam amma məlumatlı»): Gündəlik ehtiyac kartı — kkal + öyün + məqsəd bir blokda, makrolar qram və kalori payı zolağı ilə birbaşa görünür */
   const c=v.querySelector('section.card.g');const n=tg232();if(c&&n&&!c.classList.contains('cm327n')){const ml=(c.querySelector('.cm232kc')||{}).textContent||'';const ml2=ml.split(' · ')[0];
    let gl='';try{gl=t(M.goal().t);}catch(e){}const P_=+n.p||0,F_=+n.f||0,C_=+n.c||0,tot=P_*4+F_*9+C_*4||1;
    const mac=[['Zülal',P_,P_*4,'#195435'],['Yağ',F_,F_*9,'#A4502A'],['Karbohidrat',C_,C_*4,'#2C4F73']].map(([l,g,k,col])=>`<div><span class="cm327l"><i style="background:${col}"></i>${E(t(l))}</span><b>${Math.round(g)} ${E(t('q'))}</b><span class="cm327b"><i style="width:${Math.round(k/tot*100)}%;background:${col}"></i></span><small>${Math.round(k/tot*100)}%</small></div>`).join('');
    c.classList.add('cm327n');c.innerHTML=`<div class="cm327h"><div><p class="cm327e">${E(t('Gündəlik ehtiyac'))} · ${E(t('təxmini'))}</p><p class="cm327k">~${n.kcal} <span>${E(t('kkal'))}</span></p>${ml2?`<p class="cm327s">${E(ml2)}</p>`:''}</div>${gl?`<span class="cm327g">${E(gl)}</span>`:''}</div><div class="cm327m">${mac}</div><p class="cm327f">${E(t('Düsturla hesablanıb — tibbi qiymət deyil.'))}</p>`;}}
 if(h==='#nutrition-med'){txReplace(v,SETUP_TX);
   /* V3.1.327 (sahib: «bu bloku sil», «SensiTest qalsın»): plan sihirbazında «Analizlərim» bloku göstərilmir (analizlərə mütəxəssis klinikada baxır); artıq fayl yükləyən istifadəçidə qalır. SensiTest qalır. ?s326=0 köhnə */
   if(S326){const la=v.querySelector('section.v140a');let hl=false;try{hl=!!((window.MK.ST.profile||{}).labs38||[]).length;}catch(e){}if(la&&!hl)la.remove();
    if(!hl)v.querySelectorAll('section.v140s>p.v140e').forEach(e=>{const x=e.textContent.replace(/^2\s·\s/,'');if(x!==e.textContent)e.textContent=x;}); /* V3.1.492: yalnız fərq olanda (əvvəl #nutrition-med-də dövr) */}
  const sk=v.querySelector('.v220skip');const items=[...v.querySelectorAll('section.v140a,section.v140s,section.se38')].filter(x=>!x.closest('details.cm231opt'));
  const nt=[...v.querySelectorAll(':scope > p.note')].find(x=>/diaqnoz yerinə keçmir/.test(x.textContent));if(nt&&!nt.closest('details.cm231opt'))items.push(nt);
  if(sk&&items.length){const d=optBox(v,sk,'Əlavə (könüllü)','Analiz faylı və SensiTest — nəticən varsa');if(d)items.forEach(x=>{if(x.parentElement!==d)d.appendChild(x);});
    /* V3.1.326 (sahib: «bu kart diqqət çəkən olsun»): SensiTest/analiz kartı — ikon, fayda, «Yüklə»; ağ kart standartı qorunur. ?s326=0 köhnə */
    const dd=v.querySelector('details.cm231opt');if(S326&&dd&&!dd.classList.contains('cm326s')){dd.classList.add('cm326s');const sm=dd.querySelector('summary');if(sm)sm.innerHTML=`<span class="cm326i" aria-hidden="true"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.8 3h10.4a2 2 0 0 0 1.8-3l-5-9V3"/><path d="M7.5 15h9"/></svg></span><span class="cm326t"><em>${E(t('Daha dəqiq plan'))}</em><b>${E(t('SensiTest nəticən var?'))}</b><small>${E(t('Yüklə — plan qida həssaslığına görə dəqiqləşsin.'))}</small><i class="cm326c"><span>PDF</span><span>${E(t('Foto'))}</span><span>${E(t('Könüllü'))}</span></i></span><span class="cm326b">${E(t('Yüklə'))}</span>`;}
   }
  optKeep(v.querySelector('details.cm231opt'),h);
  /* V3.1.315 (sahib: «SensiTest yükləyəndən sonra davam edə bilmirəm»): aşağıdakı «Davam» yalnız «Bu addım könüllüdür» kartı (öz düyməsi ilə) olanda gizlədilir; fayl yüklənəndə kart yoxdur — düymə görünür */
  v.querySelectorAll(':scope > button.btn.full[data-go="#nutrition-result"]').forEach(b=>{if(b.closest('.v220skip'))return;if(sk){if(!b.classList.contains('cm230x'))b.classList.add('cm230x');}else b.classList.remove('cm230x');});
  addEx(v);}
 if(h==='#nutrition-result'){txReplace(v,SETUP_TX);
  v.querySelectorAll('.v220ref .li b').forEach(b=>{if(b.textContent.trim()==='SensiTest')b.textContent=t('SensiTest (qida həssaslığı testi)');});}}

/* ═════ Route sarğıları: nutrition (qurulum xətaları, plan kartları, «Sənə uyğun») */
const isDes=x=>{if(!x)return false;const it=x.mid&&M.BYID?M.BYID[x.mid]:null;if(it&&it.c==='Desertlər')return true;if(x.c==='Desertlər')return true;
 return /kurabiy|muffin|\btort|keks|şokolad|sebastian|cheesecake|tiramisu|brownie|profiterol|ferrero|magnolia|sütlaç|pudinq|dondurma|paxlava|cake|desert|pirojn|vafli|halva|qoğal|pina colada/i.test(x.dish||x.n||'');};
wrapR('nutrition',(h,b,c)=>{const hs=H();
 if(b==='body'){const be=BE();if(be){
   ['age','height','weight'].forEach(k=>{if(!be[k])return;h=h.replace(new RegExp('(<input[^>]*data-k="'+k+'"[^>]*)(>)([\\s\\S]*?)(</label>)'),(m0,a,z,mid,cl)=>`${a} aria-invalid="true"${z}${mid}<small class="cm231fe" role="alert">${E(t(be[k]))}</small>${cl}`);});
   if(be.sex)h=h.replace(/(<div class="grid2"><button class="chip big" data-act="sex"[\s\S]*?<\/div>)/,`$1<p class="cm231fe" role="alert">${E(t(be.sex))}</p>`);
   if(be.activity)h=h.replace(/(<div class="dishes" role="radiogroup">[\s\S]*?<\/div>)/,`$1<p class="cm231fe" role="alert">${E(t(be.activity))}</p>`);
   h=h.replace(/(<p class="err" id="berr" role="alert">)[\s\S]*?(<\/p>)/,'$1$2');}
  h=h.replace(/(data-k="(?:age|height)"[^>]*?)inputmode="decimal"/g,'$1inputmode="numeric"').replace(/inputmode="decimal"([^>]*?data-k="(?:age|height)")/g,'inputmode="numeric"$1');}
 if(b==='limits'){const ok=alOk();if(ok&&ui().cm231al)delete ui().cm231al;
  if(!ok&&ui().cm231al)h=h.replace(/(<button class="chip big al38n"[\s\S]*?<\/button>)/,`$1<p class="err cm231err" role="alert">${t('Davam etmək üçün allergiyanı seç və ya «Allergiyam yoxdur» düyməsinə toxun')}</p>`);
  if(!ok)h=h.replace(/<button class="btn full" data-go="#nutrition-med"/,'<button class="btn full cm231off" aria-disabled="true" data-go="#nutrition-med"');}
 if(hs==='#nutrition-plan'&&hasPlan()&&h.indexOf('cm230e')<0&&!/Sağlamlıq razılığı (lazımdır|geri götürülüb|yenilənməlidir)/.test(h)){
  const ch=ui().cm231chg;let add='';
  if(ch&&ch.from!==ch.to)add+=`<section class="card cm231upd cm230keep" role="status"><b>${t('Plan yeniləndi')}: ${ch.from} → ${ch.to} ${t('kkal')}</b><small>${t('Ölçülərin dəyişdi — günlük hədəf və nahar/şam porsiyaları yeni rəqəmə uyğunlaşdırıldı.')}</small><button class="lnk" data-act="cm231updx">${t('Anladım')}</button></section>`;
  add+=`<button class="card flat li cm231prog" data-go="#compass-week"><span class="ic">${sv('trend',20)}</span><span class="t"><b>${t('İrəliləyiş və statistika')}</b><small class="muted">${t('Çəki, qeydlər və nəticələrin')}</small></span><span class="chev">${sv('chev',16)}</span></button>`;
  const i=h.indexOf('</header>');if(i>=0&&h.indexOf('cm231prog')<0)h=h.slice(0,i+9)+add+h.slice(i+9);}
 if(h.indexOf('k34pop v141f')>=0&&(P().goal==='lose'||(M.ITEMS||[]).some(unconf)))h=fitLose(h);
 try{h=n232(h,b,c,hs);}catch(e){console.error('cm232 nutrition',e);}
 return h;});
A.cm231updx=()=>{delete ui().cm231chg;M.save();M.render(true);};
/* ═════ X10 · bir kalori rəqəmi (M.needOf().kcal — hesablanan fərdi hədəf) hər yerdə; X16 · sadə nəticə ekranı; X3 · təsdiqlənməmiş tərkib; X20 · qurulum mətnləri */
function tg232(){let n=null;try{n=M.needOf();}catch(e){}return n&&n.kcal?n:null;}
function slotsN(){ /* X27 (V3.1.233): «öyün» = plandakı bölmə sayı (Səhər, Nahar, Şam, Ara öyün) — «5 öyün» vs 4 bölmə ziddiyyəti yox */
 try{const ms=M.dayMeals(M.todayDow())||[];const s=new Set(ms.map(m=>m&&m.slot).filter(Boolean));if(s.size)return s.size;}catch(e){}
 if(+P().meals>0)return +P().meals;try{const ms=M.dayMeals(M.todayDow())||[];const s=new Set(ms.map(m=>m&&m.slot).filter(Boolean));return s.size||P().meals||5;}catch(e){return P().meals||5;}}
M.CM232={tg:tg232,slots:slotsN};
function n232(h,b,c,hs){
 if(b==='meal'&&M.BYID&&M.BYID[c]){const it=M.BYID[c];
  /* X21 (V3.1.233): allergiyası olan istifadəçiyə sous/mürəkkəb tərkibli yemək də — «allergen yoxdur» sətri olmur, «tərkib təsdiqlənməyib — KAHI-dan soruş» */
  const ua=hasAl(P())&&unvItem(it);
  /* Z1 (V3.1.234, R4-P2-10): məlum allergen (⚠) artıq yazılıbsa ziddiyyətli «yoxlanmayıb» sətri yox; qutu yalnız tərkibdə QEYD OLUNMAYAN allergenlər üçün */
  const nl=M.Z1&&M.Z1.notListed?M.Z1.notListed(it):null;
  if((unconf(it)||ua)&&!(nl&&!nl.length)){const al=nl||(P().allergies||[]).map(x=>t(x));const inf=unvParts(it);
   const box=`<section class="card cm232unc cm230keep" role="note"><b>⚠ ${t('Tərkib təsdiqlənməyib — KAHI-dan soruş')}</b><small>${al.length?t('Allergiyan')+' ('+E(al.join(', '))+') '+t('üçün bu yemək yoxlanmayıb')+'. ':''}${t('Bəzi tərkib hissələri')}${inf.length?' ('+E(inf.join(', '))+')':''} ${t('mətbəx tərəfindən hələ təsdiqlənməyib — allergen olub-olmadığı dəqiq deyil. Sifarişdən əvvəl KAHI-dan soruş.')}</small>${A.s231contact?`<button class="lnk" data-act="s231contact">${t('KAHI-dan soruş — əlaqə')}</button>`:''}</section>`;
   if(/<section class="card flat why12">[\s\S]*?<\/section>/.test(h))h=h.replace(/<section class="card flat why12">[\s\S]*?<\/section>/,box);
   else if(/<button class="btn o full fv12b"/.test(h))h=h.replace(/(<button class="btn o full fv12b")/,box+'$1');
   else if(h.indexOf('cm232unc')<0)h=h.replace(/(<section class="card flat"><b>[^<]*Allergenlər)/,box+'$1');
   h=h.split(t('Menyu məlumatında allergen qeyd olunmayıb')).join(t('Tərkib təsdiqlənməyib — KAHI-dan soruş'));
   /* «Bu yeməkdə … allergen var: <b>…Tərkib təsdiqlənməyib…</b>» — yalnız həqiqi allergen qalır; başqa yoxdursa sətir çıxır (yuxarıdakı qutu kifayətdir) */
   h=h.replace(/<p class="note r">((?:(?!<\/p>)[\s\S])*?)<b>([^<]*)<\/b>((?:(?!<\/p>)[\s\S])*?)<\/p>/g,(m0,a,lst,z)=>{if(lst.indexOf(UNV_L)<0)return m0;const rest=lst.split(', ').filter(x=>x!==UNV_L&&x.trim());return rest.length?`<p class="note r">${a}<b>${rest.join(', ')}</b>${z}</p>`:'';});}
  if(!P().setup)h=h.split(t('Profilindəki məlumatla menyu məlumatının müqayisəsidir — tibbi tövsiyə deyil.')).join(t('Menyu məlumatına əsasən — tibbi tövsiyə deyil.'));
  h=h.replace(/<small class="muted cc11">\s*Çarpaz təmas[^<:]*:\s*<\/small>/,'');}
 if(b==='body'){const PH={age:'18–90',height:'130–220 sm',weight:'35–250 kq'};
  Object.keys(PH).forEach(k=>{h=h.replace(new RegExp('(<input[^>]*data-k="'+k+'"[^>]*?)(?: placeholder="[^"]*")?(\\s*/?>)'),`$1 placeholder="${PH[k]}"$2`);});
  h=h.replace(/(data-k="age"[^>]*?)min="\d+"/,'$1min="18"').replace(/(data-k="age"[^>]*?)max="\d+"/,'$1max="90"');} /* X32: yaş min=18 (placeholder ilə eyni) */
 if(b==='goal'){h=h.replace(/(data-v="keep"[^>]*>[\s\S]*?)Çəkini saxlamaq/,'$1'+t('Sağlam qidalanmaq / çəkini saxlamaq')).replace('Sabit ritm, sabit çəki',t('Xüsusi məqsəd yoxdursa — balanslı qidalanma, sabit çəki'));}
 const n=tg232();
 if((b==='result'||hs==='#nutrition-result')&&n){
  h=h.replace(/(<section class="card g">[\s\S]*?<b class="big"[^>]*>)[^<]*(<\/b>)/,`$1${t('Gündə')} ~${n.kcal} ${t('kkal')}$2<small class="cm232kc">${slotsN()} ${t('öyün')} · ${t('məqsədinə görə hesablanıb')}</small>`);
  h=h.replace(/<div class="nut inv">(?:<div>[\s\S]*?<\/div>){3}<\/div>/,m0=>`<details class="cm230more"><summary>${t('Ətraflı: protein, yağ, karbohidrat')}</summary>${m0}</details>`);
  h=h.replace(/<section class="card">(\s*<b class="h2"[^>]*>\s*KAHI şablonu\s*<\/b>)/,'<section class="card cm230x">$1');}
 if((hs==='#nutrition-plan'||b==='plan')&&n){
  h=h.replace(/(data-seg="pv" data-v="day"[^>]*>)[^<]*(<)/,'$1'+t('Gündəlik')+'$2');
  const pv=h.match(/<p class="pv42i">[\s\S]*?<\/p>/);if(pv&&h.indexOf('<section class="card oc42"')>=0){h=h.replace(pv[0],'');h=h.replace('<section class="card oc42"',pv[0]+'<section class="card oc42"');}
  h=h.replace(/(\d+) ö[ğy]ün · (\d+) yemək · \d+ kkal/,`$1 ${t('öyün')} · $2 ${t('yemək')} · ${t('hədəf')} ${n.kcal} ${t('kkal')}`);
  h=h.replace(/(Qəbul edilib: <b[^>]*>[^<]*<\/b> \/ )\d+( kkal · zülal <b[^>]*>[^<]*<\/b> \/ )\d+( q)(?: \(plandan\))?/,`$1${n.kcal}$2${n.p}$3`);
  h=h.replace(/ · Plan: <b[^>]*>\d+–\d+ kkal<\/b>/,'');
  h=h.replace(/(\d+) \/ (\d+) ö[ğy]ün sifarişə hazırdır/,'$1 / $2 '+t('yemək sifarişə hazırdır')).replace(/(\d+) KAHI ö[ğy]ünü/,'$1 '+t('KAHI yeməyi'));}
 try{h=plain233(h,hs,b,n);}catch(e){console.error('x24',e);}
 try{h=planBadges(h);}catch(e){console.error('x21 plan',e);}
 return h;}
/* ═════ X24/X26/X27 (V3.1.233) · Plan ekranı sadə dildə: «P · Y · K» və «porsiya ×1,11» → «Ətraflı» altında sözlə; «≈ KAHI-da oxşar», «3 pillə × 7 gün», «makro» → sadə;
   gün düymələrinə tam ad (ekran oxuyucu + toxunanda başlıqda tam ad var); bir kalori rəqəmi (cəm ≈ hədəf, fərq böyükdürsə aydın yazılır); «Ölçüləri dəyiş» keçidi;
   yeni planda «səbəb: Gündəlik balans» qeydləri gizli (istifadəçi heç nə dəyişməyib — avtomatik kalori uyğunlaşdırmasıdır) */
const DOWF=['','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə','Bazar'];
function plain233(h,hs,b,n){
 h=h.replace(/<small class="muted"((?: data-tr="cap")?)>(\d+) kkal · P (\d+) · Y (\d+) · K (\d+) q(?: · (?:<span[^>]*>)?porsiya ×([\d,.]+)(?:<\/span>)?)?<\/small>/g,(m0,a,k,p,y,c,q)=>{const qq=q?Math.round(parseFloat(q.replace(',','.'))*100):0;
  return `<small class="muted"${a}>${k} ${t('kkal')}</small><details class="cm233mac"><summary>${t('Ətraflı')}</summary><small class="muted">${t('zülal')} ${p} q · ${t('yağ')} ${y} q · ${t('karbohidrat')} ${c} q${qq&&qq!==100?' · '+t('porsiya standartın')+' '+qq+'%-i':''}</small></details>`;});
 h=h.replace(/≈ KAHI-da oxşar:/g,t('KAHI-da buna yaxın yemək:'))
  .replace(/KAHI-nın kalori şablonlarından \(3 pillə × 7 gün\) qurulub; «oxşar» bağlantı və dəyişmə kalori\/makro yaxınlığına görə hesablanır \(təxmini\)\./g,t('KAHI-nın hazır həftəlik menyularından qurulub; «buna yaxın yemək» və «Dəyiş» təklifləri kaloriyə, zülala, yağa və karbohidrata görə seçilir (təxmini).'))
  .replace(/\(3 pillə × 7 gün\)/g,t('(hazır həftəlik menyular)')).replace(/kalori\/makro/g,t('kalori, zülal, yağ və karbohidrat')).replace(/>([^<]*?)\bmakro\b/g,(m0,a)=>'>'+a+t('zülal/yağ/karbohidrat'));
 h=h.replace(/(<button[^>]*?data-act="pday" data-v="(\d)")/g,(m0,a,d)=>/aria-label=/.test(a)||!DOWF[+d]?a:`${a} aria-label="${E(t(DOWF[+d]))}" title="${E(t(DOWF[+d]))}"`);
 h=h.replace(/<details class="sw49">((?:(?!<\/details>)[\s\S])*?)<\/details>/g,(m0,x)=>/Gündəlik balans/.test(x)&&!/allergen|Allergiya|SensiTest|ətli|Qlüten|Süd|Qoz/i.test(x.replace(/Gündəlik balans/g,''))?`<details class="sw49 cm230x">${x}</details>`:m0);
 if((hs==='#nutrition-plan'||b==='plan')&&n&&hasPlan()&&h.indexOf('pday')>=0){
  let df=0;h=h.replace(/(\d+) ö[ğy]ün · (\d+) kkal(?= *<)/,(m0,k,sum)=>{const sl=slotsN();df=(+sum)-n.kcal;return Math.abs(df)<=60?`${sl} ${t('öyün')} · ~${n.kcal} ${t('kkal')}`:`${sl} ${t('öyün')} · ${t('menyu')} ${sum} ${t('kkal')} · ${t('hədəf')} ${n.kcal}`;});
  if(Math.abs(df)>60&&h.indexOf('cm233df')<0){const nt=`<p class="cm233df cm230keep">${df<0?t('Bu günün menyusu hədəfdən')+' '+Math.abs(df)+' '+t('kkal azdır: KAHI porsiyaları ən çox 1,6 dəfə böyüdülür. Fərqi ara öyünlə tamamla və ya mütəxəssisdən soruş.'):t('Bu günün menyusu hədəfdən')+' '+df+' '+t('kkal çoxdur: porsiyalar ən az 0,7-yə qədər kiçildilir.')}</p>`;
   const i=h.search(/<p[^>]*>[^<]*«Yedim» qeydi/);if(i>=0)h=h.slice(0,i)+nt+h.slice(i);}
  if(h.indexOf('cm233bdl')<0)h=h.replace(/(<button[^>]*data-go="#nutrition-goal"[^>]*>(?:(?!<\/button>)[\s\S])*<\/button>)/,`$1<button class="lnk sm cm233bdl" data-go="#nutrition-body">${t('Ölçüləri dəyiş')}</button>`);}
 return h;}
/* F16 · «Sənə uyğun»: arıqlama məqsədində desert yoxdur (MÜVƏQQƏTİ QAYDA — Dr. Emil təsdiqləməlidir) */
/* X3 (V3.1.232): tərkibi mətbəx tərəfindən təsdiqlənməmiş yemək (allergen tərkibdən çıxarılıb: granola, yulaf, lavaş…) «Sənə uyğun»da göstərilmir */
const unconf=it=>!!(it&&Array.isArray(it.alInf)&&it.alInf.length);
/* ═════ X21 (V3.1.233) · ALLERGİYA TƏHLÜKƏSİZLİYİ (sərhəd P0, R3-P2-01). Tur 3: «Sənə uyğun · allergiya yoxlanıb»da Teriyaki toyuq bowl (sousu açılmayıb),
   yemək səhifəsində «Qoz-fındıq tərkib məlumatında yoxdur». Qayda: istifadəçinin allergiyası (və ya pulsuz allergiya qeydi) varsa, TƏRKİBİ TƏSDİQLƏNMƏMİŞ yemək
   — allergeni tərkibdən çıxarılmış (alInf: granola, lavaş…) və ya mürəkkəb tərkib hissəsi olan (sous, marinad, dressing, granola, müsli, şokolad, pesto…) —
   heç bir «uyğun / allergiya yoxlanıb» siyahısına düşmür. Şübhədə — uyğun deyil (al222 qaydası ilə eyni istiqamət). Mərkəzi nöqtələr (hamısı render-dən ƏVVƏL):
   1) M.freeHit — core-un conflicts(it) və issuesOf(m) hər çağırışda oxuyur; yeməyin tərkib massivi (eyni obyekt) tanınır → «Tərkib təsdiqlənməyib» toqquşma kimi qayıdır:
      menyu kartı, «Allergiyama uyğun» süzgəci, axtarış, «Sənə uyğun» karuselləri, plandan KAHI yeməkləri, paket yoxlaması, səbət, yemək səhifəsi.
   2) M.conflicts — tərkib siyahısı olmayan yemək üçün (məs. Krep cake).
   3) MKCalc.okFor / kahiPath / nearestKahi / swapOptions — planın «KAHI-da oxşar» təklifi, «Dəyiş» variantları, avtomatik əvəz, sevimlilərdən əvəz,
      AI hərəkət kartı («Mənə yemək təklif et»), nahar/paket hovuzları, cm-commerce okIt.
   Plan resepti özü dəyişdirilmir — nişan alır («Tərkib təsdiqlənməyib»). Aşpaz tərkibi təsdiqləyəndə (data-da alInf boşalır, sous tərkibi açılır) qayda özü çəkilir.
   Data dəyişmir (heç nə silinmir). Söndürücü: ?s231=0 / ?s230=0 / sahib rejimi (bütün fayl). Founder/aşpaz: sous tərkibləri və alInf siyahısı (window.KAHI_AL222.added). */
const UNV_RX=/sous|marinad|marinə|dressing|granola|müsli|şokolad|pralin|nutella|pesto/i;
const UNV_L=t('Tərkib təsdiqlənməyib — KAHI-dan soruş');
const ingN=x=>String((Array.isArray(x)?x[0]:x)||'');
const hasAl=pr=>{pr=pr||{};return (pr.allergies||[]).length>0||!!String(pr.allergyNote||'').trim();};
/* Z1 (V3.1.234): bayraq BİR funksiyadadır — M.Z1.unvItem (ad + təsvir «d» + tərkib + alInf); köhnə ifadə ehtiyat kimi qalır */
const unvItem=it=>M.Z1?M.Z1.unvItem(it):!!it&&(!!(Array.isArray(it.alInf)&&it.alInf.length)||(Array.isArray(it.ing)&&it.ing.some(x=>UNV_RX.test(ingN(x))))||UNV_RX.test(String(it.n||'')));
const unvParts=it=>M.Z1?M.Z1.unvParts(it):(it=>{if(!it)return [];const o=[];(it.alInf||[]).forEach(x=>{if(x&&x[1])o.push(String(x[1]));});(it.ing||[]).forEach(x=>{const n=ingN(x);if(UNV_RX.test(n))o.push(n);});return [...new Set(o)];})(it);
const REC0=()=>window.V3REC||M.REC||{};
const recU=dish=>{const r=REC0()[dish];return !!r&&unvItem(Object.assign({n:dish},r));};
const byName=n=>(M.ITEMS||[]).find(it=>it&&it.n===n)||null;
/* plan yeməyi: KAHI yeməyi (kahiOnly) → yeməyin özü; resept → resept tərkibi; yoxdursa bağlı KAHI yeməyi */
const unvMeal=m=>M.Z1?M.Z1.unvMeal(m):(m=>{if(!m)return false;const it=m.mid&&M.BYID?M.BYID[m.mid]:null;if(m.kahiOnly&&it)return unvItem(it);if(REC0()[m.dish])return recU(m.dish)||(()=>{try{const kp=M.kahiOf&&M.kahiOf(m);return !!(kp&&kp.item&&unvItem(kp.item));}catch(e){return false;}})();return it?unvItem(it):!!(byName(m.dish)&&unvItem(byName(m.dish)));})(m);
let ingWM=null;const ingMap=()=>{if(ingWM)return ingWM;ingWM=new WeakMap();(M.ITEMS||[]).forEach(it=>{if(it&&Array.isArray(it.ing))ingWM.set(it.ing,it);});return ingWM;};
(function x21(){
 const oF=typeof M.freeHit==='function'?M.freeHit:null;
 M.freeHit=function(ings){const r=(oF?oF.apply(this,arguments):[])||[];try{if(ings&&typeof ings==='object'&&hasAl(P())){const it=ingMap().get(ings);if(it&&unvItem(it)&&r.indexOf(UNV_L)<0)return r.concat([UNV_L]);}}catch(e){}return r;};
 if(typeof M.conflicts==='function'){const oC=M.conflicts;M.conflicts=function(it){const r=oC.apply(this,arguments)||[];try{if(it&&(it.id||it.n)&&hasAl(P())&&unvItem(it)&&r.indexOf(UNV_L)<0)return r.concat([UNV_L]);}catch(e){}return r;};}
 const CAL=window.MKCalc;if(!CAL||CAL.__x21)return;CAL.__x21=1;
 const fI=(items,prof)=>hasAl(prof)&&Array.isArray(items)?items.filter(it=>!unvItem(it)):items;
 if(typeof CAL.okFor==='function'){const o=CAL.okFor;CAL.okFor=function(it,prof){const r=o.apply(this,arguments);if(!r)return r;try{if(hasAl(prof)&&unvItem(it))return false;}catch(e){}return r;};}
 if(typeof CAL.nearestKahi==='function'){const o=CAL.nearestKahi;CAL.nearestKahi=function(m,items,prof,tol){return o.call(this,m,fI(items,prof),prof,tol);};}
 if(typeof CAL.kahiPath==='function'){const o=CAL.kahiPath;CAL.kahiPath=function(m,items,byId,prof){return o.call(this,m,fI(items,prof),byId,prof);};}
 if(typeof CAL.swapOptions==='function'){const o=CAL.swapOptions;CAL.swapOptions=function(m,items,pd,rec,prof,n){if(!hasAl(prof))return o.apply(this,arguments);
  const R0=rec||{};return o.call(this,m,fI(items,prof),(pd||[]).filter(d=>!(d&&R0[d.dish]&&unvItem(Object.assign({n:d.dish},R0[d.dish])))),rec,prof,n);};}
})();
/* göstəriş: «Allergen: Tərkib təsdiqlənməyib…» → yalnız «Tərkib təsdiqlənməyib — KAHI-dan soruş» (route çıxışında, FIXR ilə) */
const X21FIX=[new RegExp('(⚠\\s*)?'+t('Allergen')+':\\s*'+UNV_L.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),'⚠ '+UNV_L];
/* planda nişan: tərkibi təsdiqlənməmiş plan yeməyi (sous pill-i olmayanlar da) */
function planBadges(h){if(!hasAl(P())||h.indexOf('m313')<0)return h;const x=document.createElement('template');x.innerHTML=h;let ch=false;
 x.content.querySelectorAll('.meal.m313').forEach(el=>{const b=el.querySelector('.dname b');if(!b)return;const dish=b.textContent.trim();const pill=el.querySelector('.un195');
  const id=(el.querySelector('.dname[data-go]')||{dataset:{}}).dataset.go;const mid=id&&/^#nutrition-meal-/.test(id)?id.replace('#nutrition-meal-',''):'';
  const ki=mid&&M.BYID?M.BYID[mid]:null; /* sifariş olunan KAHI yeməyi (dəqiq bağlantı) də yoxlanır */
  const u=recU(dish)||(ki&&unvItem(ki))||(!REC0()[dish]&&byName(dish)&&unvItem(byName(dish)));
  if(pill){if(pill.textContent!==t('Sous tərkibi təsdiqlənməyib — KAHI-dan soruş')){pill.textContent=t('Sous tərkibi təsdiqlənməyib — KAHI-dan soruş');ch=true;}return;}
  if(!u)return;const s=document.createElement('small');s.className='pill w un195 cm233u';s.textContent=t('Tərkib təsdiqlənməyib — KAHI-dan soruş');
  const parts=unvParts(recU(dish)?Object.assign({n:dish},REC0()[dish]):ki||byName(dish));if(parts.length)s.title=parts.join(', ');
  const dn=el.querySelector('.dname');if(dn)dn.after(s);ch=true;});
 if(!ch)return h;const dv=document.createElement('div');dv.appendChild(x.content);return dv.innerHTML;}
function fitLose(h){let tg=null;try{tg=M.target&&M.target();}catch(e){}const per=(tg||1800)/3;const lose=P().goal==='lose';const bad=it=>(lose&&isDes(it))||unconf(it)||(hasAl(P())&&unvItem(it));
 const x=document.createElement('template');x.innerHTML=h;const box=x.content.querySelector('.k34pop.v141f');if(!box)return h;
 const ids=[];box.querySelectorAll('.k34r').forEach(b=>{const id=(b.dataset.go||'').replace('#nutrition-meal-','');const it=M.BYID&&M.BYID[id];if(it&&bad(it))b.remove();else ids.push(id);});
 const need=8-ids.length;if(need>0){const L=(M.ITEMS||[]).filter(it=>it&&it.img&&it.kcal&&!bad(it)&&!ids.includes(it.id)&&!(M.conflicts&&M.conflicts(it).length)).sort((a,b)=>Math.abs(a.kcal-per)-Math.abs(b.kcal-per)).slice(0,need);
  const money=v=>v?(Math.round(v*100)/100).toString().replace('.',',')+' ₼':'';
  L.forEach(it=>{const d=document.createElement('template');d.innerHTML=`<button class="k34r" data-go="#nutrition-meal-${E(it.id)}"><span class="k34ri"><img src="${(window.IMGD&&window.IMGD[it.img])||''}" alt="" loading="lazy"><span class="v141ok">${t('uyğun')}</span></span><span class="k34rt"><b>${E(t(it.n))}</b><span class="k34dm"><span>${it.kcal} kkal</span>${it.p?`<span>${money(it.p)}</span>`:''}</span></span></button>`;box.appendChild(d.content);});}
 const w=x.content.querySelector('p.v141w');if(lose&&w&&!/desert/.test(w.textContent))w.insertAdjacentText('beforeend',' · '+t('arıqlama: desert yoxdur'));
 const dv=document.createElement('div');dv.appendChild(x.content);return dv.innerHTML;}
/* F16 · Plan ara öyünləri: «Çəki azaltmaq» → ara öyünlərin cəmi ≤ günün 15%-i, desert yox.
   MÜVƏQQƏTİ QAYDA — Dr. Emil təsdiqləməlidir. Əvəz: mövcud «dəyiş» mexanizmi (ST.swaps), yalnız allergiya yoxlamasından keçən ara öyün planı yeməkləri;
   istifadəçinin öz seçimi (dəyiş / orijinalı qaytar) üstündür. Məqsəd dəyişəndə bu qaydanın əvəzləri geri götürülür. */
const F16CAP=0.15;
const f16mark=()=>{const s=S();s.cm231f16=s.cm231f16||{};return s.cm231f16;};
let f16sig='';
function f16(){if(!hasPlan())return false;const mk=f16mark();const sw=S().swaps=S().swaps||{};let ch=false;
 if(P().goal!=='lose'){Object.keys(mk).forEach(k=>{if(mk[k]===1&&sw[k]){delete sw[k];ch=true;}delete mk[k];});if(ch)f16sig='';return ch;}
 let n=null;try{n=M.needOf();}catch(e){}const T=M.tier();const sig=[T,n&&n.kcal,JSON.stringify(sw),JSON.stringify(P().allergies),(P().sensi||[]).length,P().meals].join('|');if(sig===f16sig)return false;
 if(!n||!n.kcal){f16sig=sig;return false;}const cap=Math.round(n.kcal*F16CAP);
 const pool=(M.ALLPLAN||[]).filter((x,i,a)=>x&&x.slot==='Qəlyanaltı'&&x.kcal>0&&!isDes(x)&&a.findIndex(y=>y.dish===x.dish)===i).sort((a,b)=>b.kcal-a.kcal);
 const cnt={};for(let d=1;d<=7;d++){try{(M.dayMeals(d)||[]).forEach(m=>{if(m&&m.slot==='Qəlyanaltı')cnt[m.dish]=(cnt[m.dish]||0)+1;});}catch(e){}}
 for(let d=1;d<=7;d++){let ms=[];try{ms=(M.dayMeals(d)||[]).filter(m=>m&&m.slot==='Qəlyanaltı');}catch(e){continue;}if(!ms.length)continue;
  const user=m=>{const k=T+':'+m.key;return mk[k]==='u'||(!!sw[k]&&!mk[k]);};
  const cand=ms.filter(m=>!user(m));const rep=new Set(cand.filter(isDes));
  const kept=()=>ms.filter(m=>!rep.has(m)).reduce((a,m)=>a+(+m.kcal||0),0);
  const minK=pool.length?pool[pool.length-1].kcal:60;
  while(kept()+rep.size*minK>cap){const nx=cand.filter(m=>!rep.has(m)).sort((a,b)=>b.kcal-a.kcal)[0];if(!nx)break;rep.add(nx);}
  if(!rep.size)continue;const used=new Set(ms.filter(m=>!rep.has(m)).map(m=>m.dish));
  [...rep].sort((a,b)=>b.kcal-a.kcal).forEach((m,ix,arr)=>{const left=arr.length-ix;const bud=(cap-kept()-[...rep].filter(x=>x.cm231new).reduce((a,x)=>a+x.cm231new,0))/left;
   const ok=pool.filter(c=>!used.has(c.dish)&&!(M.issuesOf&&M.issuesOf(Object.assign({},m,c,{kahiOnly:false})).bad));
   const fit=ok.filter(c=>c.kcal<=bud).sort((x,y)=>(cnt[x.dish]||0)-(cnt[y.dish]||0)||y.kcal-x.kcal); /* həftə üzrə az təkrarlanan, sonra büdcəyə ən yaxın */
   const pick=fit[0]||ok[ok.length-1];if(!pick)return;used.add(pick.dish);cnt[pick.dish]=(cnt[pick.dish]||0)+1;if(cnt[m.dish])cnt[m.dish]--;m.cm231new=pick.kcal;
   const k=T+':'+m.key;if(!(sw[k]&&sw[k].type==='p'&&sw[k].dish===pick.dish)){sw[k]={type:'p',dish:pick.dish};mk[k]=1;ch=true;}});}
 if(ch){try{M.save();}catch(e){}f16sig='';}else f16sig=sig;return ch;}
wrapA('unswap',function(o,args){try{const k=M.tier()+':'+args[0].dataset.k;const mk=f16mark();if(mk[k]===1)mk[k]='u';}catch(e){}return o.apply(this,args);});
wrapA('swap',function(o,args){try{const [d,i]=args[0].dataset.k.split(':');const k=M.tier()+':'+d+':'+i;const mk=f16mark();if(mk[k])delete mk[k];}catch(e){}return o.apply(this,args);});

/* ═════ F15 · Çəki/yaş dəyişəndə «Plan yeniləndi: X → Y kkal» (toast + Planım-da kart) */
function kcalWatch(){if(!hasPlan()||H()==='#nutrition-body')return; /* X22: ölçü qaralaması yazılarkən «Plan yeniləndi» yox */let n=null;try{n=M.needOf();}catch(e){}if(!n||!n.kcal)return;const u=ui();const prev=u.cm231kc;
 if(prev==null){u.cm231kc=n.kcal;try{M.save();}catch(e){}return;}
 if(prev!==n.kcal){u.cm231kc=n.kcal;u.cm231chg={from:prev,to:n.kcal,at:M.TODAY()};try{M.save();}catch(e){}if(M.toast)M.toast(t('Plan yeniləndi')+': '+prev+' → '+n.kcal+' '+t('kkal'));}}

/* ═════ F7 · Mütəxəssis müraciəti: ad + telefon, uğur mətni, xidmət sətirləri, «Yeni vaxtı göndər», ləğvdə təsdiq, tarixçə, ixtisaslar */
const mxU=()=>{const u=ui();u.mx26=u.mx26||{};return u.mx26;};
const mxReq=()=>{const s=S();s.mx26=s.mx26||{req:[]};s.mx26.req=s.mx26.req||[];return s.mx26.req;};
const careReq=()=>{const s=S();s.care=s.care||{req:[],sel:[]};s.care.req=s.care.req||[];return s.care.req;};
const docN=id=>{try{return (M.MX26&&M.MX26.BY[id]&&M.MX26.BY[id].n)||id||'';}catch(e){return id||'';}};
const SVCN={online:'Onlayn konsultasiya',clinic:'Klinikada qəbul',plan:'Fərdi plan və izləmə'};
const loggedIn=()=>{try{return !!(LEG().loggedIn&&LEG().loggedIn());}catch(e){return false;}};
function cdraft(){mem236();const u=ui();const c=u.cm231c=u.cm231c||{};if(c.nm==null)c.nm=P().name||'';
 if(c.ph==null)c.ph=digs((S().acct||{}).phone)||digs((u.ck42||{}).ph)||digs((u.subd||{}).phone)||'';c.lab=c.lab||{};return c;}
/* X5 (V3.1.232): «Analiz nəticəsi (könüllü)» — müraciətlə birlikdə mütəxəssisə gedən dəyərlər (fayl yükləmə/həkim kodu tələb olunmur) */
const LABF=[['a1c','HbA1c, %','məs. 5,9',3,20],['glu','Aclıq qlükozası, mmol/L','məs. 5,8',1,40],['chol','Ümumi xolesterin, mmol/L','məs. 5,2',1,20],['dt','Analiz tarixi','',0,0],['oth','Digər (adı və dəyəri)','məs. TSH 2,1',0,0]];
const labTxt=lab=>{if(!lab)return '';return LABF.filter(f=>lab[f[0]]!=null&&String(lab[f[0]]).trim()!=='').map(f=>f[0]==='dt'?t('tarix')+' '+fd(lab.dt):f[0]==='oth'?String(lab.oth).trim():t(f[1].split(',')[0])+' '+String(lab[f[0]]).replace('.',',')+(f[1].indexOf(',')>0?' '+f[1].split(', ')[1]:'')).join(' · ');};
/* V3.1.236 (R6-P4-04): audit və razılıq siyahısı yalnız SAHƏ ADLARINI saxlayır (dəyər yox) */
const labNames236=lab=>{if(!lab)return '';return LABF.filter(f=>lab[f[0]]!=null&&String(lab[f[0]]).trim()!=='').map(f=>f[0]==='oth'?t('digər analiz'):f[0]==='dt'?t('analiz tarixi'):t(f[1].split(',')[0])).join(', ');};
const noteNames236=n=>String(n||'').split(' · ').map(z=>z.replace(/\s*[\d.,]+(\s*(%|mmol\/L))?\s*$/,'').replace(/^tarix\s.*$/,t('analiz tarixi')).trim()).filter(Boolean).join(', ');
function labBlock(c){const L=c.lab||{};const er=c.err||{};const any=Object.keys(L).some(k=>String(L[k]||'').trim())||LABF.some(f=>er['lab_'+f[0]]);
 const fld=f=>{const k=f[0];const e=er['lab_'+k];const typ=k==='dt'?'type="date" max="'+M.TODAY()+'"':k==='oth'?'type="text" maxlength="80"':'type="text" inputmode="decimal" maxlength="5"';
  return `<label class="f">${t(f[1])}<input ${typ} id="cm232l_${k}" data-act="cm232lab" data-k="${k}"${f[2]?` placeholder="${E(t(f[2]))}"`:''} value="${E(L[k]||'')}"${e?' aria-invalid="true"':''}>${e?`<small class="cm231fe" role="alert">${E(t(e))}</small>`:''}</label>`;};
 return `<details class="cm232lab"${any?' open':''}><summary>${t('Analiz nəticəsi (könüllü)')}</summary><small class="muted">${t('Son analizin varsa, rəqəmləri yaz — mütəxəssis görüşdən əvvəl baxır. Fayl və həkim kodu lazım deyil.')}</small>
 <div class="g">${LABF.slice(0,4).map(fld).join('')}</div>${fld(LABF[4])}</details>`;}
function contactBlock(){const c=cdraft();const er=c.err||{};
 return `<section class="cm231cf cm230keep" aria-label="${E(t('Əlaqə məlumatın'))}"><b>${t('Koordinator səninlə necə əlaqə saxlasın?')}</b>
 <label class="f">${t('Adın')}<input type="text" id="cm231nm" data-act="cm231in" data-k="nm" autocomplete="name" maxlength="40" value="${E(c.nm||'')}"${er.nm?' aria-invalid="true"':''}>${er.nm?`<small class="cm231fe" role="alert">${E(t(er.nm))}</small>`:''}</label>
 <label class="f">${t('Telefon')}<span class="cm231ph"><span class="pref">+994</span><input type="tel" id="cm231ph" data-act="cm231in" data-k="ph" inputmode="tel" autocomplete="tel-national" placeholder="50 312 48 96" maxlength="14" value="${E(fmtPh(c.ph||''))}"${er.ph?' aria-invalid="true"':''}></span>${er.ph?`<small class="cm231fe" role="alert">${E(t(er.ph))}</small>`:''}</label>
 <small class="muted">${t('Koordinator bu nömrəyə zəng edəcək. Ad və nömrə profilində yadda qalır.')}</small></section>`;} /* F2: analiz dəyərləri yalnız sağlamlıq blokunda (healthBlock) */
M.INPUT.cm231in=a=>{const c=cdraft();const k=a.dataset.k;c[k]=k==='ph'?digs(a.value):a.value.slice(0,40);if(c.err&&c.err[k]){delete c.err[k];const s=a.closest('label')&&a.closest('label').querySelector('.cm231fe');if(s)s.remove();a.removeAttribute('aria-invalid');}M.save();};
M.INPUT.cm232lab=a=>{const c=cdraft();const k=a.dataset.k;let v=a.value;if(k!=='dt'&&k!=='oth'){const nv=v.replace(/[^0-9.,]/g,'').replace(/([.,].*)[.,]/g,'$1');if(nv!==v){v=nv;a.value=nv;}}c.lab[k]=v.slice(0,80);
 if(c.err&&c.err['lab_'+k]){delete c.err['lab_'+k];const s=a.closest('label')&&a.closest('label').querySelector('.cm231fe');if(s)s.remove();a.removeAttribute('aria-invalid');}M.save();};
if(M.CHANGE)M.CHANGE.cm232lab=M.INPUT.cm232lab;
/* bütün sahələr birdən yoxlanır (X14: xətalar bir-bir yox) */
function contactOk(){const c=cdraft();const nm=document.getElementById('cm231nm'),ph=document.getElementById('cm231ph');if(nm)c.nm=nm.value.trim().slice(0,40);if(ph)c.ph=digs(ph.value);
 LABF.forEach(f=>{const i=document.getElementById('cm232l_'+f[0]);if(i)c.lab[f[0]]=i.value.slice(0,80);});
 const er={};if(String(c.nm||'').trim().length<2)er.nm='Adını yaz';if(!RX.test(c.ph||''))er.ph='Nömrəni 9 rəqəmlə yaz: məs. 50 312 48 96';else{const d7=String(c.ph||'').replace(/\D/g,'').slice(-7);if(/^(\d)\1+$/.test(d7)||'1234567'.includes(d7)||'7654321'.includes(d7))er.ph='Bu nömrə real görünmür — öz mobil nömrəni yaz';} /* V3.1.499 E-04 */
 LABF.forEach(f=>{const v=String(c.lab[f[0]]||'').trim();if(!v)return;if(f[0]==='dt'){if(v>M.TODAY())er.lab_dt='Tarix gələcəkdə ola bilməz';return;}if(f[0]==='oth')return;
  const n=parseFloat(v.replace(',','.'));if(isNaN(n)||n<f[3]||n>f[4])er['lab_'+f[0]]=t('Dəyər')+' '+f[3]+'–'+f[4]+' '+t('arası olmalıdır');});
 c.err=er;M.save();return !Object.keys(er).length;}
function saveContact(x,hc){const c=cdraft();const p=P();if(c.nm)p.name=String(c.nm).trim().slice(0,40);const a=S().acct=S().acct||{};
 if(RX.test(c.ph||'')&&(!digs(a.phone)||!loggedIn()))a.phone='+994'+c.ph;if(x&&!hc){delete x.lab;if(x.msg)x.msg='';if(x.note)x.note='';} /* F2: sağlamlıq razılığı yoxdursa sual/qeyd/analiz qeydə yazılmır */
 if(x){x.nm=p.name;x.ph=c.ph;if(hc){const lab={};LABF.forEach(f=>{const v=String((c.lab||{})[f[0]]||'').trim();if(v)lab[f[0]]=v;});if(Object.keys(lab).length)x.lab=lab;}}delete ui().cm231c;mem236();}
const okTxt=()=>t('Real xidmətdə koordinator 1 iş günü ərzində zəng edəcək'); /* F2 (A4-04): maketdə heç kim zəng etmir — vəd real xidmətə aiddir */
const firstErr=()=>scrollEl('#view [aria-invalid="true"],#view .cm231fe,#view .cm232ce');
/* ═════ V3.1.239 · F2 (Faza 0.3, A4-01/02/05/18) · VAHİD RAZILIQ: bütün sorğu formaları (E3 görüş, köhnə c62 klinika/analiz/check-up, köhnə mx26) eyni modeldə:
   1) görüş/əlaqə razılığı (məcburi) — ad, telefon, xidmət, vaxt → KAHI koordinatoru + mütəxəssis/klinika;
   2) sağlamlıq məlumatı (könüllü, health_data) — sual/qeyd və analiz dəyərləri YALNIZ bununla göndərilir və saxlanılır, YALNIZ mütəxəssisə/klinikaya (koordinator görmür);
   3) qonaq üçün minimal hüquqi qapı (TOS + PRV + 18+, bir qutu) — göndərişdə reyestrə (M.LEGAL) TOS/PRV/AGE yazılır; hesabı olan və ya əvvəl vermiş istifadəçiyə göstərilmir.
   Mətnlər v1.0 — hüquqşünas təsdiqi gözlənilir (bu qeyd yalnız sahib rejimində görünür; customer-mode.js). */
const F2V='1.0';
const gateNeed=()=>{try{const lg=LEG();if(lg.loggedIn&&lg.loggedIn())return false;return !(lg.st&&lg.st('TOS')&&lg.st('PRV')&&lg.st('AGE'));}catch(e){return true;}};
const GT={on:false,err:false}; /* yaddaşda — göndərişdən sonra sıfırlanır */
function gateHTML(){if(!gateNeed())return '';
 return `<div class="f2gate cm230keep"><button class="chk wide f2g" data-act="f2gate" aria-pressed="${GT.on}"${GT.err?' aria-invalid="true" aria-describedby="f2gerr"':''}><span class="bx">${GT.on?sv('check',12):''}</span><span class="grow">${t('İstifadə şərtləri və Məxfilik siyasəti ilə razıyam, 18 yaşım var')}</span></button>
 <small class="f2gl"><button class="lnk" data-go="#legal-doc-TOS">${t('İstifadə şərtləri')}</button> · <button class="lnk" data-go="#legal-doc-PRV">${t('Məxfilik siyasəti')}</button></small>${GT.err?`<small class="cm231fe" id="f2gerr" role="alert">${t('Göndərmək üçün şərtlərlə razılığı işarələ')}</small>`:''}</div>`;}
const gateOk=()=>!gateNeed()||GT.on;
function gateGive(src){if(!gateNeed()){GT.on=false;GT.err=false;return;}try{const lg=LEG();['TOS','PRV','AGE'].forEach(k=>{if(!lg.st(k))lg.give(k,src);});}catch(e){console.error('f2 gate',e);}GT.on=false;GT.err=false;}
A.f2gate=()=>{GT.on=!GT.on;GT.err=false;M.render(true);};
/* köhnə formaların (c62 klinika/analiz, mx26) sağlamlıq qutusu: vəziyyət forma ünvanına bağlıdır (başqa formaya keçmir) */
const hcU=k=>k==='mx'?mxU():careU();
const hcOn=k=>{const u=hcU(k);return !!u.hc&&u.hcFor===H();};
A.f2hc=(a,v)=>{const k=v==='mx'?'mx':'care';const u=hcU(k);const on=!hcOn(k);u.hc=on;u.hcFor=on?H():'';
 if(!on){if(k==='mx')u.msg='';else u.note='';try{cdraft().lab={};const c=cdraft();if(c.err)Object.keys(c.err).forEach(z=>{if(/^lab_/.test(z))delete c.err[z];});}catch(e){}}
 M.save();M.render(true);if(on)scrollEl('#view .f2hb');};
const HC_HINT=()=>t('Sağlamlıq sualını yalnız sağlamlıq razılığı ilə göndərə bilərsən');
/* sağlamlıq bloku: qutu + (işarəlidirsə) sual/qeyd sahəsi və analiz dəyərləri; who = alıcının adı (yalnız o görür) */
function healthBlock(k,who,noteHTML,withLab){const on=hcOn(k);
 return `<div class="f2hb cm230keep"><button class="chk wide e3c" data-act="f2hc" data-v="${k}" aria-pressed="${on}"><span class="bx">${on?sv('check',12):''}</span><span class="grow"><b>${t('Sağlamlıq məlumatı (könüllü)')}</b><br><small>${t('Sualımı/qeydimi və analiz nəticələrimi yalnız')} ${E(who)} ${t('görsün — KAHI koordinatoru görmür.')}</small></span></button>
 ${on?`${noteHTML||''}${withLab?labBlock(cdraft()):''}`:`<small class="muted f2hint">${HC_HINT()}.</small>`}</div>`;}
/* sorğu qeydinə razılıq: görüş (məcburi) + health_data; sağlamlıq auditi yalnız sahə adları ilə (HDT) */
function consentRec(x,hc,to,src){const now=new Date().toISOString();x.consent={booking:{granted:true,version:F2V,at:now},health_data:{granted:!!hc,version:F2V,at:hc?now:null}};
 if(hc){const f=[];if(x.msg||x.note)f.push(t('sual'));if(x.lab)f.push(labNames236(x.lab));try{LEG().log('HDT','verdi',src,{v:F2V,rid:x.id,to:to+' ('+t('yalnız mütəxəssis')+')',note:f.length?t('sahələr')+': '+f.join(', '):t('dəyər yazılmayıb')});}catch(e){}}}
/* X8 (V3.1.232): razılıq yoxlaması handler-in İÇİNDƏ, hər yolda (yeni müraciət, vaxtı dəyiş, Enter). Razılıq HƏMİN alıcıya bağlıdır (okFor):
   başqa həkimin səhifəsində işarələnmiş qutu yeni həkimə keçmir — tur 2-də görünən «razılıqsız göndəriş»in ən ehtimal səbəbi budur. */
const curDoc=()=>{const m=/^#experts-([^?]+)/.exec(location.hash||'');return m&&m[1]!=='all'?m[1]:'';};
wrapA('mx26c',function(o,args){const u=mxU();u.okFor=u.ok?'':curDoc();if(u.cm232e)delete u.cm232e.ok;return o.apply(this,args);}); /* okFor render-dən ƏVVƏL (upd dərhal çəkir) */
wrapA('mx26req',function(o,args){const u=mxU();const eid=u.cm230edit;const v=(args[1]!=null?args[1]:(args[0]&&args[0].dataset&&args[0].dataset.v))||curDoc();
 const di=document.getElementById('mx26d');const day=(di&&di.value)||u.day||'';if(di)u.day=di.value;const mi=document.getElementById('mx26m');if(mi)u.msg=mi.value;
 const hc=hcOn('mx');if(!hc){u.msg='';try{cdraft().lab={};}catch(e){}} /* F2: sual və analiz yalnız sağlamlıq razılığı ilə */
 const cok=contactOk();const ce={};if(day&&day<=M.TODAY())ce.day='Gün sabahdan tez ola bilməz — sabah və ya sonrakı günü seç';
 const okNow=!!u.ok&&(u.okFor===v||(!!eid&&u.cm230doc===v));if(!okNow)ce.ok='Göndərmək üçün razılıq qutusunu işarələ';
 if(!gateOk()){GT.err=true;ce.gate=1;}
 u.cm232e=ce;u.err='';if(!okNow)u.ok=false;M.save();
 if(!cok||Object.keys(ce).length){M.render(true);firstErr();return;}
 const n0=mxReq().length;const r=o.apply(this,args);
 if(u.err){M.render(true);firstErr();return r;}
 const L=mxReq();const nw=eid&&!u.cm230edit?L.find(x=>x.id===eid):(L.length>n0?L[0]:null);
 if(nw){saveContact(nw,hc);gateGive('Mütəxəssislər · sorğu');if(eid){nw.chg=M.TODAY();resched236(nw);}else{recordShare('mütəxəssis müraciəti',t('KAHI koordinatoru')+', '+docN(nw.doc),nw.id,'');consentRec(nw,hc,docN(nw.doc),'Mütəxəssislər · sorğu');}
  delete u.cm232e;u.okFor='';u.hc=false;u.hcFor='';M.save();M.render(true);
  if(M.toast)M.toast((eid?t('Vaxt dəyişdirildi'):t('Müraciət göndərildi'))+' — '+okTxt().replace(/^R/,'r'));}
 return r;});
A.cm231svc=(a,v)=>{const u=mxU();u.svc=v;u.tab='book';u.err='';M.save();
 /* V3.1.514b CL P8-F5: forma açılanda xidmət seçili gəlsin və ekran formaya sürüşsün (əvvəl yalnız tab sırasına) */
 if(S514){try{const m=/^#experts-([^-?]+)$/.exec((location.hash||'').split('?')[0]);if(m&&(v==='online'||v==='clinic')){const s=bkS(m[1]);if(s.svc!==v){s.svc=v;s.slot='';s.day='';}}}catch(e){}}
 M.render(true);if(!S514){scrollEl('#view .seg');return;}
 raf(()=>setTimeout(()=>{const e=document.querySelector('#view #e3bk')||document.querySelector('#view .seg');if(!e)return;e.scrollIntoView({behavior:'smooth',block:'start'});const h=e.querySelector('.h2');if(h){h.setAttribute('tabindex','-1');try{h.focus({preventScroll:true});}catch(x){}}},120));};
const cancelledMx=doc=>mxReq().filter(x=>x&&x.st==='x'&&(!doc||x.doc===doc));
if(R.experts){const oE0=R.experts;R.experts=function(b){const u=mxU();if((!b||b==='all')&&u.tp==='metab')u.tp='';
 if(b&&b!=='all'&&u.ok&&u.okFor!==b&&!(u.cm230edit&&u.cm230doc===b)){u.ok=false;u.okFor='';}
 if(u.cm232e&&u.cm232for!==b){delete u.cm232e;}u.cm232for=b||'';return oE0.apply(this,arguments);};}
const cxRow=x=>`<div class="li"><span class="t"><b>${E(x.n||docN(x.doc))}</b><small class="muted">${[x.svc?t(SVCN[x.svc]||''):'',fd(x.day),t(x.slot||'')].filter(Boolean).map(E).join(' · ')}</small></span><span class="pill w">${x.xBy==='shr'?t('Razılıq geri götürüldü'):t('Ləğv edildi')}</span></div>`; /* Z9: razılığı geri götürməklə ləğv ayrıca adlanır */
const actMx=doc=>mxReq().find(x=>x&&x.doc===doc&&(x.st==='sent'||x.st==='e230'||x.st==='ok'));
wrapR('experts',(h,b)=>{const u=mxU();
 if(!b||b==='all'){
  h=h.replace(/<button class="chip" data-act="mx26tp" data-v="metab"[\s\S]*?<\/button>/,'').replace(/<section class="card"><b class="h2">[^<]*Tezliklə[^<]*<\/b>[\s\S]*?<\/section>/,'');
  const cx=cancelledMx();if(cx.length)h=h.replace(/(<section class="card"><b class="h2">[^<]*Konsultasiyalarım[^<]*<\/b>[\s\S]*?)(<\/section>)/,`$1<b class="cm231hh">${t('Ləğv edilənlər')}</b><div class="list">${cx.map(cxRow).join('')}</div>$2`);
  h=h.replace(/(<section class="card"><b class="h2">[^<]*Konsultasiyalarım[^<]*<\/b>[\s\S]*?)(<\/section>)/,`$1<button class="lnk" data-go="#care-inbox">${t('Bütün müraciətlərim')} ›</button>$2`);
  return h;}
 /* həkim səhifəsi */
 const x=document.createElement('template');x.innerHTML=h;const fx=x.content;let chg=false;
 fx.querySelectorAll('section.card .list > div.li').forEach(li=>{const bb=li.querySelector('.t > b');if(!bb)return;const k=Object.keys(SVCN).find(z=>t(SVCN[z])===bb.textContent.trim());if(!k)return;
  const bt=document.createElement('button');bt.className='li cm231svc';bt.dataset.act='cm231svc';bt.dataset.v=k;bt.setAttribute('aria-label',bb.textContent.trim()+' — '+t('qəbul formasını aç'));bt.innerHTML=li.innerHTML+`<span class="go">${t('Seç')} ›</span>`;li.replaceWith(bt);chg=true;});
 const ok=fx.querySelector('section.mx26ok');if(ok&&!ok.querySelector('.cm231ok')){const q=mxReq().find(z=>z.doc===b&&z.st==='sent');const bb=ok.querySelector(':scope > b');
  if(bb)bb.textContent='✓ '+(q&&q.chg?t('Vaxt dəyişdirildi — koordinator yeni vaxtı təsdiqləyəcək'):t('Müraciət göndərildi'));
  const p=document.createElement('p');p.className='cm231ok';p.textContent=okTxt()+(q&&q.ph?': +994 '+fmtPh(q.ph):'.');(bb||ok.firstChild)?(bb?bb.after(p):ok.prepend(p)):ok.appendChild(p);
  if(q&&q.lab){const s=document.createElement('small');s.className='muted';s.textContent=t('Analiz nəticən')+': '+labTxt(q.lab);p.after(s);}
  chg=true;}
 /* X14: həkim profilində aktiv müraciət — təkrar müraciətin qarşısı */
 const am=actMx(b);if(am&&u.tab!=='book'&&!fx.querySelector('.cm232act')){const hd=fx.querySelector('section.mx26h');const bt=document.createElement('button');bt.className='card cm232act cm230keep';bt.dataset.act='mx26tab';bt.dataset.v='book';
  bt.innerHTML=`<span class="t"><b>${t('Aktiv müraciətin var')}</b><small>${E([fd(am.day),t(am.slot||'')].filter(Boolean).join(' · '))} · ${t(am.st==='ok'?'Təsdiqləndi':'Göndərildi')}</small></span><span class="go">${t('Bax')} ›</span>`;if(hd)hd.after(bt);else fx.prepend(bt);chg=true;}
 /* X14: «… ilə danış» → «Görüş sorğusu göndər» */
 fx.querySelectorAll('[data-act="mx26talk"]').forEach(bt=>{bt.textContent=t('Görüş sorğusu göndər');chg=true;});
 const rq=fx.querySelector('[data-act="mx26req"]');
 if(rq){const chk=fx.querySelector('[data-act="mx26c"]');if(chk&&!fx.querySelector('.cm231cf')){const d=document.createElement('template');d.innerHTML=contactBlock();chk.before(d.content);}
  if(chk){const g=chk.querySelector('.grow');if(g)g.textContent=t('Görüş razılığı (məcburi): görüşü təşkil etmək üçün adım, telefonum, seçdiyim xidmət və vaxt KAHI koordinatoruna və bu mütəxəssisə göndərilsin');
   /* F2: sual sahəsi və analiz dəyərləri yalnız sağlamlıq razılığı blokunda */
   const ml=fx.querySelector('#mx26m');const mlab=ml?(ml.closest('label')||ml):null;let note='';if(mlab){note=mlab.outerHTML;mlab.remove();}
   if(!fx.querySelector('.f2hb')){const z=document.createElement('template');z.innerHTML=healthBlock('mx',docN(b),note,true)+gateHTML();chk.after(z.content);}}
  const ce=u.cm232e||{};const di=fx.querySelector('#mx26d');
  if(ce.day&&di){di.setAttribute('aria-invalid','true');const s=document.createElement('small');s.className='cm231fe';s.setAttribute('role','alert');s.textContent=t(ce.day);(di.closest('label')||di).appendChild(s);}
  if(ce.ok&&chk){chk.setAttribute('aria-invalid','true');const s=document.createElement('p');s.className='cm231fe cm232ce';s.setAttribute('role','alert');s.textContent=t(ce.ok);chk.after(s);}
  if(ce.day||ce.ok){const pe=fx.querySelector('p.err');if(pe)pe.textContent='';}
  if(!u.ok){rq.classList.add('cm231off');rq.setAttribute('aria-disabled','true');}
  rq.textContent=u.cm230edit&&u.cm230doc===b?t('Yeni vaxtı göndər'):t('Görüş sorğusu göndər');chg=true;}
 if(u.tab==='book'){const cx=cancelledMx(b);if(cx.length){const s=document.createElement('section');s.className='card flat';s.innerHTML=`<b class="cm231hh">${t('Əvvəlki müraciətlər')}</b><div class="list">${cx.slice(0,3).map(cxRow).join('')}</div>`;const nt=fx.querySelector(':scope > p.note');if(nt)nt.before(s);else fx.appendChild(s);chg=true;}}
 if(!chg)return h;const dv=document.createElement('div');dv.appendChild(fx);return dv.innerHTML;});
/* klinika / analiz forması (c62) + Müraciətlərim + sorğu detalı (#care-r-…) */
const careU=()=>{const u=ui();u.care=u.care||{};return u.care;};
wrapA('c62ok',function(o,args){const u=careU();u.okFor=u.ok?'':H();if(u.cm232e)delete u.cm232e.ok;return o.apply(this,args);});
wrapA('c62send',function(o,args){const u=careU();const n=document.getElementById('c62n');if(n)u.note=n.value;
 const hc=hcOn('care');if(!hc){u.note='';try{cdraft().lab={};}catch(e){}} /* F2: qeyd və analiz yalnız sağlamlıq razılığı ilə (app.html qeydi u.note-dan oxuyur) */
 const cok=contactOk();const okNow=!!u.ok&&u.okFor===H();const ce={};if(!okNow){ce.ok='Göndərmək üçün razılıq qutusunu işarələ';u.ok=false;}
 if(!gateOk()){GT.err=true;ce.gate=1;}
 u.cm232e=ce;u.err='';M.save();if(!cok||!okNow||ce.gate){M.render(true);firstErr();return;}
 const n0=careReq().length;const r=o.apply(this,args);const L=careReq();
 if(L.length>n0){const nw=L[0];saveContact(nw,hc);gateGive('Mütəxəssislər · klinika sorğusu');recordShare('klinika müraciəti',t('KAHI koordinatoru')+', CitoMed · '+(nw.n||''),nw.id,'');consentRec(nw,hc,'CitoMed · '+(nw.n||''),'Mütəxəssislər · klinika sorğusu');
  delete u.cm232e;u.okFor='';u.hc=false;u.hcFor='';M.save();M.render(true);if(M.toast)M.toast(t('Sorğu göndərildi — koordinator təsdiqləyəcək'));}
 return r;});
if(A.c62cx){const oX=A.c62cx;A.cm231cxok=function(a,v){delete ui().cm231cx;return oX(a,v);};A.c62cx=(a,v)=>{ui().cm231cx=v;M.save();M.render(true);scrollEl('#view .cm231cx');};A.cm231cxno=()=>{delete ui().cm231cx;M.save();M.render(true);};}
window.addEventListener('hashchange',()=>{const u=ui();let ch=false;if(u.cm231cx){delete u.cm231cx;ch=true;}if(u.cm232ed){delete u.cm232ed;ch=true;}
 const cu=u.care;if(cu&&cu.ok&&cu.okFor!==H()&&/^#care-req-/.test(H())){cu.ok=false;cu.okFor='';ch=true;}if(cu&&cu.cm232e&&!/^#care-req-/.test(H())){delete cu.cm232e;ch=true;}
 if(ch)try{M.save();}catch(e){}});
function cancelledAll(){const c=careReq().filter(r=>r&&r.st==='x');const mx=mxReq().filter(x=>x&&x.st==='x'&&!careReq().some(r=>r.mx===x.id));
 return c.map(r=>({n:r.n,day:r.day,slot:r.slot,xBy:r.xBy})).concat(mx.map(x=>({n:docN(x.doc),day:x.day,slot:x.slot,svc:x.svc,xBy:x.xBy})));}
/* X14: c62 sorğusunda vaxtı dəyiş (koordinator cavab verməmişdən əvvəl) */
const C62SLOT=['Səhər · 09–12','Gündüz · 12–16','Axşam · 16–19']; /* V3.1.233: app.html ilə eyni (16–19) */
const c62days=()=>{const o=[];let d=M.addDays(M.TODAY(),1);while(o.length<6){const w=new Date(d+'T12:00:00').getDay();if(w!==0)o.push(d);d=M.addDays(d,1);}return o;};
A.cm232ed=(a,v)=>{const r=careReq().find(x=>x.id===v);const u=ui();u.cm232ed=v;u.cm232nd={day:r&&c62days().includes(r.day)?r.day:c62days()[0],slot:r&&r.slot||C62SLOT[0]};M.save();M.render(true);scrollEl('#view .cm232ed');};
A.cm232edd=(a,v)=>{const u=ui();u.cm232nd=u.cm232nd||{};u.cm232nd.day=v;M.save();M.render(true);};
A.cm232eds=(a,v)=>{const u=ui();u.cm232nd=u.cm232nd||{};u.cm232nd.slot=v;M.save();M.render(true);};
A.cm232edx=()=>{const u=ui();delete u.cm232ed;delete u.cm232nd;M.save();M.render(true);};
A.cm232edok=()=>{const u=ui();const r=careReq().find(x=>x.id===u.cm232ed);const nd=u.cm232nd||{};if(!r||!nd.day){A.cm232edx();return;}
 if(nd.day===r.day&&nd.slot===r.slot){A.cm232edx();return;}r.day=nd.day;r.slot=nd.slot;r.chg=M.TODAY();r.th=r.th||[];r.th.push({t:t('Vaxtı dəyişdim')+': '+fd(nd.day)+' · '+t(nd.slot),me:1});
 if(r.mx){const x=mxReq().find(z=>z.id===r.mx);if(x){x.day=nd.day;x.slot=nd.slot;x.chg=M.TODAY();}}
 logResched236(r.id); /* V3.1.233 (R3-P1-01): slot da — ana ekran kartı eyni qeyddən oxuyur */
 delete u.cm232ed;delete u.cm232nd;M.save();M.render(true);if(M.toast)M.toast(t('Vaxt dəyişdirildi — koordinator yeni vaxtı təsdiqləyəcək'));};
A.cm232rs=(a,v)=>{const x=mxReq().find(z=>z.id===v);if(!x||!A.cm230rs)return;A.cm230rs(a,v);M.go('#experts-'+x.doc);scrollEl('#view .seg');};
function edBox(id){const nd=ui().cm232nd||{};const MONX=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];const WDX=['B','B.e','Ç.a','Ç','C.a','C','Ş'];
 return `<div class="cm232ed cm230keep" role="group" aria-label="${E(t('Yeni vaxt seç'))}"><b>${t('Yeni gün və vaxt')}</b><div class="chips">${c62days().map(d=>{const w=new Date(d+'T12:00:00');return `<button class="chip" data-act="cm232edd" data-v="${d}" aria-pressed="${d===nd.day}">${WDX[w.getDay()]} ${w.getDate()} ${MONX[w.getMonth()]}</button>`;}).join('')}</div>
 <div class="chips">${C62SLOT.map(s=>`<button class="chip" data-act="cm232eds" data-v="${E(s)}" aria-pressed="${s===nd.slot}">${t(s)}</button>`).join('')}</div>
 <div class="row wrap"><button class="btn sm" data-act="cm232edok">${t('Yeni vaxtı göndər')}</button><button class="btn o sm" data-act="cm232edx">${t('Dəyişmədən çıx')}</button></div></div>`;}
wrapR('care',(h,b)=>{
 /* X20: başlıq ardıcıllığı — render-dən əvvəl (reload-dan sonra da eyni) */
 h=h.replace(/(<p class="ey[^"]*">)\s*(?:SAĞLAMLIĞIM|Sağlamlığım)\s*(<\/p>)/g,'$1'+t('Mütəxəssislər')+'$2').replace(/(<button class="back"[^>]*data-go="#care"[^>]*>(?:<svg[\s\S]*?<\/svg>)?)\s*Sağlamlığım\s*</g,'$1 '+t('Mütəxəssislər')+'<');
 if(b==='req'){const u=careU();
  if(h.indexOf('cm231cf')<0)h=h.replace(/(<button class="chk wide" data-act="c62ok")/,contactBlock()+'$1');
  h=h.replace(/(data-act="c62ok"[^>]*>[\s\S]*?<span class="grow">)[^<]*(<\/span>)/,'$1'+t('Sorğu razılığı (məcburi): sorğunu təşkil etmək üçün adım, telefonum, seçdiyim xidmət və vaxt KAHI koordinatoruna və CitoMed klinikasına göndərilsin')+'$2');
  /* F2: qeyd sahəsi və analiz dəyərləri yalnız sağlamlıq razılığı blokunda; analiz/check-up SİFARİŞİNDƏ analiz nəticəsi soruşulmur (A4-29) */
  if(h.indexOf('f2hb')<0){const kind=location.hash.replace(/^#care-req-/,'').split('-')[0];let note='';
   h=h.replace(/<label class="f">[^<]*<textarea id="c62n"[\s\S]*?<\/textarea><\/label>/,m0=>{note=m0;return '';});
   h=h.replace(/(<button class="chk wide"[^>]*data-act="c62ok"[\s\S]*?<span class="grow">[^<]*<\/span><\/button>)/,m0=>m0+healthBlock('care',t('CitoMed klinikasının həkimi'),note,kind==='svc'||kind==='doc'));
   h=h.replace(/(<div class="c62sticky"><button class="btn full[^"]*"[^>]*data-act="c62send")/,m0=>gateHTML()+m0).replace(/<h1 class="h1">Onlayn qeydiyyat<\/h1>/,`<h1 class="h1">${t('Klinikaya sorğu')}</h1>`);}
  const ce=u.cm232e||{};if(ce.ok){h=h.replace(/<button class="chk wide" data-act="c62ok"/,'<button class="chk wide" aria-invalid="true" data-act="c62ok"').replace(/<p class="err" role="alert">[^<]*<\/p>/,`<p class="cm231fe cm232ce" role="alert">${E(t(ce.ok))}</p>`);}
  if(!u.ok)h=h.replace(/<button class="btn full" data-act="c62send"/,'<button class="btn full cm231off" aria-disabled="true" data-act="c62send"');}
 if(b==='r'){const id=location.hash.replace(/^#care-r-/,'');const r=careReq().find(x=>x.id===id)||null;const mxr=!r&&/^m/.test(id)?mxReq().find(x=>'m'+x.id===id):null;
  const st=r?r.st:(mxr?mxr.st:'');
  if(st==='x'){h=h.replace(/(<\/header>)/,`$1<p class="pill w" role="status">${t('Ləğv edildi')}</p>`).replace(/<button class="btn o full c62sim"[\s\S]*?<\/button>/,'').replace(/<button class="lnk c62cx"[\s\S]*?<\/button>/,'');}
  else{const stg=r?(r.stg||0):0;const chg=(r&&r.chg)||(mxr&&mxr.chg);
   if(h.indexOf('f2mk')<0)h=h.replace(/(<\/header>)/,`$1<p class="note w f2mk cm230keep" role="note">${t('Maket: sorğu real deyil — heç kim zəng etməyəcək')}</p>`);
   if(stg<2)h=h.replace(/(<\/header>)/,`$1<p class="cm231ok">${chg?t('Vaxt dəyişdirildi')+' — '+okTxt().replace(/^R/,'r'):okTxt()}${(r||mxr)&&(r||mxr).ph?': +994 '+E(fmtPh((r||mxr).ph)):'.'}</p>`);
   if(mxr&&mxr.chg)h=h.replace(/(<section class="card c62th"><b>[^<]*<\/b>[\s\S]*?<\/div>)/,`$1<div class="c62m me"><small>${t('Sən')}</small><p>${t('Vaxtı dəyişdim')}: ${E(fd(mxr.day))} · ${E(t(mxr.slot||''))}</p></div>`);
   const lab=(r&&r.lab)||(mxr&&mxr.lab);if(lab)h=h.replace(/(<section class="card c62th">)/,`<section class="card flat"><b>${t('Göndərdiyin analiz nəticəsi')}</b><small class="muted">${E(labTxt(lab))}</small></section>$1`);
   if(ui().cm231cx===id)h=h.replace(/<button class="lnk c62cx" data-act="c62cx" data-v="([^"]+)">[^<]*<\/button>/,(m0,v)=>`<div class="cm231cx" role="alertdialog" aria-label="${E(t('Müraciəti ləğv etmək istəyirsən?'))}"><b>${t('Müraciəti ləğv etmək istəyirsən?')}</b><div class="row"><button class="btn sm danger" data-act="cm231cxok" data-v="${v}">${t('Müraciəti ləğv et')}</button><button class="btn o sm" data-act="cm231cxno">${t('Xeyr, saxla')}</button></div></div>`);
   else if(stg<2){const btn=r?(ui().cm232ed===r.id?edBox(r.id):`<button class="btn o sm" data-act="cm232ed" data-v="${E(r.id)}">${t('Vaxtı dəyiş')}</button>`):(mxr?`<button class="btn o sm" data-act="cm232rs" data-v="${E(mxr.id)}">${t('Vaxtı dəyiş')}</button>`:'');
    if(btn)h=h.replace(/(<button class="lnk c62cx")/,btn+'$1');}}}
 if(b==='inbox'){const cx=cancelledAll();
  try{if(bkL().some(actv))h=h.replace(/<section class="card flat"><small class="muted">[^<]*Hələ müraciət yoxdur\.[^<]*<\/small><\/section>/,'');}catch(e){} /* V3.1.495 (A3): aktiv görüş sorğusu varsa «Hələ müraciət yoxdur» yazılmasın */
  h=h.replace(/<small class="muted">[^<]*Hələ müraciət yoxdur\.[^<]*<\/small>/,`<small class="muted">${cx.length?t('Aktiv müraciət yoxdur.'):t('Hələ müraciət yoxdur. Mütəxəssisə, klinikaya və ya analiz üçün sorğu göndərəndə burada görünəcək.')}</small>`);
  if(cx.length){const blk=`<section class="card flat cm231cxl"><b class="cm231hh">${t('Ləğv edilənlər')}</b><div class="list">${cx.map(cxRow).join('')}</div></section>`;
   const i=h.indexOf('<div class="c62four"');h=i>=0?h.slice(0,i)+blk+h.slice(i):h+blk;}}
 return h;});

/* ═════ X4 (V3.1.232) · #legal: «Razılığı geri götür» (təsdiqlə) — qonaqda da; geri götürüləndə plan qapısı «geri götürülüb» mətni ilə bağlanır; audit yerli vaxtla (Bakı) */
const hltSt=()=>{try{const c=LEG().L().c.HLT;return c?c.st:'';}catch(e){return '';}};
const hltWd=()=>hltSt()==='withdrawn';
A.cm232wd=()=>{ui().cm232wd='HLT';M.save();M.render(true);scrollEl('#view .cm232wd');};
A.cm232wdno=()=>{delete ui().cm232wd;M.save();M.render(true);};
A.cm232wdok=()=>{const lg=LEG();delete ui().cm232wd;try{if(lg.st&&lg.st('HLT')&&lg.withdraw)lg.withdraw('HLT','Profil');}catch(e){}delete ui().cm230hlt;M.save();M.render(true);
 if(M.toast)M.toast(t('Sağlamlıq razılığı geri götürüldü — fərdi plan bağlandı'));};
window.addEventListener('hashchange',()=>{if(ui().cm232wd){delete ui().cm232wd;try{M.save();}catch(e){}}});
const BAKU=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Baku',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hour12:false});
const bakuT=iso=>{try{const d=new Date(iso);if(isNaN(d))return '';const o={};BAKU.formatToParts(d).forEach(p=>{o[p.type]=p.value;});return (+o.day)+' '+MON[(+o.month)-1]+' '+o.year+', '+(o.hour==='24'?'00':o.hour)+':'+o.minute;}catch(e){return '';}};
wrapR('legal',(h,b)=>{
 if(b==='audit')return h.replace(/(<small class="muted">)(\d{4}-\d{2}-\d{2}) (\d{2}:\d{2})( · )/g,(m0,a,d,tm,z)=>{const s=bakuT(d+'T'+tm+':00Z');return s?a+s+' ('+t('Bakı vaxtı')+')'+z:m0;});
 if(b)return h;
 const lg=LEG();const on=!!(lg.st&&lg.st('HLT'));const wd=hltWd();
 const btn=on?(ui().cm232wd==='HLT'?'':`<button class="btn o sm danger" data-act="cm232wd" data-v="HLT">${t('Razılığı geri götür')}</button>`)
  :((wd||P().setup)?`<button class="btn o sm" data-act="lggive" data-v="HLT">${t('Razılıq ver')}</button>`:'');
 h=h.replace(/(<button class="lnk" data-go="#legal-doc-HLT">[^<]*<\/button>(?:<\/span>)+)(?:<button[^>]*data-act="(?:lgwd|lggive)"[^>]*>[^<]*<\/button>)?(<\/div>)/,(m0,a,z)=>{
  let out=a+btn+z;if(on&&ui().cm232wd==='HLT')out+=`<div class="cm231cx cm232wd cm230keep" role="alertdialog" aria-label="${E(t('Sağlamlıq razılığını geri götürmək istəyirsən?'))}"><b>${t('Sağlamlıq razılığını geri götürmək istəyirsən?')}</b><small>${t('Fərdi plan və İrəliləyiş bağlanacaq. Sağlamlıq məlumatın 30 gün sonra silinir — o vaxta qədər razılığı yenidən versən, bərpa olunur. KAHI menyusundan sifariş etmək olar.')}</small><div class="row"><button class="btn sm danger" data-act="cm232wdok">${t('Razılığı geri götür')}</button><button class="btn o sm" data-act="cm232wdno">${t('Ləğv et')}</button></div></div>`;
  return out;});
 return h;});
/* qonaq üçün də qapı (köhnə qapı yalnız hesab varsa işləyirdi: hltOk() qonaqda həmişə true) */
const GATE_N=['plan','goal','body','result','week','shop','recipe','myplan','stats'];
function gate232(){let w=null;try{w=LEG().L().c.HLT;}catch(e){}
 return `<header><p class="ey">${t('Sağlamlıq məlumatı')}</p><h1 class="h1">${t('Sağlamlıq razılığı geri götürülüb')}</h1><p class="lead">${t('Fərdi plan və İrəliləyiş sağlamlıq məlumatın olmadan işləmir. KAHI menyusundan sifariş etmək olar.')}</p></header>
 ${w&&w.purge?`<p class="note w">${t('Məlumatın')} ${E(fd(w.purge))} ${t('tarixində silinəcək. O vaxta qədər razılığı yenidən versən, bərpa olunur.')}</p>`:''}
 <button class="btn full" data-act="lggive" data-v="HLT">${t('Razılığı yenidən ver')}</button><button class="btn o full" data-go="#nutrition-mk">${t('Menyuya keç')}</button><button class="lnk" data-go="#legal">${t('Hüquqi və məxfilik')}</button>`;}
if(R.nutrition){const oN2=R.nutrition;R.nutrition=function(b,c){const sub=b||ui().nut;if(hltWd()&&!loggedIn()&&GATE_N.includes(sub))return ['nutrition',gate232()];return oN2.apply(this,arguments);};}
if(R.compass){const oC2=R.compass;R.compass=function(b){if(hltWd()&&!loggedIn()&&b!=='alliance')return ['compass',gate232()];return oC2.apply(this,arguments);};}

/* ═════ X15 (V3.1.232) · AI: prediabet / qan şəkəri / insulin → mütəxəssis tövsiyəsi (qurulum anketinə yox) */
const fold2=s=>String(s||'').toLocaleLowerCase('az').replace(/[əä]/g,'e').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c');
const MEDQ=/(prediabet|diabet|qan sekeri|sekerim|seker xestel|insulin|hba1c|qlukoza|glukoza|metabolik sindrom)/;
/* W5 (V3.1.235, R5-P4-02): sualın mətni cihazda SAXLANMIR — yalnız bu ekran üçün yaddaşda (əvvəl ST.ui.cm232ai / s231ai localStorage-a yazılırdı) */
let AIQ=null,AIC=null;try{const u0=ui();if(u0.cm232ai||u0.s231ai){delete u0.cm232ai;delete u0.s231ai;M.save();}}catch(e){}
wrapA('aiask',function(o,args){AIC=null;const a=args[0];const q=((a&&a.dataset&&a.dataset.v)||((document.getElementById('ai5q')||{}).value)||'').trim();
 if(q&&MEDQ.test(fold2(q))){const u=ui();delete u.s231ai;delete u.cm232ai;AIQ=q;M.save();if(H()==='#ai-a')M.render(true);else M.go('#ai-a');return;}
 AIQ=null;if(ui().cm232ai){delete ui().cm232ai;M.save();}return o.apply(this,args);});
if(R.ai){const oA3=R.ai;R.ai=function(b){const u=ui();if(u.s231ai){AIC=u.s231ai;delete u.s231ai;M.save();}if(b!=='a'){AIC=null;AIQ=null;} /* W5: cm-commerce əlaqə sualı da yaddaşda */
 if(b==='a'&&AIC){u.s231ai=AIC;try{return oA3.apply(this,arguments);}finally{delete u.s231ai;}}return oA3.apply(this,arguments);};}
if(R.ai){const oA2=R.ai;R.ai=function(b){const q=AIQ;
 if(b==='a'&&q)return ['home',`${M.back('#ai','Asistan')}<div class="aiq5"><span>${E(q)}</span></div>
  <section class="card cm232ai cm230keep"><b class="h2">${t('Bu sualı mütəxəssisə ver')}</b><small>${t('Prediabet, qan şəkəri və insulin barədə fərdi tövsiyəni yalnız həkim verir — asistan diaqnoz qoymur və analizi şərh etmir. Dr. Emil Hidayətli insulin rezistentliyi və metabolik sindrom üzrə işləyir.')}</small>
  <div class="row"><button class="btn sm" data-act="mx26book" data-v="emil">${t('Görüş sorğusu göndər')}</button><button class="btn o sm" data-go="#experts">${t('Bütün mütəxəssislər')}</button></div>
  <small class="muted" style="margin-top:10px">${t('Analiz nəticən (HbA1c, qlükoza) varsa, müraciət formasında «Analiz nəticəsi (könüllü)» bölməsinə yaz.')}</small></section>
  <section class="card flat"><small class="muted">${t('KAHI planı kalori və allergiyanı nəzərə alır, amma müalicə deyil. Planı həkimlə danışdıqdan sonra qurmaq daha yaxşıdır.')}</small><button class="lnk" data-go="#nutrition-goal">${t('Planını qur — 5 sual')}</button></section>`];
 return oA2.apply(this,arguments);};}
/* addım sayları uyğun: qurulum 5 sualdır */
wrapR('ai',h=>h.replace(/Başlayaq · 4 addım/g,t('Planını qur · 5 sual')).replace(/Ana səhifədə «Başlayaq — 4 addım»/g,t('«Planım» tabında «Planını qur»')).replace(/4 suala cavab ver və səviyyəni seç/g,t('5 suala cavab ver — plan hazır olur'))
 .replace(/Qısa qeydiyyat: məqsəd, ölçülər, yuxu-enerji-stress-hərəkət və səviyyə seçimi\. Cavabların \S+ yazılır\./g,t('Məqsəd, ölçülər və allergiya — 5 sualdan sonra fərdi plan hazır olur.')).replace(/data-go="#start"/g,'data-go="#nutrition-goal"').replace(/Ana səhifə › (Planını qur)/g,'Planım › $1'));

/* ═════ X20 (V3.1.232) · checkout-da allergen xatırlatması (route-dan sonra, cm-commerce-in sətirlərinə toxunmadan) */
wrapR('checkout',h=>{const al=(P().allergies||[]);if(!al.length||h.indexOf('cm232alg')>=0)return h;
 /* X21 (V3.1.233): səbətdə tərkibi təsdiqlənməmiş yemək varsa — adları ilə, «yoxlanıb» deyilmir; zəng sifarişdən ƏVVƏL (R3-P2-08) */
 const un=[...new Set((S().cart||[]).map(c=>M.BYID&&M.BYID[c.id]).filter(it=>it&&unvItem(it)).map(it=>it.n))];
 const n=un.length?`<p class="note w cm232alg cm230keep">⚠ ${t('Allergiyan')}: <b>${E(al.map(x=>t(x)).join(', '))}</b>. ${t('Bu yeməklərin tərkibi təsdiqlənməyib')}: <b>${E(un.join(', '))}</b> — ${t('allergen olub-olmadığı dəqiq deyil. Sifarişdən əvvəl KAHI-dan soruş və ya səbətdən çıxar.')}</p>`
  :`<p class="note cm232alg cm230keep">${t('Allergiyan')}: <b>${E(al.map(x=>t(x)).join(', '))}</b>. ${E(M.Z1?M.Z1.neu(al.map(x=>t(x))):t('Tərkib məlumatı mətbəx tərəfindən təsdiqlənməyib. Əmin olmaq üçün KAHI-ya zəng et'))}.</p>`; /* Z1: «profilinə görə yoxlanıb» müsbət iddiası yox */
 const cb=M.Z1&&M.Z1.CBTN?M.Z1.CBTN():'';
 const i=h.search(/<button class="btn full[^"]*" data-act="order"/);return i>=0?h.slice(0,i)+n+cb+h.slice(i):h;});

/* ═════ F11 · AI: təsdiqlənməmiş nümunə cavab həkim adı altında göstərilmir */
wrapR('ai',h=>{if(h.indexOf('v120l')<0&&h.indexOf('nümunə cavab · təsdiq gözlənilir')<0)return h;
 return h.replace(/<p class="v120l">[^<]*<\/p><p>[\s\S]*?<p class="muted s5">[^<]*Ümumi məlumatdır, fərdi qərarı mütəxəssisin verir\.<\/p>/g,`<p class="muted">${t('Bu sualın cavabı mütəxəssis təsdiqlədikdən sonra burada görünəcək. İndi sualını birbaşa mütəxəssisə verə bilərsən.')}</p>`)
  .replace(/(\d+) nümunə cavab · təsdiq gözlənilir/g,(m0,n)=>`${n} ${t('sual · cavablar mütəxəssis təsdiqindən sonra')}`)
  .replace(/<span class="pill w">\s*nümunə\s*<\/span>/g,`<span class="pill">${t('hazırlanır')}</span>`).replace(/>\s*\[?nümunə\]?\s*</g,'>'+t('hazırlanır')+'<');});

/* ═════ F12 · Kataloq: «İrəliləyiş və statistika» + sinonimlər */
wrapR('tools',h=>{if(h.indexOf('data-id="progress"')>=0)return h;
 const row=`<button class="h4r" data-kw="${E('irəliləyiş və statistika çəki, qeydlər və nəticələr statistika nəticə nəticələrim çəki irəliləyiş hesabat qrafik progress')}" data-go="#compass-week" data-id="progress"><span class="h4i" aria-hidden="true">${sv('trend',18)}</span><span class="h4t"><b>${t('İrəliləyiş və statistika')}</b><small>${t('Çəki, qeydlər və nəticələrin')}</small></span></button>`;
 return h.replace(/(<section class="h4g" data-g="nut"[^>]*>[\s\S]*?<div class="h4l">)/,'$1'+row);});

/* ═════ F19 + F11 · Başlıq qalıqları və daxili mətnlər — bütün route-ların çıxışında (render-dən əvvəl) */
const FIXR=[[/Menyu və sifariş/g,'Planım'],[/Dequstasiya/g,'Dadma günü'],[/dequstasiya/g,'dadma günü'],
 [/\s*\[(?:<[^>]*>)?Dr\. Emil təsdiqi gözlənilir(?:<[^>]*>)?\]/g,''],
 [/\s*Proqram qiymətləri demo(?: \([^)]*\))?(?: — maliyyə modeli ilə yoxlanacaq)?\.(?: Maketdə sifariş göndərilmir\.)?/g,''],
 [/\s*\((?:SUB|TOS|PRV|HLT|DLV|SHR)-\d+\.\d+\)/g,''],
 [/(<button class="back"[^>]*data-go="#home"[^>]*>(?:<svg[\s\S]*?<\/svg>)?)\s*(?:Əsas|Salam)\s*</g,'$1 Bu gün<'],X21FIX,
 [/Kurulum/g,'Qurulum'],[/Günlük(?! menyumuzu)/g,'Gündəlik']]; /* «Günlük menyumuzu» — sahibin konsept mətni (V3.1.286). W8 (R5-P6-09): türkcə sözlər */
Object.keys(R).forEach(k=>wrapR(k,h=>{let o=h;FIXR.forEach(([rx,to])=>{rx.lastIndex=0;if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,to);}});return o;}));

/* ═════ DOM keçidi (başqa qatların sonradan çəkdiyi hissələr) */
function texts(v){const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;const L=[];while((n=tw.nextNode()))L.push(n);
 L.forEach(n=>{const s=n.nodeValue;if(!s||!s.trim())return;const pe=n.parentElement;if(!pe||/^(TEXTAREA|SCRIPT|STYLE)$/.test(pe.tagName))return;let o=s;FIXR.forEach(([rx,to])=>{rx.lastIndex=0;if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,to);}});
  if(o.indexOf('994')>=0)o=o.replace(/(?:\+?994[\s-]*){1,2}\(?(\d{2})\)?[\s-]*(\d{3})[\s-]*(\d{2})[\s-]*(\d{2})(?!\d)/g,'+994 $1 $2 $3 $4'); /* F18: telefon hər yerdə +994 50 312 48 96 */
  if(o!==s){n.nodeValue=o;if(!o.trim()&&n.parentElement&&/^(SMALL|P|SPAN)$/.test(n.parentElement.tagName)&&!n.parentElement.children.length)n.parentElement.classList.add('cm230x');}});
 v.querySelectorAll('p.ey,.ey').forEach(e=>{if(!e.children.length&&/^\s*nutridoc\s*$/i.test(e.textContent))e.classList.add('cm230x');});}
function profile(v){if(H()!=='#profile')return;const p=P();
 const av=v.querySelector('header .ic.avatar');if(av){const nm=String(p.name||'').trim();if(nm){const L=nm.slice(0,1).toLocaleUpperCase('az');if(av.textContent!==L)av.textContent=L;}else if(!av.querySelector('svg')){av.innerHTML=UIC;av.setAttribute('aria-hidden','true');}}
 const a=S().acct||{};if(a.otp===false){const pl=[...v.querySelectorAll('.pill.ok')].find(x=>x.textContent.trim()===t('daxil olmusan'));
  if(pl){pl.textContent=t('SMS ilə təsdiqlənməyib');pl.classList.remove('ok');pl.classList.add('w');const sec=pl.closest('section');const sm=sec&&sec.querySelector('small.muted');
   if(sm&&!sec.querySelector('.cm231acc')){const x=document.createElement('small');x.className='muted cm231acc';x.textContent=t('Nömrən sifariş üçün yadda saxlanıb. Tam giriş üçün telefonla daxil ol.');sm.after(x);
    if(A.authgo){const b=document.createElement('button');b.className='btn o sm';b.dataset.act='authgo';b.textContent=t('Telefonla daxil ol');const rw=sec.querySelector('.row.wrap');if(rw)rw.prepend(b);}}}}
 const set=v.querySelector('details.set5');if(set&&A.v105all&&!set.querySelector('.cm231rs')&&(p.setup||((S().sub||{}).status&&S().sub.status!=='none'))){
  const d=document.createElement('div');d.className='cm231rs';d.innerHTML=`<b class="sm5">${t('Planı yenidən qur')}</b><small class="muted">${t('Plan və abunə sıfırlanır, suallara yenidən cavab verirsən. Ad, ünvan və telefon qalır.')}</small><button class="btn o sm" data-act="v105all">${t('Planı və abunəni sıfırla')}</button>`;set.appendChild(d);}}
function progress(v){if(!/^#compass-week/.test(H()))return;v.querySelectorAll('p.ey,.v115e').forEach(e=>{if(!e.children.length&&/^(MÜTƏXƏSSİSLƏR|Mütəxəssislər|SAĞLAMLIĞIM|Sağlamlığım)$/.test(e.textContent.trim()))e.textContent=t('Planım');});}
function checkout(v){if(/^#checkout/.test(H()))ckOff();}

/* ═════ V3.1.232 · DOM keçidi (başqa qatların sonradan çəkdiyi hissələr): X5 saxta «2 fayl», X10 profil kalorisi, X14 Müraciətlərim, X16 brend izahı, X20 mətnlər */
const BRX={'LançBox':'nahar qutusu','Green Bakery':'sağlam çörək, desert',"Chef'SƏN":'aşpazın xüsusi menyusu','FoodScan':'yeməyi şəkillə tanı','3D menyu':'yeməyə 3D bax'};
const TX232=[[/Sağlamlıq Alyansının metabolik profilində/g,'İrəliləyiş bölməsində'],[/Sağlamlıq Alyansının metabolik profili/g,'Sağlamlıq göstəricilərin'],[/Alyans irəliləyişini/g,'myKAHI irəliləyişini'],[/^\s*Metabolik profil tarixçəsi\s*$/,'Göstəricilərin tarixçəsi'],
 [/\s*Pauza, atlama və korporativ büdcə şərtləri benchmark əsasında təklifdir — təsdiqə qədər\.?/g,''],[/^\s*Sağlamlıq Alyansı\s*$/,'KAHI tərəfdaşları'],[/^\s*Alyans haqqında\s*$/,'Tərəfdaşlar haqqında'],[/^\s*Alyansa bax\s*$/,'Tərəfdaşlara bax'],
 [/\s*Tərəfdaş klinika və laboratoriyaların adları rəsmi razılaşmadan sonra göstəriləcək\./g,''],
 [/(\d+) \/ (\d+) öyün sifarişə hazırdır/g,'$1 / $2 yemək sifarişə hazırdır'],[/(\d+) KAHI öyünü/g,'$1 KAHI yeməyi']];
const realLabs=()=>{try{return ((S().nd||{}).labs||[]).filter(l=>l&&!l.demo).length;}catch(e){return 0;}};
function dom232(v){const h=H();
 const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;const L=[];while((n=tw.nextNode()))L.push(n);
 const labsOn=/^#(compass-week|nd|nd-send)\b/.test(h);const rl=realLabs();
 L.forEach(n=>{const s=n.nodeValue;if(!s||!s.trim())return;const pe=n.parentElement;if(!pe||/^(TEXTAREA|SCRIPT|STYLE)$/.test(pe.tagName)||pe.closest('input'))return;let o=s;
  TX232.forEach(([rx,to])=>{rx.lastIndex=0;if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,t(to));}});
  if(labsOn&&/\b\d+ fayl\b/.test(o)){o=o.replace(/\b(\d+) fayl\b/,(m0,k)=>+k===rl?m0:(rl?rl+' '+t('fayl'):t('hələ fayl yoxdur')));}
  if(o!==s)n.nodeValue=o;
  if(!o.trim()&&s.trim()&&/^(SMALL|P|SPAN)$/.test(pe.tagName)&&!pe.children.length)pe.classList.add('cm230x');});
 /* X20: boş «Çarpaz təmas» sətri (aşpaz datası gələnə qədər) */
 v.querySelectorAll('small.cc11').forEach(e=>{if(/^Çarpaz təmas[^:]*:\s*$/.test(e.textContent.trim()))e.classList.add('cm230x');});
 /* X16: brendlərə 1 sətir izah */
 v.querySelectorAll('button.v61k > span:not(.v61i), nav.ql52 .ql52i > span').forEach(sp=>{const k=sp.textContent.trim();const x=BRX[k];if(!x)return;const nx=sp.nextElementSibling;if(nx&&nx.classList.contains('cm232bx'))return;
  const s=document.createElement('small');s.className='cm232bx';s.textContent=t(x);sp.after(s);});
 /* X10: Profildə şablon (1400/1700/2000) yox, hesablanan hədəf */
 if(h==='#profile'){const nn=tg232();let T='';try{T=String(M.tier());}catch(e){}
  if(nn&&T&&+T!==nn.kcal)v.querySelectorAll('small,span').forEach(e=>{if(e.children.length)return;const tx=e.textContent;const rx=new RegExp('(^|· )'+T+' kkal\\b');if(rx.test(tx))e.textContent=tx.replace(rx,'$1~'+nn.kcal+' kkal');});}
 /* X14: #care-dan bir «Müraciətlərim» siyahısı; «Mütəxəssislə danış» → eyni səhifədəki həkimlər (ikinci siyahı yox) */
 if(h==='#care'){const f=v.querySelector('.c62four');if(f&&!v.querySelector('.c62ib,.cm232ib')){let all=[];try{all=(M.CARE&&M.CARE.reqs?M.CARE.reqs():[]).filter(r=>r&&r.st!=='x');}catch(e){}
   const b=document.createElement('button');b.className='card flat li cm232ib';b.dataset.go='#care-inbox';b.innerHTML=`<span class="ic">${sv('bell',20)}</span><span class="t"><b>${t('Müraciətlərim')}</b><small class="muted">${all.length?all.length+' '+t('aktiv'):t('hələ yoxdur — göndərdiyin sorğular burada görünəcək')}</small></span><span class="chev">${sv('chev',16)}</span>`;f.after(b);}
  const tk=[...v.querySelectorAll('button.v174r[data-go="#experts"]')].find(b=>/Mütəxəssislə danış/.test(b.textContent));const docs=v.querySelector('.c62hs');
  if(tk&&docs&&!tk.dataset.cm232){tk.dataset.cm232='1';tk.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();docs.closest('section')?docs.closest('section').scrollIntoView({behavior:'smooth',block:'start'}):docs.scrollIntoView({behavior:'smooth'});},true);}}
 /* X14: #nd «Göndərişlərim» — bütün müraciətlər bir siyahıda */
 if(/^#nd\b/.test(h)){const hd=[...v.querySelectorAll('b,h2')].find(e=>e.textContent.trim()==='Göndərişlərim');if(hd&&!v.querySelector('.cm232ndl')){const b=document.createElement('button');b.className='lnk cm232ndl';b.dataset.go='#care-inbox';b.textContent=t('Bütün müraciətlərim')+' ›';(hd.closest('section')||hd.parentElement).appendChild(b);}}}
/* ═════════════ V3.1.233 · Tur 4 (G4b): X22–X32 (X21 yuxarıda, «Sənə uyğun» yanında). Mənbə: docs/ux-audit/09_TUR3_NETICE_VE_TUR4_TAPSIRIGI.md · xam: raw/tur3_*.md ═════════════ */
const css233=document.createElement('style');css233.id='cm233care';
css233.textContent=`
html.cm230 [data-act="lgbump"],html.cm230 .c62sim,html.cm230 [data-act="c62sim"]{display:none!important}
html.cm230 #view input:not([type=checkbox]):not([type=radio]):not([type=range]),html.cm230 #view textarea,html.cm230 #view select{font-size:16px!important}
html.cm230 #tabs .cm230t span:not(.bd),html.cm230 #tabs .cm230t>span:not(.bd){font-size:13px!important}
html.cm230 .cm230hlt .grow b{font-size:16px}html.cm230 .cm230hlt .grow small{font-size:15px!important;line-height:1.45;color:#22191D!important}
html.cm230 [data-act="pday"]{font-size:13px}
.cm233hint{display:block;margin:6px 0 12px;font-size:14px;line-height:1.4;color:#5d5559;text-align:center}
details.cm233mac{margin:2px 0 0}details.cm233mac>summary{cursor:pointer;min-height:32px;display:flex;align-items:center;font-size:13px;font-weight:700;color:#195435}
.cm233df{margin:6px 0;padding:8px 12px;border-radius:12px;background:#FFF6E5;font-size:13px;line-height:1.4;color:#22191D}
.cm233bdl{margin-left:8px}
.cm233shr{display:flex;flex-direction:column;gap:6px;padding:10px 0;border-top:1px solid #F3EDE4}.cm233shr:first-of-type{border-top:0}
.cm233shr small{display:block;line-height:1.4}.cm233shr .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.cm233hl{animation:cm233hl 1.4s ease 2;border-radius:16px}@keyframes cm233hl{0%,100%{box-shadow:0 0 0 0 rgba(25,84,53,0)}50%{box-shadow:0 0 0 3px #195435}}
.cm233e{text-align:center;padding:24px 16px}.cm233e p{color:#5d5559;margin:6px 0 14px;line-height:1.45}
.cm233sch{display:inline-flex;align-items:center;gap:4px;font-size:13px;font-weight:700;color:#195435}
`;
document.head.appendChild(css233);

/* ═════ X22 · Qurulumda «Dəyiş» → qaralama: yalnız uğurlu «Davam» yazır; geri və ya başqa ekrana keçid köhnə dəyərləri qaytarır.
   Xülasədən (nəticə ekranı) və ya plandan «Dəyiş» → «Davam»dan sonra yenə həmin ekrana (bodynext sarğısında). */
const BODYK=['sex','age','height','weight','activity'];
const bdSnap=()=>{const p=P();const o={};BODYK.forEach(k=>{o[k]=p[k]==null?null:p[k];});return o;};
window.addEventListener('hashchange',()=>{const h=H();const u=ui();
 if(u.cm233ret&&(h==='#nutrition-result'||h==='#nutrition-plan'||!FLOW.test(h))&&h!==u.cm233ret){delete u.cm233ret;}
 if(h==='#nutrition-body'){if(!u.cm233bd){const p=P();if(p.age!=null||p.height!=null||p.weight!=null){u.cm233bd=bdSnap();try{M.save();}catch(e){}}}return;}
 if(u.cm233bd){const s=u.cm233bd;delete u.cm233bd;delete u.cm231be;const p=P();let ch=false;BODYK.forEach(k=>{if(p[k]!==s[k]){p[k]=s[k];ch=true;}});
  try{M.save();}catch(e){}if(ch)M.render(true);}});
window.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#view [data-go]');if(!b)return;const g=b.dataset.go;const h=H();
 if(h==='#nutrition-result'&&b.closest('.su38')&&FLOW.test(g)){ui().cm233ret='#nutrition-result';try{const N=M.S235NAV;if(N&&N.cur)ui().s236ret=N.cur();}catch(x){} /* V3.1.236 (R6-P6-02): xülasə qeydinin nömrəsi — qayıdış tarixçədə həmin qeydə */try{M.save();}catch(x){}return;}
 if(h==='#nutrition-plan'&&g==='#nutrition-body'){ui().cm233ret='#nutrition-plan';try{M.save();}catch(x){}return;}
 /* allergiya addımı: xülasədən gəlibsə «Davam» → xülasə (SensiTest addımı təkrar keçilmir) */
 if(h==='#nutrition-limits'&&g==='#nutrition-med'&&!b.classList.contains('back')&&ui().cm233ret&&alOk()){e.preventDefault();e.stopPropagation();const ret=ui().cm233ret;delete ui().cm233ret;M.save();if(!ret236c(ret))M.go(ret);}
 /* V3.1.236 (R6-P6-02): başlıqdakı «Xülasə» düyməsi də tarixçədəki xülasə qeydinə qayıdır (yeni qeyd yox) */
 if(g==='#nutrition-result'&&b.classList.contains('back')&&ui().cm233ret==='#nutrition-result'&&FLOW.test(h)&&typeof ui().s236ret==='number'){e.preventDefault();e.stopPropagation();delete ui().cm233ret;M.save();if(!ret236c('#nutrition-result'))M.go('#nutrition-result');}},true);

/* V3.1.236 (R6-P6-02): xülasədən «Dəyiş» ilə açılan addımın başlıq geri düyməsi — «Xülasə» (xülasəyə qayıdır; cm-commerce tarixçədə həmin qeydə qaytarır) */
wrapR('nutrition',(h,b)=>{if(ui().cm233ret!=='#nutrition-result'||!/^(goal|body|limits|med)$/.test(b||''))return h;
 return h.replace(/<button class="back"([^>]*?)data-go="#nutrition-[a-z]+"([^>]*)>((?:<svg[\s\S]*?<\/svg>)?)\s*[^<]*</,(m0,a1,a2,sv)=>`<button class="back"${a1}data-go="#nutrition-result"${a2}>${sv} ${t('Xülasə')}<`);});
/* V3.1.236 (R6-P6-02): xülasəyə qayıdış — tarixçədəki xülasə qeydinə geri (history.go), YENİ qeyd yox; geri sonra xülasədən əvvəlki ekrana aparır */
function ret236c(ret){const u=ui();const m=u.s236ret;delete u.s236ret;try{M.save();}catch(e){}if(ret!=='#nutrition-result'||typeof m!=='number')return false;
 const N=M.S235NAV;let st=null;try{st=history.state;}catch(e){}
 /* indiki qeydin nömrəsi: təzə itələnmiş qeyddə (hashchange hələ gəlməyib) state boşdur → nömrə = son nömrə + 1 */
 const idx=st&&typeof st==='object'&&typeof st.s235==='number'?st.s235:(N&&N.cur?N.cur()+1:0);const n=idx-m;if(!N||n<1||n>8)return false;try{history.go(-n);return true;}catch(e){return false;}}
/* ═════ X27 · Məqsəd dəyişməyibsə «Məqsəd yeniləndi» yox (və plan sıfırlanmır) */
wrapA('goal',function(o,args){const v=args[1]!=null?args[1]:(args[0]&&args[0].dataset&&args[0].dataset.v);
 if(hasPlan()&&v&&v===P().goal&&H()==='#nutrition-goal'){M.go('#nutrition-plan');return;}return o.apply(this,args);});

/* ═════ X23 · #legal: müraciətə görə paylaşma razılıqları (SHR) «Razılıqlarım»da — kimə, nə vaxt, nə göndərilib + «Geri götür»; ləğv audit qeydi; qonaq mətni */
/* V3.1.236 (R6-P4-01/02/11): BİR qeyd — mütəxəssis müraciəti Müraciətlərim-də güzgü qeydi (care, id «m…», r.mx) kimi də görünür.
   Ləğv/vaxt dəyişimi/silmə güzgü id-si ilə gələndə ƏSL müraciətə (mx) bağlanır: eyni alıcı, eyni sahələr, analiz dəyərləri ilə. Əvvəl ləğv güzgü id-si ilə
   ikinci razılıq qeydi yaradırdı («CitoMed · Dr. Emil…», analizsiz), orijinal HbA1c-li qeyd «verilib» qalırdı, «Silinməsini istə» səhv qeydə gedirdi. */
const canon236=id=>{if(!id)return id;try{const c=careReq().find(x=>x&&x.id===id);if(c&&c.mx&&mxReq().some(z=>z&&z.id===c.mx))return c.mx;
 if(/^m/.test(id)&&!careReq().some(x=>x&&x.id===id)&&mxReq().some(z=>z&&z.id===id.slice(1)))return id.slice(1);}catch(e){}return id;};
const reqById=id0=>{const id=canon236(id0);const r=reqById0(id);return r;};
const reqById0=id=>{const a=mxReq().find(x=>x&&x.id===id);if(a)return {k:'mx',x:a};const c=careReq().find(x=>x&&x.id===id);return c?{k:'care',x:c}:null;};
function shrList(){let au=[];try{au=LEG().L().audit||[];}catch(e){}const L=[];
 au.forEach(e=>{if(!e||e.code!=='SHR')return;const cr=canon236(e.rid);const k=cr||('i'+e.i);let x=L.find(z=>z.k===k);if(!x){x={k,rid:cr||'',to:e.to||'',note:e.note||'',src:e.src||'',at:e.at,st:'given'};L.push(x);}
  if(/silinməsini istədi/.test(e.act||'')){x.del=e.at;}else if(/geri götürdü/.test(e.act||'')){x.st='withdrawn';x.wat=e.at;}else if(/ləğv/.test(e.act||'')){if(x.st==='given')x.st='cancelled';x.cat=e.at;}else{if(e.to&&!x.to)x.to=e.to;if(e.note)x.note=e.note;}});
 /* V3.1.236: ləğv edilmiş müraciətin qeydi — müraciətin özünə görə də (köhnə jurnalda ləğv güzgü id-si ilə yazılıb) */
 L.forEach(x=>{if(x.st!=='given'||!x.rid)return;const r=reqById(x.rid);if(r&&r.x&&r.x.st==='x')x.st='cancelled';});
 return L.reverse();}
const LEG_TX=()=>t('Sorğu və görüş üçün adın, telefonun, xidmət və vaxt KAHI koordinatoruna və seçdiyin mütəxəssisə (klinikaya) gedir. Sualın və analiz nəticələrin yalnız ayrıca sağlamlıq razılığı ilə və yalnız mütəxəssisə gedir — koordinator görmür. Qalan məlumat yalnız bu cihazdadır (maket).');
/* F2: «Göndərilən» — əlaqə sahələri (koordinator + mütəxəssis) və ayrıca sağlamlıq sahələri (yalnız mütəxəssis, health_data ilə) */
const sentTxt=x=>{const r=x.rid?reqById(x.rid):null;const q=r&&r.x;const L=[t('ad'),t('telefon')];if(q&&(q.day||q.slot))L.push(t('istədiyin vaxt'));
 if(!x.note&&q&&(q.lab||q.labDel))x.note=q.lab?labNames236(q.lab):q.labDel.map(k=>{const f=LABF.find(z=>z[0]===k);return f?t(f[1].split(',')[0]):k;}).join(', ');
 const hf=[];if(q&&(q.msg||q.note))hf.push(t('sual/qeyd'));if(x.note)hf.push(t('analiz')+': '+noteNames236(x.note));
 return L.join(', ')+(hf.length?' · '+t('yalnız mütəxəssisə (sağlamlıq razılığı)')+': '+hf.join(', '):'');};
function shrBlock(){const L=shrList();if(!L.length)return '';const cf=ui().cm233shr;
 return `<section class="card cm233shrs cm230keep"><b class="h2">${t('Mütəxəssisə göndərmə razılıqları')}</b><small class="muted">${t('Hər müraciətdə ayrıca verilir. Razılığı geri götürəndə və ya ləğv edilmiş müraciətdə «Silinməsini istə» toxunanda koordinatora göndərilmiş məlumatı silmək tapşırığı gedir (maket — real sistemdə avtomatik).')}</small>
 ${L.map(x=>`<div class="cm233shr"><b>${E(x.to||t('Mütəxəssis'))}</b><small class="muted">${t('Verildi')}: ${E(bakuT(x.at)||'')} · ${E(x.src)}</small><small>${t('Göndərilən')}: ${E(sentTxt(x))}</small>
  ${x.st==='withdrawn'?`<span class="pill w">${t('geri götürülüb')} · ${E(bakuT(x.wat)||'')}</span><small class="muted">${t('Silmək tapşırığı koordinatora göndərilib')}</small>`:x.st==='cancelled'?`<div class="row"><span class="pill">${t('müraciət ləğv edilib')}</span>${x.del?`<span class="pill w">${t('silinmə istəyi göndərilib')} · ${E(bakuT(x.del)||'')}</span>`:`<button class="btn o sm danger" data-act="w5del" data-v="${E(x.k)}">${t('Silinməsini istə')}</button>`}</div>`
   :cf===x.k?`<div class="cm231cx" role="alertdialog" aria-label="${E(t('Razılığı geri götürmək istəyirsən?'))}"><b>${t('Razılığı geri götürmək istəyirsən?')}</b><small>${(()=>{const r=x.rid?reqById(x.rid):null;return r&&r.x&&r.x.st==='x'?t('Müraciət artıq ləğv edilib. Koordinatora göndərilmiş məlumatı silmək tapşırığı gedəcək.'):t('Müraciət ləğv olunacaq və koordinatora məlumatı silmək tapşırığı gedəcək.');})()}</small><div class="row"><button class="btn sm danger" data-act="cm233shrok" data-v="${E(x.k)}">${t('Razılığı geri götür')}</button><button class="btn o sm" data-act="cm233shrno">${t('Ləğv et')}</button></div></div>`
   :`<div class="row"><span class="pill ok">${t('verilib')}</span><button class="btn o sm danger" data-act="cm233shr" data-v="${E(x.k)}">${t('Geri götür')}</button></div>`}</div>`).join('')}</section>`;}
A.cm233shr=(a,v)=>{ui().cm233shr=v;M.save();M.render(true);scrollEl('#view .cm233shrs .cm231cx');};
/* V3.1.236 (R6-P4-04): silmə istəyində (və razılığı geri götürəndə) həmin müraciətin analiz DƏYƏRLƏRİ bu cihazdan da silinir — yalnız sahə adları qalır (labDel) */
function clrLab236(rid){const id=canon236(rid);if(!id)return false;let n=0;const strip=q=>{if(q&&q.lab&&Object.keys(q.lab).length){q.labDel=Object.keys(q.lab);delete q.lab;n++;}};
 try{strip(mxReq().find(z=>z&&z.id===id));careReq().forEach(c=>{if(c&&(c.id===id||c.mx===id))strip(c);});}catch(e){}
 try{const d=MEM236.c;if(d&&d.lab)d.lab={};}catch(e){}return n>0;}
A.w5del=(a,v)=>{const x=shrList().find(z=>z.k===v);if(!x){M.render(true);return;}
 try{LEG().log('SHR','silinməsini istədi','Profil · Hüquqi və məxfilik',Object.assign({to:x.to},x.rid?{rid:x.rid}:{}));}catch(e){}
 const cl=clrLab236(x.rid);
 M.save();M.render(true);if(M.toast)M.toast(t('Silmək tapşırığı koordinatora göndərildi (maket)')+(cl?' · '+t('analiz dəyərləri bu cihazdan da silindi'):''));};
A.cm233shrno=()=>{delete ui().cm233shr;M.save();M.render(true);};
A.cm233shrok=(a,v)=>{delete ui().cm233shr;const x=shrList().find(z=>z.k===v);if(!x){M.render(true);return;}
 try{LEG().log('SHR','geri götürdü','Profil · Hüquqi və məxfilik',Object.assign({to:x.to},x.rid?{rid:x.rid}:{}));}catch(e){}
 const r=x.rid?reqById(x.rid):null;if(r&&r.x.st!=='x'){r.x.st='x';r.x.xBy='shr';if(r.k==='mx'){const c=careReq().find(z=>z&&z.mx===r.x.id);if(c)c.st='x';}else if(r.x.mx){const m2=mxReq().find(z=>z.id===r.x.mx);if(m2)m2.st='x';}}
 clrLab236(x.rid);
 M.save();M.render(true);if(M.toast)M.toast(t('Razılıq geri götürüldü — müraciət ləğv edildi'));};
window.addEventListener('hashchange',()=>{if(ui().cm233shr){delete ui().cm233shr;try{M.save();}catch(e){}}});
/* müraciət ləğvi audit jurnalına düşür */
const logCx=(id0,src)=>{const id=canon236(id0);try{const r=reqById(id);const to=r?(r.k==='mx'?docN(r.x.doc):'CitoMed · '+(r.x.n||'')):'';LEG().log('SHR','müraciəti ləğv etdi',src,Object.assign({rid:id},to?{to}:{}));M.save();}catch(e){}};
['cm230xok','cm231cxok'].forEach(k=>wrapA(k,function(o,args){const v=args[1]!=null?args[1]:(args[0]&&args[0].dataset&&args[0].dataset.v);const r=o.apply(this,args);
 try{const q=v&&reqById(v);if(q&&q.x.st==='x')logCx(v,k==='cm230xok'?'Mütəxəssislər':'Müraciətlərim');}catch(e){}return r;}));
wrapR('legal',(h,b)=>{if(b)return h;
 /* F2 (A4-18): köhnə «analiz nəticələri koordinatora çatır» cümləsi yoxdur — vahid model */
 h=h.replace(/Razılıqlar hesab yaradanda verilir\.\s*Qonaq rejimində məlumat yalnız bu cihazdadır\./,LEG_TX())
  .replace(/Qonaq rejimində məlumat yalnız bu cihazdadır\./,LEG_TX());
 const blk=shrBlock();if(blk&&h.indexOf('cm233shrs')<0){const i=h.search(/<section[^>]*>(?:(?!<section)[\s\S])*?Sənədlər/);if(i>=0)h=h.slice(0,i)+blk+h.slice(i);else h+=blk;}
 return h;});

/* ═════ X28 · #compass-week: yeni istifadəçidə (2 gündən az qeyd) «0/7», «0%» və 0 qeydə əsaslanan məsləhət yox — boş vəziyyət */
const realDays=()=>{const s=S();const d=new Set();Object.keys(s.log||{}).forEach(k=>{const l=s.log[k];if(l&&!l.demo&&Object.keys(l).some(z=>z!=='demo'&&l[z]!=null&&l[z]!==''))d.add(k);});
 Object.keys(s.eaten||{}).forEach(k=>{if((s.eaten[k]||[]).length)d.add(k);});(s.weights||[]).forEach(w=>{if(w&&w.d&&w.d!==(s.weights[0]||{}).d)d.add(w.d);});return d.size;};
wrapR('compass',(h,b)=>{if(b!=='week'||realDays()>=2||h.indexOf('cm233e')>=0)return h;
 const e=`<section class="card cm233e cm230keep"><b class="h2">${t('İrəliləyişin burada görünəcək')}</b><p>${t('Bir neçə gün «Yedim», çəki və vərdiş qeyd edəndən sonra həftəlik xülasə və məsləhət çıxacaq. Hələlik məlumat azdır — nəticə çıxarmırıq.')}</p><button class="btn o sm" data-go="#nutrition-plan">${t('Planıma keç')}</button></section>`;
 h=h.replace(/<section class="card g pr4b([^"]*)"/,'<section class="card g pr4b$1 cm230x"').replace(/<section class="card sug([^"]*)"/,'<section class="card sug$1 cm230x"');
 const i=h.indexOf('</header>');return i>=0?h.slice(0,i+9)+e+h.slice(i+9):e+h;});

/* ═════ X30 · Mütəxəssislər: dürüst qiymət mətni, mövzu çipləri, vaxtı dəyişəndə analiz dəyərləri, detalda format, naməlum id, aktiv müraciət kartı, tam gün adları */
const PRICE_TX=t('Konsultasiya qiyməti dəqiqləşdirilir — görüş təsdiqindən əvvəl göstəriləcək'); /* Z8 (V3.1.234): mütəxəssis bölməsində BİR qiymət cümləsi (kart, forma, detal) */
const fixPrice=h=>h.replace(/(?:…\s*|\.\.\.\s*)?Qiymət tezliklə\.?/g,PRICE_TX+'.').replace(/Xidməti seçəndə format, vaxt və qiymət sorğuda göstərilir\./g,t('Formatı və vaxtı sorğuda seçirsən.')+' '+PRICE_TX+'.')
 .replace(/Qiyməti koordinator zəngdə deyəcək/g,PRICE_TX).replace(/Qiymət və vaxt sorğudan sonra klinika tərəfindən təsdiqlənir\./g,t('Vaxtı klinika təsdiqləyir.')+' '+PRICE_TX+'.')
 .replace(/Qiymət klinikada dəqiqləşir\./g,PRICE_TX+'.').replace(/Qiymətlər sorğudan sonra göstərilir\./g,PRICE_TX+'.');
const WDFULL={'B.e':'Bazar ertəsi','Ç.a':'Çərşənbə axşamı','Ç':'Çərşənbə','C.a':'Cümə axşamı','C':'Cümə','Ş':'Şənbə','B':'Bazar'};
const fullDays=h=>h.replace(/(<button class="chip[^"]*"[^>]*>)\s*(B\.e|Ç\.a|C\.a|Ç|C|Ş|B)(\s+\d{1,2}\s)/g,(m0,a,w,z)=>a+t(WDFULL[w])+z);
const TOPIC={sugar:['emil'],weight:['emil','nermin']}; /* MÜVƏQQƏTİ xəritə — founder/Dr. Emil təsdiqləməlidir */
const TOPN={sugar:'Qan şəkəri',weight:'Çəki'};
A.cm233tp=(a,v)=>{const u=mxU();u.cm233tp=u.cm233tp===v?'':v;u.tp='';M.save();M.render(true);};
wrapA('mx26tp',function(o,args){const u=mxU();if(u.cm233tp)u.cm233tp='';return o.apply(this,args);});
wrapR('experts',(h,b)=>{h=fixPrice(fullDays(h));
 if(!b||b==='all'){const u=mxU();const tp=u.cm233tp||'';
  if(h.indexOf('cm233tpc')<0)h=h.replace(/(<button class="chip[^"]*" data-act="mx26tp"[\s\S]*?<\/button>)(?![\s\S]*data-act="mx26tp")/,m0=>m0+Object.keys(TOPN).map(k=>`<button class="chip cm233tpc" data-act="cm233tp" data-v="${k}" aria-pressed="${tp===k}">${t(TOPN[k])}</button>`).join(''));
  if(tp&&TOPIC[tp]){const x=document.createElement('template');x.innerHTML=h;let n=0;x.content.querySelectorAll('[data-go^="#experts-"]').forEach(el=>{const id=el.dataset.go.replace('#experts-','');if(id==='all')return;if(!el.closest('.dishes,.list,section'))return;if(TOPIC[tp].includes(id))n++;else el.classList.add('cm230x');});
   const dv=document.createElement('div');dv.appendChild(x.content);h=dv.innerHTML.replace(/(\d+) \/ (\d+)(?=\s*<)/,n+' / $2');}}
 return h;});
/* vaxtı dəyişəndə əvvəlki ad, telefon və analiz dəyərləri formada dolu gəlir */
wrapA('cm230rs',function(o,args){const v=args[1]!=null?args[1]:(args[0]&&args[0].dataset&&args[0].dataset.v);const r=o.apply(this,args);
 try{const x=mxReq().find(z=>z.id===v);if(x){const u=ui();u.cm231c={nm:x.nm||P().name||'',ph:x.ph||'',lab:Object.assign({},x.lab||{})};if(x.lab||x.msg){const m=mxU();m.hc=true;m.hcFor='#experts-'+x.doc;}M.save();M.render(true);}}catch(e){}return r;});
wrapR('care',(h,b)=>{h=fixPrice(fullDays(h));
 if(b==='r'){const id=location.hash.replace(/^#care-r-/,'').split('?')[0];const r=careReq().find(x=>x.id===id);const mxr=!r&&/^m/.test(id)?mxReq().find(x=>'m'+x.id===id):null;
  if(!r&&!mxr)return `${M.back?M.back('#care-inbox','Müraciətlərim'):''}<section class="cm233e cm230keep"><h1 class="h1">${t('Müraciət tapılmadı')}</h1><p>${t('Bu keçid köhnədir və ya müraciət bu cihazda yoxdur.')}</p><button class="btn full" data-go="#care-inbox">${t('Müraciətlərim')}</button></section>`;
  if(mxr&&h.indexOf('cm233fmt')<0){const ln=[mxr.svc?t(SVCN[mxr.svc]||''):'',fd(mxr.day),t(mxr.slot||'')].filter(Boolean).join(' · ');
   if(ln)h=h.replace(/(<\/header>)/,`$1<p class="muted cm233fmt">${t('Format və vaxt')}: ${E(ln)}</p>`);}}
 if(!b){const R0=(M.CARE&&M.CARE.reqs?M.CARE.reqs():[]).filter(x=>(x.stg||0)<4);const q=R0[0];
  if(q)h=h.replace(/(<section class="card v174s" data-st="req"><span class="v174e">[^<]*<\/span><b class="h2">)[^<]*(<\/b>)/,(m0,a,z)=>`${a}${E(q.n||docN(q.doc)||t('Müraciət'))}${z}<small class="cm231x">${E([q.svc?t(SVCN[q.svc]||''):'',fd(q.day),t(q.slot||'')].filter(Boolean).join(' · '))}</small>`);}
 return h;});

/* ═════ X32 · AI: prediabet cavabına təhlükəsiz addımlar + 103 */
/* X32: başlıq ardıcıl — «AI Asistan (AI deyil)» (maket qaydalı köməkçidir, dil modeli deyil) */
wrapR('ai',h=>h.replace(/(<p class="ey[^"]*">)\s*AI asistan\s*(<\/p>)/gi,'$1'+t('AI Asistan · maketdə hazır cavablar')+'$2'));
wrapR('ai',(h,b)=>{if(b==='a'&&AIQ&&h.indexOf('cm233sos')<0)h=h.replace(/(<section class="card flat"><small class="muted">)/,`<section class="card flat cm233sos"><small>${t('Ümumi təhlükəsiz addımlar: şirin içki və şirniyyatı azalt, boşqabın yarısını tərəvəz et, gündə 30 dəqiqə yeri. Halsızlıq, çox susuzluq, huşun bulanması kimi kəskin əlamətlərdə dərhal 103-ə zəng et.')}</small></section>$1`);return h;});

/* ═════════════ V3.1.234 · Tur 5 (G5b): Z7, Z9, Z10 (Z1 faylın başında, Z8 yuxarıda PRICE_TX) ═════════════ */
const css234=document.createElement('style');css234.id='cm234care';
css234.textContent=`
.z7w{border-left:4px solid #B3261E!important;background:#FDECEA!important}.z7w b{display:block;margin-bottom:4px}.z7w small{display:block;line-height:1.45}.z7w .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.z7s{border-left:4px solid #B7791F!important;background:#FFF6E5!important}
details.z10o{margin-top:10px}.z10l{display:flex;flex-direction:column;gap:8px;padding:4px 0 10px}.z10r{display:flex;align-items:center;gap:10px}.z10r small{color:#5d5559;font-size:13px;line-height:1.35}
.z10r .chip{flex:none;min-height:44px}
.z9x{display:block;font-size:13px;color:#5d5559;line-height:1.4;margin-top:4px}
`;
document.head.appendChild(css234);

/* ═════ Z7 (V3.1.234, R4-P2-08) · BKİ < 18,5 + «Çəki azaltmaq» → xəbərdarlıq, «Çəkini saxlamaq» təklifi, avtomatik arıqlama planı QURULMUR.
   MÜVƏQQƏTİ TİBBİ QAYDA — Dr. Emil təsdiqləməlidir (hədd 18,5; 18,5–20 arası yalnız yumşaq qeyd, plan bağlanmır). Aktivlik məcburidir; xülasədə cins və aktivlik. */
const bmi=()=>{const p=P();const h=+p.height,w=+p.weight;return h>=100&&w>0?w/Math.pow(h/100,2):null;};
const lowLose=()=>{const b=bmi();return P().goal==='lose'&&b!=null&&b<18.5;};
const nearLose=()=>{const b=bmi();return P().goal==='lose'&&b!=null&&b>=18.5&&b<20;};
const bmiTx=()=>{const b=bmi();return b==null?'':String(Math.round(b*10)/10).replace('.',',');};
function z7box(){return `<section class="card z7w cm230keep" role="alert"><b>⚠ ${t('Çəkin artıq normadan aşağıdır — arıqlamaq tövsiyə olunmur')}</b><small>${t('Bədən kütləsi indeksin')} ${bmiTx()} (${t('norma 18,5–25')}). ${t('Ona görə arıqlama planı avtomatik qurulmur. «Çəkini saxlamaq» məqsədinə keç və ya mütəxəssislə danış.')}</small>
 <div class="row"><button class="btn sm" data-act="z7keep">${t('«Çəkini saxlamaq»a keç')}</button><button class="btn o sm" data-go="#experts">${t('Mütəxəssislə danış')}</button></div></section>`;}
const z7soft=()=>`<p class="note z7s cm230keep">${t('Bədən kütləsi indeksin')} ${bmiTx()} — ${t('normanın aşağı həddinə yaxındır. Arıqlamağa başlamazdan əvvəl mütəxəssislə məsləhətləşməyi tövsiyə edirik.')}</p>`;
A.z7keep=()=>{const h0=H();try{if(typeof A.goal==='function')A.goal({dataset:{v:'keep',stay:'1'}},'keep');else{P().goal='keep';P().tier=null;}}catch(e){P().goal='keep';}
 M.save();if(H()!==h0)M.go(h0);else M.render(true);if(M.toast)M.toast(t('Məqsəd: Çəkini saxlamaq'));};
wrapA('activity',function(o,args){ui().z7act=1;const be=BE();if(be&&be.activity)delete be.activity;return o.apply(this,args);});
wrapA('finish',function(o,args){if(lowLose()){M.render(true);scrollEl('#view .z7w');return;}return o.apply(this,args);});
const SEXN={f:'Qadın',m:'Kişi'};
const actN=k=>{try{const a=window.MKCalc&&window.MKCalc.ACT&&window.MKCalc.ACT[k];return a?t(a.t).split(' — ')[0]:'';}catch(e){return '';}};
wrapR('nutrition',(h,b)=>{const hs=H();const p=P();
 if((b==='body'||hs==='#nutrition-body')&&!p.setup&&!ui().z7act)h=h.replace(/(data-act="activity" data-v="[^"]*" )aria-pressed="true" aria-checked="true"/g,'$1aria-pressed="false" aria-checked="false"');
 if(b==='result'||hs==='#nutrition-result'){
  h=h.replace(/(<div class="su38r"><span>[^<]*Bioloji[^<]*<\/span><b>)/,(m0)=>m0+E([t(SEXN[p.sex]||''),actN(p.activity)].filter(Boolean).join(' · '))+(p.sex||p.activity?' · ':''));
  if(lowLose()&&h.indexOf('z7w')<0){const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+z7box()+h.slice(i+9):z7box()+h;
   h=h.replace('<section class="card g">','<section class="card g cm230x">').replace(/(<details class="card flat"><summary data-act="how")/,'<details class="card flat cm230x"><summary data-act="how"').replace(/Planın hazırdır\./g,t('Arıqlama planı qurulmur.')); /* W7 (R5-P2-09): xəbərdarlığın altında «~kkal · Çəki azaltmaq» yox */
   h=h.replace(/<button class="btn full([^"]*)" data-act="finish"/,'<button class="btn full$1 cm231off" aria-disabled="true" data-act="finish"');}
  else if(nearLose()&&h.indexOf('z7s')<0){const i=h.indexOf('</header>');if(i>=0)h=h.slice(0,i+9)+z7soft()+h.slice(i+9);}}
 if((b==='plan'||hs==='#nutrition-plan')&&hasPlan()&&lowLose()&&h.indexOf('z7w')<0){
  /* mövcud arıqlama planı göstərilmir — yalnız xəbərdarlıq (data silinmir; məqsəd dəyişəndə plan özü yenidən qurulur) */
  return `<header><p class="ey">${t('Planım')}</p><h1 class="h1">${t('Arıqlama planı dayandırıldı')}</h1></header>${z7box()}<button class="lnk" data-go="#nutrition-body">${t('Ölçüləri dəyiş')}</button>`;}
 if(b==='goal'&&bmi()!=null&&bmi()<18.5&&h.indexOf('z7g')<0)h=h.replace(/(data-v="lose"[^>]*>)/,'$1<small class="cm231x z7g">'+t('Çəkin normadan aşağıdır — tövsiyə olunmur')+'</small>');
 return h;});

/* ═════ Z9 (V3.1.234, R4-P4-02/03/10) · #legal: HLT izahı, ləğvdə məlumatın taleyi, audit sadə dildə (heşlər gizli) */
const CODEN={TOS:'İstifadə şərtləri',PRV:'Məxfilik siyasəti',AGE:'Yaş həddi',HLT:'Sağlamlıq məlumatı razılığı',SHR:'Mütəxəssisə göndərmə razılığı',MKT:'Marketinq razılığı',CORP:'Korporativ proqram şərtləri',DLV:'Çatdırılma şərtləri',SUB:'Abunə şərtləri',BKG:'Görüş razılığı (koordinator və mütəxəssis)',HDT:'Sağlamlıq məlumatı → yalnız mütəxəssis',NTF:'Tədbir bildirişi razılığı',DEMO:'Demo istifadəçi (sahib)'}; /* V3.1.237 (E3): BKG/HDT — NutriDoc contract consent.booking / consent.health_data */
wrapR('legal',(h,b)=>{
 if(!b&&h.indexOf('z9hlt')<0)h=h.replace(/(<b>Sağlamlıq məlumatı razılığı<\/b>(?:<small[^>]*>[^<]*<\/small>)?)/,`$1<small class="z9x z9hlt">${t('Tətbiqdə fərdi plan qurmaq üçün sağlamlıq məlumatın (ölçülər, allergiya, analiz) bu cihazda saxlanır. Mütəxəssisə sual və ya analiz göndərmək üçün hər sorğuda ayrıca «Sağlamlıq məlumatı (könüllü)» razılığı verirsən — o məlumatı yalnız mütəxəssis görür, koordinator görmür.')}</small>`);
 if(!b)h=h.replace(/(\d+) qeyd · zəncir bütövdür/g,'$1 '+t('qeyd · heç biri dəyişdirilməyib'));
 if(b==='audit'){
  h=h.replace(/<b>Zəncir bütövdür<\/b><small>[^<]*<\/small>/,`<b>${t('Qeydlər dəyişdirilməyib')}</b><small>${t('Hər hərəkət tarix və vaxtla yazılır; sonradan dəyişdirilsə, burada görünər.')}</small>`)
   .replace(/<small class="mono">[^<]*<\/small>/g,'')
   .replace(/<b>([A-Z]{2,4})-\d+\.\d+ · ([^<]*)<\/b>/g,(m0,c,act)=>`<b>${E(t(CODEN[c]||c))} — ${E(act.replace(/^verdi$/,t('razılıq verdi')).replace(/^geri götürdü$/,t('razılığı geri götürdü')))}</b>`)
   .replace(/ · checkout</g,' · '+t('sifariş')+'<').replace(/ · miqrasiya</g,' · '+t('köhnə versiyadan köçürülüb')+'<');}
 return h;});
/* ləğv təsdiqində məlumatın taleyi (mütəxəssis müraciəti və klinika sorğusu) */
/* W5 (V3.1.235, R5-P4-05): məlumatın taleyi FAKTİKİ göndərilən sahələrə görə; bir vəd — «Silinməsini istə» */
const CXFATE=id=>{const r=id?reqById(id):null;const q=r&&r.x;const L=[t('ad'),t('telefon')];if(q&&(q.msg||q.note))L.push(t('sual/qeyd'));if(q&&(q.day||q.slot))L.push(t('istədiyin vaxt'));if(q&&((q.lab&&Object.keys(q.lab).length)||(q.labDel&&q.labDel.length)))L.push(t('analiz nəticələri'));
 return t('Müraciət dayanacaq. Koordinatora artıq göndərilib')+': '+L.join(', ')+'. '+t('Silinməsini istəyirsənsə, «Hüquqi və məxfilik» bölməsində həmin müraciətin yanında «Silinməsini istə» düyməsinə toxun.');};
const cxId=(h,act)=>{const m=new RegExp('data-act="'+act+'" data-v="([^"]+)"').exec(h);return m?m[1]:null;};
wrapR('care',h=>h.indexOf('cm231cx')>=0&&h.indexOf('z9cx')<0?h.replace(/(<div class="cm231cx"[^>]*><b>[^<]*<\/b>)/,`$1<small class="z9x z9cx">${E(CXFATE(cxId(h,'cm231cxok')))}</small>`):h);
wrapR('experts',h=>h.indexOf('z9cx')>=0?h:h.replace(/(<div class="cm230ok" role="alertdialog"[^>]*><b>[^<]*<\/b>)/,`$1<small class="z9x z9cx">${E(CXFATE(cxId(h,'cm230xok')))}</small>`));

/* ═════ Z10 (V3.1.234, R4-P5-05, R4-P4-04) · nadir allergenlər «Digər allergiyalar» altında, qısa izahla; mütəxəssis axtarışında sinonimlər; sayğac = görünən kart */
const RARE=[['Xardal','xardal toxumu, xardal sousu'],['Kərəviz','kərəviz kökü, sapı və ədviyyatı'],['Sulfit','qurudulmuş meyvə, şərab, sirkə — konservant'],
 ['Xərçəngkimilər','krevet, xərçəng, omar'],['Molyusklar','midiya, istridyə, kalmar'],['Lüpin','lüpin unu — bəzi çörək və makaronlarda']];
wrapR('nutrition',(h,b)=>{if(b!=='limits'&&H()!=='#nutrition-limits')return h;if(h.indexOf('z10o')>=0)return h;
 const got=[];let anyOn=false;
 RARE.forEach(([k,x])=>{h=h.replace(new RegExp('<button class="chip" data-act="allergy" data-v="'+k+'" aria-pressed="(true|false)">[^<]*</button>'),(m0,pr)=>{if(pr==='true')anyOn=true;got.push(`<div class="z10r">${m0}<small>${E(t(x))}</small></div>`);return '';});});
 if(!got.length)return h;
 const det=`<details class="cm231opt z10o"${anyOn?' open':''}><summary><span>${t('Digər allergiyalar')}<small>${t('nadir hallar — toxun və aç')}</small></span></summary><div class="z10l">${got.join('')}</div></details>`;
 return h.replace(/(<div class="chips wrap">(?:<button class="chip" data-act="allergy"[^>]*>[^<]*<\/button>)*<\/div>)/,'$1'+det);});
/* mütəxəssis axtarışı: sinonimlər (MÜVƏQQƏTİ xəritə — founder/Dr. Emil təsdiqləməlidir) */
const SYN=[[/prediabet|diabet|seker|insulin|endokrin|hormon|hba1c|qlukoza|glukoza|metabol|tiroid|qalxanabenzer/,['emil']],[/arıqla|ariqla|kilo|ceki|obez|artiq ceki/,['emil','nermin']],[/dietoloq|qidalanma|pehriz|diet/,null]];
if(R.experts){const oE3=R.experts;R.experts=function(b){const u=mxU();const q=String(u.q||'').trim();if((b&&b!=='all')||!q)return oE3.apply(this,arguments);
 const f=fold2(q);const hit=SYN.find(([rx,ids])=>ids&&rx.test(f));if(!hit)return oE3.apply(this,arguments);
 u.q='';let r;try{r=oE3.apply(this,arguments);}finally{u.q=q;}if(!r||typeof r[1]!=='string')return r;let h=r[1];
 h=h.replace(/(<input id="mx26q"[^>]*value=")[^"]*(")/,'$1'+E(q)+'$2');
 const x=document.createElement('template');x.innerHTML=h;x.content.querySelectorAll('button.mx26c[data-go^="#experts-"]').forEach(el=>{if(!hit[1].includes(el.dataset.go.replace('#experts-','')))el.classList.add('cm230x');});
 const dv=document.createElement('div');dv.appendChild(x.content);h=dv.innerHTML;
 h=h.replace(/(<section><div class="row sp"><b class="h2">[^<]*<\/b>)/,`$1`).replace(/(<input id="mx26q"[^>]*>)/,`$1<small class="cm231x">${t('«')}${E(q)}${t('» üzrə uyğun mütəxəssis göstərilir')}</small>`);
 return [r[0],h];};}
wrapR('experts',(h,b)=>{if(b&&b!=='all')return h;const vis=(h.match(/class="card flat li mx26c(?![^"]*cm230x)[^"]*"/g)||[]).length;
 return h.replace(/(<b class="h2">[^<]*tərəfdaş mütəxəssisləri[^<]*<\/b><small class="muted">)(\d+)( \/ \d+<\/small>)/,(m0,a,n,z)=>a+vis+z);});

/* ═════════════ V3.1.235 · Tur 6 (G6b): W5–W8 (W1–W3 faylın başında, Z1 blokunda) ═════════════ */
/* W7 (R5-P2-10): arıqlayana kq ilə satılan yemək (məs. «Yarpaq dolması (kg)» ~1500 kkal) bir öyün kimi təklif olunmur — AI, «Sənə uyğun», əvəzləmə */
(function w7(){const C=window.MKCalc;if(!C||typeof C.okFor!=='function'||C.__w7)return;C.__w7=1;const o=C.okFor;
 C.okFor=function(it,prof){const r=o.apply(this,arguments);if(!r)return r;try{const p=prof||P();if(p&&p.goal==='lose'&&it&&/\((?:kg|kq)\)|\b(?:1\s*)?(?:kg|kq)\b/i.test(String(it.n||'')))return false;}catch(e){}return r;};})();
/* W6 (R5-P4-03): «Analizlərimi göndər» — həkim kodu yoxdursa mütəxəssis müraciəti formasının «Analiz nəticəsi (könüllü)» bölməsinə */
const noDoc=()=>!((S().acct||{}).doctor);
A.w6lab=()=>{ui().w6lab=1;M.save();M.go('#experts');};
wrapR('nd',(h,b)=>{if(!noDoc())return h;
 h=h.replace(/data-go="#nd-send"(\s*class="[^"]*")?([^>]*>)([\s\S]*?)(<\/button>)/g,(m0,c,a,inner,z)=>`data-act="w6lab"${c||''}${a}${inner.replace(/hələ fayl yoxdur|\d+ fayl/,t('kodsuz — mütəxəssis müraciəti ilə'))}${z}`);
 if(b==='send'&&h.indexOf('w6c')<0){const card=`<section class="card z7s w6c cm230keep" role="note"><b>${t('Həkim kodun yoxdur? Analizini yenə də göndərə bilərsən')}</b><small style="display:block;margin:4px 0 8px">${t('Mütəxəssisi seç → «Görüş sorğusu» → formada «Analiz nəticəsi (könüllü)» bölməsinə rəqəmləri yaz. Kod lazım deyil.')}</small><button class="btn sm" data-act="w6lab">${t('Mütəxəssis seç və analizi yaz')}</button></section>`;
  const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+card+h.slice(i+9):card+h;}
 return h;});
wrapR('experts',(h,b)=>{if(!ui().w6lab||h.indexOf('w6b')>=0)return h;if(b&&b!=='all')return h;
 const n=`<p class="note z7s w6b cm230keep">${t('Analiz nəticəni göndərmək üçün: mütəxəssisi seç → «Görüş sorğusu» → formada «Analiz nəticəsi (könüllü)». Həkim kodu lazım deyil.')}</p>`;const i=h.indexOf('</header>');return i>=0?h.slice(0,i+9)+n+h.slice(i+9):n+h;});
function w6dom(v){if(!ui().w6lab)return;const dt=v.querySelector('details.cm232lab');if(!dt)return;dt.open=true;delete ui().w6lab;M.save();try{dt.scrollIntoView({block:'center'});}catch(e){}}
/* W8 (R5-P4-08): «Prediabet» mövzu çipində və Dr. Emil kartının alt yazısında */
TOPN.sugar='Prediabet · qan şəkəri';
wrapR('experts',(h,b)=>{if(b&&b!=='all')return h;return h.replace(/(<button[^>]*data-go="#experts-emil"[^>]*>[\s\S]*?<small[^>]*>)([^<]*)(<\/small>)/,(m0,a,x,z)=>/rediabet/i.test(x)?m0:a+x+' · '+t('prediabet')+z);});

/* ═════ DOM keçidi (V3.1.233) */
const MONF=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const TX233=[[/Culinary Medicine-(?:in|nin)\b/g,'Kulinar tibb (sağlam yemək bişirmə) istiqamətinin'],[/Culinary Medicine(?![-\w])/g,'Kulinar tibb (sağlam yemək bişirmə)'],[/Culinary Medicine-[^\s,.]*/g,'Kulinar tibb (sağlam yemək bişirmə)'],[/obezitologiya(?! \()/g,'obezitologiya (artıq çəkinin müalicəsi)'],[/Obezitologiya(?! \()/g,'Obezitologiya (artıq çəkinin müalicəsi)'],
 [/insulin rezistentliyi(?! \()/g,'insulin rezistentliyi (bədənin insulinə zəif cavabı)'],[/Mütəxəssisin AI asistanı/g,'Mütəxəssisin sual-cavab köməkçisi'],[/^\s*Hələ doldurulmayıb — 20 saniyə\s*$/,'Adını əlavə et (20 san)']];
/* V3.1.520 PK9: TX233 izahları (Culinary Medicine → «Kulinar tibb (…)») yalnız AZ-da — RU/EN-də tərcümə olunmuş mətnə AZ yazı qarışırdı. ?s520=0 köhnə */
const K520=/[?&]s520=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
const AZ520=()=>{try{return !M.I18N||M.I18N.lang()==='az';}catch(e){return true;}};
function dom233(v){const h=H();
 const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let nd;const L=[];while((nd=tw.nextNode()))L.push(nd);
 const isoOn=/^#(experts|care|nd)/.test(h);const docP=/^#experts-/.test(h)||/^#profile/.test(h);
 L.forEach(n=>{const s=n.nodeValue;if(!s||!s.trim())return;const pe=n.parentElement;if(!pe||/^(TEXTAREA|SCRIPT|STYLE|OPTION)$/.test(pe.tagName))return;let o=s;
  if(docP&&(AZ520()||K520))TX233.forEach(([rx,to])=>{rx.lastIndex=0;if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,t(to));}});
  if(isoOn&&o.indexOf('Qiymət tezliklə')>=0)o=o.replace(/(?:…\s*)?Qiymət tezliklə\.?/g,PRICE_TX+'.'); /* X30: sonradan çəkilən qiymət yazısı */
  if(isoOn&&/\b20\d\d-\d\d-\d\d\b/.test(o))o=o.replace(/\b(20\d\d)-(\d\d)-(\d\d)\b/g,(m0,y,mo,d)=>(+d)+' '+t(MONF[(+mo)-1]||''));
  if(o!==s)n.nodeValue=o;});
 /* X25: nəticə ekranı — razılıq düymədən yuxarıda; razılıqsız «Planın hazırdır» deyilmir; boz düymənin altında izah */
 if(h==='#nutrition-result'){const fin=v.querySelector('[data-act="finish"]');const off=!!fin&&fin.classList.contains('cm231off');const box=v.querySelector('.cm230hlt');
  if(fin&&box&&box.nextElementSibling!==fin&&!box.contains(fin))fin.before(box);
  let hn=v.querySelector('.cm233hint');if(off&&fin&&!hn){hn=document.createElement('small');hn.className='cm233hint';hn.textContent=t('Planı görmək üçün yuxarıdakı «Sağlamlıq razılığı» qutusunu işarələ');fin.after(hn);}else if(!off&&hn)hn.remove();
  v.querySelectorAll('.v220ref *').forEach(e=>{if(e.children.length)return;const tx=e.textContent;if(off&&/Planın hazırdır\./.test(tx)){e.dataset.cm233=tx;e.textContent=tx.replace('Planın hazırdır.',t('Razılıqdan sonra plan açılacaq.'));}else if(!off&&e.dataset.cm233){e.textContent=e.dataset.cm233;delete e.dataset.cm233;}});}
 /* X30: #care «Mütəxəssislə danış» → həkimlər siyahısına sürüşür və vurğulanır */
 if(h==='#care'){const tk=[...v.querySelectorAll('button.v174r[data-go="#experts"]')].find(b=>/Mütəxəssislə danış/.test(b.textContent));const docs=v.querySelector('.c62hs');
  if(tk&&docs&&!tk.dataset.cm233){tk.dataset.cm233='1';tk.addEventListener('click',()=>{const sec=docs.closest('section')||docs;sec.classList.remove('cm233hl');void sec.offsetWidth;sec.classList.add('cm233hl');},true);}
  const ib=v.querySelector('.cm232ib small');if(ib&&!ib.dataset.cm233){ib.dataset.cm233='1';const cx=cancelledAll().length;let act=0;try{act=(M.CARE&&M.CARE.reqs?M.CARE.reqs():[]).filter(r=>r&&r.st!=='x').length;}catch(e){}
   if(cx)ib.textContent=(act?act+' '+t('aktiv'):t('aktiv yoxdur'))+' · '+cx+' '+t('ləğv edilib');}}
 /* X31: menyuda axtarış ikonuna yazı */
 v.querySelectorAll('button[aria-label*="xtar"]:not([data-cm233])').forEach(b=>{if(b.textContent.trim()||b.closest('#tabs'))return;b.dataset.cm233='1';const s=document.createElement('span');s.className='cm233sch';s.textContent=t('Axtar');b.appendChild(s);});}
/* ═════════════ V3.1.236 · Tur 7 (G7): R6-P4-01/02/11 bir razılıq qeydi, R6-P4-03/04 sağlamlıq qaralamaları yalnız yaddaşda, audit sahə adları ═════════════ */
/* vaxt dəyişimi: EYNİ müraciət yenilənir (alıcı, sahələr, analiz qalır); Müraciətlərim-dəki güzgü qeydi də yeni vaxtı alır; audit-ə dəyərsiz qeyd */
function logResched236(id0){try{const id=canon236(id0);const r=reqById(id);if(!r)return;const to=r.k==='mx'?docN(r.x.doc):'CitoMed · '+(r.x.n||'');
 LEG().log('SHR','vaxtı dəyişdi','Müraciətlərim',{rid:id,to});M.save();}catch(e){}}
function resched236(nw){try{careReq().forEach(c=>{if(c&&c.mx===nw.id&&c.st!=='x'){c.day=nw.day;c.slot=nw.slot;c.chg=M.TODAY();}});}catch(e){}logResched236(nw.id);}
/* R6-P4-03: forma qaralaması (ad, telefon, analiz dəyərləri, sual, qeyd) razılıq + göndərişdən əvvəl localStorage-a YAZILMIR — yalnız yaddaşda.
   Xassə görünməz (enumerable:false) edilir: JSON.stringify(ST) onu ötürür; səhifə yenilənəndə qaralama itir (gözlənilən). Göndərişdə dəyərlər müraciət qeydinə köçür. */
const MEM236={};
function memProp236(o,k,slot){if(!o||typeof o!=='object')return;const d=Object.getOwnPropertyDescriptor(o,k);if(d&&d.get&&!d.enumerable)return;
 MEM236[slot]=d?d.value:undefined;Object.defineProperty(o,k,{get(){return MEM236[slot];},set(x){MEM236[slot]=x;},enumerable:false,configurable:true});}
function mem236(){try{const u=ui();memProp236(u,'cm231c','c');memProp236(mxU(),'msg','msg');memProp236(careU(),'note','note');}catch(e){}}
mem236();try{M.save();}catch(e){} /* köhnə versiyanın yaddaşdakı qaralaması növbəti yazıda düşür */
window.addEventListener('hashchange',mem236);
wrapA('cm230rs',function(o,args){mem236();return o.apply(this,args);});
['experts','care'].forEach(k=>{const o0=R[k];if(typeof o0!=='function')return;R[k]=function(){mem236();return o0.apply(this,arguments);};}); /* render-dən ƏVVƏL */
/* ═════════════ V3.1.237 · E3 (Master audit 2): mütəxəssislər — birbaşa görüş, rol, razılıqlar, tək giriş; qayğı CTA-ları ═════════════
   Mənbə: docs/eval2/D3_MUTEXESSISLER_AUDIT.md (D3-01…20), docs/eval2/INTEGRATION_CONTRACT.md (nutridoc-mykahi/0.3: E2 slot, E3 sifariş,
   status modeli, consent.booking / consent.health_data), docs/eval2/D1_TABLAR_CTA_KLAVIATURA.md (D1-12/14, D1-20/21).
   Yalnız müştəri rejimində (bu IIFE sahib rejimində və ?s231=0-da işləmir).
   SİMULYASİYA: boş vaxtlar deterministik nümunədir (NutriDoc E2 formasında: start/end, specialist_id, format) — real vaxtlar NutriDoc-dan gələcək;
   bu cümlə hər slot ekranında yazılır. Görüş ani «confirmed» olur (E3 default); statuslar contract ilə eynidir.
   Data: ST.bk37 = görüşlər. Köhnə müraciətlər (ST.mx26.req, ST.care.req) toxunulmur — «Görüşlərim»də «köhnə sorğu» kimi görünür, öz axınları (#care-r-…) işləyir.
   Razılıq: iki ayrı qutu — booking (ad, telefon, xidmət, vaxt → koordinator + mütəxəssis, məcburi) və health_data (analiz dəyərləri → YALNIZ mütəxəssis, könüllü);
   analiz sahələri yalnız health_data işarəli olanda görünür və göndərilir. Audit (#legal-audit): BKG / HDT — yalnız sahə adları, dəyər yox. */
const BK3V='1.0'; /* razılıq mətninin versiyası (contract consent.version) */
const SLOT_NOTE=t('Maket: vaxtlar nümunədir — real vaxtlar NutriDoc-dan gələcək');
const CXP='Pulsuz ləğv və vaxt dəyişmə — görüşdən 24 saat əvvələdək. Sonra da ləğv etmək olar; mütəxəssisin vaxtı boş qalmasın deyə mümkün qədər tez xəbər ver.';
const DISC=()=>M.note?M.note(t('Diaqnoz və müalicə həkimdədir; myKAHI və KAHI menyusu bunu əvəz etmir. Təcili vəziyyətdə 103-ə zəng et.')):'';
const bkL=()=>{const s=S();s.bk37=Array.isArray(s.bk37)?s.bk37:[];return s.bk37;};
const D3=()=>{try{return (M.MX26&&M.MX26.D)||[];}catch(e){return [];}};
const DB3=id=>D3().find(d=>d&&d.id===id)||null;
/* rol: NutriDoc E1 `clinical` bayrağı (və ya gələcək `kind:'coach'`) gələnə qədər rol mətnindən. Həkim / Dietoloq = klinik */
const CLIN_RX=/həkim|dietoloq|qastroenteroloq|endokrinoloq|kardioloq|nutrisioloq/i;
/* V3.1.514b CL P8-F4: ixtisasın BİR mənbəyi — həkimin öz `r` mətni (app.html MX26.D). Kart, siyahı və profil eyni qısa adı göstərir; dietoloqu endokrinoloq kimi yazmırıq */
const S514=!/[?&]s514=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
const specOf=d=>{const r=String(d&&d.r||'');return /dietoloq/i.test(r)?'Həkim-dietoloq':/qastroenteroloq/i.test(r)?'Qastroenteroloq':/endokrinoloq/i.test(r)?'Endokrinoloq':'Həkim';};
function roleOf(d){if(!d)return {clinical:true,label:''};let c;if(typeof d.clinical==='boolean')c=d.clinical;else if(d.kind)c=d.kind!=='coach';else c=CLIN_RX.test(String(d.r||''));
 return {clinical:c,label:c?(S514?t(specOf(d)):(/dietoloq/i.test(d.r||'')?t('Həkim-dietoloq'):t('Həkim'))):String(d.r||t('Məşqçi'))};}
const roleB=d=>{const r=roleOf(d);return r.clinical?`<span class="e3rl c">${t('Klinik')} · ${E(r.label)}</span>`:`<span class="e3rl n">${t('Qeyri-klinik')} · ${t('tibbi məsləhət vermir')}</span>`;};
/* yoxlama nişanı YALNIZ datadan (contract CR-02 verification{status,method,verified_at}); yoxdursa dürüst «yoxlanılır» — uydurma nişan yox */
const verB=d=>{const v=d&&d.verification;if(v&&v.status==='verified')return `<small class="e3vf ok">✓ ${t('Qeydiyyat yoxlanılıb')}${v.method?' · '+E(v.method):''}${v.verified_at?' · '+E(fd(v.verified_at)):''}</small>`;return `<small class="e3vf">${t('Kvalifikasiya məlumatı yoxlanılır')}</small>`;};
const CATS=[{k:'clinical',n:'Klinik mütəxəssislər',d:'Həkim və dietoloq — qiymətləndirmə, analizlərin şərhi, klinik qidalanma planı.'},
 {k:'coach',n:'Məşqçilər və wellness',d:'Fitness və Pilates məşqçisi, Wellness coach — qeyri-klinik: tibbi məsləhət vermir, diaqnoz qoymur, klinik plan vermir.',roles:['Fitness məşqçisi','Pilates məşqçisi','Wellness coach']}];
/* ehtiyac → mütəxəssis: MÜVƏQQƏTİ xəritə (MX26 data topics/areas əsasında) — klinik rəhbər təsdiqləməlidir. «İdman qidalanması» üzrə hələ heç kim yoxdur (dürüst boş). */
/* V3.1.313 (sahib 2026-12-07): ixtisas kartları — Dietoloq · Həzm şikayətləri (Qastroenteroloq) · Hormon və metabolizm (Endokrinoloq).
   «Xüsusi sağlamlıq ehtiyacları», «Aktiv həyat» çıxdı; köhnə açarlar (sugar/weight/sport) yalnız axtarış sinonimi kimi qalır. Endokrinoloq hələ yoxdur → Dr. Emil (metabolik sindrom) + dürüst qeyd. */
const NEEDS=[['diet','Dietoloq','qidalanma və pəhriz',['emil','tutu'],'qidalanma pəhriz dietoloq diet menyu çəki arıqlamaq arıqla kilo'],
 ['gut','Həzm şikayətləri','qastroenteroloq',['nermin'],'həzm mədə bağırsaq qastro qastroenteroloq köp qəbizlik mikrobiota'],
 ['metab','Hormon və metabolizm','endokrinoloq',['emil'],'hormon metabolizm endokrinoloq endokrin qan şəkəri şəkər prediabet diabet insulin hba1c qlükoza glukoza metabolik tiroid']];
const NSYN=[['weight','Çəki','',['emil','nermin'],'çəki arıqlamaq arıqla kilo piylənmə obezite obezitologiya'],['sport','İdman qidalanması','',[],'idman fitness məşq pilates zülal protein əzələ']];
const NOLD={sugar:'metab',weight:'diet',sport:'diet'};
const NBY=k=>NEEDS.find(n=>n[0]===k)||NEEDS.find(n=>n[0]===NOLD[k])||null;
const docTxt=d=>fold2([d.n,d.r,d.short,(d.areas||[]).join(' ')].join(' '));
/* axtarış = ad + ixtisas + sahələr + ehtiyac sinonimləri («qan şəkəri» → Dr. Emil) */
function searchDocs(q){const f=fold2(q).replace(/\s+/g,' ').trim();if(!f)return null;const ids=new Set();
 D3().forEach(d=>{if(docTxt(d).includes(f))ids.add(d.id);});
 NEEDS.concat(NSYN).forEach(n=>{const syn=fold2(n[1]+' '+n[2]+' '+n[4]);if(syn.includes(f)||n[4].split(/\s+/).some(w=>w.length>3&&f.includes(fold2(w))))n[3].forEach(i=>ids.add(i));});
 return ids;}
/* ── SİMULYASİYA: NutriDoc E2 formasında boş vaxtlar (deterministik — eyni gün eyni nəticə). Bazar və mütəxəssisin bir istirahət günü bağlı; 09:00–18:00. */
const hsh=s=>{let h=0x811c9dc5;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return h;};
const DUR={online:30,clinic:45};
const SV3=[['online','Onlayn konsultasiya','video zəng · 30 dəq'],['clinic','Klinikada qəbul','üz-üzə · 45 dəq']];
const FMTN={online:'Onlayn konsultasiya (video)',clinic:'Klinikada qəbul'};const FMTS={online:'Onlayn',clinic:'Klinikada'};
const pad2=n=>String(n).padStart(2,'0');const hm=m=>pad2(Math.floor(m/60))+':'+pad2(m%60);
const WDF=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə'];
const dayL=ds=>{const d=new Date(ds+'T12:00:00');return isNaN(d)?String(ds||''):t(WDF[d.getDay()])+', '+d.getDate()+' '+t(MON[d.getMonth()]);};
const actv=b=>!!b&&/^(requested|confirmed|rescheduled)$/.test(b.status);
/* klinikada qəbul ünvanı yalnız datada olan yerdə: Dr. Nərmin CitoMed həkimləri siyahısındadır (app.html CDOC + CLINIC.addr); qalanları — «təsdiqdən sonra» */
const ADDR={nermin:'CitoMed · 106 Möhsün Sənani küçəsi, Bakı (Nərimanov)'};
const placeTx=(doc,f)=>f==='online'?t('Qoşulma linki görüşdən əvvəl göndəriləcək'):(ADDR[doc]?ADDR[doc]:t('Klinika ünvanı təsdiqdən sonra göndəriləcək'));
function slotsFor(doc,fmt,days){const d=DB3(doc);if(!d)return [];const fm=(d.fmt||[]).filter(f=>DUR[f]);if(!fm.length)return [];let base='';try{base=M.TODAY();}catch(e){}if(!base)return [];
 const off=1+hsh('off|'+doc)%6;const taken=new Set(bkL().filter(b=>actv(b)&&b.specialist_id===doc).map(b=>b.start));const out=[];
 for(let i=1;i<=(days||14);i++){const ds=M.addDays(base,i);const wd=new Date(ds+'T12:00:00').getDay();if(wd===0||wd===off||(window.kahiHol&&window.kahiHol(ds)))continue; /* 30.12.2026: bayram (HOL250) — mütəxəssisin bayram qrafiki datada yoxdur, vaxt təklif olunmur */
  for(let m=9*60;m<18*60;m+=30){const hv=hsh(doc+'|'+ds+'|'+m);if(hv%100>=20)continue;const f=fm[(hv>>>7)%fm.length];if(fmt&&f!==fmt)continue;const du=DUR[f];if(m+du>18*60)continue;
   const st=ds+'T'+hm(m)+':00+04:00';if(taken.has(st))continue;
   out.push({slot_id:'ND-'+doc+'-'+ds.replace(/-/g,'')+hm(m).replace(':',''),specialist_id:doc,format:f,start:st,end:ds+'T'+hm(m+du)+':00+04:00',local_date:ds,local_time:hm(m),local_end:hm(m+du),simulated:true});}}
 return out;}
const dayS=ds=>{const d=new Date(ds+'T12:00:00');let td='';try{td=M.addDays(M.TODAY(),1);}catch(e){}return ds===td?t('sabah'):t(WDF[d.getDay()])+' '+d.getDate()+' '+t(MON[d.getMonth()]);};
/* görüş statusları — contract (v0.3 + tapşırıq): requested · confirmed · rescheduled · cancelled_by_client · cancelled_by_specialist · completed · no_show */
/* F2 (A4-03/04): vaxtlar SİMULYASİYADIR, qiymət/ünvan yoxdur — müştəriyə status «Sorğu göndərildi — koordinator təsdiqləyəcək» (heç vaxt «Təsdiqləndi» yox).
   Köhnə (V3.1.237–238) simulyasiya qeydləri «confirmed» saxlanıb — vst() onları da sorğu kimi göstərir. */
const STN={requested:['Sorğu göndərildi — koordinator təsdiqləyəcək','s'],confirmed:['Təsdiqləndi','ok'],rescheduled:['Yeni vaxt göndərildi — koordinator təsdiqləyəcək','s'],cancelled_by_client:['Ləğv etdin','w'],cancelled_by_specialist:['Mütəxəssis ləğv etdi','w'],completed:['Tamamlandı',''],no_show:['Gəlmədin','w']};
const vst=b=>b&&b.simulated&&b.status==='confirmed'?'requested':(b&&b.status);
const MK_NOTE=t('Maket: görüş real deyil — heç kim zəng etməyəcək');
const stP=b=>{const x=STN[vst(b)]||[b.status,''];return `<span class="pill ${x[1]}">${t(x[0])}</span>`;};
const photo=(d,c)=>`<img src="${E((window.IMGD&&window.IMGD[d.img])||'')}" alt="" class="${c||'mx26p'}" width="56" height="56" loading="lazy">`;
/* forma vəziyyəti YADDAŞDA (R6-P4-03: sağlamlıq qaralaması cihaza yazılmır); ad/telefon — cdraft() (o da yaddaşda) */
const BK={};
function bkS(doc){if(BK.doc!==doc){Object.keys(BK).forEach(k=>delete BK[k]);BK.doc=doc;const d=DB3(doc);BK.svc=d&&(d.fmt||[]).includes('online')?'online':'clinic';BK.lab={};BK.err={};}return BK;}
const sentF=b=>[t('ad'),t('telefon'),t('xidmət'),t('görüş vaxtı')]; /* F2: sual — sağlamlıq məlumatıdır, yalnız health_data ilə (hlF) */
const hlF=b=>[].concat(b&&b.msg?[t('sual')]:[],b&&b.health?[labNames236(b.health)]:[]).filter(Boolean).join(', ');
function labSec(s){const er=s.err||{};
 return `<div class="e3lab"><small class="muted">${t('Hamısı könüllüdür. Yalnız bu razılıq işarəli olanda göndərilir; koordinator görmür.')}</small><div class="g">${LABF.map(f=>{const k=f[0];const e=er['lab_'+k];
  const typ=k==='dt'?'type="date" max="'+M.TODAY()+'"':k==='oth'?'type="text" maxlength="80"':'type="text" inputmode="decimal" maxlength="5"';
  return `<label class="f">${t(f[1])}<input ${typ} id="e3l_${k}" data-act="e3lab" data-k="${k}"${f[2]?` placeholder="${E(t(f[2]))}"`:''} value="${E((s.lab||{})[k]||'')}"${e?' aria-invalid="true"':''}>${e?`<small class="cm231fe" role="alert">${E(t(e))}</small>`:''}</label>`;}).join('')}</div></div>`;}
function pickerHTML(doc,fmt,day,slot,actD,actS){const sl=slotsFor(doc,fmt,14);const days=[...new Set(sl.map(x=>x.local_date))];if(!days.includes(day))day=days[0]||'';
 const dsl=sl.filter(x=>x.local_date===day);
 return {day,html:days.length?`<div class="chips e3days" role="group" aria-label="${E(t('Gün seç'))}">${days.map(ds=>`<button class="chip" data-act="${actD}" data-v="${ds}" aria-pressed="${ds===day}">${E(dayS(ds))}</button>`).join('')}</div>
 <div class="e3tm" role="group" aria-label="${E(t('Saat seç'))}">${dsl.map(x=>`<button class="chip" data-act="${actS}" data-v="${E(x.slot_id)}" aria-pressed="${x.slot_id===slot}">${x.local_time}</button>`).join('')}</div>`
 :`<p class="muted">${t('Növbəti 14 gündə bu format üzrə boş vaxt yoxdur. Digər formatı seç və ya sonra yenə bax.')}</p>`};}
function bookSec(d){const s=bkS(d.id);const fm=(d.fmt||[]).filter(f=>DUR[f]);if(!fm.includes(s.svc))s.svc=fm[0]||'online';
 const pk=pickerHTML(d.id,s.svc,s.day,s.slot,'e3day','e3slot');s.day=pk.day;const pick=slotsFor(d.id,s.svc,14).find(x=>x.slot_id===s.slot)||null;if(!pick)s.slot='';
 const er=s.err||{};const c=cdraft();const fe=k=>er[k]?`<small class="cm231fe" role="alert">${E(t(er[k]))}</small>`:'';const ready=!!(s.bc&&pick);
 return `<section class="card e3bk cm230keep" id="e3bk"><b class="h2">${t('Görüş sorğusu')}</b><p class="e3sim" role="note">ⓘ ${E(SLOT_NOTE)}</p>
 <b class="e3st">1 · ${t('Xidmət')}</b><div class="chips">${SV3.filter(x=>fm.includes(x[0])).map(x=>`<button class="chip" data-act="e3svc" data-v="${x[0]}" aria-pressed="${s.svc===x[0]}">${t(x[1])} · ${t(x[2])}</button>`).join('')}</div>
 <small class="muted">${t('Fərdi plan və izləmə — ilk görüşdən sonra mütəxəssis təklif edir.')}</small>
 <b class="e3st">2 · ${t('Gün və saat')} <small class="muted">(${t('Bakı vaxtı')})</small></b>${s.svcNote&&!pick?`<p class="note w e3svn" role="status">${E(t('Seçdiyin vaxt'))} (${E(s.svcNote)}) ${E(t('bu xidmətdə boş deyil — yeni vaxt seç.'))}</p>`:''}${pk.html}${fe('slot')}
 <b class="e3st">3 · ${t('Əlaqə və razılıq')}</b>
 <label class="f">${t('Adın')}<input type="text" id="cm231nm" data-act="cm231in" data-k="nm" autocomplete="name" maxlength="40" value="${E(c.nm||'')}"${er.nm?' aria-invalid="true"':''}>${fe('nm')}</label>
 <label class="f">${t('Telefon')}<span class="cm231ph"><span class="pref">+994</span><input type="tel" id="cm231ph" data-act="cm231in" data-k="ph" inputmode="tel" autocomplete="tel-national" placeholder="50 312 48 96" maxlength="14" value="${E(fmtPh(c.ph||''))}"${er.ph?' aria-invalid="true"':''}></span>${fe('ph')}</label>
 <button class="chk wide e3c" data-act="e3bc" aria-pressed="${!!s.bc}"${er.bc?' aria-invalid="true"':''}><span class="bx">${s.bc?sv('check',12):''}</span><span class="grow"><b>${t('Görüş razılığı (məcburi)')}</b><br><small>${t('Görüşü təşkil etmək üçün adım, telefonum, seçdiyim xidmət və vaxt KAHI koordinatoruna və')} ${E(d.n)} ${t('tərəfinə göndərilsin.')}</small></span></button>${fe('bc')}
 <button class="chk wide e3c" data-act="e3hc" aria-pressed="${!!s.hc}"><span class="bx">${s.hc?sv('check',12):''}</span><span class="grow"><b>${t('Sağlamlıq məlumatı (könüllü)')}</b><br><small>${t('Sualımı və analiz nəticələrimi yalnız')} ${E(d.n)} ${t('görsün — KAHI koordinatoru görmür.')}</small></span></button>
 ${s.hc?`<label class="f">${t('Sualın (istəyə bağlı)')}<textarea id="e3msg" data-act="e3msg" maxlength="300" rows="2">${E(s.msg||'')}</textarea><small class="muted">${t('Yalnız')} ${E(d.n)} ${t('görür.')}</small></label>`+labSec(s):`<small class="muted f2hint">${HC_HINT()}.</small>`}
 ${gateHTML()}
 ${pick?`<div class="e3sum" role="status"><b>${t('Xülasə')}</b><small>${E(dayL(pick.local_date))} · ${pick.local_time}–${pick.local_end} (${t('Bakı vaxtı')})</small><small>${E(t(FMTN[pick.format]))} · ${E(placeTx(d.id,pick.format))}</small><small>${E(PRICE_TX)}.</small><small>${E(t(CXP))}</small><small><b>${t('Sorğu göndəriləcək — koordinator təsdiqləyəcək.')}</b></small></div>`:''}
 <button class="btn full${ready&&gateOk()?'':' cm231off'}" data-act="e3book" data-v="${E(d.id)}"${ready&&gateOk()?'':' aria-disabled="true"'}>${t('Görüş sorğusu göndər')}</button>
 ${ready&&gateOk()?'':`<small class="muted e3why">${!pick?t('Əvvəl gün və saatı seç.'):!s.bc?t('Görüş razılığını işarələ.'):t('Şərtlərlə razılığı işarələ.')}</small>`}</section>`;}
function card3(d){const fs=slotsFor(d.id,null,14)[0];const fm=(d.fmt||[]).filter(f=>DUR[f]).map(f=>t(FMTS[f])).join(' · ');
 return `<button class="card flat li mx26c e3card" data-go="#experts-${E(d.id)}">${photo(d)}<span class="t"><b>${E(d.n)}</b>${roleB(d)}<small class="muted">${E(t(d.r||''))}</small>${fm?`<small>${E(fm)}</small>`:''}<small class="e3fs">${fs?t('İlk boş vaxt')+': '+E(dayS(fs.local_date))+', '+fs.local_time+' ('+t('nümunə')+')':t('Yaxın 14 gündə boş vaxt yoxdur')}</small>${verB(d)}</span><span class="chev">${sv('chev',16)}</span></button>`;}
const bkRow=b=>`<button class="li" data-go="#experts-bk-${E(b.id)}"><span class="t"><b>${E(docN(b.specialist_id))}</b><small class="muted">${E(dayL(b.local_date))} · ${E(b.local_time)} · ${E(t(FMTS[b.format]||''))}</small></span>${stP(b)}</button>`;
/* V3.1.495 (A1-5): #care-inbox köhnə sorğunu öz siyahısında (allReq) göstərir — burada təkrarlanmasın */
const legRows=()=>/^#care-inbox/.test(location.hash)?'':mxReq().filter(x=>x&&x.st!=='x'&&x.st!=='done').map(x=>`<button class="li" data-go="#care-r-m${E(x.id)}"><span class="t"><b>${E(docN(x.doc))}</b><small class="muted">${t('Köhnə sorğu (koordinator zəngi ilə)')}${x.day?' · '+E(fd(x.day)):''}${x.slot?' · '+E(t(x.slot)):''}</small></span><span class="pill s">${t(x.st==='ok'?'Təsdiqləndi':'Göndərildi')}</span></button>`).join('');
function myBk(empty){const L=bkL();const act=L.filter(actv),old=L.filter(b=>!actv(b)).slice(0,3);const lg=legRows();
 if(!L.length&&!lg)return empty?`<section class="card e3my cm230keep"><b class="h2">${t('Görüşlərim')}</b><small class="muted">${t('Görüşlərin burada görünəcək.')}</small></section>`:'';
 return `<section class="card e3my cm230keep"><b class="h2">${t('Görüşlərim')}</b><div class="list">${act.concat(old).map(bkRow).join('')}${lg}</div><button class="lnk" data-go="#care-inbox">${t('Bütün müraciətlərim')} ›</button></section>`;}
function vNeed(){return `${M.back('#care','Mütəxəssislər')}<header><p class="ey">${t('Mütəxəssislə danış')}</p><h1 class="h1">${t('Nəyə kömək lazımdır?')}</h1><p class="lead">${t('Seç — uyğun mütəxəssisləri göstərək. Vaxtı birbaşa seçirsən.')}</p></header>
 <div class="e3nl">${NEEDS.map(n=>{const c=n[3].filter(id=>DB3(id)).length;return `<button class="card li e3ni" data-act="e3need" data-v="${n[0]}"><span class="t"><b>${t(n[1])}</b><small class="muted">${t(n[2])}</small></span><span class="pill${c?' s':''}">${c?c+' '+t('mütəxəssis'):t('hələ yoxdur')}</span></button>`;}).join('')}</div>
 <button class="btn o full" data-act="e3all">${t('Bütün mütəxəssisləri göstər')}</button>
 <p class="note w e3red">${t('Sinə ağrısı, huşun itməsi, nəfəs darlığı kimi kəskin vəziyyətdə dərhal 103-ə zəng et.')}</p>`;}
/* V3.1.316 (sahib: «Nəyə kömək lazımdır?» blokunu mütəxəssislərin səhifəsindən qaldır — ixtisas kartı birbaşa həkimə aparır). ?s315=0 köhnə */
const S326=!/[?&]s326=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()));
window.SE326=S326;
const S316=!/[?&]s315=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()));
function vList3(){const u=mxU();const q=String(u.q||'').trim();const nd=(S316&&!S514)?null:NBY(u.e3need||''); /* V3.1.514b CL P8-F9: ehtiyac/ixtisas çipləri */const hit=q?searchDocs(q):null;
 let L=D3().slice();if(nd)L=L.filter(d=>nd[3].includes(d.id));if(hit)L=L.filter(d=>hit.has(d.id));
 const cl=L.filter(d=>roleOf(d).clinical),co=L.filter(d=>!roleOf(d).clinical),coAll=D3().filter(d=>!roleOf(d).clinical);const sport=nd&&nd[0]==='sport';
 return `${M.back('#care','Mütəxəssislər')}<i class="v151" hidden></i><header><p class="ey">${t('Mütəxəssislər')}</p><h1 class="h1">${t('Mütəxəssis tap')}</h1><p class="lead">${t(S316?'Adla və ya ixtisasla axtar — uyğun vaxt üçün müraciət edirsən.':'Ehtiyacını seç və ya axtar — uyğun vaxt üçün müraciət edirsən.')}</p></header>
 ${ui().w6lab?`<p class="note z7s w6b cm230keep">${t('Analiz nəticəni göndərmək üçün: mütəxəssisi seç → gün və saatı seç → «Sağlamlıq məlumatı (könüllü)» razılığını işarələ və rəqəmləri yaz. Həkim kodu lazım deyil.')}</p>`:''}
 <label class="f">${t('Axtar')}<input id="mx26q" type="search" autocomplete="off" placeholder="${E(t('Ad, ixtisas və ya ehtiyac: məs. qan şəkəri'))}" value="${E(u.q||'')}" data-act="mx26q"></label>
 ${S316&&!S514?'':`<b class="h2">${t('Nəyə kömək lazımdır?')}</b><div class="chips e3nd" role="group" aria-label="${E(t('Ehtiyaca görə süz'))}">${NEEDS.map(n=>`<button class="chip" data-act="e3need" data-v="${n[0]}" aria-pressed="${!!nd&&nd[0]===n[0]}">${t(n[1])}</button>`).join('')}</div>`}
 ${nd&&nd[0]==='metab'?`<p class="note e3met">${t('Endokrinoloq hələ qoşulmayıb — tezliklə. Hələlik metabolik sindrom və insulin rezistentliyi üzrə Dr. Emil Hidayətli kömək edə bilər.')}</p>`:''}
 ${nd||q?`<p class="cm231x e3flt">${[nd?'«'+E(t(nd[1]))+'»':'',q?'«'+E(q)+'»':''].filter(Boolean).join(' + ')} ${t('üzrə')}: ${cl.length+co.length} ${t('mütəxəssis')} · <button class="lnk" data-act="e3clr">${t('Sıfırla')}</button></p>`:''}
 <section class="e3cat"><div class="row sp"><b class="h2">${t(CATS[0].n)}</b><small class="muted">${cl.length}</small></div><small class="muted">${t(CATS[0].d)}</small>
 ${cl.length?`<div class="dishes">${cl.map(card3).join('')}</div>`:`<section class="card flat"><small class="muted">${sport?t('İdman qidalanması üzrə mütəxəssis hələ qoşulmayıb. «Ümumi qidalanma» üzrə klinik mütəxəssislər kömək edə bilər.'):t('Bu axtarışa uyğun mütəxəssis tapılmadı.')}</small>${sport?`<button class="lnk" data-act="e3need" data-v="diet">${t('Ümumi qidalanma')} ›</button>`:''}<button class="lnk" data-act="e3clr">${t('Süzgəci sıfırla')}</button></section>`}</section>
 <section class="e3cat"><div class="row sp"><b class="h2">${t(CATS[1].n)}</b><small class="muted">${co.length}</small></div><small class="muted">${t(CATS[1].d)}</small>
 ${coAll.length?(co.length?`<div class="dishes">${co.map(card3).join('')}</div>`:''):`<section class="card flat e3soon"><b>${t('Məşqçilər — tezliklə')}</b><small class="muted">${t('Hələ heç bir məşqçi qoşulmayıb. Qoşulanda burada')} ${CATS[1].roles.map(r=>t(r)).join(', ')} ${t('ayrıca, «tibbi məsləhət vermir» nişanı ilə görünəcək.')}</small></section>`}</section>
 ${myBk(true)}
 <button class="lnk" data-go="#alliance">${t('Tərəfdaşlar haqqında')} ›</button>
 ${DISC()}`;}
function vDoc3(d){const u=mxU();const ab=!!u.e3ab;const nx=slotsFor(d.id,null,14).slice(0,3);const act=bkL().filter(b=>actv(b)&&b.specialist_id===d.id);const bio=d.bio&&d.bio.length;
 if(u.tab==='book'){u.tab='svc';raf(()=>scrollEl('#e3bk'));} /* «Görüş sorğusu göndər» (AI Asistan kartı, köhnə keçidlər) → görüş bölməsi */
 if(ui().w6lab){delete ui().w6lab;BK.doc=null;bkS(d.id).hc=true;raf(()=>scrollEl('#view .e3lab'));} /* W6: «Analizlərimi göndər» — health_data qutusu açıq gəlir, işarəni istifadəçi saxlayır/götürür */
 return `${M.back('#experts','Mütəxəssislər')}<section class="card mx26h e3h">${photo(d,'mx26b')}<div class="t"><h1 class="h1 sm">${E(d.n)}</h1>${roleB(d)}<small>${E(t(d.r||''))}${d.lead?' · '+t('KAHI elmi rəhbəri'):''}</small>${d.exp?`<small class="muted">${E(t(d.exp))}</small>`:''}${verB(d)}</div></section>
 ${act.map(b=>`<button class="card cm232act cm230keep" data-go="#experts-bk-${E(b.id)}"><span class="t"><b>${t(vst(b)==='confirmed'?'Görüşün var':'Görüş sorğun var')}</b><small>${E(dayL(b.local_date))} · ${E(b.local_time)} · ${E(t((STN[vst(b)]||[''])[0]))}</small></span><span class="go">${t('Bax')} ›</span></button>`).join('')}
 <section class="card e3ab"><b class="h2">${t('Haqqında')}</b><p>${E(t(d.short||''))}</p>${d.edu?`<small><b>${t('Təhsil')}:</b> ${E(t(d.edu))}</small>`:''}${d.mem?`<small><b>${t('Üzvlük')}:</b> ${E(t(d.mem))}</small>`:''}
 ${bio?`<button class="lnk" data-act="e3ab" aria-expanded="${ab}">${t(ab?'Qısalt':'Ətraflı bax')}</button>${ab?d.bio.map(p=>`<p>${E(t(p))}</p>`).join(''):''}`:`<small class="muted">${t('Profil hazırlanır')}</small>`}
 ${(d.areas||[]).length?`<div class="mx26tc">${d.areas.map(a=>`<span>${E(t(a))}</span>`).join('')}</div>`:''}</section>
 ${nx.length?`<section class="card e3nx"><b>${t('Ən yaxın boş vaxtlar')} <small class="muted">(${t('nümunə')})</small></b><div class="chips">${nx.map(x=>`<button class="chip" data-act="e3quick" data-v="${E(x.slot_id)}" data-d="${E(d.id)}">${E(dayS(x.local_date))} · ${x.local_time} · ${E(t(FMTS[x.format]))}</button>`).join('')}</div></section>`:''}
 ${bookSec(d)}
 <section class="card flat"><b>${t('Rəylər')}</b><small class="muted">${t('Hələ təsdiqlənmiş rəy yoxdur. Rəylər yalnız tamamlanmış görüşdən sonra yazılır.')}</small></section>
 ${DISC()}`;}
function vBk(id){const b=bkL().find(x=>x&&x.id===id);const bk0=M.back('#experts','Mütəxəssislər');
 if(!b)return bk0+`<section class="cm233e cm230keep"><h1 class="h1">${t('Görüş tapılmadı')}</h1><p>${t('Bu keçid köhnədir və ya görüş bu cihazda yoxdur.')}</p><button class="btn full" data-go="#experts">${t('Mütəxəssislər')}</button></section>`;
 const d=DB3(b.specialist_id)||{n:b.specialist_id,r:''};const free=(Date.parse(b.start)-Date.now())>1440*60000;
 const acts=!actv(b)?'':BK.cx===b.id?`<div class="cm231cx" role="alertdialog" aria-label="${E(t('Görüşü ləğv etmək istəyirsən?'))}"><b>${t('Görüşü ləğv etmək istəyirsən?')}</b><small>${free?t('Görüşə 24 saatdan çox var — ləğv pulsuzdur.'):t('Görüşə 24 saatdan az qalıb. Ləğv etmək olar — pilotda cərimə yoxdur, amma mütəxəssisin vaxtı boş qalır.')}</small><div class="row"><button class="btn sm danger" data-act="e3cxok" data-v="${E(b.id)}">${t('Görüşü ləğv et')}</button><button class="btn o sm" data-act="e3cxno">${t('Xeyr, saxla')}</button></div></div>`
  :`<div class="row wrap e3act"><button class="btn o sm" data-act="e3rs" data-v="${E(b.id)}">${t('Vaxtı dəyiş')}</button><button class="btn o sm danger" data-act="e3cx" data-v="${E(b.id)}">${t(b.status==='requested'?'Sorğunu geri çək':'Görüşü ləğv et')}</button></div>`;
 let rs='';if(BK.rs===b.id&&actv(b)){const pk=pickerHTML(b.specialist_id,b.format,BK.rday,BK.rslot,'e3rday','e3rslot');BK.rday=pk.day;
  rs=`<section class="card e3bk cm230keep" id="e3rs"><b class="h2">${t('Yeni vaxt seç')}</b><small class="muted">${E(t(FMTN[b.format]))} · ${t('Bakı vaxtı')}</small><p class="e3sim">ⓘ ${E(SLOT_NOTE)}</p>${pk.html}<div class="row wrap"><button class="btn sm${BK.rslot?'':' cm231off'}" data-act="e3rsok" data-v="${E(b.id)}">${t('Yeni vaxtı təsdiqlə')}</button><button class="btn o sm" data-act="e3rsx">${t('Dəyişmədən çıx')}</button></div></section>`;}
 return `${bk0}<header><p class="ey">${t(vst(b)==='requested'||b.status==='rescheduled'?'Görüş sorğusu':'Görüş')}</p><h1 class="h1">${E(d.n)}</h1><div class="row wrap e3hd">${stP(b)}${roleB(d)}</div></header>
 <p class="note w f2mk cm230keep" role="note">${E(MK_NOTE)}</p>
 <section class="card e3det cm230keep"><div class="e3kv"><b>${t('Tarix və saat')}</b><span>${E(dayL(b.local_date))} · ${E(b.local_time)}–${E(b.local_end)} (${t('Bakı vaxtı')})</span></div>
 <div class="e3kv"><b>${t('Format')}</b><span>${E(t(FMTN[b.format]||''))}</span></div>
 <div class="e3kv"><b>${b.format==='online'?t('Qoşulma'):t('Ünvan')}</b><span>${E(b.location&&b.location.address?b.location.address:placeTx(b.specialist_id,b.format))}</span></div>
 <div class="e3kv"><b>${t('Qiymət')}</b><span>${E(PRICE_TX)}</span></div>
 <div class="e3kv"><b>${t('Ləğv qaydası')}</b><span>${E(t(CXP))}</span></div>
 <div class="e3kv"><b>${t('Kimə nə göndərildi')}</b><span>${t('Koordinator və mütəxəssis')}: ${E(sentF(b).join(', '))}${hlF(b)?`<br>${t('Yalnız mütəxəssis (sağlamlıq razılığı)')}: ${E(hlF(b))}`:''}${b.healthDel?`<br>${t('Sual və analiz dəyərləri bu cihazdan silinib (sağlamlıq razılığı geri götürülüb)')}`:''}</span></div>
 <p class="e3sim">ⓘ ${E(SLOT_NOTE)}</p>${acts}</section>${rs}
 <section class="card flat"><b>${t('Status tarixçəsi')}</b><ol class="e3hs">${(b.hist||[]).map(h=>`<li><b>${t((STN[b.simulated&&h.status==='confirmed'?'requested':h.status]||[h.status])[0])}</b> <small class="muted">${E(bakuT(h.at))}${h.note?' · '+E(h.note):''}</small></li>`).join('')}</ol></section>
 ${DISC()}`;}
/* ── route: müştəri rejimində #experts siyahısı, profil, ehtiyac seçimi və görüş detalı bu blokdandır (köhnə qatlar yan təsirləri üçün yenə çağırılır) */
const S313=!/[?&]s313=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
if(R.experts){const oE7=R.experts;R.experts=function(b,c){const u=mxU();
 if(S313&&b&&ui().w6lab&&DB3(b)){u.tab='book';u.tabFor=b;}
 if(b==='bk')return ['home',vBk(String(c||''))];
 if(b&&b!=='all'&&b!=='need'&&u.cm230edit&&u.cm230doc===b)return oE7.apply(this,arguments); /* köhnə «Vaxtı dəyiş» (koordinator sorğusu) axını olduğu kimi */
 let r=null;try{r=oE7.call(this,b==='need'?'all':b,c);}catch(e){console.error('e3 experts',e);}const tab=(r&&r[0])||'home';
 if(b==='need')return [tab,vNeed()];
 if(!b||b==='all')return [tab,vList3()];
 const d=DB3(b);if(d&&S313&&r&&/mx26h/.test(r[1]||''))return r; /* V3.1.313: 1 dekabr dizaynı (Haqqında · AI asistan · Xidmətlər/Rəylər/Qəbul) */
 return d?[tab,vDoc3(d)]:(r||[tab,vList3()]);};}
/* V3.1.313 «Qəbul» tabının məzmunu — E3 görüş bloku (aktiv görüş, ən yaxın vaxtlar, slot seçimi + razılıq). Söndürücü ?s313=0 → köhnə vDoc3 */
M.mx313book=id=>{const d=DB3(id);if(!d)return '';const nx=slotsFor(d.id,null,14).slice(0,3);const act=bkL().filter(b=>actv(b)&&b.specialist_id===d.id);
 if(ui().w6lab){delete ui().w6lab;BK.doc=null;bkS(d.id).hc=true;raf(()=>scrollEl('#view .e3lab'));}
 return act.map(b=>`<button class="card cm232act cm230keep" data-go="#experts-bk-${E(b.id)}"><span class="t"><b>${t(vst(b)==='confirmed'?'Görüşün var':'Görüş sorğun var')}</b><small>${E(dayL(b.local_date))} · ${E(b.local_time)} · ${E(t((STN[vst(b)]||[''])[0]))}</small></span></button>`).join('')+bookSec(d);};
A.e3need=(a,v)=>{const u=mxU();const onL=H()==='#experts';u.e3need=onL&&u.e3need===v?'':v;u.q='';u.tp='';u.cm233tp='';M.save();if(onL)M.render(true);else M.go('#experts');};
A.e3all=()=>{const u=mxU();u.e3need='';u.q='';M.save();M.go('#experts');};
A.e3clr=()=>{const u=mxU();u.e3need='';u.q='';M.save();M.render(true);};
A.e3ab=()=>{const u=mxU();u.e3ab=u.e3ab?0:1;M.save();M.render(true);};
const curD3=()=>{const m=/^#experts-([^-?]+)$/.exec(H());return m?m[1]:'';};
A.e3svc=(a,v)=>{const doc=curD3();const s=bkS(doc);
 /* V3.1.514b CL P8-F6: xidmət dəyişəndə seçilmiş vaxt səssizcə itmir — eyni gün və saat yeni xidmətdə boşdursa qalır, yoxdursa qeyd göstərilir */
 const old=S514&&s.slot?slotsFor(doc,s.svc,14).find(x=>x.slot_id===s.slot):null;s.svcNote='';
 if(old&&v!==s.svc){const nl=slotsFor(doc,v,14);const same=nl.find(x=>x.local_date===old.local_date&&x.local_time===old.local_time);s.svc=v;
  if(same){s.slot=same.slot_id;s.day=same.local_date;}else{s.slot='';s.day=nl.some(x=>x.local_date===old.local_date)?old.local_date:'';s.svcNote=dayS(old.local_date)+', '+old.local_time;}}
 else{s.svc=v;s.slot='';s.day='';}
 if(s.err)delete s.err.slot;M.render(true);};
A.e3day=(a,v)=>{const s=bkS(curD3());s.day=v;s.slot='';s.svcNote='';M.render(true);};
A.e3slot=(a,v)=>{const s=bkS(curD3());s.slot=v;s.svcNote='';if(s.err)delete s.err.slot;M.render(true);};
A.e3quick=(a,v)=>{const doc=(a&&a.dataset&&a.dataset.d)||curD3();const x=slotsFor(doc,null,14).find(z=>z.slot_id===v);const s=bkS(doc);if(x){s.svc=x.format;s.day=x.local_date;s.slot=x.slot_id;}M.render(true);scrollEl('#e3bk');};
A.e3bc=()=>{const s=bkS(curD3());s.bc=!s.bc;if(s.err)delete s.err.bc;M.render(true);};
A.e3hc=()=>{const s=bkS(curD3());const ms=document.getElementById('e3msg');if(ms)s.msg=ms.value.slice(0,300);s.hc=!s.hc;if(!s.hc){s.lab={};s.msg='';if(s.err)Object.keys(s.err).forEach(k=>{if(/^lab_/.test(k))delete s.err[k];});}M.render(true);if(s.hc)scrollEl('#view .e3lab');};
M.INPUT.e3lab=a=>{const s=bkS(curD3());const k=a.dataset.k;let v=a.value;if(k!=='dt'&&k!=='oth'){const nv=v.replace(/[^0-9.,]/g,'').replace(/([.,].*)[.,]/g,'$1');if(nv!==v){v=nv;a.value=nv;}}s.lab[k]=v.slice(0,80);
 if(s.err&&s.err['lab_'+k]){delete s.err['lab_'+k];const e=a.closest('label')&&a.closest('label').querySelector('.cm231fe');if(e)e.remove();a.removeAttribute('aria-invalid');}};
if(M.CHANGE)M.CHANGE.e3lab=M.INPUT.e3lab;
M.INPUT.e3msg=a=>{bkS(curD3()).msg=String(a.value||'').slice(0,300);};
A.e3book=(a,v)=>{const d=DB3(v);if(!d)return;const s=bkS(v);const c=cdraft();
 const nm=document.getElementById('cm231nm'),ph=document.getElementById('cm231ph'),ms=document.getElementById('e3msg');if(nm)c.nm=nm.value.trim().slice(0,40);if(ph)c.ph=digs(ph.value);if(ms)s.msg=ms.value.slice(0,300);if(!s.hc)s.msg=''; /* F2: sual yalnız health_data ilə */
 if(s.hc)LABF.forEach(f=>{const i=document.getElementById('e3l_'+f[0]);if(i)s.lab[f[0]]=i.value.slice(0,80);});
 const er={};if(String(c.nm||'').trim().length<2)er.nm='Adını yaz';if(!RX.test(c.ph||''))er.ph='Nömrəni 9 rəqəmlə yaz: məs. 50 312 48 96';else{const d7=String(c.ph||'').replace(/\D/g,'').slice(-7);if(/^(\d)\1+$/.test(d7)||'1234567'.includes(d7)||'7654321'.includes(d7))er.ph='Bu nömrə real görünmür — öz mobil nömrəni yaz';} /* V3.1.499 E-04 */
 const pick=slotsFor(v,s.svc,14).find(x=>x.slot_id===s.slot);if(!pick)er.slot='Gün və saatı seç';if(!s.bc)er.bc='Görüş üçün razılıq qutusunu işarələ';if(!gateOk()){GT.err=true;er.gate=1;}
 const lab={};if(s.hc)LABF.forEach(f=>{const x=String(s.lab[f[0]]||'').trim();if(!x)return;if(f[0]==='dt'){if(x>M.TODAY())er.lab_dt='Tarix gələcəkdə ola bilməz';else lab.dt=x;return;}if(f[0]==='oth'){lab.oth=x;return;}
  const n=parseFloat(x.replace(',','.'));if(isNaN(n)||n<f[3]||n>f[4])er['lab_'+f[0]]=t('Dəyər')+' '+f[3]+'–'+f[4]+' '+t('arası olmalıdır');else lab[f[0]]=x;});
 s.err=er;if(Object.keys(er).length){M.render(true);scrollEl('#view [aria-invalid="true"],#view .cm231fe');return;}
 const now=new Date().toISOString();const id='b'+Date.now().toString(36);const hd=!!s.hc&&Object.keys(lab).length>0;
 const b={id,key:'MKB-'+id+'-'+hsh(id+now).toString(16),contract:'nutridoc-mykahi/0.3',simulated:true,specialist_id:v,service:pick.format,format:pick.format,slot_id:pick.slot_id,
  start:pick.start,end:pick.end,local_date:pick.local_date,local_time:pick.local_time,local_end:pick.local_end,status:'requested',rev:1,created_at:now,
  client:{name:String(c.nm).trim().slice(0,40),phone:'+994'+c.ph},msg:s.hc?String(s.msg||'').trim():'',
  consent:{booking:{granted:true,version:BK3V,at:now},messages:{granted:false},health_data:{granted:!!s.hc,version:BK3V,at:s.hc?now:null}},
  cancel_policy:{free_until_minutes:1440},location:pick.format==='clinic'&&ADDR[v]?{address:ADDR[v]}:null,join:null,hist:[{status:'requested',at:now,by:'client'}]};
 if(hd)b.health=lab;
 bkL().unshift(b);
 try{LEG().log('BKG','verdi','Mütəxəssislər · görüş',{v:BK3V,rid:id,to:t('KAHI koordinatoru')+', '+d.n,note:t('sahələr')+': '+sentF(b).join(', ')});
  if(s.hc)LEG().log('HDT','verdi','Mütəxəssislər · görüş',{v:BK3V,rid:id,to:d.n+' ('+t('yalnız mütəxəssis')+')',note:hlF(b)?t('sahələr')+': '+hlF(b):t('dəyər yazılmayıb')});}catch(e){console.error('e3 audit',e);}
 gateGive('Mütəxəssislər · görüş sorğusu');
 saveContact(null);Object.keys(BK).forEach(k=>delete BK[k]);M.save();M.go('#experts-bk-'+id);if(M.toast)M.toast(t('Sorğu göndərildi — koordinator təsdiqləyəcək'));};
const bkBy=id=>bkL().find(x=>x&&x.id===id)||null;
A.e3cx=(a,v)=>{BK.cx=v;delete BK.rs;M.render(true);scrollEl('#view .cm231cx');};
A.e3cxno=()=>{delete BK.cx;M.render(true);};
A.e3cxok=(a,v)=>{delete BK.cx;const b=bkBy(v);if(!b||!actv(b))return M.render(true);const now=new Date().toISOString();b.status='cancelled_by_client';b.rev=(b.rev||1)+1;(b.hist=b.hist||[]).push({status:b.status,at:now,by:'client'});
 try{LEG().log('BKG','görüşü ləğv etdi','Mütəxəssislər · görüş',{v:BK3V,rid:b.id,to:t('KAHI koordinatoru')+', '+docN(b.specialist_id)});}catch(e){}
 M.save();M.render(true);if(M.toast)M.toast(t('Görüş ləğv edildi'));};
A.e3rs=(a,v)=>{BK.rs=v;BK.rday='';BK.rslot='';delete BK.cx;M.render(true);scrollEl('#e3rs');};
A.e3rsx=()=>{delete BK.rs;delete BK.rday;delete BK.rslot;M.render(true);};
A.e3rday=(a,v)=>{BK.rday=v;BK.rslot='';M.render(true);};
A.e3rslot=(a,v)=>{BK.rslot=v;M.render(true);};
A.e3rsok=(a,v)=>{const b=bkBy(v);if(!b||!actv(b))return A.e3rsx();const x=slotsFor(b.specialist_id,b.format,14).find(z=>z.slot_id===BK.rslot);if(!x){if(M.toast)M.toast(t('Yeni gün və saatı seç'));return;}
 const was=dayL(b.local_date)+', '+b.local_time;const now=new Date().toISOString();Object.assign(b,{slot_id:x.slot_id,start:x.start,end:x.end,local_date:x.local_date,local_time:x.local_time,local_end:x.local_end,status:'rescheduled',rev:(b.rev||1)+1});
 (b.hist=b.hist||[]).push({status:'rescheduled',at:now,by:'client',note:t('əvvəl')+': '+was});
 try{LEG().log('BKG','vaxtı dəyişdi','Mütəxəssislər · görüş',{v:BK3V,rid:b.id,to:t('KAHI koordinatoru')+', '+docN(b.specialist_id),note:t('sahələr')+': '+t('görüş vaxtı')});}catch(e){}
 delete BK.rs;delete BK.rday;delete BK.rslot;M.save();M.render(true);if(M.toast)M.toast(t('Yeni vaxt göndərildi — koordinator təsdiqləyəcək'));};
/* health_data razılığını geri götür (#legal): analiz dəyərləri bu cihazdan silinir, yalnız sahə adları qalır; audit HDT «geri götürdü» */
A.e3hdw=(a,v)=>{const b=bkBy(v);if(!b)return;const now=new Date().toISOString();if(b.health){b.healthDel=Object.keys(b.health);delete b.health;}if(b.msg){b.msg='';(b.healthDel=b.healthDel||[]).push('msg');}
 b.consent=b.consent||{};b.consent.health_data=Object.assign({},b.consent.health_data||{},{granted:false,withdrawn_at:now});
 try{LEG().log('HDT','geri götürdü','Profil · Hüquqi və məxfilik',{v:BK3V,rid:b.id,to:docN(b.specialist_id),note:t('mütəxəssisə silmək tapşırığı (maket)')});}catch(e){}
 M.save();M.render(true);if(M.toast)M.toast(t('Sağlamlıq məlumatı razılığı geri götürüldü — analiz dəyərləri bu cihazdan silindi'));};
function legBlk(){const L=bkL();if(!L.length)return '';
 return `<section class="card e3lg cm230keep"><b class="h2">${t('Görüş razılıqları')}</b><small class="muted">${t('Hər görüşdə iki ayrı razılıq: görüş (koordinator və mütəxəssis) və sağlamlıq məlumatı (yalnız mütəxəssis).')}</small>
 ${L.map(b=>{const c=b.consent||{};const h=c.health_data||{};return `<div class="cm233shr"><b>${E(docN(b.specialist_id))} · ${E(dayL(b.local_date))}, ${E(b.local_time)}</b>
 <small>${t('Görüş razılığı')}: ${t('verilib')} · ${E(bakuT((c.booking||{}).at||b.created_at))}${actv(b)?'':' · '+t('görüş')+' '+t((STN[b.status]||[''])[0]).toLowerCase()}</small>
 <small>${t('Sağlamlıq məlumatı (yalnız mütəxəssis)')}: ${h.withdrawn_at?t('geri götürülüb')+' · '+E(bakuT(h.withdrawn_at)):h.granted?t('verilib')+(hlF(b)?' · '+E(hlF(b)):''):t('verilməyib')}</small>
 ${h.granted&&!h.withdrawn_at?`<button class="btn o sm danger" data-act="e3hdw" data-v="${E(b.id)}">${t('Sağlamlıq razılığını geri götür')}</button>`:''}</div>`;}).join('')}</section>`;}
wrapR('legal',(h,b)=>{if(b||h.indexOf('e3lg')>=0)return h;const blk=legBlk();if(!blk)return h;const i=h.indexOf('<section class="card cm233shrs');if(i>=0)return h.slice(0,i)+blk+h.slice(i);
 const j=h.search(/<section[^>]*>(?:(?!<section)[\s\S])*?Sənədlər/);return j>=0?h.slice(0,j)+blk+h.slice(j):h+blk;});
/* ── #care: tək giriş (D1-14, D3-07/08): təkrar plitələr gizli, «Mütəxəssislə danış» → ehtiyac seçimi, «Görüşlərim»; klinika CTA-ları (D1-20) */
const KAHI_TEL='+994502521040'; /* cm-commerce KAHI_CONTACT / Z1 z1call ilə eyni */
const CL_Q='CitoMed, 106 Möhsün Sənani küçəsi, Bakı'; /* app.html CLINIC.addr */
const MAPS='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(CL_Q);
wrapR('care',(h,b)=>{
 if(!b){const x=document.createElement('template');x.innerHTML=h;const f=x.content;
  f.querySelectorAll('.c62four').forEach(e=>e.classList.add('cm230x'));
  f.querySelectorAll('button.v174r[data-go="#experts"]').forEach(e=>{if(/Mütəxəssislə danış/.test(e.textContent))e.dataset.go='#experts-need';});
  const my=myBk(false);if(my&&!f.querySelector('.e3my')){const z=document.createElement('template');z.innerHTML=my;const ib=f.querySelector('.cm232ib')||f.querySelector('.c62sec');if(ib)ib.before(z.content);else f.appendChild(z.content);}
  const dv=document.createElement('div');dv.appendChild(f);return dv.innerHTML;}
 if(b==='inbox'&&h.indexOf('e3my')<0){const my=myBk(false);if(my){const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+my+h.slice(i+9):my+h;}}
 if(b==='clinic'&&h.indexOf('e3cl')<0){
  h=h.replace(/<button class="btn o" data-act="c62demo" data-v="Zəng">([^<]*)<\/button>/,`<a class="btn o e3cl" href="tel:${KAHI_TEL}" aria-label="${E(t('KAHI koordinatoruna zəng et — CitoMed qəbulunu təşkil edir'))}">$1</a>`)
   .replace(/<button class="btn o" data-act="c62demo" data-v="Xəritə">([^<]*)<\/button>/,`<a class="btn o e3cl" href="${E(MAPS)}" target="_blank" rel="noopener" aria-label="${E(t('CitoMed ünvanını Google Xəritədə aç'))}">$1</a>`)
   .replace(/(<div class="c62act">[\s\S]*?<\/div>)/,`$1<small class="muted e3cln">${t('Zəng KAHI koordinatoruna gedir — klinikada qəbulu o təşkil edir. Xəritə yeni pəncərədə açılır.')}</small>`);}
 return h;});
A.c62demo=(a,v)=>{if(v==='Zəng'){try{location.href='tel:'+KAHI_TEL;}catch(e){}return;}
 if(v==='Xəritə'){try{window.open(MAPS,'_blank','noopener');}catch(e){}return;}
 const tx='CitoMed — '+t('klinika və laboratoriya')+' · '+CL_Q+' · '+t('KAHI ilə əlaqə')+': +994 50 252 10 40';
 const copy=()=>{const ok=()=>M.toast&&M.toast(t('Ünvan kopyalandı'));const fb=()=>{try{const ta=document.createElement('textarea');ta.value=tx;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();const r=document.execCommand('copy');ta.remove();if(r)ok();else if(M.toast)M.toast(tx);}catch(e){if(M.toast)M.toast(tx);}};
  try{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(tx).then(ok,fb);else fb();}catch(e){fb();}};
 try{if(navigator.share){navigator.share({title:'CitoMed',text:tx}).catch(err=>{if(!err||err.name!=='AbortError')copy();});return;}}catch(e){}copy();};
/* ── #alliance (köhnə mərkəz, D3-07): müştəridə mütəxəssis siyahısının dublikatı yox — bir keçid Mütəxəssislər tabına */
wrapR('alliance',(h,b)=>{if(b||h.indexOf('e3al')>=0)return h;const x=document.createElement('template');x.innerHTML=h;const f=x.content;const L=[...f.querySelectorAll('[data-go^="#experts-"]')];if(!L.length)return h;
 L.forEach(e=>e.classList.add('cm230x'));const a=document.createElement('button');a.className='card flat li e3al cm230keep';a.dataset.go='#experts';a.innerHTML=`<span class="t"><b>${t('Mütəxəssislər')}</b><small class="muted">${t('Həkim və dietoloqlar, boş vaxt və görüş — Mütəxəssislər tabında')}</small></span><span class="chev">${sv('chev',16)}</span>`;L[0].before(a);
 const dv=document.createElement('div');dv.appendChild(f);return dv.innerHTML;});
/* ── D1-21 · #events «Maraqlanıram»: telefon + bildiriş razılığı olmadan «xəbər veriləcək» vədi yoxdur */
if(A.e2int){const oI=A.e2int;A.e2int=function(a,v){const s=S();const on=!!((s.evInt||{})[v]);const n0=s.e3ntf;
 const done=()=>{setTimeout(()=>{if(M.toast&&S().e3ntf)M.toast(t('Siyahıya əlavə olundu — tarix elan olunanda')+' '+fmtPh(digs(S().e3ntf.ph)).replace(/^/,'+994 ')+' '+t('nömrəsinə SMS gələcək'));},30);};
 if(on||(n0&&n0.granted&&RX.test(digs(n0.ph)))){const r=oI.apply(this,arguments);if(!on)done();return r;}
 const Z=M.Z1;if(!Z||!Z.zSheet)return oI.apply(this,arguments);const args=arguments,self=this;const ph0=digs((s.acct||{}).phone)||digs((ui().cm231c||{}).ph)||'';
 const w=Z.zSheet(`<b class="h2">${t('Tarix elan olunanda xəbər verək?')}</b><p>${t('Bu format hələ konseptdir — tarix, yer və qiymət yoxdur. Elan olunanda KAHI sənə SMS göndərəcək.')}</p>
 <label class="f">${t('Telefon')}<span class="cm231ph"><span class="pref">+994</span><input type="tel" id="e3nph" inputmode="tel" autocomplete="tel-national" placeholder="50 312 48 96" maxlength="14" value="${E(fmtPh(ph0))}"></span></label>
 <button type="button" class="chk wide" id="e3nck" aria-pressed="false"><span class="bx"></span><span class="grow"><small>${t('Bu tədbir barədə KAHI-nın mənə SMS ilə xəbər verməsinə razıyam. İstənilən vaxt «Maraq siyahısındasan» düyməsinə toxunub çıxa bilərəm.')}</small></span></button>
 <p class="cm231fe" id="e3ner" role="alert" hidden></p>`,
 [[t('Siyahıya əlavə et'),w=>{const p=digs((w.querySelector('#e3nph')||{}).value);const ck=(w.querySelector('#e3nck')||{getAttribute:()=>''}).getAttribute('aria-pressed')==='true';const er=w.querySelector('#e3ner');
   if(!RX.test(p)){er.hidden=false;er.textContent=t('Nömrəni 9 rəqəmlə yaz: məs. 50 312 48 96');return false;}
   if(!ck){er.hidden=false;er.textContent=t('Xəbər almaq üçün razılıq qutusunu işarələ');return false;}
   S().e3ntf={granted:true,ph:'+994'+p,at:new Date().toISOString(),v:'1.0'};
   try{LEG().log('NTF','verdi','Lifestyle · Tədbirlər',{v:'1.0',to:'KAHI',note:t('sahələr')+': '+t('telefon')+', '+t('tədbir')});}catch(e){}
   oI.apply(self,args);done();},'pri'],[t('Bağla'),null,'esc']],t('Tədbir bildirişi'));
 const ck=w&&w.querySelector('#e3nck');if(ck)ck.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const on2=ck.getAttribute('aria-pressed')!=='true';ck.setAttribute('aria-pressed',String(on2));ck.querySelector('.bx').innerHTML=on2?sv('check',12):'';});};}
/* ── stil */
(function(){if(document.getElementById('e3css'))return;const c=document.createElement('style');c.id='e3css';c.textContent=`
.e3rl{display:inline-block;align-self:flex-start;margin:3px 0 2px;padding:2px 8px;border-radius:999px;font-size:12px;font-weight:700;line-height:1.4}
.e3rl.c{background:#EAF2EC;color:#195435}.e3rl.n{background:#FFF6E5;color:#7A4B00}
.e3vf{display:block;font-size:12.5px;color:#62575B}.e3vf.ok{color:#195435}
.e3card .t{display:flex;flex-direction:column;gap:2px;min-width:0}.e3fs{color:#195435;font-weight:600}
.e3cat{margin:14px 0 4px}.e3cat>small.muted{display:block;margin:2px 0 8px}
.e3sim{margin:6px 0 10px;padding:8px 10px;border-radius:12px;background:#F3EFE6;color:#4a4246;font-size:13px;line-height:1.4}
.e3st{display:block;margin:14px 0 6px}
.e3bk .chips:not(.e3days),.e3nx .chips,.e3nd{flex-wrap:wrap!important;overflow:visible}.e3bk .chips:not(.e3days) .chip{white-space:normal;text-align:left}
.e3days{flex-wrap:nowrap!important;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:4px}.e3days .chip{flex:none;white-space:nowrap}
.e3tm{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.e3tm .chip{min-width:64px;justify-content:center}
.e3bk .chk{margin-top:8px}.e3lab{margin:8px 0;padding:10px;border-radius:12px;border:1px dashed #cfc6b8}.e3lab .g{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.e3sum{display:flex;flex-direction:column;gap:3px;margin:12px 0 8px;padding:10px 12px;border-radius:12px;background:#EAF2EC}.e3sum small{font-size:13.5px}
.e3why{display:block;margin-top:6px}
.e3kv{display:flex;flex-direction:column;gap:2px;padding:8px 0;border-bottom:1px solid #F3EDE4}.e3kv:last-of-type{border-bottom:0}.e3kv b{font-size:13px;color:#5d5559}
.e3act{margin-top:10px;gap:8px}.e3hd{gap:6px;margin-top:6px}.e3hs{margin:6px 0 0;padding-left:18px}.e3hs li{margin:4px 0}
.e3nl{display:flex;flex-direction:column;gap:8px;margin:10px 0}.e3ni{display:flex;align-items:center;gap:10px;text-align:left;width:100%;min-height:56px}
.e3ni .t{flex:1;display:flex;flex-direction:column}.e3red{margin-top:12px}
.e3ab p{margin:6px 0}.e3ab small{display:block;margin:3px 0}.e3nx .chips{margin-top:6px}
.e3my .list{margin-top:6px}.e3flt{display:block;margin:6px 0}
a.btn.e3cl{text-decoration:none;display:inline-flex;align-items:center;justify-content:center}.e3cln{display:block;margin-top:6px}
.e3lg .cm233shr small{display:block}.e3lg .btn{margin-top:6px}
.f2gate{margin:10px 0 4px}.f2gl{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:2px 0 0 42px;font-size:13px}.f2gl .lnk{min-height:32px}
.f2hb{margin:8px 0}.f2hb .f2hint,.e3bk .f2hint{display:block;margin:4px 0 6px;padding:8px 10px;border-radius:12px;background:#F3EFE6;color:#4a4246;font-size:13px;line-height:1.4}
.f2hb label.f{display:flex;flex-direction:column;gap:4px;margin-top:8px}.f2mk{margin:8px 0}
@media (max-width:360px){.e3lab .g{grid-template-columns:1fr}}`;document.head.appendChild(c);})();
/* ana ekran «Görüşün» kartı (customer-mode.js) üçün */
M.E3={bookings:()=>bkL().slice(),next:()=>{const b=bkL().filter(b=>actv(b)&&Date.parse(b.end)>Date.now()).sort((x,y)=>Date.parse(x.start)-Date.parse(y.start))[0]||null;return b?Object.assign({},b,{status:vst(b)}):null;}, /* F2: köhnə simulyasiya «confirmed» → «requested» (ana ekran) */
 docName:id=>docN(id),when:b=>dayL(b.local_date)+', '+b.local_time,fmtName:f=>t(FMTS[f]||''),stName:s=>t((STN[s&&typeof s==='object'?vst(s):s]||[s])[0]),slotsFor,searchDocs,roleOf,NEEDS,STN,spec:id=>{const d=DB3(id);return d?specOf(d):'';},
 isReq:b=>vst(b)!=='confirmed',MK_NOTE}; /* F2: ana ekranda «Sorğun» vs «Görüşün» + maket qeydi */
let q=false;
function run(){q=false;const v=document.getElementById('view');if(!v)return;try{w6dom(v);}catch(e){console.error('w6',e);}
 try{kcalWatch();}catch(e){console.error('cm231 kcal',e);}
 try{if(f16()){const h=H();if(h==='#nutrition-plan'||h==='#home'||h==='#nutrition'){M.render(true);return;}}}catch(e){console.error('cm231 f16',e);}
 try{setup(v);profile(v);checkout(v);progress(v);texts(v);}catch(e){console.error('cm231',e);}
 try{dom232(v);}catch(e){console.error('cm232',e);}
 try{dom233(v);}catch(e){console.error('cm233',e);}}
const sched=()=>{if(q)return;q=true;raf(run);};
/* Z1 (V3.1.234): faylda BİR MutationObserver — Z1 blokunun müşahidəçisinə qoşuluruq (Z1 yoxdursa köhnə müşahidəçi) */
const mo=M.Z1&&M.Z1.onMut?null:new MutationObserver(sched);if(!mo)M.Z1.onMut(sched);
const start=()=>{const v=document.getElementById('view');if(v&&mo)mo.observe(v,{childList:true,subtree:true});sched();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.addEventListener('hashchange',sched);
M.CM231={f16,alOk,recordShare,F16CAP,unconf,unvItem,unvMeal,hasAl,UNV_L};
})();
/* ═════ Z1 (V3.1.234) · ən xarici route sarğısı — bütün qatlardan (customer-mode, cm-commerce, yuxarıdakı qayğı UI) SONRA; rejimdən asılı deyil */
(function(){const Z=window.MK&&window.MK.Z1;if(Z&&Z.wrapRoutes)Z.wrapRoutes();})();
