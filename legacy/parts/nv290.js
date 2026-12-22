/* MyKAHI V3.1.290 · Universal naviqasiya: «Geri», qaralama, yadda saxlanmamış dəyişiklik (sahib tapşırığı 2026-12-06).
   1) Tarixçə yığını (sessionStorage): «Geri» (.back) istifadəçini HƏQİQƏTƏN gəldiyi səhifəyə aparır (yığın üzrə; Android/iOS sistem geri jesti brauzer tarixçəsi ilə ayrıca işləyir);
      tarixçə yoxdursa (birbaşa açılış) düymənin öz valideyn ünvanı işləyir. Düymənin yazısı getdiyi səhifənin adını göstərir.
      Təsdiqlənmiş (göndərilmiş) addım tarixçədən çıxır — «Geri» ödəniş/sifariş addımına qaytarmır, təkrar qeyd yaranmır.
      Eyni ünvan ard-arda yığılmır (sonsuz dövr yox); 5 tab kökü — «Geri» yoxdur. Kök olmayan ekranda «Geri» yoxdursa, standart düymə əlavə olunur.
   2) Qaralama: forma sahələri hər dəyişiklikdə ünvan üzrə yadda qalır; geri qayıdanda boş sahə qaralamadan doldurulur (məlumat itmir).
      Təsdiq düyməsinə (.btn data-act / submit) toxunanda həmin ekranın qaralaması təmizlənir.
   3) Yadda saxlanmamış dəyişiklik varsa və istifadəçi ekrandan çıxır («Geri», tab, keçid): pəncərə — «Yadda saxla» · «Yadda saxlamadan çıx» · «Redaktəyə davam et».
      Sistem geri jesti ilə çıxanda qaralama saxlanır və bildiriş göstərilir.
   Söndürücü: ?s290=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s290=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const ROOTS=['#home','#nutrition-mk','#nutrition-kitchen','#nutrition-plan','#lifestyle','#care',''];
const SKIPF='input[type=search],input[type=hidden],input[type=file],input[type=password],[data-nv290no],.ai-in,#aiq';
const NODRAFT=/^#(ai|ai-)/;
const ss={get(k,d){try{const v=sessionStorage.getItem(k);return v?JSON.parse(v):d;}catch(e){return d;}},set(k,v){try{sessionStorage.setItem(k,JSON.stringify(v));}catch(e){}}};
const R=()=>((location.hash||'#home').split('?')[0])||'#home';
const isRoot=h=>ROOTS.includes(h)||h==='#';
let S=ss.get('nv290s',[]);/* [{h,ti,done}] */
let D=ss.get('nv290d',{});/* route → {key:value} */
const save=()=>{ss.set('nv290s',S.slice(-50));ss.set('nv290d',D);};
let goingBack=0,repl=false,pass=false,lastAct=null;let INIT={},INITH='';
const ini=()=>{if(INITH!==R()){INIT={};INITH=R();}return INIT;};
const oRS=history.replaceState.bind(history);history.replaceState=function(st,ti,url){try{const nh=url!=null?String(new URL(url,location.href).hash).split('?')[0]:'';if(nh&&nh!==R()){repl=true;setTimeout(()=>{repl=false;},300);}}catch(e){}return oRS.apply(history,arguments);};
const TABN={'#home':'Əsas','#nutrition-mk':'Menyu','#nutrition-kitchen':'Menyu','#nutrition-plan':'Planım','#lifestyle':'Lifestyle','#care':/[?&]s445=0\b/.test(QS)?'Mütəxəssis':'Sağlamlığım'}; /* V3.1.445 SG1 */
const title=()=>{const r=R();if(TABN[r])return TABN[r]; /* V3.1.499 D-04: AZ açar saxlanır, göstəriləndə tərcümə */const h=document.querySelector('#view h1');return h?h.textContent.trim().replace(/\s+/g,' ').slice(0,40):'';};
const WIZ331=/^#(abune-[a-z0-9-]+|sub-(start|nahar|delivery|pay|korp)|nutrition-cart|nutrition-checkout|checkout)$/;
function onHash(){const h=R();
 if(goingBack){S.splice(S.length-goingBack,goingBack);goingBack=0;}
 else if(S.length>1&&S[S.length-2].h===h)S.pop(); /* sistem geri jesti */
 else if(repl&&S.length)S[S.length-1]={h,ti:''};
 else if(!S.length||S[S.length-1].h!==h){
  /* əvvəlki ekranda təsdiq düyməsi basılıb və proqram özü keçid edibsə — həmin addım «göndərilmiş» sayılır, «Geri» onu keçir */
  if(lastAct&&S.length&&lastAct.h===S[S.length-1].h&&Date.now()-lastAct.at<2500&&!(WIZ331.test(lastAct.h)&&WIZ331.test(h)&&!/[?&]s331=0\b/.test(QS)))S[S.length-1].done=1; /* V3.1.331 (QA-A P1): abunə/ödəniş addımları ardıcıldır — «Geri» əvvəlki addıma qayıdır */
  S.push({h,ti:''});}
 if(isRoot(h))S=S.slice(-1); /* kökdə tarixçə sıfırlanır — kökdə «Geri» yoxdur */
 repl=false;lastAct=null;save();}
let subAt=0;const LI={},LSUB={};/* V3.1.502 (A-04): sonuncu daxiletmədən sonra təsdiq düyməsi basılıbsa, keçid «qaralama» deyil (gecikmiş keçid: ödəniş, gündəliyə əlavə) */
document.addEventListener('click',e=>{const x=e.target.closest&&e.target.closest('#view [data-act],#view button[type=submit]');if(x&&!x.classList.contains('back')){subAt=Date.now();if(x.matches('.btn,.btn33,[type=submit],.b37o,.em5')&&!x.matches('.o,.lnk'))LSUB[R()]=Date.now();}},true);
document.addEventListener('input',e=>{const el=e.target;if(el&&el.matches&&el.matches('#view input,#view textarea,#view select'))LI[R()]=Date.now();},true);
window.addEventListener('hashchange',e=>{const old=String(e.oldURL||'').split('#')[1];const oldR=old!=null?('#'+old).split('?')[0]:'';
 if(!pass&&oldR&&dirty(oldR)){if(Date.now()-subAt<1500||(LSUB[oldR]&&LSUB[oldR]>=(LI[oldR]||0))){try{clearD(oldR);}catch(z){}} /* V3.1.495 (A3): uğurlu göndərişdən sonrakı keçid «qaralama» deyil */
  else M.toast&&M.toast(t('Dəyişikliklər qaralama kimi saxlanıldı — qayıdanda yerində olacaq'));}
 pass=false;onHash();sch();},true);
if(!S.length||S[S.length-1].h!==R())onHash();
/* «Geri» hədəfi: tarixçədə göndərilməmiş ən yaxın əvvəlki ekran */
function prev(){for(let k=S.length-2,n=1;k>=0;k--,n++){if(!S[k].done&&S[k].h!==R())return {k:n,e:S[k]};}return null;}
/* V3.1.321 (sahib: «plan qurulanda lazım olsa geri qayıda bilməlidir»): plan qurulum addımları ardıcıl sihirbazdır — «Geri» həmişə bir əvvəlki addıma (düymənin öz ünvanına) aparır; «Növbəti addım» addımı «göndərilmiş» saymır. */
const WIZ321=/^#nutrition-(goal|body|limits|med|result)$/;
function goBack(fallback){if(WIZ321.test(R())&&fallback&&WIZ321.test(fallback)&&!/[?&]s321=0\b/.test(QS)){pass=true;location.hash=fallback;return;}const p=prev();
 if(p){goingBack=p.k;pass=true;if(window.KAHI_U527)location.replace('#'+String(p.e.h).replace(/^#/,''));else location.hash=p.e.h;return;} /* V3.1.527 BACK-1: «Geri» tarixçəyə yeni qeyd yazmır (?s527=0 köhnə) */ /* məntiqi geri: yığın üzrə; sistem jesti brauzer tarixçəsi ilə işləyir */
 const fb=fallback||'#home';if(window.KAHI_U527)location.replace('#'+String(fb).replace(/^#/,''));else location.hash=fb;}
/* qaralama */
const fkey=(el,i)=>el.id||el.name||el.dataset.k||el.getAttribute('aria-label')||('i'+i);
function fields(){const v=document.getElementById('view');if(!v)return [];return [...v.querySelectorAll('input,textarea,select')].filter(e=>!e.matches(SKIPF)&&e.offsetParent!==null);}
const val=e=>e.type==='checkbox'||e.type==='radio'?(e.checked?'1':''):e.value;
function dirty(h){const d=D[h];if(!d||NODRAFT.test(h)||/^#nutrition-(goal|body|limits|med|result)$/.test(h))return false; /* V3.1.321: plan addımlarında dəyər dərhal profilə yazılır — «yadda saxlanmamış» pəncərəsi yalançıdır */if(h!==R())return Object.keys(d).some(k=>k!=='_0'&&d._0&&d[k]!==d._0[k]);
 const I=ini();return fields().some((e,i)=>{const k=fkey(e,i);return (k in I)&&val(e)!==I[k];});}
document.addEventListener('input',e=>{const el=e.target;if(!el.matches||!el.matches('#view input,#view textarea,#view select')||el.matches(SKIPF))return;const h=R();if(NODRAFT.test(h))return;
 const all=fields();const i=all.indexOf(el);const k=fkey(el,i);const d=D[h]=D[h]||{_0:{}};const I=ini();if(!(k in d._0))d._0[k]=(k in I)?I[k]:'';d[k]=val(el);save();},true);
document.addEventListener('change',e=>{const el=e.target;if(el&&el.matches&&el.matches('#view select,#view input[type=checkbox],#view input[type=radio]'))el.dispatchEvent(new Event('input',{bubbles:true}));},true);
function restore(){const h=R();const d=D[h];const I=ini();fields().forEach((e,i)=>{const k=fkey(e,i);if(!(k in I))I[k]=(d&&d._0&&k in d._0)?d._0[k]:val(e);
 if(!d)return;if(!(k in d)||e===document.activeElement)return;
 if(e.type==='checkbox'||e.type==='radio')return; /* seçimlər tətbiqin öz vəziyyətindən çəkilir */
 if((e.value===''||(d._0&&e.value===d._0[k]))&&d[k]!==e.value){e.value=d[k];e.dispatchEvent(new Event('input',{bubbles:true}));}});}
const clearD=h=>{delete D[h];save();};
/* təsdiq düyməsi → qaralama təmizlənir, addım «göndərilmiş» kimi qeyd olunur */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#view [data-act],#view button[type=submit]');if(!b)return;
 if(b.matches('.btn,.btn33,[type=submit],.b37o')&&!b.matches('.o,.lnk')){lastAct={h:R(),at:Date.now()};setTimeout(()=>{if(!dirtyKeep(b))clearD(lastAct?lastAct.h:R());},50);}},true);
const dirtyKeep=b=>{const err=document.querySelector('#view .err[role=alert]');return !!(err&&err.textContent.trim());}; /* xəta varsa qaralama qalır */
/* çıxış nəzarəti: «Geri», tab, keçid */
let sheet=null;
function ask(go){if(sheet)return;const v=document.body;sheet=document.createElement('div');sheet.className='nv290m';sheet.setAttribute('role','dialog');sheet.setAttribute('aria-modal','true');sheet.setAttribute('aria-labelledby','nv290t');
 const saveBtn=[...document.querySelectorAll('#view button.btn[data-act],#view button[type=submit]')].filter(x=>x.offsetParent&&!x.matches('.o,.lnk,[disabled]')).pop();
 sheet.innerHTML=`<div class="nv290c"><b id="nv290t">${t('Yadda saxlanmamış dəyişikliklər var')}</b><p>${t('Daxil etdiyin məlumat itməsin — nə edək?')}</p>
 <button type="button" class="btn full" data-nv="s">${t('Yadda saxla')}</button><button type="button" class="btn o full" data-nv="x">${t('Yadda saxlamadan çıx')}</button><button type="button" class="lnk" data-nv="c">${t('Redaktəyə davam et')}</button></div>`;
 v.appendChild(sheet);sheet.querySelector('[data-nv="s"]').focus();
 const close=()=>{sheet&&sheet.remove();sheet=null;};
 sheet.addEventListener('click',ev=>{const k=ev.target.closest('[data-nv]');if(!k&&ev.target!==sheet)return;const a=k?k.dataset.nv:'c';const h=R();
  if(a==='c'){close();const I=ini();const f=fields().find((e,i)=>{const k=fkey(e,i);return (k in I)&&val(e)!==I[k];});f&&f.focus();return;}
  if(a==='x'){clearD(h);close();pass=true;go();return;}
  /* Yadda saxla: ekranın öz təsdiq düyməsi varsa basılır; keçid alınmasa (xəta) — ekranda qalır */
  close();if(saveBtn){saveBtn.click();setTimeout(()=>{const err=document.querySelector('#view .err[role=alert]');if(err&&err.textContent.trim())return;if(R()===h){pass=true;go();}},250);}
  else{pass=true;go();}});
 sheet.addEventListener('keydown',ev=>{if(ev.key==='Escape'){close();}});}
let bypass=false;
function guard(e){if(bypass){bypass=false;return false;}const b=e.target.closest&&e.target.closest('.back,[data-go]');if(!b||b.closest('.nv290m'))return false;
 const isBack=b.classList.contains('back')&&b.closest('#view');const h=R();
 const tgt=b.getAttribute('data-go');
 const go=()=>{if(isBack)goBack(tgt);else{pass=true;if(b.isConnected){bypass=true;b.click();bypass=false;}else location.hash=tgt;}};
 if(isBack||(tgt&&tgt.split('?')[0]!==h)){
  if(dirty(h)){e.preventDefault();e.stopImmediatePropagation();ask(go);return true;}
  if(isBack){e.preventDefault();e.stopImmediatePropagation();goBack(tgt);return true;}}return false;}
window.addEventListener('click',guard,true);
/* «Geri» düyməsi: yoxdursa əlavə olunur, yazısı həqiqi əvvəlki səhifənin adı */
const st=document.createElement('style');st.textContent=`.nv290m{position:fixed;inset:0;z-index:9999;background:rgba(20,12,15,.45);display:grid;align-items:end;justify-items:center;padding:16px}
.nv290c{width:100%;max-width:420px;background:var(--card,#fff);color:var(--ink,#22191D);border-radius:20px;padding:20px;display:grid;gap:10px;box-shadow:0 20px 50px rgba(0,0,0,.3)}
.nv290c b{font-size:1.0625rem}.nv290c p{margin:0 0 4px;color:var(--muted,#6B5F58);font-size:.9375rem}.nv290c .lnk{min-height:44px}`;
document.head.appendChild(st);
function run(){const h=R();const v=document.getElementById('view');if(!v)return;
 if(S.length&&S[S.length-1].h===h&&!S[S.length-1].ti){S[S.length-1].ti=title();save();}
 const mkRoot=/^#nutrition-mk-[a-z]+$/.test(h)&&!!v.querySelector('.ta7menu'); /* V3.1.488: kateqoriya ünvanında MENYU kökü görünəndə «Geri» əlavə etmə (əvvəl əlavə/gizlətmə sonsuz dövrü) */
 if(!isRoot(h)&&!mkRoot){let bk=[...v.querySelectorAll('.back')].find(x=>x.offsetParent!==null);
  if(!bk)bk=v.querySelector('.back[data-nv290b]'); /* V3.1.492: bizim düymə artıq var, sadəcə səhifə onu qəsdən gizlədir (#naharplan) — yenisini əlavə etmə (əvvəl saniyədə ~10 gizli düymə yığılırdı) */
  if(!bk&&v.textContent.trim()){v.insertAdjacentHTML('afterbegin',(M.back?M.back('#home','Geri'):`<button class="back" data-go="#home">${t('Geri')}</button>`));bk=v.querySelector('.back');bk.dataset.nv290b='1';}
  const p=prev();const wz=WIZ321.test(h)&&WIZ321.test(bk&&bk.dataset.go||'')&&!/[?&]s321=0\b/.test(QS); /* V3.1.347 (TB1): plan addımında «Geri» əvvəlki ADDIMA aparır — yazı da həmin addımın adı olsun, tarixçədəki ekranın (#sensi və s.) yox */
  if(bk&&wz){const WT={'#nutrition-goal':'Məqsəd','#nutrition-body':'Bədən göstəriciləri','#nutrition-limits':'Allergiyalar','#nutrition-med':'Tibbi göstəricilər'};const ti=t(WT[bk.dataset.go]||'Geri');const sp=[...bk.childNodes].filter(n=>n.nodeType===3).pop();
   if(sp&&sp.nodeValue!==' '+ti)sp.nodeValue=' '+ti;if(bk.getAttribute('aria-label')!==t('Geri')+': '+ti)bk.setAttribute('aria-label',t('Geri')+': '+ti);}
  else if(bk&&p&&p.e.ti){const sp=[...bk.childNodes].filter(n=>n.nodeType===3).pop();const TI=t(TABN[p.e.h]||p.e.ti); /* V3.1.503 D-17: kök tab həmişə öz adı ilə (əvvəlki ekranın başlığı yox) */
   if(sp&&sp.nodeValue!==' '+TI){sp.nodeValue=' '+TI;bk.dataset.nv290l='1';bk.setAttribute('aria-label',t('Geri')+': '+TI);bk.setAttribute('translate','no');}}}
 restore();}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},70);};
const vv=document.getElementById('view')||document.body;new MutationObserver(sch).observe(vv,{childList:true,subtree:true});sch();
M.NV290={guard,stack:()=>S.slice(),drafts:()=>JSON.parse(JSON.stringify(D)),dirty:()=>dirty(R()),back:goBack};
})();
