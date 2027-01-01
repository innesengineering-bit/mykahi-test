/* MyKAHI V3.1.239 · Faza 0 · Təhlükəsizlik — mərkəzi allergiya qaydası (bütün siyahılar, LançBox, FoodScan) və «Ətsiz» teqinin tərkibdən yoxlanması. Söndürücü YOXDUR (təhlükəsizlik). Mənbə: docs/product-audit/07 Faza 0.1–0.2 */
/* Agent F1. Audit: A2-M01 (LançBox), A2-M02 (karusel), A1-01 (FoodScan), A2-M03 («Ətsiz»), A2-M30 (gizlətmə çipi), A0 (hero). Kök: R2 — qoruma ekran-ekran idi.
   BİR funksiya: M.F0.risk(it) → 'known' (profildəki allergen yeməkdə: çip, pulsuz mətn, LançBox əsas yeməyi) | 'unverified' (tərkib təsdiqlənməyib) | 'ok'.
   Mövcud siyasət dəyişmir: «allergen yoxdur» deyilmir; məlum allergen → cm-care W2 təsdiq vərəqi + W1 checkout bloku; təsdiqlənməmiş → neytral qeyd.
   Yeni: (1) M.conflicts LançBox əsas yeməyinin allergenini (Balıqlı → Balıq, Teriyaki → Soya, Qlüten) və pulsuz mətnin ad/təsvirdə tapılmasını da qaytarır
   → W2/W1 avtomatik işləyir; (2) LançBox: allergiyalıya tərkibi naməlum yığım yalnız açıq təsdiqlə səbətə/ödənişə; (3) DOM keçidi (Z1 MutationObserver-i):
   tövsiyə karuselində məlum allergenli kart gizlənir, siyahılarda ⚠ nişanı, «Allergenlini gizlət» çipi; (4) FoodScan yaşıl ✓ yalnız allergiyasız və təsdiqli tərkibdə;
   (5) «Ətsiz»/vegetarian teqi ət/toyuq/balıq sözü olan yeməklərdən götürülür (window.KAHI_F0_MEATLESS_FIXED — aşpaz yoxlaması üçün). */
(function(){
'use strict';
const M=window.MK;if(!M||!M.ROUTES||!M.ACT||M.F0)return;
const R=M.ROUTES,A=M.ACT,t=M.t||(x=>x);
const E=M.E||(x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
const S=()=>M.ST||{};const P=()=>S().profile||{};const UI=()=>{const s=S();s.ui=s.ui||{};return s.ui;};
const fold=x=>String(x||'').toLocaleLowerCase('az').replace(/[ıi̇]/g,'i').replace(/ə/g,'e').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ğ/g,'g').replace(/ş/g,'s').replace(/ç/g,'c');
const ingN=x=>String((Array.isArray(x)?x[0]:x)||'');
const hasAl=()=>{const p=P();return (p.allergies||[]).length>0||!!String(p.allergyNote||'').trim();};
const Z=()=>M.Z1||null;
const byId=id=>(M.BYID||{})[id]||null;

/* ── 5) «Ətsiz» / vegetarian teqi — tərkibdə ət, toyuq, balıq, dəniz məhsulu varsa götürülür (yükləmədə, MK.boot-dan əvvəl) */
const LT='a-z0-9əıöüğşçâ';
const MEAT=new RegExp('(?:^|[^'+LT+'])(?:(toyuq|cücə(?!rt)|hindi(?!stan|ba)|hinduşka|dana|quzu|balıq|balığ|qızılbalıq|forel|dorado|tuna|salmon|somon|losos|krevet|karides|kalmar|midiya|ançous|anchov|kolbasa|sosis|vetçina|jambon|bekon|beykon|kotlet|qiymə|sucuq|pastırma|roastbeef|chicken|turkey|bacon|shrimp|prawn|salami|pepperoni)|(ət|əti|ətli|ham|beef|fish|meat)(?=$|[^'+LT+']))','g');
const meatHits=it=>{const tx=[it.n,it.d,it.sub,(it.ing||[]).map(ingN).join(' ')].filter(Boolean).join(' ').toLocaleLowerCase('az');const o=new Set();
 let m;MEAT.lastIndex=0;while((m=MEAT.exec(tx))){o.add(m[1]||m[2]);}
 (it.al||[]).forEach(a=>{if(a==='Balıq'||a==='Xərçəngkimilər')o.add('al:'+a);});return [...o];};
/* Lead düzəlişi (2026-12-04): sahib qərarı 15.11.2026 00:59 — «Ətsiz» = mal/quzu (qırmızı) əti yoxdur, toyuq/balıq ola bilər.
   Ona görə «Ətsiz» yalnız QIRMIZI ƏT və onun məmulatı olanda götürülür; «Vegetarian/Vegan» isə istənilən ət/toyuq/balıqda götürülür.
   Sahib «Ətsiz»-i hərfi mənada (heç bir ət yox) istəsə: STRICT_MEATLESS=true. */
const STRICT_MEATLESS=false;
const RED=/^(dana|quzu|kolbasa|sosis|vetçina|jambon|bekon|beykon|sucuq|pastırma|roastbeef|ham|beef|bacon|salami|pepperoni)$/;
const VEGT=/^(Ətsiz|Vegetarian|Vegan)$/i;
const FIXED=[];
(M.ITEMS||[]).forEach(it=>{if(!it||!Array.isArray(it.tags)||!it.tags.some(x=>VEGT.test(x)))return;const h=meatHits(it);if(!h.length)return;
 const red=h.some(x=>RED.test(x));
 const drop=x=>/^(Vegetarian|Vegan)$/i.test(x)||(/^Ətsiz$/i.test(x)&&(STRICT_MEATLESS||red));
 const rm=it.tags.filter(drop);if(!rm.length)return;it.tags=it.tags.filter(x=>!drop(x));FIXED.push({id:it.id,n:it.n,removed:rm,hit:h});});
window.KAHI_F0_MEATLESS_FIXED=FIXED;

/* ── LançBox əsas yeməyi → allergen (ada görə; aşpaz təsdiqi gözlənilir) */
const isLB=it=>!!it&&(it.lb||/^LB-/.test(String(it.id||'')));
const lbTy=it=>{const m=/^LB-([A-Z])/.exec(String(it&&it.id||''));if(m)return m[1];const n=fold(it&&it.n);return /baliq/.test(n)?'B':/etli/.test(n)?'E':/toyuq/.test(n)?'T':'';};
const LBAL={B:['Balıq'],T:['Soya','Qlüten'],E:[]}; /* Balıqlı = balıq; Toyuqlu = teriyaki sousu (adətən soya + buğda) */
const lbAl=ty=>{/* V3.1.514 CL: günün naharının tərkibi (M.LUNCH514, nc360 cədvəli); yoxdursa köhnə sabit siyahı */try{if(M.LUNCH514&&!/[?&]s514=0\b/.test(location.search+(()=>{try{return parent.location.search||''}catch(e){return ''}})())){const a=M.LUNCH514.al(ty);if(Array.isArray(a))return a.slice();}}catch(e){}return (LBAL[ty]||[]).slice();};

/* ── pulsuz mətnli allergiya: ad + təsvir + tərkib (M.freeHit yalnız tərkibə baxır) */
const STOP=new Set(['ile','ve','var','yox','olan','cox','ucun','allergiya','allergiyam','allerjim','allerji','hessasliq','hessasam','qida','meyve']);
function freeT(){const n=String(P().allergyNote||'').trim();if(!n)return [];const o=new Set();
 fold(n).split(/[,;\n]+/).forEach(ph=>{ph=ph.trim();if(ph.length>=3)o.add(ph);ph.split(/[\s.]+/).forEach(w=>{if(w.length>=3&&!STOP.has(w))o.add(w);});});return [...o];}
function extraKnown(it){if(!it||!hasAl())return [];const o=[];const A0=P().allergies||[];
 if(isLB(it))lbAl(lbTy(it)).forEach(a=>{if(A0.includes(a))o.push(a);});
 const T=freeT();if(T.length){const tx=fold([it.n,it.d,it.sub,(it.ing||[]).map(ingN).join(' '),(it.al||[]).join(' ')].filter(Boolean).join(' '));T.forEach(k=>{if(tx.includes(k))o.push(k);});}
 return o;}
if(typeof M.conflicts==='function'){const oC=M.conflicts;
 M.conflicts=function(it){let r=oC.apply(this,arguments)||[];try{const fr=r.map(x=>fold(String(x).replace(/^Allergiya:\s*/,'')));
  extraKnown(it).forEach(x=>{const f=fold(x);if(fr.some(y=>y===f||y.includes(f)))return;r=r.concat(['Allergiya: '+x]);fr.push(f);});}catch(e){console.error('f0 conflicts',e);}return r;};}

/* ── 1) BİR mərkəzi yoxlama */
function knownL(it){if(!it||!hasAl())return [];try{const z=Z();if(z&&z.knownOf)return z.knownOf(it);}catch(e){}
 const A0=P().allergies||[];return (it.al||[]).filter(a=>A0.includes(a)).map(x=>t(x)).concat(extraKnown(it));}
function unv(it){if(!it)return false;if(!Array.isArray(it.al))return true;if(Array.isArray(it.alInf)&&it.alInf.length)return true;
 if(isLB(it))return true; /* «günün menyusu», salat, içki — tərkib məlumatı yoxdur [təsdiqlənməyib] */
 try{const z=Z();return !!(z&&z.unvItem&&z.unvItem(it));}catch(e){return true;}}
/* risk(it[, profile]) — profile verilməsə cari profil; başqa profil yalnız allergiya olub-olmamasını dəyişir (Z1 cari profili oxuyur) */
function risk(it,prof){if(!it)return 'ok';if(prof&&!((prof.allergies||[]).length||String(prof.allergyNote||'').trim()))return 'ok';if(!hasAl())return 'ok';
 if(knownL(it).length)return 'known';return unv(it)?'unverified':'ok';}
const UNV_L=()=>t('Tərkib təsdiqlənməyib — KAHI-dan soruş');
const alList=()=>{try{const z=Z();if(z&&z.alList)return z.alList();}catch(e){}const a=(P().allergies||[]).map(x=>t(x));const n=String(P().allergyNote||'').trim();if(n)a.push(n);return a;};
const CB=()=>{try{const z=Z();return z&&z.CBTN?z.CBTN():'';}catch(e){return '';}};

/* ── təsdiq vərəqi: tərkibi təsdiqlənməmiş (LançBox) — səbətə / ödənişə yalnız açıq təsdiqlə */
const ack=()=>{const u=UI();return u.f0ack=u.f0ack||{};};
function sheetU(items,yesLbl,onYes){const z=Z();const nm=items.map(x=>x.n).join(', ');
 const html=`<b class="h2">⚠ ${t('Tərkib təsdiqlənməyib — KAHI-dan soruş')}</b>
  <ul class="w2l">${items.map(x=>`<li><b>${E(x.n)}</b> — ${isLB(x)?t('əsas yemək, salat və ya içkinin tərkibi mətbəx tərəfindən təsdiqlənməyib'):t('tərkib mətbəx tərəfindən təsdiqlənməyib')}</li>`).join('')}</ul>
  <p>${t('Allergiyan')}: <b style="display:inline">${E(alList().join(', '))}</b>. ${t('Bu yeməkdə allergen olub-olmadığı dəqiq deyil. Allergiyan ciddidirsə, əvvəlcə KAHI-ya zəng et.')}</p>`;
 const no=()=>{if(M.toast)M.toast(t('Səbətə əlavə olunmadı — başqa yemək seç'));};
 const btns=[[t('Əlavə etmə'),no,'pri'],[yesLbl,()=>{try{onYes();}catch(e){console.error('f0 yes',e);}},'danger'],[t('KAHI ilə əlaqə — zəng et'),()=>{try{A.z1call();}catch(e){}},'o'],[t('Bağla'),no,'esc']];
 if(z&&z.zSheet){z.zSheet(html,btns,t('Tərkib təsdiqlənməyib'));return;}
 if(window.confirm(t('Tərkib təsdiqlənməyib')+': '+nm+'. '+yesLbl+'?'))onYes();} /* ehtiyat */

/* ── 2) LançBox */
const K=()=>M.KIT27||null;
const lbCfg=()=>{const k=K();if(!k||!k.cfgOf)return null;try{return k.cfgOf((UI().kit27)||{});}catch(e){return null;}};
if(typeof A.k27add==='function'){const oAdd=A.k27add;
 A.k27add=function(){const args=arguments,self=this;
  try{const k=K();const c=lbCfg();const btn=document.querySelector('#view [data-act="k27add"]');
   if(hasAl()&&k&&c&&!(btn&&btn.getAttribute('aria-disabled')==='true')&&!(k.alInfo&&k.alInfo(c).bad.length)){
    const id=k.idOf(c);k.reg(id,c);const it=byId(id);
    if(it&&risk(it)==='unverified'&&!ack()[id]){sheetU([it],t('Bilirəm, yenə də əlavə et'),()=>{ack()[id]=1;M.save();oAdd.apply(self,args);});return;}}}catch(e){console.error('f0 lb',e);}
  return oAdd.apply(this,arguments);};}
const cartUnvLB=()=>((S().cart||[]).filter(c=>c&&c.q>0).map(c=>byId(c.id)).filter(it=>it&&isLB(it)&&risk(it)==='unverified'&&!ack()[it.id]));
if(typeof A.order==='function'){const oO=A.order;
 A.order=function(){const args=arguments,self=this;
  try{if(hasAl()){const L=cartUnvLB();if(L.length){sheetU(L,t('Bilirəm, yenə də sifariş edirəm'),()=>{L.forEach(x=>{ack()[x.id]=1;});M.save();A.order.apply(self,args);});return;}}}catch(e){console.error('f0 order',e);}
  return oO.apply(this,arguments);};}
function lbOut(h){if(!hasAl())return h;const A0=P().allergies||[];
 h=h.replace(/(<button class="chip k27ty"[^>]*data-v="([A-Z])"[^>]*>)([\s\S]*?)(<\/button>)/g,(m0,a,ty,x,z)=>{const k=lbAl(ty).filter(y=>A0.includes(y));
  if(!k.length||x.indexOf('f0lbp')>=0)return m0;return a+x+`<small class="pill r f0lbp">⚠ ${E(k.map(t).join(', '))}</small>`+z;});
 const c=lbCfg();if(!c)return h;const k=lbAl(c.ty).filter(y=>A0.includes(y));const all=lbAl(c.ty);
 if(all.length)h=h.replace(/(<small class="muted k222a">)([^<:]*):\s*([^<]*?)(\s*<span class="k222s">)/,(m0,a,lbl,lst,z)=>{const ex=all.map(x=>t(x)+' ('+t('əsas yemək')+')');
  const keep=lst.trim()&&lst.trim()!==t('qeyd olunmayıb')?[lst.trim()]:[];return a+lbl+': '+E(ex.join(', '))+(keep.length?', '+keep.join(', '):'')+z;});
 if(h.indexOf('f0lbw')<0){const w=k.length?`<p class="warn24 f0lbw" role="alert"><b>⚠ ${t('Bu lançın əsas yeməyində allergenin var')}: ${E(k.map(t).join(', '))}.</b> ${t('Səbətə yalnız təsdiqlə düşür. Başqa lanç seçməyin tövsiyə olunur.')}</p>`
   :`<p class="note w f0lbw" role="note">⚠ ${t('Allergiyan var')} (${E(alList().join(', '))}): ${t('lançın tərkibi mətbəx tərəfindən təsdiqlənməyib — səbətə əlavə etməzdən əvvəl təsdiqin soruşulacaq.')}</p>`;
  const i=h.indexOf('<div class="k27buy">');if(i>=0)h=h.slice(0,i)+w+h.slice(i);}
 return h;}
function ckOut(h){if(!hasAl()||h.indexOf('f0ck')>=0)return h;const L=((S().cart||[]).filter(c=>c&&c.q>0).map(c=>byId(c.id)).filter(it=>it&&isLB(it)&&risk(it)==='unverified'));if(!L.length)return h;
 const n=`<p class="note w f0ck cm230keep">⚠ ${t('LançBox — tərkib təsdiqlənməyib')}: <b style="display:inline">${E(L.map(x=>x.n).join(', '))}</b>. ${t('Allergen olub-olmadığı dəqiq deyil.')}${L.some(x=>!ack()[x.id])?' '+t('Ödənişdən əvvəl təsdiqin soruşulacaq.'):''}</p>`;
 const i=h.search(/<button class="btn full[^"]*" data-act="order"/);return i>=0?h.slice(0,i)+n+h.slice(i):h;}

/* ── 3) FoodScan */
function scanOut(h){const it=byId((UI().q23||{}).scan);if(!it||h.indexOf('q23r')<0)return h;const r=risk(it);const al=hasAl();
 let pill=null,cls='',extra='';
 if(r==='known'){const k=knownL(it);pill=`<span class="pill r">⚠ ${t('Allergenin var')}: ${E(k.join(', '))}</span>`;cls='w';
  extra=`<small class="f0sc">${t('Profilindəki allergen bu yeməyin tərkib məlumatında qeyd olunub. Allergiyan ciddidirsə, bu yeməyi seçmə.')}</small>`;}
 else if(r==='unverified'){pill=`<span class="pill w">⚠ ${UNV_L()}</span>`;cls='w';
  extra=`<small class="f0sc">${t('Allergiyan')} (${E(alList().join(', '))}) ${t('üçün bu yemək yoxlanmayıb — tərkibin bir hissəsi mətbəx tərəfindən təsdiqlənməyib.')}</small>${CB()}`;}
 else if(al){pill=`<span class="pill">ⓘ ${t('Allergenin qeyd olunmayıb')}</span>`;
  let neu='';try{const z=Z();neu=z&&z.neu?z.neu(alList()):'';}catch(e){}extra=`<small class="f0sc">${E(neu||t('Tərkib məlumatı mətbəx tərəfindən təsdiqlənməyib. Əmin olmaq üçün KAHI-ya zəng et'))}.</small>${CB()}`;}
 else if(unv(it)&&/class="pill ok"/.test(h)){pill=`<span class="pill">ⓘ ${t('Tərkib təsdiqlənməyib')}</span>`;}
 if(!pill)return h;
 return h.replace(/(<section class="card q23r)([^"]*)("[^>]*>[\s\S]*?)<span class="pill (?:r|ok)">[^<]*<\/span>([\s\S]*?)(<button class="btn o full"|<\/section>)/,(m0,a,c0,b,mid,z)=>{
  const keepBad=/class="pill r"/.test(m0)&&r==='ok'; /* «Ətsiz» səbəbi */
  if(keepBad)return m0;return a+(cls&&c0.indexOf(cls)<0?' '+cls:c0)+b+pill+mid+(mid.indexOf('f0sc')<0?extra:'')+z;});}

/* ── V3.1.244 · M2 (QERARLAR_REYESTRI C, vəkalətlə qərar 2026-12-04): müştəriyə «Ətsiz» → «Qırmızı ətsiz» (mal və qoyun əti yoxdur; toyuq və balıq ola bilər).
   Data açarı «Ətsiz» və qayda (STRICT_MEATLESS, RED) dəyişmir; Vegetarian/Vegan ciddi qalır. Yalnız ekran mətni; söndürücü ?s244=0.
   + f1-commerce.js-in CSS-i (#f1c240) burada — f1 ölçü həddi (≤48 KB). */
const Q244=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return !/[?&]s244=0\b/.test(s);})();
const cust=()=>{try{return localStorage.getItem('kahi_sahib')!=='1';}catch(e){return true;}};
const css=document.createElement('style');css.id='f1c240';css.textContent=`
.f1hid{display:none!important}
.f1sa{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0}.f1sa .btn{min-height:44px;flex:1 1 auto}
.f1dish{display:block;margin-top:3px;font-size:13px;line-height:1.4;font-weight:600;color:#22191D}
.f1dish i{font-style:normal;font-weight:500;color:#5d5559}
.f1lbl{display:block;margin:6px 0 2px;padding:6px 10px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:13px;color:#22191D}
.f1late{margin:8px 0;padding:10px 12px;border-radius:12px;background:#FFF6E5;border:1px solid #F0DDB5;font-size:14px;line-height:1.45;color:#22191D}
.f1late .btn{margin-top:8px;min-height:44px}
.f1fee{display:block;margin:8px 0 0;font-size:13px;color:#5d5559}
.f1zh{display:block;margin-top:4px;font-size:13px;color:#8A2F1F;font-weight:600}
.f1sim{display:block;margin:10px 0 0;font-size:12.5px;color:#5d5559}
span.f1sim{display:inline;margin:0;font-size:inherit}
.f1o{display:flex;flex-direction:column;align-items:flex-start;gap:2px;width:100%;min-height:48px;padding:10px 12px;margin:0 0 8px;border-radius:12px;border:1px solid #E4DCD6;background:#fff;color:#22191D;text-align:left;font:inherit}
.f1o[aria-checked="true"]{border-color:#7A1F2B;box-shadow:inset 0 0 0 1px #7A1F2B;background:#FBF3F2}
.f1o small{color:#5d5559}
.f1new summary{min-height:44px;display:flex;align-items:center;cursor:pointer;font-weight:600}
.f1err{color:#8A2F1F;font-size:13px;margin:6px 0 0}
.f1ph{display:block;margin:6px 0 0;font-size:13px;color:#5d5559}
.f1nt{display:block;margin:10px 0}.f1nt textarea{width:100%;box-sizing:border-box;min-height:56px;margin-top:4px;padding:8px 10px;border-radius:12px;border:1px solid #CFC6C0;font:inherit}
.f1nt small{display:block;margin-top:4px;font-size:12.5px}.f1kc{margin:0 0 8px}
#view .li:has(> .step) > .t{min-width:0;flex:1 1 0}#view .li:has(> .step) .pill{white-space:normal;max-width:100%;overflow-wrap:anywhere}#view .li > .step{flex:none}
.app.th82 .f1dish,.app.th82 .f1lbl,.app.th82 .f1late{color:inherit}
small.f1zq{color:#22191D;font-weight:500}
.f1ll,.f1lt,.tim-hero .tim-sub{white-space:pre-line}
.f1min{border-color:#E8B4AC;background:#FDF1EF}
.f0et{display:block;font-size:12.5px;margin-top:2px}
@media (prefers-reduced-motion:reduce){.f1late,.f1o{transition:none!important;animation:none!important}}`;
document.head.appendChild(css);
const RED_TX='Mal və qoyun əti yoxdur; toyuq və balıq ola bilər';
const ETZ=/(?<!\p{L}|[Qq]ırmızı )(Ə|ə)tsiz/gu;
function relabel(root){if(!Q244||!root||!cust())return;const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];let n;while((n=tw.nextNode()))L.push(n);
 L.forEach(n=>{const x=n.nodeValue;if(!x||(x.indexOf('tsiz')<0&&x.indexOf('quzu əti')<0))return;const p=n.parentNode;if(p&&/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName))return;
  const y=x.replace(ETZ,(m,c)=>(c==='Ə'?'Qırmızı':'qırmızı')+' ətsiz').replace(/Mal və quzu əti yoxdur; toyuq ola bilər/g,t(RED_TX));if(y!==x)n.nodeValue=y;});
 root.querySelectorAll('[data-act="st5diet"] .grow').forEach(g=>{if(!g.querySelector('.f0et')){const s=document.createElement('small');s.className='muted f0et';s.textContent=t('mal və qoyun əti yoxdur; toyuq və balıq ola bilər');g.appendChild(s);}});
 /* kartda qısa izah (QERARLAR_REYESTRI C) */
 const ex=t('Qırmızı ətsiz')+': '+t('mal və qoyun əti yoxdur; toyuq və balıq ola bilər');
 root.querySelectorAll('.tag,[data-act="tag"][data-v="Ətsiz"]').forEach(e=>{if(/^Qırmızı ətsiz$/.test(e.textContent.trim())&&e.title!==ex)e.title=ex;});
 if(/^#nutrition-meal-/.test(location.hash))root.querySelectorAll('.tags').forEach(g=>{if([...g.children].some(e=>e.title===ex)&&!(g.nextElementSibling&&g.nextElementSibling.classList.contains('f0et'))){const s=document.createElement('small');s.className='muted f0et';s.textContent=ex;g.after(s);}});}
const relAll=()=>{try{relabel(document.getElementById('view'));document.querySelectorAll('.s231sh').forEach(relabel);}catch(e){console.error('f0 relabel',e);}};

/* ── ən xarici route sarğısı (Z1-dən sonra) */
const wrapR=(k,fn)=>{const o=R[k];if(typeof o!=='function')return;R[k]=function(){const r=o.apply(this,arguments);if(!r||typeof r[1]!=='string')return r;let h=r[1];try{h=fn(h,arguments);}catch(e){console.error('f0 '+k,e);}return h===r[1]?r:[r[0],h];};};
wrapR('lunchbox',lbOut);wrapR('scan',scanOut);wrapR('checkout',ckOut);

/* ── DOM keçidi: karusel, siyahılar, axtarış, hero — bir yerdə (Z1-in MutationObserver-inə qoşulur) */
const CSS=`#view .f0x{display:none!important}
#view .f0b{display:inline-block;margin-top:4px;font-size:12px;line-height:1.3;white-space:normal}
#view .k34r .f0b{display:block;width:auto;max-width:100%;margin-top:4px;white-space:normal;overflow:visible;text-overflow:clip}
#view .f0n{margin:6px 0 12px;font-size:13.5px}
#view .k34lbc .f0lbp,#view .k27ty .f0lbp{display:block;margin-top:3px;font-size:11.5px}
#view .f0sc{display:block;margin-top:6px;line-height:1.4}
#view .chip.f0fit[aria-pressed="true"]{outline:2px solid #B3261E;outline-offset:1px}`;
(function(){const s=document.createElement('style');s.id='f0safety';s.textContent=CSS;document.head.appendChild(s);})();
const fitOn=()=>!!UI().f0fit;
const idOfEl=el=>{const b=el.matches('[data-go^="#nutrition-meal-"]')?el:el.querySelector('[data-go^="#nutrition-meal-"]');if(b)return String(b.dataset.go).replace('#nutrition-meal-','');const a=el.querySelector('[data-act="add"][data-id]');return a?a.dataset.id:'';};
function badge(el,it,r,where,short){const own=[...el.querySelectorAll('.f0b')];const pills=[...el.querySelectorAll('.pill,.un195,.z1b')].filter(p=>!p.classList.contains('f0b')).map(p=>p.textContent);
 let want='';
 if(r==='known'){const k=knownL(it);if(!pills.some(p=>/Allergen/.test(p)&&k.every(x=>p.indexOf(x)>=0)))want=`⚠ ${t('Allergen')}: ${k.join(', ')}`;}
 else if(r==='unverified'){if(!pills.some(p=>/təsdiqlənməyib/.test(p)))want=short?`⚠ ${t('Tərkib təsdiqlənməyib')}`:`⚠ ${UNV_L()}`;}
 const cur=own.map(x=>x.textContent).join('|');if(cur===want)return;own.forEach(x=>x.remove());if(!want)return;
 const s=document.createElement('small');s.className='pill '+(r==='known'?'r':'w')+' f0b';s.textContent=want;(where||el).appendChild(s);}
function setHide(el,on){if(el.classList.contains('f0x')!==on)el.classList.toggle('f0x',on);}
/* yemək səhifəsi: foto şübhəsi — müştərinin allergeni ilə üst-üstə düşürsə (ph530.js) */
function phPage(v){const m=/^#nutrition-meal-(K\d+)/.exec(location.hash);const PH=window.KAHI_PH;const D=m&&PH?PH.of(m[1],P()):[];const sig=D.length?m[1]+':'+D.map(d=>d.a).join(','):'';
 const own=v.querySelector('.f0ph');if(own&&own.dataset.k===sig)return;if(own)own.remove();if(!sig)return;const b=v.querySelector('[data-act="add"][data-id="'+m[1]+'"]');const c=b&&(b.closest('.card')||b.parentElement);if(!c)return;
 const s=document.createElement('p');s.className='note w f0ph cm230keep';s.dataset.k=sig;s.setAttribute('role','note');s.innerHTML='⚠ <span>'+D.map(d=>`<b style="display:inline">${E(t(d.a))}</b>: <span>${E(t(d.msg))}</span>`).join('<br>')+'</span>';c.before(s);}
function pass(){const v=document.getElementById('view');if(!v)return;const al=hasAl();
 /* təsdiqlər: səbətdən çıxan yemək — təsdiq də silinir */
 const a=UI().f0ack;if(a){const inC=new Set((S().cart||[]).filter(c=>c&&c.q>0).map(c=>c.id));Object.keys(a).forEach(id=>{if(!inC.has(id))delete a[id];});}
 /* tövsiyə karuseli «KAHI-dan seçmələr» (+ «Bu günün seçimi»): məlum allergen — gizlədilir; təsdiqlənməmiş — ⚠ */
 v.querySelectorAll('.k34pop').forEach(pop=>{let vis=0;pop.querySelectorAll('.k34r').forEach(b=>{const it=byId(idOfEl(b));const r=al&&it?risk(it):'ok';setHide(b,r==='known');if(r!=='known')vis++;
   badge(b,it,r==='known'?'ok':r,b.querySelector('.k34rt')||b,1);});
  let n=pop.nextElementSibling&&pop.nextElementSibling.classList.contains('f0n')?pop.nextElementSibling:null;
  if(!vis&&!n){n=document.createElement('p');n.className='note f0n';n.textContent=t('Allergiyana görə bu seçmələr gizlədilib — bütün menyuda ⚠ nişanı ilə görünür.');pop.after(n);}else if(vis&&n)n.remove();
  setHide(pop,!vis);});
 v.querySelectorAll('.k34pk').forEach(b=>{const it=byId(idOfEl(b));const r=al&&it?risk(it):'ok';setHide(b,r==='known');});
 /* «Bu günün masası» hero: məlum allergenli yemək heç vaxt (ti-menu safe() ilə eyni qayda; ehtiyat) */
 v.querySelectorAll('.tim-hero').forEach(hh=>{const id=idOfEl(hh);if(!id)return;const it=byId(id);setHide(hh,!!(al&&it&&risk(it)==='known'));});
 phPage(v);
 /* siyahılar (Bütün menyu / axtarış / kateqoriya / Bu gün nə yeyim / təkliflər / sevimlilər) */
 const fit=al&&fitOn();
 v.querySelectorAll('.dish').forEach(d=>{const it=byId(idOfEl(d));if(!it)return;const r=al?risk(it):'ok';setHide(d,fit&&r==='known');badge(d,it,r,d.querySelector('.t')||d);});
 /* LançBox qısa kartları (Toyuqlu · Ətli · Balıqlı) */
 const A0=P().allergies||[];
 v.querySelectorAll('.k34lbc button').forEach(b=>{const n=fold(b.textContent);const ty=/baliq/.test(n)?'B':/toyuq/.test(n)?'T':/etli/.test(n)?'E':'';
  const k=lbAl(ty).filter(x=>A0.includes(x));const own=b.querySelector('.f0lbp');const want=k.length?'⚠ '+k.map(t).join(', '):'';
  if((own?own.textContent:'')===want)return;if(own)own.remove();if(want){const s=document.createElement('small');s.className='pill r f0lbp';s.textContent=want;b.appendChild(s);}});
 /* «Allergenlini gizlət» çipi + say */
 v.querySelectorAll('.v170').forEach(box=>{const row=box.querySelector('.chips.wrap');let c=box.querySelector('.f0fit');
  if(al&&row&&!c){c=document.createElement('button');c.type='button';c.className='chip f0fit';c.dataset.act='f0fit';c.textContent=t('Allergenlini gizlət');row.appendChild(c);}
  if(!al&&c)c.remove();if(c&&c.getAttribute('aria-pressed')!==String(fit))c.setAttribute('aria-pressed',String(fit));
  recount(box);});}
function recount(box){const k=box.querySelector('.kcnt');if(!k)return;const all=[...box.querySelectorAll('.v170c')];const n=all.filter(d=>!d.hidden&&!d.classList.contains('f0x')).length;
 const hid=all.filter(d=>!d.hidden&&d.classList.contains('f0x')).length;const txt=n+' '+t('yemək')+(hid?' · '+hid+' '+t('allergenli gizlədilib'):'');
 if((hid||k.textContent.indexOf('gizlədilib')>=0)&&k.textContent!==txt)k.textContent=txt;
 const e=box.querySelector('.v170e');if(e&&e.hidden!==(n>0))e.hidden=n>0;}
A.f0fit=()=>{const u=UI();u.f0fit=!u.f0fit;try{M.save();}catch(e){}pass();if(M.toast)M.toast(u.f0fit?t('Allergenli yeməklər gizlədildi'):t('Bütün yeməklər göstərilir'));};
if(M.INPUT&&typeof M.INPUT.v170q==='function'){const oQ=M.INPUT.v170q;M.INPUT.v170q=function(){const r=oQ.apply(this,arguments);try{pass();}catch(e){console.error('f0 q',e);}return r;};}
const run=()=>{try{pass();}catch(e){console.error('f0 dom',e);}relAll();};
const z=Z();if(z&&z.onMut)z.onMut(run);else{let q=0;const mo=new MutationObserver(()=>{if(q)return;q=1;requestAnimationFrame(()=>{q=0;run();});});
 const st=()=>{const v=document.getElementById('view');if(v)mo.observe(v,{childList:true,subtree:true});run();};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',st);else st();}
window.addEventListener('hashchange',()=>setTimeout(run,60));

/* AL5 (31.12.2026, söndürücü yoxdur): allergen YAZISI üçün bir mənbə. Boş siyahı heç yerdə «yoxdur / uyğundur / təhlükəsiz» deyil:
   tərkibi məlum olmayan (sous, marinad, hazır məhsul, KAHI naharı) → «Tərkib tam təsdiqlənməyib»; məlum tərkib, qeyd yoxdur → «Allergen qeyd olunmayıb». Test: tools/allergen_text_test.cjs */
const unvTxt=it=>{if(!it||!Array.isArray(it.al))return true;if(it.kahi||it.alPartial||isLB(it)||(Array.isArray(it.alInf)&&it.alInf.length))return true;
 try{if(M.Z1&&M.Z1.unvItem&&M.Z1.unvItem(it))return true;}catch(e){return true;}
 return (it.st||[]).some(x=>/marinad|sous|hazır məhsul/i.test(String(x)));};
const alTxt=it=>{const L=((it&&it.al)||[]).map(x=>t(x)).join(', ');const u=unvTxt(it)?t('Tərkib tam təsdiqlənməyib'):'';return L?L+(u?' · '+u:''):(u||t('Allergen qeyd olunmayıb'));};
/* profilə görə nişan: [yazı, sinif] — müsbət («uyğundur») iddia yoxdur */
const alBadge=it=>{const r=risk(it);return r==='known'?['⚠ '+t('profilinə uyğun deyil'),'r']:r==='unverified'||unvTxt(it)?[(hasAl()?'⚠ ':'')+t('Tərkib tam təsdiqlənməyib'),hasAl()?'w':'s']:hasAl()?[t('Allergenin qeyd olunmayıb'),'s']:((it&&it.al)||[]).length?null:[t('Allergen qeyd olunmayıb'),'s'];};
M.F0={risk,known:knownL,unverified:unv,lbAl,isLB,meatHits,FIXED,unvTxt,alTxt,alBadge};
})();
