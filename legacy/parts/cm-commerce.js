/* MyKAHI V3.1.231 + V3.1.232 + V3.1.233 + V3.1.234 + V3.1.235 + V3.1.236 + V3.1.237 · Sifariş, səbət, abunə, əlaqə (Tur 2 · F1–F5, F8–F10, F13, F14, F21; Tur 3 · X1, X2, X6, X7, X11, X12, X13, X17, X18, X19; Tur 4 · Y2–Y8; Tur 5 · Z2–Z5; Tur 6 · V1–V3). Söndürücü: ?s231=0 */
/* V3.1.237 (E1) mənbə: docs/eval2/D1_TABLAR_CTA_KLAVIATURA.md (D1-01, D1-02, D1-03, D1-04, D1-10, D1-20 ticarət tərəfi, D1-30, D1-31).
   Telefon: BİR AZ nömrə normallaşdırıcısı/yoxlayıcısı (azPhone: 050…, 50…, +994…, 00994…, boşluq/tire) — səbət, ödəniş, abunə çatdırılması, giriş (#auth-phone, A.telok sarğısı).
   Nömrə səhvdirsə ekran YENİDƏN ÇƏKİLMİR: xəta sahənin altında, fokus sahədə qalır, sahə+xəta bloku klaviaturanın üstünə sürüşür.
   Klaviatura: qabıq (shell.html) --kb hündürlüyünü və html.kb-open sinfini göndərir; birbaşa açılışda visualViewport; açıq klaviaturada alt boşluq, tab bar və yapışqan düymə gizlənir.
   HomeStyle (kq): BİR qayda — bir gün əvvəl KAHI_HOURS.hsCut (20:00)-a qədər; səbətdə kq məhsul varsa «Bu gün» bağlıdır. Qışda «Bu gün»də təbii kart, menyuda çip birinci, «Mövsümün yeməyi» nişanı, təkrar sifariş.
   Filial: «Xəritədə aç» (Google Maps axtarışı, yeni tab) və «Paylaş» (navigator.share → kopyala). Klinika düymələri (cm-care / app.html c62demo) E3-ündür — burada dəyişilmir. */
/* V3.1.236 mənbə: docs/ux-audit/raw/tur6_P6_murad.md (R6-P6-01/02/03). BİR geri mexanizmi (bu fayl, V1): bitmiş ekrana geri ilə düşəndə həmişə daha GERİ,
   başda və ya geri getməyəndə qeyd #home ilə ƏVƏZ olunur (replaceState tam URL ilə — yeni qeyd yox, irəli yox); cm-care.js-in köhnə keçidi söndürülüb.
   Yükləmədə (qabıq son ünvanı bərpa edəndə) bitmiş ekran → #home. Xülasədən «Dəyiş» → qayıdış tarixçədəki xülasə qeydinə. Plan kartında və gün pəncərəsində «Sabaha sifarişin var (PV-…)». */
/* V3.1.235 mənbə: docs/ux-audit/11_TUR5_NETICE_VE_TUR6_TAPSIRIGI.md (G6a: V1–V3) və raw/tur5_*. Allergiya, razılıq və məxfilik mətnlərinə, plan toplu pəncərəsinin allergiya məntiqinə toxunulmur (G6b — cm-care.js).
   V1 geri tarixçəsi: hər tarixçə qeydinə history.state-də nömrə yazılır (srcdoc-da URL-siz replaceState işləyir; URL-li replaceState işləmir).
      Geri ilə «bitmiş» ekrana düşəndə (plan qurulubsa qurulum addımları; sifariş verilib səbət boşdursa səbət/ödəniş/«Sifariş qəbul edildi»; abunə aktivdirsə abunə alış addımları)
      ekran göstərilmədən bir addım da geri gedilir; tətbiqin ilk qeydinə çatanda — tabın kökü. cm-care.js-in köhnə «toxunuşsuz» keçidi geri addımlarında bu qata buraxılır.
   V2 brend sözlərinə sadə alt yazı (mənası tətbiqin öz mətnindən); V3 bağlı gün kartı, bir götürmə qaydası, ən yaxın sifariş, «Sifariş verilib», kkal fərqi, «Geri al» 44 px, yapışqan panel. */
/* V3.1.234 mənbə: docs/ux-audit/10_TUR4_NETICE_VE_TUR5_TAPSIRIGI.md (G5a: Z2–Z5) və raw/tur4_*. Allergiya mətnlərinə toxunulmur (G5b — cm-care.js).
   TEST SAATI (yalnız sınaq üçün): ?cmnow=HH:MM (məs. ?cmnow=17:36) və ya ?cmnow=2026-12-04T16:00 — tətbiqin (və ya qabığın) ünvanına
   AÇIQ yazılanda tətbiqin saatı (Date / Date.now) həmin ana sürüşdürülür və işləməyə davam edir; ekranın küncündə «Test saatı» nişanı görünür.
   Parametr yoxdursa heç nə dəyişmir (real saat). Müştəri, sahib və ?s231=0 rejimlərində eyni işləyir — «bu gün bağlıdır» qaydalarını səhər/günorta/axşam yoxlamaq üçün. */
/* V3.1.233 mənbə: docs/ux-audit/09_TUR3_NETICE_VE_TUR4_TAPSIRIGI.md (G4a: Y1–Y8) və raw/tur3_*. Y1 (ana ekran «Görüşün» kartı) customer-mode.js/cm-care.js-dədir — burada dəyişilmir. */
/* V3.1.232 mənbə: docs/ux-audit/07_TUR2_NETICE_VE_TUR3_TAPSIRIGI.md (G3a) və raw/tur2_P1/P2/P3/P5/P6. Bütün V3.1.232 əlavələri də ?s231=0 ilə söndürülür. */
/* Mənbə: docs/ux-audit/06_TUR1_NETICE_VE_TUR2_TAPSIRIGI.md (F1, F2, F3, F4, F5, F8, F9, F10, F13, F14, F21) və raw/tur1_P1/P3/P5/P6.
   Qaydalar: yalnız MÜŞTƏRİ rejimində (customer-mode.js aktiv, sahib rejimi deyil); ?s231=0 (tətbiqin və ya qabığın ünvanında) — hamısı söndürülür.
   Route/ACT funksiyaları render-dən ƏVVƏL sarğılanır; DOM yalnız başqa qatların sonradan çəkdiyi hissələr üçün; BİR MutationObserver (#view + #toast).
   Heç bir kod və ya məlumat silinmir: ləğv edilən sifariş state-də qalır (cancelled:true), abunə günləri sub.skips-ə yazılır. */
(function(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
const qs=()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;};
/* ═════ V3.1.234 · Test saatı (?cmnow=…) — yalnız açıq parametrlə */
(function(){const m=/[?&]cmnow=([0-9T:%A-]+)/.exec(qs());if(!m||window.__cmnow)return;const v=decodeURIComponent(m[1]);const mm=/^(?:(\d{4}-\d{2}-\d{2})T?)?(\d{1,2}):(\d{2})$/.exec(v);if(!mm)return;
 const RD=window.Date;const d=mm[1]?new RD(mm[1]+'T00:00:00'):new RD();d.setHours(+mm[2],+mm[3],0,0);if(isNaN(d))return;const off=d.getTime()-RD.now();
 function FD(...a){if(!new.target)return new RD(RD.now()+off).toString();return a.length?new RD(...a):new RD(RD.now()+off);}
 FD.prototype=RD.prototype;Object.setPrototypeOf(FD,RD);FD.now=()=>RD.now()+off;FD.parse=RD.parse;FD.UTC=RD.UTC;window.Date=FD;window.__cmnow=v;
 const tag=()=>{if(!document.body||document.getElementById('s234clk'))return;const b=document.createElement('div');b.id='s234clk';b.setAttribute('aria-hidden','true');
  b.style.cssText='position:fixed;bottom:2px;left:50%;transform:translateX(-50%);z-index:999;background:#A24F3C;color:#fff;font:700 11px/1.6 system-ui;padding:0 8px;border-radius:8px;pointer-events:none';
  const p=n=>String(n).padStart(2,'0');const n=new FD();b.textContent='Test saatı · '+p(n.getDate())+'.'+p(n.getMonth()+1)+' '+p(n.getHours())+':'+p(n.getMinutes());document.body.appendChild(b);};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tag);else tag();})();
if(/[?&]s231=0\b/.test(qs()))return;
if(!M.CM230||!M.CM230.customer||!M.CM230.customer())return; /* customer-mode söndürülüb (?s230=0) və ya sahib rejimi */

/* ═════ F1 · KAHI əlaqə nömrəsi — BİR sabit.
   Founder verdi (2026-12-02): +994 50 252 10 40 (zəng və WhatsApp).
   phone → tel:+994502521040, whatsapp → https://wa.me/994502521040. Ekranda: «+994 50 252 10 40».
   Sabit boşaldılarsa, düymələr «Nömrə tezliklə əlavə olunacaq» pəncərəsini açır (ehtiyat yol). */
const KAHI_CONTACT={phone:'+994502521040',whatsapp:'994502521040'};

const {t,E,sv}=M;const R=M.ROUTES,A=M.ACT;const S=()=>M.ST;
const H=()=>(location.hash||'#home').split('?')[0];
const fold=s=>String(s||'').toLocaleLowerCase('az').replace(/[əä]/g,'e').replace(/ı/g,'i').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c').replace(/\s+/g,' ').trim();
const ui=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const save=()=>{try{M.save();}catch(e){}};
const money=v=>{try{return M.money(v);}catch(e){return v+' ₼';}};
/* V3.1.232 · X11 — iş saatlarının BİR mənbəyi: mətbəx 07:00-da işə başlayır (sahib 26.11), filial/götürmə 08:00–19:00.
   Götürmə pəncərələri, menyu başlığı, filial yazısı hamısı buradan oxunur. */
const KAHI_HOURS={kitchen:7,open:8,close:19,hsCut:20}; /* V3.1.237: hsCut — HomeStyle kq sifarişinin son saatı (bir gün əvvəl) */
const hh2=n=>String(n).padStart(2,'0')+':00';
const BR='KAHI 28 May filialı',ADDR='Rəşid Behbudov küç., Nəsimi',HOURS='iş günləri '+hh2(KAHI_HOURS.open)+'–'+hh2(KAHI_HOURS.close);
const MON=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'];
const WDS=['Bazar','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə']; /* V3.1.232 · X11: gün adları tam */
const dOf=k=>new Date(String(k).slice(0,10)+'T12:00:00');
const fmtD=k=>{const d=dOf(k);return isNaN(d)?String(k||''):d.getDate()+' '+MON[d.getMonth()];};
const T0=()=>{try{return M.TODAY();}catch(e){return new Date().toISOString().slice(0,10);}};
const add=(k,n)=>{try{return M.addDays(k,n);}catch(e){const d=dOf(k);d.setDate(d.getDate()+n);return d.toISOString().slice(0,10);}};
const dow=k=>{try{return M.isoDow(k);}catch(e){const g=dOf(k).getDay();return g||7;}};
const wdk=k=>{try{return window.kahiWD?window.kahiWD(k):dow(k)<=5;}catch(e){return dow(k)<=5;}}; /* V3.1.250: iş günü + bayram */
const dayLbl=(k,low)=>{const T=T0();const s=k===T?'Bu gün':k===add(T,1)?'Sabah':WDS[dOf(k).getDay()]+', '+fmtD(k);return low&&(k===T||k===add(T,1))?t(s).toLowerCase():t(s);};
const dayFull=k=>{const T=T0();return (k===T?t('Bu gün')+', ':k===add(T,1)?t('Sabah')+', ':WDS[dOf(k).getDay()]+', ')+fmtD(k);};
const hasPlan=()=>{try{const p=S().profile||{};return !!(p.setup&&M.goal());}catch(e){return false;}};
const ICO={phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
 chat:'<path d="M4 18.5V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H8Z"/><path d="M8 9h8M8 12.5h5"/>',
 cart:'<path d="M3 4h2l2.2 10.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20 8H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
 check:'<path d="m5 12 5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pin:'<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/>'};
const ic=(k,s)=>`<svg viewBox="0 0 24 24" width="${s||18}" height="${s||18}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]||''}</svg>`;

/* ═════ Stil */
const css=document.createElement('style');css.id='s231ccss';
css.textContent=`
.s231sh{position:fixed;inset:0;z-index:90;display:flex;align-items:flex-end;justify-content:center}
.s231bd{position:absolute;inset:0;background:rgba(20,16,18,.45)}
.s231pn{position:relative;width:100%;max-width:520px;max-height:85vh;overflow:auto;background:#fff;color:#22191D;border-radius:22px 22px 0 0;padding:20px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.18)}
.s231pn .h2{display:block;font-size:18px;margin:0 0 6px}.s231pn p{margin:0 0 10px;font-size:15px;line-height:1.45;color:#22191D}
.s231bt{display:flex;flex-direction:column;gap:8px;margin-top:14px}.s231bt .btn{min-height:48px}
.s231it{display:flex;flex-direction:column;gap:2px;padding:10px 12px;border:1px solid #F3EDE4;border-radius:16px;margin:6px 0}.s231it small{color:#5d5559;font-size:13px}
.s231tg{display:flex;align-items:center;gap:10px;width:100%;text-align:left;min-height:52px;padding:10px 12px;border:1px solid #F3EDE4;border-radius:16px;margin:6px 0;background:#fff;font:inherit;color:#22191D;cursor:pointer}
.s231tg .bx{flex:none;width:24px;height:24px;border-radius:7px;border:2px solid #195435;display:grid;place-items:center;color:#fff}.s231tg[aria-pressed="true"] .bx{background:#195435}
.s231tg .tx{display:flex;flex-direction:column;gap:2px;min-width:0}.s231tg small{color:#5d5559;font-size:13px}
.s231row{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}.s231row .btn{flex:1 1 auto;min-height:44px}
.s231ct .s231row{margin-top:8px}.s231ct small{display:block;color:#5d5559;font-size:13px;line-height:1.4}
.s231cb{display:inline-flex;align-items:center;justify-content:center;gap:6px;text-decoration:none}
.s231when .chips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.s231when .chip{min-height:40px}
.s231when .s231cl{margin:6px 0;padding:10px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:14px;line-height:1.4}
.s231when small{display:block;color:#5d5559;font-size:13px;line-height:1.4}
.s231tl{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:12px}.s231tl li{display:flex;gap:10px;align-items:flex-start;color:#8a8185}
.s231tl li i{flex:none;width:22px;height:22px;border-radius:50%;border:2px solid #d9d1c6;display:grid;place-items:center;margin-top:1px;color:#fff}
.s231tl li.ok,.s231tl li.cur{color:#22191D}.s231tl li.ok i{background:#195435;border-color:#195435}.s231tl li.cur i{border-color:#195435;box-shadow:inset 0 0 0 4px #fff;background:#195435}
.s231tl li span{display:flex;flex-direction:column}.s231tl li small{font-size:13px;color:#5d5559}
.s231kv{display:grid;grid-template-columns:auto 1fr;gap:6px 12px;margin:8px 0 0;font-size:14.5px}.s231kv dt{color:#5d5559}.s231kv dd{margin:0;font-weight:600;text-align:right}
.s231oc{margin-top:10px}.s231oc .sm2{display:block;font-size:13px;color:#5d5559;margin-top:4px;line-height:1.4}
.s231pill{display:inline-block;font-size:12.5px;font-weight:700;padding:3px 9px;border-radius:999px;background:#EAF2EC;color:#195435;white-space:nowrap}.s231pill.x{background:#F6E7E3;color:#A24F3C}.s231pill.d{background:#EFEDEA;color:#5d5559}
.s231dev{display:block;margin:14px auto 0;font-size:12.5px;color:#8a8185;background:none;border:0;text-decoration:underline;min-height:40px}
.s231days .li{display:flex;align-items:center;gap:10px;padding:10px 0;border-top:1px solid #F1ECE4}.s231days .li:first-of-type{border-top:0}
.s231days .li .t{flex:1;min-width:0;display:flex;flex-direction:column}.s231days .li small{color:#5d5559;font-size:13px}.s231days .li .btn{min-height:40px;flex:none}
.s231days .li.sk b{text-decoration:line-through;color:#8a8185}
#s231bar{position:fixed;left:16px;right:16px;z-index:55;display:flex;justify-content:center;pointer-events:none}
#s231bar .btn{pointer-events:auto;width:100%;max-width:480px;min-height:50px;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 6px 18px rgba(0,0,0,.18)}
html.s231pad #view{padding-bottom:84px}
#s231und{position:fixed;left:16px;right:16px;z-index:70;display:flex;align-items:center;gap:10px;justify-content:space-between;max-width:480px;margin:0 auto;background:#22191D;color:#fff;border-radius:16px;padding:10px 12px 10px 16px;font-size:14.5px;box-shadow:0 6px 18px rgba(0,0,0,.25)}
#s231und button{flex:none;background:none;border:0;color:#B9E3C6;font:inherit;font-weight:700;min-height:40px;padding:0 8px;cursor:pointer}
.s231qs{margin:8px 0 10px}
.s231ph{display:block;margin-top:6px;font-size:14px;color:#22191D}.s231ph b{white-space:nowrap}
/* V3.1.232 */
html body #view > button.back.cm230x + section.k34 > .k34hd:not(#_a):not(#_b){margin-top:0;pointer-events:auto}
.k34ib.s232cb{width:auto;flex:0 0 auto;padding:0 14px 0 12px;border-radius:20px;gap:6px;font:inherit;font-size:14.5px;font-weight:700}
.s232h{display:none!important}
.s232st{display:inline-flex;align-items:center;gap:2px;background:#EAF2EC;border-radius:20px;padding:2px}
.s232st button{width:40px;height:40px;border:0;border-radius:50%;background:#fff;color:#195435;font-size:22px;font-weight:700;line-height:1;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,.08)}
.s232st output{min-width:26px;text-align:center;font-weight:800;font-size:16px;color:#195435}
.s232cx{display:block;margin-top:10px;padding:10px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:14px;line-height:1.4;color:#22191D}.s232cx a{font-weight:700;white-space:nowrap;color:#195435}
.s232hc{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:8px}.s232hc .lnk{font-size:14px}
.s232hs{margin-top:10px}.s232hs small{display:block;margin-top:4px}
.s232pw{border:1px solid #F0DDB5;background:#FFF9EE}.s232pw small{display:block;margin-top:6px;line-height:1.45}
.s232por .s231it small{line-height:1.4}
.s232pd{display:block;font-size:12.5px;color:#5d5559;margin-top:2px}
.s232kd{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:10px 0}.s232kd .chip{min-height:40px}
details.s232ed>summary{display:flex;flex-direction:column;gap:2px;cursor:pointer;list-style:none;min-height:44px;justify-content:center}details.s232ed>summary::-webkit-details-marker{display:none}
details.s232ed>summary::after{content:'›';position:absolute;right:18px;font-size:22px;transform:rotate(90deg);color:#5d5559}details.s232ed{position:relative}details.s232ed[open]>summary::after{transform:rotate(-90deg)}
/* V3.1.233 */
.s231when .chip,#view .chip[data-act="sslot"]{min-height:44px}
.s232st button{width:44px;height:44px}
.s231when.s233need{border:2px solid #A24F3C}
.s233req{display:block;margin:6px 0 2px;padding:8px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:14.5px;line-height:1.4;color:#22191D}.s231when.s233need .s233req{background:#F6E7E3;border-color:#E3B9AE;font-weight:700}
.s233in{display:inline-flex;align-items:center;gap:4px;font-weight:700;font-size:14px;color:#195435;margin-right:6px}
.s233pst{display:inline-flex;align-items:center;flex-wrap:wrap;gap:6px}
.s233hb{display:flex;margin:10px 0 0}html.cm230[data-cm230r="home"] #view section.h3>div.s233hb.cm230keep{display:flex!important}.s233hb .btn{flex:1 1 auto;min-height:44px;display:flex;align-items:center;justify-content:center;gap:8px}
.s233pr{display:block;margin-top:3px;font-size:13.5px;font-weight:700;color:#195435}.s233cmp{display:block;margin-top:3px;font-size:12.5px;color:#5d5559;line-height:1.4}
.s233cxw{margin-top:26px;padding-top:12px;border-top:1px solid #F3EDE4;text-align:center}.s233cxw small{display:block;color:#5d5559;font-size:13px;margin-bottom:2px}
.s233od{display:block;margin-top:6px;font-size:14px;line-height:1.45}.s233od ul{margin:4px 0 0;padding-left:18px}
#view .btn[data-act="order"],#view .btn[data-act="ckgo"]{position:sticky;bottom:calc(var(--s233tb,96px) + 8px);z-index:6;box-shadow:0 6px 18px rgba(0,0,0,.16)}
/* V3.1.234 */
.s234ch{display:flex;flex-direction:column;gap:8px;margin:4px 0 12px}.s234ch .s234all{width:100%;min-height:52px;display:flex;align-items:center;justify-content:center;gap:8px;font-size:16.5px}
.s234cs{display:flex;gap:8px;overflow-x:auto;padding-bottom:2px}.s234cs .chip{flex:none;min-height:44px;font-size:15px}.s234ch [aria-pressed="true"]{outline:2px solid #195435;outline-offset:1px}
.s234why{display:block;margin:8px 0;padding:8px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:14px;line-height:1.45;color:#22191D}
.s234cl{border:1px solid #F0DDB5;background:#FFF9EE}.s234cl small{display:block;line-height:1.45;margin-top:4px}
.s234bz{font-size:12px;color:#A24F3C;font-weight:700}
.s234pd{border:1px solid #CFE3D5;background:#F3F9F4}.s234pd small{display:block;margin-top:4px;line-height:1.45}
#view .btn[data-act="order"].cm231off,#view .btn[data-act="ckgo"].cm231off{opacity:1!important;filter:none!important;background:#EAD5D9!important;color:#5E3A42!important;border-color:#EAD5D9!important}
/* V3.1.235 */
html.s235skip #view{visibility:hidden}
#s231und button{min-height:44px!important;min-width:44px;padding:0 14px!important}
#s231bar.s235hid{display:none}
.s235bx{font-size:.82em;font-weight:500;color:#5d5559;letter-spacing:0;text-transform:none}.s235bx::before{content:' · '}
.s235cl{display:block;margin:8px 0 0;padding:8px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:14px;line-height:1.45;color:#22191D}
.s235kc{margin:10px 0 0;padding:8px 12px;border-radius:12px;background:#F3F9F4;border:1px solid #CFE3D5;font-size:14px;line-height:1.45}
`;
document.head.appendChild(css);

/* ═════ Alt pəncərə (sheet) — #view-dan kənarda, render onu silmir */
function closeSheet(){document.querySelectorAll('.s231sh').forEach(x=>x.remove());}
function sheet(html,btns){closeSheet();const w=document.createElement('div');w.className='s231sh cm230keep';
 w.innerHTML=`<div class="s231bd"></div><div class="s231pn" role="dialog" aria-modal="true">${html}<div class="s231bt"></div></div>`;
 const bt=w.querySelector('.s231bt');
 (btns||[]).forEach(([l,fn,k])=>{const b=document.createElement('button');b.type='button';b.className='btn full'+(k==='pri'?'':k==='danger'?' danger':' o');b.textContent=l;
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const keep=fn&&fn(w)===false;if(!keep)closeSheet();});bt.appendChild(b);});
 w.querySelector('.s231bd').addEventListener('click',closeSheet);
 w.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();});
 document.body.appendChild(w);setTimeout(()=>{const f=w.querySelector('.s231bt button');if(f)f.focus();},30);return w;}
window.addEventListener('hashchange',closeSheet);

/* ═════ F1 · Əlaqə */
const dg=s=>String(s||'').replace(/\D/g,'');
const telHref=()=>{const d=dg(KAHI_CONTACT.phone);return d?'tel:+'+(d.length===9?'994'+d:d):'';};
const waHref=()=>{const d=dg(KAHI_CONTACT.whatsapp||KAHI_CONTACT.phone);return d?'https://wa.me/'+(d.length===9?'994'+d:d):'';};
function ctBtns(sm){const c='btn o'+(sm?' sm':'')+' s231cb';const th=telHref(),wh=waHref();
 return `${phLine()}<div class="s231row">${th?`<a class="${c}" href="${E(th)}">${ic('phone')} ${t('Zəng et')}</a>`:`<button class="${c}" data-act="s231soon" data-v="call">${ic('phone')} ${t('Zəng et')}</button>`}${wh?`<a class="${c}" href="${E(wh)}" target="_blank" rel="noopener">${ic('chat')} WhatsApp</a>`:`<button class="${c}" data-act="s231soon" data-v="wa">${ic('chat')} WhatsApp</button>`}</div>`;}
const phTxt=()=>{const d=dg(KAHI_CONTACT.phone);const x=d.length===9?'994'+d:d;const m=/^994(\d{2})(\d{3})(\d{2})(\d{2})$/.exec(x);return m?`+994 ${m[1]} ${m[2]} ${m[3]} ${m[4]}`:(d?'+'+x:'');};
const phLine=()=>phTxt()?`<small class="s231ph">${ic('phone',14)} ${t('Telefon və WhatsApp')}: <b>${E(phTxt())}</b></small>`:'';
const placeTxt=()=>`${BR} — ${ADDR} · ${t(HOURS)}`;
A.s231soon=()=>sheet(`<b class="h2">${t('Nömrə tezliklə əlavə olunacaq')}</b><p>${t('KAHI-nın zəng və WhatsApp nömrəsi hazırlanır.')} ${t('Hələlik filiala yaxınlaşa bilərsən')}: ${E(placeTxt())}.</p>`,[[t('Bağla'),null,'pri']]);
A.s231contact=()=>sheet(`<b class="h2">${t('KAHI ilə əlaqə')}</b><p>${t('Sifariş, abunə və ya tətbiq barədə sualın var? Zəng et və ya WhatsApp-a yaz.')}</p>${ctBtns()}<p style="margin-top:12px"><small>${ic('pin',14)} ${E(placeTxt())}</small></p>`,[[t('Bağla'),null,'o']]);
A.support=A.s231contact; /* köhnə «Problem var? KAHI ilə əlaqə» toast-u ([təsdiqlənməyib]) əvəzinə */
const ctCard=(title,sub)=>`<section class="card s231ct cm230keep"><b class="h2">${t(title)}</b><small>${t(sub)}</small>${ctBtns(true)}</section>`;

/* ═════ Status (F2) — bir mənbə: customer-mode-dakı mərhələ adları */
const PST=[['Qəbul edildi','mətbəx sifarişi gördü'],['Hazırlanır','yeməklər qablaşdırılır'],['Hazırdır, götürə bilərsən','KAHI 28 May filialında səni gözləyir'],['Götürüldü','sifarişi götürdün']];
const DST=[['Qəbul edildi','mətbəx sifarişi gördü'],['Hazırlanır','yeməklər qablaşdırılır'],['Yoldadır','kuryer yoldadır'],['Çatdırıldı','sifariş çatdırıldı']];
const isPick=o=>!!o&&(o.pickup||o.pickup0||/^(Götürmə)/.test(o.how0||o.how||''));
const stK=o=>Math.min(3,o&&o.stage||0);
const stTxt=o=>o.cancelled?t('Ləğv edildi'):t((isPick(o)?PST:DST)[stK(o)][0]);
const stCls=o=>o.cancelled?'x':stK(o)>=3?'d':'';
const live=o=>o&&!o.demo&&!o.cancelled&&stK(o)<3;
const howOf=o=>String(o.how0||o.how||'').replace(/^Götürmə · 28 May$/,'Götürmə · '+BR);
const whenTxt=o=>{const w=o&&o.when;if(!w||!w.d)return '';return (isPick(o)?t('Hazır olur')+': ':t('Çatdırılma')+': ')+dayFull(w.d)+(w.s?' · '+w.s:'');};
const ordBy=id=>(S().orders||[]).find(x=>x&&x.id===id);
/* V3.1.235 · V3: aktiv sifarişlər HAZIR OLMA vaxtına görə (ən yaxın birinci); ana ekran və menyu ən yaxınını göstərir */
const readyK=o=>o&&o.when&&o.when.d?o.when.d+' '+(o.when.s||'99'):String((o&&o.at)||'9999')+' 99';
const byReady=L=>L.map((o,i)=>[o,i]).sort((a,b)=>readyK(a[0])<readyK(b[0])?-1:readyK(a[0])>readyK(b[0])?1:a[1]-b[1]).map(x=>x[0]);
const nearestOrd=()=>byReady((S().orders||[]).filter(o=>o&&o.id&&!o.demo&&live(o)))[0]||null;

/* ═════ F3 · Tarix və vaxt (səbət → ödəniş → sifariş) */
const hh=n=>String(n).padStart(2,'0')+':00';
const win=(a,b,st)=>{const L=[];for(let h=a;h+st<=b;h+=st)L.push(hh(h)+'–'+hh(h+st));return L;};
/* V3.1.234 · Z4: saatların BİR mənbəyi — götürmə = filial saatı (KAHI_HOURS), birdəfəlik çatdırılma 10:00–20:00 (2 saatlıq),
   nahar (LançBox və nahar abunəsi) = owner.js › lunch.window (12:00–16:00), son vaxt lunch.cutH/cutM (15:30). Səbət məlumatı, slotlar, LançBox və abunə buradan oxuyur. */
const LWIN=()=>{let a=12,b=16,cut=15*60+30,ct='15:30';try{const L=(M.OW&&M.OW.get&&M.OW.get('lunch'))||{};const m=/(\d{1,2}):\d{2}\D+(\d{1,2}):\d{2}/.exec(L.window||'');if(m){a=+m[1];b=+m[2];}
 if(L.cutH!=null)cut=(+L.cutH)*60+(+L.cutM||0);ct=L.cutoff||(String(Math.floor(cut/60)).padStart(2,'0')+':'+String(cut%60).padStart(2,'0'));}catch(e){}return {a,b,cut,ct};};
const KAHI_SLOTS={pick:()=>({a:KAHI_HOURS.open,b:KAHI_HOURS.close,st:1,lead:60}),del:()=>({a:10,b:20,st:2,lead:90}),lunch:()=>{const w=LWIN();return {a:w.a,b:w.b,st:1,lead:30,cut:w.cut};}};
const slotsTxt=k=>{const c=KAHI_SLOTS[k]();return hh2(c.a)+'–'+hh2(c.b);};
const cartLunch=()=>(S().cart||[]).some(c=>/^LB-/.test(c.id)||((M.BYID||{})[c.id]||{}).c==='Biznes lunch');
const profKind=()=>(S().profile||{}).fulfil==='delivery'?'del':'pick';
const cartKind=()=>cartLunch()?'lunch':profKind();
function cfgK(kind){const del=(S().profile||{}).fulfil==='delivery';const k=KAHI_SLOTS[kind]?kind:profKind();const c=KAHI_SLOTS[k]();
 return {L:win(c.a,c.b,c.st),lead:c.lead,cut:c.cut,lunch:k==='lunch',del:k==='lunch'?del:k==='del',kind:k};}
function cfg(){return cfgK(cartKind());}
const sMin=s=>+s.slice(0,2)*60+(+s.slice(3,5)||0);const eMin=s=>{const x=String(s).split('–')[1]||'';return +x.slice(0,2)*60+(+x.slice(3,5)||0);};
/* V3.1.250 (audit FN-01/02, BL-02/03, UX-02 · qərar D): BU GÜNƏ menyu yeməyi — sifariş 14:00-dək, götürmə 14:00-dan, çatdırılma 16:00-dan.
   Sabaha və sonrakı günlərə — əvvəlcədən sifariş, filialın bütün saatları. Söndürücü ?s250=0 */
const N250=!/[?&]s250=0\b/.test(qs());
const MENU_D={cut:14*60,pick:14*60,del:16*60};
const cartMenu=()=>(S().cart||[]).some(c=>!(/^LB-/.test(c.id)||((M.BYID||{})[c.id]||{}).c==='Biznes lunch'));
function avail(k,kind){const c=kind?cfgK(kind):cfg();const T=T0();if(!wdk(k)||k<T)return [];if(!kind&&hsCart()&&!hsOk(k))return []; /* V3.1.237: HomeStyle kq — bir gün əvvəl 20:00-dək */if(k>T)return c.L;
 const n=new Date();const m=Math.max(n.getHours()*60+n.getMinutes(),KAHI_HOURS.kitchen*60);
 const menu=N250&&(kind?!c.lunch:cartMenu()); /* səbətdə menyu yeməyi var (qarışıq səbətdə də) */
 if(menu&&m>=MENU_D.cut)return [];
 /* nahar: son vaxta (15:30) qədər; yemək aralığın SONUNA qədər hazır ola bilirsə, aralıq açıqdır */
 if(c.lunch){if(m>=c.cut)return [];return c.L.filter(s=>eMin(s)>=m+c.lead&&(!menu||sMin(s)>=MENU_D.pick));}
 return c.L.filter(s=>sMin(s)>=m+c.lead&&(!menu||sMin(s)>=(c.del?MENU_D.del:MENU_D.pick)));}
function days(kind){const out=[];let k=T0();for(let i=0;i<12&&out.length<3;i++){if(avail(k,kind).length)out.push(k);k=add(k,1);}return out;}
/* V3.1.234 · Z2: «bu gün bağlıdır» — bir funksiya; səbəb sadə sözlə */
const leadTxt=n=>n%60===0?(n/60)+' '+t('saat'):n>60?String(n/60).replace('.',',')+' '+t('saat'):n+' '+t('dəq');
function todayInfo(kind){const k0=kind; /* V3.1.237: kind verilməyibsə — səbət konteksti (HomeStyle qaydası daxil) */kind=kind||cartKind();const c=cfgK(kind);const T=T0();const closed=!avail(T,k0).length;const D=days(k0);const d=D[0]||'';const s=d?(avail(d,k0)[0]||''):'';
 let why='';if(dow(T)>5)why=t('şənbə və bazar sifariş qəbul olunmur');else if(!wdk(T))why=t('bayram günü sifariş qəbul olunmur');
 else if(!k0&&hsCart())why=hsWhy();
 else if(c.lunch)why=t('nahar sifarişi #-dək qəbul olunur').replace('#',LWIN().ct);/* V3.1.526b: bir tərcümə sətri (RU/EN, i18n «#» = rəqəm) */
 else{const last=c.L[c.L.length-1]||'';
  /* V3.1.235 · V3: BİR qayda — son aralıq (məs. 18:00–19:00) + sifarişin son vaxtı = aralığın başlanğıcı − hazırlıq (avail() ilə eyni hesab) */
  const dl=last?sMin(last)-c.lead:0;const dlT=String(Math.floor(dl/60)).padStart(2,'0')+':'+String(dl%60).padStart(2,'0');
  why=(c.del?t('son çatdırılma aralığı'):t('son götürmə aralığı'))+' '+last+' — '+t('sifariş ən gec')+' '+dlT+'-'+t('dək')+' ('+t('hazırlıq')+' '+leadTxt(c.lead)+')';
  if(N250&&(k0?true:cartMenu())){const n=new Date();if(n.getHours()*60+n.getMinutes()>=MENU_D.cut)why=t('bu günə menyu yeməyi 14:00-dək sifariş olunur');}}
 const dl=d?dayFull(d).replace(/^[^,]+/,x=>x.toLocaleLowerCase('az')):'';
 const from=d?(c.lunch?dl+', '+t('nahar')+' '+slotsTxt('lunch'):dl+', '+t('saat')+' '+s.slice(0,5)+'-'+t('dan')):'';
 return {closed,kind,d,s,why,from,lunch:c.lunch,del:c.del};}
const forLbl=d=>{const T=T0();return d===add(T,1)?t('Sabah üçün sifariş et'):d===T?t('Bu günü sifariş et'):WDS[dOf(d).getDay()]+' '+t('üçün sifariş et');};
const nextWord=d=>{const T=T0();return d===add(T,1)?t('sabah'):WDS[dOf(d).getDay()].toLowerCase();};
const closedLine=i=>`${t('Bu gün qəbul bağlıdır')}: ${i.why}. ${t('Ən tezi')} — ${i.from}.`;
/* V3.1.232 · X11: ilkin vaxt — ən yaxın UYĞUN pəncərə: səbətdə yalnız nahar/şam yeməkləri varsa 12:00-dən (səhər yeməyi yoxdursa) */
const MAINC=['Bowllar','Salatlar','Şorbalar','Sandviç və wrap','İsti yeməklər','Diet yeməklər','Plan&eat','Biznes lunch'];
function prefS(L){const C=(S().cart||[]).map(c=>((M.BYID||{})[c.id]||{}).c).filter(Boolean);
 if(C.length&&!C.includes('Səhər yeməyi')&&C.some(c=>MAINC.includes(c))){const x=L.find(s=>+s.slice(0,2)>=12);if(x)return x;}return L[0];}
function when(){const u=ui();const D=days();if(!D.length)return null;let w=u.s231w;
 if(!w||!D.includes(w.d)||!avail(w.d).includes(w.s)||w.auto){const d=w&&D.includes(w.d)?w.d:D[0];const L=avail(d);const nw={d,s:w&&!w.auto&&L.includes(w.s)?w.s:prefS(L),auto:!w||!!w.auto||!L.includes(w.s)};
  if(!w||w.d!==nw.d||w.s!==nw.s||w.auto!==nw.auto){u.s231w=nw;save();}w=nw;}
 return w;}
/* V3.1.233 · Y6: vaxt SƏSSİZ seçilmir — istifadəçi özü toxunana qədər (w.auto) heç bir vaxt çipi seçili deyil, «Ödənişə keç» vaxtı soruşur. */
function whenCard(){const w=when();if(!w)return '';const c=cfg();const T=T0();const D=days();const closed=!avail(T).length;const need=!!w.auto;
 const ttl=c.lunch?'Nahar nə vaxt hazır olsun?':c.del?'Nə vaxt çatdıraq?':'Nə vaxt götürəcəksən?';
 const ti=todayInfo();const note=closed?`<p class="s231cl" role="status"><b>${t('Bu gün qəbul bağlıdır')}</b> — ${E(ti.why)}. ${t('Ən tezi')}: ${E(ti.from)}.</p>`:'';
 const req=need?`<small class="s233req" role="status">${ic('pin',14)} ${t('Vaxtı seç — aşağıdakı saatlardan birinə toxun.')}</small>`:`<small class="s233req" role="status">${ic('check',14)} ${t('Seçdin')}: <b>${E(dayFull(w.d))} · ${E(w.s)}</b></small>`;
 /* V3.1.234 · Z4: alt yazı da eyni mənbədən (KAHI_SLOTS) */
 const lnT=c.lunch?' · '+t('nahar')+' '+slotsTxt('lunch')+', '+t('sifariş həmin gün')+' '+LWIN().ct+'-'+t('dək'):'';
 const tdM=N250&&w.d===T&&cartMenu()&&!c.lunch?' · '+t('bu gün')+': '+(c.del?t('çatdırılma 16:00-dan'):t('götürmə 14:00-dan'))+' ('+t('sifariş 14:00-dək')+')':'';
 const foot=c.del?`${t('Kuryer seçdiyin aralıqda gəlir')} · ${c.lunch?t('nahar')+' '+slotsTxt('lunch')+', '+t('sifariş həmin gün')+' '+LWIN().ct+'-'+t('dək'):t('çatdırılma')+' '+slotsTxt('del')+', '+t('iş günləri')}${tdM}.`:`${ic('pin',14)} ${E(BR)} — ${E(ADDR)}. ${t('Götürmə')} ${slotsTxt('pick')} · ${t('yeməklər seçdiyin vaxta hazır olur')}${lnT}${tdM}.`;
 const busy=sl=>(S().orders||[]).some(o=>live(o)&&o.when&&o.when.d===w.d&&o.when.s===sl); /* Z4: həmin vaxta artıq sifariş var */
 return `<section class="card s231when cm230keep${need&&ui().s233need?' s233need':''}" id="s233when" aria-label="${E(t(ttl))}"><b class="h2">${t(ttl)}</b>${note}${req}
 <div class="chips" role="radiogroup" aria-label="${E(t('Gün'))}">${D.map(k=>`<button class="chip" role="radio" data-act="s231d" data-v="${k}" aria-checked="${k===w.d}" aria-pressed="${k===w.d}">${E(dayLbl(k))}${k===T||k===add(T,1)?', '+fmtD(k):''}</button>`).join('')}</div>
 <div class="chips" role="radiogroup" aria-label="${E(t('Vaxt'))}">${avail(w.d).map(s=>{const on=!need&&s===w.s;return `<button class="chip" role="radio" data-act="s231s" data-v="${s}" aria-checked="${on}" aria-pressed="${on}">${s}${busy(s)?` <small class="s234bz">· ${t('sifarişin var')}</small>`:''}</button>`;}).join('')}</div>
 <small>${foot}</small></section>`;}
const keepPh=()=>{const el=document.getElementById('ck42tel');if(el){const c=ui().ck42=ui().ck42||{};c.ph=dg(el.value).replace(/^994/,'');}};
const redrawWhen=()=>{const s=document.querySelector('#view .s231when');if(s){const z=document.createElement('template');z.innerHTML=whenCard();s.replaceWith(z.content);}else M.render(true);};
A.s231d=(a,v)=>{keepPh();const o=ui().s231w||{};ui().s231w={d:v,s:o.s,auto:!!o.auto};save();when();redrawWhen();};
A.s231s=(a,v)=>{keepPh();const w=when()||{};ui().s231w={d:w.d,s:v,auto:false};delete ui().s233need;save();redrawWhen();};
/* sifariş obyektinə vaxt və yer yazılır (createPreviewOrder — sifariş yaranan yeganə yer) */
if(M.svc&&M.svc.createPreviewOrder){const oCP=M.svc.createPreviewOrder;M.svc.createPreviewOrder=function(){const o=oCP.apply(this,arguments);
 try{if(o&&typeof o==='object'&&o.id){ui().s234last={id:o.id,ts:Date.now()};save();}}catch(e){}
 try{if(o&&typeof o==='object'&&!o.when){const w=when();const P=S().profile||{};if(w)o.when={d:w.d,s:w.s};o.place=P.fulfil==='delivery'?String(P.addr||''):BR+' — '+ADDR;}}catch(e){}
 /* V3.1.232 · X2: sifariş anında bugünkü planla üst-üstə düşən yeməklər yadda saxlanır */
 try{if(o&&typeof o==='object'&&!o.s232plan){const ids=planIds();const its=(o.items||[]).filter(x=>x&&ids[x.id]);if(its.length)o.s232plan={d:T0(),ids:its.map(x=>x.id),dish:its.map(x=>ids[x.id])};}}catch(e){}return o;};}
if(A.order){const oO=A.order;A.order=function(){const w=when();if(w&&w.auto&&(S().cart||[]).length&&H()==='#checkout'){ui().s233need=1;save();M.toast(t('Əvvəlcə vaxtı seç'));M.go('#nutrition-cart');return;}return oO.apply(this,arguments);};}
/* ═════ V3.1.234 · Z4 — telefon «050 312 48 96» (başdakı 0 silinir); eyni vaxta eyni sifariş — xəbərdarlıq; ödənişdən sonra «geri» */
/* V3.1.237 (E1) · D1-04: BİR AZ telefon normallaşdırıcısı/yoxlayıcısı — səbət, ödəniş, abunə, giriş hamısı bunu işlədir.
   Qəbul: «050 312 48 96», «50 312 48 96», «+994 50 312 48 96», «+994 050…», «00994…», tire/mötərizə. Nəticə: 9 rəqəm (operator + nömrə). */
const AZ_OPS=/^(10|50|51|55|60|70|77|99)\d{7}$/;
function azPhone(v){let d=dg(v);if(/^00994/.test(d))d=d.slice(5);else if(d.length>=12&&/^994/.test(d))d=d.slice(3);if(d.length===10&&d[0]==='0')d=d.slice(1);
 return {d,ok:AZ_OPS.test(d),f:d.length===9?d.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4'):''};}
const telD=v=>azPhone(v).d;
const telF=d=>d.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4');
function normTel(){['ck42tel','sd46tel','ck92tel','tel'].forEach(id=>{const el=document.getElementById(id);if(!el)return;const d=telD(el.value);if(d.length===9&&dg(el.value)!==d){el.value=telF(d);}});}
const sameOrd=()=>{const w=when();if(!w||w.auto)return null;const ids=(S().cart||[]).map(c=>c.id+'×'+c.q).sort().join(',');
 return (S().orders||[]).find(o=>live(o)&&o.when&&o.when.d===w.d&&o.when.s===w.s&&(o.items||[]).map(x=>x.id+'×'+(x.q||1)).sort().join(',')===ids)||null;};
let s234ok=0;
if(A.order){const oO2=A.order;A.order=function(){normTel();const self=this,args=arguments;const o=Date.now()-s234ok>4000?sameOrd():null;
 if(o){const w=when();sheet(`<b class="h2">${t('Bu vaxta eyni sifarişin artıq var')}</b><p>${t('Sifariş')} ${E(o.id)} — ${E(dayFull(w.d))} · ${E(w.s)}: ${E((o.items||[]).map(x=>(x.n||'')+' × '+x.q).join(', '))}.</p><p>${t('İkinci eyni sifariş vermək istəyirsən, yoxsa vaxtı dəyişək?')}</p>`,
  [[t('Vaxtı dəyiş'),()=>{ui().s231w={d:w.d,s:w.s,auto:true};save();M.go('#nutrition-cart');},'pri'],[t('Bəli, ikinci sifariş et'),()=>{s234ok=Date.now();oO2.apply(self,args);},'o'],[t('Sifarişlərimə bax'),()=>M.go('#profile-orders'),'o']]);return;}
 return oO2.apply(this,arguments);};}
if(A.ckgo){const oG2=A.ckgo;A.ckgo=function(){normTel();try{const el=document.getElementById('ck42tel');if(el){const c=ui().ck42=ui().ck42||{};c.ph=telD(el.value);save();}}catch(e){}return oG2.apply(this,arguments);};}
if(A.subnext2){const oN2=A.subnext2;A.subnext2=function(){normTel();return oN2.apply(this,arguments);};}
if(A.subpay){const oSp=A.subpay;A.subpay=function(){normTel();return oSp.apply(this,arguments);};}
function paidCard(){const L=ui().s234last;if(L&&(S().cart||[]).length&&!/[?&]s514=0\b/.test(location.search+location.hash+(()=>{try{return parent.location.search||''}catch(e){return ''}})())){delete ui().s234last;}/* V3.1.514a CL P1-N1: səbətə yenidən yemək düşübsə köhnə «Sifariş verildi» banneri bitir — əl ilə boşaldılan səbətdə görünmür */
 if(!L||!L.id||(S().cart||[]).length)return '';const o=ordBy(L.id);if(!o||o.cancelled||Date.now()-(+L.ts||0)>3*3600e3)return '';
 return `<section class="card s234pd cm230keep" role="status"><b class="h2">${ic('check',18)} ${t('Sifariş verildi')} · ${E(o.id)}</b><small class="muted">${o.when?E(whenTxt(o))+' · ':''}${money(o.total)}. ${t('Səbət boşaldı — sifarişin «Sifarişlərim»dədir.')}</small>
 <div class="s231row"><button class="btn sm" data-go="#profile-orders">${t('Sifarişlərim')}</button><button class="btn o sm" data-go="#track-${E(o.id)}">${t('Statusu izlə')}</button></div></section>`;}
if(A.ckgo){const oG=A.ckgo;A.ckgo=function(){const w=when();
 /* V3.1.233 · Y6: vaxt seçilməyibsə ödənişə keçmir — vaxt kartına aparır */
 if(w&&w.auto&&(S().cart||[]).length){keepPh();ui().s233need=1;save();redrawWhen();const el=document.getElementById('s233when');if(el)el.scrollIntoView({behavior:'smooth',block:'center'});
  M.toast(t(cfg().del?'Əvvəlcə çatdırılma vaxtını seç':'Əvvəlcə götürmə vaxtını seç'));return;}
 return oG.apply(this,arguments);};}

/* ═════ V3.1.234 · Z3 — sifarişin TARİXİ hər yerdə: «Bugünkü / Sabahkı / Bazar ertəsi üçün sifarişin · 4 dek 12:00–13:00» */
const oDay=o=>(o&&o.when&&o.when.d)||(o&&o.at)||T0();
M.ordHead=o=>ordHead(o); /* V3.1.499 D-01: tarixə görə başlıq hamıya açıq */
function ordHead(o){const d=oDay(o);const T=T0();return d===T?t('Bugünkü sifarişin'):d===add(T,1)?t('Sabahkı sifarişin'):d<T?t('Sifarişin'):WDS[dOf(d).getDay()]+' '+t('üçün sifarişin');}
const ordLbl=o=>ordHead(o)+' · '+fmtD(oDay(o))+(o&&o.when&&o.when.s?' '+o.when.s:'');
const ordWhenW=o=>{const d=oDay(o);const T=T0();return d===T?t('bu gün'):d===add(T,1)?t('sabah'):fmtD(d);};
/* ═════ V3.1.232 · X2 — çəki/yaş dəyişəndə bugünkü SİFARİŞ EDİLMİŞ öyün plandan «itmir»: xəbərdarlıq */
function planIds(){const out={};try{(M.dayMeals(M.todayDow())||[]).forEach(m=>{let kp=null;try{kp=M.kahiOf(m);}catch(e){}if(kp&&kp.item)out[kp.item.id]=m.dish;});}catch(e){}return out;}
function planWarn(){try{const T=T0();const ids=planIds();const L=(S().orders||[]).filter(o=>o&&!o.demo&&!o.cancelled&&stK(o)<3&&o.s232plan&&o.s232plan.d===T);
 const miss=[];L.forEach(o=>(o.s232plan.ids||[]).forEach(id=>{if(!ids[id]){const it=(M.BYID||{})[id];miss.push({o,n:it?it.n:id});}}));if(!miss.length)return '';
 const o0=miss[0].o;
 return `<section class="card s232pw cm230keep" role="status"><b class="h2">${E(ordHead(o0))} (${E(fmtD(oDay(o0)))}) ${t('yeni planla üst-üstə düşmür')}</b>
 <small>${t('Profilini (çəki, yaş və ya məqsəd) dəyişdin — bugünkü plan yeniləndi. Bu yeməkləri əvvəlki plana görə sifariş etmisən')}: <b>${E([...new Set(miss.map(x=>x.n))].join(', '))}</b>.</small>
 <small>${oDay(o0)===T?t('Sifariş qüvvədədir və dəyişmir — bu gün onu ye; yeni plan sabahdan tam tətbiq olunur. Bugünkü qalan öyünləri yeni plana görə seç.'):t('Sifariş qüvvədədir və dəyişmir')+' — '+E(ordWhenW(o0))+' '+t('olduğu kimi gələcək. Yeni plan bu gündən tətbiq olunur; istəsən sifarişi «Sifarişlərim»də ləğv edib yenisini verə bilərsən (mətbəx başlamayıbsa).')}</small>
 <div class="s231row"><button class="btn o sm" data-go="#track-${E(miss[0].o.id)}">${t('Sifarişə bax')}</button></div></section>`;}catch(e){return '';}}

/* ═════ F5 · Səbətdən silmə → «Geri al» (5 s) */
let undoT=0;
function undoBar(before,id){const old=document.getElementById('s231und');if(old)old.remove();clearTimeout(undoT);
 const it=(M.BYID||{})[id]||{};const b=document.createElement('div');b.id='s231und';b.className='cm230keep';b.setAttribute('role','status');
 b.innerHTML=`<span>${E(it.n||t('Yemək'))} ${t('səbətdən çıxarıldı')}</span><button type="button">${t('Geri al')}</button>`;
 b.querySelector('button').addEventListener('click',e=>{e.preventDefault();e.stopPropagation();S().cart=before;save();b.remove();clearTimeout(undoT);M.render(true);M.toast(t('Geri qaytarıldı'));});
 document.body.appendChild(b);place();undoT=setTimeout(()=>b.remove(),5000);}
if(A.qty){const oQ=A.qty;A.qty=function(a){const before=JSON.parse(JSON.stringify(S().cart||[]));const r=oQ.apply(this,arguments);
 try{const id=a&&a.dataset&&a.dataset.id;if(id&&before.some(c=>c.id===id)&&!(S().cart||[]).some(c=>c.id===id))undoBar(before,id);}catch(e){}return r;};}

/* ═════ F8 · Təkrar sifariş (miqdar ikiqat artmır — səbətdə varsa sifarişdəki saya qədər tamamlanır) */
A.s231re=(a,v)=>{const o=ordBy(v||(a&&a.dataset.v));if(!o)return;const its=(o.items||[]).filter(x=>x.id&&(M.BYID||{})[x.id]);const miss=(o.items||[]).length-its.length;
 if(!its.length){M.toast(t('Bu sifarişdəki yeməklər hazırda menyuda yoxdur'));return;}
 M.upd(()=>{const C=S().cart=S().cart||[];its.forEach(x=>{const q=Math.max(1,x.q||1);const c=C.find(y=>y.id===x.id);if(c){if(c.q<q)c.q=q;}else C.push({id:x.id,q});});},
  miss?`${its.length} ${t('yemək səbətə əlavə olundu')} · ${miss} ${t('yemək hazırda menyuda yoxdur')}`:t('Sifarişin səbətə əlavə olundu — yoxla və ödənişə keç'));
 M.go('#nutrition-cart');};

/* ═════ F9 · Tək sifarişi ləğv et (yalnız «Qəbul edildi» mərhələsində, təsdiqlə) */
A.s231cx=(a,v)=>{const o=ordBy(v||(a&&a.dataset.v));if(!o||o.cancelled)return;
 if(stK(o)>0){sheet(`<b class="h2">${t('Sifarişi artıq ləğv etmək olmur')}</b><p>${t('Mətbəx hazırlamağa başlayıb. Problem varsa KAHI ilə əlaqə saxla.')}</p>${ctBtns()}`,[[t('Bağla'),null,'o']]);return;}
 sheet(`<b class="h2">${t('Sifarişi ləğv etmək istəyirsən?')}</b><div class="s231it"><b>${E(o.id)} · ${money(o.total)}</b><small>${E((o.items||[]).map(x=>(x.n||'')+' × '+x.q).join(', '))}</small></div>
 <p>${t('Mətbəx hələ hazırlamağa başlamayıb, ona görə ləğv pulsuzdur.')}</p><div class="s231it"><b>${t('Geri qaytarılacaq')}: ${money(o.total)}</b><small>${t('tam məbləğ — ödədiyin karta, 7 iş günü ərzində')} · ${t('maket: real ödəniş alınmayıb')}</small></div>`,
 [[t('Sifarişi ləğv et'),()=>{o.how0=o.how0||o.how;o.pickup0=o.pickup0||!!o.pickup||/^(Götürmə)/.test(o.how||'');o.pickup=false;o.how=t('Ləğv edildi')+' · '+(o.how0||'');
   o.cancelled=true;o.status='cancelled';o.cancelAt=T0();o.stage=3;
   /* V3.1.514a CL P9-N1: ləğv bildirişlərdə də görünür (tətbiqdaxili siyahı, DEMO — push yoxdur) */
   if(!/[?&]s514=0\b/.test(location.search+location.hash+(()=>{try{return parent.location.search||''}catch(e){return ''}})()))try{const X=S();X.notifs=X.notifs||[];X.notifs.unshift({id:'n'+Date.now()+Math.random().toString(36).slice(2,5),at:(M.TODAY?M.TODAY():T0()),t:t('Sifariş ləğv edildi')+' · '+o.id,s:money(o.total)+' · '+t('geri qaytarılır — 7 iş günü ərzində (DEMO)'),k:'order',go:'#profile-orders',read:false});X.notifs=X.notifs.slice(0,30);}catch(e){}
   save();M.render(true);M.toast(t('Sifariş ləğv edildi'));},'danger'],[t('Xeyr, saxla'),null,'o']]);};

/* V3.1.232 · X13: «Hazırlanır» mərhələsində ləğv düyməsi səssiz yox olmur — əvəzində zəng yolu */
const cxCall=o=>{if(!o||o.cancelled||stK(o)<1||stK(o)>=3)return '';const th=telHref();
 return `<small class="s232cx cm230keep">${t('Mətbəx hazırlayır — artıq tətbiqdən ləğv olunmur. Ləğv üçün zəng et')}: ${th?`<a href="${E(th)}">${E(phTxt())}</a>`:E(phTxt())}</small>`;};
/* X17: sifariş kartında birbaşa «Zəng et» */
const callLnk=()=>{const th=telHref();return th?`<a class="btn o sm s231cb" href="${E(th)}">${ic('phone',16)} ${t('Zəng et')}</a>`:'';};
/* ═════ F2 · Sifariş qəbul edildi (bir mesaj, status heç vaxt boş deyil) */
function doneHTML(o){const k=stK(o);const pk=isPick(o);
 return `<section class="card center s231done cm230keep"><span class="ic big">${ic('check',28)}</span><h1 class="h1">${t('Sifariş qəbul edildi')}</h1>
 <p class="lead">${t('Maket — sifariş mətbəxə real göndərilmir, ödəniş alınmır.')}</p>
 <dl class="s231kv"><dt>${t('Nömrə')}</dt><dd>${E(o.id)}</dd><dt>${t('Status')}</dt><dd><span class="s231pill ${stCls(o)}">${E(stTxt(o))}${o.sent?'':' · DEMO'}</span></dd>
 ${o.when?`<dt>${pk?t('Hazır olur'):t('Çatdırılma')}</dt><dd>${E(dayFull(o.when.d))}${o.when.s?' · '+E(o.when.s):''}</dd>`:''}
 <dt>${pk?t('Harada'):t('Ünvan')}</dt><dd>${E(pk?BR:String(o.place||howOf(o)).replace(/^Çatdırılma · /,''))}</dd><dt>${t('Məbləğ')}</dt><dd>${money(o.total)}</dd></dl>
 ${pk?`<small class="muted" style="display:block;margin-top:6px">${ic('pin',14)} ${E(ADDR)} · ${t(HOURS)}</small>${placeActs()}`:''}
 <div class="s231row"><button class="btn" data-go="#track-${E(o.id)}">${t('Statusu izlə')}</button><button class="btn o" data-go="#home">${t('Bu günə qayıt')}</button></div>
 </section>${k===0&&!o.cancelled?`<div class="s233cxw cm230keep"><small>${t('Fikrini dəyişdin? Mətbəx hələ başlamayıb — ləğv pulsuzdur.')}</small><button class="lnk" data-act="s231cx" data-v="${E(o.id)}">${t('Sifarişi ləğv et')}</button></div>`:cxCall(o)}`;}

/* ═════ İzləmə ekranı (F2, F8, F9, F1) */
function trackHTML(o){const k=stK(o);const pk=isPick(o);const st=pk?PST:DST;const id=E(o.id);
 const tl=o.cancelled?`<section class="card"><b class="h2">${t('Sifariş ləğv edildi')}</b><small class="muted">${o.cancelAt?fmtD(o.cancelAt)+' · ':''}${t('geri qaytarılacaq')}: ${money(o.total)} (${t('maket — real ödəniş alınmayıb')})</small></section>`
  :`<section class="card"><ol class="s231tl" aria-label="${E(t('Sifariş mərhələsi'))}">${st.map((s,i)=>`<li class="${i<k?'ok':i===k?'cur':''}"${i===k?' aria-current="step"':''}><i>${i<k?ic('check',12):''}</i><span><b>${t(s[0])}</b><small>${t(s[1])}</small></span></li>`).join('')}</ol></section>`;
 return `${M.back('#profile-orders','Sifarişlərim')}<header><p class="ey">${t('Sifariş')} · ${id}</p><h1 class="h1">${E(stTxt(o))}</h1>${o.when&&!o.cancelled?`<p class="lead">${E(whenTxt(o))}</p>`:''}</header>
 ${tl}
 <section class="card cm230keep"><dl class="s231kv" style="margin-top:0">${o.when?`<dt>${pk?t('Hazır olur'):t('Çatdırılma')}</dt><dd>${E(dayFull(o.when.d))}${o.when.s?' · '+E(o.when.s):''}</dd>`:''}
  <dt>${pk?t('Harada'):t('Ünvan')}</dt><dd>${E(pk?BR:String(o.place||howOf(o)).replace(/^Çatdırılma · /,''))}</dd><dt>${t('Sifariş verilib')}</dt><dd>${E(fmtD(o.at))}</dd><dt>${t('Cəmi')}</dt><dd>${money(o.total)}</dd></dl>
  ${pk?`<small class="muted" style="display:block;margin-top:6px">${ic('pin',14)} ${E(ADDR)} · ${t(HOURS)}</small>${placeActs()}`:''}
  <small class="muted" style="display:block;margin-top:8px">${E((o.items||[]).map(x=>(x.n||'')+' × '+x.q).join(', '))}</small>
  <div class="s231row"><button class="btn o" data-act="s231re" data-v="${id}">${ic('cart',16)} ${t('Yenidən sifariş et')}</button>${k===0&&!o.cancelled?`<button class="btn o danger" data-act="s231cx" data-v="${id}">${t('Sifarişi ləğv et')}</button>`:''}</div>${cxCall(o)}</section>
 ${ctCard('Problem var?','KAHI ilə əlaqə saxla — zəng et və ya WhatsApp-a yaz.')}
 <p class="note cm230keep"><span>${t('Maket — sifariş mətbəxə real göndərilmir, ödəniş alınmır. Real tətbiqdə status mətbəxdən gəlir.')}</span></p>
 ${!o.cancelled&&k<3&&M.ACT.trnext?`<button class="s231dev cm230keep" data-act="trnext" data-v="${id}">${t('Sınaq üçün: növbəti status (maket)')}</button>`:''}`;}

/* ═════ Sifarişlərim (F2, F8, F9, F21) */
const KN={lunch:'Yalnız nahar',two:'2 öyün',full:'Tam gün'};
const LSLOT_233=['12:00–12:30','12:30–13:00','13:00–13:30','13:30–14:00']; /* V3.1.233 · Y8 (köhnə, saxlanılır) */
/* V3.1.234 · Z4: nahar abunəsi də birdəfəlik nahar/LançBox ilə EYNİ pəncərələr — KAHI_SLOTS.lunch (owner.js › lunch.window, 12:00–16:00, saatlıq) */
const LSLOT=(()=>{try{const c=KAHI_SLOTS.lunch();return win(c.a,c.b,c.st);}catch(e){return LSLOT_233;}})();
function ordCard(o){const k=stK(o);const id=E(o.id);
 return `<section class="card s231oc cm230keep"><div class="row sp"><b>${t('Sifariş')} ${id}</b><b>${money(o.total)}</b></div>
 <div class="row sp" style="margin-top:4px;gap:8px"><small class="muted">${t('Sifariş verilib')}: ${E(fmtD(o.at))} · ${E(isPick(o)?t('Götürmə')+' · '+BR:t('Çatdırılma'))}</small><span class="s231pill ${stCls(o)}">${E(stTxt(o))}${o.sent?'':' · DEMO'}</span></div>
 ${o.when&&live(o)?`<span class="sm2">${E(whenTxt(o))}</span>`:''}<span class="sm2">${E((o.items||[]).map(x=>(x.n||'')+' × '+x.q).join(', '))}</span>
 <div class="s231row"><button class="btn${live(o)?'':' o'} sm" data-go="#track-${id}">${live(o)?t('Sifarişi izlə'):t('Ətraflı')}</button><button class="btn o sm" data-act="s231re" data-v="${id}">${t('Yenidən sifariş et')}</button>${k===0&&!o.cancelled?`<button class="btn o sm danger" data-act="s231cx" data-v="${id}">${t('Ləğv et')}</button>`:''}${live(o)?callLnk():''}</div>${cxCall(o)}</section>`;}
/* V3.1.232 · X13: ləğv edilən abunələr tarixçədə */
function subHist(){return (S().s232subs||[]).map(x=>`<section class="card s231oc cm230keep"><div class="row sp"><b>${t('Abunə')} · ${E(t(KN[x.kind]||''))}</b><span class="s231pill x">${t('Ləğv edildi')}</span></div>
 <span class="sm2">${x.days===5?t('Sınaq həftəsi'):t('Aylıq')} · ${t('başlama')} ${E(fmtD(x.start))} · ${t('ləğv')} ${E(fmtD(x.at))}</span>${x.back!=null?`<span class="sm2">${t('Geri qaytarılacaq')}: ~${money(x.back)}${x.paid!=null?' ('+t('ödənilib')+' '+money(x.paid)+')':''}</span>`:''}</section>`).join('');}
function ordersHTML(orig){const L=(S().orders||[]).filter(o=>o&&!o.demo&&o.id);const act=byReady(L.filter(live)),old=L.filter(o=>!live(o));const s=S().sub||{};
 const bk=(String(orig||'').match(/^\s*(<button class="back[^"]*"[^>]*>[\s\S]*?<\/button>)/)||[])[1]||M.back('#home','Bu gün');
 let subC='';if(s.status&&s.status!=='none'){let nx='';try{nx=M.S11&&M.S11.nextDel?M.S11.nextDel():'';const sk=s.skips||[];for(let i=0;i<30&&nx&&(sk.includes(nx)||!wdk(nx));i++)nx=add(nx,1);}catch(e){}const pk=s.fulfil==='pickup';
  subC=`<section class="card s231oc cm230keep"><div class="row sp"><b>${t('Abunə')} · ${E(t(KN[s.kind||'full']||''))}</b><span class="s231pill ${s.status==='paused'?'d':''}">${s.status==='paused'?t('Fasilədə'):t('Aktiv')}</span></div>
  ${nx&&s.status!=='paused'?`<span class="sm2">${pk?t('Növbəti götürmə'):t('Növbəti çatdırılma')}: ${E(dayFull(nx))}${pk?' · '+E(BR):''}</span>`:''}
  <div class="s231row"><button class="btn o sm" data-go="#sub-active">${t('Abunəm')}</button><button class="btn o sm" data-go="#track-sub">${t('İzlə')}</button></div></section>`;}
 return `${bk}<header><h1 class="h1">${t('Sifarişlərim')}</h1><p class="lead">${t('Aktiv sifarişlər, abunə və tarixçə bir yerdə.')}</p></header>
 <section><b class="h2">${t('Aktiv')}</b>${subC}${act.map(ordCard).join('')}${!act.length&&!subC?`<p class="muted" style="margin:8px 0 0">${t('Hazırda aktiv sifariş yoxdur.')}</p><button class="btn o sm" data-go="#nutrition-mk" style="margin-top:8px">${t('Menyuya bax')}</button>`:''}</section>
 <section style="margin-top:18px"><b class="h2">${t('Tarixçə')}</b>${subHist()}${old.length?old.map(ordCard).join(''):(S().s232subs||[]).length?'':`<p class="muted" style="margin:8px 0 0">${t('Bitən və ləğv edilən sifarişlər burada görünəcək.')}</p>`}</section>
 ${ctCard('Sualın var?','Sifarişlə bağlı KAHI ilə əlaqə saxla.')}`;}

/* ═════ Route sarğıları */
if(R.track){const oT=R.track;R.track=function(b,c){const id=c?b+'-'+c:b;
 if(id&&id!=='sub'){const o=ordBy(id);if(o&&!o.demo)return ['nutrition',trackHTML(o)];}
 const r=oT.apply(this,arguments);
 if(id==='sub'&&r&&typeof r[1]==='string'&&(S().sub||{}).fulfil==='pickup')r[1]=r[1].replace(/Yoldadır/g,t('Hazırdır, götürə bilərsən')).replace(/Çatdırıldı/g,t('Götürüldü')).replace(/kuryer çıxdı/g,t('filialda səni gözləyir')).replace(/Abunə çatdırılması/g,t('Abunə (götürmə)'));
 return r;};}
if(R.profile){const oP=R.profile;R.profile=function(b){const r=oP.apply(this,arguments);if(b==='orders'&&r&&typeof r[1]==='string')return [r[0],ordersHTML(r[1])];return r;};}
if(R.nutrition){const oN=R.nutrition;R.nutrition=function(b,c){const r=oN.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;let h=r[1];const sub=b||(S().ui||{}).nut;
 if(b==='done'){const o=(S().orders||[])[0];if(o)return [r[0],`${M.back('#home','Bu gün')}${doneHTML(o)}`];}
 if((sub==='plan'||b==='plan')&&h.indexOf('s232pw')<0){const pw=planWarn();if(pw){const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+pw+h.slice(i+9):pw+h;}}
 if(sub==='cart'&&(S().cart||[]).length&&h.indexOf('s232por')<0){const pc=porCard();if(pc){const j=h.search(/<section class="card ck42"|<button class="btn full" data-act="ckgo"/);h=j>=0?h.slice(0,j)+pc+h.slice(j):h+pc;}}
 if(sub==='cart'&&(S().cart||[]).length&&h.indexOf('s231when')<0){const wc=whenCard();
  if(wc){const i=h.indexOf('<section class="card ck42"');const j=h.search(/<button class="btn full" data-act="ckgo"/);
   h=i>=0?h.slice(0,i)+wc+h.slice(i):j>=0?h.slice(0,j)+wc+h.slice(j):h+wc;}}
 if(sub==='plan'||b==='plan'){
  /* F4: «KAHI» düyməsi → «Səbətə at»; F21: gün çipində həftə günü sırası yox, ayın günü */
  h=h.replace(/(data-act="buy"[^>]*>)(\s*<svg[\s\S]*?<\/svg>)?\s*KAHI\s*<\/button>/g,(m0,a1,a2)=>`${a1}${a2||''} ${t('Səbətə at')}</button>`);
  /* V3.1.233 · Y3: səbətdə olan yemək üçün «Səbətə at» yerinə «✓ Səbətdə» + − n + (təkrar toxunuşla 3 porsiya olmur) */
  {const C={};(S().cart||[]).forEach(x=>{if(x&&x.id)C[x.id]=x.q;});
   h=h.replace(/<button[^>]*data-act="buy"[^>]*>[\s\S]*?<\/button>/g,m0=>{const id=(m0.match(/data-id="([^"]+)"/)||[])[1];const q=id&&C[id];if(!q)return m0;const nm=((M.BYID||{})[id]||{}).n||'';
    return `<span class="s233pst cm230keep"><span class="s233in">${ic('check',16)} ${t('Səbətdə')}</span><span class="s232st" data-id="${E(id)}" role="group" aria-label="${E(nm)} — ${E(t('səbətdə miqdar'))}"><button type="button" data-act="qty" data-id="${E(id)}" data-d="-1" aria-label="${E(t('Bir ədəd azalt'))}">−</button><output aria-live="polite">${q}</output><button type="button" data-act="qty" data-id="${E(id)}" data-d="1" aria-label="${E(t('Bir ədəd artır'))}">+</button></span></span>`;});}
  h=h.replace(/(data-act="pday" data-v="(\d)"[^>]*>\s*<span[^>]*>[^<]*<\/span>\s*<b[^>]*>)\d+(<\/b>)/g,(m0,a1,d,a3)=>{let k='';try{k=M.dateOfDow(+d);}catch(e){}const n=k?+String(k).slice(8,10):0;return n?a1+n+a3:m0;});}
 try{h=nut234(b,sub,h);}catch(e){console.error('s234n',e);}
 return [r[0],h];};}
/* ═════ V3.1.234 · Z2/Z3/Z4/Z5 — Qidalanma ekranlarına (render-dən əvvəl, sətir səviyyəsində) */
const CL234=(i,cta)=>`<section class="card b56lw s234cl cm230keep" data-slot="closed" role="status" aria-label="${E(t('Bu gün qəbul bağlıdır'))}"><div class="row sp"><span class="row b56lwh">${sv('clock',18)}<b>${t(i.lunch?'Bu günün nahar qəbulu bağlıdır':'Bu gün qəbul bağlıdır')}</b></span><span class="pill">${E(nextWord(i.d))} ${i.lunch?'':E(i.s.slice(0,5))+'-'+t('dan')}</span></div>
 <small>${t('Səbəb')}: ${E(i.why)}. ${t('İndi seç — sifarişin')} ${E(i.from)} ${t('hazır olacaq; vaxtı səbətdə özün seçəcəksən.')}${i.lunch&&!todayInfo(profKind()).closed?' '+t('Menyudakı digər yeməkləri bu gün də sifariş edə bilərsən.'):''}</small><div class="row b56kb">${cta}</div></section>`;
/* yalnız baza Mətbəxin həmin ekranda açdığı bölmələr (M.V61.CAT / INLINE_GO): «Bütün menyu» içində kateqoriya çipləri və axtarış var */
const CATS234=[['menu','Bütün menyu'],['lunch','Nahar · LançBox'],['bakery','Desert və çörək'],['home','HomeStyle'],['fav','Sevimlilər']];
/* V3.1.330 (sahib): tam menyu başlığı — kolleksiyalar foto-dairə sırası (bir sıra, «Hamısı» daxil); təkrarlar CSS ilə gizlənir (mn255.js). ?s330=0 köhnə */
const S330m=!/[?&]s330=0\b/.test(location.search+location.hash);
const IM330={menu:'m_grillchicken.webp',home:'dolma.webp',lunch:'pe_club.webp',bakery:'d_cheesecake.webp',morning:'d_pancake_diet.webp'};
function chips330(){const cur=(S().ui||{}).v61cat||'menu';const L=[['menu','Bütün menyu']].concat(cats237());
 return `<nav class="s234ch cm230keep c330" aria-label="${E(t('Menyu bölmələri'))}"><div class="s234cs">${L.map(([v,l])=>{const im=(window.IMGD||{})[IM330[v]];return `<button class="c330i" type="button" data-act="v61cat" data-v="${v}" aria-pressed="${cur===v}"><span class="c330p">${im?`<img src="${im}" alt="" loading="lazy">`:sv(v==='fav'?'heart':'list',24)}</span><span class="c330n">${t(l)}</span></button>`;}).join('')}</div></nav>`;}
function chips234(){if(S330m)return chips330();const cur=(S().ui||{}).v61cat;return `<nav class="s234ch cm230keep" aria-label="${E(t('Menyu bölmələri'))}"><button class="btn s234all" type="button" data-act="v61cat" data-v="menu" aria-pressed="${cur==='menu'}">${sv('list',20)} ${t('Bütün menyu')}</button><div class="s234cs">${cats237().map(([v,l])=>`<button class="chip" type="button" data-act="v61cat" data-v="${v}" aria-pressed="${cur===v}">${t(l)}</button>`).join('')}</div></nav>`;}
/* V3.1.235 · V3: menyudakı sifariş sətri — ən yaxın (hazır olma vaxtına görə) aktiv sifariş; baza sətri ilə eyni quruluş */
function v63Line(o){const it=(o.items||[]).map(x=>x.n).filter(Boolean).slice(0,2).join(', ');
 return `<section class="v63or" aria-label="${E(ordHead(o))}"><button class="c37 nh35o o37 v63o" data-go="#track-${E(o.id)}"><span class="ic">${sv('truck',20)}</span><span class="t"><span class="o37s"><b>${E(ordHead(o))}</b> · ${E(stTxt(o))} · ${E(it||o.id)}</span></span><span class="pill ok">${t('İzlə')}</span></button></section>`;}
function ordLabels(h){/* «Bugünkü sifarişin» başlığı → sifarişin tarixi */
 {const nr=nearestOrd();if(nr){h=h.replace(/<section class="v63or" aria-label="[^"]*"><button[^>]*data-go="#track-([^"]+)"[\s\S]*?<\/section>/,(m0,id)=>id===nr.id?m0:v63Line(nr));
  /* Mətbəx kartı (b58ao) — eyni qayda: başqa sifariş göstərirsə, ən yaxınının məlumatı yazılır (quruluş eyni qalır) */
  h=h.replace(/(<section class="card b58ao"[\s\S]*?<span class="pill ok">)[^<]*(<\/span><\/div>\s*<small>)[^<]*(<\/small>[\s\S]*?data-go="#track-)([^"]+)(")/,(m0,a1,a2,a3,id,a5)=>{if(id===nr.id)return m0;
   const it=(nr.items||[]).map(x=>x.n).filter(Boolean).slice(0,2).join(', ');return a1+E(stTxt(nr))+a2+E(it||nr.id)+' · '+E(nr.how||'')+a3+E(nr.id)+a5;});}}
 return h.replace(/(<section class="v63or" aria-label=")[^"]*("><button[^>]*data-go="#track-([^"]+)"[\s\S]*?<b>)[^<]*(<\/b>)/,(m0,a1,a2,id,a4)=>{const o=ordBy(id);if(!o)return m0;const L=ordLbl(o);return a1+E(L)+a2+E(L)+a4+(liveOrders().length>1?` · +${liveOrders().length-1}`:'');})
  .replace(/(<b id="b58aoh" class="h2">)[^<]*(<\/b>[\s\S]*?data-go="#track-([^"]+)")/,(m0,a1,a2,id)=>{const o=ordBy(id);return o?a1+E(ordLbl(o))+a2:m0;});}
/* ═════ V3.1.236 · R6-P6-03 — həmin günə artıq sifariş varsa, bunu «Ödə»dən ƏVVƏL deyirik: plan kartında və gün pəncərəsində «Sabaha sifarişin var (PV-…)» */
function dayTarget236(v,s234){if(s234&&/^\d{4}-\d\d-\d\d$/.test(s234))return s234;const T=T0();const d=+v;if(!d)return T;for(let i=0;i<7;i++){const k=add(T,i);if(dow(k)===d)return k;}return T;}
function hasOrd236(day){return liveOrders().filter(o=>oDay(o)===day);}
function hasTxt236(day,L){const T=T0();const w=day===T?t('Bu günə sifarişin var'):day===add(T,1)?t('Sabaha sifarişin var'):WDS[dOf(day).getDay()]+' ('+fmtD(day)+') '+t('üçün sifarişin var');
 return w+' ('+L.map(o=>o.id).join(', ')+(L[0]&&L[0].when&&L[0].when.s?' · '+L[0].when.s:'')+') — '+t('yenisi ikinci sifariş olacaq');}
function planHas236(h){return h.replace(/((?:<small class="s234why[^>]*>[\s\S]*?<\/small>)?)(<button class="btn full" data-act="pv42day"([^>]*)>)/,(m0,why,btn,attrs)=>{if(m0.indexOf('s236has')>=0)return m0;
 const v=(/data-v="(\d)"/.exec(attrs)||[])[1];const s2=(/data-s234="([^"]+)"/.exec(attrs)||[])[1];const day=dayTarget236(v,s2);const L=hasOrd236(day);if(!L.length)return m0;
 return why+`<p class="note s236has cm230keep" role="status">${ic('pin',14)} <b>${E(hasTxt236(day,L))}</b> <button class="lnk" data-go="#track-${E(L[0].id)}">${t('Bax')}</button></p>`+btn;});}
/* gün pəncərəsi: cm-care.js (allergiya) öz pəncərəsini açır və bu ACT-ı çağırmır — ona görə toxunuş dinləyicisi ilə hər iki pəncərəyə yazılır */
window.addEventListener('click',e=>{const a=e.target&&e.target.closest&&e.target.closest('#view [data-act="pv42day"]');if(!a)return;const v=a.dataset.v;
 try{const day=dayTarget236(v,a.dataset.s234);const L=hasOrd236(day);
  if(L.length)[30,200].forEach(ms=>setTimeout(()=>{document.querySelectorAll('.s231sh,.w2sh').forEach(sh=>{if(sh.querySelector('.s236has'))return;const hb=sh.querySelector('b.h2');if(!hb)return;
   const p=document.createElement('p');p.className='note s236has';p.setAttribute('role','status');p.textContent=hasTxt236(day,L);hb.after(p);});},ms));}catch(z){}},true);
function nut234(b,sub,h){const T=T0();
 if(sub==='plan'||b==='plan'){/* Z2: plan düyməsi — bu gün bağlıdırsa «Sabah üçün sifariş et» + səbəb */
  const i=todayInfo(profKind());
  if(i.closed&&i.d)h=h.replace(/(<button class="btn full" data-act="pv42day" data-v="(\d)"(?![^>]*disabled)[^>]*>)[^<]*(<\/button>)/,(m0,a1,d,a3)=>{ /* seçilmiş plan günü hansı olursa olsun, sifariş ən tez açıq günə düşür */
   return `<small class="s234why cm230keep" role="status">${ic('pin',14)} ${E(closedLine(i))} ${t('Səbətdə vaxtı özün seçəcəksən.')}</small>`+a1.replace('data-act="pv42day"','data-act="pv42day" data-s234="'+E(i.d)+'"')+E(forLbl(i.d))+a3;});
  h=planHas236(h);}
 if(sub==='mk'||sub==='kitchen'){h=ordLabels(h);
  /* Z2: hero «Şam yeməyi · İndi» → bağlı olanda banner + nə vaxt açılır */
  const m=h.match(/<section class="card b56lw on v92sl" data-slot="(\w+)"[\s\S]*?<\/section>/);/* (s234cl v92sl sinfi daşımır — baza üslubu «Bütün menyu»nu gizlədir) */
  if(m){const sl=m[1];const li=sl==='lunch'?todayInfo('lunch'):null;const pi=todayInfo(profKind());
   if(li&&li.closed&&li.d)h=h.replace(m[0],CL234(li,`<button class="btn sm" data-go="#lunchbox">${E(nextWord(li.d)===t('sabah')?t('Sabahkı naharı seç'):t('Naharı seç'))} · LançBox</button><button class="btn o sm" data-act="v61cat" data-v="menu">${t('Bütün menyu')}</button>`));
   else if(!li&&pi.closed&&pi.d)h=h.replace(m[0],CL234(pi,`<button class="btn sm" data-act="v61cat" data-v="menu">${E(nextWord(pi.d)===t('sabah')?t('Sabah üçün seç'):t('Menyudan seç'))}</button>`));}
  /* Z5: yuxarıda böyük «Bütün menyu» + kateqoriya çipləri */
  if(sub==='mk'&&h.indexOf('s234ch')<0){const j=h.search(/<section class="card b56lw[^"]*(v92sl|s234cl)/);const k=h.indexOf('<nav class="v61bar');const at=j>=0?j:k;if(at>=0)h=h.slice(0,at)+chips234()+h.slice(at);}}
 if(sub==='cart'){/* Z4: çatdırılma məlumatı = təklif olunan slotlar (bir mənbə) */
  h=h.replace(/07:00–08:30 \(tam gün, 2 ö[ğy]ün\), 12:00–16:00 \(yalnız nahar\)/,()=>cartLunch()?t('nahar')+' '+slotsTxt('lunch')+' '+t('(saatlıq aralıq)'):t('birdəfəlik sifariş')+' '+slotsTxt('del')+' '+t('(2 saatlıq aralıq, iş günləri)'));
  if(!(S().cart||[]).length&&h.indexOf('s234pd')<0){const pc=paidCard();if(pc){const i=h.indexOf('</header>');h=i>=0?h.slice(0,i+9)+pc+h.slice(i+9):pc+h;}}}
 return h;}
if(R.checkout){const oC=R.checkout;R.checkout=function(){const r=oC.apply(this,arguments);
 /* V3.1.234 · Z4: ödənişdən sonra «geri» — «Səbət boşdur» yox, «Sifariş verildi → Sifarişlərim» */
 if(r&&typeof r[1]==='string'&&!(S().cart||[]).length){const pc=paidCard();if(pc)return [r[0],`${M.back('#home','Bu gün')}${pc}`];}
 if(!r||typeof r[1]!=='string'||!(S().cart||[]).length)return r;let h=r[1];const w=when();const P=S().profile||{};const pk=P.fulfil!=='delivery';
 if(w){const rows=`<div class="row sp"><span>${pk?t('Hazır olur'):t('Çatdırılma vaxtı')}</span>${w.auto?`<button class="lnk" data-go="#nutrition-cart">${t('Vaxtı seç')} ›</button>`:`<b>${E(dayFull(w.d))} · ${E(w.s)}</b>`}</div>${pk?`<div class="row sp"><span>${t('Harada')}</span><span>${E(BR)}<br><small class="muted">${E(ADDR)}</small></span></div>`:''}`;
  const i=h.indexOf(`<div class="row sp"><span>${t('Əlaqə')}</span>`);const j=h.indexOf(`<div class="row sp"><b>${t('Cəmi')}</b>`);
  h=i>=0?h.slice(0,i)+rows+h.slice(i):j>=0?h.slice(0,j)+rows+h.slice(j):h;}
 h=h.replace(/(<span class="muted">)\s*(\[)?təsdiqlənməyib(\])?\s*(<\/span>)/,`$1${t('haqqı tezliklə')}$4`);
 return [r[0],h];};}

/* ═════ V3.1.234 · Z2 — LançBox: bu günün son vaxtından (15:30) sonra NÖVBƏTİ İŞ GÜNÜNƏ əvvəlcədən sifariş.
   Baza ekranı (app.html vLunch) bağlı olanda seçimləri söndürür — render-dən sonra sətirdə açılır; düymə «Sabah üçün sifariş et».
   Səbətdə gün həmin iş gününə qoyulur, saat SEÇİLMİR (istifadəçi özü təsdiqləyir). Allergiya yoxlaması baza qaydası ilə eynidir (dəyişmir). */
const ON222=!/[?&]s222=0\b/.test(location.search);
const lbPre=()=>{const i=todayInfo('lunch');return i.closed&&i.d?i:null;};
if(R.lunchbox){const oLb=R.lunchbox;R.lunchbox=function(){const r=oLb.apply(this,arguments);const i=lbPre();if(!i||!r||typeof r[1]!=='string')return r;let h=r[1];
 try{const K=M.KIT27;const u=(S().ui||{}).kit27||{};const BAD=ON222&&K&&K.alInfo&&K.cfgOf?K.alInfo(K.cfgOf(u)).bad.length:0;
  h=h.replace(/ disabled(?:="")? aria-disabled="true"( data-act="k27lb")/g,'$1');
  h=h.replace(/<p class="k27cl k27top" role="status">[\s\S]*?<\/p>/,`<p class="k27cl k27top s234lb cm230keep" role="status"><b>${t('Bu günün nahar qəbulu bağlıdır')}</b> (<span>${E(i.why)}</span>). <span>${t('İndi seçib')}</span> <b>${E(i.from.split(', '+t('nahar'))[0])}</b> <span>${t('üçün sifariş verə bilərsən — nahar')}</span> ${slotsTxt('lunch')}, <span>${t('saatı səbətdə özün seçəcəksən.')}</span></p>`);
  h=h.replace(/<p class="k27cl" role="status">[^<]*<\/p><button class="btn o full" data-act="k27add" aria-disabled="true">[^<]*<\/button>/,()=>BAD?`<button class="btn o full" data-act="k27add" aria-disabled="true">${t('Allergen var — səbətə əlavə olunmur')}</button>`:`<button class="btn full s234pre" data-act="k27add">${E(forLbl(i.d))}</button>`);}catch(e){console.error('s234lb',e);}
 return [r[0],h];};}
if(A.k27add){const oK=A.k27add;A.k27add=function(){const i=lbPre();const K=M.KIT27;if(!i||!K||!K.cfgOf||!K.idOf||!K.reg)return oK.apply(this,arguments);
 const u=ui().kit27=ui().kit27||{};const c=K.cfgOf(u);
 if(ON222&&K.alInfo){const ai=K.alInfo(c);if(ai.bad.length){M.toast(t('Profilindəki allergen bu yığımdadır')+': '+ai.bad.map(x=>t(x[0])).join(', ')+' — '+t('dəyiş'));return;}}
 const id=K.idOf(c);const st=S().kit27=S().kit27||{cfg:{}};st.cfg=st.cfg||{};st.cfg[id]=c;K.reg(id,c);
 M.upd(()=>{M.addCart(id,u.q||1);u.q=1;ui().s231w={d:i.d,s:null,auto:true};},null);
 M.toast(`LançBox ${t('səbətdə')} — ${i.from.split(', '+t('nahar'))[0]} ${t('üçün')}. ${t('Nahar')} ${slotsTxt('lunch')}: ${t('saatı səbətdə seç.')}`);};}

/* ═════ F4 · Plan → səbət */
/* V3.1.232 · X1: düymənin data-k açarı ŞABLON indeksidir (d:i), göstərmə sırası deyil — yemək açarla tapılır (əvvəl dayMeals()[i] → səhv yemək). */
const mealAt=k=>{try{const [d,i]=String(k||'').split(':');let m=M.mealOf?M.mealOf(+d,+i):null;if(m&&m.key===k){const L=M.dayMeals(+d)||[];return L.find(x=>x&&x.key===k)||m;}
 return (M.dayMeals(+d)||[]).find(x=>x&&x.key===k)||null;}catch(e){return null;}};
/* X19: yazılış normallaşdırması (Sirnik = Sırnik, Teryaki = Teriyaki) */
const NSTOP=new Set(['bowl','ile','ve','sous','sousu','sousda','souslu','salati','salat','porsiya','dilim','eded','qr','gr','kq','kahi','cito','p&e','pe','yemek','1','2','3']);
const nrm=x=>fold(x).replace(/teryaki/g,'teriyaki').replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
const stem=w=>w.replace(/(lari|leri|lar|ler|lu|li|si|da|de|nin|in|u|i)$/,'').replace(/(lu|li)$/,'');
const toks=x=>[...new Set(nrm(x).split(' ').filter(w=>w.length>=3&&!NSTOP.has(w)).map(stem).filter(w=>w.length>=3&&!NSTOP.has(w)))];
const sameName=(a,b)=>!!a&&!!b&&nrm(a)===nrm(b);
/* X19: protein kateqoriyası — balıq→balıq, toyuq→toyuq, ət→ət, bitki→bitki */
const PCAT=[['fish',/(baliq|salmon|forel|tuna|krevet|deniz|qizilbaliq|skumbriya|sardina)/],['poultry',/(toyuq|chicken|hindusk|cuce)/],['meat',/(\bmal\b|dana|\bet\b|\beti\b|can eti|quzu|beef|kotlet|kabab|pelmen|qiyme)/],['veg',/(falafel|noxud|merci|humus|tofu|gobelek|lobya)/]];
const catOf=x=>{const f=' '+fold(x)+' ';for(const [k,rx] of PCAT)if(rx.test(f))return k;return '';};
const itemText=it=>(it.n||'')+' '+(Array.isArray(it.ing)?it.ing.map(z=>Array.isArray(z)?z[0]:z).join(' '):String(it.ing||''));
const mealCat=m=>{const c=catOf(m.dish);if(c)return c;try{const r=(window.V3REC||{})[m.dish];if(r&&r.ing){const L=r.ing.slice().sort((a,b)=>(b[1]||0)-(a[1]||0));for(const z of L){const k=catOf(z[0]);if(k)return k;}}}catch(e){}return '';};
const itemCat=it=>catOf(it.n)||catOf(itemText(it));
const CAL=()=>(window.MYKAHI_V2||{}).calc||{};
const okIt=it=>{try{const C=CAL();return C.okFor?C.okFor(it,S().profile||{}):true;}catch(e){return true;}};
const ITEMS=()=>M.ITEMS||Object.values(M.BYID||{});
const SLOTC=sl=>((CAL().SLOTCAT||{})[sl])||[];
function nameMatch(m){const dt=toks(m.dish);if(!dt.length)return null;const cats=SLOTC(m.slot);let best=null,bs=0;
 ITEMS().forEach(it=>{if(!it||!it.n||(cats.length&&!cats.includes(it.c))||!okIt(it))return;const r=(it.kcal||0)/Math.max(1,m.kcal||1);if(r<0.6||r>1.6)return;
  let sc;if(sameName(it.n,m.dish))sc=100;else{const it2=toks(it.n);const sh=dt.filter(w=>it2.includes(w)).length;if(sh<2&&!(sh===1&&dt.length===1&&it2.length===1))return;sc=sh*10-Math.abs(1-r)*5+(/\bbowl\b/.test(nrm(m.dish))&&/\bbowl\b/.test(nrm(it.n))?5:0);}
  if(sc>bs){bs=sc;best=it;}});return best;}
function protSub(m,cur){const mc=mealCat(m);if(!mc||!cur||itemCat(cur)===mc)return null;const cats=SLOTC(m.slot);
 for(const tol of [0.25,0.4,0.6]){const L=ITEMS().filter(it=>it&&(!cats.length||cats.includes(it.c))&&okIt(it)&&itemCat(it)===mc&&Math.abs((it.kcal||0)-m.kcal)<=m.kcal*tol)
  .sort((a,b)=>Math.abs(a.kcal-m.kcal)-Math.abs(b.kcal-m.kcal));if(L.length)return L[0];}return null;}
/* M.kahiOf sarğısı: (1) adı eyni/oxşar KAHI yeməyi varsa — «dəqiq» (Teriyaki, Sırnik, Qızıl balıq bowl); (2) oxşar əvəz protein kateqoriyasını saxlayır. Nəticə keşlənir. */
if(M.kahiOf){const oK=M.kahiOf;let ck='',KC=new Map();
 M.kahiOf=function(m){const r=oK.apply(this,arguments);try{if(!m||m.kahiOnly||(r&&r.type==='exact'))return r;let rr=null;try{rr=(window.V3REC||{})[m.dish];}catch(e){}if(rr&&rr.fruit&&!m.mid)return r;
  const P=S().profile||{};const sig=JSON.stringify([P.allergies,P.diet,P.dislikes]);if(sig!==ck){ck=sig;KC=new Map();}
  const key=m.dish+'|'+m.slot+'|'+m.kcal+'|'+(r&&r.item?r.item.id:'');if(KC.has(key)){const c=KC.get(key);return c===0?r:c;}
  let out=0;const nm=nameMatch(m);if(nm)out={type:'exact',item:nm,s232:'name'};else if(r&&r.item){const ps=protSub(m,r.item);if(ps)out={type:'similar',item:ps,s232:'prot'};}
  KC.set(key,out);return out===0?r:out;}catch(e){return r;}};}
/* X18: plandakı porsiya (×1,33) səbətə keçmir — KAHI standart porsiya bişirir; izah toast-da və səbətdə */
const porOf=m=>m&&(m.autoP||m.portion)?(m.autoP||m.portion):0;
const fx=n=>String(Math.round(n*100)/100).replace('.',',');
/* V3.1.233 · Y8: hər yemək öz plan sətrinin rəqəmini saxlayır (eyni KAHI yeməyi iki plan yeməyinə uyğundursa, ikisi də ayrıca); «×q = kkal» düsturu
   KAHI porsiyasına tətbiq olunmur (plan kkal-ı resept bazasındandır) — ona görə yalnız iki rəqəm yan-yana göstərilir. */
function porNote(m,it){const q=porOf(m);if(!q||!it)return '';const P=ui().s232por=ui().s232por||{};let e=P[it.id];if(!e||!e.by)e=P[it.id]={by:{}};e.by[m.dish]={plan:m.kcal,q};e.std=it.kcal;save();
 return ` · ${t('KAHI porsiyası')}: ${it.kcal} ${t('kkal')} · ${t('planında')}: ${m.kcal} ${t('kkal')}`;}
const porRows=e=>e&&e.by?Object.keys(e.by).map(d=>({dish:d,plan:e.by[d].plan,q:e.by[d].q})):e?[{dish:e.dish,plan:e.plan,q:e.q}]:[];
function porCard(){const P=ui().s232por||{};const C=S().cart||[];const L=C.filter(c=>P[c.id]).map(c=>({c,p:P[c.id],it:(M.BYID||{})[c.id]||{}}));if(!L.length)return '';
 return `<section class="card s232por cm230keep"><b class="h2">${t('Porsiya haqqında')}</b><small class="muted">${t('Planında bəzi yeməklərin porsiyası günün hədəfinə görə dəyişdirilib. KAHI hər yeməyi standart porsiyada bişirir — səbətə standart porsiya düşür.')}</small>
 ${L.map(x=>`<div class="s231it"><b>${E(x.it.n||'')}</b><small>${t('KAHI porsiyası')}: ${x.it.kcal} ${t('kkal')}</small>${porRows(x.p).map(r=>`<small>${sameName(r.dish,x.it.n)?t('Planında'):t('Planında')+' «'+E(r.dish||'')+'»'}: ${r.plan} ${t('kkal')}${r.plan>x.it.kcal?' — '+t('fərqi ara öyünlə tamamlaya bilərsən'):''}</small>`).join('')}</div>`).join('')}</section>`;}
const isSame=(m,it,kp)=>!!m&&!!it&&((kp&&kp.type==='exact'&&kp.item&&kp.item.id===it.id)||sameName(it.n,m.dish));
/* X1: «Səbətə at» — toxunulan sətrin öz yeməyi; dəqiq uyğunluqda pəncərə açılmır; əvəzləmədə «Bağla» da var.
   Baza hərəkəti (app.html A.buy) burada təkrarlanır: customer-mode-un buy sarğısı köhnə indekslə səhv toast yazırdı. */
if(A.buy){const oB=A.buy;A.buy=function(a){const k=a&&a.dataset&&a.dataset.k,id=a&&a.dataset&&a.dataset.id;const m=mealAt(k);const it=(M.BYID||{})[id];
 if(!it||!M.addCart||!M.upd)return oB.apply(this,arguments);
 const doAdd=()=>{const pn=porNote(m,it);M.upd(()=>{M.addCart(id,1);if(k){S().choice=S().choice||{};S().choice[k]='kahi';}},null);M.toast(`${it.n} — ${t('səbətə əlavə olundu')}${pn}${closedSfx()}`);};
 let kp=null;try{kp=m?M.kahiOf(m):null;}catch(e){}
 if(!m||isSame(m,it,kp)||(a.dataset&&a.dataset.s231ok)){doAdd();return;}
 sheet(`<b class="h2">${t('KAHI menyusunda eyni yemək yoxdur')}</b><p>${t('Planındakı')} «${E(m.dish)}» ${t('yerinə KAHI-da oxşarı var')}:</p>
  <div class="s231it"><b>${E(it.n)}</b><small>${it.kcal} ${t('kkal')} · ${money(it.p)}${m.kcal?` · ${t('planda')} ${m.kcal} ${t('kkal')}`:''}</small></div>`,
  [[t('Qəbul et — səbətə at'),()=>{doAdd();},'pri'],[t('Bu yeməyi keç'),()=>{M.toast(t('Keçildi — səbətə heç nə əlavə olunmadı'));},'o'],[t('Bağla'),null,'o']]);};}
function dayItems(d){const out=[];(M.dayMeals(d)||[]).forEach((m,i)=>{let kp=null;try{kp=M.kahiOf(m);}catch(e){}if(kp&&kp.item)out.push({m,key:m.key||d+':'+i,it:kp.item,ex:kp.type==='exact'||sameName(kp.item.n,m.dish)});});return out;}
/* V3.1.235 · V3: sifariş pəncərəsində kkal fərqi — KAHI standart porsiyası plan rəqəmindən fərqlənə bilər (səbətdəki izahla eyni) */
const kcPlan=x=>{const p=+(x&&x.m&&x.m.kcal)||0,k=+(x&&x.it&&x.it.kcal)||0;return p&&Math.abs(p-k)>=10?` (${t('planında')} ${p} ${t('kkal')})`:'';};
function kcSum(L,html){const k=L.reduce((a,x)=>a+(+x.it.kcal||0),0),p=L.reduce((a,x)=>a+(+(x.m&&x.m.kcal)||0),0);if(!k||!p)return '';const d=p-k;
 const tx=Math.abs(d)<10?t('KAHI porsiyaları planınla eynidir'):d>0?`${t('KAHI porsiyaları planından')} ${d} ${t('kkal az')} — ${t('fərqi ara öyünlə tamamlaya bilərsən')}`:`${t('KAHI porsiyaları planından')} ${-d} ${t('kkal çox')} — ${t('KAHI standart porsiyada bişirir')}`;
 return html?`<p class="s235kc cm230keep" role="note">${t('Cəmi')}: <b>${k} ${t('kkal')}</b> · ${t('planında')}: ${p} ${t('kkal')}<br>${E(tx)}.</p>`:` · ${k} ${t('kkal')} (${t('planında')} ${p})`;}
function putDay(sel){const need={};sel.forEach(x=>{need[x.it.id]=(need[x.it.id]||0)+1;});let added=0;
 M.upd(()=>{const C=S().cart=S().cart||[];Object.keys(need).forEach(id=>{const c=C.find(y=>y.id===id);if(c){if(c.q<need[id]){added+=need[id]-c.q;c.q=need[id];}}else{C.push({id,q:need[id]});added+=need[id];}});
  S().choice=S().choice||{};sel.forEach(x=>{S().choice[x.key]='kahi';});},null);sel.forEach(x=>porNote(x.m,x.it));
 M.toast((added?`${sel.length} ${t('yemək səbətdə')} — ${t('yenidən toxunsan ikiqat olmur')}`:t('Bu günün yeməkləri artıq səbətdədir — miqdar dəyişmədi'))+closedSfx());M.go('#nutrition-cart');}
/* V3.1.234 · Z2: səbətə əlavədə «bu gün bağlıdır» elə toast-da deyilir */
function closedSfx(kind){try{const i=todayInfo(kind);if(!i.closed||!i.d)return '';return ` · ${t('Bu gün qəbul bağlıdır')} (${i.why}) — ${t('ən tezi')} ${i.from}`;}catch(e){return '';}}
if(A.add){const oAd=A.add;A.add=function(){const n0=(M.cartCount&&M.cartCount())||0;const r=oAd.apply(this,arguments);
 try{const n1=(M.cartCount&&M.cartCount())||0;const sx=n1>n0?closedSfx():'';const el=TO();if(sx&&el&&el.classList.contains('on')&&(el.textContent||'').indexOf(t('Bu gün qəbul bağlıdır'))<0)M.toast((el.textContent||'').trim()+sx);}catch(e){}return r;};}
if(A.pv42day){A.pv42day=function(a,v){const d=+v||M.todayDow();const L=dayItems(d);if(!L.length){M.toast(t('Sifarişə hazır öyün yoxdur'));return;}
 const subs=L.filter(x=>!x.ex);if(!subs.length){putDay(L);return;}
 const rows=L.map((x,i)=>x.ex?`<div class="s231it"><b>${E(x.it.n)}</b><small>${E(t(x.m.slot||''))} · ${x.it.kcal} ${t('kkal')}${kcPlan(x)}</small></div>`
  :`<button type="button" class="s231tg" data-i="${i}" aria-pressed="true"><span class="bx">${ic('check',14)}</span><span class="tx"><b>${E(x.it.n)}</b><small>${t('Planda')}: «${E(x.m.dish)}» — ${t('KAHI-da yoxdur, bu oxşarıdır')} · ${x.it.kcal} ${t('kkal')}${kcPlan(x)}</small></span></button>`).join('');
 const w=sheet(`<b class="h2">${t('Bu günün yeməklərini səbətə at')}</b><p>${t('Bəzi yeməklər KAHI menyusunda eyni adla yoxdur. Oxşarını qəbul et və ya işarəni götürüb keç.')}</p>${rows}${kcSum(L,true)}`,
  [[t('Seçilənləri səbətə at'),sh=>{const sel=L.filter((x,i)=>{if(x.ex)return true;const b=sh.querySelector(`.s231tg[data-i="${i}"]`);return b&&b.getAttribute('aria-pressed')==='true';});
   if(!sel.length){M.toast(t('Heç nə seçilməyib'));return;}putDay(sel);},'pri'],[t('Bağla'),null,'o']]);
 w.querySelectorAll('.s231tg').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();const on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',String(on));b.querySelector('.bx').innerHTML=on?ic('check',14):'';}));};}

/* ═════ F10 · Abunə */
const S11=()=>M.S11||{};
const trial=()=>(S().sub||{}).days===5;
function subDays(){const s=S().sub||{};const f=S11();if(!s.start||!f.nextDel||!f.endKey)return '';let k=f.nextDel();const out=[];const sk=s.skips||[];
 for(let i=0;i<40&&out.length<5;i++){if(wdk(k)&&k>=s.start){const end=f.endKey();if(end&&k>end&&!sk.includes(k))break;out.push(k);}k=add(k,1);}
 if(!out.length)return '';const pk=s.fulfil==='pickup';
 const endL=(()=>{if(!N250)return '';let e='';try{e=f.endKey();}catch(x){}return e?`<small class="muted">${t('Abunənin son günü')}: <b>${E(dayFull(e))}</b></small>`:'';})(); /* V3.1.250 BL-10 */
 /* V3.1.232 · X13: fasilədə «Bu günü burax» gizlidir — əvəzində fasilənin sonu */
 if(s.status==='paused')return `<section class="card s231days cm230keep" id="s231days"><b class="h2">${t('Abunə fasilədədir')}</b><small class="muted">${s.pauseUntil?t('Fasilə')+' '+E(dayFull(s.pauseUntil))+' '+t('tarixinədək — həmin gün abunə özü davam edir.'):t('Fasilə sən «Davam etdir» seçənədək (ən çox 90 gün).')} ${t('Ödənilmiş günlər itmir — abunənin sonuna əlavə olunur.')}</small>${endL}<div class="s231row"><button class="btn sm" data-act="subpause">${t('İndi davam etdir')}</button></div></section>`;
 return `<section class="card s231days cm230keep" id="s231days"><b class="h2">${t('Gələn günlər')}</b><small class="muted">${t('Günü buraxsan, ödənilmiş gün itmir — abunə 1 iş günü uzanır. Son vaxt: bir gün əvvəl 14:00.')}</small>${endL}${s.status==='paused'?`<small class="muted">${t('Abunə fasilədədir — fasilə bitəndə bu günlər yenidən başlayır.')}</small>`:''}
 <div class="list">${out.map(k=>{const skip=sk.includes(k);let cl=false;try{cl=f.closed(k);}catch(e){}
  return `<div class="li${skip?' sk':''}"><span class="t"><b>${E(dayFull(k))}</b><small>${skip?t('buraxılır'):pk?t('götürmə')+' · '+BR:t('çatdırılma')+(s.slot?' · '+E(s.slot):'')}${cl&&!skip?' · '+t('dəyişmək üçün son vaxt keçib'):''}</small>${cl?'':`<small>${t('son vaxt')}: ${E(dayLbl(add(k,-1),true))}, ${hh2(cutH())}</small>`}</span>
  ${cl?'':`<button class="btn ${skip?'':'o '}sm" data-act="s231skip" data-v="${k}" aria-label="${E(dayFull(k))} — ${E(skip?t('Geri qaytar'):t('Günü burax'))}">${skip?t('Geri qaytar'):t('Günü burax')}</button>`}</div>`;}).join('')}</div></section>`;}
const cutH=()=>owGet('cutoff.hour')||14; /* V3.1.233 · Y8: «Bu günü burax» «Sabah» sətrində çaşdırırdı → «Günü burax» + hər gün üçün son vaxt */
A.s231skip=(a,v)=>{const s=S().sub||{};const f=S11();try{if(f.closed&&f.closed(v)){M.toast(t('Bu gün üçün son vaxt keçib'));return;}}catch(e){}
 const L=s.skips=s.skips||[];const i=L.indexOf(v);if(i>=0)L.splice(i,1);else L.push(v);L.sort();save();M.render(true);
 M.toast(i>=0?fmtD(v)+' — '+t('geri qaytarıldı'):fmtD(v)+' '+t('buraxılır — abunə 1 iş günü uzandı'));};
A.s231skipgo=()=>{const e=document.getElementById('s231days');if(e){e.scrollIntoView({behavior:'smooth',block:'start'});}else M.go('#sub-active');};
if(A.subpause){const oPa=A.subpause;A.subpause=function(){const s=S().sub||{};if(trial()&&s.status!=='paused'){M.toast(t('Sınaq həftəsində fasilə yoxdur — istədiyin günü burax'));A.s231skipgo();return;}
 /* V3.1.232 · X13: fasilə müddəti soruşulur; davam etdirəndə müddət silinir */
 /* V3.1.250 (audit BL-04): fasilə günləri s.skips-ə yazılır → bitmə tarixi həqiqətən uzanır (ekrandakı vəd: «ödənilmiş günlər itmir»). ?s250=0 — köhnə */
 const pDays=(a,b)=>{const out=[];let k=add(a,1);for(let i=0;i<200&&k<b;i++){if(wdk(k)&&(!s.start||k>=s.start))out.push(k);k=add(k,1);}return out;};
 const addSk=L=>{s.skips=s.skips||[];L.forEach(k=>{if(!s.skips.includes(k))s.skips.push(k);});s.skips.sort();};
 if(s.status==='paused'){if(N250){if(s.pauseSkips){const T=T0();s.skips=(s.skips||[]).filter(k=>!(s.pauseSkips.includes(k)&&k>=T));}else if(s.pauseAt){addSk(pDays(s.pauseAt,T0()));}delete s.pauseSkips;}delete s.pauseUntil;delete s.pauseAt;return oPa.apply(this,arguments);}
 const self=this,args=arguments;const go=n=>{s.pauseAt=T0();if(n){let k=s.start&&s.start>T0()?add(s.start,-1):T0(); /* V3.1.233 · Y8: abunə hələ başlamayıbsa fasilə başlanğıcdan sayılır */let c=0;for(let i=0;i<60&&c<n;i++){k=add(k,1);if(dow(k)<=5)c++;}for(let i=0;i<7;i++){k=add(k,1);if(dow(k)<=5)break;} /* V3.1.233: davam günü — n-ci fasilə günündən SONRAKI iş günü (əvvəl n-ci gün özü idi → n−1 gün) */s.pauseUntil=k;if(N250){const L=pDays(s.pauseAt,k);addSk(L);s.pauseSkips=L;}}else delete s.pauseUntil;save();oPa.apply(self,args);};
 sheet(`<b class="h2">${t('Nə qədər fasilə verək?')}</b><p>${t('Fasilədə yemək hazırlanmır. Ödənilmiş günlər itmir — abunənin sonuna əlavə olunur.')}</p>`,
  [[t('1 həftə (5 iş günü)'),()=>go(5),'pri'],[t('2 həftə (10 iş günü)'),()=>go(10),'o'],[t('Mən davam etdirənədək (ən çox 90 gün)'),()=>go(0),'o'],[t('Bağla'),null,'o']]);};}
if(A.subcancel){const oCa=A.subcancel;A.subcancel=function(){const s=S().sub||{};const f=S11();let tot=null,left=0;
 try{tot=f.total?f.total():null;}catch(e){}
 try{let k=f.nextDel();const end=f.endKey();const sk=s.skips||[];for(let i=0;i<60&&end&&k<=end;i++){if(wdk(k)&&k>=s.start&&!sk.includes(k)&&!f.closed(k))left++;k=add(k,1);}}catch(e){}
 const N=s.days||20;
 /* V3.1.232 · X6: geri qaytarma ÖDƏNƏN məbləğdən (ilk ay −10% və s. çıxılıb), siyahı qiymətindən yox */
 let paid=null;try{const p=(S().ui||{}).pay48||{};if(p.st==='ok'&&+p.amt>0)paid=+p.amt;else if(tot!=null&&isFinite(tot))paid=Math.max(0,tot-((s.disc&&+s.disc.amt)||0));}catch(e){}
 const back=paid!=null&&isFinite(paid)?Math.round(paid/N*left*100)/100:null;
 sheet(`<b class="h2">${t('Abunəni ləğv etmək istəyirsən?')}</b>
  <div class="s231it"><b>${E(t(KN[s.kind||'full']||''))} · ${N===5?t('Sınaq həftəsi'):t('Aylıq')}</b><small>${paid!=null?`${t('Ödənilib')}: ${money(paid)} · `:''}${t('Qalan')} ${left} ${t('iş günü')}${back!=null?` · ${t('geri qaytarılacaq')}: ~${money(back)}`:''}</small></div>
  <p>${t('Ləğv cərimə yoxdur. Qalan günlərin dəyəri 7 iş günü ərzində karta qaytarılır; son vaxtı keçmiş gün (mətbəx hazırlayır) qaytarılmır.')} ${t('Maketdə real ödəniş yoxdur.')}</p>
  ${s.status==='paused'?`<p>${t('Abunən hazırda fasilədədir — fasilədə günlər onsuz da itmir. Ləğv etsən, qalan günlərin dəyəri qaytarılır və abunə bağlanır.')}</p>`:N!==5?`<p>${t('Ara vermək istəyirsənsə, ləğv əvəzinə «Fasilə ver» seç — günlər itmir.')}</p>`:`<p>${t('Bir neçə gün yemək istəmirsənsə, ləğv əvəzinə «Günü burax» seç.')}</p>`}`,
  [[t('Abunəni ləğv et'),()=>{const self=this;const snap=JSON.parse(JSON.stringify(s));
   const H2=S().s232subs=S().s232subs||[];H2.unshift({kind:snap.kind||'full',days:N,start:snap.start,fulfil:snap.fulfil,prog:snap.prog,at:T0(),paid,left,back});save();
   oCa.call(self);oCa.call(self);M.go('#sub-cancelled');},'danger'],[t('Xeyr, saxla'),null,'o']]);};}
/* V3.1.232 · X13: ləğvdən sonra təsdiq ekranı (satış səhifəsi yox) */
function cancelledHTML(){const x=(S().s232subs||[])[0];if(!x)return null;
 return `${M.back('#home','Bu gün')}<section class="card center cm230keep"><span class="ic big">${ic('check',28)}</span><h1 class="h1">${t('Abunə ləğv edildi')}</h1>
 <dl class="s231kv"><dt>${t('Abunə')}</dt><dd>${E(t(KN[x.kind]||''))} · ${x.days===5?t('Sınaq həftəsi'):t('Aylıq')}</dd><dt>${t('Ləğv tarixi')}</dt><dd>${E(fmtD(x.at))}</dd>
 ${x.paid!=null?`<dt>${t('Ödənilib')}</dt><dd>${money(x.paid)}</dd>`:''}<dt>${t('Qalan iş günü')}</dt><dd>${x.left}</dd>${x.back!=null?`<dt>${t('Geri qaytarılacaq')}</dt><dd>~${money(x.back)}</dd>`:''}</dl>
 <p class="lead" style="margin-top:10px">${t('Qalan günlərin dəyəri 7 iş günü ərzində ödədiyin karta qaytarılır. Maketdə real ödəniş yoxdur.')}</p>
 <div class="s231row"><button class="btn" data-go="#profile-orders">${t('Sifarişlərim və tarixçə')}</button><button class="btn o" data-go="#home">${t('Bu günə qayıt')}</button></div></section>
 ${ctCard('Sualın var?','Ləğv və geri ödəniş barədə KAHI ilə əlaqə saxla.')}`;}
/* Nahar keçidi (səbətdəki «Nahar abunəsi … Bax») — Nahar paketi öncədən seçilir */
if(A.v61cog){const oCg=A.v61cog;A.v61cog=function(){try{const u=ui();u.v61cx=Date.now();u.subd=u.subd||{};u.subd.prog=u.subd.prog||'std';u.subd.kind='lunch';save();M.go('#sub-start');return;}catch(e){}return oCg.apply(this,arguments);};}
const PAUSE_RULE_OLD='Fasilə istənilən vaxt — ödənilmiş günlər itmir, abunənin sonuna əlavə olunur.';
const PAUSE_RULE='Fasilə — aylıq abunədə istənilən vaxt: ödənilmiş günlər itmir, sona əlavə olunur. Sınaq həftəsində fasilə yoxdur — istədiyin günü burax.';
if(R.sub){const oS=R.sub;R.sub=function(b){if(b==='cancelled'){const c=cancelledHTML();if(c)return ['nutrition',c];}
 {const s0=S().sub||{};if(s0.status==='paused'&&s0.pauseUntil&&T0()>=s0.pauseUntil){s0.status='active';delete s0.pauseUntil;delete s0.pauseAt;delete s0.pauseSkips;save();}}
 /* V3.1.233 · Y8: nahar abunəsi kuryerlə — 12:00–14:00 yarımsaatlıq pəncərələr (səhər 07:00–10:00 yox); render-dən ƏVVƏL seçim düzəldilir */
 if(b==='delivery'){try{const ud=ui().subd;if(ud){const lu=ud.kind==='lunch';const isL=LSLOT.includes(ud.slot);if(lu&&!isL){ud.s233sl=ud.slot;ud.slot=LSLOT[0];save();}else if(!lu&&isL){ud.slot=ud.s233sl&&!LSLOT.includes(ud.s233sl)?ud.s233sl:'07:00–07:30';save();}}}catch(e){}}
 const r=oS.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;let h=r[1];const s=S().sub||{};
 /* V3.1.232 · X13: götürmədə «çatdırılma daxil» yox */
 {const ud=(S().ui||{}).subd||{};const pk=b==='active'?s.fulfil==='pickup':(ud.ful||'')==='pickup';if(pk)h=h.split(t('çatdırılma daxil')).join(t('götürmə pulsuz'));}
 h=h.split(t(PAUSE_RULE_OLD)).join(t(PAUSE_RULE));
 /* paket adları: «Başla/Aktiv» → nə daxil olduğu */
 h=h.replace(/(<button[^>]*data-act="entry" data-v="lunch"[^>]*>[\s\S]{0,160}?<b[^>]*>)Başla(<\/b>)/,'$1'+t('Nahar')+'$2').replace(/(<button[^>]*data-act="entry" data-v="two"[^>]*>[\s\S]{0,200}?<b[^>]*>)Aktiv(<\/b>)/,'$1'+t('2 öyün')+'$2');
 if(b==='delivery'){/* V3.1.232 · X12: filial kartında ünvan; səbətdə yazılan telefon buraya da düşür */
  h=h.replace(/(data-act="sloc" data-v="([^"]+)"[\s\S]*?<small class="muted">)Ünvan\s*<span class="tbd"[^>]*>[^<]*<\/span>/g,(m0,a1,v)=>a1+(v==='28 May'?E(ADDR)+' · '+t(HOURS):t('Ünvan dəqiqləşdirilir — zəng et')+': '+E(phTxt())));
  const ph=dg((S().ui||{}).s232ph||((S().ui||{}).ck42||{}).ph||(S().ui||{}).ckph||'').replace(/^994/,'');
  if(ph.length===9)h=h.replace(/(<input id="sd46tel"[^>]*value=")(")/,(m0,a1,a2)=>a1+E(ph.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4'))+a2);}
 if(b==='delivery'&&h.indexOf(t('Hansı filialdan'))>=0){
  h=h.split(t('Kuryer çatdıranda bu nömrə ilə əlaqə saxlayır.')).join(t('Yeməklər hazır olanda bu nömrəyə bildiriş gəlir.')).split(t('SMS kodu tələb olunmur — nömrə kuryer və sifariş bildirişləri üçündür.')).join(t('SMS kodu tələb olunmur — nömrə sifariş bildirişləri üçündür.'));}
 if(b==='pay'&&/Götürmə · /.test(h))h=h.split(t('çatdırılma daxil')).join(t('götürmə pulsuz'));
 /* V3.1.233 · Y8: «Dost kodun var?» endirim sətrinin üstündə çaşdırırdı — cəmdən sonra, kartın sonuna */
 if(b==='pay'&&h.indexOf('s233rf')<0){const m=h.match(/<div class="rf48">[\s\S]*?<\/small><\/div>/);if(m){const i=h.indexOf(m[0]);const j=h.indexOf('</section>',i+m[0].length);if(j>0)h=h.slice(0,i)+h.slice(i+m[0].length,j)+m[0].replace('class="rf48"','class="rf48 s233rf" style="margin-top:10px"')+h.slice(j);}}
 /* V3.1.233 · Y5/Y8: nahar paketində «gündə = bir öyün» — eyni 11,25 ₼ üç dəfə yox; birdəfəlik LançBox ilə müqayisə */
 if(b==='start'||b==='pay'){if(/Gündə · 1 öyün/.test(h)){h=h.replace(/<div class="row sp v219pd"><span[^>]*>Bir öyün<\/span><b[^>]*>[^<]*<\/b><\/div>/,'').replace(/<small class="muted v149off"[^>]*>gündə [^<]*<\/small>/,'');}
  const ud=(S().ui||{}).subd||{};if(b==='start'&&(ud.kind||'')==='lunch'&&h.indexOf('s233cmp')<0){const c=cmpLine();if(c)h=h.replace(/(<div class="row sp v219pd"><span[^>]*>Gündə · 1 öyün<\/span><b[^>]*>[^<]*<\/b><\/div>)/,'$1'+`<small class="s233cmp cm230keep">${E(c)}</small>`);}}
 if(b==='delivery'&&((S().ui||{}).subd||{}).kind==='lunch'){const sl=((S().ui||{}).subd||{}).slot;
  h=h.replace(/<section class="card"><b[^>]*>Gündəlik çatdırılma vaxtı<\/b>[\s\S]*?<\/section>/,`<section class="card cm230keep" data-s191="1"><b>${t('Nahar çatdırılma vaxtı')}</b><div class="chips wrap">${LSLOT.map(x=>`<button class="chip" data-act="sslot" data-v="${x}" aria-pressed="${x===sl}">${x}</button>`).join('')}</div><small class="muted">${t('Nahar seçdiyin saat ərzində gəlir')} (${t('iş günləri')} ${slotsTxt('lunch')}).</small></section>`);}
 if(b==='paid'){h=h.replace(t('Ödəniş uğurlu oldu'),t('Abunə başladı')).replace(t('Abunən aktivdir. Qəbz SMS və bildiriş kimi göndərildi.'),t('Abunən aktivdir. Maketdə ödəniş alınmır — qəbz və SMS göndərilmir.'))
  .replace(`<dt>${t('Ödənildi')}</dt>`,`<dt>${t('Məbləğ')}</dt>`).replace(/<dt>Kart<\/dt><dd>[^<]*<\/dd>/,'').replace(/<dt>Qəbz<\/dt><dd>[^<]*<\/dd>/,'');}
 if(s.fulfil==='pickup'&&(b==='paid'||b==='active')){
  h=h.replace(/(Növbəti )çatdırılma(<\/span><b>[^<]*?)( · \d\d:\d\d–\d\d:\d\d)?(<\/b>)/g,(m0,a1,a2,a3,a4)=>a1+t('götürmə')+a2+' · '+t('08:00–19:00 arası')+a4)
   .split(t('Növbəti çatdırılma və ödəniş')).join(t('Növbəti götürmə və ödəniş')).split(t('Növbəti çatdırılma')).join(t('Növbəti götürmə'))
   .split(t('İlk çatdırılma')).join(t('İlk götürmə')).split(t('son vaxt çatdırılmadan əvvəlki gün')).join(t('son vaxt götürmədən əvvəlki gün'));}
 if(b==='active'&&s.status&&s.status!=='none'){
  if(trial()&&s.status!=='paused')h=h.replace(/data-act="subpause"/g,'data-act="s231skipgo"').replace(/(data-act="s231skipgo"[^>]*>(?:\s*<[^>]+>)*?\s*)Fasilə ver/g,'$1'+t('Günü burax'));
  h=h.replace(/(<[^>]*data-act="subcancel"[^>]*>[\s\S]{0,400}?)iki dəfə toxunmaqla təsdiq/,'$1'+t('təsdiq pəncərəsi açılır'));
  /* V3.1.233 · Y8: fasilədə iki «davam» düyməsi qarışırdı — biri fasiləni bitirir, digəri dəyişiklik formasının növbəti addımıdır */
  if(s.status==='paused')h=h.replace(/(<button[^>]*data-act="subpause"[^>]*>(?:\s*<svg[\s\S]*?<\/svg>)?\s*)Davam et(\s*<\/button>)/,'$1'+t('Fasiləni bitir — yeməklər davam etsin')+'$2');
  h=h.replace(/(<button[^>]*data-act="subnext1"[^>]*>(?:\s*<svg[\s\S]*?<\/svg>)?\s*)Dəyişikliyi davam et(\s*<\/button>)/,'$1'+t('Növbəti addım: alma üsulu')+'$2');
  let dc=subDays();if(dc&&s.status==='paused'&&/data-act="subpause"/.test(h))dc=dc.replace(/<div class="s231row"><button class="btn sm" data-act="subpause">[^<]*<\/button><\/div>/,''); /* V3.1.233 · Y8: iki «davam» düyməsi yox */
  if(dc){const i=h.indexOf('<section class="v118"');const j=i>=0?h.indexOf('</section>',i):-1;
   h=j>=0?h.slice(0,j+10)+dc+h.slice(j+10):h.replace(/(<\/header>)/,'$1'+dc);}
  /* V3.1.232 · X13: bütün redaktə forması «Abunəni dəyiş» arxasında (bağlı) */
  {const i=h.indexOf('<h2 class="v118ch">');if(i>=0){let j=h.indexOf('<section class="v105rs"',i);if(j<0)j=h.length;const inner=h.slice(i,j).replace(/<h2 class="v118ch">[^<]*<\/h2>/,'');
   h=h.slice(0,i)+`<details class="card s232ed cm230keep"${ui().s232ed?' open':''}><summary><b class="h2">${t('Abunəni dəyiş')}</b><small class="muted">${t('paket, müddət, format, başlama tarixi')}</small></summary>${inner}</details>`+h.slice(j);}}}
 return [r[0],h];};}

/* ═════ F1 · AI cavabı və kataloq axtarışı */
const CTQ=/(zeng|elaqe|telefon|whats ?app|vatsap|vatsab|destek|nomre|operator|qaynar xett|call)/;
const isCt=q=>{const f=fold(q);return CTQ.test(f)&&!/(hekim|dietoloq|mutexessis|doktor|dr\.)/.test(f);};
if(A.aiask){const oAk=A.aiask;A.aiask=function(a){const q=((a&&a.dataset&&a.dataset.v)||((document.getElementById('ai5q')||{}).value)||'').trim();
 if(q&&isCt(q)){ui().s231ai=q;save();if(H()==='#ai-a')M.render(true);else M.go('#ai-a');return;}
 if(ui().s231ai){delete ui().s231ai;save();}return oAk.apply(this,arguments);};}
if(R.ai){const oAi=R.ai;R.ai=function(b){const q=ui().s231ai;
 if(b==='a'&&q)return ['home',`${M.back('#ai','Asistan')}<div class="aiq5"><span>${E(q)}</span></div>
  <section class="card s231ct cm230keep"><b class="h2">${t('KAHI ilə əlaqə')}</b><small>${t('Sifariş, abunə və ya tətbiq barədə sualını KAHI komandasına ver — zəng et və ya WhatsApp-a yaz.')}</small>${ctBtns()}<small style="margin-top:10px">${ic('pin',14)} ${E(placeTxt())}</small></section>
  <section class="card"><b class="h2">${t('Sifarişinlə bağlıdır?')}</b><small class="muted">${t('Statusu, vaxtı və ləğvi «Sifarişlərim»də gör.')}</small><div class="s231row"><button class="btn o sm" data-go="#profile-orders">${t('Sifarişlərim')}</button></div></section>`];
 const r=oAi.apply(this,arguments);
 if(!b&&r&&typeof r[1]==='string'&&r[1].indexOf('s231aiq')<0){const lb=t('KAHI ilə necə əlaqə saxlayım?');
  r[1]=r[1].replace(/(<button class="chip left" data-act="aiask")/,`<button class="chip left s231aiq" data-act="aiask" data-v="${E(lb)}">${E(lb)}</button>$1`);}
 return r;};}
function searchFix(box,q){if(!box)return;const on=!!q&&isCt(q);let c=box.querySelector('.s231qs');
 if(on&&!c){const z=document.createElement('template');z.innerHTML=`<section class="card s231qs s231ct cm230keep"><b class="h2">${t('KAHI ilə əlaqə')}</b><small>${t('Zəng et və ya WhatsApp-a yaz.')}</small>${ctBtns(true)}</section>`;
  c=z.content.firstElementChild;const d=box.querySelector('.v170d');if(d)d.before(c);else box.appendChild(c);}
 else if(!on&&c)c.remove();const e=box.querySelector('.v170e');if(on&&e)e.hidden=true;}
if(M.INPUT&&M.INPUT.v170q){const oV=M.INPUT.v170q;M.INPUT.v170q=function(el){const r=oV.apply(this,arguments);try{searchFix(el.closest('.v170'),el.value);}catch(e){}return r;};}

/* ═════ F13 · «Məqsəd yeniləndi» plan yoxkən göstərilmir */
const TO=()=>document.getElementById('toast');
if(A.goal){const oGo=A.goal;A.goal=function(){const had=hasPlan();const r=oGo.apply(this,arguments);
 if(!had){const el=TO();if(el&&/Məqsəd yeniləndi/.test(el.textContent||'')){el.classList.remove('on');el.textContent='';}}return r;};}

/* ═════ DOM keçidi: Profil/ana ekran əlaqəsi, axtarış, F14 zolağı, F21 mətnləri */
function home(v){const n=v.querySelector('nav.ql52 .ql52r')||v.querySelector('nav.ql52');if(!n||n.querySelector('.s231c'))return;
 const b=document.createElement('button');b.className='ql52i s231c';b.type='button';b.dataset.act='s231contact';b.innerHTML=`${ic('phone')}<span>${t('KAHI ilə əlaqə')}</span>`;
 b.style.setProperty('display','flex','important');n.prepend(b); /* V3.1.232 · X17: Alətlərdə birinci */}
function profile(v){if(v.querySelector('.s231pc'))return;const z=document.createElement('template');
 z.innerHTML=ctCard('KAHI ilə əlaqə','Sifariş, abunə və ya tətbiq barədə sual — zəng et və ya WhatsApp-a yaz.').replace('s231ct','s231ct s231pc');const c=z.content.firstElementChild;
 const hd=v.querySelector(':scope > header');if(hd)hd.after(c);else{const bk=v.querySelector(':scope > button.back');if(bk)bk.after(c);else v.prepend(c);}}
const onMeal=()=>/^#nutrition-meal-/.test(H());
function place(){const tb=document.getElementById('tabs');const r=tb&&tb.getBoundingClientRect();const base=r&&r.height&&r.top<window.innerHeight?window.innerHeight-r.top+10:16;
 try{const tbh=r&&r.height&&r.top<window.innerHeight?Math.round(window.innerHeight-r.top):0;const cv=tbh+'px';if(document.documentElement.style.getPropertyValue('--s233tb')!==cv)document.documentElement.style.setProperty('--s233tb',cv);}catch(e){}
 const bar=document.getElementById('s231bar');if(bar)bar.style.bottom=base+'px';const u=document.getElementById('s231und');if(u)u.style.bottom=(base+(bar?62:0))+'px';}
/* V3.1.232 · X7: yapışqan «Səbət (n) · X ₼» paneli yemək səhifəsində və menyu siyahısında */
const onShop=()=>onMeal()||/^#(nutrition-(mk|kitchen|plan)|fav)/.test(H()); /* V3.1.234 · Z5: plan ekranında da «Səbətə bax (n)» */
function cartBar(){let bar=document.getElementById('s231bar');const n=onShop()?(M.cartCount&&M.cartCount())||0:0;
 if(!n){if(bar)bar.remove();document.documentElement.classList.remove('s231pad');return;}
 let tot='';try{tot=money(M.cartTotal());}catch(e){}const txt=`${t('Səbətə bax')} (${n})${tot?' · '+tot:''}`; /* V3.1.233 · Y2: «keç» sözü yox («ötür» kimi oxunurdu) */
 if(!bar){bar=document.createElement('div');bar.id='s231bar';bar.className='cm230keep';bar.innerHTML=`<button class="btn" type="button" data-go="#nutrition-cart">${ic('cart',18)} <span></span></button>`;document.body.appendChild(bar);}
 const sp=bar.querySelector('span');if(sp.textContent!==txt)sp.textContent=txt;document.documentElement.classList.add('s231pad');place();}
const MONF=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const RX_D=/\b(\d{1,2}) (yanvar|fevral|mart|aprel|iyun|iyul|avqust|sentyabr|oktyabr|noyabr|dekabr)( 20\d\d)?(, (?:bazar ertəsi|çərşənbə axşamı|çərşənbə|cümə axşamı|cümə|şənbə|bazar))?(?![a-zəğıöüşç])/g;
const RX_ISO=/\b(20\d\d)-(\d\d)-(\d\d)\b/g;
const TXT=[[/Taysayağı/g,'Tay sayağı'],[/Nahar 12:00–16:00/g,'Nahar verilir: 12:00–16:00'],[/Növbəti qəbul: ([^.,]+), (\d\d:\d\d)-dək/g,'Növbəti sifariş: $1 — saat $2-dək'],
 [/Onlayn sifarişə −10% · ([^·]+) · tətbiq olunub/g,'LançBox-a onlayn sifarişdə −10% · $1 · qiymətə daxildir (adi menyuya aid deyil)'],
 [/qiymətə avtomatik tətbiq olunur/g,'yalnız LançBox-a, qiymətə avtomatik daxildir'],
 /* V3.1.232 · X11: gecə «Sabah» yox — mətbəx BU GÜN 07:00-dən, götürmə 08:00-dən (KAHI_HOURS) */
 /* V3.1.233 · Y6: müştəriyə BİR saat — götürmə 08:00–19:00 (mətbəxin 07:00 başlanğıcı daxili məlumatdır, göstərilmir) */
 [/Mətbəx 07:00-də açılır/g,'Götürmə '+hh2(KAHI_HOURS.open)+'–'+hh2(KAHI_HOURS.close)],[/Sabah üçün indidən seç — səhər yeməyi və ya nahar\./g,'İndidən seç — bu gün '+hh2(KAHI_HOURS.open)+'-dən götürə bilərsən.'],
 [/07:00-də açılır · sabah üçün sifariş/g,'Götürmə '+hh2(KAHI_HOURS.open)+'–'+hh2(KAHI_HOURS.close)+' · indidən sifariş et'],
 [/Mətbəx bu gün 07:00-dən işləyir/g,'Götürmə '+hh2(KAHI_HOURS.open)+'–'+hh2(KAHI_HOURS.close)],[/Bu gün 07:00-dən · indidən sifariş et/g,'Götürmə '+hh2(KAHI_HOURS.open)+'–'+hh2(KAHI_HOURS.close)+' · indidən sifariş et'],
 /* Y6: mütəxəssis görüşü «Axşam» bir sabit — 16–19 (forma 16–19, dəyişmə 16–18 idi; yalnız görünən mətn, data-v dəyişmir) */
 [/Axşam · 16–18/g,'Axşam · 16–19'],[/Axşam \(16–18\)/g,'Axşam (16–19)'],
 /* Y8: yazılış bir cür */
 [/\bSirnik/g,'Sırnik']];
/* X11: qısaldılmış gün adları («C, 4 dek», «C.a») → tam */
const WAB={'B':'Bazar','B.e':'Bazar ertəsi','Ç.a':'Çərşənbə axşamı','Ç':'Çərşənbə','C.a':'Cümə axşamı','C':'Cümə','Ş':'Şənbə'};
const RX_W=/(^|[\s(«·—])(B\.e|Ç\.a|C\.a|Ç|C|Ş|B), (\d{1,2} (?:yan|fev|mar|apr|may|iyn|iyl|avq|sen|okt|noy|dek))/g;
function texts(v){const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;
 while((n=tw.nextNode())){const s=n.nodeValue;if(!s||s.length<4)continue;const p=n.parentElement;if(!p||p.closest('script,style,textarea,input,.s231keep'))continue;
  let o=s;if(/\d/.test(o)){o=o.replace(RX_D,(m0,d,mn)=>d+' '+MON[MONF.indexOf(mn)]);o=o.replace(RX_ISO,(m0,y,m,d)=>(+d)+' '+MON[(+m)-1]);o=o.replace(RX_W,(m0,a,w,d)=>a+WAB[w]+', '+d);}
  TXT.forEach(([rx,to])=>{if(rx.test(o)){rx.lastIndex=0;o=o.replace(rx,to);}rx.lastIndex=0;});if(o!==s)n.nodeValue=o;}}
const PK=[['Kuryer çatdıranda bu nömrə ilə əlaqə saxlayır.','Yeməklər hazır olanda bu nömrəyə bildiriş gəlir.'],['SMS kodu tələb olunmur — nömrə kuryer və sifariş bildirişləri üçündür.','SMS kodu tələb olunmur — nömrə sifariş bildirişləri üçündür.']];
function pickTxt(v){const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;while((n=tw.nextNode())){const s=n.nodeValue;let o=s;PK.forEach(([a,b])=>{o=o.split(t(a)).join(t(b));});if(o!==s)n.nodeValue=o;}}
/* ═════ V3.1.232 · DOM keçidi (yalnız sonradan başqa qatların çəkdiyi hissələr; hər biri təkrar işə salına bilən, nişanlı) */
const mk=(html)=>{const z=document.createElement('template');z.innerHTML=html.trim();return z.content.firstElementChild;};
const liveOrders=()=>(S().orders||[]).filter(o=>o&&o.id&&!o.demo&&live(o));
/* X13 + X17: ana ekran — sifariş sayı/porsiya, digər aktiv sifarişlər, «Zəng et», abunə kartı */
function homeX(v){const art=v.querySelector('article.h3n[data-k="live"]');const L=liveOrders();
 if(art){const sm=art.querySelector('.h3t small');const id=sm&&(sm.textContent.match(/(PV-\d+|[A-Z]{2,}-\d+)/)||[])[1];let o=id&&ordBy(id);
  /* V3.1.235 · V3: kartda ən yaxın (hazır olma vaxtına görə) aktiv sifariş — baza ən son yaradılanı götürürdü */
  {const nr=nearestOrd();if(nr&&o&&nr.id!==o.id){o=nr;art.querySelectorAll('[data-go^="#track-"]').forEach(b=>{b.dataset.go='#track-'+nr.id;});const ti=art.querySelector('#h3nt')||art.querySelector('.h3t b');if(ti)ti.textContent=stTxt(nr);if(sm)delete sm.dataset.s232;}}
  /* V3.1.234 · Z3: «Sifarişin» → «Sabahkı sifarişin · 4 dek 12:00–13:00» */
  {const ey=art.querySelector('.h3e');if(ey&&o){const L=ordLbl(o);if(ey.textContent!==L)ey.textContent=L;}}
  if(sm&&o&&!sm.dataset.s232){const its=o.items||[];const q=its.reduce((a,x)=>a+(+x.q||1),0);sm.dataset.s232='1';sm.textContent=`${o.id} · ${its.length} ${t('növ')} · ${q} ${t('porsiya')}`;}
  if(!art.querySelector('.s232hc')){const x=mk(`<div class="s232hc cm230keep">${L.length>1?`<button class="lnk" data-go="#profile-orders">+${L.length-1} ${t('aktiv sifariş daha — hamısına bax')}</button>`:''}${callLnk()}</div>`);if(x)art.appendChild(x);}}
 const sb=S().sub||{};const on=/^(active|paused)$/.test(sb.status||'');const old=v.querySelector('.s232hs');
 if(!on){if(old)old.remove();return;}if(old)return;
 let nx='';try{const f=S11();nx=f.nextDel?f.nextDel():'';const sk=sb.skips||[];for(let i=0;i<30&&nx&&(sk.includes(nx)||!wdk(nx));i++)nx=add(nx,1);}catch(e){}
 const pk=sb.fulfil==='pickup';const card=mk(`<section class="card s232hs cm230keep"><div class="row sp"><b>${t('Abunə')} · ${E(t(KN[sb.kind||'full']||''))}</b><span class="s231pill ${sb.status==='paused'?'d':''}">${sb.status==='paused'?t('Fasilədə'):t('Aktiv')}</span></div>
  <small class="muted">${sb.status==='paused'?(sb.pauseUntil?t('Fasilə')+' '+E(dayFull(sb.pauseUntil))+' '+t('tarixinədək'):t('Fasilədədir')):`${pk?t('Növbəti götürmə'):t('Növbəti çatdırılma')}: ${E(nx?dayFull(nx):'—')}${pk?' · '+E(BR):''}`}</small>
  <div class="s231row"><button class="btn o sm" data-go="#sub-active">${t('Abunəm')}</button></div></section>`);
 const anchor=art||v.querySelector('section.h3');if(anchor&&card){if(art)art.after(card);else anchor.before(card);}}
/* X7: menyu başlığı — «Səbət» yazısı + say; siyahıda kartda − n + */
function menuX(v){const cb=v.querySelector('.k34hd .k34ib[data-go="#nutrition-cart"]');const n=(M.cartCount&&M.cartCount())||0;
 if(cb){cb.classList.add('s232cb');let lb=cb.querySelector('.s232l');if(!lb){lb=document.createElement('span');lb.className='s232l';cb.appendChild(lb);}const tx=t('Səbət')+(n?' · '+n:'');const tx2=(M.I18N&&M.I18N.t?M.I18N.t('Səbət'):t('Səbət'))+(n?' · '+n:''); /* V3.1.250 TX-01: tərcümə olunmuş yazı da düzgündür — dövrə yox */if(lb.textContent!==tx&&lb.textContent!==tx2)lb.textContent=tx;
  const bd=cb.querySelector('.k34bd');if(bd)bd.classList.add('s232h');}
 const C={};(S().cart||[]).forEach(c=>{C[c.id]=c.q;});
 v.querySelectorAll('button.add[data-act="add"][data-id]').forEach(b=>{const id=b.dataset.id;const q=C[id]||0;let st=b.parentElement.querySelector(`.s232st[data-id="${id}"]`);
  if(!q){if(st)st.remove();b.classList.remove('s232h');return;}
  const nm=((M.BYID||{})[id]||{}).n||'';
  if(!st){st=mk(`<span class="s232st cm230keep" data-id="${E(id)}" role="group" aria-label="${E(nm)} — ${E(t('miqdar'))}"><button type="button" data-act="qty" data-id="${E(id)}" data-d="-1" aria-label="${E(t('Bir ədəd azalt'))}">−</button><output aria-live="polite"></output><button type="button" data-act="qty" data-id="${E(id)}" data-d="1" aria-label="${E(t('Bir ədəd artır'))}">+</button></span>`);b.after(st);}
  b.classList.add('s232h');const o=st.querySelector('output');if(o.textContent!==String(q))o.textContent=String(q);});}
/* X13: abunə paket kartlarında gün qiyməti; #pk-* proqramda bir CTA + paket seçimi */
function subStartX(v){v.querySelectorAll('button[data-act="entry"]').forEach(b=>{if(b.querySelector('.s232pd'))return;const m=(b.textContent.match(/(\d+(?:[.,]\d+)?)\s*₼\s*\/\s*ay/)||[])[1];if(!m)return;
  const d=Math.round(parseFloat(m.replace(',','.'))/20*100)/100;const x=document.createElement('small');x.className='s232pd';x.textContent='≈ '+String(d).replace('.',',')+' ₼ / '+t('gün');
  const tgt=b.querySelector('.t')||b;tgt.appendChild(x);});
 /* V3.1.233 · Y5/Y8: naharda «gündə» = «bir öyün» — eyni məbləğ bir dəfə; birdəfəlik LançBox ilə müqayisə (sətirləri başqa qat DOM-da çəkir) */
 const R2=[...v.querySelectorAll('.v219pd')];const g1=R2.find(r=>/Gündə · 1 öyün/.test(r.textContent));const b1=R2.find(r=>/^\s*Bir öyün/.test(r.textContent));
 if(g1&&b1&&!b1.classList.contains('s232h'))b1.classList.add('s232h');if(!g1&&b1&&b1.classList.contains('s232h'))b1.classList.remove('s232h');
 const ud=(S().ui||{}).subd||{};let cm=v.querySelector('.s233cmp');
 if(g1&&(ud.kind||'')==='lunch'){if(!cm){const c=cmpLine();if(c){cm=mk(`<small class="s233cmp cm230keep">${E(c)}</small>`);if(cm)g1.after(cm);}}}else if(cm)cm.remove();}
/* V3.1.233 · Y5: menyudakı «Abunə və paketlər» siyahısında qiymət və birbaşa #sub-start (paket öncədən seçilir) + birdəfəlik qiymətlə müqayisə.
   Qiymətlər bir mənbədən: M.OW (owner.js › price.*). LançBox birdəfəlik: app.html LB «Toyuqlu lanç» 14 ₼ − onlayn endirim (lbOnline.pct) — founder təsdiqi lazımdır. */
const LB_BASE=14;
const nfmt=n=>String(Math.round(n*100)/100).replace('.',',');
const owGet=k=>{try{const v=M.OW&&M.OW.get?M.OW.get(k):null;return v==null||v===''||isNaN(+v)?null:+v;}catch(e){return null;}};
const subPrice=k=>owGet('price.'+k);
const lbOnce=()=>{const p=owGet('lbOnline.pct')||0;return LB_BASE*(1-p/100);};
const firstPct=()=>owGet('first.sub')||0;
function cmpLine(){const p=subPrice('lunch');if(p==null)return '';const d=p/20,f=firstPct();
 return `${t('Birdəfəlik LançBox')}: ${nfmt(lbOnce())} ₼ · ${t('abunədə gündə')} ≈${nfmt(d)} ₼${f?` (${t('ilk ay')} ≈${nfmt(d*(1-f/100))} ₼)`:''}`;}
A.s233sub=(a,v)=>{const u=ui();u.subd=u.subd||{};u.subd.prog=u.subd.prog||'std';u.subd.kind=v||'lunch';save();M.go('#sub-start');};
function subListX(v){const P=v.querySelector('#v133p');if(!P)return;P.querySelectorAll('button[data-go="#pk"]').forEach(b=>{if(b.dataset.s233)return;const tx=b.textContent;const k=/Nahar abunəsi/.test(tx)?'lunch':/Tam gün abunəsi/.test(tx)?'full':/2 öyün/.test(tx)?'two':'';if(!k)return;
  const p=subPrice(k);b.dataset.s233='1';b.removeAttribute('data-go');b.dataset.act='s233sub';b.dataset.v=k;const tg=b.querySelector('.t')||b;
  if(p!=null){const x=document.createElement('small');x.className='s233pr';x.textContent=`${p} ₼/${t('ay')} · ≈${nfmt(p/20)} ₼/${t('gün')}`;tg.appendChild(x);}
  if(k==='lunch'){const c=cmpLine();if(c){const y=document.createElement('small');y.className='s233cmp';y.textContent=c;tg.appendChild(y);}}});}
const KINDS2=[['lunch','Nahar'],['two','2 öyün'],['full','Tam gün']];
function pkX(v){const B=[...v.querySelectorAll('button[data-act="b56pick"]')];if(B.length<1)return;
 B.slice(1).forEach(b=>b.classList.add('s232h'));
 const u=(S().ui||{}).subd||{};const k=u.kind||'full';let g=v.querySelector('.s232kd');
 const html=`<div class="s232kd cm230keep" role="radiogroup" aria-label="${E(t('Paket'))}"><small class="muted">${t('Paket')}:</small>${KINDS2.map(([x,l])=>`<button type="button" class="chip" role="radio" data-act="s232kind" data-v="${x}" aria-checked="${k===x}" aria-pressed="${k===x}">${t(l)}</button>`).join('')}</div>`;
 if(g){if(g.dataset.k!==k){const n2=mk(html);n2.dataset.k=k;g.replaceWith(n2);}return;}g=mk(html);g.dataset.k=k;B[0].before(g);}
A.s232kind=(a,v)=>{const u=ui();u.subd=u.subd||{};u.subd.kind=v;save();const g=document.querySelector('#view .s232kd');if(g)g.remove();sched();};
/* X12: boş telefon sahələri (məs. mütəxəssis müraciəti) səbətdə/ödənişdə yazılan nömrə ilə doldurulur — bir dəfə */
function knownPh(){const a=dg((S().acct||{}).phone).replace(/^994/,'');if(a.length===9)return a;const c=dg(((S().ui||{}).ck42||{}).ph||(S().ui||{}).s232ph||'').replace(/^994/,'');return c.length===9?c:'';}
function telFill(v){const ph=knownPh();if(!ph)return;v.querySelectorAll('input[type="tel"]').forEach(el=>{if(el.dataset.s232f||el.value||document.activeElement===el)return;el.dataset.s232f='1';
 if(/^(ck42tel|ck92tel)$/.test(el.id))return;el.value=ph.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4');try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}});}
/* ═════ V3.1.233 · DOM keçidi (Y2–Y8) — hər biri nişanlı, təkrar işə salına bilən; MutationObserver eyni (bir) */
/* Y4: ana ekran — «Planın hələ yoxdur» kartı yuxarıdakı «Planını qur» kartını təkrarlamır; o kart yoxdursa — özü düymədir; hero yanında «Menyuya bax · sifariş et» */
function homeY(v){const box=v.querySelector(':scope > .h50');if(!box)return;const nx=box.querySelector('article.h3n');const nb=nx&&nx.querySelector('[data-go]');const nextGo=nb?nb.dataset.go:'';
 const pc=box.querySelector('.cm230w .cm230plan[role="group"]');
 if(pc&&!hasPlan()){if(nextGo==='#nutrition-goal'){if(!pc.classList.contains('s232h'))pc.classList.add('s232h');const ob=pc.querySelector('.s233pb');if(ob){ob.remove();delete pc.dataset.s233;}}
  else if(!pc.dataset.s233){pc.dataset.s233='1';pc.classList.remove('s232h');const sm=pc.querySelector('small');if(sm)sm.textContent=t('5 sual · ~3 dəq · pulsuz');
   const tg=pc.querySelector('.t')||pc;const b=mk(`<button class="btn o sm s233pb cm230keep" type="button" data-go="#nutrition-goal" data-c120="own" style="margin-top:8px;min-height:44px">${t('Planını qur')}</button>`);if(b)tg.appendChild(b);}}
 if(!nx||/^#(nutrition-(mk|kitchen|cart)|checkout)/.test(nextGo)){const o=box.querySelector('.s233hb');if(o)o.remove();return;}
 if(box.querySelector('.s233hb'))return;const n=(M.cartCount&&M.cartCount())||0;
 const row=mk(`<div class="s233hb cm230keep"><button class="btn o" type="button" data-go="#nutrition-mk">${ic('cart',18)} ${t('Menyuya bax · sifariş et')}</button></div>`);if(row)nx.after(row);}
/* Y8: geri düyməsi əvvəlki ekranın status/bölmə başlığını («Qəbul edildi», «Necə almaq istəyirsən?») yox, ekranın adını yazır */
const BACKN=[[/^#track-/,'Sifariş'],[/^#nutrition-done$/,'Sifariş'],[/^#nutrition-cart$/,'Səbət'],[/^#checkout$/,'Ödəniş'],[/^#sub-start$/,'Abunə: paket'],[/^#sub-delivery$/,'Abunə: alma üsulu'],[/^#sub-pay$/,'Abunə: ödəniş']];
function backY(v){v.querySelectorAll(':scope > button.back[data-go]').forEach(b=>{const g=b.dataset.go;const m=BACKN.find(([rx])=>rx.test(g));if(!m)return;const lb=t(m[1]);
 const tn=[...b.childNodes].filter(n=>n.nodeType===3&&n.nodeValue.trim());const last=tn[tn.length-1];if(!last||last.nodeValue.trim()===lb)return;last.nodeValue=' '+lb;});}
/* Y7: çəki/yaş dəyişəndə — bugünkü plan yeməklərinin əvvəlki/yeni rəqəmi yadda saxlanır; «Plan yeniləndi» kartına sifariş və dəyişən yeməklər əlavə olunur */
function planSnap(){if(!hasPlan())return;let kc=0;try{kc=(M.needOf()||{}).kcal||0;}catch(e){}if(!kc)return;const u=ui();const sn=u.s233pl;
 const cur=()=>{const L=[];try{(M.dayMeals(M.todayDow())||[]).forEach(m=>{if(m&&m.dish)L.push([m.slot||'',m.dish,m.kcal||0]);});}catch(e){}return L;};
 if(sn&&sn.kc===kc&&sn.d===T0())return;const now=cur();
 /* V3.1.234 · Z3: yeməklər SIRA ilə yox, ÖYÜN YERİ ilə (slot + həmin slotda neçənci) tutuşdurulur — öyün sayı dəyişəndə «nahar → Şam yeməyi» qarışmır */
 if(sn&&sn.kc!==kc&&sn.d===T0()&&Array.isArray(sn.ms)){const ch=[];const keyed=L=>{const n={};return L.map(x=>{const k=x[0]+'#'+(n[x[0]]=(n[x[0]]||0)+1);return [k,x];});};
  const OLD=new Map(keyed(sn.ms));const NEW=keyed(now);const seen=new Set();
  NEW.forEach(([key,[sl,d,k]])=>{const o=OLD.get(key);seen.add(key);if(!o){ch.push(`${t(sl)}: ${t('yeni')} — ${d}`);return;}if(o[1]!==d)ch.push(`${t(sl)}: ${o[1]} → ${d}`);else if(Math.abs(o[2]-k)>=10)ch.push(`${t(sl)} · ${d}: ${o[2]} → ${k} ${t('kkal')}`);});
  OLD.forEach((o,key)=>{if(!seen.has(key))ch.push(`${t(o[0])}: ${o[1]} — ${t('plandan çıxdı')}`);});
  if(false)now.forEach(([sl,d,k],i)=>{const o=sn.ms[i];if(!o)return;if(o[1]!==d)ch.push(`${t(sl)}: ${o[1]} → ${d}`);else if(Math.abs(o[2]-k)>=10)ch.push(`${d}: ${o[2]} → ${k} ${t('kkal')}`);}); /* V3.1.233 (sıra ilə) — saxlanılır, işləmir */
  u.s233diff={from:sn.kc,to:kc,ch,d:T0()};}
 u.s233pl={kc,d:T0(),ms:now};save();}
function planUpdY(v){const c=v.querySelector('.cm231upd');if(!c||c.querySelector('.s233od'))return;const df=ui().s233diff;const L=liveOrders();const cart=(S().cart||[]).length;
 let html='';if(L.length){const o=L.slice().sort((a,b)=>String(oDay(a)).localeCompare(String(oDay(b))))[0]; /* V3.1.234 · Z3: sifarişin tarixinə görə */
  html+=`<span style="font-weight:700">${E(ordHead(o))} (${E(fmtD(oDay(o)))}${o.when&&o.when.s?' · '+E(o.when.s):''}) ${t('dəyişmir')}</span> — ${t('KAHI standart porsiyada bişirir; sifariş olduğu kimi qalır.')}${L.length>1?' (+'+(L.length-1)+' '+t('aktiv sifariş')+')':''}`;}
 else if(cart)html+=`${t('Səbətdəki yeməklər dəyişmir — KAHI standart porsiyada bişirir.')}`;
 if(df&&df.d===T0()&&df.ch&&df.ch.length)html+=`${html?'<br>':''}${t('Bu gün dəyişən yeməklər')}:<ul>${df.ch.slice(0,6).map(x=>`<li>${E(x)}</li>`).join('')}</ul>`;
 else if(df&&df.d===T0())html+=`${html?'<br>':''}${t('Bugünkü yeməklər eyni qaldı — yalnız günlük hədəf dəyişdi.')}`;
 if(!html)return;const x=mk(`<small class="s233od cm230keep">${html}</small>`);const an=c.querySelector('button.lnk');if(x){if(an)an.before(x);else c.appendChild(x);}}
/* Y8: uğur ekranında köhnə (məs. razılıq) toast-u qalmır */
function doneToastY(){const el=TO();if(el&&el.classList.contains('on')&&!/sifariş/i.test(el.textContent||''))el.classList.remove('on');}
/* ═════ V3.1.235 · V3 — ana ekranın «İndi» kartı bu gün qəbul BAĞLI olanda: «İndi» yox, səbəb + ən tezi; sifariş düyməsi «Sabah üçün sifariş et» */
function homeClosedV(v){const art=v.querySelector('article.h3n[data-k="meal"],article.h3n[data-k="kitchen"],article.h3n[data-k="repeat"]');if(!art)return;
 let i=null;try{i=todayInfo(profKind());}catch(e){}if(!i||!i.closed||!i.d)return;const k=art.dataset.k;
 const ey=art.querySelector('.h3e');const eyT=k==='meal'?t('Planında növbəti öyün'):t('Bu gün sifariş bağlıdır');if(ey&&ey.textContent!==eyT)ey.textContent=eyT;
 if(!art.querySelector('.s235cl')){const x=mk(`<small class="s235cl cm230keep" role="status">${ic('pin',14)} ${E(closedLine(i))}${k==='meal'?' '+E(t('Bu öyünü planına görə evdə hazırlaya bilərsən.')):''}</small>`);const r=art.querySelector('.h3r');if(x){if(r)r.after(x);else art.appendChild(x);}}
 const lbl=forLbl(i.d);
 if(k!=='meal'){const b=art.querySelector('.h3r .h3b');if(b&&b.textContent.trim()!==lbl){b.textContent=lbl;}}
 const hb=v.querySelector('section.h3 .s233hb button');if(hb&&hb.textContent.trim()!==lbl)hb.innerHTML=`${ic('cart',18)} ${E(lbl)}`;}

/* ═════ V3.1.235 · V3 — yemək səhifəsində yapışqan «Səbətə bax» paneli «Səbətə əlavə et» düyməsini örtmür: düymə görünəndə panel gizlənir */
let mwEl=null;
/* (IntersectionObserver fon kartında işləmir — ölçü birbaşa: düymə ekranda görünürsə panel gizlidir; sürüşdürəndə yenidən yoxlanır) */
function mealBarHide(){const bar=document.getElementById('s231bar');if(!bar)return;let on=false;
 if(mwEl&&onMeal()&&document.contains(mwEl)){const r=mwEl.getBoundingClientRect();on=r.height>0&&r.bottom>0&&r.top<window.innerHeight;}
 if(bar.classList.contains('s235hid')!==on)bar.classList.toggle('s235hid',on);}
function mealAddWatch(){mwEl=onMeal()?document.querySelector('#view button.btn[data-act="add"]'):null;mealBarHide();}
window.addEventListener('scroll',()=>{if(mwEl)mealBarHide();},{passive:true,capture:true});

/* ═════ V3.1.235 · V2 — brend və ingiliscə adlara sadə Azərbaycanca alt yazı (mənası tətbiqin öz mətnindən; ekranda hər ada BİR dəfə).
   Mənbələr (app.html): HomeStyle «Ev yeməkləri»; Green Bakery = Desertlər bölməsi (çörək, kurabiyə); Chef'SƏN «Hazırlıq bizdən, şeflik səndən» —
   təmizlənmiş, doğranmış inqrediyentlər, evdə 10–20 dəq; DrNourish/DrNourish «Tibbi qidalanma · həkim və dietoloq nəzarəti ilə»; Mom360 «Ana və hamiləlik dövrü»;
   GoFitt «Forma və enerji üçün qida seçimi»; FoodScan «KAHI yeməyinin kodu ilə tərkibi»; Epoint — ödəniş provayderi (karta); Müayinə paketləri — analiz paketi;
   CitoMed «Tibbi xidmət və laboratoriya»; ANDOP «Elmi-metodik dəstək və təhsil»; LançBox — nahar qutusu (biznes lanç).
   «Cito» (yemək adlarında: «Sezar sandviç Cito») — mənası tətbiqdə yazılmayıb → toxunulmur (founder sualı). */
const BR235=[['LançBox','nahar qutusu',/nahar/i],['HomeStyle','ev yeməkləri',/ev yemək/i],['Green Bakery','desert və çörək',/desert|çörək/i],
 ["Chef'SƏN",'evdə bişirmək üçün hazır dəst',/hazır dəst|inqredi/i],['DrNourish','həkim nəzarəti ilə qidalanma',/həkim|dietoloq|tibbi/i],['DrNourish','həkim nəzarəti ilə qidalanma',/həkim|dietoloq|tibbi/i],
 ['Mom360','hamiləlik və analıq dövrü',/hamil/i],['GoFitt','forma və enerji üçün',/forma/i],['GoFitt','forma və enerji üçün',/forma/i],['FoodScan','yeməyin tərkibini yoxla',/tərkib/i],
 ['3D menyu','yeməyə 3D bax',/3D bax/i],['Epoint','onlayn kart ödənişi',/kart ödəniş/i],['CitoMed','klinika və laboratoriya',/laboratoriya|klinika/i],['ANDOP','elmi-metodik tərəfdaş',/elmi/i]];
const CHEF_OLD='aşpazın xüsusi menyusu';const SCAN_OLD='yeməyi şəkillə tanı';
const CARE_BRX=['LançBox','Green Bakery',"Chef'SƏN",'FoodScan','3D menyu'];
function brandX(v){
 /* cm-care.js (X16) izahlarından ikisi tətbiqin öz mətni ilə düzəldilir: Chef'SƏN — hazırlanmış inqrediyent dəsti; FoodScan — kodla tərkib (foto rejimi təsdiqlənməyib) */
 v.querySelectorAll('small.cm232bx').forEach(x=>{const s0=x.textContent;if(s0===t(CHEF_OLD)||s0===CHEF_OLD)x.textContent=t('evdə bişirmək üçün hazır dəst');else if(s0===t(SCAN_OLD)||s0===SCAN_OLD)x.textContent=t('yeməyin tərkibini yoxla');});
 const done=new Set();v.querySelectorAll('.s235bx[data-b]').forEach(x=>done.add(x.dataset.b));
 const tw=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;const todo=[];
 while((n=tw.nextNode())){const s=n.nodeValue;if(!s||s.length<3)continue;const el=n.parentElement;if(!el||el.closest('script,style,textarea,input,select,.s235bx,.cm232bx,[aria-hidden="true"],[class*="lg"],.s231keep,button.back,.back,#tabs,.v115e,.c316tl,.ta7tl,.h4g'))continue; /* V3.1.345: alət plitələrində yalnız qısa ad */
  for(const [w,m,has] of BR235){if(done.has(w)||s.indexOf(w)<0)continue;
   const own=(el.textContent||'').trim();const nx=el.nextElementSibling;
   if(nx&&nx.classList&&nx.classList.contains('cm232bx')){done.add(w);continue;} /* cm-care.js artıq izah yazıb */
   if(CARE_BRX.includes(w)&&el.matches('button.v61k > span, nav.ql52 .ql52i > span')){done.add(w);continue;} /* bu yerləri cm-care.js (X16) izah edir — ikiqat olmasın */
   if(own.length>40||has.test(own)||own.indexOf(w)>12||BR235.some(([w2])=>w2!==w&&own.indexOf(w2)>=0)){continue;} /* uzun cümlə, ad sonda, bir neçə ad və ya mənası artıq yazılıb — növbəti qısa yerdə */
   done.add(w);todo.push([el,w,m]);}}
 todo.forEach(([el,w,m])=>{if(el.querySelector(`.s235bx[data-b="${w.replace(/"/g,'')}"]`))return;const x=document.createElement('small');x.className='s235bx';x.dataset.b=w;x.textContent=t(m);el.appendChild(x);});}

/* ═════ V3.1.235 · V1 — geri tarixçəsi: bitmiş axın ekranları geri ilə keçilir.
   Hər tarixçə qeydi history.state.s235 = sıra nömrəsi (URL-siz replaceState srcdoc-da işləyir). Yeni qeyd: state yoxdur → nömrə verilir.
   Geri: nömrə azalıbsa. Ölü ekrana düşəndə görünmədən history.back(); tətbiqin ilk qeydidirsə (0) və ya 700 ms-də heç yerə getmədisə — tabın kökü.
   cm-care.js-in «toxunuşsuz» qurulum keçidi geri addımında bu qata buraxılır (onun intent saatı pəncərə «click» hadisəsi ilə yenilənir — DOM-a toxunmur). */
const FLOW235=/^#nutrition-(goal|body|limits|med|result)$/;
const PAY235=/^#(checkout|nutrition-checkout|nutrition-cart)$/;
const SUB235=/^#sub-(start|delivery|pay|paid)$/;
const ordered235=()=>{const L=ui().s234last;return !!(L&&L.id&&ordBy(L.id));};
const subOn235=()=>/^(active|paused)$/.test((S().sub||{}).status||'');
function dead235(h,org){
 if(FLOW235.test(h))return !!(S().profile||{}).setup&&!FLOW235.test(org||''); /* cm-care.js ilə eyni şərt: qurulum bitib */
 if(h==='#nutrition-done')return ordered235();
 if(PAY235.test(h))return ordered235()&&!(S().cart||[]).length;
 if(SUB235.test(h))return subOn235()&&!SUB235.test(org||'');
 return false;}
const stI235=()=>{try{const st=history.state;return st&&typeof st==='object'&&typeof st.s235==='number'?st.s235:null;}catch(e){return null;}};
function tag235(i){try{const st=history.state;const o=st&&typeof st==='object'&&!Array.isArray(st)?Object.assign({},st):{};o.s235=i;history.replaceState(o,'');}catch(e){}}
const tabRoot235=()=>{const b=document.querySelector('#tabs [aria-current="page"][data-go]');return (b&&b.dataset.go)||'#home';};
let cur235=stI235();if(cur235==null){cur235=0;tag235(0);}
let prev235=H(),skip235=null,skT235=0;
function navClean235(){setTimeout(()=>{try{const N=M.NAV52;if(N&&Array.isArray(N.st)){const st=N.st.filter((x,i)=>i===N.st.length-1||!dead235(x,''));if(st.length!==N.st.length){N.st=st;sessionStorage.setItem('mk_nav52',JSON.stringify({st:N.st.slice(-40),ttl:N.ttl,tabLast:N.tabLast,tab:N.tab}));}}}catch(e){}},0);}
function end235(){clearTimeout(skT235);skip235=null;document.documentElement.classList.remove('s235skip');navClean235();}
/* V3.1.235 köhnə dinləyici (irəli tab kökünə keçid — tələ yaradırdı) — saxlanılır, qeydiyyatdan keçmir */
const old235hc=()=>{const h=H();const i=stI235();const from=prev235;prev235=h;
 if(i==null){cur235=cur235+1;tag235(cur235);if(skip235)end235();return;}
 const back=i<cur235;cur235=i;
 if(!back){if(skip235)end235();return;}
 const org=skip235?skip235.from:from;
 if(FLOW235.test(h)){try{window.dispatchEvent(new Event('click'));}catch(e){}}
 if(!dead235(h,org)){if(skip235)end235();else navClean235();return;}
 if(!skip235)skip235={from:org,root:tabRoot235(),n:0};skip235.n++;
 document.documentElement.classList.add('s235skip');clearTimeout(skT235);
 if(i<=0||skip235.n>30){const r=skip235.root;const o=skip235.from;end235();
  if(o===r){try{history.back();}catch(e){}return;}if(H()!==r)location.hash=r;return;}
 skT235=setTimeout(()=>{if(skip235&&H()===h){const r=skip235.root;end235();if(H()!==r)location.hash=r;}},700);
 try{history.back();}catch(e){end235();}};void old235hc;
/* V3.1.236 (R6-P6-01): BİR geri mexanizmi (cm-care.js-in köhnə «toxunuşsuz» keçidi M.S235NAV varsa işləmir). Qayda: bitmiş ekrana geri ilə düşəndə
   HƏMİŞƏ daha GERİ (history.back()); tarixçənin başındasansa və ya geri heç yerə getmirsə — həmin qeyd #home ilə ƏVƏZ olunur (location.replace —
   yeni qeyd yox, irəli yox). Əvvəl: 700 ms-dən sonra location.hash=tab kökü (YENİ qeyd) → geri yenə bitmiş ekrana → sonsuz plan↔med. */
let rep236=null;
/* qeydi ƏVƏZ et: srcdoc-da location.replace('#home') bütün iframe-i qabığın ünvanına aparır (sınaqda görüldü) — ona görə tam URL ilə replaceState
   (about:srcdoc#home eyni sənəddir) + hashchange hadisəsi (bütün qatlar yenidən çəkir). Nömrə eyni qalır. */
function repl236(h){const old=location.href;try{const st=history.state;const o=st&&typeof st==='object'&&!Array.isArray(st)?Object.assign({},st):{};o.s235=cur235;
  history.replaceState(o,'',location.href.split('#')[0]+h);}catch(e){location.hash=h;return;}
 prev235=H();try{window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL:old,newURL:location.href}));}catch(e){try{M.render(true);}catch(z){}}}
function home236(){end235();if(H()==='#home')return;repl236('#home');}
function skip236(h,org,i){if(!skip235)skip235={from:org,root:tabRoot235(),n:0};skip235.n++;
 document.documentElement.classList.add('s235skip');clearTimeout(skT235);
 if(i<=0||skip235.n>30){home236();return;}
 skT235=setTimeout(()=>{if(skip235&&H()===h)home236();},700);
 try{history.back();}catch(e){home236();}}
window.addEventListener('hashchange',()=>{const h=H();const i=stI235();const from=prev235;prev235=h;
 if(i==null&&rep236!=null){cur235=rep236;rep236=null;tag235(cur235);if(skip235)end235();return;} /* location.replace — eyni qeyd, eyni nömrə */
 if(i==null){cur235=cur235+1;tag235(cur235);if(skip235)end235();if(!load236())ret236(h);return;} /* yeni qeyd */
 const back=i<cur235;cur235=i;
 if(!back){if(skip235)end235();return;}
 const org=skip235?skip235.from:from;
 if(!dead235(h,org)){if(skip235)end235();else navClean235();return;}
 skip236(h,org,i);},true);
/* yükləmədə bitmiş ekran: qabıq (önizləmə) son ünvanı bərpa edir (location.hash=son ünvan) və ya sənəd tarixçədən yenidən yüklənir —
   geri zəncirinin ortasında yadda qalmış #nutrition-med kimi ekran açılırdı (boş + irəli → tələ). İlk 4 s-də toxunuşsuz düşülən bitmiş ekran → #home (əvəzlə, yeni qeyd yox). */
const t0_236=Date.now();let int236=0;['pointerdown','touchstart','keydown','mousedown'].forEach(ev=>window.addEventListener(ev,()=>{int236=Date.now();},true));
function load236(){const h=H();if(Date.now()-t0_236<4000&&Date.now()-int236>1500&&dead235(h,'')){setTimeout(home236,0);return true;}return false;}
[0,250,800,1600].forEach(ms=>setTimeout(load236,ms));
/* R6-P6-02: xülasədən «Dəyiş» → addım → «Davam»/«Xülasə» xülasəyə qayıdanda YENİ qeyd yox — tarixçədəki həmin xülasə qeydinə qayıdılır
   (geri sonra xülasədən əvvəlki ekrana aparır, qurulum addımlarına yox). İşarə cm-care.js-də «Dəyiş» toxunuşunda yazılır (ui.s236ret). */
function ret236(h){const u=ui();const m=u.s236ret;if(typeof m!=="number")return;
 if(h!=='#nutrition-result'){if(!FLOW235.test(h)){delete u.s236ret;save();}return;}
 delete u.s236ret;save();const n=cur235-m;if(n>=1&&n<=8){try{history.go(-n);}catch(e){}}}
M.S235NAV={dead:dead235,cur:()=>cur235,v:236};
/* ekranın öz «geri» düyməsi bitmiş axın ekranına (boş səbət, ödəniş, qurulum addımı) aparırsa → tabın kökü */
const ROOTN235={'#home':'Əsas','#nutrition-mk':'Menyu','#nutrition-plan':'Planım','#care':/[?&]s445=0\b/.test(qs())?'Mütəxəssislər':'Sağlamlığım'}; /* V3.1.445 SG1 */
function backFix235(v){const bk=v.querySelector(':scope > button.back[data-go]');if(!bk)return;const g=bk.dataset.go;if(!g||g==='#nutrition-done'&&!ordered235()||!dead235(g,''))return;if(g==='#nutrition-result'&&ui().cm233ret==='#nutrition-result'&&FLOW235.test(H()))return; /* V3.1.236 (R6-P6-02): «Dəyiş» redaktəsində «Xülasə» geri düyməsi */
 const r=tabRoot235();if(r===H())return;bk.dataset.go=r;const sv0=bk.querySelector('svg');bk.textContent=' '+t(ROOTN235[r]||'Geri');if(sv0)bk.prepend(sv0);}

function pass(){const v=document.getElementById('view');if(!v)return;const h=H();
 try{if(h==='#home')home(v);if(h==='#profile')profile(v);
  if(/^#nutrition-(kitchen|mk)/.test(h)){const q=document.getElementById('v170q');if(q)searchFix(q.closest('.v170'),q.value);}
  if(h==='#sub-delivery'&&/Hansı filialdan/.test(v.textContent))pickTxt(v);
  texts(v);}catch(e){console.error('s231c',e);}
 try{if(h==='#home')homeX(v);if(/^#(nutrition-(mk|kitchen)|fav)/.test(h))menuX(v);if(/^#sub-start/.test(h))subStartX(v);if(/^#pk-/.test(h))pkX(v);telFill(v);
  v.querySelectorAll('.v92sl[data-slot="night"] .pill').forEach(p=>{if(p.textContent.trim()===t('Sabah'))p.textContent=t('Bu gün');});
  if(/^#sub-delivery/.test(h))v.querySelectorAll('[data-act="sloc"] small').forEach(sm=>{if(sm.dataset.s232||!/^\s*Ünvan\s*(\[təsdiqlənməyib\])?\s*$/.test(sm.textContent))return;sm.dataset.s232='1';
   const b=sm.closest('[data-act="sloc"]');sm.textContent=b&&b.dataset.v==='28 May'?ADDR+' · '+t(HOURS):t('Ünvan dəqiqləşdirilir — zəng et')+': '+phTxt();});}catch(e){console.error('s232c',e);}
 try{if(h==='#home')homeY(v);if(/^#nutrition-(mk|kitchen)/.test(h))subListX(v);backY(v);if(/^#(home|nutrition)/.test(h))planSnap();if(/^#nutrition-plan/.test(h))planUpdY(v);if(h==='#nutrition-done')doneToastY();}catch(e){console.error('s233c',e);}
 try{cartBar();if(/^#(checkout|nutrition-cart)/.test(h))place();}catch(e){}
 try{if(h==='#home')homeClosedV(v);mealAddWatch();brandX(v);backFix235(v);}catch(e){console.error('s235c',e);}
 try{pass237(v,h);}catch(e){console.error('s237c',e);}}

/* ═════ F13 · Toast: ~3 s sonra gizlənir, gizlənəndən sonra mətni təmizlənir (ekranlar arası «qalmır»), yenisi köhnəni əvəzləyir */
let tOn=0,tT=0,tC=0;
function toastFix(){const el=TO();if(!el)return;
 if(el.classList.contains('on')){const sig=el.textContent;if(sig&&sig!==el.dataset.s231){el.dataset.s231=sig;tOn=Date.now();clearTimeout(tT);tT=setTimeout(()=>{el.classList.remove('on');},3000);}clearTimeout(tC);}
 else if(el.textContent){clearTimeout(tC);tC=setTimeout(()=>{if(!el.classList.contains('on')){el.textContent='';el.dataset.s231='';}},400);}}
window.addEventListener('hashchange',()=>{const el=TO();if(el&&el.classList.contains('on')&&Date.now()-tOn>1200)el.classList.remove('on');setTimeout(place,50);});
window.addEventListener('resize',place);

/* ═════ V3.1.237 (E1) · D1-01/02/03/04 — telefon sahəsi və klaviatura; D1-10/30/31 — HomeStyle; D1-20 — filial «Xəritə / Paylaş» */
const css237=document.createElement('style');css237.id='s237css';
css237.textContent=`
html.kb-open body::after{content:"";display:block;height:var(--kb,0px)}
html.kb-open #tabs,html.kb-open .tabs,html.kb-open #s231bar,html.kb-open #s231und{display:none!important}
html.kb-open #view .btn[data-act="order"],html.kb-open #view .btn[data-act="ckgo"]{position:static!important}
#view p.err.s237err{margin:6px 0 0}
#view input[type="tel"][aria-invalid="true"]{outline:2px solid #B3261E;outline-offset:1px}
html.cm230[data-cm230r="home"] #view section.h3>section.s237hs.cm230keep{display:block!important;margin-top:10px}
.s237hs .s237ey{display:block;font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#7A4A12;margin-bottom:2px}
.s237hs .h2{display:block;margin-bottom:4px}.s237hs .s231row{margin-top:10px}.s237hs .btn{min-height:44px}
.s237sz{display:inline-block;margin-top:4px;padding:1px 8px;border-radius:999px;background:#FFF1DE;color:#7A4A12;font-size:12px;font-weight:600;line-height:1.6;width:max-content}
.s237hsr{margin:8px 0 0;display:grid;gap:8px}.s237hsr small{font-size:14px;line-height:1.45;color:#22191D}.s237hsr .btn{min-height:44px;justify-self:start}
.s237pa{display:flex;flex-wrap:wrap;gap:4px 18px;margin-top:4px}.s237pa a,.s237pa button{min-height:44px;display:inline-flex;align-items:center;gap:4px}
`;
document.head.appendChild(css237);

/* — klaviatura (tətbiq tərəfi). Qabıqda: qabığın yeridilən skripti --kb / html.kb-open / window.__mkpReveal verir.
     Birbaşa açılışda (iframe yox): visualViewport + viewport meta «interactive-widget=resizes-content». */
const TOP237=(()=>{try{return window.parent===window;}catch(e){return false;}})();
const COARSE237=()=>{try{return matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;}catch(e){return false;}};
const isTxt237=el=>!!el&&((el.tagName==='INPUT'&&!/^(checkbox|radio|range|button|submit|color|file|hidden)$/.test(el.type))||el.tagName==='TEXTAREA'||el.isContentEditable);
function kbReveal(el){el=el||document.activeElement;if(!isTxt237(el))return;
 if(typeof window.__mkpReveal==='function'){window.__mkpReveal(el);return;}
 const de=document.documentElement;const kb=parseFloat(getComputedStyle(de).getPropertyValue('--kb'))||0;const vv=window.visualViewport;
 const visB=vv?vv.offsetTop+vv.height:innerHeight-kb;const sat=parseFloat(getComputedStyle(de).getPropertyValue('--sa-top'))||0;
 const lim=visB-12,topLim=(vv?vv.offsetTop:0)+sat+8;const lab=el.closest('label')||el;const r0=lab.getBoundingClientRect();let top=Math.min(r0.top,el.getBoundingClientRect().top),bot=r0.bottom;
 for(let n=lab.nextElementSibling,i=0;n&&i<3;n=n.nextElementSibling,i++){if(!n.matches('p.err,.err,small,.otp191,[role="alert"]'))break;const r=n.getBoundingClientRect();if(r.height)bot=Math.max(bot,r.bottom);}
 const pe=document.getElementById(el.getAttribute('aria-describedby')||'');if(pe){const r=pe.getBoundingClientRect();if(r.height)bot=Math.max(bot,r.bottom);}
 const card=el.closest('section.card,.card');if(card){const rc=card.getBoundingClientRect();if(rc.height<=(lim-topLim)*0.6)bot=Math.max(bot,rc.bottom);}
 if(bot>lim){const d=Math.min(bot-lim,top-topLim);if(d>0)window.scrollBy(0,d);}}
if(TOP237){try{const vm=document.querySelector('meta[name="viewport"]');if(vm&&!/interactive-widget/.test(vm.content))vm.content+=',interactive-widget=resizes-content';}catch(e){}
 if(window.visualViewport){const vv=window.visualViewport;let last=-1;
  const upd=()=>{const kb=Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop));const f=isTxt237(document.activeElement);const on=f&&(kb>80||COARSE237());const v=on?kb:0;
   const de=document.documentElement;if(v!==last){last=v;de.style.setProperty('--kb',v+'px');}if(de.classList.contains('kb-open')!==on)de.classList.toggle('kb-open',on);if(on)setTimeout(()=>kbReveal(),60);};
  vv.addEventListener('resize',upd);document.addEventListener('focusin',()=>setTimeout(upd,300));document.addEventListener('focusout',()=>setTimeout(upd,150));}}

/* — telefon: xəta YENİDƏN ÇƏKİLİŞSİZ, sahənin altında; fokus sahədə qalır */
const PH_IDS=['ck42tel','ck92tel','sd46tel','tel'];
const PH_ERR='Nömrəni operator kodu ilə yaz: məs. 050 312 48 96 və ya 50 312 48 96';
const vis237=el=>!!el&&el.getClientRects().length>0&&getComputedStyle(el).visibility!=='hidden';
function phoneField(){for(const id of PH_IDS){const el=document.getElementById(id);if(el&&el.closest('#view')&&vis237(el))return el;}return null;}
function errSlot(el){const lab=el.closest('label')||el;
 for(let n=lab.nextElementSibling,i=0;n&&i<4;n=n.nextElementSibling,i++){if(n.matches('p.err'))return n;if(n.matches('.otp191')){const q=n.querySelector('p.err');if(q)return q;}}
 const box=el.closest('section.card,.card');const q=box&&[...box.querySelectorAll('p.err')].find(x=>lab.compareDocumentPosition(x)&Node.DOCUMENT_POSITION_FOLLOWING);if(q)return q;
 const p=document.createElement('p');p.className='err s237err';p.setAttribute('role','alert');lab.after(p);return p;}
function phoneFail(el,msg){const p=errSlot(el);p.textContent=t(msg||PH_ERR);p.classList.add('s237err');if(!p.id)p.id='s237e-'+(el.id||'ph');
 el.setAttribute('aria-invalid','true');el.setAttribute('aria-describedby',p.id);
 try{el.focus({preventScroll:true});}catch(e){try{el.focus();}catch(z){}}try{const n=el.value.length;el.setSelectionRange(n,n);}catch(e){}
 [40,220,480].forEach(ms=>setTimeout(()=>kbReveal(el),ms));try{M.toast(t(msg||PH_ERR));}catch(e){}return false;}
function phoneClear(el){if(!el)return;el.removeAttribute('aria-invalid');const id=el.getAttribute('aria-describedby');const p=id&&document.getElementById(id);if(p&&p.classList.contains('s237err'))p.textContent='';}
const fake237=d=>/^(\d)\1+$/.test(d.slice(2))||'1234567'.includes(d.slice(2))||'7654321'.includes(d.slice(2));
/* yoxlama sarğıları render-dən ƏVVƏL: səbət («Ödənişə keç», «Ödə»), abunə («Davam», «Ödə»), giriş («SMS kodu göndər») */
function phoneGate(name){const o=A[name];if(typeof o!=='function'||o.__s237)return;
 const w=function(){const el=phoneField();if(el){const p=azPhone(el.value);if(!p.ok)return phoneFail(el);
   if(el.id==='sd46tel'&&fake237(p.d))return phoneFail(el,'Bu nömrə real görünmür — öz mobil nömrəni yaz'); /* app.html V3.1.191 abunə qaydası (eyni mətn) — xəta yenidən çəkilişsiz, fokus sahədə */
   phoneClear(el);if(el.value!==p.f){el.value=p.f;try{el.dispatchEvent(new Event('input',{bubbles:true}));}catch(e){}}
   try{if(el.id==='ck42tel'){const c=ui().ck42=ui().ck42||{};c.ph=p.d;}else if(el.id==='ck92tel'){ui().ckph=p.d;}else if(el.id==='sd46tel'){const ud=ui().subd=ui().subd||{};if(ud.phoneTry!=null)ud.phoneTry=p.f;}save();}catch(e){}}
  return o.apply(this,arguments);};w.__s237=1;A[name]=w;}
['order','ckgo','subnext2','subpay','telok'].forEach(phoneGate);

/* — HomeStyle (kq): BİR qayda — bir gün əvvəl KAHI_HOURS.hsCut-a qədər; səbət, ödəniş, HomeStyle səhifəsi və «Bu gün» kartı eyni funksiyanı oxuyur */
const HS_IDS=['K55','K56'];
const isHS=id=>HS_IDS.includes(id)||/\(k[gq]\)/i.test(((M.BYID||{})[id]||{}).n||'');
function hsCart(){return (S().cart||[]).some(c=>c&&isHS(c.id));}
const nowM237=()=>{const n=new Date();return n.getHours()*60+n.getMinutes();};
function hsOk(k){const T=T0();if(k<=T)return false;if(k===add(T,1))return nowM237()<KAHI_HOURS.hsCut*60;return true;}
function hsFirst(){let k=add(T0(),1);for(let i=0;i<14;i++){if(wdk(k)&&hsOk(k))return k;k=add(k,1);}return '';}
function hsFirstTxt(){const d=hsFirst();return d?dayFull(d).replace(/^[^,]+/,x=>x.toLocaleLowerCase('az')).replace(/(\d{1,2}) ([a-zə]{3})$/,(m0,n,mn)=>MON.indexOf(mn)>=0?n+' '+MONF[MON.indexOf(mn)]:m0):'';} /* V3.1.248 QA: cümlə içində tam ay («7 dekabr»), «7 dek.» yox */
function hsWhy(){return t('HomeStyle ev yeməkləri bir gün əvvəl')+' '+hh2(KAHI_HOURS.hsCut)+'-'+t('dək sifariş olunur');}
const hsRule=()=>t('Sifariş: bir gün əvvəl')+' '+hh2(KAHI_HOURS.hsCut)+'-'+t('dək')+(hsFirst()?' ('+t('ən tezi')+' — '+hsFirstTxt()+')':'');
TXT.push([/Sifariş: sabah üçün 20:00-dək/g,()=>hsRule()]);
/* mövsüm — banner yox: «Bu gün»də bir kart, menyuda çip birinci, isti yeməklərdə «Mövsümün yeməyi» nişanı */
const season237=()=>{const m=new Date().getMonth();return m===11||m<=1?'winter':'';};
const seasonal237=id=>season237()==='winter'&&(isHS(id)||((M.BYID||{})[id]||{}).c==='Şorbalar');
function cats237(){const L=CATS234.slice(1);const i=L.findIndex(x=>x[0]==='home');if(i<0)return L;const h=L.splice(i,1)[0];L.splice(season237()==='winter'?0:1,0,h);return L;}
function hsLast(){return (S().orders||[]).find(o=>o&&!o.demo&&!o.cancelled&&(o.items||[]).some(x=>isHS(x.id)))||null;}
const hsItemsTxt=o=>(o.items||[]).filter(x=>isHS(x.id)).map(x=>String(x.n||((M.BYID||{})[x.id]||{}).n||'').replace(/\s*\(k[gq]\)/i,'')+' '+(x.q||1)+' '+t('kq')).join(', ');
let hsScroll=0;
A.s237hs=()=>{hsScroll=Date.now();if(A.v61cat)A.v61cat(null,'home');else M.go('#nutrition-mk');};
A.s237hsre=()=>{const o=hsLast();if(!o)return A.s237hs();const its=(o.items||[]).filter(x=>isHS(x.id)&&(M.BYID||{})[x.id]);
 if(!its.length){M.toast(t('HomeStyle yeməkləri hazırda menyuda yoxdur'));return;}
 const C=S().cart=S().cart||[];its.forEach(x=>{const q=Math.max(1,x.q||1);const c=C.find(y=>y.id===x.id);if(c){if(c.q<q)c.q=q;}else M.addCart(x.id,q);}); /* M.addCart — allergiya təsdiqi (cm-care) ondan keçir */
 save();M.go('#nutrition-cart');M.toast(t('HomeStyle səbətdədir — ən tezi')+' '+hsFirstTxt());};
function homeHS(v){const old=v.querySelector('.s237hs');const d=hsFirst();const show=season237()==='winter'&&!!d&&!hsCart();
 if(!show){if(old)old.remove();return;}
 const o=hsLast();const key=(o?o.id:'-')+'|'+d;if(old&&old.dataset.k===key)return;
 const tm=d===add(T0(),1);const wh=tm?t('Sabahkı süfrə üçün sifariş bu gün')+' '+hh2(KAHI_HOURS.hsCut)+'-'+t('dək'):t('Ən tezi')+' — '+hsFirstTxt();
 const x=mk(`<section class="card s237hs cm230keep s231keep" data-k="${E(key)}" aria-label="${E(t('Mövsümün yeməyi'))}"><small class="s237ey">${t('Mövsümün yeməyi')} · ${t('qış')}</small><b class="h2">${t('Soyuq günə isti ev yeməyi')}</b>
  <small class="muted">${o?t('Keçən dəfə')+': '+E(hsItemsTxt(o))+'. ':t('HomeStyle dolma və düşbərə — evdə qızdır, süfrəyə qoy.')+' '}${E(wh)}.</small>
  <div class="s231row">${o?`<button class="btn o sm" type="button" data-act="s237hsre">${ic('cart',16)} ${t('Yenidən sifariş et')}</button>`:`<button class="btn o sm" type="button" data-act="s237hs">${t('HomeStyle sifariş et')}</button>`}</div></section>`);
 if(!x)return;if(old){old.replaceWith(x);return;}const an=v.querySelector('.s233hb')||v.querySelector('article.h3n');if(an)an.after(x);}
function menuHS(v){const sec=v.querySelector('section.v61vl[aria-label="HomeStyle"]');
 if(sec){const o=hsLast();const key=(o?o.id:'-')+'|'+hsFirst();let r=sec.querySelector('.s237hsr');
  if(!r||r.dataset.k!==key){const x=mk(`<div class="s237hsr cm230keep" data-k="${E(key)}"><small>${ic('pin',14)} ${E(hsRule())} · ${t('götür və ya kuryer')}</small>${o?`<button class="btn o sm" type="button" data-act="s237hsre">${ic('cart',16)} ${t('Yenidən sifariş et')}: ${E(hsItemsTxt(o))}</button>`:''}</div>`);
   if(x){if(r)r.replaceWith(x);else{const c=sec.querySelector('.v61x');if(c)c.after(x);else sec.appendChild(x);}}}
  if(hsScroll&&Date.now()-hsScroll<4000){hsScroll=0;setTimeout(()=>{try{sec.scrollIntoView({block:'start'});}catch(e){}},30);}}
 v.querySelectorAll('.dish button.add[data-id]').forEach(b=>{const id=b.dataset.id;const d=b.closest('.dish');const tt=d&&d.querySelector('.t');if(!tt)return;const on=seasonal237(id);const g=tt.querySelector('.s237sz');
  if(on&&!g)tt.appendChild(mk(`<small class="s237sz cm230keep">${t('Mövsümün yeməyi')}</small>`));else if(!on&&g)g.remove();});}

/* — filial: «Zəng et» = tel: (yuxarıda), «Xəritədə aç» = Google Maps axtarışı (yeni tab), «Paylaş» = navigator.share → kopyala */
const mapsHref=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q||('KAHI, '+ADDR+', Bakı'));
function placeActs(){return `<span class="s237pa cm230keep"><a class="lnk" href="${E(mapsHref())}" target="_blank" rel="noopener">${ic('pin',14)} ${t('Xəritədə aç')}</a><button class="lnk" type="button" data-act="s237share">${t('Paylaş')}</button></span>`;}
async function shareBranch(o){o=o||{};const title=o.title||BR;const url=o.url||mapsHref();const text=o.text||`${BR} — ${ADDR} · ${t(HOURS)}`;const all=text+'\n'+url;
 if(navigator.share){try{await navigator.share({title,text,url});return 'shared';}catch(e){if(e&&e.name==='AbortError')return 'abort';}}
 try{if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(all);M.toast(t('Ünvan kopyalandı'));return 'copied';}}catch(e){}
 try{const ta=document.createElement('textarea');ta.value=all;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;left:-9999px;opacity:0';document.body.appendChild(ta);ta.select();const ok=document.execCommand('copy');ta.remove();if(ok){M.toast(t('Ünvan kopyalandı'));return 'copied';}}catch(e){}
 sheet(`<b class="h2">${t('Ünvanı paylaş')}</b><p>${E(text)}</p><p><small>${E(url)}</small></p>`,[[t('Bağla'),null,'o']]);return 'sheet';}
A.s237share=()=>{shareBranch();};
{const oCt=A.s231contact;A.s231contact=function(){const r=oCt.apply(this,arguments);try{const sh=[...document.querySelectorAll('.s231sh')].pop();const pl=sh&&[...sh.querySelectorAll('p')].find(p=>p.textContent.indexOf(ADDR)>=0);
  if(pl&&!sh.querySelector('.s237pa')){const z=document.createElement('template');z.innerHTML=placeActs();pl.after(z.content);}}catch(e){}return r;};A.support=A.s231contact;}

function pass237(v,h){
 v.querySelectorAll('input[type="tel"]').forEach(el=>{if(el.dataset.s237)return;el.dataset.s237='1';el.setAttribute('inputmode','tel');el.setAttribute('autocomplete','tel');const ml=+el.getAttribute('maxlength')||0;if(ml&&ml<20)el.setAttribute('maxlength','20');});
 if(h==='#home')homeHS(v);
 if(/^#(nutrition-(mk|kitchen)|fav)/.test(h))menuHS(v);}

/* ═════ BİR MutationObserver (#view + #toast) */
let q=false;const sched=()=>{if(q)return;q=true;const run=()=>{if(!q)return;q=false;pass();};requestAnimationFrame(run);setTimeout(run,120); /* V3.1.232: fon kartında rAF dayanır — setTimeout ehtiyatı */};
const mo=new MutationObserver(recs=>{let tv=false,vv=false;const el=TO();for(const r of recs){if(el&&(r.target===el||el.contains(r.target)))tv=true;else vv=true;}if(tv)toastFix();if(vv)sched();});
const start=()=>{const v=document.getElementById('view'),el=TO();if(v)mo.observe(v,{childList:true,subtree:true});
 if(el)mo.observe(el,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['class']});sched();};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
window.addEventListener('hashchange',sched);
/* ═════ V3.1.232 · hadisə dinləyiciləri (sənəd səviyyəsində, bir dəfə) */
/* X12: telefon sahəsində hərflər silinir; səbətdəki nömrə hər hərfdə yadda qalır (miqdar dəyişəndə silinmir) */
document.addEventListener('input',e=>{const el=e.target;if(!el||el.tagName!=='INPUT'||el.type!=='tel'||!el.closest||!el.closest('#view'))return;
 if(el.getAttribute('aria-invalid')==='true'&&azPhone(el.value).ok)phoneClear(el); /* V3.1.237: düz yazılanda xəta silinir */
 const v0=el.value,v1=v0.replace(/[^\d\s+()-]/g,'');if(v1!==v0){const p=Math.max(0,(el.selectionStart||v1.length)-(v0.length-v1.length));el.value=v1;try{el.setSelectionRange(p,p);}catch(z){}}
 /* V3.1.234 · Z4: «050 312 48 96» — başdakı 0 silinir (10 rəqəm 0 ilə başlayırsa) */
 {const d0=telD(el.value);if(d0.length===9&&dg(el.value)!==d0&&azPhone(el.value).ok){el.value=telF(d0);try{el.setSelectionRange(el.value.length,el.value.length);}catch(z){}}}
 const d=telD(el.value);if(el.id==='ck42tel'){const c=ui().ck42=ui().ck42||{};c.ph=d;save();}else if(el.id==='sd46tel'||el.id==='ck92tel'){ui().s232ph=d;save();}},true);
/* X13: «Abunəni dəyiş» açıq/bağlı vəziyyəti yenidən çəkilişdə qalır */
document.addEventListener('toggle',e=>{const d=e.target;if(d&&d.classList&&d.classList.contains('s232ed')){ui().s232ed=!!d.open;save();}},true);
/* X7: Menyu tabı — səbətdə yemək varsa və artıq menyudasansa (və ya saya toxunursan), səbət açılır */
/* (customer-mode-un tab dinləyicisi əvvəl işləyir və ünvanı dəyişir — ona görə toxunuşdan ƏVVƏLKİ ünvan pointerdown-da yadda saxlanır, keçid ondan sonra edilir) */
let preH='',preT=0;window.addEventListener('pointerdown',()=>{preH=H();preT=Date.now();},true);
/* V3.1.233 · Y2: Menyu tabı HƏMİŞƏ menyunu açır (tur 3: «tab səbəti açır» çaşdırırdı). Səbət — menyu başlığındakı «Səbət · n» və yapışqan «Səbətə bax» paneli.
   Köhnə davranış kodu saxlanılır, bayraqla söndürülüb. */
const MENU_TAB_OPENS_CART=false;
window.addEventListener('click',e=>{if(!MENU_TAB_OPENS_CART)return;const b=e.target&&e.target.closest&&e.target.closest('.cm230t[data-cm230tab="menu"]');if(!b)return; /* (#tabs yox: customer-mode render() düyməni DOM-dan çıxara bilər) */const n=(M.cartCount&&M.cartCount())||0;if(!n)return;
 const ph=Date.now()-preT<2000?preH:H();const onBadge=!!(e.target.closest('.bd')&&e.target!==b);
 if(/^#nutrition-(mk|kitchen)/.test(ph)||onBadge)setTimeout(()=>{if(H()!=='#nutrition-cart')M.go('#nutrition-cart');},0);},true);
M.S231C={KAHI_CONTACT,KAHI_HOURS,when,sheet,phone:{norm:azPhone,fail:phoneFail,clear:phoneClear,reveal:kbReveal},branch:{maps:mapsHref,share:shareBranch}};
})();
