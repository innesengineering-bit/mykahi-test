/* MyKAHI V3.1.240 · Faza 1 · Planım — yol xəritəsi: hədəf çəki, + Çəki, həftəlik nəticə, monotonluq, xronologiya, vahid öyün sayı (Roadmap 1.6, 1.9, 1.3-Planım). Söndürücü: ?s240=0. Mənbə: docs/product-audit/07 */
/* H2 V3.1.241: hədəf çəki hər məqsəddə (U3), əvəzdə öz zülalı (U19); qalan H2 işləri f0-plan.js sonunda. G3: yalnız sarğı. ST.f1p; avtomatik əvəz ST.swaps {…,f1:1}. İxrac M.F1: mealCount, mealLabel, logOther, planFocus, slotTarget. Hədlər təklifdir (Dr. Emil). */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})(); 
const f1clean=M0=>{try{const s=M0&&M0.ST;let c=0;if(s&&s.swaps)Object.keys(s.swaps).forEach(k=>{if(s.swaps[k]&&s.swaps[k].f1){delete s.swaps[k];c++;}});if(c){if(s.f1p)delete s.f1p.vsig;M0.save();setTimeout(()=>{try{M0.render(true);}catch(e){}},0);}}catch(e){}};
if(/[?&]s240=0\b/.test(QS)){window.F1PLAN_OFF=true;f1clean(window.MK);return;}
const M=window.MK;if(!M||!M.ROUTES||!M.ACT)return;
const R=M.ROUTES,A=M.ACT,C=M.C||window.MKCalc||{};
const F1=M.F1=M.F1||{};
const t=s=>{try{return M.t?M.t(s):s;}catch(e){return s;}};
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const S=()=>M.ST||{};
const P=()=>(S().profile||{});
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const TD=()=>{try{return M.TODAY();}catch(e){return '';}};
const tDow=()=>{try{return M.todayDow();}catch(e){return 1;}};
const dOf=d=>{try{return M.dateOfDow(d);}catch(e){return '';}};
const addD=(k,n)=>{try{return M.addDays(k,n);}catch(e){return k;}};
const save=()=>{try{M.save&&M.save();}catch(e){}};
const toast=m=>{try{M.toast&&M.toast(m);}catch(e){}};
const need=()=>{try{return M.needOf&&M.needOf();}catch(e){return null;}};
const hasPlan=()=>{try{return !!(P().setup&&M.goal&&M.goal());}catch(e){return false;}};
const K=()=>t('kkal'),Q=()=>t('kq');
const fx=n=>String(Math.round(n*10)/10).replace('.',',');
const gq=v=>{v=+v;return !isFinite(v)?'—':(v>0&&v<1?'<1':String(Math.round(v)));}; /* V3.1.292 rəqəm formatı */
const st=()=>{const s=S();if(!s.f1p||typeof s.f1p!=='object')s.f1p={};return s.f1p;};
const MAIN=s=>s==='Səhər yeməyi'||s==='Nahar'||s==='Şam yeməyi';
const SNK=s=>s==='Qəlyanaltı'||/Ara/.test(s||'');
const DN=['','Bazar ertəsi','Çərşənbə axşamı','Çərşənbə','Cümə axşamı','Cümə','Şənbə','Bazar'];
const WS=['','B.e','Ç.a','Ç','C.a','C','Ş','B'];
const dayMeals=d=>{try{return (M.dayMeals(d)||[]).filter(Boolean);}catch(e){return [];}};
const pk=k=>{const m=/^(\d+)[:_](\d+)$/.exec(String(k||''));return m?{d:+m[1],i:+m[2]}:null;};
const mealAt=k=>{const x=pk(k);if(!x)return null;try{return M.mealOf(x.d,x.i);}catch(e){return null;}};
const eatenOn=k=>{try{return (M.eatenOn?M.eatenOn(k):(S().eaten||{})[k])||[];}catch(e){return [];}};
const isEaten=key=>{const x=pk(key);return !!x&&eatenOn(dOf(x.d)).includes(x.d+':'+x.i);};
function mealCount(d){d=d||tDow();const ms=hasPlan()?dayMeals(d):[];let main,snack;
if(ms.length){main=new Set(ms.filter(m=>!SNK(m.slot)).map(m=>m.slot)).size;snack=ms.filter(m=>SNK(m.slot)).length;}
else{main=3;snack=Math.max(0,(+P().meals||3)-3);}
const label=snack?`${main} ${t('əsas öyün')} + ${snack} ${t('ara öyün')}`:`${main} ${t('əsas öyün')}`;
return {main,snack,total:main+snack,dishes:ms.length,label};}
F1.mealCount=mealCount;F1.mealLabel=d=>mealCount(d).label;
function slotTarget(slot,d){const n=need();if(!n||!n.kcal)return null;const sn=mealCount(d).snack;const sk=sn?Math.min(0.15,0.05*sn):0;const sc=(1-sk)/0.9;
const f=slot==='Səhər yeməyi'?0.25*sc:slot==='Nahar'?0.35*sc:slot==='Şam yeməyi'?0.30*sc:(sn?sk/sn:0.05);
return {kcal:Math.round(n.kcal*f),p:Math.round((n.p||0)*f)};}
F1.slotTarget=slotTarget;
function planStart(){const s=st();if(s.start)return s.start;const c=[S().created||TD()];Object.keys(S().eaten||{}).forEach(k=>{if((S().eaten[k]||[]).length)c.push(k);});
const v=c.filter(x=>/^\d{4}-\d\d-\d\d$/.test(x)).sort()[0]||TD();if(hasPlan()){s.start=v;save();}return v;}
if(A.finish){const oF=A.finish;A.finish=function(){const had=hasPlan();const r=oF.apply(this,arguments);try{if(!had&&!owner()){st().start=TD();save();}}catch(e){}return r;};}
function otherOn(k){const o=st().other||{};return Array.isArray(o[k])?o[k]:[];}
function logOther(slot,o,date){o=o||{};const name=String(o.name||'').trim().slice(0,60);const kcal=Math.round(+o.kcal);const p=Math.max(0,Math.round(+o.p||0));
if(!name||!isFinite(kcal)||kcal<0||kcal>3000)return null;const k=date||TD();const s=st();s.other=s.other||{};
const e={slot:String(slot||''),name,kcal,p,at:Date.now()};(s.other[k]=s.other[k]||[]).push(e);
Object.keys(s.other).forEach(x=>{if(x<addD(TD(),-60))delete s.other[x];});save();return e;}
F1.logOther=logOther;F1.otherOn=otherOn;
if(typeof M.dayStat==='function'&&!M.dayStat.__f1){const oDS=M.dayStat;M.dayStat=function(k){const r=oDS.apply(this,arguments);try{if(owner()||!r)return r;const L=otherOn(k);if(!L.length)return r;
return Object.assign({},r,{kc:(r.kc||0)+L.reduce((a,x)=>a+x.kcal,0),pr:(r.pr||0)+L.reduce((a,x)=>a+(x.p||0),0),other:L});}catch(e){return r;}};M.dayStat.__f1=1;}
const logged=k=>{try{const r=M.dayStat(k);return !!(r&&(r.done>0||(r.other||[]).length));}catch(e){return eatenOn(k).length>0;}};
function candOf(o){if(!o)return null;if(o.type==='k'){const x=(M.BYID||{})[o.id];if(!x)return null;return {dish:x.n,kcal:+x.kcal||0,p:Math.round(+x.pr||0),mid:x.id,kahiOnly:true};}
const q=(M.ALLPLAN||[]).find(y=>y.dish===(o.dish||o.n))||o;return {dish:q.dish||q.n,kcal:+q.kcal||0,p:+q.p||0,mid:q.mid};}
function safe(m,x){try{if(M.issuesOf(Object.assign({},m,x.c)).bad)return false;}catch(e){return false;}
try{const id=x.o.type==='k'?x.o.id:x.c.mid;const it=id&&(M.BYID||{})[id];if(it&&M.F0&&M.F0.risk&&M.F0.risk(it)==='known')return false;}catch(e){return false;}return true;}
function alts(m,n){let L=[];try{L=C.swapOptions(m,M.ITEMS,M.ALLPLAN,M.REC,P(),n||40)||[];}catch(e){}
L=L.map(o=>({o,c:candOf(o)})).filter(x=>x.c&&x.c.dish!==m.dish&&safe(m,x));
const cats=(C.SLOTCAT||{})[m.slot]||[];const seen=new Set(L.map(x=>x.c.dish).concat([m.dish]));const add=o=>{const x={o,c:candOf(o)};if(x.c&&safe(m,x))L.push(x);};
(M.ITEMS||[]).forEach(it=>{if(!cats.includes(it.c)||seen.has(it.n))return;try{if(C.okFor&&!C.okFor(it,P()))return;}catch(e){return;}seen.add(it.n);add({type:'k',id:it.id,n:it.n});});
(M.ALLPLAN||[]).forEach(d=>{if(d.slot!==m.slot||seen.has(d.dish))return;seen.add(d.dish);add({type:'p',dish:d.dish,n:d.dish});});return L;}
const hasAl=()=>(P().allergies||[]).length>0||!!String(P().allergyNote||'').trim()||(P().sensi||[]).length>0;
function vsig(){const p=P();const n=need()||{};let T='';try{T=M.tier();}catch(e){}return JSON.stringify([T,n.kcal,n.p,p.goal,p.allergies,p.allergyNote||'',p.diet,(p.sensi||[]).length,p.meals,dOf(1)]);}
function variety(){if(owner()||!hasPlan())return;const s=st();const sig=vsig();if(s.vsig===sig)return;s.vsig=sig;
let T;try{T=String(M.tier());}catch(e){return;}const sw=S().swaps||(S().swaps={});const td=tDow();
Object.keys(sw).forEach(k=>{const v=sw[k];if(!v||!v.f1)return;const a=k.split(':');if(a[0]!==T||(+a[1]>=td&&!isEaten(a[1]+':'+a[2])))delete sw[k];});
const lose=P().goal==='lose';const nm=x=>String(x||'').replace(/\s+(?:cito|\(citomed\))\s*$/i,'').replace(/\s+/g,' ').trim().toLowerCase();let ch=0,short=[];
const lockT=eatenOn(TD()).length>0;
for(let pass=0;pass<2;pass++){const cnt={};let pc=0;short=[];for(let d=1;d<=7;d++)dayMeals(d).forEach(m=>{if(MAIN(m.slot))cnt[nm(m.dish)]=(cnt[nm(m.dish)]||0)+1;});
for(let d=7;d>=td&&ch<12;d--){if(d===td&&lockT)break;const ms=dayMeals(d);const dn={};ms.forEach(x=>{dn[nm(x.dish)]=(dn[nm(x.dish)]||0)+1;});ms.forEach(m=>{if(!MAIN(m.slot)||ch>=12)return;const k=T+':'+m.key;const cur=sw[k];if((cur&&!cur.f1)||isEaten(m.key))return;
const tg=slotTarget(m.slot,d);const q=m.autoP||1;const high=lose&&tg&&m.kcal>1.5*tg.kcal;const a=nm(m.dish);if(!((cnt[a]||0)>2||dn[a]>1||high))return;
const base=m.kcal/q,bp=(m.p||0)/q;let best=null,bs=1e9;
alts(m,40).forEach(x=>{const c=x.c,b=nm(c.dish);if(dn[b]||(cnt[b]||0)>=2)return;if(lose&&tg&&c.kcal*q>1.5*tg.kcal)return;
const ref=high?tg.kcal/q:base;const dk=Math.abs(c.kcal-ref)/Math.max(1,ref);if(!high&&dk>0.35)return;
const sc=dk+0.6*Math.max(0,(high?tg.p/q:bp)-c.p)/Math.max(1,high?tg.p/q:bp)+(x.o.other?0.5:0)+(c.kahiOnly?0:0.05)+(cnt[b]||0)*0.25;if(sc<bs){bs=sc;best=x;}});
if(best){const b=nm(best.c.dish);sw[k]=Object.assign(best.o.type==='k'?{type:'k',id:best.o.id}:{type:'p',dish:best.o.dish},{f1:1,why:high?'kcal':'rep'});cnt[a]--;dn[a]--;cnt[b]=(cnt[b]||0)+1;dn[b]=1;ch++;pc++;}
else short.push(m.dish);});}
if(!pc)break;}
s.vshort=[...new Set(short)].slice(0,3);s.vch=ch;save();}
F1.variety=variety;
const CSS=window.F1PLAN_CSS||''; /* V3.1.241: CSS f0-plan.js-in H2 blokunda (ölçü həddi) */
function style(){if(document.getElementById('f1plancss'))return;const s=document.createElement('style');s.id='f1plancss';s.textContent=CSS;document.head.appendChild(s);}
function closeSheet(){document.querySelectorAll('.f1sh').forEach(x=>{const f=x._from;x.remove();try{f&&f.focus&&f.focus();}catch(e){}});}
function sheet(id,html,onMount){closeSheet();style();const w=document.createElement('div');w.className='f1sh cm230keep';w._from=document.activeElement;
w.innerHTML=`<div class="pn" role="dialog" aria-modal="true" aria-labelledby="${id}">${html}</div>`;
w.addEventListener('click',e=>{if(e.target===w)closeSheet();});
w.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeSheet();}
if(e.key==='Tab'){const f=[...w.querySelectorAll('button:not([disabled]),input')],a=f[0],z=f[f.length-1],x=document.activeElement;if(e.shiftKey?x===a:x===z){e.preventDefault();(e.shiftKey?z:a).focus();}}});
w.addEventListener('click',e=>{const b=e.target.closest('[data-f1x]');if(b){e.preventDefault();e.stopPropagation();const g=b.dataset.go;closeSheet();if(g)M.go(g);}},true);
document.body.appendChild(w);if(onMount)onMount(w);setTimeout(()=>{const f=w.querySelector('input,button.pri');if(f)f.focus();},40);return w;}
window.addEventListener('hashchange',closeSheet);
const num=v=>{const x=parseFloat(String(v==null?'':v).replace(',','.'));return isFinite(x)?x:NaN;};
function weights(){return (S().weights||[]).filter(w=>w&&w.d&&isFinite(+w.kg)&&+w.kg>0).slice().sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:0);}
const curW=()=>{const W=weights();return W.length?+W[W.length-1].kg:(+P().weight||0);};
const hM=()=>(+P().height||0)/100;
const bmiMinKg=()=>{const h=hM();return h?Math.ceil(18.5*h*h*10)/10:0;};
const special=()=>{try{return !!(M.SP49&&M.SP49.needsDoc&&M.SP49.needsDoc());}catch(e){return false;}};
const minor=()=>{try{return !!(C.MINOR&&C.MINOR(P()));}catch(e){return false;}};
const PACE={slow:{lose:[0.25,0.5],muscle:[0.1,0.25],t:'Yavaş'},mid:{lose:[0.5,1],muscle:[0.25,0.5],t:'Orta'}};
function eta(w0,tw,pace,g){const r=(PACE[pace]||PACE.slow)[g==='muscle'?'muscle':'lose'];const d=Math.abs(tw-w0);if(!w0||d<0.5)return null;
const a=Math.max(1,Math.round(d/(w0*r[1]/100))),b=Math.max(a,Math.round(d/(w0*r[0]/100)));return {a,b,r};}
function planRate(){const n=need();const g=P().goal;const adj=(C.GOALADJ||{})[g];if(!n||!n.kcal||!adj||n.floored)return null;const tdee=(n.base||n.kcal)/(1+adj);
return Math.round(Math.abs(tdee*adj)*7/7700*10)/10;}
function targetCheck(v,g,pace){const w0=curW();if(!isFinite(v))return {er:t('Hədəf çəkini kq ilə yaz (məs. 68,5).')};
if(v<30||v>250)return {er:t('30–250 kq aralığında yaz.')};
if(g==='lose'){const mn=bmiMinKg();if(mn&&v<mn)return {er:`${t('BKİ 18,5-dən aşağıdır. Ən azı')} ${fx(mn)} ${Q()}`};
if(v>=w0-0.5)return {er:`${t('İndiki çəkidən')} (${fx(w0)}) ${t('az olmalıdır.')}`};}
if(g==='muscle'){if(v<=w0+0.5)return {er:`${t('İndiki çəkidən')} (${fx(w0)}) ${t('çox olmalıdır.')}`};if(v>w0*1.15)return {er:t('Bir mərhələdə ən çox +15%.')};}
const e=eta(w0,v,pace,g);const pr=g==='lose'?planRate():null;
return {ok:e?`${t('Təxminən')} ${e.a}–${e.b} ${t('həftə')} (${t('həftədə')} ${fx(w0*e.r[0]/100)}–${fx(w0*e.r[1]/100)} ${Q()})${pr?` · ${t('plan kalorisi ~')}${fx(pr)} ${t('kq/həftə verir')}`:''}. ${t('Təxminidir.')}`:''};}
function openTarget(){const g=P().goal;const s=st();
const cw=curW()?`<p>${t('İndiki çəki')}: <b>${fx(curW())} ${Q()}</b></p>`:'';
if(minor()||special()){sheet('f1tgh',`<h2 id="f1tgh">${t('Hədəf çəki')}</h2>${cw}<p>${minor()?t('18 yaşadək hədəf çəki qoyulmur — böyümə dövründə çəkini və boyu həkim izləyir.'):t('Xüsusi hal qeyd olunub — hədəfi dietoloqla birlikdə təyin et.')}</p><div class="bt"><button type="button" class="pri" data-f1x data-go="#care">${t('Mütəxəssislər')}</button><button type="button" data-f1x>${t('Bağla')}</button></div>`);return;}
if(g!=='lose'&&g!=='muscle'){sheet('f1tgh',`<h2 id="f1tgh">${t('Hədəf çəki')}</h2>${cw}<p>${g==='energy'?t('Məqsədin enerji və gümrahlıqdır — çəki hədəfi istəsən, məqsədi dəyiş (arıqlamaq və ya əzələ).'):t('Məqsədin çəkini saxlamaqdır — hədəf istəsən, məqsədi dəyiş.')}</p><div class="bt"><button type="button" class="pri" data-f1x data-go="#nutrition-goal">${t('Məqsədi dəyiş')}</button><button type="button" data-f1x>${t('Bağla')}</button></div>`);return;}
let pace=s.pace||'slow';
const w=sheet('f1tgh',`<h2 id="f1tgh">${t('Hədəf çəki')} · ${t('könüllü')}</h2>
<p>${t('İndiki çəki')}: <b>${fx(curW())} ${Q()}</b>${g==='lose'&&bmiMinKg()?` · ${t('sağlam aşağı hədd')} ${fx(bmiMinKg())} ${Q()} (${t('BKİ')} 18,5)`:''}</p>
<label>${t('Hədəf çəki, kq')}<input type="text" inputmode="decimal" autocomplete="off" id="f1tgv" value="${s.tw?fx(s.tw):''}" aria-describedby="f1tgm"></label>
<div class="ch" role="group" aria-label="${E(t('Temp'))}">${['slow','mid'].map(k=>`<button type="button" data-pc="${k}" aria-pressed="${pace===k}">${t(PACE[k].t)}<small>${g==='lose'?(k==='slow'?'0,25–0,5%':'0,5–1%'):(k==='slow'?'0,1–0,25%':'0,25–0,5%')} ${t('çəki / həftə')}</small></button>`).join('')}</div>
<div class="ms" id="f1tgm" aria-live="polite"></div>
<div class="bt"><button type="button" class="pri" id="f1tgs" disabled>${t('Yadda saxla')}</button>${s.tw?`<button type="button" id="f1tgd">${t('Hədəfi sil')}</button>`:''}<button type="button" data-f1x>${t('Ləğv et')}</button></div>
<p>${t('Hədəf plan kalorisini dəyişmir — yalnız irəliləyişi və təxmini müddəti göstərir. Tibbi tövsiyə deyil.')}</p>`);
const inp=w.querySelector('#f1tgv'),ms=w.querySelector('#f1tgm'),sv=w.querySelector('#f1tgs');
const chk=()=>{const raw=inp.value.trim();if(!raw){ms.className='ms';ms.textContent='';sv.disabled=true;return null;}const v=num(raw);const r=targetCheck(v,g,pace);
ms.className='ms '+(r.er?'er':'ok');ms.textContent=r.er||r.ok;sv.disabled=!!r.er;inp.setAttribute('aria-invalid',r.er?'true':'false');return r.er?null:v;};
inp.addEventListener('input',chk);
w.querySelectorAll('[data-pc]').forEach(b=>b.addEventListener('click',()=>{pace=b.dataset.pc;w.querySelectorAll('[data-pc]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));chk();}));
sv.addEventListener('click',()=>{const v=chk();if(v==null)return;closeSheet();M.upd(()=>{const s2=st();s2.tw=Math.round(v*10)/10;s2.pace=pace;s2.tset=TD();s2.tw0=curW();},null);
const e=eta(curW(),v,pace,g);toast(`${t('Hədəf yadda saxlandı')}: ${fx(v)} ${Q()}${e?` · ${t('təxminən')} ${e.a}–${e.b} ${t('həftə')}`:''}`);});
const dl=w.querySelector('#f1tgd');if(dl)dl.addEventListener('click',()=>{closeSheet();M.upd(()=>{const s2=st();delete s2.tw;delete s2.tset;delete s2.tw0;},t('Hədəf çəki silindi'));});
if(s.tw)chk();}
A.f1tgt=()=>openTarget();
function weightCheck(v){const W=weights();const last=W.length?W[W.length-1]:null;const lk=last?+last.kg:+P().weight||0;
if(!isFinite(v))return {er:t('Çəkini kq ilə yaz (məs. 71,4).')};if(v<30||v>250)return {er:t('30–250 kq aralığında yaz.')};
if(lk){const df=(v-lk)/lk;const ad=Math.abs(df);const days=last?Math.max(0,Math.round((new Date(TD()+'T12:00:00')-new Date(last.d+'T12:00:00'))/864e5)):99;
const tx=`${t('Son ölçmə')}: ${fx(lk)} ${Q()}${last?' ('+last.d.split('-').reverse().slice(0,2).join('.')+')':''} → ${df>0?'+':df<0?'−':'±'}${fx(Math.abs(v-lk))} ${Q()}`;
if(ad>0.10&&days<=30)return {er:`${tx}. ${t('10%-dən çox fərq — yazı səhvi ola bilər. Doğrudursa, «Ölçüləri dəyiş» ilə yenilə.')}`};
if(ad>0.03&&days<=7)return {wn:`${tx}. ${t('Bir həftədə 3%-dən çox dəyişmə nadirdir — düzdürsə, təsdiq et.')}`};
const h=hM();if(h&&v/(h*h)<17)return {wn:`${tx}. ${t('BKİ 17-dən aşağıdır — həkimlə məsləhətləş.')}`};
return {ok:tx};}
return {ok:''};}
function openWeight(){const W=weights();const today=W.find(x=>x.d===TD());let conf=false;
const w=sheet('f1wgh',`<h2 id="f1wgh">${t('Çəki qeydi')}</h2>
<p>${t('Ən dəqiqi: səhər, ac qarına, eyni tərəzidə.')}${today?` <b>${t('Bu gün artıq')} ${fx(+today.kg)} ${t('kq qeyd olunub — yenisi onu əvəz edəcək.')}</b>`:''}</p>
<label>${t('Bugünkü çəki, kq')}<input type="text" inputmode="decimal" autocomplete="off" id="f1wgv" aria-describedby="f1wgm"></label>
<div class="ms" id="f1wgm" aria-live="polite"></div>
<div class="bt"><button type="button" class="pri" id="f1wgs" disabled>${t('Yadda saxla')}</button><button type="button" data-f1x>${t('Ləğv et')}</button></div>`);
const inp=w.querySelector('#f1wgv'),ms=w.querySelector('#f1wgm'),sv=w.querySelector('#f1wgs');
const chk=()=>{const raw=inp.value.trim();if(!raw){ms.className='ms';ms.textContent='';sv.disabled=true;return null;}
const v=num(raw);const r=weightCheck(v);ms.className='ms '+(r.er?'er':r.wn?'wn':'ok');ms.textContent=r.er||r.wn||r.ok||'';sv.disabled=!!r.er;inp.setAttribute('aria-invalid',r.er?'true':'false');return r;};
inp.addEventListener('input',()=>{conf=false;sv.textContent=t('Yadda saxla');chk();});
sv.addEventListener('click',()=>{const r=chk();if(!r||r.er)return;if(r.wn&&!conf){conf=true;sv.textContent=t('Bəli, rəqəm düzdür — yadda saxla');return;}
const v=Math.round(num(inp.value)*10)/10;const n0=(need()||{}).kcal;const w0=curW();closeSheet();
M.upd(()=>{const s=S();s.weights=s.weights||[];const l=s.weights.find(x=>x.d===TD());if(l)l.kg=v;else s.weights.push({d:TD(),kg:v});P().weight=v;},null);
const n1=(need()||{}).kcal;
toast(`${t('Çəki yadda saxlandı')}: ${fx(w0)} → ${fx(v)} ${Q()}. `+(n0&&n1&&n0!==n1?`${t('Gündəlik hədəf')} ${n0} → ${n1} ${t('kkal (çəkiyə görə yenidən hesablandı).')}`:`${t('Gündəlik hədəf dəyişmədi')}${n1?' (~'+n1+' '+K()+')':''}.`));});}
A.f1wgt=()=>openWeight();
function targetBlock(){const s=st();const W=weights();const now=curW();const g=P().goal;
const lm=(g==='lose'||g==='muscle')&&!special();/* U3: «Hədəf çəki» hər məqsəddə görünür; <18 — səbəb */
const btns=`<div class="f1row"><button type="button" class="f1b pri" data-act="f1wgt">+ ${t('Çəki')}</button>${minor()?'':`<button type="button" class="f1b" data-act="f1tgt">${lm?(s.tw?t('Hədəfi dəyiş'):t('Hədəf çəki qoy')):t('Hədəf çəki')}</button>`}</div>${minor()?`<small>${t('Hədəf çəki 18 yaşadək qoyulmur — böyümə dövründə çəkini həkim izləyir.')}</small>`:''}`;
if(!s.tw||!(g==='lose'||g==='muscle'))return `<div class="f1tg" data-ti-own><small>${t('Çəki')}: ${now?`<b>${fx(now)} ${Q()}</b>${W.length?` · ${W.length} ${t('ölçmə')}`:''}`:t('qeyd yoxdur')}</small>${btns}</div>`;
const w0=+s.tw0||+(W.find(x=>x.d>=(s.tset||''))||W[0]||{}).kg||now;const tw=+s.tw;
const tot=Math.abs(tw-w0),dn=g==='lose'?w0-now:now-w0;const pct=tot?Math.max(0,Math.min(100,Math.round(dn/tot*100))):0;
const e=eta(now,tw,s.pace,g);const done=g==='lose'?now<=tw:now>=tw;
return `<div class="f1tg" data-ti-own><small>${t('Hədəfə doğru · yalnız qeyd etdiyin çəkilər')}</small>
<b>${fx(w0)} → ${fx(now)} → ${fx(tw)} ${Q()}</b>
<div class="f1tl" role="progressbar" aria-label="${E(t('Hədəf çəkiyə irəliləyiş'))}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
<small>${done?t('Hədəfə çatmısan — məqsədi yenilə.'):e?`${t('Qalıb')} ${fx(Math.abs(now-tw))} ${Q()} · ${t('təxminən')} ${e.a}–${e.b} ${t('həftə')} (${t(PACE[s.pace]?PACE[s.pace].t:'Yavaş').toLowerCase()} ${t('temp')})`:''}</small>${btns}</div>`;}
function weekly(){const n=need();if(!n||!n.kcal)return '';const st0=planStart();const td=TD();const days=Math.round((new Date(td+'T12:00:00')-new Date(st0+'T12:00:00'))/864e5)+1;const dw=tDow();
if(!(days>=7||dw===7||dw===1))return '';const L=[];for(let k=6;k>=0;k--){const d=addD(td,-k);if(d<st0)continue;let r=null;try{r=M.dayStat(d);}catch(e){}L.push({d,r,lg:logged(d)});}
const lg=L.filter(x=>x.lg);if(!lg.length)return '';const avg=Math.round(lg.reduce((a,x)=>a+(x.r?x.r.kc:0),0)/lg.length);const pd=lg.filter(x=>x.r&&x.r.pr>=0.8*(n.p||0)).length;
const W=weights().filter(x=>x.d>=addD(td,-13));let wl='';if(W.length>=2){const dk=+W[W.length-1].kg-(+W[0].kg);wl=`${dk>0?'+':dk<0?'−':'±'}${fx(Math.abs(dk))} ${Q()}`;}
const al=(P().allergies||[]).join(' ')+' '+(P().allergyNote||'');const pSrc=/Süd/.test(al)?(/Yumurta/.test(al)?t('mərci, noxud və ya toyuq'):t('yumurta, mərci və ya toyuq')):t('yumurta, kəsmik və ya qatıq');
let tip;if(lg.length<4)tip=t('Həftədə ən azı 4 gün qeyd et — nəticə daha dəqiq olur. Unudulan öyünü 48 saat ərzində əlavə edə bilərsən.');
else if(pd<lg.length/2)tip=`${t('Zülal hədəfinə az gündə çatdın. Səhər yeməyinə zülallı məhsul əlavə et')} (${pSrc}).`;
else if(avg<0.85*n.kcal)tip=t('Qəbul hədəfdən xeyli aşağıdır. Öyün buraxma — çox az yemək enerjini və əzələni azaldır.');
else if(avg>1.10*n.kcal)tip=t('Qəbul hədəfdən yuxarıdır. Şam porsiyasını kiçilt və ya ara öyünü meyvə ilə əvəz et.');
else tip=t('Yaxşı ritmdir — eyni qaydanı davam etdir.');
return `<section class="f1wr cm230keep" data-ti-own aria-labelledby="f1wrh"><span class="ti-eyebrow">${t('Həftəlik nəticə')}</span><h3 id="f1wrh">${t('Son 7 gün')}${st0>addD(td,-6)?' · '+t('plan başlayandan'):''}</h3>
<dl><div><dt>${t('Qeyd olunan gün')}</dt><dd>${lg.length} / ${L.length}</dd></div><div><dt>${t('Orta qəbul')}</dt><dd>${avg} / ${n.kcal} ${K()}</dd></div>
<div><dt>${t('Zülal ≥80% olan gün')}</dt><dd>${pd} / ${lg.length}</dd></div><div><dt>${t('Çəki dəyişimi')}</dt><dd>${wl||t('2 ölçmə lazımdır')}</dd></div></dl>
<p><b>${t('Bir təklif')}:</b> ${E(tip)}</p><p class="fn">${t('Yalnız qeydlər üzrə · tibbi tövsiyə deyil.')}</p></section>`;}
function subDays(){try{const x=F1.subNext&&F1.subNext();if(!x)return [];return (Array.isArray(x)?x:[x]).filter(Boolean);}catch(e){return [];}}
function weekView(){const n=need();const td=tDow();const sd=subDays();const st0=planStart();let tot=0;const uni=new Set();
const rows=[1,2,3,4,5,6,7].map(d=>{const ms=dayMeals(d);const k=ms.reduce((a,m)=>a+(+m.kcal||0),0);tot+=k;const mains=ms.filter(m=>!SNK(m.slot));mains.forEach(m=>uni.add(m.dish));const sn=ms.length-mains.length;
const dk=dOf(d);const lg=dk<=TD()&&logged(dk);const sub=sd.find(x=>(x.date||x.d)===dk);
return `<button type="button" class="d${d===td?' td':''}" data-act="openday" data-v="${d}" aria-label="${E(t(DN[d]))}"><span class="w">${t(WS[d])}<b>${(dk.split('-')[2]||'').replace(/^0/,'')}</b></span>
<span class="m">${mains.map(m=>E(m.dish)).join(' · ')}<small>${sn?'+ '+sn+' '+t('ara öyün'):''}${lg?(sn?' · ':'')+'✓ '+t('qeyd olunub'):d<td&&dk>=st0?(sn?' · ':'')+t('qeyd yoxdur'):''}</small>${sub?`<span class="sb">${t('Abunə')}${sub.time||sub.win?' · '+E(sub.time||sub.win):''}</span>`:''}</span><span class="k">${k} ${K()}</span></button>`;}).join('');
const avg=Math.round(tot/7);const sh=st().vshort||[];
return `<section class="f1wk cm230keep" data-ti-own aria-label="${E(t('Həftəlik plan icmalı'))}"><span class="ti-eyebrow">${t('Bu həftənin planı')}</span>
<p class="sm">${t('Orta plan')}: <b>${avg} ${K()}</b>${n?` · ${t('hədəf')} ${n.kcal}`:''} · ${uni.size} ${t('fərqli əsas yemək')} · ${mealCount().label}</p>
${sh.length?`<p class="f1n" role="note">${hasAl()?t('Allergiyana görə seçim azdır'):t('Menyuda uyğun variant azdır')} — ${sh.map(E).join(', ')} ${t('həftədə 2 dəfədən çox təkrarlanır.')}</p>`:''}
${rows}</section>`;}
function monthView(){const st0=planStart();const mon=dOf(1);const n=need();const L=[];
for(let w=3;w>=0;w--){const a=addD(mon,-7*w);const z=addD(a,6);if(z<st0)continue;let lg=0,kc=0,act=0;for(let i=0;i<7;i++){const d=addD(a,i);if(d<st0||d>TD())continue;act++;if(logged(d)){lg++;try{kc+=M.dayStat(d).kc||0;}catch(e){}}}
L.push(`<div><span>${a.split('-').reverse().slice(0,2).join('.')}–${z.split('-').reverse().slice(0,2).join('.')}${w===0?' · '+t('bu həftə'):''}</span><b>${act?`${lg}/${act} ${t('gün')}${lg?' · ~'+Math.round(kc/lg)+' '+K():''}`:t('hələ başlamayıb')}</b></div>`);}
const W=weights();const s=st();
return `<section class="f1wk cm230keep" data-ti-own aria-label="${E(t('Aylıq irəliləyiş'))}"><span class="ti-eyebrow">${t('Aylıq irəliləyiş')}</span>
<p class="sm">${t('Plan başlayandan')} (${st0.split('-').reverse().join('.')}) · ${t('öz qeydlərindən')}${n?` · ${t('hədəf')} ${n.kcal} ${K()}`:''}</p>
<div class="f1mo">${L.join('')}<div><span>${t('Çəki')}</span><b>${W.length>=2?`${fx(+W[0].kg)} → ${fx(+W[W.length-1].kg)} ${Q()}`:t('2 ölçmə lazımdır')}${s.tw?` · ${t('hədəf')} ${fx(+s.tw)}`:''}</b></div></div>
<div class="f1row"><button type="button" class="f1b pri" data-act="f1wgt">+ ${t('Çəki')}</button></div></section>`;}
function swapHtml(h,c){const x=pk(c);if(!x)return h;const m=mealAt(x.d+':'+x.i);if(!m)return h;if(isEaten(m.key))return h;
const tg=slotTarget(m.slot,x.d);const q=(MAIN(m.slot)&&m.autoP)||1;const dd=new Set(dayMeals(x.d).map(y=>y.dish));const lose=P().goal==='lose';
let L=alts(m,40).filter(y=>!dd.has(y.c.dish));const seen=new Set();L=L.filter(y=>!seen.has(y.c.dish)&&seen.add(y.c.dish));
L=L.filter(y=>(!lose||!tg||y.c.kcal*q<=1.5*tg.kcal)&&Math.abs(y.c.kcal*q-(tg||m).kcal)<=0.6*(tg||m).kcal);
const ref=tg||{kcal:m.kcal,p:m.p};const sc=y=>Math.abs(y.c.kcal*q-ref.kcal)/Math.max(1,ref.kcal)+0.5*Math.max(0,ref.p-y.c.p*q)/Math.max(1,ref.p)+(y.o.other?0.4:0);
L.sort((a,b)=>sc(a)-sc(b));L=L.slice(0,6);
const items=L.map(y=>{const c=y.c;const it=y.o.type==='k'?(M.BYID||{})[y.o.id]:null;const p1=it?+it.pr||c.p:c.p;const kc=Math.round(c.kcal*q),pp=Math.round(p1*q);const dk=kc-ref.kcal;
const pct=Math.round(Math.abs(dk)/Math.max(1,ref.kcal)*100);
const why=`${pct<=10?t('Öyün hədəfinə yaxındır'):dk<0?t('Öyün hədəfindən aşağıdır'):t('Öyün hədəfindən yuxarıdır')} (~${ref.kcal} ${K()}: ${dk>0?'+':dk<0?'−':'±'}${Math.abs(dk)}) · ${t('zülal')} ${pp} q${ref.p?` — ${t('öyün zülal hədəfinin')} ${Math.round(pp/Math.max(1,ref.p)*100)}%-${t('i')}`:''}${dk<-0.15*ref.kcal?' · '+t('gün ərzində tamamla'):''}`;
return `<div class="opt card flat"><div class="row">${it&&it.img&&window.IMGD&&window.IMGD[it.img]?`<img src="${window.IMGD[it.img]}" alt="" class="thumb">`:''}<span class="t grow"><b>${E(c.dish)}</b><small class="muted">${q!==1?`${t('Planında')} (×${fx(q)}): ${kc} ${K()} · ${t('zülal')} ${pp} q<br>${t('1 porsiya')}: ${Math.round(c.kcal)} ${K()} · ${t('zülal')} ${gq(p1)} q`:`${kc} ${K()} · ${t('zülal')} ${gq(p1)} q`} · ${it?t('KAHI mətbəxi')+(it.p?' · '+it.p+' ₼':''):t('KAHI resepti · evdə')}${y.o.other?' · '+t('başqa öyün kateqoriyasından'):''}</small></span></div>
<p class="v66w"><b>${t('Niyə bu?')}</b> ${E(why)}</p><button class="btn sm" data-act="f1swap" data-k="${m.key}" data-o="${y.o.type==='k'?'k:'+E(y.o.id):'p:'+E(y.c.dish)}">${t('Bunu seç')}</button></div>`;}).join('');
const few=L.length<5?`<p class="f1n" role="note">${hasAl()?t('Allergiyana görə seçim azdır'):t('Menyuda uyğun variant azdır')} — ${L.length} ${t('variant tapıldı')}.</p>`:'';
const sec=`<section class="card cm230keep"><b class="h2">${t('Alternativlər')}</b><small class="muted">${t('Öyün hədəfinə')} (~${ref.kcal} ${K()}, ${t('zülal')} ~${ref.p} q) ${t('yaxınlığa görə; bu günün yeməkləri və allergiyana uyğun olmayanlar çıxarılıb.')}</small>${few}
${L.length?`<div class="dishes">${items}</div>`:`<p class="muted">${t('Uyğun alternativ tapılmadı.')}</p>`}</section>`;
const i0=h.indexOf(`<section class="card"><b class="h2">${t('Alternativlər')}</b>`);if(i0<0)return h;const i1=h.indexOf('</section>',i0);if(i1<0)return h;
return h.slice(0,i0)+sec+h.slice(i1+10);}
A.f1swap=a=>{const k=a.dataset.k;const m=mealAt(k);if(!m)return;if(isEaten(k)){toast(t('Artıq qeyd olunub — yeyilmiş öyün dəyişdirilmir.'));return;}
const v=String(a.dataset.o||'');const o=v.startsWith('k:')?{type:'k',id:v.slice(2)}:{type:'p',dish:v.slice(2)};const c=candOf(o.type==='k'?o:{type:'p',dish:o.dish});
if(!c||!safe(m,{o,c})){toast(t('Bu variant profilinə uyğun deyil'));return;}
M.upd(()=>{const s=S();s.swaps=s.swaps||{};s.swaps[M.tier()+':'+m.key]=o;const H=s.home||[];const j=H.indexOf(m.key);if(j>=0&&o.type==='k')H.splice(j,1);},t('Yemək dəyişdirildi')+': '+c.dish);M.go('#nutrition-plan');};
if(R.nutrition){const oNu=R.nutrition;R.nutrition=function(b,c){if(!owner()&&(b==='plan'||!b))try{variety();}catch(e){console.error(e);}
const r=oNu.apply(this,arguments);try{if(!owner()&&b==='swap'&&r&&typeof r[1]==='string')r[1]=swapHtml(r[1],c);}catch(e){console.error(e);}return r;};}
if(R.profile){const oPr=R.profile;R.profile=function(b){const r=oPr.apply(this,arguments);try{if(!owner()&&b==='prefs'&&r&&typeof r[1]==='string'){const mc=mealCount();
r[1]=r[1].replace(/(<small class="muted">)[^<]*qəlyanaltısız[^<]*(<\/small>)/,`$1${t('Hazırda')}: <b>${mc.label}</b>. 3 — ${t('yalnız əsas öyünlər')}; 4 — + 1 ${t('ara öyün')}; 5 — + 2 ${t('ara öyün')}.$2`);}}catch(e){}return r;};}
const past=d=>d<tDow();
const retro=d=>past(d)&&dOf(d)>=addD(TD(),-2);
const keyDay=a=>{const x=pk(a&&a.dataset&&a.dataset.k);return x?x.d:null;};
['buy','pv42day'].forEach(n=>{if(!A[n])return;const o=A[n];A[n]=function(a,v){try{if(!owner()&&(n==='pv42day'?past(+v):(keyDay(a)!=null&&past(keyDay(a))&&/#nutrition/.test(location.hash)))){toast(t('Keçmiş gün üçün sifariş verilmir.'));return;}}catch(e){}return o.apply(this,arguments);};});
A.f1eat=a=>{const x=pk(a.dataset.k);if(!x||!retro(x.d)){toast(t('Yalnız son 48 saat üçün.'));return;}const dk=dOf(x.d);const key=x.d+':'+x.i;const m=mealAt(key);
M.upd(()=>{const s=S();s.eaten=s.eaten||{};const L=s.eaten[dk]=s.eaten[dk]||[];const j=L.indexOf(key);s.eatSnap=s.eatSnap||{};const sn=s.eatSnap[dk]=s.eatSnap[dk]||{};
if(j>=0){L.splice(j,1);delete sn[key];}else{L.push(key);if(m)sn[key]={dish:m.dish,kcal:+m.kcal||0,p:+m.p||0,f:+m.f||0,c:+m.c||0};}},null);
toast(`${t(DN[x.d])}: ${m?m.dish:''} — ${eatenOn(dk).includes(key)?t('qeyd olundu (sonradan)'):t('qeyd geri götürüldü')}`);};
function openOther(slot,date){const dk=date||TD();
const w=sheet('f1oth',`<h2 id="f1oth">${t('Başqa şey yedim')}</h2><p>${E(t(slot||'Öyün'))}${dk!==TD()?' · '+dk.split('-').reverse().slice(0,2).join('.'):''} — ${t('qəbul cəminə əlavə olunur.')}</p>
<label>${t('Nə yedin?')}<input type="text" id="f1onm" maxlength="60" autocomplete="off" placeholder="${E(t('məs. Toyuq şorbası'))}"></label>
<label>${t('Kalori, kkal (təxmini)')}<input type="text" inputmode="numeric" id="f1okc" autocomplete="off"></label>
<label>${t('Zülal, q (könüllü)')}<input type="text" inputmode="numeric" id="f1opr" autocomplete="off"></label>
<div class="ms" id="f1oms" aria-live="polite"></div>
<div class="bt"><button type="button" class="pri" id="f1osv" disabled>${t('Yadda saxla')}</button><button type="button" data-f1x data-go="#scan">${t('Şəkillə tanı (FoodScan)')}</button><button type="button" data-f1x>${t('Ləğv et')}</button></div>`);
const nm=w.querySelector('#f1onm'),kc=w.querySelector('#f1okc'),pr=w.querySelector('#f1opr'),ms=w.querySelector('#f1oms'),sv=w.querySelector('#f1osv');
const chk=()=>{const k=num(kc.value),p=pr.value.trim()?num(pr.value):0;let er='';if(!nm.value.trim())er=t('Yeməyin adını yaz.');else if(!isFinite(k)||k<1||k>3000)er=t('Kalori 1–3000 kkal.');else if(!isFinite(p)||p<0||p>200)er=t('Zülal 0–200 q.');
const any=nm.value.trim()||kc.value.trim();ms.className='ms'+(er&&any?' er':'');ms.textContent=any?er:'';sv.disabled=!!er;return !er;};
[nm,kc,pr].forEach(x=>x.addEventListener('input',chk));
sv.addEventListener('click',()=>{if(!chk())return;const e=logOther(slot,{name:nm.value,kcal:num(kc.value),p:num(pr.value)||0},dk);closeSheet();if(!e)return;try{M.render(true);}catch(er){}toast(`${t('Qeyd olundu')}: ${e.name} · ${e.kcal} ${K()}`);});}
A.f1oth=a=>openOther(a.dataset.slot,a.dataset.date||'');
A.f1odel=a=>{const s=st();const L=(s.other||{})[a.dataset.date]||[];const i=+a.dataset.i;if(L[i]){const nm=L[i].name;L.splice(i,1);save();try{M.render(true);}catch(e){}toast(t('Silindi')+': '+nm);}};
const SLOTMAP={breakfast:'Səhər yeməyi',lunch:'Nahar',dinner:'Şam yeməyi',snack:'Ara öyün'};
function planFocus(slot){if(owner())return;const s=st();s.focus=SLOTMAP[slot]||slot||'';try{S().planDay=tDow();S().planView='day';save();}catch(e){}
if((location.hash||'').split('?')[0]==='#nutrition-plan'){try{M.render(true);}catch(e){}}else M.go('#nutrition-plan');setTimeout(sched,60);}
F1.planFocus=planFocus;
function doFocus(v){const s=st();if(!s.focus)return;const f=s.focus;const x=pk(f);let g=null;const gs=[...v.querySelectorAll('.slotg')];
if(x){const b=v.querySelector(`[data-k="${x.d}:${x.i}"]`);g=b&&b.closest('.slotg');}
if(!g)g=gs.find(e=>{const n=((e.querySelector('.sgh b')||{}).textContent||'');return SNK(f)?/Ara|Qəlyanaltı/.test(n):n.indexOf(f)>=0;});
delete s.focus;if(!g)return;g.classList.add('f1hl');try{g.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}catch(e){g.scrollIntoView();}
g.setAttribute('tabindex','-1');try{g.focus({preventScroll:true});}catch(e){}setTimeout(()=>g.classList.remove('f1hl'),2200);}
const kOf=card=>{const b=card.querySelector('[data-act="eat"],[data-act="buy"],[data-act="f1eat"]');if(b&&b.dataset.k)return b.dataset.k;const sw=card.querySelector('[data-go^="#nutrition-swap-"]');return sw?sw.getAttribute('data-go').replace('#nutrition-swap-','').replace('_',':'):'';};
function relabel(root){const mc=mealCount(S().planDay||tDow());const ok=new Set([mc.total,mc.dishes,+P().meals||0,mc.main+(mc.snack?1:0)].filter(Boolean));
const tw=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const L=[];while(tw.nextNode())L.push(tw.currentNode);
L.forEach(n=>{if(n.parentElement&&n.parentElement.closest('.f1sh,.f1wk,.f1wr,.f1tg'))return;const s=n.nodeValue;if(!/öyün|öyün/.test(s))return;
const r=s.replace(/(^|[^\d\/–\-])(\d+)\s(öyün|öyün)(\s·\s\d+\syemək)?(?!\s*(KAHI|sifariş|qeyd|hazır|·\s*çatdırılma))/g,(z,a,nn,w)=>ok.has(+nn)?a+mc.label:z);if(r!==s)n.nodeValue=r;});}
function planDom(v){const s=S();const pv=s.planView||'day';const hero=v.querySelector('.tp3h');
if(hero&&!hero.querySelector('.f1tg')){const tp=document.createElement('template');tp.innerHTML=targetBlock().trim();const pg=hero.querySelector('.tp3pg');if(pg)pg.before(tp.content.firstElementChild);else hero.appendChild(tp.content.firstElementChild);}
const st0=planStart();const pr=hero&&[...hero.querySelectorAll('.tp3pg .r')].find(r=>/İntizam/.test(r.textContent));
if(pr&&!pr.dataset.f1){pr.dataset.f1='1';let n=0,a=0;const segs=pr.querySelectorAll('.tp3seg i');for(let d=1;d<=tDow();d++){const k=dOf(d);if(k<st0){if(segs[d-1])segs[d-1].style.opacity='.3';continue;}a++;if(logged(k)){n++;if(segs[d-1])segs[d-1].classList.add('on');}}
const b=pr.querySelector('b');if(b)b.textContent=`${n} / ${a} ${t('gündə öyün qeyd olunub')}`;const sm=pr.querySelector('small');if(sm&&st0>dOf(1))sm.textContent=`${t('İntizam')} · ${t('plan başlayandan')} (${st0.split('-').reverse().slice(0,2).join('.')})`;}
const seg=v.querySelector(':scope > .seg');
if(pv!=='day'){[...v.querySelectorAll(':scope > .pv52, :scope > .pv52n, :scope > .wk52, :scope > .pv42i')].forEach(e=>e.classList.add('f1hide'));
if(seg&&!v.querySelector('.f1wk')){const tp=document.createElement('template');tp.innerHTML=(pv==='month'?monthView():weekView()).trim();seg.after(tp.content.firstElementChild);}return;}
if(seg&&!v.querySelector('.f1wr')){const h=weekly();if(h){const tp=document.createElement('template');tp.innerHTML=h.trim();seg.before(tp.content.firstElementChild);}}
const d=s.planDay||tDow();const isP=past(d),isR=retro(d);const dk=dOf(d);
const card=[...v.querySelectorAll(':scope > section.card')].find(c=>c.querySelector('.slotg'));
if(card&&!card.dataset.f1){card.dataset.f1='1';
const box=card.querySelector('.slotg')&&card.querySelector('.slotg').parentElement;const gs=box?[...box.querySelectorAll(':scope > .slotg')]:[];
const gN=re=>gs.find(g=>re.test(((g.querySelector('.sgh b')||{}).textContent||'')));const gS=gN(/Ara|Qəlyanaltı/),gB=gN(/Səhər/),gL=gN(/Nahar/);
if(gS&&box){const ms=[...gS.querySelectorAll('.meal')];const sum=a=>a.reduce((x,c)=>{const m=mealAt(kOf(c));return x+(m?+m.kcal||0:0);},0);
const fix=(g,tm,arr)=>{const tme=g.querySelector('.tp3tm');if(tme){tme.textContent=tm;tme.setAttribute('aria-label',t('təxmini vaxt')+' '+tm);}const sm=g.querySelector('.sgh small');if(sm)sm.textContent=`${arr.length>1?arr.length+' '+t('yemək')+' · ':''}${sum(arr)} ${K()}`;};
if(ms.length>=2&&gL){const g2=document.createElement('div');g2.className='slotg';g2.setAttribute('data-ti-own','');const nd=gS.querySelector(':scope > .tp3n');if(nd)g2.appendChild(nd.cloneNode());g2.appendChild(gS.querySelector('.sgh').cloneNode(true));
    const rest=ms.slice(1);rest.forEach(c=>g2.appendChild(c));gL.after(g2);fix(g2,'16:00',rest);fix(gS,'10:30',[ms[0]]);}
else fix(gS,'10:30',ms);if(gB)gB.after(gS);}
const oth=otherOn(dk);
[...card.querySelectorAll('.slotg')].forEach(g=>{const sn=((g.querySelector('.sgh b')||{}).textContent||'').replace(/^\d\d:\d\d/,'').trim();const slot=SNK(sn)?'Ara öyün':sn;
if(isP)g.querySelectorAll('[data-act="buy"],[data-go^="#nutrition-swap-"]').forEach(b=>b.classList.add('f1hide'));
if(isR)g.querySelectorAll('.meal').forEach(c=>{const k=kOf(c);if(!k||c.querySelector('[data-act="f1eat"]'))return;const on=eatenOn(dk).includes(k);const m=mealAt(k);const hd=c.querySelector('.hd');if(!hd)return;
    const b=document.createElement('button');b.type='button';b.className='chk';b.dataset.act='f1eat';b.dataset.k=k;b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',`${m?m.dish:''}: ${on?t('yedim'):t('sonradan qeyd et')}`);
    b.innerHTML=`<span class="bx">${on?'✓':''}</span>${on?t('Yedim'):t('Qeyd et')}`;hd.appendChild(b);});
g.querySelectorAll('.meal').forEach(c=>{const k=kOf(c);const sw=(S().swaps||{})[String(M.tier())+':'+k];if(sw&&sw.f1&&!c.querySelector('.f1vt')){const tx=c.querySelector('.hd .t');if(tx){const x=document.createElement('small');x.className='f1vt';x.textContent='↻ '+(sw.why==='kcal'?t('Avtomatik: öyün hədəfinə uyğun'):t('Avtomatik: təkrarı azaltmaq üçün'));tx.appendChild(x);}}});
if(!isP||isR){const mine=oth.map((x,i)=>({x,i})).filter(o=>o.x.slot===slot);const box2=document.createElement('div');box2.className='f1ol';box2.setAttribute('data-ti-own','');
    box2.innerHTML=mine.map(o=>`<div><span>${t('Plandan kənar')}: <b>${E(o.x.name)}</b> · ${o.x.kcal} ${K()}${o.x.p?' · '+o.x.p+' q':''}</span><button type="button" data-act="f1odel" data-date="${dk}" data-i="${o.i}" aria-label="${E(t('Sil')+': '+o.x.name)}">${t('Sil')}</button></div>`).join('')+
     `<button type="button" class="f1lk" data-act="f1oth" data-slot="${E(slot)}" data-date="${dk}">+ ${t('Başqa şey yedim')}</button>`;g.appendChild(box2);}});
if(isP){const ref=card.querySelector('.tp3tlh')||card.querySelector('.slotg');const n=document.createElement('p');n.className='f1n';n.setAttribute('role','note');n.setAttribute('data-ti-own','');
n.textContent=isR?t('Keçmiş gün — sifariş yoxdur. Son 48 saatın öyününü «Qeyd et» ilə əlavə et.'):t('Keçmiş gün — yalnız baxış.');if(ref)ref.before(n);
card.querySelectorAll('small.muted').forEach(x=>{if(/yalnız bugünkü/.test(x.textContent))x.classList.add('f1hide');});
card.querySelectorAll('button').forEach(b=>{if(/sifariş/i.test(b.textContent)&&!b.closest('.f1n'))b.classList.add('f1hide');});}
const sh=st().vshort||[];if(sh.length&&dayMeals(d).some(m=>sh.includes(m.dish))){const n=document.createElement('p');n.className='f1n';n.setAttribute('role','note');n.setAttribute('data-ti-own','');
n.textContent=`${hasAl()?t('Allergiyana görə seçim azdır'):t('Menyuda uyğun variant azdır')}: ${sh.join(', ')} ${t('həftədə 2 dəfədən çox təkrarlanır.')}`;const ref=card.querySelector('.tp3tlh');if(ref)ref.before(n);}}
if(isP)v.querySelectorAll(':scope > .oc42, :scope > .pv42i, .f0day').forEach(e=>e.classList.add('f1hide'));
relabel(card||v);doFocus(v);}
function resultDom(v){const kc=v.querySelector('.cm232kc');if(kc&&!kc.dataset.f1){kc.dataset.f1='1';kc.textContent=`${mealCount().label} · ${t('məqsədinə görə hesablanıb')}`;}
const su=v.querySelector('.su38');if(!su||su.dataset.f1)return;su.dataset.f1='1';
const ar=[...su.querySelectorAll('.su38r')].find(r=>/Allergiya/.test((r.querySelector('span')||{}).textContent||''));const nt=String(P().allergyNote||'').trim();
if(ar&&nt){const b=ar.querySelector('b');if(b){const cur=b.textContent.trim();const none=!(P().allergies||[]).length;b.textContent=(none?'':cur+', ')+nt+' ('+t('mətn')+')';}}
const g=P().goal;if((g==='lose'||g==='muscle')&&!minor()&&!special()){const s=st();const r=document.createElement('div');r.className='su38r';r.setAttribute('data-ti-own','');
r.innerHTML=`<span>${t('Hədəf çəki')}</span><b>${s.tw?fx(+s.tw)+' '+Q():t('könüllü — qoyulmayıb')}</b><button class="lnk sm" data-act="f1tgt">${s.tw?t('Dəyiş'):t('Əlavə et')}</button>`;su.appendChild(r);}
relabel(v);}
let q=false;
function run(){q=false;if(owner())return;const v=document.getElementById('view');if(!v)return;const h=(location.hash||'').split('?')[0];style();
try{if((h==='#nutrition-plan'||h==='#nutrition')&&hasPlan()&&!v.querySelector(':scope > .cm230e'))planDom(v);else if(h==='#nutrition-result')resultDom(v);}catch(e){console.error(e);}}
function sched(){if(q)return;q=true;setTimeout(run,0);}
function start(){if(owner())f1clean(M);const v=document.getElementById('view');if(v)new MutationObserver(sched).observe(v,{childList:true});window.addEventListener('hashchange',sched);
setTimeout(()=>{try{if(!owner()&&hasPlan()){const b=st().vsig;variety();if(st().vsig!==b&&/#nutrition-plan/.test(location.hash||''))M.render(true);}}catch(e){console.error(e);}sched();},0);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
