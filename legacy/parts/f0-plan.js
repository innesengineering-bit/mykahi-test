/* MyKAHI V3.1.239 · Faza 0 · Plan — Planım həmişə bu günü açır, xüsusi hal sifariş qaydası, plan↔porsiya şəffaflığı, zülal. Söndürücü: ?s239=0. Mənbə: docs/product-audit/07 Faza 0.5–0.6 */
/* Bu fayl yalnız mövcud funksiyaları sarır (app.html, nutrition-*, ti-plan.js-ə toxunmur):
   1) A5-01 — Planım yeni gündə və kənardan girişdə (Bu gün → «Planıma bax», tab) həmişə BU GÜNÜ açır (ui.f0pd = planDay-in saxlandığı tarix).
   2) A5-02 — xüsusi hal (M.SP49.needsDoc: hamiləlik/əmizdirmə/xroniki xəstəlik, dietoloq təsdiqi yoxdur) — səbətə HƏR yol (plan, menyu, gün, paket)
      əvvəl təsdiq pəncərəsi; abunə bloku qalır, amma xəbərdarlıq abunə səhifəsinin ƏVVƏLİNDƏ göstərilir.
      QAYDA TƏKLİFDİR — Dr. Emil təsdiqi gözlənilir (blok, yoxsa xəbərdarlıq). Müştəriyə göstərilmir.
   3) A3-G3/G29 — plan porsiyası (gizli ×0,7–1,6) ilə KAHI standart porsiyası kartda yan-yana; gün cəmi «sifariş etsən ~X kkal» (>10% fərq).
   4) A3-G1/G2/G10 — zülal: BKİ ≥ 30-da düzəlişli çəki (Devine IBW + 0,4×(faktiki − IBW)) — C.need/C.needBC sarğısı ilə bütün ekranlarda eyni hədəf
      (DÜSTUR TƏKLİFDİR — Dr. Emil təsdiqi gözlənilir; etiket yalnız sahib rejimində). Gün planında zülal < 80% — dürüst ipucu + bir toxunuşla zülallı əvəz.
   5) A3-G4 — «Yedim» anında snapşot (yemək, kkal, zülal) ui-də yox, ST.eatSnap-da; qəbul cəmi snapşotdan; yeyilmiş öyün dəyişdirilmir. ST.eaten formatı dəyişmir. */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})(); /* srcdoc iframe-də location.search boşdur */
const N246=!/[?&]s246=0\b/.test(QS); /* V3.1.246b: yığcam öyün kartı */
if(/[?&]s239=0\b/.test(QS)){window.F0PLAN_OFF=true;return;}
const M=window.MK;if(!M||!M.ACT||!M.ROUTES)return;
const A=M.ACT,R=M.ROUTES,C=M.C||{};
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const S=()=>M.ST||{};
const P=()=>(S().profile||{});
const UI=()=>{const s=S();return s.ui||(s.ui={});};
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const TD=()=>{try{return M.TODAY();}catch(e){return '';}};
const tDow=()=>{try{return M.todayDow();}catch(e){return 1;}};
const save=()=>{try{M.save&&M.save();}catch(e){}};
const fx=n=>String(Math.round(n*100)/100).replace('.',',');
const pk=k=>{const m=/^(\d+)[:_](\d+)$/.exec(String(k||''));return m?{d:+m[1],i:+m[2]}:null;};
const mealAt=k=>{const x=pk(k);if(!x)return null;try{return M.mealOf(x.d,x.i);}catch(e){return null;}};
const eatenKeys=d=>{try{return M.eatenOn(M.dateOfDow(d))||[];}catch(e){return [];}};
const isEaten=k=>{const x=pk(k);return !!x&&eatenKeys(x.d).includes(x.d+':'+x.i);};

const CSS=`
.f0por{display:block;margin-top:3px;font-size:12.5px;line-height:1.35;color:#5d4a1f;background:#FBF3DF;border-radius:8px;padding:4px 8px}
.f0por b{font-weight:700}
.f0por.f0pc{display:block;margin:6px 0 0;font-size:12.5px;line-height:1.3;padding:5px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.f0pq{opacity:.75}
.meal .un195.f0un{white-space:nowrap;border-radius:8px;font-size:11.5px;line-height:1.25;padding:2px 7px;margin:3px 0;display:inline-block;max-width:100%}
.f0day{display:grid;gap:8px;margin:8px 0 10px}
.f0day .f0b{padding:10px 12px;border-radius:16px;border:1px solid #E7DCC4;background:#FFFBF2;font-size:13.5px;line-height:1.4;color:#22191D}
.f0day .f0b.pr{border-color:#CFE0C8;background:#F7F9EC}
.f0day .f0b b{font-weight:700}
.f0day .f0b button{display:block;margin-top:8px;min-height:44px;width:100%;text-align:left;padding:8px 12px;border-radius:12px;border:1px solid #4F6A1E;background:#fff;color:#2f3f12;font:inherit;font-weight:700;cursor:pointer}
.f0day .f0b button small{display:block;font-weight:500;color:#5d5559}
.f0lock{opacity:.75}
.f0snap{display:block;font-size:12px;color:#5d5559;margin-top:2px}
.f0sp{margin:0 0 12px;padding:12px 14px;border-radius:16px;border:1px solid #E9C46A;background:#FFF6DC;color:#3a2e10;font-size:14px;line-height:1.45}
.f0sp b{display:block;font-size:15px;margin-bottom:4px}
.f0sp button{margin-top:8px;min-height:44px}
.f0pn{font-size:12.5px;color:#5d5559;display:block;margin-top:6px;line-height:1.4}
.f0pn .own{color:#8A4B00;font-weight:600}
.f0sh{position:fixed;inset:0;z-index:95;display:flex;align-items:flex-end;justify-content:center}
.f0sh .bd{position:absolute;inset:0;background:rgba(20,16,18,.45)}
.f0sh .pn{position:relative;width:100%;max-width:520px;max-height:85vh;overflow:auto;background:#fff;color:#22191D;border-radius:22px 22px 0 0;padding:20px 16px calc(16px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.18)}
.f0sh .pn b.h{display:block;font-size:18px;margin:0 0 6px}
.f0sh .pn p{margin:0 0 10px;font-size:15px;line-height:1.45;color:#22191D}
.f0sh .bt{display:flex;flex-direction:column;gap:8px;margin-top:14px}
.f0sh .bt .btn{min-height:48px}
`;
function style(){if(document.getElementById('f0plancss'))return;const s=document.createElement('style');s.id='f0plancss';s.textContent=CSS;document.head.appendChild(s);}

/* ── ortaq alt pəncərə ── */
function closeSheet(){document.querySelectorAll('.f0sh').forEach(x=>x.remove());}
function sheet(html,btns){closeSheet();style();const w=document.createElement('div');w.className='f0sh cm230keep';
 w.innerHTML=`<div class="bd"></div><div class="pn" role="dialog" aria-modal="true" aria-labelledby="f0shh">${html}<div class="bt"></div></div>`;
 const bt=w.querySelector('.bt');
 btns.forEach(([l,fn,k])=>{const b=document.createElement('button');b.type='button';b.className='btn full'+(k==='pri'?'':' o');b.textContent=l;
  b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();closeSheet();if(fn)fn();});bt.appendChild(b);});
 w.querySelector('.bd').addEventListener('click',closeSheet);
 w.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();});
 document.body.appendChild(w);setTimeout(()=>{const f=w.querySelector('.bt button');if(f)f.focus();},30);return w;}
window.addEventListener('hashchange',closeSheet);

/* ═════ 4a · Zülal hədəfi (A3-G2, G10) ═════
   BKİ ≥ 30: zülal = əmsal × düzəlişli çəki; IBW (Devine): kişi 50 + 2,3×(düym − 60), qadın 45,5 + 2,3×(düym − 60); ABW = IBW + 0,4×(faktiki − IBW).
   Əmsallar mövcud koddakı kimidir (arıqlama 1,4 · saxlama 1,2 · əzələ 1,8 · enerji 1,4). TƏKLİF — Dr. Emil təsdiqi gözlənilir.
   C.need / C.needBC sarılır → M.needOf() hər ekranda (nəticə, plan, Bu gün, göstəricilər, optimallaşdırıcı) eyni hədəfi verir. */
const PROT={lose:1.4,keep:1.2,muscle:1.8,energy:1.4};
function ibw(p){if(!p||!p.height||!p.sex)return null;const inch=p.height/2.54;return (p.sex==='m'?50:45.5)+2.3*(inch-60);}
function adjP(p,r){try{if(!r||!p||!p.weight||!p.height||r.pBy==='ffm'||r.pBy==='min12')return r;const bmi=p.weight/Math.pow(p.height/100,2);if(bmi<30)return r;
 const I=ibw(p);if(!I||I<=0||I>=p.weight)return r;const abw=I+0.4*(p.weight-I);const k=PROT[p.goal]||1.2;const pg=Math.round(k*abw);if(!(pg<r.p))return r;
 const c=Math.max(0,Math.round(((+r.kcal||0)-pg*4-(+r.f||0)*9)/4));
 return Object.assign({},r,{p:pg,c,pAdj:{bmi:Math.round(bmi*10)/10,ibw:Math.round(I*10)/10,abw:Math.round(abw*10)/10,k,was:r.p}});}catch(e){return r;}}
if(typeof C.need==='function'){const oN=C.need;C.need=function(p){return adjP(p,oN.apply(this,arguments));};}
if(typeof C.needBC==='function'){const oB=C.needBC;C.needBC=function(p){return adjP(p,oB.apply(this,arguments));};}

/* ═════ 5 · Qeyd snapşotu (A3-G4) ═════ ST.eatSnap = {tarix: {"d:i": {dish,kcal,p,f,c}}}; ST.eaten olduğu kimi qalır */
function snapStore(){const s=S();if(!s.eatSnap||typeof s.eatSnap!=='object')s.eatSnap={};return s.eatSnap;}
let SNAP_BUSY=false;
function syncSnap(){if(SNAP_BUSY)return;SNAP_BUSY=true;try{const k=TD();if(!k)return;const e=(S().eaten||{})[k]||[];const st=snapStore();const cur=st[k]||{};let ch=false;
 e.forEach(key=>{if(cur[key])return;const m=mealAt(key);if(!m)return;cur[key]={dish:m.dish,kcal:+m.kcal||0,p:+m.p||0,f:+m.f||0,c:+m.c||0};ch=true;});
 Object.keys(cur).forEach(key=>{if(!e.includes(key)){delete cur[key];ch=true;}});
 if(ch){st[k]=cur;Object.keys(st).forEach(d=>{if(d<(M.addDays?M.addDays(k,-60):''))delete st[d];});save();}}catch(e){}finally{SNAP_BUSY=false;}}
if(typeof M.dayStat==='function'){const oDS=M.dayStat;M.dayStat=function(k){const r=oDS.apply(this,arguments);try{if(k===TD())syncSnap();const sn=(snapStore()||{})[k];if(!r||!sn)return r;
 let kc=0,pr=0;(r.ms||[]).forEach(m=>{if(!m||!(r.e||[]).includes(m.key))return;const s=sn[m.key];kc+=s?s.kcal:m.kcal;pr+=s?s.p:m.p;});return Object.assign({},r,{kc,pr});}catch(e){return r;}};
 M.nutritionToday=function(){return M.dayStat(TD());};}
const LOCK_TX='Artıq qeyd olunub — yeyilmiş öyün dəyişdirilmir. Dəyişmək üçün əvvəlcə «Yedim» qeydini geri götür.';
if(A.swap){const oS=A.swap;A.swap=function(a){const k=a&&a.dataset&&a.dataset.k;if(k&&isEaten(k)){M.toast(t(LOCK_TX));return;}return oS.apply(this,arguments);};}
if(A.unswap){const oU=A.unswap;A.unswap=function(a){const k=a&&a.dataset&&a.dataset.k;if(k&&isEaten(k)){M.toast(t(LOCK_TX));return;}return oU.apply(this,arguments);};}

/* ═════ 1 · Planım = bu gün (A5-01) ═════ */
let lastH='';
window.addEventListener('hashchange',()=>{setTimeout(()=>{lastH=location.hash||'';},0);});
function planGuard(){const st=S();const u=UI();const td=TD();if(!td)return false;const outside=!/^#nutrition/.test(lastH||'');
 if(u.f0pd!==td||outside){const ch=st.planDay!==tDow()||st.planView!=='day'||u.f0pd!==td;st.planDay=tDow();st.planView='day';u.f0pd=td;if(ch)save();return ch;}return false;}
['pday','openday'].forEach(n=>{if(!A[n])return;const o=A[n];A[n]=function(){UI().f0pd=TD();return o.apply(this,arguments);};});
if(A.seg){const oSg=A.seg;A.seg=function(a){if(a&&a.dataset&&a.dataset.seg==='pv')UI().f0pd=TD();return oSg.apply(this,arguments);};}

/* ═════ 2 · Xüsusi hal — vahid sifariş qaydası (A5-02) ═════
   QAYDA TƏKLİFDİR (Dr. Emil təsdiqi gözlənilir — blok, yoxsa xəbərdarlıq): səbətə əlavədən əvvəl hər yolda təsdiq pəncərəsi.
   «Davam et» yalnız həmin gün və həmin xüsusi hal üçün yadda qalır; səbətdə xəbərdarlıq daim görünür. Abunə əvvəlki kimi bloklanır. */
const needsDoc=()=>{try{return !!(M.SP49&&M.SP49.needsDoc&&M.SP49.needsDoc());}catch(e){return false;}};
const ackSig=()=>TD()+'|'+JSON.stringify(P().special||[]);
const acked=()=>UI().f0spAck===ackSig();
const SP_TTL='Planın dietoloq təsdiqi gözlənilir';
const SP_TX='Bu yemək ümumi KAHI menyusundandır, sənin vəziyyətin üçün yoxlanmayıb. Davam etmək istəyirsən?';
function spSheet(onGo){sheet(`<b class="h" id="f0shh">${t(SP_TTL)}</b><p>${t(SP_TX)}</p>`,
 [[t('Mütəxəssislə danış'),()=>{M.go('#care');},'pri'],[t('Davam et'),()=>{UI().f0spAck=ackSig();save();onGo();},'o'],[t('Bağla'),null,'o']]);}
const CART_ACTS=['buy','add','pv42day','lunchweek','pkgadd','kactadd'];
document.addEventListener('click',e=>{const a=e.target&&e.target.closest&&e.target.closest('[data-act]');if(!a||a.disabled)return;
 const act=a.dataset.act;
 /* yeyilmiş öyün — «Dəyiş» bağlıdır */
 if(!CART_ACTS.includes(act))return;
 if(!needsDoc()||acked())return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();
 spSheet(()=>{const f=M.ACT[act];if(f)f(a,a.dataset.v);});},true);
/* «Dəyiş» keçidləri (data-go / data-v) yeyilmiş öyündə bağlıdır */
document.addEventListener('click',e=>{const g=e.target&&e.target.closest&&e.target.closest('[data-go^="#nutrition-swap-"],[data-v^="#nutrition-swap-"]');if(!g)return;
 const h=g.getAttribute('data-go')||g.getAttribute('data-v')||'';const k=h.replace('#nutrition-swap-','');if(!isEaten(k))return;
 e.preventDefault();e.stopPropagation();e.stopImmediatePropagation();M.toast(t(LOCK_TX));},true);
/* ehtiyat tor: başqa yoldan səbətə əlavə (M.addCart) — təsdiqsiz səssiz keçmir */
if(typeof M.addCart==='function'){const oAC=M.addCart;M.addCart=function(id,q){if(+q>0&&needsDoc()&&!acked()){const args=arguments,self=this;
  setTimeout(()=>spSheet(()=>{oAC.apply(self,args);save();try{M.render(true);}catch(e){}M.toast(t('Səbətə əlavə olundu'));}),60);return;}
 return oAC.apply(this,arguments);};}

/* ═════ 3 · KAHI kkal-ı sifariş toast-ında (A3-G3) ═════ */
if(A.buy){const oBy=A.buy;A.buy=function(a){const r=oBy.apply(this,arguments);try{const it=(M.BYID||{})[a.dataset.id];const el=document.getElementById('toast');
 if(it&&el&&el.classList.contains('on')&&!/KAHI porsiyası/.test(el.textContent||'')&&/səbət/i.test(el.textContent||''))el.textContent=(el.textContent||'').trim()+' · '+t('KAHI porsiyası')+': '+it.kcal+' '+t('kkal');}catch(e){}return r;};}

/* ═════ 4b · zülallı əvəz ═════ */
function candOf(o){if(!o)return null;if(o.type==='k'){const x=(M.BYID||{})[o.id];if(!x)return null;return {dish:x.n,kcal:+x.kcal||0,p:Math.round(+x.pr||0),f:Math.round(+x.y||0),c:Math.round(+x.k||0),mid:x.id,kahiOnly:true};}
 return {dish:o.dish||o.n,kcal:+o.kcal||0,p:+o.p||0,mid:o.mid};}
function dayDishes(d){try{return new Set((M.dayMeals(d)||[]).filter(Boolean).map(x=>x.dish));}catch(e){return new Set();}}
function bestProt(m,ex){ex=ex||dayDishes(m.d);let L=[];try{L=C.swapOptions(m,M.ITEMS,M.ALLPLAN,M.REC,P(),12)||[];}catch(e){}let best=null;
 L.forEach(o=>{if(o.other)return;const c=candOf(o);if(!c||c.dish===m.dish||ex.has(c.dish))return;try{if(M.issuesOf(Object.assign({},m,c)).bad)return;}catch(e){return;}
  if(c.p<(+m.p||0)+5)return;if(Math.abs(c.kcal-m.kcal)/Math.max(1,m.kcal)>0.35)return;const sc=c.p-m.p+(c.kahiOnly?2:0);if(!best||sc>best.sc)best={o,c,sc};});return best;}
function protSuggest(d){let ms=[];try{ms=M.dayMeals(d)||[];}catch(e){}const eat=eatenKeys(d);
 const L=ms.filter(m=>m&&!eat.includes(m.key)).sort((x,y)=>((x.slot==='Qəlyanaltı')-(y.slot==='Qəlyanaltı'))||(x.p-y.p));
 for(const m of L){const b=bestProt(m);if(b)return {m,b};}return null;}
A.f0pswap=a=>{const k=a&&a.dataset&&a.dataset.k;const m=mealAt(k);if(!m)return;if(isEaten(k)){M.toast(t(LOCK_TX));return;}const b=bestProt(m);if(!b){M.toast(t('Uyğun zülallı əvəz tapılmadı'));return;}
 M.upd(()=>{const s=S();s.swaps=s.swaps||{};s.swaps[M.tier()+':'+m.key]=b.o.type==='k'?{type:'k',id:b.o.id}:{type:'p',dish:b.o.dish};UI().f0pd=TD();},null);
 M.toast(`${t('Dəyişdirildi')}: «${m.dish}» → «${b.c.dish}» · ${t('zülal')} +${Math.round(b.c.p-m.p)} q`);};

/* ═════ marşrut sarğıları ═════ */
if(R.nutrition){const oNu=R.nutrition;R.nutrition=function(b,c){
 if(b==='plan'){try{planGuard();}catch(e){}}
 const r=oNu.apply(this,arguments);
 try{if(b==='swap'&&c&&r&&typeof r[1]==='string'&&isEaten(c)){let h=r[1];
  h=h.replace(/<button class="btn sm" data-act="swap"[^>]*>[\s\S]*?<\/button>/g,`<button class="btn sm f0lock" disabled aria-disabled="true">${t('Artıq qeyd olunub')}</button>`)
   .replace(/<button class="btn o" data-act="unswap"[^>]*>[\s\S]*?<\/button>/g,'');
  h=h.replace(/(<\/header>)/,`$1<p class="note w f0lockn" role="note">${E(t(LOCK_TX))}</p>`);r[1]=h;}}catch(e){}
 return r;};}

/* ═════ DOM bəzəkləri (render-dən sonra; ti-plan.js-dən sonra işləyir, idempotent) ═════ */
function ownerTag(){return owner()?` <span class="own">${t('təxmini · Dr. Emil təsdiqi gözlənilir')}</span>`:'';}
function decoPlan(v){
 /* xüsusi hal kartı — vahid qaydanın mətni */
 const spb=v.querySelector('.sp49b small');if(spb&&!spb.dataset.f0){spb.dataset.f0='1';spb.textContent=t('Xüsusi hal qeyd olunub — plan nümunədir. Sifarişdən əvvəl xəbərdarlıq göstərilir; abunə dietoloq təsdiqindən sonra açılır.');}
 if(S().planView&&S().planView!=='day')return;
 const d=S().planDay;const isT=d===tDow();const sn=(snapStore()[TD()]||{});
 const cards=[...v.querySelectorAll('.meal')];if(!cards.length)return;
 let kahiTot=0,planTot=0,pTot=0,anyDiff=false;
 cards.forEach(card=>{const by=card.querySelector('[data-act="buy"]');const ck=card.querySelector('[data-act="eat"]');const sw=card.querySelector('[data-go^="#nutrition-swap-"]');
  const key=(ck&&ck.dataset.k)||(by&&by.dataset.k)||(sw?sw.getAttribute('data-go').replace('#nutrition-swap-','').replace('_',':'):'');
  const m=mealAt(key);if(!m)return;const it=by?(M.BYID||{})[by.dataset.id]:null;
  planTot+=+m.kcal||0;pTot+=+m.p||0;kahiTot+=it?(+it.kcal||0):(+m.kcal||0);
  const tx=card.querySelector('.hd .t');
  if(it&&tx&&!tx.querySelector('.f0por')&&Math.abs(m.kcal-it.kcal)>=10){anyDiff=true;const q=m.autoP||m.portion||0;const same=String(it.n||'').toLowerCase()===String(m.dish||'').toLowerCase();
   const s=document.createElement('small');s.className='f0por';
   const full=`${t('Plan')}: ${m.kcal} ${t('kkal')}${q&&q!==1?` (${t('porsiya')} ×${fx(q)})`:''} · ${same?t('KAHI porsiyası'):t('KAHI-dakı oxşarı')+' «'+(it.n||'')+'»'}: ${it.kcal} ${t('kkal')} (1 ${t('porsiya')})`;
   const hd=card.querySelector(':scope > .hd');
   if(N246&&hd){ /* V3.1.246b (sahib: kart yığcam olsun): bir sətir, kartın tam enində; dar sütunu uzatmır */
    s.classList.add('f0pc');s.title=full;s.setAttribute('aria-label',full);
    s.innerHTML=`${t('Plan')}: <b>${m.kcal}</b>${q&&q!==1?` <span class="f0pq">×${fx(q)}</span>`:''} · ${same?'KAHI':t('KAHI-dakı oxşarı')} <b>${it.kcal}</b> ${t('kkal')}`;
    const mu=tx.querySelector(':scope > small.muted');if(mu&&/^\s*\d+\s*\S*\s*$/.test(mu.textContent||'')&&String(mu.textContent).indexOf(String(m.kcal))>=0)mu.hidden=true;
    hd.after(s);}
   else{s.innerHTML=full.replace(/(\d+ \S*kkal|\d+ kcal|\d+ ккал)/g,'<b>$1</b>');const mu=tx.querySelector(':scope > small.muted');if(mu)mu.after(s);else tx.appendChild(s);}}
  if(N246){const pl=card.querySelector('.hd .un195');if(pl&&!pl.dataset.c246){pl.dataset.c246='1';pl.title=pl.textContent;pl.textContent='⚠ '+t('Tərkib təsdiqlənməyib');pl.classList.add('f0un');const hd2=card.querySelector(':scope > .hd');if(hd2)hd2.after(pl);}}
  /* yeyilmiş öyün: «Dəyiş» bağlı + snapşot */
  if(isT&&isEaten(key)){if(sw&&!sw.classList.contains('f0lock')){sw.classList.add('f0lock');sw.setAttribute('aria-disabled','true');const ic=sw.querySelector('svg');sw.textContent=' '+t('Artıq qeyd olunub');if(ic)sw.prepend(ic);sw.setAttribute('aria-label',t('Artıq qeyd olunub')+': '+m.dish);}
   const s0=sn[key];if(s0&&tx&&!tx.querySelector('.f0snap')&&(s0.kcal!==m.kcal||s0.dish!==m.dish)){const x=document.createElement('small');x.className='f0snap';x.textContent=t('Qeyd olunan')+': «'+s0.dish+'» · '+s0.kcal+' '+t('kkal')+' · '+t('zülal')+' '+s0.p+' q';tx.appendChild(x);}}});
 /* gün səviyyəsi */
 const g0=v.querySelector('.slotg');if(!g0)return;const box=g0.parentElement;const sec=box&&box.closest('section');if(!sec||sec.querySelector('.f0day'))return;
 const out=[];
 if(planTot&&anyDiff&&Math.abs(kahiTot-planTot)/planTot>0.10)out.push(`<div class="f0b" role="note">${t('Hamısını KAHI-dan sifariş etsən')}: <b>~${kahiTot} ${t('kkal')}</b> · ${t('planda')} ${planTot} ${t('kkal')}. ${kahiTot<planTot?t('KAHI hər yeməyi 1 standart porsiyada göndərir — fərqi ara öyünlə və ya ikinci porsiya ilə tamamlaya bilərsən.'):t('KAHI hər yeməyi 1 standart porsiyada göndərir — bəzi porsiyalar planındakından böyükdür.')}</div>`);
 let nd=null;try{nd=M.needOf();}catch(e){}
 if(nd&&nd.p&&pTot<0.8*nd.p){const pct=Math.round(pTot/nd.p*100);const fut=d>=tDow();const sg=fut?protSuggest(d):null;
  out.push(`<div class="f0b pr" role="note">${t('Bu günün planında zülal azdır')}: <b>${pTot} q</b> / ${nd.p} q ${t('hədəf')} (${pct}%).${ownerTag()}
   ${sg?`<button type="button" data-act="f0pswap" data-k="${E(sg.m.key)}">${t('Zülallı əvəz et')}: «${E(sg.m.dish)}» → «${E(sg.b.c.dish)}»<small>+${Math.round(sg.b.c.p-sg.m.p)} q ${t('zülal')} · ${sg.b.c.kcal} ${t('kkal')} · ${t('allergenin qeyd olunmayıb')}</small></button>`:(fut?`<small class="f0pn">${t('Allergenin qeyd olunmayan daha zülallı KAHI əvəzi tapılmadı — mütəxəssislə danış.')}</small>`:'')}</div>`);}
 if(!out.length)return;const w=document.createElement('div');w.className='f0day';w.innerHTML=out.join('');
 const anchor=box.previousElementSibling&&box.previousElementSibling.classList.contains('tp3tlh')?box.previousElementSibling:box;anchor.before(w);}
function decoSwap(v,h){const k=h.replace('#nutrition-swap-','');const m=mealAt(k);if(!m)return;const ld=v.querySelector('header .lead');if(!ld||ld.querySelector('.f0por'))return;
 let kp=null;try{kp=M.kahiOf(m);}catch(e){}const it=kp&&kp.item;const q=m.autoP||m.portion||0;
 if(it&&Math.abs(m.kcal-it.kcal)>=10){const s=document.createElement('small');s.className='f0por';
  s.innerHTML=`${t('Plan')}: <b>${m.kcal} ${t('kkal')}</b>${q&&q!==1?` (${t('porsiya')} ×${fx(q)})`:''} · ${t('KAHI porsiyası')}: <b>${it.kcal} ${t('kkal')}</b> (1 ${t('porsiya')}). ${t('Aşağıdakı rəqəmlər KAHI-nın 1 standart porsiyasıdır.')}`;ld.appendChild(s);}}
function decoSub(v){if(!needsDoc()||v.querySelector('.f0sp'))return;const hd=v.querySelector('header');const w=document.createElement('section');w.className='f0sp cm230keep';w.setAttribute('role','note');
 w.innerHTML=`<b>${t(SP_TTL)}</b>${t('Xüsusi hal qeyd olunub — abunə dietoloq təsdiqindən sonra başlayır. Abunə menyusu ümumi KAHI menyusundandır, sənin vəziyyətin üçün yoxlanmayıb.')}<br><button type="button" class="btn o sm" data-go="#care">${t('Mütəxəssislə danış')}</button>`;
 if(hd)hd.after(w);else v.prepend(w);}
function decoCart(v){if(!needsDoc()||v.querySelector('.f0sp'))return;if(!((S().cart||[]).length))return;const hd=v.querySelector('header');const w=document.createElement('section');w.className='f0sp cm230keep';w.setAttribute('role','note');
 w.innerHTML=`<b>${t(SP_TTL)}</b>${t('Səbətdəki yeməklər ümumi KAHI menyusundandır, sənin vəziyyətin üçün yoxlanmayıb.')}<br><button type="button" class="btn o sm" data-go="#care">${t('Mütəxəssislə danış')}</button>`;
 if(hd)hd.after(w);else v.prepend(w);}
function decoResult(v){let n=null;try{n=M.needOf();}catch(e){}if(!n||!n.pAdj||v.querySelector('.f0pn.res'))return;const g=v.querySelector('.nut.inv');if(!g)return;
 const s=document.createElement('small');s.className='f0pn res';
 s.innerHTML=`${t('Zülal BKİ ≥ 30 olduğu üçün düzəlişli çəki ilə hesablanıb')}: ~${String(n.pAdj.abw).replace('.',',')} ${t('kq')} × ${String(n.pAdj.k).replace('.',',')} = ${n.p} q.${ownerTag()}`;g.after(s);}
function decoStats(v){let n=null;try{n=M.needOf();}catch(e){}if(!n||!n.p)return;
 [...v.querySelectorAll('.nh35m > span')].forEach(sp=>{const l=sp.querySelector('small');if(!l||!/Zülal/.test(l.textContent)||sp.dataset.f0)return;sp.dataset.f0='1';const b=sp.querySelector('b');let d=null;try{d=M.nutritionToday();}catch(e){}if(!b||!d)return;
  b.textContent=`${Math.round(d.pr)} / ${n.p} q`;const i=sp.querySelector('.bar i');if(i)i.style.width=Math.min(100,Math.round(d.pr/n.p*100))+'%';
  const x=document.createElement('small');x.className='f0pn';x.textContent=t('gündəlik hədəf')+' · '+t('bu günün planında')+' '+Math.round(d.ptot)+' q';sp.appendChild(x);});}
let q=false;
function run(){q=false;try{const v=document.getElementById('view');if(!v)return;style();const h=(location.hash||'#home').split('?')[0];
 if(h==='#nutrition-plan'){syncSnap();decoPlan(v);}
 else if(/^#nutrition-swap-/.test(h))decoSwap(v,h);
 else if(h==='#nutrition-cart')decoCart(v);
 else if(h==='#nutrition-result')decoResult(v);
 else if(h==='#nutrition-stats')decoStats(v);
 if(/^#sub(-start)?$/.test(h))decoSub(v);}catch(e){console.error('f0plan',e);}}
function sched(){if(q)return;q=true;setTimeout(run,0);}
function start(){const v=document.getElementById('view');if(v){new MutationObserver(sched).observe(v,{childList:true});}
 window.addEventListener('hashchange',sched);
 lastH=location.hash||'';
 /* ilk açılış: köhnə saxlanmış gün → bu gün */
 if(/^#nutrition-plan/.test(lastH)){lastH='';if(planGuard()){try{M.render(true);}catch(e){}}lastH=location.hash||'';}
 sched();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* ═════ H2 · V3.1.241 · Tur 7 düzəlişləri (Planım) — söndürücü ?s240=0 (Faza 1 ilə birlikdə). Yalnız müştəri rejimi.
   U1 keçmiş gün: real sifarişlər + qeydlər; keçmiş günün planı dondurulur (ST.f1p.frz[tarix] — bu gün hər baxışda, keçmiş gün ilk baxışda).
   U4 çəki/hədəf pəncərəsi klaviaturanın üstünə qalxır (--kb / visualViewport) + sahə görünən yerə sürüşür; arxa fon kilidlənir.
   U13 xüsusi halda abunə düymələri əvvəldən bağlı + səbəb + «Mütəxəssislə danış». U20 plan porsiyası ≥ ×1,5 → «2 porsiya?».
   U23 görüş sorğusu varsa «Sorğun göndərilib — mütəxəssis cavabını gözlə». f1-plan.js CSS-i də buradadır (window.F1PLAN_CSS). */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s240=0\b/.test(QS))return;
const M=window.MK;if(!M||!M.ACT)return;
window.F1PLAN_CSS=`.f1tg,.f1wr,.f1n,.f1mo div,.f1wk button.d{border:1px solid var(--ti-line);border-radius:16px;color:var(--ink)}.f1tg{margin:10px 0 0;padding:10px 12px;background:var(--card);display:grid;gap:6px}.f1tg small,.f1vt,.f1wr dt,.f1wr .fn,.f1wk .sm,.f1wk .d .w,.f1wk .d small,.f1wk .d .k{font-size:12px;color:var(--mu)}.f1tl{height:8px;border-radius:4px;background:var(--ti-line);overflow:hidden}.f1tl i{display:block;height:100%;background:var(--ti)}.f1row{display:flex;gap:8px;flex-wrap:wrap}.f1b,.f1lk,.f1ol button,.f1sh button{min-height:44px;font:inherit;font-weight:700;cursor:pointer}.f1b{padding:8px 14px;border-radius:12px;border:1.5px solid var(--ti);background:var(--card);color:var(--ink)}.f1b.pri{background:var(--ti);color:var(--ti-ink)}.f1lk,.f1ol button{border:0;background:none;color:var(--ink);text-decoration:underline;text-align:left;min-width:44px}.f1b:focus-visible,.f1lk:focus-visible,.f1sh :focus-visible{outline:3px solid var(--ti,#4F6A1E);outline-offset:2px}.f1n{margin:6px 0 8px;padding:8px 10px;background:var(--ti-soft);font-size:13px;line-height:1.4}.f1vt{display:block;margin-top:3px}.f1ol{display:grid;gap:4px;margin:6px 0 0}.f1ol div{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;padding:2px 8px;border-radius:12px;background:var(--ti-soft)}.f1wr{margin:0 0 12px;padding:14px;background:var(--ti-bg)}.f1wr h3{margin:4px 0 8px;font-size:16px}.f1wr dl{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0}.f1wr dl div{background:var(--card);border-radius:12px;padding:8px 10px;min-width:0}.f1wr dd{margin:2px 0 0;font-weight:700}.f1wr p{margin:10px 0 0;font-size:14px;line-height:1.45}.f1wk{margin:0 0 12px;display:grid;gap:6px}.f1wk .sm{margin:0}.f1wk button.d{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:8px;align-items:center;min-height:56px;padding:8px 10px;background:var(--card);font:inherit;text-align:left;cursor:pointer}.f1wk .d.td{border:2px solid var(--ti)}.f1wk .d .w{display:grid}.f1wk .d .w b{font-size:15px;color:var(--ink)}.f1wk .d .m{font-size:13px;line-height:1.3;min-width:0;overflow-wrap:anywhere}.f1wk .d small{display:block}.f1wk .sb{font-size:11px;font-weight:700;padding:1px 6px;border-radius:6px;background:var(--ti);color:var(--ti-ink)}.f1mo{display:grid;gap:6px}.f1mo div{display:flex;justify-content:space-between;gap:8px;padding:8px 10px;background:var(--card);font-size:13px}#view .f1hide{display:none!important}.f1hl{outline:3px solid var(--ti);outline-offset:4px;border-radius:12px}.f1sh{position:fixed;inset:0;z-index:96;display:flex;align-items:flex-end;justify-content:center;background:rgba(20,16,18,.45)}.f1sh .pn{width:100%;max-width:520px;max-height:88vh;overflow:auto;background:#fff;color:#22191D;border-radius:22px 22px 0 0;padding:20px 16px calc(16px + env(safe-area-inset-bottom))}.f1sh h2{font-size:18px;margin:0 0 6px}.f1sh p{margin:0 0 10px;font-size:14px;line-height:1.45}.f1sh label{display:grid;gap:4px;margin:0 0 10px;font-size:14px;font-weight:600}.f1sh input{min-height:48px;padding:8px 12px;border-radius:12px;border:1.5px solid #8a8286;font:inherit;font-size:17px;color:#22191D;background:#fff;width:100%;box-sizing:border-box}.f1sh .ch,.f1sh .bt{display:flex;gap:8px;margin:0 0 10px}.f1sh .bt{flex-direction:column}.f1sh button{flex:1;padding:6px;border-radius:12px;border:1.5px solid #4F6A1E;background:#fff;color:#22191D}.f1sh button small{display:block;font-weight:500;font-size:12px}.f1sh [aria-pressed="true"],.f1sh .pri{background:#4F6A1E;color:#fff}.f1sh button[disabled]{opacity:.5}.f1sh .ms{min-height:20px;font-size:14px;margin:0 0 8px}.f1sh .er{color:#A1261C;font-weight:600}.f1sh .wn{color:#7a4a00;font-weight:600}.card.g details.cm230more>summary,.card.g details.cm230more>summary *{color:#F4F7E8!important;text-decoration:underline}`+`.f1sh{transition:padding-bottom .18s}html.kb-open .f1sh{padding-bottom:var(--kb,0px)}html.kb-open .f1sh .pn{max-height:calc(100% - 12px);border-radius:20px}html.h2lock,html.h2lock body{overflow:hidden!important}@media (prefers-reduced-motion:reduce){.f1sh{transition:none}}
.h2or{display:grid;gap:6px;margin:6px 0 8px;padding:8px 10px;border-radius:12px;background:#EEF4DC;color:#22191D;font-size:13.5px;line-height:1.4}.h2or button{min-height:44px;justify-self:start;padding:6px 12px;border-radius:12px;border:1.5px solid #4F6A1E;background:#fff;color:#22191D;font:inherit;font-weight:700;cursor:pointer}.h2or small{color:#4d4448}
.h2lk{margin:8px 0;padding:10px 12px;border-radius:16px;border:1px solid #E9C46A;background:#FFF6DC;color:#3a2e10;font-size:14px;line-height:1.45}.h2lk button{margin-top:8px;min-height:44px}.h2off{opacity:.55;cursor:not-allowed!important;filter:grayscale(.6)}.h2rq{display:block;margin:6px 0;font-weight:600;color:#2f3f12}`;
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const S=()=>M.ST||{};const P=()=>S().profile||{};
const own=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const TD=()=>{try{return M.TODAY();}catch(e){return '';}};
const tDow=()=>{try{return M.todayDow();}catch(e){return 1;}};
const dOf=d=>{try{return M.dateOfDow(d);}catch(e){return '';}};
const save=()=>{try{M.save();}catch(e){}};
const toast=m=>{try{M.toast(m);}catch(e){}};
const fx=n=>String(Math.round(n*10)/10).replace('.',',');
const hasPlan=()=>{try{return !!(P().setup&&M.goal&&M.goal());}catch(e){return false;}};
const needsDoc=()=>{try{return !!(M.SP49&&M.SP49.needsDoc&&M.SP49.needsDoc());}catch(e){return false;}};
const on=()=>!own()&&hasPlan();
const f1p=()=>{const s=S();if(!s.f1p||typeof s.f1p!=='object')s.f1p={};return s.f1p;};
const FZ=()=>{const s=f1p();if(!s.frz||typeof s.frz!=='object')s.frz={};return s.frz;};
const cl=x=>{try{return JSON.parse(JSON.stringify(x));}catch(e){return x;}};
/* ── U1 · keçmiş günün planı dondurulur ── */
let BUSY=false;
if(typeof M.dayMeals==='function'){const oDM=M.dayMeals;M.dayMeals=function(d){const r=oDM.apply(this,arguments);if(BUSY)return r;BUSY=true;try{d=+d;const td=tDow();if(!on()||!(d>=1&&d<=td)||!Array.isArray(r))return r;
 const dk=dOf(d);if(!dk)return r;const z=FZ();const sg=r.map(m=>m?m.key+'|'+m.dish+'|'+m.kcal:'').join(';');
 if(d===td){if(!z[dk]||z[dk].sg!==sg){z[dk]={sg,m:cl(r.filter(Boolean))};Object.keys(z).forEach(k=>{if(k<M.addDays(TD(),-14))delete z[k];});save();}return r;}
 if(!z[dk]){z[dk]={sg,m:cl(r.filter(Boolean)),first:1};save();return r;}
 return z[dk].m.map(x=>Object.assign({},x));}catch(e){return r;}finally{BUSY=false;}};}
const frozen=d=>{d=+d;if(!on()||!(d>=1&&d<tDow()))return null;const z=FZ()[dOf(d)];return z&&Array.isArray(z.m)?z.m:null;};
if(typeof M.mealOf==='function'){const oMO=M.mealOf;M.mealOf=function(d,i){try{const L=frozen(d);if(L){const m=L.find(x=>x.key===(+d)+':'+(+i));if(m)return Object.assign({},m);}}catch(e){}return oMO.apply(this,arguments);};}
if(typeof M.dayStat==='function'){const oDS=M.dayStat;M.dayStat=function(k){const r=oDS.apply(this,arguments);try{if(!r)return r;let d=0;try{d=M.isoDow(k);}catch(e){}
 if(k>=TD()||k<dOf(1))return r;const L=frozen(d);if(!L)return r;const e=r.e||[];const sn=(S().eatSnap||{})[k]||{};let kc=0,pr=0,dn=0;
 L.forEach(m=>{if(!e.includes(m.key))return;dn++;const s=sn[m.key];kc+=s?s.kcal:+m.kcal||0;pr+=s?s.p:+m.p||0;});
 return Object.assign({},r,{ms:L,n:L.length,done:dn,kc,pr,tot:L.reduce((a,m)=>a+(+m.kcal||0),0),ptot:L.reduce((a,m)=>a+(+m.p||0),0)});}catch(e){return r;}};}
/* ── sifarişlər ── */
const F1=()=>M.F1||{};
const ordDate=o=>(o&&o.when&&o.when.d)||(o&&o.at)||'';
const ordersOn=dk=>(S().orders||[]).filter(o=>o&&o.id&&!o.demo&&ordDate(o)===dk);
const pick=o=>!!(o.pickup||/Götürmə/.test(o.how||''));
function ordSt(o){if(o.cancelled||/cancel|ləğv/i.test(o.status||''))return t('Ləğv edilib');let k=o.stage||0;try{const x=F1().orderStage&&F1().orderStage(o);if(x!=null)k=Math.max(k,x);}catch(e){}
 return k>=3?(pick(o)?t('Götürüldü'):t('Çatdırıldı')):k===2?(pick(o)?t('Hazırdır'):t('Yoldadır')):k===1?t('Hazırlanır'):t('Qəbul edildi');}
function ordSlot(o){let m=o.meal;try{if(!m&&F1().orderMeal)m=F1().orderMeal(o);}catch(e){}return m||'Nahar';}
function ordNut(o){let kc=0,p=0;(o.items||[]).forEach(x=>{const it=(M.BYID||{})[x.id]||{};const q=+x.q||1;kc+=(+it.kcal||0)*q;p+=(+it.pr||0)*q;});return {kc:Math.round(kc),p:Math.round(p)};}
const oNm=o=>(o.items||[]).map(x=>x.n||((M.BYID||{})[x.id]||{}).n||'').join(', ').slice(0,60);
const oLogged=o=>(((f1p().other||{})[ordDate(o)])||[]).some(y=>y.name===oNm(o)&&f1p().olog&&f1p().olog[o.id]);
const ordName=o=>(o.items||[]).map(x=>(x.n||((M.BYID||{})[x.id]||{}).n||'')+' ×'+(+x.q||1)).join(', ');
M.ACT.h2oeat=a=>{const o=(S().orders||[]).find(x=>x&&x.id===a.dataset.oid);if(!o)return;const s=f1p();s.olog=s.olog||{};if(oLogged(o))return;const n=ordNut(o);const dk=ordDate(o);
 let e=null;try{e=F1().logOther&&F1().logOther(ordSlot(o),{name:oNm(o),kcal:n.kc,p:n.p},dk);}catch(er){}
 if(!e){toast(t('Qeyd olunmadı — adı və kalorini yoxla (0–3000 kkal)'));return;}s.olog[o.id]=dk;save();try{M.render(true);}catch(er){}toast(`${t('Qeyd olundu')}: ${e.name} · ${e.kcal} ${t('kkal')}`);};
/* ── U23 · görüş sorğusu ── */
function reqs(){let L=[];try{L=M.CARE&&typeof M.CARE.reqs==='function'?M.CARE.reqs():[];}catch(e){}if(!Array.isArray(L)||!L.length){const s=S();L=(((s.care||{}).req)||[]).concat(((s.mx26||{}).req)||[]);}
 L=L.filter(r=>r&&r.st!=='x'&&(r.stg||0)<4).map(r=>({ok:(r.stg||0)>=2,go:'#care-inbox',when:''}));
 const B=(Array.isArray(S().bk37)?S().bk37:[]).filter(b=>b&&/^(requested|rescheduled|pending|confirmed)$/.test(b.status||'')&&(b.local_date||'9')>=TD());
 return B.map(b=>{let dd=b.local_date||'';try{dd=M.fdate(b.local_date);}catch(e){}return {ok:b.status==='confirmed',go:'#experts-bk-'+b.id,when:[dd,b.local_time].filter(Boolean).join(', ')};}).concat(L);}
const reqTx=()=>{const r=reqs()[0];if(!r)return '';const w=r.when?` (${r.when})`:'';return r.ok?t('Görüşün təsdiqlənib')+w+' — '+t('planı görüşdə mütəxəssislə yoxla.'):t('Sorğun göndərilib')+w+' — '+t('mütəxəssis cavabını gözlə.');};
function talkBtns(root){const tx=reqTx();if(!tx)return;const GO=reqs()[0].go;root.querySelectorAll('button,a').forEach(b=>{if(b.dataset.h2rq||!/^\s*Mütəxəssislə danış\s*$/.test(b.textContent||''))return;b.dataset.h2rq='1';
 const p=document.createElement('span');p.className='h2rq';p.setAttribute('role','status');p.textContent=tx;b.before(p);b.textContent=t('Sorğuma bax');
 if(b.closest('.f0sh')){const nb=b.cloneNode(true);nb.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();document.querySelectorAll('.f0sh').forEach(x=>x.remove());M.go(GO);});b.replaceWith(nb);}
 else{b.removeAttribute('data-act');b.dataset.go=GO;}});}
function talkTxt(v){const tx=reqTx();if(!tx)return;const w=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);let n;while((n=w.nextNode()))if(/mütəxəssis təsdiqi yoxdur/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/mütəxəssis təsdiqi yoxdur/,t('sorğun göndərilib, mütəxəssis cavabını gözlə'));}
/* ── U13 · xüsusi halda abunə əvvəldən bağlı ── */
const LOCKA=['subnext1','pv42sub','pv42day'];
function lockSub(v){if(!needsDoc())return;
 const L=[...v.querySelectorAll(LOCKA.map(a=>`[data-act="${a}"]`).join(','))].concat([...v.querySelectorAll('[data-go^="#abune-"],[data-go^="#sub"]')].filter(b=>b.tagName==='BUTTON'&&/başla|Abunə ol/i.test(b.textContent||'')&&!/drnor/i.test(b.dataset.go)));
 L.forEach(b=>{if(b.dataset.h2l)return;b.dataset.h2l='1';
 const day=b.dataset.act==='pv42day';b.disabled=true;b.setAttribute('aria-disabled','true');b.classList.add('h2off');
 const id='h2lk'+Math.random().toString(36).slice(2,7);b.setAttribute('aria-describedby',id);
 const pr=b.previousElementSibling;if(pr&&/dietoloq təsdiqindən sonra/.test(pr.textContent||'')&&pr.classList.contains('note'))pr.classList.add('f1hide');
 const w=document.createElement('div');w.className='h2lk';w.id=id;w.setAttribute('role','note');
 w.innerHTML=`<b>🔒 ${day?t('Gün sifarişi bağlıdır'):t('Abunə bağlıdır')}</b><br>${t('Xüsusi hal qeyd olunub — dietoloq planını təsdiqləyəndən sonra açılır.')}${day?' '+t('Tək yeməyi xəbərdarlıqla sifariş edə bilərsən.'):''}<br><button type="button" class="btn o sm" data-go="#care">${t('Mütəxəssislə danış')}</button>`;b.before(w);});
 v.querySelectorAll('.v61co').forEach(x=>{if(/abunə/i.test(x.textContent||''))x.classList.add('f1hide');});}
/* ── U20 · plan porsiyası ── */
function sheet(html,btns){document.querySelectorAll('.h2sh').forEach(x=>x.remove());const w=document.createElement('div');w.className='f1sh h2sh cm230keep';
 w.innerHTML=`<div class="pn" role="dialog" aria-modal="true" aria-labelledby="h2shh">${html}<div class="bt"></div></div>`;const bt=w.querySelector('.bt');
 btns.forEach(([l,sm,fn,pri])=>{const b=document.createElement('button');b.type='button';if(pri)b.className='pri';b.innerHTML=E(l)+(sm?`<small>${E(sm)}</small>`:'');b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();w.remove();if(fn)fn();});bt.appendChild(b);});
 w.addEventListener('click',e=>{if(e.target===w)w.remove();});w.addEventListener('keydown',e=>{if(e.key==='Escape')w.remove();});
 document.body.appendChild(w);setTimeout(()=>{const f=w.querySelector('button');if(f)f.focus();},40);}
function wrapBuy(){const A=M.ACT;if(!A.buy||A.buy.__h2)return;const oB=A.buy;A.buy=function(a){const self=this,args=arguments;try{if(own()||!a||!a.dataset)return oB.apply(self,args);
 const k=a.dataset.k,it=(M.BYID||{})[a.dataset.id];const x=/^(\d+):(\d+)$/.exec(k||'');const m=x&&M.mealOf(+x[1],+x[2]);if(!m||!it||!(+it.kcal>0))return oB.apply(self,args);
 const r=m.kcal/it.kcal;if(r<1.15)return oB.apply(self,args);
 if(r<1.5){const res=oB.apply(self,args);setTimeout(()=>toast(`${t('Plan')} ×${fx(r)} ${t('porsiya istəyir')} (${m.kcal} ${t('kkal')}); KAHI 1 ${t('porsiya göndərir')} (${it.kcal} ${t('kkal')}) — ${t('fərqi ara öyünlə tamamla')}.`),900);return res;}
 const n=Math.max(2,Math.round(r));
 sheet(`<h2 id="h2shh">${t('Plan')} ${fx(r)} ${t('porsiya istəyir')}</h2><p>${t('Planında')}: <b>${E(m.dish)}</b> · ${m.kcal} ${t('kkal')} · ${t('zülal')} ${m.p} q.<br>KAHI 1 ${t('standart porsiya göndərir')}: ${it.kcal} ${t('kkal')} · ${t('zülal')} ${Math.round(+it.pr||0)} q.</p>`,
  [[`${t('Səbətə')} ${n} ${t('porsiya əlavə et')}`,`${n} × ${it.kcal} = ${n*it.kcal} ${t('kkal')}${it.p?' · '+(n*it.p)+' ₼':''}`,()=>{oB.apply(self,args);try{M.upd(()=>{M.addCart(it.id,n-1);},`${it.n} — ${n} ${t('porsiya səbətdədir')}`);}catch(e){}},1],
   [t('1 porsiya kifayətdir'),`${it.kcal} ${t('kkal')} — ${t('fərqi ara öyünlə tamamla')}`,()=>oB.apply(self,args)],[t('Ləğv et'),'',null]]);return;}catch(e){return oB.apply(self,args);}};A.buy.__h2=1;}
/* ── U4 · klaviatura ── */
document.addEventListener('focusin',e=>{const el=e.target;if(!el||!el.closest||!el.closest('.f1sh')||!/^(INPUT|TEXTAREA)$/.test(el.tagName))return;
 const rv=()=>{if(!el.isConnected)return;try{const f=M.S231C&&M.S231C.phone&&M.S231C.phone.reveal;if(f)f(el);else el.scrollIntoView({block:'center'});}catch(x){}};[80,280,560].forEach(ms=>setTimeout(rv,ms));});
function kbVV(){const vv=window.visualViewport;const sh=document.querySelector('.f1sh');if(!vv||!sh)return;const de=document.documentElement;if(de.classList.contains('kb-open'))return;
 const kb=Math.max(0,Math.round(innerHeight-vv.height-vv.offsetTop));sh.style.paddingBottom=kb>80?kb+'px':'';}
if(window.visualViewport)window.visualViewport.addEventListener('resize',kbVV);
/* ── DOM ── */
function pastDay(v){const s=S();if((s.planView||'day')!=='day')return;const d=+(s.planDay||tDow());if(!(d<tDow()))return;const dk=dOf(d);
 const card=[...v.querySelectorAll(':scope > section.card')].find(c=>c.querySelector('.slotg'));if(!card||card.dataset.h2||!card.dataset.f1)return;card.dataset.h2='1';
 const retro=dk>=M.addDays(TD(),-2);const os=ordersOn(dk);const gs=[...card.querySelectorAll('.slotg')];
 const gOf=sl=>gs.find(g=>{const n=((g.querySelector('.sgh b')||{}).textContent||'');return /Qəlyanaltı|Ara/.test(sl)?/Ara|Qəlyanaltı/.test(n):n.indexOf(sl)>=0;});
 const nt=card.querySelector('.f1n');const fz=!!FZ()[dk];
 const txt=(os.length?`${t('Keçmiş gün')} · ${os.length} ${t('KAHI sifarişi — öyünün yanında göstərilib.')}`:t('Keçmiş gün — bu tarixdə KAHI sifarişi yoxdur.'))+(retro?' '+t('Son 48 saatın öyününü «Qeyd et» ilə əlavə et.'):' '+t('Yalnız baxış.'))+(fz?' '+t('Keçmiş günün planı və qeydləri dəyişmir — məqsəd dəyişsə də.'):'');
 if(nt&&/Keçmiş gün/.test(nt.textContent))nt.textContent=txt;
 os.forEach(o=>{const g=gOf(ordSlot(o))||gs[0];if(!g||g.querySelector(`[data-h2o="${o.id}"]`))return;const n=ordNut(o);const x=document.createElement('div');x.className='h2or';x.dataset.h2o=o.id;x.setAttribute('role','note');
  const ate=(g.querySelectorAll('[data-act="f1eat"][aria-pressed="true"],.chk[aria-pressed="true"]').length>0);
  x.innerHTML=`<span>🧾 <b>${t('Sifariş')}: ${E(ordName(o))}</b> · ${E(ordSt(o))}<br><small>${E(o.id)} · ${n.kc?n.kc+' '+t('kkal')+' · ':''}${t('KAHI 1 porsiya')}</small></span>`+
   (oLogged(o)?`<small>✓ ${t('Yemək qeydinə əlavə olunub')}</small>`:retro&&!ate&&!/Ləğv/.test(ordSt(o))?`<button type="button" data-act="h2oeat" data-oid="${E(o.id)}">${t('Bunu yedim — qeyd et')}</button>`:'');
  const h=g.querySelector('.sgh');if(h)h.after(x);else g.prepend(x);});
 if(!retro){const L=((f1p().other||{})[dk])||[];L.forEach(o=>{const g=gOf(o.slot)||gs[0];if(!g||g.querySelector('.h2ro'))return;const x=document.createElement('div');x.className='f1ol h2ro';
  x.innerHTML=L.filter(y=>(gOf(y.slot)||gs[0])===g).map(y=>`<div><span>${t('Plandan kənar')}: <b>${E(y.name)}</b> · ${y.kcal} ${t('kkal')}</span></div>`).join('');g.appendChild(x);});}}
function fixSwapHead(v){const s=v.querySelector('header .lead .f0por');if(s&&!s.dataset.h2){s.dataset.h2='1';s.innerHTML=s.innerHTML.replace(/Aşağıdakı rəqəmlər KAHI-nın 1 standart porsiyasıdır\./,t('Kartlarda həm planındakı porsiya, həm KAHI-nın 1 porsiyası göstərilir.'));}}
let q=false;
function run(){q=false;if(own())return;wrapBuy();const v=document.getElementById('view');if(!v)return;const h=(location.hash||'').split('?')[0];
 try{if(h==='#nutrition-plan'&&hasPlan())pastDay(v);if(/^#nutrition-swap-/.test(h))fixSwapHead(v);lockSub(v);talkTxt(v);talkBtns(v);
  const sh=document.querySelector('.f0sh');if(sh)talkBtns(sh);document.documentElement.classList.toggle('h2lock',!!document.querySelector('.f1sh'));}catch(e){console.error('h2',e);}}
function sched(){if(q)return;q=true;setTimeout(()=>setTimeout(run,0),0);}
function start(){const v=document.getElementById('view');if(v)new MutationObserver(sched).observe(v,{childList:true,subtree:true});new MutationObserver(sched).observe(document.body,{childList:true});
 window.addEventListener('hashchange',sched);sched();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
