/* MyKAHI V3.1.243 · Dil (i18n) — AZ · RU · EN seçicisi və DOM tərcüməsi. Agent L1. Söndürücü: ?s243=0 */
/* Necə işləyir (sahib 04.12.2026: «rus və ingilis dili, yuxarı naviqasiyadan»):
   1) Lüğət: parts/i18n-dict.js → window.KAHI_I18N_ROWS = [[az, ru, en], …] (açar = Azərbaycan mənbə mətni; rəqəmlər «#»).
   2) M.t sarğısı: RU/EN tərcüməsi varsa onu qaytarır (modullar t-ni əvvəlcədən götürdüyü üçün əsas iş 3-cü addımdadır).
   3) DOM keçidi: bir MutationObserver; yalnız mətn düyünləri və aria-label / placeholder / title; idempotent
      (hər düyünün AZ mənbəyi WeakMap-də saxlanılır). Uyğunluq: dəqiq → rəqəmli şablon (# ↔ rəqəm) → ön/son işarələr
      (✓ ♡ ⚠ : …) → « · » ilə bölünmüş hissələr. İstifadəçi mətni, input/textarea, [contenteditable], [data-i18n-skip] toxunulmur;
      lüğətdə olmayan mətn (yemək adı, ad, rəqəm) olduğu kimi qalır.
   4) Seçim localStorage 'kahi_lang' (az|ru|en); <html lang> yenilənir. AZ-a qayıdanda bütün düyünlər mənbəyə qaytarılır və ekran yenidən çəkilir.
   5) Seçici: «AZ · RU · EN» kompakt həb — yuxarı başlıqda (Köməkçi/Profil yanında, bütün əsas ekranlarda) və Profil → Parametrlər.
   6) Dürüstlük: Köməkçinin cavabları və hüquqi sənədlər hələlik AZ — RU/EN-də bunu deyən qeyd göstərilir.
   Yalnız müştəri rejimində (kahi_sahib!=='1'); sahib rejimində həmişə AZ. */
(function(){
'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s243=0\b/.test(QS))return;
const M=window.MK;if(!M)return;
const ROWS=window.KAHI_I18N_ROWS||[];
const LS=k=>{try{return localStorage.getItem(k);}catch(e){return null;}};
const LSset=(k,v)=>{try{localStorage.setItem(k,v);}catch(e){}};
const SAHIB=()=>LS('kahi_sahib')==='1';
const LANGS=['az','ru','en'];
const NAMES={az:'Azərbaycanca',ru:'Русский',en:'English'};
const NUM=/\d+(?:[.,:]\d+)*/g;
const sp=s=>s.replace(/\s+/g,' ').trim();
/* ── lüğət xəritələri */
const MAP={ru:new Map(),en:new Map()};
ROWS.forEach(r=>{if(!r||!r[0])return;const k=sp(r[0]);if(r[1])MAP.ru.set(k,r[1]);if(r[2])MAP.en.set(k,r[2]);});
const REV={ru:new Set(MAP.ru.values()),en:new Set(MAP.en.values())}; /* əhatə ölçüsü üçün */
/* tərs xəritə (tərcümə → AZ): başqa qat DOM-dan oxuduğu tərcümə olunmuş mətni (məs. «Geri: …» başlığı) yaddaşda saxlayanda dil dəyişəndə düzəldir */
const BACK=new Map();ROWS.forEach(r=>{if(!r||!r[0])return;const k=sp(r[0]);[r[1],r[2]].forEach(x=>{if(x&&x!==k&&!BACK.has(x))BACK.set(x,k);});});
const toAz=s=>{let v=BACK.get(s);if(v!=null)return v;const nums=s.match(NUM);if(nums){v=BACK.get(s.replace(NUM,'#'));if(v!=null){let i=0;return v.replace(/#/g,()=>nums[i]!=null?nums[i++]:'#');}}return null;};
let LANG=LS('kahi_lang');if(!LANGS.includes(LANG))LANG='az';
const lang=()=>SAHIB()?'az':LANG;
/* ── bir mətnin tərcüməsi (null = tapılmadı) */
/* 30.12.2026: tarix — «bazar ertəsi, 4 yan» / «Cümə 1 yan» / «4 yanvar» (yalnız lüğətdə dəqiq sətir olmayanda). Rusca gün adı cümlə içində kiçik hərflə. */
const DWN={'bazar ertəsi':['понедельник','Monday'],'çərşənbə axşamı':['вторник','Tuesday'],'çərşənbə':['среда','Wednesday'],'cümə axşamı':['четверг','Thursday'],'cümə':['пятница','Friday'],'şənbə':['суббота','Saturday'],'bazar':['воскресенье','Sunday']};
const DMN=['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'],DMF=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
const DMS=[['янв','Jan'],['фев','Feb'],['мар','Mar'],['апр','Apr'],['мая','May'],['июн','Jun'],['июл','Jul'],['авг','Aug'],['сен','Sep'],['окт','Oct'],['ноя','Nov'],['дек','Dec']];
const DML=[['января','January'],['февраля','February'],['марта','March'],['апреля','April'],['мая','May'],['июня','June'],['июля','July'],['августа','August'],['сентября','September'],['октября','October'],['ноября','November'],['декабря','December']];
const DRX=/^(?:(bazar ertəsi|çərşənbə axşamı|cümə axşamı|çərşənbə|cümə|şənbə|bazar)(?:,? (?=\d)|$))?(?:(\d{1,2}) ([a-zə]{3,8}))?$/;
function dateTr(s,m){const lc=s.toLocaleLowerCase('az');const q=lc.match(DRX);if(!q||(!q[1]&&!q[2]))return null;const i=m===MAP.ru?0:1;let o='';
 if(q[1]){o=DWN[q[1]][i];if(!i&&s[0]!==lc[0])o=o[0].toUpperCase()+o.slice(1);}
 if(q[2]){const a=DMN.indexOf(q[3]),b=DMF.indexOf(q[3]);if(a<0&&b<0)return null;o+=(o?', ':'')+q[2]+' '+(b>=0&&a<0?DML[b]:DMS[a])[i];}return o;}
function core(s,m){
 if(!s)return null;let v=m.get(s);if(v!=null)return v;
 const nums=s.match(NUM);
 if(nums){v=m.get(s.replace(NUM,'#'));if(v!=null){let i=0;return v.replace(/#/g,()=>nums[i]!=null?nums[i++]:'#');}}
 if(/\bMyKAHI\b/.test(s))return core(s.replace(/\bMyKAHI\b/g,'myKAHI'),m); /* brend yazılışı fərqli ola bilər */
 return null;
}
const EDGE=/^([^A-Za-zƏəĞğİıÖöÜüÇçŞşА-Яа-яЁё«"(\d]*)([\s\S]*?)([\s:.,;!?…»)"]*)$/;
function tr1(s,m){
 let v=core(s,m);if(v!=null)return v;v=dateTr(s,m);if(v!=null)return v;
 const e=s.match(EDGE);if(e&&(e[1]||e[3])&&e[2]){v=core(e[2],m);if(v!=null)return e[1]+v+e[3];}
 /* V3.1.493: «6 200 addım», «hədəf 7 000» — rəqəm + söz (addımda cəm forması) */
 const NR='[~≈]?\\d[\\d \\u00a0\\u202f.,]*';
 let q=s.match(new RegExp('^('+NR+') (\\S.*)$'));if(q){const w=q[2]==='addım'?STEP(q[1],m):core(q[2],m);if(w!=null)return q[1]+' '+w;}
 q=s.match(new RegExp('^(\\S.*?) ('+NR+')$'));if(q){const w=core(q[1],m);if(w!=null)return w+' '+q[2];}
 return null;
}
function STEP(ns,m){const n=parseInt(String(ns).replace(/\D/g,''),10)||0;const w=core('addım',m);if(w==='step')return n===1?'step':'steps';
 if(w==='шаг'){const a=n%10,b=n%100;return a===1&&b!==11?'шаг':a>=2&&a<=4&&(b<12||b>14)?'шага':'шагов';}return w;}
function tr(s0,L){const v=tr0(s0,L);if(v!=null||!/\S\s*\n\s*\S/.test(s0))return v; /* V3.1.245: çoxsətirli düyün (məs. nahar qaydasının iki sətri) — tapılmasa hər sətir ayrıca */
 let hit=0;const xs=s0.split('\n').map(p=>{if(!p.trim())return p;const x=tr0(p,L);if(x!=null){hit++;return x;}return p;});return hit?xs.join('\n'):null;}
function tr0(s0,L){
 const m=MAP[L];if(!m||!m.size)return null;
 const s=sp(s0);if(!s||!/[A-Za-zƏəĞğİıÖöÜüÇçŞş]/.test(s))return null;
 let v=tr1(s,m);
 for(const SEP of [' · ',' — ',' › ']){if(v!=null)break;if(!s.includes(SEP))continue;let hit=0;const ps=s.split(SEP).map(p=>{const x=tr1(p,m);if(x!=null){hit++;return x;}return p;});if(hit)v=ps.join(SEP);}
 if(v==null&&s.includes(', ')){const ps=s.split(', ');const xs=ps.map(p=>tr1(p,m));if(xs.every(x=>x!=null))v=xs.join(', ');} /* siyahı (allergenlər): yalnız hamısı tapılarsa */
 if(v==null){const q=s.match(/^(.+?) \(([^()]+)\)$/);if(q){const a=tr1(q[1],m);if(a!=null)v=a+' ('+(tr1(q[2],m)||q[2])+')';}} /* «… (Qlüten)» */
 if(v==null&&/: /.test(s)){const i=s.indexOf(': ');const a=tr1(s.slice(0,i),m),b=tr1(s.slice(i+2),m);if(a!=null&&b!=null)v=a+': '+b;}
 if(v==null)return null;
 const lead=s0.match(/^\s*/)[0],tail=s0.match(/\s*$/)[0];
 return lead+v+tail;
}
const T=(s,L)=>{L=L||lang();if(L==='az')return s;return tr(String(s),L)||s;};
/* ── 2) M.t sarğısı */
const t0=M.t;M.t=s=>{const a=t0(s);return lang()==='az'?a:T(a);};
M.tStep=n=>{const L=lang();if(L==='az')return 'addım';const m=MAP[L];return (m&&m.size&&STEP(String(n),m))||T('addım');}; /* V3.1.493: «6 200 steps / шагов» */
/* ── 3) DOM keçidi */
const SKIP='script,style,textarea,input,noscript,svg,pre,code,[contenteditable],[data-i18n-skip],[translate="no"],.i18p,.i18w,.lm196,.k2u';
const TX=new WeakMap(); /* mətn düyünü → [AZ mənbə, qoyduğumuz mətn] */
const AT=new WeakMap(); /* element → {attr:[AZ, qoyulan]} */
const ATTRS=['aria-label','placeholder','title'];
let skipView=false; /* hüquqi sənəd ekranında #view məzmunu AZ qalır */
function skipEl(el){if(!el||el.closest(SKIP))return true;if(skipView&&el.closest('#view main, #view .legal, #view article, #view .doc'))return true;return false;}
function doText(n,L){
 const p=n.parentElement;if(!p||skipEl(p))return;
 const cur=n.nodeValue;const rec=TX.get(n);
 let src=cur;if(rec){if(cur===rec[1]){if(L==='az'){n.nodeValue=rec[0];TX.delete(n);}return;}if(cur===rec[0]&&L==='az'){TX.delete(n);return;}}
 const t=sp(cur);const az=t&&/[A-Za-zА-Яа-яЁё]/.test(t)?toAz(t):null;
 if(L==='az'){if(az!=null&&az!==t)n.nodeValue=cur.replace(t,az);return;}
 let v=tr(src,L);if(v==null&&az!=null){src=cur.replace(t,az);v=tr(src,L);} /* başqa dildə qalmış mətn */
 if(v==null||v===cur)return;
 TX.set(n,[src,v]);n.nodeValue=v;
}
function doAttrs(el,L){
 if(el.closest&&el.closest('.i18p'))return;
 let rec=AT.get(el);
 ATTRS.forEach(a=>{if(!el.hasAttribute(a))return;const cur=el.getAttribute(a);const r=rec&&rec[a];
  if(r){if(cur===r[1]){if(L==='az'){el.setAttribute(a,r[0]);delete rec[a];}return;}if(L==='az'){delete rec[a];return;}}
  if(L==='az')return;const v=tr(cur,L);if(v==null||v===cur)return;
  if(!rec){rec={};AT.set(el,rec);}rec[a]=[cur,v];el.setAttribute(a,v);});
}
function walk(root,L){
 if(!root)return;
 if(root.nodeType===3){doText(root,L);return;}
 if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
 if(root.nodeType===1){if(root.closest(SKIP)&&!root.matches('input,textarea'))return;if(root.matches('[aria-label],[placeholder],[title]'))doAttrs(root,L);}
 const d=root.ownerDocument||document;
 const tw=d.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>/\S/.test(n.nodeValue)?1:2});
 const list=[];let n;while((n=tw.nextNode()))list.push(n);list.forEach(x=>doText(x,L));
 if(root.querySelectorAll)root.querySelectorAll('[aria-label],[placeholder],[title]').forEach(el=>doAttrs(el,L));
}
let MO=null,pend=new Set(),sched=false;
function flush(){sched=false;const L=lang();const items=[...pend];pend.clear();
 items.forEach(x=>{if(x.isConnected)walk(x,L);});if(MO)MO.takeRecords();
 if(items.some(x=>x.isConnected&&(x.nodeType===1?x:x.parentElement)&&(x.nodeType===1?x:x.parentElement).closest&&(x.nodeType===1?x:x.parentElement).closest('#view header,#view .k34hd')))fitAll();}
function onMut(list){if(SAHIB())return;list.forEach(r=>{if(r.type==='childList')r.addedNodes.forEach(n=>pend.add(n));else if(r.type==='characterData')pend.add(r.target);else if(r.type==='attributes')pend.add(r.target);});
 if(!sched){sched=true;Promise.resolve().then(flush);}}
function observe(){if(MO)return;MO=new MutationObserver(onMut);MO.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});}
/* ── qeydlər (dürüstlük): Köməkçi cavabları və hüquqi mətnlər hələlik AZ */
const NOTE={ru:{ai:'Ответы ассистента переведены автоматически; редкие ответы могут остаться на азербайджанском.',legal:'Юридические тексты пока только на азербайджанском языке.',mt:'Машинный перевод — может быть неточным.'},
 en:{ai:'Assistant answers are machine-translated; a few rare answers may still be in Azerbaijani.',legal:'Legal texts are in Azerbaijani only for now.',mt:'Machine translation — may be inaccurate.'}};
function notes(){
 const L=lang();const v=document.getElementById('view');if(!v)return;
 v.querySelectorAll('.i18n-note').forEach(x=>{if(L==='az'||x.dataset.l!==L)x.remove();});
 if(L==='az')return;const h=(location.hash||'').split('?')[0];
 const kind=/^#ai\b/.test(h)?'ai':/^#legal/.test(h)?'legal':'';
 if(!kind||v.querySelector('.i18n-note'))return;
 const p=document.createElement('p');p.className='i18n-note';p.dataset.l=L;p.setAttribute('role','note');p.setAttribute('data-i18n-skip','');p.textContent=NOTE[L][kind]+' '+NOTE[L].mt;
 const hd=v.querySelector('header');if(hd&&hd.parentNode)hd.parentNode.insertBefore(p,hd.nextSibling);else v.prepend(p);
}
/* ── 5) seçici */
function pill(cls){return `<span class="i18p${cls?' '+cls:''}" role="group" aria-label="${M.E(T('Dil'))}" data-i18n-skip>${LANGS.map(k=>`<button type="button" data-act="i18set" data-v="${k}" aria-pressed="${k===lang()}" aria-label="${NAMES[k]}" lang="${k}">${k.toUpperCase()}</button>`).join('')}</span>`;}
/* başlıq: bir düymə «AZ · RU · EN» (cari dil qalın) → 3 seçimli menyu; 375 px-də loqo + Köməkçi + Profil ilə sığır, toxunma 44 px */
function hpill(){const L=lang();return `<span class="i18w i18h" data-i18n-skip><button type="button" class="i18b" data-act="i18menu" aria-haspopup="true" aria-expanded="false" aria-label="${M.E(T('Dil'))}: ${NAMES[L]}">${LANGS.map(k=>`<span class="${k===L?'on':''}" aria-hidden="true">${k.toUpperCase()}</span>`).join('<i aria-hidden="true">·</i>')}</button>
<span class="i18m" role="menu" hidden>${LANGS.map(k=>`<button type="button" role="menuitemradio" aria-checked="${k===L}" data-act="i18set" data-v="${k}" lang="${k}"><b>${k.toUpperCase()}</b> ${NAMES[k]}</button>`).join('')}</span></span>`;}
function sync(){const L=lang();document.querySelectorAll('.i18p button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.v===L)));
 document.querySelectorAll('.i18m button').forEach(b=>b.setAttribute('aria-checked',String(b.dataset.v===L)));
 document.querySelectorAll('.i18b').forEach(b=>{b.setAttribute('aria-label',T('Dil',L)+': '+NAMES[L]);[...b.querySelectorAll('span')].forEach((x,i)=>x.className=LANGS[i]===L?'on':'');});
 document.querySelectorAll('.i18row small').forEach(x=>x.textContent=NAMES[L]);}
function closeMenu(){document.querySelectorAll('.i18m').forEach(m=>{if(!m.hidden){m.hidden=true;const b=m.parentNode.querySelector('.i18b');if(b)b.setAttribute('aria-expanded','false');}});}
M.ACT.i18menu=(a)=>{const w=a&&a.closest?a.closest('.i18w'):null;if(!w)return;const m=w.querySelector('.i18m');const open=m.hidden;closeMenu();m.hidden=!open;a.setAttribute('aria-expanded',String(open));if(open){const c=m.querySelector('[aria-checked="true"]')||m.querySelector('button');if(c)c.focus({preventScroll:true});}};
document.addEventListener('click',e=>{if(e.target.closest&&!e.target.closest('.i18w'))closeMenu();},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.querySelector('.i18m:not([hidden])')){const b=document.querySelector('.i18m:not([hidden])').parentNode.querySelector('.i18b');closeMenu();if(b)b.focus();}});
/* başlıqda yer çatmırsa (məs. Mütəxəssislər: başlıq + düymələr bir sırada) həb yığcam olur: yalnız cari dil «RU ▾» */
function fit(hd){const w=hd.querySelector('.i18h');if(!w)return;const rg=hd.querySelector('.rg196');if(rg&&w.parentNode!==rg)rg.insertBefore(w,rg.firstChild);w.classList.remove('i18c');
 const de=document.documentElement;const vw=de.clientWidth;const r=hd.getBoundingClientRect();
 const over=()=>de.scrollWidth>vw+1||hd.scrollWidth>hd.clientWidth+1||[...hd.querySelectorAll('.rg196,.av196')].some(x=>x.getBoundingClientRect().right>Math.min(vw-12,r.right)+1)||[...hd.children].some(x=>{const b=x.getBoundingClientRect();return b.width&&b.left<r.left-1;});
 if(over())w.classList.add('i18c');}
let fitT=0;function fitAll(){clearTimeout(fitT);fitT=setTimeout(()=>document.querySelectorAll('#view .i18h').forEach(w=>{const h=w.closest('header')||w.closest('.k34hd');if(h)fit(h);}),80);}
function place(){
 if(SAHIB())return;const v=document.getElementById('view');if(!v)return;
 const hd=v.querySelector('header');
 const k34=!hd&&v.querySelector('.k34hd'); /* Menyu tabının üst sırası (Axtar · Səbət · ♡ · ?) */
 if(k34&&!k34.querySelector('.i18h')){const sp0=k34.querySelector('.k34sp');if(sp0)sp0.insertAdjacentHTML('afterend',hpill());else k34.insertAdjacentHTML('afterbegin',hpill());}
 if(k34){fit(k34);setTimeout(()=>fit(k34),60);}
 if(hd){
  const rg=hd.querySelector('.rg196');let w=hd.querySelector('.i18h');
  if(!w){const pr=hd.querySelector('[data-go="#profile"],[data-go="#ai"]');
   if(rg)rg.insertAdjacentHTML('afterbegin',hpill());
   else if(pr&&pr.parentNode&&pr.parentNode!==hd)pr.parentNode.insertAdjacentHTML('afterbegin',hpill());}
  else if(rg&&w.parentNode!==rg)rg.insertBefore(w,rg.firstChild); /* rg196 sonradan yaranır — həbi Köməkçinin yanına köçür */
  fit(hd);setTimeout(()=>fit(hd),60);
 }
 const h=(location.hash||'').split('?')[0];
 if(/^#start-reg/.test(h))v.querySelectorAll('[data-act="r60lang"]').forEach(b=>{b.disabled=false;const sm=b.querySelector('small');if(sm)sm.remove();}); /* qeydiyyatda RU/EN artıq seçilir */
 if(/^#profile$/.test(h)&&!v.querySelector('.i18row')){
  const hs=[...v.querySelectorAll('b,h2,h3,summary')].find(x=>sp(x.textContent)===T('Parametrlər')||sp(x.textContent)==='Parametrlər');
  const box=hs?(hs.closest('section,details,.card')||hs.parentNode):null;
  const row=`<div class="li i18row" data-i18n-skip><span class="t"><b>${M.E(T('Dil'))}</b><small>${NAMES[lang()]}</small></span>${pill('')}</div>`;
  if(box){const l=box.querySelector('.list');if(l)l.insertAdjacentHTML('afterbegin',row);else box.insertAdjacentHTML('beforeend',row);}
  else{const f=v.querySelector('main')||v;f.insertAdjacentHTML('beforeend',`<section class="card i18card"><b class="h2">${M.E(T('Parametrlər'))}</b><div class="list">${row}</div></section>`);}
 }
}
function apply(){
 const L=lang();document.documentElement.lang=L;
 const h=(location.hash||'').split('?')[0];skipView=/^#legal-doc-/.test(h);
 place();notes();sync();
 walk(document.body,L);if(MO)MO.takeRecords();fitAll();
}
function setLang(k){
 if(!LANGS.includes(k))return;const was=lang();LANG=k;LSset('kahi_lang',k);
 if(was!=='az'&&k!=='az')walk(document.body,'az'); /* əvvəl mənbəyə qaytar, sonra yeni dilə */
 if(k==='az')walk(document.body,'az');
 /* M.render() çağırılmır: tərcümə DOM səviyyəsindədir, yenidən çəkmə bəzi köhnə qatlarda fərqli görünüş yaradır */
 setTimeout(()=>{apply();const b=document.querySelector('.i18b');if(b&&(document.activeElement===document.body||!document.activeElement))b.focus({preventScroll:true});},0);
 if(M.toast)setTimeout(()=>M.toast(k==='az'?'Dil: Azərbaycanca':k==='ru'?'Язык: русский':'Language: English'),30);
}
M.ACT.i18set=(a,v)=>{closeMenu();setLang(v||(a&&a.dataset&&a.dataset.v));};
const r60=M.ACT.r60lang;if(r60)M.ACT.r60lang=(a,v)=>{r60(a,v);if(LANGS.includes(v))setLang(v);};
const oldSet=M.ACT.tb196set;M.ACT.tb196set=(a,v)=>{if(LANGS.includes(v)){document.querySelectorAll('.lm196').forEach(m=>m.hidden=true);setLang(v);}else if(oldSet)oldSet(a,v);};
/* ── API (test və digər qatlar üçün) */
M.I18N={lang,set:setLang,t:T,tr,pill:hpill/* V3.1.298: standart başlıq üçün */,rows:ROWS.length,
 coverage(root){root=root||document.getElementById('view')||document.body;const L=lang();let all=0,ok=0;const miss=[];
  const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=tw.nextNode())){const p=n.parentElement;const s=sp(n.nodeValue);if(!p||!s||!/[A-Za-zƏəĞğİıÖöÜüÇçŞşА-Яа-я]/.test(s)||p.closest('script,style,svg,[data-i18n-skip]')||!p.getClientRects().length)continue;
   all++;if(L==='az'||TX.get(n)||tr(s,L)!=null||REV[L].has(s)||REV[L].has(s.replace(NUM,'#'))||(L==='ru'&&/[А-Яа-яЁё]/.test(s)&&!/[ƏəĞğİıÖöÜüÇçŞş]/.test(s)))ok++;else if(/^[\x20-\x7E·—–₼%+\-…]+$/.test(s)&&!/[ƏəĞğİıÖöÜüÇçŞş]/.test(s))ok++; /* brend/latın (myKAHI, HbA1c, Wellness) dəyişmir */
   else miss.push(s);}
  return {lang:L,all,ok,pct:all?Math.round(ok*1000/all)/10:100,miss};}};
/* ── stil */
const st=document.createElement('style');st.textContent=`
.i18p{display:inline-flex;align-items:center;flex:none;gap:0;padding:2px;border:1px solid #e6ded2;border-radius:999px;background:#fff}
.i18p button{min-width:44px;min-height:44px;padding:0 6px;border:0;border-radius:999px;background:none;font:inherit;font-size:12px;font-weight:700;letter-spacing:.02em;color:#62575B;cursor:pointer}
.i18p button[aria-pressed=true]{background:#22191D;color:#fff}
.i18p button:focus-visible{outline:2px solid #22191D;outline-offset:1px}
.i18w{position:relative;flex:none}
.i18b{display:inline-flex;align-items:center;gap:2px;min-height:44px;padding:0 9px;border:1px solid #e6ded2;border-radius:999px;background:#fff;font:inherit;font-size:11.5px;font-weight:600;letter-spacing:.02em;color:#62575B;cursor:pointer;white-space:nowrap}
.i18b span.on{color:#22191D;font-weight:800;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.i18b i{font-style:normal;color:#b3aaad}
.i18c .i18b{min-width:44px;justify-content:center;padding:0 6px}.rg196:has(.i18c){gap:2px}.i18c .i18b span:not(.on),.i18c .i18b i{display:none}.i18c .i18b span.on{text-decoration:none}.i18c .i18b::after{content:"▾";font-size:11px;color:#62575B;margin-left:2px}
.i18b:focus-visible,.i18m button:focus-visible{outline:2px solid #22191D;outline-offset:1px}
.i18m{position:absolute;right:0;top:50px;z-index:60;display:flex;flex-direction:column;min-width:180px;padding:6px;border-radius:16px;background:#fff;box-shadow:0 8px 28px rgba(34,25,29,.16)}
.i18m[hidden]{display:none}
.i18m button{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 10px;border:0;border-radius:12px;background:none;font:inherit;font-size:14px;color:#22191D;text-align:left;cursor:pointer}
.i18m button[aria-checked=true]{background:#F6F1EA;font-weight:700}
.i18row{align-items:center;gap:10px}.i18row .i18p button{font-size:13px}
html.cm230[lang=ru] .ai196::after{content:"ИИ"}html.cm230[lang=ru] .av196::after{content:"Профиль"}
html.cm230[lang=en] .ai196::after{content:"AI"}html.cm230[lang=en] .av196::after{content:"Profile"}
html.cm230[lang=ru] .ai196::after,html.cm230[lang=ru] .av196::after{font-size:9.5px;letter-spacing:-.01em;max-width:52px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap} /* lead: «ПомощьПрофиль» yapışması */
.i18n-note{margin:4px 0 10px;padding:8px 12px;border-radius:12px;background:#F6F1EA;color:#4a4145;font-size:13px;line-height:1.4}
@media (max-width:380px){.i18b{padding:0 7px;font-size:11px}}
@media (prefers-reduced-motion:no-preference){.i18p button{transition:background .15s,color .15s}}`;
document.head.appendChild(st);
/* ── qarmaqlar */
const R0=M.render;if(typeof R0==='function'){M.render=function(){const r=R0.apply(this,arguments);try{apply();}catch(e){}return r;};}
window.addEventListener('hashchange',()=>setTimeout(apply,0));
const vw=document.getElementById('view');
new MutationObserver(()=>{place();notes();}).observe(vw||document.body,{childList:true});
observe();
document.addEventListener('DOMContentLoaded',apply);setTimeout(apply,0);setTimeout(apply,300);
})();
