/* MyKAHI V3.1.253 · Lifestyle — 5-ci tab (Master direktiv §29–31, §76). Söndürücü: ?s253=0
   Yeni data modeli YOXDUR: hər şey mövcud Kompas gündəlik qeydinə (ST.log[gün]: water/act/steps/sleep + yeni «mood»)
   və mövcud proqram mühərrikinə (M.cmp.PROGS + ST.progs: qoşul, gündəlik işarə, ≥5 aktiv gün = tamamlandı, dayandır)
   yazılır — ƏSAS, Kompas və Lifestyle eyni mənbədən oxuyur (§78 «tək həqiqət mənbəyi»).
   3 çağırış: bal7 (balanslı boşqab — qadağasız), move7 (öz tempinlə hərəkət), me7 (özümə vaxt). Çəki, kalori, məcburi məşq yoxdur. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s253=0\b/.test(QS))return;
const S443=!/[?&]s443=0\b/.test(QS); /* V3.1.443 LF1: boş sayğac «0/3» yox (LT-19) */
const M=window.MK;if(!M||!M.ROUTES||!M.cmp||!M.cmp.PROGS)return;
const R=M.ROUTES,A=M.ACT,PR=M.cmp.PROGS;
const t=s=>(M.t?M.t(s):s);
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sv=(k,n)=>M.sv?M.sv(k,n):'';

/* ═ 3 çağırış (mövcud proqram mühərrikinə əlavə olunur — vPrograms/vProgram/pdo/pquit hamısı işləyir) */
const WATER=()=>{try{return M.ST.profile.water||8;}catch(e){return 8;}};
PR.bal7=PR.bal7||{t:'7 gün balanslı boşqab',days:7,ic:'spark',
 goal:'Hər gün bir öyündə boşqabın yarısını tərəvəz və ya meyvə ilə doldurmaq — heç bir qida qadağan deyil',
 acts:['Bir öyündə boşqabın yarısı tərəvəz və ya meyvə','Gün ərzində kifayət qədər su iç','Bir öyünü tələsmədən, ekransız ye'],
 auto:[null,l=>(l.water||0)>=WATER(),null]};
PR.move7=PR.move7||{t:'7 gün daha çox hərəkət',days:7,ic:'walk',
 goal:'Öz tempinlə gündəlik hərəkəti bir az artırmaq — rekord yox, vərdiş',
 acts:['20 dəqiqə gəzinti və ya sevdiyin hərəkət','Uzun oturduqdan sonra 2 dəqiqə ayağa qalx','5 dəqiqə yüngül dartınma'],
 auto:[l=>(l.act||0)>=20||(l.steps||0)>=6000,null,null]};
PR.me7=PR.me7||{t:'7 gün özümə vaxt ayırıram',days:7,ic:'heart',
 goal:'Hər gün bir neçə dəqiqəni sakitləşməyə və istirahətə ayırmaq',
 acts:['2 dəqiqə nəfəs məşqi','10 dəqiqə ekransız istirahət və ya açıq hava','Günün sonunda bir yaxşı şeyi xatırla'],
 auto:[null,null,null]};
const CH=['bal7','move7','me7'];
const SAFE={bal7:'Allergiyan və ya həkim məhdudiyyətin varsa, onlar həmişə önəmlidir.',
 move7:'Ağrı, başgicəllənmə və ya nəfəs darlığı olsa dayan. Xroniki halın və ya hamiləliyin varsa, həkiminlə razılaşdır.',
 me7:'Uzun müddət özünü pis hiss edirsənsə, mütəxəssislə danışmaq kömək edə bilər.'};

const TODAY=()=>M.TODAY();
const LOG=()=>{try{return M.ST.log[TODAY()]||{};}catch(e){return {};}};
function day(id){const s=M.ST.progs[id];if(!s)return 0;const d=Math.floor((new Date(TODAY()+'T12:00:00')-new Date(s.start+'T12:00:00'))/864e5)+1+(s.shift||0);return Math.max(1,Math.min(PR[id].days,d));}

/* ═ əhval (könüllü; yalnız bu gün; dəyişmək olar) */
const MOOD=[[1,'Kefsiz','M8 16c1.2-1.4 2.5-2 4-2s2.8.6 4 2'],[2,'Normal','M8.5 15h7'],[3,'Yaxşı','M8 14c1.2 1.4 2.5 2 4 2s2.8-.6 4-2'],[4,'Əla','M7.5 13.5c1.3 2 2.8 3 4.5 3s3.2-1 4.5-3']];
const face=p=>`<svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9.2"/><circle cx="9" cy="9.6" r=".6" fill="currentColor"/><circle cx="15" cy="9.6" r=".6" fill="currentColor"/><path d="${p}"/></svg>`;
A.ls253mood=a=>{const v=+a.dataset.v;M.upd(()=>{const k=TODAY();const l=M.ST.log[k]=M.ST.log[k]||{water:0,sleep:null,stress:null,act:0,steps:0,goals:{}};l.mood=l.mood===v?null:v;});};
const MOODMSG={1:'Çətin günlər olur. 2 dəqiqəlik nəfəs məşqi kömək edə bilər.',2:'Sakit gün — kiçik bir gəzinti əhvalını qaldıra bilər.',3:'Gözəl! Bu ritmi qoru.',4:'Əla! Bu enerjini kiçik bir hərəkətə çevir.'};

/* V3.1.260: seçilmiş çağırış — böyük şəkilli kart (konsept). Şəkil: real KAHI tərəvəz yeməyi (bal7 qidalanma çağırışıdır). ?s260=0 */
function feat(){const id='bal7',p=PR[id],s=M.ST.progs[id];const img=(window.IMGD||{})['greek.webp']||'';
 let foot;if(!s)foot=`<button class="btn full ls260b" data-act="pstart" data-v="${id}">${t('Çağırışa qoşul')}</button>`;
 else if(s.completed)foot=`<span class="pill ok">${t('Tamamlandı — təbriklər!')}</span>`;
 else{const d=day(id);const n=((s.done||{})[d]||[]).length;foot=`<div class="ls260p"><span>${t('Gün')} ${d}/${p.days}${n||!S443?` · ${t('bu gün')} ${n}/${p.acts.length}`:''}</span><span class="ls253dots">${Array.from({length:p.days},(_,i)=>{const k=i+1,c=((s.done||{})[k]||[]).length;return `<i class="${k>d?'f':c>=p.acts.length?'y':c?'p':k===d?'n':'m'}"></i>`;}).join('')}</span></div><button class="btn full ls260b" data-go="#compass-program-${id}">${t('Bu günün addımları')}</button>`;}
 return `<article class="ls260">${img?`<img src="${img}" alt="" loading="lazy">`:''}<div class="in"><small>${t('7 günlük çağırış')}</small><b>${t(p.t)}</b><p>${t('Kiçik gündəlik seçimlərlə sağlam vərdiş yarat — heç bir qida qadağan deyil.')}</p>${foot}</div></article>`;}
function vLS(){const l=LOG();const m=l.mood||0;const w=l.water||0,W=WATER();
 const tile=(go,icn,ti,val)=>`<button class="ls253t" data-go="${go}"><span class="ic">${sv(icn,20)}</span><b>${t(ti)}</b><small>${val}</small></button>`;
 const chCard=id=>{const p=PR[id],s=M.ST.progs[id];let st,cta;
  if(!s){st=`${p.days} ${t('gün')} · ${p.acts.length} ${t('kiçik addım')}`;cta=`<span class="ls253go">${t('Qoşul')}<span class="k521ar" aria-hidden="true"></span></span>`;}
  else if(s.completed){st=t('Tamamlandı — təbriklər!');cta=`<span class="pill ok">${t('Tamamlandı')}</span>`;}
  else{const d=day(id);const n=((s.done||{})[d]||[]).length;st=`${t('Gün')} ${d}/${p.days}${n||!S443?` · ${t('bu gün')} ${n}/${p.acts.length}`:''}`;
   const dots=Array.from({length:p.days},(_,i)=>{const k=i+1,c=((s.done||{})[k]||[]).length;return `<i class="${k>d?'f':c>=p.acts.length?'y':c?'p':k===d?'n':'m'}"></i>`;}).join('');
   cta=`<span class="ls253dots" aria-label="${E(t('Gün')+' '+d+'/'+p.days)}">${dots}</span>`;}
  return `<button class="ls253c" data-go="#compass-program-${id}"><span class="ic">${sv(p.ic,20)}</span><span class="t"><b>${t(p.t)}</b><small>${E(st)}</small></span>${cta}</button>`;};
 return `<header class="ls253h"><p class="ti-eyebrow">Lifestyle</p><h1 class="h1">${t('Hər gün özün üçün kiçik bir addım.')}</h1><p class="lead">${t('Bədəninə, zehninə və gündəlik ritminə qayğı — arıqlamaq məqsədi olmadan da.')}</p></header>
 <section class="ls253mood ti-hero" aria-labelledby="ls253mq"><b id="ls253mq">${t('Bu gün özünü necə hiss edirsən?')}</b>
  <div class="row">${MOOD.map(([v,n,p])=>`<button data-act="ls253mood" data-v="${v}" aria-pressed="${m===v}" class="${m===v?'on':''}">${face(p)}<span>${t(n)}</span></button>`).join('')}</div>
  ${m?`<small>${t(MOODMSG[m])}${m===1?` <a href="#compass-breath" data-go="#compass-breath">${t('Nəfəs məşqi')} →</a>`:''}</small>`:`<small class="muted">${t('Könüllüdür. Yalnız sənə görünür.')}</small>`}</section>
 <h2 class="ls253s">${t('Gündəlik rifah')}</h2>
 <div class="ls253g">
  ${tile('#compass-today','walk','Fiziki aktivlik',`${l.act||0} ${t('dəq')} · ${(l.steps||0).toLocaleString('az')} ${t('addım')}`)}
  ${tile('#compass-rhythm','moon','Yuxu',l.sleep!=null?`${l.sleep} ${t('saat')}`:t('Qeyd et'))}
  ${tile('#compass-breath','leaf','Zehni rifah',t('Nəfəs məşqi · 2 dəq'))}
  <div class="ls253t"><span class="ic">${sv('drop',20)||sv('leaf',20)}</span><b>${t('Su')}</b><small>${w}/${W} ${t('stəkan')}</small>
   <span class="ls253w"><button data-act="water" data-d="-1" aria-label="${E(t('Bir stəkan azalt'))}">−</button><button data-act="water" data-d="1" aria-label="${E(t('Bir stəkan əlavə et'))}">+</button></span></div>
 </div>
 <div class="row sp ls253s"><h2>${t('KAHI çağırışları')}</h2><a data-go="#chx" href="#chx">${t('Hamısı')}</a></div>
 ${/[?&]s260=0\b/.test(QS)?`<div class="ls253l">${CH.map(chCard).join('')}</div>`:feat()+`<div class="ls253l">${CH.slice(1).map(chCard).join('')}</div>`}
 <small class="muted ls253n">${t('Çağırışı yarımçıq qoymaq uğursuzluq deyil — 7 gündən 5-i kifayətdir, istənilən vaxt dayandıra bilərsən.')}</small>
 <div class="ls253l"><button class="ls253c" data-go="#compass-evening"><span class="ic">${sv('cal',20)}</span><span class="t"><b>${t('Axşam sakitləşmə')}</b><small>${t('Yuxudan əvvəl 4 sakit addım')}</small></span><span class="chev">${sv('chev',16)}</span></button>
  <button class="ls253c" data-go="#chx"><span class="ic">${sv('trend',20)}</span><span class="t"><b>${t('Həftəlik çağırışlar')}</b><small>${t('Addım hədəfi, 30 bitki, vərdiş planı')}</small></span><span class="chev">${sv('chev',16)}</span></button></div>
 ${M.note?M.note(t('Qeydlər əl ilə daxil edilir. Apple Health / Health Connect bağlantısı maketdə yoxdur — cihaz rəqəmləri göstərilmir. Bu bölmə tibbi qiymətləndirmə deyil.')):''}`;}

const C265=!/[?&]s265=0\b/.test((()=>{let q=location.search||'';try{if(window.parent!==window)q+='&'+window.parent.location.search;}catch(e){}return q;})());
const CSS=`.ls253h{margin-bottom:12px}.ls253mood{display:grid;gap:10px;margin:4px 0 16px}.ls253mood .row{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.ls253mood button{display:grid;justify-items:center;gap:4px;min-height:64px;padding:6px 2px;border-radius:16px;border:1px solid transparent;background:transparent;color:var(--ti);font:inherit;font-size:13px}
.ls253mood button.on{background:#fff;border-color:var(--ti-line);font-weight:700}.ls253mood button span{color:var(--ink)}
.ls253s{margin:18px 0 8px;font-size:1.0625rem;font-weight:700}.ls253s h2{font-size:1.0625rem;font-weight:700;margin:0}.ls253s a{color:var(--ti);font-weight:600;font-size:14px}
.ls253g{display:grid;grid-template-columns:1fr 1fr;gap:10px}.ls253t{display:grid;gap:2px;text-align:left;padding:12px;border-radius:16px;background:#fff;border:1px solid var(--ti-line);font:inherit;color:var(--ink);min-height:96px;align-content:start}
.ls253t .ic{color:var(--ti);margin-bottom:4px}.ls253t small{color:var(--muted,#6b6b6b)}.ls253w{display:flex;gap:8px;margin-top:6px}
.ls253w button{width:44px;height:36px;border-radius:12px;border:1px solid var(--ti-line);background:var(--ti-soft);font-size:20px;color:var(--ti)}
.ls253l{display:grid;gap:10px}.ls253c{display:flex;align-items:center;gap:12px;width:100%;text-align:left;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid var(--ti-line);font:inherit;color:var(--ink);min-height:64px}
.ls253c .ic{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--ti-bg);color:var(--ti)}
.ls253c .t{flex:1;display:grid;gap:2px;min-width:0}.ls253c small{color:var(--muted,#6b6b6b)}.ls253go{color:var(--ti);font-weight:700;white-space:nowrap}
.ls253dots{display:flex;gap:3px}.ls253dots i{width:7px;height:7px;border-radius:50%;background:var(--ti-line)}.ls253dots i.y{background:var(--ti)}.ls253dots i.p{background:color-mix(in srgb,var(--ti) 45%,#fff)}.ls253dots i.n{outline:2px solid var(--ti);outline-offset:1px;background:#fff}
.ls260{border-radius:20px;overflow:hidden;background:#fff;border:1px solid var(--ti-line);margin-bottom:10px}.ls260 img{width:100%;height:170px;object-fit:cover;display:block}.ls260 .in{display:grid;gap:6px;padding:14px 16px 16px}.ls260 small{color:var(--muted,#666)}.ls260 b{font-size:1.125rem}.ls260 p{margin:0;color:var(--muted,#555)}.ls260b{margin-top:6px;background:var(--ti)!important;border-color:var(--ti)!important;color:#fff!important}.ls260p{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px}
.ls253n{display:block;margin:8px 2px 14px}
${C265?"":`#tabs .cm230t[data-cm230tab="today"] svg{box-sizing:content-box;padding:5px;border-radius:50%;background:var(--ti-bg,#E8F1E4);margin-top:-6px}`}
#tabs .cm230t[data-cm230tab="today"][aria-current="page"] svg{background:transparent}`;
/* V3.1.261: alt tab paneli konsept üslubunda — pill yox, boz ikonlar, ƏSAS mərkəzdə tünd yaşıl dairə (?s261=0) */
const CSS261=`html body .app #tabs .cm230t:not(#_a):not(#_b):not(#_c){background:transparent!important;color:#8A8F87!important;box-shadow:none!important}
html body .app #tabs .cm230t[aria-current="page"]:not(#_a):not(#_b):not(#_c){color:var(--ti,#195435)!important}
html body .app #tabs:not(#_a):not(#_b){padding:3px 0 34px!important}html body .app #tabs .cm230t:not(#_a):not(#_b):not(#_c){min-height:46px!important;padding:3px 0 0!important}
html body .app #tabs .cm230t[aria-current="page"] span{font-weight:700}
html body .app #tabs .cm230t svg{stroke-width:1.6}
html body .app #tabs .cm230t[data-cm230tab="menu"] span:not(#_a):not(#_b):not(#_c),html body .app #tabs .cm230t[data-cm230tab="plan"] span:not(#_a):not(#_b):not(#_c),html body .app #tabs .cm230t[data-cm230tab="today"] span:not(#_a):not(#_b):not(#_c){text-transform:uppercase!important;letter-spacing:.02em}
${C265?"":`html body .app #tabs .cm230t[data-cm230tab="today"]:not(#_a):not(#_b):not(#_c){color:#195435!important}
html body .app #tabs .cm230t[data-cm230tab="today"] span{font-weight:700}`}
${C265?"":`html body .app #tabs .cm230t[data-cm230tab="today"] svg,html body .app #tabs .cm230t[data-cm230tab="today"][aria-current="page"] svg{box-sizing:content-box;width:24px;height:24px;padding:12px;border-radius:50%;background:#195435!important;color:#fff;stroke:#fff;margin-top:-22px;box-shadow:0 4px 12px rgba(25,84,53,.35),0 0 0 4px #fff}`}`;
/* V3.1.262: Lifestyle konseptdəki yaşıl palitrada (?s262=0) */
const CSS262=`html[data-ti="ls"]:not(#_x){--ti:#6B5689;--ti-ink:#fff;--ti-bg:#EFE9F4;--ti-soft:#F7F3FA;--ti-line:#DDD3E8}
#view .ls253t .ic:not(#_a):not(#_b){background:transparent!important;color:var(--ti,#6B5689)!important;width:auto;height:auto;padding:0;justify-content:start}#view .ls253c .ic:not(#_a):not(#_b){background:#E8F1E4!important;color:var(--ti,#6B5689)!important}html[data-ti="ls"] #view .lnk:not(#_a):not(#_b){color:var(--ti,#6B5689)!important}`;
(function(){if(document.getElementById('ls253css'))return;const s=document.createElement('style');s.id='ls253css';s.textContent=CSS+(/[?&]s261=0\b/.test((()=>{let q=location.search||'';try{if(window.parent!==window)q+='&'+window.parent.location.search;}catch(e){}return q;})())?'':CSS261)+(/[?&]s262=0\b/.test((()=>{let q=location.search||'';try{if(window.parent!==window)q+='&'+window.parent.location.search;}catch(e){}return q;})())?'':CSS262);document.head.appendChild(s);})();

R.lifestyle=()=>['lifestyle',vLS()];
/* proqram detalında təhlükəsizlik qeydi (yalnız 3 yeni çağırış) */
const cO=R.compass;R.compass=(b,c)=>{const r=cO(b,c);if(b==='program'&&SAFE[c]&&r&&r[1]){
 r[1]=r[1].replace(/<button class="back" data-go="[^"]*"([^>]*)>([\s\S]*?<\/svg>)[^<]*<\/button>/,`<button class="back" data-go="#lifestyle"$1>$2 ${t('Lifestyle')}</button>`)+(M.note?M.note(t(SAFE[c])):'');}return r;};
/* ═ V3.1.254 (§60, §78): «Günün ritmi» altında Lifestyle sətri — eyni mənbə (ST.log.mood + ST.progs). Söndürücü ?s254=0 */
if(!/[?&]s254=0\b/.test(QS)&&window.TI){
 const MN={1:'Kefsiz',2:'Normal',3:'Yaxşı',4:'Əla'};
 TI.on('today',(v,h)=>{if(String(h||'').split('?')[0]!=='#home'&&(h||'')!=='')return;const r=v.querySelector('section.ti1 .ti1r');if(!r)return;
  const m=LOG().mood;const act=CH.concat(Object.keys(PR)).find(id=>{const x=M.ST.progs&&M.ST.progs[id];return x&&!x.completed;});
  const ch=act?`${t(PR[act].t)} · ${t('Gün')} ${day(act)}/${PR[act].days}`:t('7 günlük çağırışa qoşul');
  const html=`<button type="button" class="ls254" data-go="#lifestyle"><span class="ic">${sv('leaf',16)}</span><span class="t"><b>${m?t('Əhval')+': '+t(MN[m]):t('Əhvalını qeyd et')}</b><small>${E(ch)}</small></span><span class="k521ar" aria-hidden="true"></span></button>`;
  let b=r.querySelector(':scope > .ls254');if(b&&b.outerHTML===html)return;if(b)b.remove();r.insertAdjacentHTML('beforeend',html);});
 const c2=document.createElement('style');c2.textContent=`.ls254{display:flex;align-items:center;gap:10px;width:100%;margin-top:10px;padding:10px 12px;border-radius:16px;border:1px solid #CFE0C8;background:#F1F6EE;font:inherit;color:var(--ink);text-align:left;min-height:48px}.ls254 .ic{color:var(--ti,#6B5689);display:grid}.ls254 .t{flex:1;display:grid;gap:1px;min-width:0}.ls254 small{color:var(--muted,#6b6b6b)}.ls254>span:last-child{color:var(--ti,#6B5689);font-weight:700}`;document.head.appendChild(c2);}
/* ═ V3.1.267 (§60): «Günün ritmi» altında günün 3 vərdişi — aktiv çağırışa görə seçilir; eyni mənbə ST.log (Lifestyle ilə ikiqat qeyd yoxdur).
   Status: tamam ✓ / qeyd yoxdur (qeyd etməmək «etmədin» demək deyil). ?s267=0 */
if(!/[?&]s267=0\b/.test(QS)&&window.TI){
 const HB={water:l=>{const w=+l.water||0;return {ic:'drop',n:'Su',v:w+'/8 '+t('stəkan'),ok:w>=8,act:`data-act="water" data-d="1"`,hint:t('+1 stəkan')};},
  move:l=>{/* V3.1.514 CL P3-F4: Fəaliyyətlərim dəqiqələri də (Göstəricilərim ilə eyni mənbə) */let gm=0;try{const x=new Date();x.setMinutes(x.getMinutes()-x.getTimezoneOffset());gm=M.GA507&&M.GA507.minutes?(+M.GA507.minutes(x.toISOString().slice(0,10))||0):0;}catch(e){}const a=(+l.act||0)+gm,st=+l.steps||0;return {ic:'walk',n:'Hərəkət',v:a?a+' '+t('dəq'):(st?st+' '+t('addım'):t('qeyd yoxdur')),ok:a>=30||st>=7000,act:'data-go="#compass-today"'};},
  sleep:l=>{const z=l.sleep;return {ic:'moon',n:'Yuxu',v:z!=null&&z!==''?z+' '+t('saat'):t('qeyd yoxdur'),ok:z!=null&&z!=='',act:'data-go="#compass-rhythm"'};},
  mind:l=>({ic:'leaf',n:'Nəfəs',v:t('2 dəq · başla'),ok:false,act:'data-go="#compass-breath"'})};
 const MN2={1:'Kefsiz',2:'Normal',3:'Yaxşı',4:'Əla'};
 const pick=()=>{const act=CH.concat(Object.keys(PR)).find(id=>{const x=M.ST.progs&&M.ST.progs[id];return x&&!x.completed;});
  return act==='me7'?['mind','sleep','move']:['move','sleep','mind'];}; /* su və əhval yuxarıda ayrıca sətirdədir — təkrar yox */
 TI.on('today',(v,h)=>{if(String(h||'').split('?')[0]!=='#home'&&(h||'')!=='')return;const r=v.querySelector('section.ti1 .ti1r');if(!r)return;const l=LOG();
  const html=`<div class="ls267" role="group" aria-label="${E(t('Günün vərdişləri'))}"><small>${E(t('Günün vərdişləri'))}</small><div class="g">${pick().map(k=>{const x=HB[k](l);return `<button type="button" class="${x.ok?'ok':''}" ${x.act}><span class="ic">${sv(x.ic,16)}</span><b>${E(t(x.n))}</b><small>${E(x.v)}${x.ok?' ✓':''}</small></button>`;}).join('')}</div></div>`;
  let b=r.querySelector(':scope > .ls267');if(b&&b.outerHTML===html)return;if(b)b.remove();r.insertAdjacentHTML('beforeend',html);});
 const c5=document.createElement('style');c5.textContent=`.ls267{margin-top:10px;display:grid;gap:6px}.ls267>small{color:var(--muted,#666);font-weight:600}.ls267 .g{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.ls267 button{display:grid;justify-items:start;gap:2px;padding:10px;border-radius:16px;border:1px solid #CFE0C8;background:#fff;font:inherit;color:var(--ink);text-align:left;min-height:64px}
#view .ls267 button .ic:not(#_a){color:var(--ti,#6B5689)!important;background:transparent!important;display:grid;width:auto;height:auto}.ls267 button small{color:var(--muted,#666);font-size:.75rem}.ls267 button.ok{background:#F1F6EE;border-color:var(--ti,#6B5689)}`;document.head.appendChild(c5);}
M.LS253={CH,SAFE,mood:()=>LOG().mood||0,day};
})();
