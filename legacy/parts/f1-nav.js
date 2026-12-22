/* MyKAHI V3.1.240 · Faza 1 · Naviqasiya — naviqasiya (route→tab, geri) və İA təmizliyi (Roadmap 1.7, 1.8). Söndürücü: ?s240=0. Mənbə: docs/product-audit/07 */
/* Qaydalar (G4): 1) hər marşrut bir taba aiddir (TAB) — aktiv tab ondan; başlıq ekranları (Profil, Hüquqi, AI Asistan) heç bir taba aid deyil.
   2) Geri = eyni tabın yığınında əvvəlki ekran; tab kökündə geri yoxdur; tablar arası keçiddə başqa tabın adı görünmür. Siyahıya qayıdanda sürüşmə yeri bərpa olunur.
   3) İA: müştəriyə görünməyən marşrutlar (lifestyle hub, NutriDoc kodu, köməkçi sualları, Shop/Tədbirlər/Academy, B2B) yönləndirilir — heç nə silinmir; sahib rejimində toxunulmur.
   4) «Hamısı» və AI Asistan xəritəsi bir kataloqdan (CAT) qurulur — yalnız işləyən müştəri marşrutları.
   H3 (V3.1.241, tur 7): U7 — keçid/pəncərədən sonra ~350 ms toxunuş qoruyucusu (ikiqat toxunuş növbəti ekranın düyməsinə düşmür), ödəniş/sifariş/ləğv düymələri ilk toxunuşdan sonra bağlanır;
   U14 — «Ən böyük» mətndə sözlər ortadan bölünmür, çip/düymə sarınır, allergiya qutusu sütunlara parçalanmır; U15 — Mom360 yalnız hamiləlik/əmizdirmə seçiləndə,
   AI Asistan gizli bölmələrə (Sağlamlığım/Kompas) aparmır, tətbiq gizli marşrutda və ya yeni gündə köhnə ekranda açılmır (mkp_lasthash bərpası → #home). */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s240=0\b/.test(QS)){window.F1NAV_OFF=true;return;}
const M=window.MK;if(!M||!M.ROUTES)return;
const R=M.ROUTES,A=M.ACT||{},t=s=>(M.t?M.t(s):s),E=M.E||(s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));
const sv=(k,n)=>(M.sv?M.sv(k,n||20):'');
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const on=()=>!owner()&&!!M.CM230;
const H=()=>(location.hash||'#home').split('?')[0];
const N276=!/[?&]s276=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})());
const N253=!/[?&]s253=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})()); /* V3.1.253: Lifestyle 5-ci tab */
const ROOT=N253?{today:'#home',menu:'#nutrition-mk',plan:'#nutrition-plan',pro:'#care',ls:'#lifestyle'}:{today:'#home',menu:'#nutrition-mk',plan:'#nutrition-plan',pro:'#care'};
const S445=!/[?&]s445=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})()); /* V3.1.445 SG1: 5-ci tab «Sağlamlığım», köhnə kök → #mutexessis */
const MX=S445?'#mutexessis':'#care';
const TABN={today:N253?'Əsas':'Bu gün',menu:'Menyu',plan:'Planım',pro:S445?'Sağlamlığım':'Mütəxəssislər',ls:'Lifestyle'};
const PLX=/[?&]s255=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})())?/^$/:/^#abune-(gofitt|mom360|mutexessis)/; /* V3.1.255: fərdi proqramlar Planım tabında */
const LSR=/^#(academy|restoran|lifestyle|steps|fealiyyet|bag|chx(?!-plan)|compass-(today|breath|rhythm|evening|programs?|lifestyle)|wellness)(\b|-|$)/;
const MKCAT=/^#nutrition-mk-(menu|home|lunch|bakery|morning|chef)$/;

/* ═════ 1 · Marşrut → tab */
const NONE=/^#(lite|profile(?!-orders|-doctor)|legal|auth|start|ai(?!-spec|-send)|notif|codes|std|corp|admin|invite|family)(\b|$|-)/;
const PRO=/^#(metabolik|paylasim|derman|hesabat-ay|komandam|alyans|saglamliq|mutexessis|care|experts|nd|ai-spec|ai-send|alliance|compass-hp|compass-alliance|sensi|clinic|partner|bc|lab|doctor|profile-doctor)/;
const PRO460=/[?&]s460=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})())?null:/^#compass-xch/; /* V3.1.460 LS6: mütəxəssis çağırışları (#compass-xch-*) Sağlamlığım tabında — mütəxəssis proqramları (#compass-hp-*) kimi */
const PLAN=/^#(nutrition(-(plan|goal|body|limits|med|result|myplan|stats|week|month|day|shop|swap|recipe|pdf)\b.*)?$|naharplan-aktiv|diary|mom360|chx-plan|chx-plants|compass$|compass-week|sub-metrics|alis-siyahi|qonaqliq|oruc|uygunplan)/;
const MENU=/^#(birge|wasifaris|qab|ailemenyu|nutrition-(mk|kitchen|meal|cart|checkout|packages|cat|lunch|done)|kitchen|checkout|track|lunchbox|balans|naharplan|pk|abune|sub|shop|weekend|fav|daily|recipes|kids|qp|profile-orders|order)/;
function tabOf(h){h=(h||'#home').split('?')[0];if(NONE.test(h))return '';if(N253&&LSR.test(h))return 'ls';if(PLX.test(h))return 'plan';if(PRO.test(h)||(PRO460&&PRO460.test(h)))return 'pro';if(PLAN.test(h))return 'plan';if(MENU.test(h))return 'menu';return 'today';}
const isRoot=h=>Object.values(ROOT).includes(h)||MKCAT.test(h);

/* ═════ 3 · İA: müştəri üçün yönləndirmə (sahib rejimində yox). Yeni tarixçə qeydi yaranmır (replaceState). */
function redir(h,nav){
 /* V3.1.525 (UX P1, reyestr AU3): funksiya bayrağı reyestri ilk sözü deyir (M.FF, parts/ff525.js); reyestrdə olmayan köhnə qaydalar aşağıda ehtiyat kimi qalır. ?s525=0 — köhnə */
 if(M.FF&&M.FF.redir){const f=M.FF.redir(h,nav);if(f!==undefined)return f;}
 /* V3.1.276 (rəy 47 §4.1): köhnə 4 qapılı abunə səhifələri → fərdi nahar abunəliyi (GoFitt/DrNourish/Mom360 Planımdadır). ?s276=0 — köhnə */
 if(N276&&/^#(abune|pk|nutrition-packages)$/.test(h))return '#abune-balans';
 /* V3.1.278 (inventar P1, AUD-09): köhnə «Qidalanma/KAHI mətbəxi» hub görünüşləri → yeni dizayn ekranları */
 if(N276&&/^#(nutrition-(week|month|day)|qp)$/.test(h))return '#nutrition-plan';
 if(N276&&h==='#nutrition')return '#nutrition-plan'; /* V3.1.331 (A–Z audit 08.12): köhnə «Qidalanma» hub — aktiv planda ikiqat başlıq + solğun kart; PLANIM kökü #nutrition-plan */
 if(N276&&h==='#nutrition-checkout')return '#nutrition-cart';
 if(N253&&/^#(lifestyle|compass-today|compass-programs?)$/.test(h))return null;
 if(h==='#lifestyle')return '#home';
 if(/^#challenges\b/.test(h))return '#chx';
 if(h==='#nd-send')return '#care-lab';
 if(/^#nd(-|$)/.test(h))return '#profile-doctor';
 if(/^#ai-spec$/.test(h))return MX; /* V3.1.313 (sahib 2026-12-07): mütəxəssisin AI asistanı (#ai-spec-<id>) müştəriyə açıqdır; ümumi siyahı yox */
 const as=h.match(/^#ai-send-([a-z]+)/);if(as)return '#experts-'+as[1];
 if(/^#ai-m-/.test(h))return '#ai-map';
 if(/^#events(-|$)/.test(h))return '#home'; /* V3.1.509 (sahib 2026-12-19 «Bəli, aç»): Academy müştəriyə açıq */ /* V3.1.422: KAHI Shop müştəriyə açıq (MENYU Alətlər) */
 if(/^#alliance(-|$)/.test(h))return MX;
 if(h==='#compass-today')return '#home'; /* U15: «Sağlamlığım» gündəlik qeydi — müştəri tablarında yoxdur */
 if(h==='#compass-programs')return '#chx';
 if(h==='#compass-table')return '#nutrition-plan';
 if(h==='#experts-need')return '#experts';
 return null;}
/* keçidlərdə gizlənənlər (yönləndirmə hədəfinə «ölü» toxunuş olmasın) */
const HIDEGO=N253?/^#(events|ai-spec(?!-)|alliance|nd-code|nd-menu)/:/^#(events|ai-spec(?!-)|alliance|nd-code|nd-menu|lifestyle$)/;

/* ═════ Vəziyyət: tab yığınları + başlıq yığını + başlıqlar + sürüşmə yeri */
const K='f1nav240';
let ST={s:{today:[],menu:[],plan:[],pro:[]},hs:[],tt:{},sc:{},prev:null,lt:'today'};
try{const o=JSON.parse(sessionStorage.getItem(K)||'null');if(o&&o.s)ST=Object.assign(ST,o);}catch(e){}
const keep=()=>{try{Object.keys(ST.s).forEach(k=>{ST.s[k]=ST.s[k].slice(-20);});ST.hs=ST.hs.slice(-12);const tk=Object.keys(ST.tt);if(tk.length>120)tk.slice(0,tk.length-120).forEach(k=>delete ST.tt[k]);
 const sk=Object.keys(ST.sc);if(sk.length>60)sk.slice(0,sk.length-60).forEach(k=>delete ST.sc[k]);sessionStorage.setItem(K,JSON.stringify(ST));}catch(e){}};
const FLOW=/^#(nutrition-(goal|body|limits|med|result)|start|sub-(start|delivery|pay|checkout)|nutrition-checkout|checkout|legal-update)/;
const dead=h=>{try{return !!(M.S235NAV&&M.S235NAV.dead(h,''));}catch(e){return false;}};
let lastAct=0,tabTap=0,ret=false,goBack=0;
document.addEventListener('click',e=>{if(!on())return;const el=e.target.closest&&e.target.closest('[data-go],[data-act]');if(!el)return;
 lastAct=!el.dataset.go&&el.dataset.act?Date.now():0;if(el.matches('button.back'))goBack=Date.now();},true);
window.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#tabs .cm230t'))tabTap=Date.now();},true);

function track(h,from){const T=tabOf(h);ret=false;
 if(!T){const i=ST.hs.indexOf(h);const bk=Date.now()-goBack<1500||(from&&!tabOf(from));if(i>=0&&bk){ST.hs=ST.hs.slice(0,i+1);ret=true;}
  else if(from&&!tabOf(from)&&ST.hs.length)ST.hs.push(h);else ST.hs=[from&&from!==h?from:'#home',h];return;}
 const S=ST.s[T]||(ST.s[T]=[]);
 if(isRoot(h)){ret=S.length>1&&(S[0]===h||Date.now()-goBack<1500);ST.s[T]=[h];ST.lt=T;return;}
 const i=S.indexOf(h);
 if(i>=0){ST.s[T]=S.slice(0,i+1);ret=true;}
 else if(from&&tabOf(from)===T&&S.length){if(Date.now()-lastAct<2000&&!FLOW.test(h))while(S.length>1&&FLOW.test(S[S.length-1]))S.pop();S.push(h);}
 else if(from&&!tabOf(from)&&from!==ROOT[T])ST.s[T]=[ROOT[T],from,h]; /* başlıq ekranından (Profil) — geri ora */
 else{ST.s[T]=[ROOT[T],h];ST.fresh=h;} /* tablar arası və ya birbaşa keçid: tabın kökü (ekranın öz valideyni eyni tabdadırsa — o) */
 if(ST.fresh!==h)ST.fresh=null;ST.lt=T;}

/* hashchange: ƏVVƏL (capture) — render-dən qabaq: yönləndirmə, sürüşmə yerini yaz, yığını yenilə */
function replaceTo(h,fire){const old=location.href;try{const st=history.state;const o=st&&typeof st==='object'&&!Array.isArray(st)?Object.assign({},st):{};history.replaceState(o,'',location.href.split('#')[0]+h);}catch(e){return false;}
 if(fire){try{window.dispatchEvent(new HashChangeEvent('hashchange',{oldURL:old,newURL:location.href}));}catch(e){try{M.render(true);}catch(z){}}}return true;}
window.addEventListener('hashchange',()=>{if(!on())return;
 if(ST.prev)ST.sc[ST.prev]=window.scrollY||0;
 let h=H();const r=redir(h,true);if(r&&r!==h&&replaceTo(r,false))h=r;
 const m=h.match(MKCAT);if(m){try{const u=M.ST.ui=M.ST.ui||{};if(u.v61cat!==m[1]){u.v61cat=m[1];u.v90hm=null;}}catch(e){}}
 track(h,ST.prev);if(tabTap&&Date.now()-tabTap<1500)ret=false;tabTap=0;ST.prev=h;keep();},true);

/* ═════ Kataloq (bir mənbə: «Hamısı», AI Asistan xəritəsi, tur). k=1 → AI Asistan xəritəsində də */
/* V3.1.274 (AUD-03): 5 tabda Lifestyle öz qrupudur (?s253=0 — köhnə yer) */
const LSG=N253?'ls':'today';
const CAT=[
 ...(N253?[['ls','#lifestyle','Lifestyle','Əhval, hərəkət, yuxu, su və çağırışlar','leaf',1]]:[]),
 ['today','#home',TABN.today,'Günün planı, qeydlər və bir növbəti addım','sun',1],
 [LSG,'#chx','Çağırışlar','Həftəlik vərdiş çağırışları','leaf',1],
 ...(/[?&]s477=0\b/.test(QS)?[]:[[LSG,'#steps','Addımlar','Gündəlik addım, məsafə və aktiv enerji','walk',1]]), /* V3.1.477 ST4 */
 [LSG,'#compass-breath','Nəfəs məşqi','Bir neçə dəqiqəlik sakit nəfəs','leaf'],
 ['today','#dyk','Bunları bilirdinmi?','Elmi mənbəli qısa faktlar','book'],
 ['today','#scan','FoodScan','KAHI yeməyinin QR kodu ilə tərkib','search'],
 ['today','#rmd','Xatırlatmalar','Öz xatırlatmaların · maketdə bildiriş göndərilmir','clock',1],
 ['menu','#nutrition-mk','Menyu','KAHI yeməkləri — kalori, zülal, allergen','bowl',1],
 ['menu','#nutrition-cart','Səbət','Seçdiklərin və ödənişə keçid','cart',1],
 ['menu','#profile-orders','Sifarişlərim','Aktiv sifariş və tarixçə','truck',1],
 ['menu',N276?'#abune-balans':'#abune','Abunə','Hər iş günü hazır yemək; dayandır, dəyiş','bowl',1],
 ['menu','#fav','Sevimlilər','Bəyəndiyin yeməklər','heart'],
 ['menu','#lunchbox','LançBox','Ofis naharı — iş günləri','bowl'],
 ['plan','#nutrition-plan','Bu günün planı','Öyünlər, qeyd və sifariş','route',1],
 ['plan','#nutrition-goal','Planı dəyiş','Məqsəd, ölçülər, allergiyalar','list',1],
 ['plan','#nutrition-myplan','Fərdi planım','Həftəlik plan','list'],
 ['plan','#nutrition-stats','Göstəricilərim','Enerji, zülal, uyğunluq','info',1],['plan','#diary','Qida gündəliyi','Kalori, makro, barkod','info',1],
 ['plan','#compass-week','İrəliləyişim','Öz qeydlərinə görə nə dəyişdi','info'],
 ['plan','#ceki-lose','Çəki məqsədi','Arıqlamaq və ya kökəlmək — sağlam tempdə hesabla','route'], /* V3.1.526b AU4/AU5-1: ƏSAS-dan yox, PLANIM və «Hamısı»dan */
 ['plan','#nutrition-shop','Alış siyahısı','«Evdə hazırla» öyünləri üçün məhsullar','list',1],
 ['plan','#alis-siyahi','Plandan avtomatik siyahı','Bütün planın inqrediyentləri — 3 və ya 7 gün','list'], /* V3.1.505 IP1 */
 ['plan','#qonaqliq','Toy və qonaqlıq','Süfrəyə hazırlıq tövsiyələri','cal'],
 ['','#allergiya-kart','Allergiya kartım','Ofisianta göstər: AZ · RU · EN','info'],
 ['','#qida-pasport','Qida Pasportu','Allergiya, SensiTest, sevmədiklər, məqsəd — bir yerdə','info'], /* V3.1.507 GA1 */
 [LSG,'#fealiyyet','Fəaliyyətlərim','Gün rejimi və kiçik fəaliyyətlər — başla, bitir','check'],
 [LSG,'#bag','Bağım','Yarpaq, bağ, mini-oyun, mükafatlar','leaf'],
 ['pro','#komandam','Mənim komandam','Mütəxəssislərin və müalicənin davamı','team'],
 ['pro','#metabolik','Metabolik Yol','12 həftəlik pilot proqram · müraciət','team'],
 ['pro','#paylasim','Nəticələrimi kim görür?','Analiz nəticələri üçün paylaşım icazələri','list'],
 ['plan','#oruc','Oruc rejimi','Sahur, iftar və su — Ramazan üçün','cal'], /* V3.1.506 IP2 */
 ['menu','#ailemenyu','Ailə menyusu','Hamıya uyğun yeməklər — allergiyalar birlikdə','team'], /* V3.1.511 IP3 */
 ['menu','#qab','Qabı qaytar','KAHI qablarını kuryer götürür','list'],
 ['menu','#wasifaris','WhatsApp ilə sifariş','Önizləmə · necə görünəcək','list'], /* V3.1.512 IP4 */
 ['menu','#birge','Komanda ilə nahar','Həmkarlar üçün bir LançBox sifarişi','team'], /* V3.1.515 IP6 */
 ['ls','#restoran','Restoranda nə seçim?','Kənarda yeyəndə qısa bələdçi','book'],
 ['plan','#uygunplan','Planım mənə uyğundurmu?','Çəkiyə görə təklif · mütəxəssis təsdiqi','cal'],
 ['today','#lite','Az internet rejimi','Şəkilsiz, daha tez açılır','clock'],
 ['pro','#derman','Dərman və vitamin','Yalnız vaxt xatırlatması','clock'],
 ['pro','#hesabat-ay','Aylıq hesabat','30 günün qeydləri — PDF və ya mətn','info'],
 [LSG,'#chx-plan','Vərdiş planım','3 addımda: məqsəd, «əgər… onda…», xatırlatma','check'],
 ...(S445?[['pro','#saglamliq','Sağlamlıq qovluğum','Analizlər, həkim rəyləri, növbəti addım — yalnız bu telefonda','lock',1],['pro','#mutexessis','Mütəxəssis dəstəyi','Görüşlər və tövsiyələr','team',1]]:[]),
 ['pro','#experts','Mütəxəssis tap','Həkim-dietoloq, qastroenteroloq — vaxt seç','team',1],
 ['pro','#care-inbox','Görüşlərim','Görüş, analiz və check-up sorğuların','clock',1],
 ['pro','#care-lab','Analizlər','Laboratoriya · hazırlıq qaydası ilə','drop',1],
 ['pro','#care-ck','Müayinə paketləri','Profilaktik müayinə','drop'],
 ['pro','#care-clinic','Klinika','CitoMed — klinika və laboratoriya','team'],
 ['pro','#profile-doctor','Həkim kodum var','Həkimin verdiyi kodla ona qoşul','lock',1],
 ['','#profile','Profilim','Ölçülər, seçimlər, ünvanlar','user',1],
 ['','#notif','Bildirişlər','Sifariş və vərdiş xəbərləri','bell'],
 ['','#codes','Kodlar və bonuslar','Promokod və dost dəvəti','check'],
 ['','#legal','Hüquqi və məxfilik','Razılıqlar, məlumatımı yüklə və ya sil','lock',1],
 ['','#std','KAHI qida standartı','Tərkib, allergen, çarpaz təmas','info'],
 ['','#ai','AI Asistan','Maketdə hazır cavablar','info']];
const GRP=[['today',TABN.today],['menu','Menyu'],['plan','Planım'],...(N253?[['ls','Lifestyle']]:[]),['pro',TABN.pro],['','Hesab']];
const rootOf=h=>(h||'').replace(/^#/,'').split('-')[0];
const works=h=>!redir(h)&&typeof R[rootOf(h)]==='function';
/* V3.1.525: «Hamısı» reyestrdən — gizli bölmə hədəfinə köçür (dublikatsız), sahib/«Tezliklə» bölmələri əsas siyahıda yox */
const cat=()=>{if(!(M.FF&&M.FF.catalogue&&on()))return CAT.filter(c=>works(c[1]));const seen=new Set();
 return M.FF.catalogue(CAT.filter(c=>typeof R[rootOf(c[1])]==='function'&&(works(c[1])||M.FF.stateOf(c[1])==='hidden'))).filter(c=>{const g=redir(c[1])||c[1];if(g!==c[1]&&/^#(home|nutrition-mk|nutrition-plan|lifestyle|care)$/.test(g))return false;if(seen.has(g))return false;seen.add(g);return true;});};
const SUN='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/></svg>';
const ROUTE='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="18" r="2.2"/><circle cx="18" cy="6" r="2.2"/><path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8"/></svg>';
const icon=(k,n)=>k==='sun'?SUN.replace(/22/g,n||20):k==='route'?ROUTE.replace(/22/g,n||20):sv(k,n||20);

/* ── «Hamısı» (#tools) */
function toolsHTML(orig){const now=(String(orig||'').match(/<section class="h4g h4now"[\s\S]*?<\/section>/)||[''])[0].replace(/Müraciətlərim/g,t('Görüşlərim'));
 const row=c=>`<button class="h4r" data-kw="${E((t(c[2])+' '+t(c[3])+' '+t(TABN[c[0]]||'Hesab')).toLowerCase())}" data-go="${c[1]}"><span class="h4i" aria-hidden="true">${icon(c[4],18)}</span><span class="h4t"><b>${E(t(c[2]))}</b><small>${E(t(c[3]))}</small></span>${sv('chev',16)}</button>`;
 const L=cat();
 return `<header><p class="ey">${t('Kataloq')}</p><h1 class="h1">${t('Bütün funksiyalar')}</h1><p class="lead">${t('Yalnız işləyən bölmələr — tablar üzrə.')}</p></header>
 <label class="h4q"><span class="sr">${t('Funksiya axtar')}</span>${sv('search',16)}<input id="h4q" type="search" inputmode="search" autocomplete="off" placeholder="${E(t('Axtar: sifariş, kod, analiz…'))}"></label>${now}
 ${GRP.map(([k,n])=>{const g=L.filter(c=>c[0]===k);return g.length?`<section class="h4g" data-g="${k||'acc'}" aria-labelledby="f1h-${k||'acc'}"><h2 id="f1h-${k||'acc'}">${t(n)}</h2><div class="h4l">${g.map(row).join('')}</div></section>`:'';}).join('')}${M.FF&&M.FF.soonSection?M.FF.soonSection():''}`;}
if(R.tools){const oT=R.tools;R.tools=function(b){const r=oT.apply(this,arguments);if(!on()||b||!r||typeof r[1]!=='string')return r;return [r[0],toolsHTML(r[1])];};}

/* ── AI Asistan: xəritə (~15 kart, 4 tab + Hesab) və tur (4 tab) */
const kcat=()=>cat().filter(c=>c[5]);
const where=c=>c[0]?`${t(TABN[c[0]])}${c[1]===ROOT[c[0]]?'':' › '+t(c[2])}`:`${t('Yuxarıda profil')} › ${t(c[2])}`;
function mapHTML(){const L=kcat();
 return `<header><p class="ey">${t('AI Asistan')} · ${t('Maketdə hazır cavablar')}</p><h1 class="h1">${t('Tətbiq xəritəsi')}</h1><p class="lead">${t('Aşağıda 4 tab var: Bu gün, Menyu, Planım, Mütəxəssislər. Profil yuxarı sağdadır.')}</p></header>
 ${GRP.map(([k,n])=>{const g=L.filter(c=>c[0]===k);return g.length?`<section class="card f1mg"><b class="h2">${t(n)}</b>${g.map(c=>`<button class="f1mr" data-go="${c[1]}"><span class="ic" aria-hidden="true">${icon(c[4],18)}</span><span class="t"><b>${E(t(c[2]))}</b><small>${E(t(c[3]))}</small><small class="f1w">${E(where(c))}</small></span>${sv('chev',16)}</button>`).join('')}</section>`:'';}).join('')}
 <button class="btn o full" data-go="#ai-tour-1">${t('Turu başla')} · 5 ${t('addım')}</button>`;}
const TOUR=[['today',TABN.today,'Hər gün buradan başla: bu günün planı, günün qeydləri və bir növbəti addım.'],
 ['menu','Menyu','KAHI yeməkləri kalori, zülal və allergen məlumatı ilə. Səbət, sifarişlərin və abunə də buradadır.'],
 ['plan','Planım','Məqsədinə görə bu günün planı. Planı dəyiş, göstəricilərinə və alış siyahısına bax.'],
 S445?['pro','Sağlamlığım','Analizlərin və həkim rəyləri bir qovluqda, mütəxəssis dəstəyi və görüşlərin. Həkimin kod veribsə — «Həkim kodum var».']:['pro','Mütəxəssislər','Həkim-dietoloq tap, analiz ver, görüşlərini izlə. Həkimin kod veribsə — «Həkim kodum var».'],
 ['','Profil və AI Asistan','Yuxarı sağdakı profil: ölçülər, seçimlər, ünvanlar, hüquqi. AI Asistan maketdə hazır cavablarla işləyir.']];
function tourHTML(n){n=Math.min(Math.max(parseInt(n,10)||1,1),TOUR.length);const s=TOUR[n-1];const L=cat().filter(c=>c[0]===s[0]).slice(0,4);const go=s[0]?ROOT[s[0]]:'#profile';
 return `<header><p class="ey">${t('Tətbiq turu')} · ${n} / ${TOUR.length}</p><h1 class="h1">${t(s[1])}</h1><p class="lead">${t(s[2])}</p></header>
 <section class="card f1mg"><b class="h2">${t('Burada nə var')}</b>${L.map(c=>`<button class="f1mr" data-go="${c[1]}"><span class="ic" aria-hidden="true">${icon(c[4],18)}</span><span class="t"><b>${E(t(c[2]))}</b><small>${E(t(c[3]))}</small></span>${sv('chev',16)}</button>`).join('')}</section>
 <div class="f1tr"><button class="btn o" data-go="${go}">${t('Bölməni aç')}</button>${n<TOUR.length?`<button class="btn" data-go="#ai-tour-${n+1}">${t('Növbəti')}: ${E(t(TOUR[n][1]))}</button>`:`<button class="btn" data-go="#ai">${t('Turu bitir')}</button>`}</div>`;}
if(R.ai){const oA=R.ai;R.ai=function(b,c){const r=oA.apply(this,arguments);if(!on()||!r||typeof r[1]!=='string')return r;
 if(b==='map')return [r[0],mapHTML()];const m=b==='tour'?[0,c||1]:/^tour-(\d)$/.exec(b||'');if(m){const n=Math.min(TOUR.length,Math.max(1,+m[1]));return [r[0],tourHTML(n)];}
 if(!b)return [r[0],r[1].replace(/\b34 funksiya\b/g,kcat().length+' '+t('funksiya')).replace(/(<button\b[^>]*data-act="aiask"[^>]*data-v="[^"]*Kompas[^"]*"[^>]*>[\s\S]*?<\/button>)/g,'')];
 return r;};}

/* ── «Həkim kodum var»: saxla/sil → gəldiyin yerə (Mütəxəssislərdən açılıbsa ora) */
['d71save','d71del'].forEach(k=>{const o=A[k];if(!o)return;A[k]=function(){if(!on())return o.apply(this,arguments);const bt=backOf(H());const g=M.go;
 if(bt&&bt!=='#profile')M.go=x=>g(x==='#profile'?bt:x);try{return o.apply(this,arguments);}finally{M.go=g;}};});

/* ═════ 2 · Geri: hədəf və etiket */
function label(h){if(!h)return t('Geri');if(h==='#nutrition-kitchen'&&!/[?&]s514=0\b/.test(location.search+(()=>{try{return parent.location.search||''}catch(e){return ''}})()))h='#nutrition-mk'; /* V3.1.514 CL P1-F6/P9-F9: köhnə Mətbəx ünvanı MENYU kökünə yönəlir — yazı «Geri: Geri» yox, «Menyu» */const tr=/^#ai-tour-(\d)/.exec(h);if(tr)return t('Tur')+' · '+tr[1]+' / '+TOUR.length;const T=tabOf(h);if(isRoot(h))return t(TABN[T]);if(h==='#profile')return t('Profilim');if(h==='#ai')return t('AI Asistan');
 const c=CAT.find(x=>x[1]===h);return c?t(c[2]):(ST.tt[h]||t('Geri'));}
function backOf(h,own){const T=tabOf(h);
 if(!T){const i=ST.hs.indexOf(h);let p=i>0?ST.hs[i-1]:'#home';return p===h?'#home':p;}
 if(isRoot(h))return null;const S=ST.s[T]||[];let i=S.indexOf(h);if(i<0)return ROOT[T];
 if(ST.fresh===h&&own&&own!==h&&tabOf(own)===T&&!isRoot(own)&&!dead(own)&&!redir(own))return own; /* birbaşa keçid: ekranın öz valideyni (eyni tab) */
 for(let j=i-1;j>=0;j--){const p=S[j];if(p!==h&&!dead(p)&&!redir(p))return p;}return ROOT[T];}
function fixBack(v,h){const bks=[...v.querySelectorAll(':scope > button.back, :scope > .k34hd button.back')];
 if(isRoot(h)){bks.forEach(b=>b.classList.add('f1h'));return;}
 let bk=bks.find(b=>!b.classList.contains('f1h'))||bks[0];
 if(!bk){v.insertAdjacentHTML('afterbegin',`<button class="back f1b" data-go="#home">${sv('back',18)} </button>`);bk=v.querySelector(':scope > button.back');}
 if(bk.dataset.act&&!bk.dataset.go)return;
 const own=bk.dataset.f1own||bk.dataset.go;bk.dataset.f1own=own;
 let to=backOf(h,S445&&own==='#care'&&tabOf(h)==='pro'&&!/^#(saglamliq|mutexessis)/.test(h)?'#mutexessis':own)||ROOT[tabOf(h)]||'#home'; /* V3.1.445: mütəxəssis ekranlarının öz valideyni #mutexessis */let lb=label(to);
 /* V3.1.514 CL P3-F6: tətbiq yenidən açılanda adı bilinməyən hədəf («Geri: Geri») — tabın kökünə, adı ilə */
 if(lb===t('Geri')&&!/[?&]s514=0\b/.test(location.search)){const R=ROOT[tabOf(h)]||'#home';if(R!==h){to=R;lb=label(R);}}
 if(bk.classList.contains('f1h'))bk.classList.remove('f1h');bks.forEach(b=>{if(b!==bk&&!b.classList.contains('f1h'))b.classList.add('f1h');}); /* V3.1.492: yalnız fərq olanda — eyni sinfi yenidən yazmaq da mutasiyadır (#naharplan-da dövr) */
 if(bk.dataset.go!==to)bk.dataset.go=to;
 const tn=[...bk.childNodes].filter(n=>n.nodeType===3);const cur=tn.map(n=>n.nodeValue).join('').trim();
 if(bk.dataset.nv290l==='1')return; /* V3.1.492: yazını nv290 (həqiqi əvvəlki ekran) idarə edir — #rmd-də ping-pong yox */
 if(cur!==lb||bk.children.length>1){const s0=bk.querySelector('svg');bk.textContent=' '+lb;bk.prepend(s0||document.createRange().createContextualFragment(sv('back',18)));}
 {const al=t('Geri')+': '+lb;if(bk.getAttribute('aria-label')!==al)bk.setAttribute('aria-label',al);}}

/* ═════ Aktiv tab və tab ikonları */
function fixTabs(){const tb=document.getElementById('tabs');if(!tb||!on())return;const T=tabOf(H());
 tb.querySelectorAll('.cm230t').forEach(b=>{const k=b.dataset.cm230tab;const want=k===T;
  if(want&&b.getAttribute('aria-current')!=='page')b.setAttribute('aria-current','page');else if(!want&&b.hasAttribute('aria-current'))b.removeAttribute('aria-current');
  if(((k==='today'&&!N253)||k==='plan')&&b.dataset.f1i!==k){const s=b.querySelector('svg');if(s){s.outerHTML=k==='today'?SUN:ROUTE;b.dataset.f1i=k;}}});}

/* ═════ Ekran düzəlişləri (müştəri) */
const txt=(v,re,fn)=>{const w=document.createTreeWalker(v,NodeFilter.SHOW_TEXT);const L=[];let n;while((n=w.nextNode()))if(re.test(n.nodeValue))L.push(n);L.forEach(fn);};
const hideEl=el=>{if(el&&!el.classList.contains('f1h'))el.classList.add('f1h');};
function links(v,h){v.querySelectorAll('[data-go]').forEach(el=>{if(el.matches('button.back'))return;const g=el.dataset.go;
 if(HIDEGO.test(g)){hideEl(el);return;}if(M.FF&&M.FF.dyn&&M.FF.dyn(g))return;/* V3.1.525: nişan/parametrli yönləndirmə naviqasiya anında */const r=redir(g);if(r){if(M.FF&&M.FF.stateOf&&M.FF.stateOf(g)==='owner'){hideEl(el);return;}/* V3.1.525: sahib bölməsi müştəridə görünmür */el.dataset.go=r;if(r===h)hideEl(el);
  else if(M.FF&&el.classList.contains('h4r')&&[...v.querySelectorAll('.h4r[data-go]')].some(x=>x!==el&&x.dataset.go===r&&!x.classList.contains('f1h')))hideEl(el);/* V3.1.525: «Hamısı»da yönləndirilən sətir dublikat olmur */}});
 if(M.FF&&M.FF.filterLinks)M.FF.filterLinks(v);
 if(M.FF&&h==='#tools'){const sn=new Set();v.querySelectorAll('.h4g:not(.ff525sg) .h4r[data-go]').forEach(x=>{if(x.classList.contains('f1h'))return;const g=x.dataset.go;if(sn.has(g))hideEl(x);else sn.add(g);});}/* V3.1.525: «Hamısı»da eyni hədəf bir dəfə */}
const EM=()=>`<section class="card f1em" role="note" aria-label="${E(t('Təcili vəziyyət'))}"><b>${t('Təcili vəziyyət?')}</b><span>${t('Kəskin ağrı, nəfəs darlığı, huşun itməsi və ya ağır allergik reaksiya — gözləmə, dərhal 103-ə zəng et. myKAHI təcili yardım xidməti deyil.')}</span><a class="btn sm f1emb" href="tel:103">${t('103-ə zəng et')}</a></section>`;
function care(v,h){
 if(h==='#care'){if(!v.querySelector('.f1em')){const hd=v.querySelector(':scope > header');if(hd)hd.insertAdjacentHTML('afterend',EM());}
  if(!v.querySelector('.v174s[data-st="new"]')&&!v.querySelector('.f1ca')){const at=v.querySelector('.v174s')||v.querySelector('.f1em');
   const ca=`<section class="card f1ca" aria-label="${E(t('Sürətli addımlar'))}"><button class="v174r" data-go="#care-lab"><span class="ic">${sv('drop',20)}</span><span class="t"><b>${t('Analiz ver')}</b><small class="muted">${t('Laboratoriya · hazırlıq qaydası ilə')}</small></span>${sv('chev',16)}</button><button class="v174r" data-go="#profile-doctor"><span class="ic">${sv('lock',20)}</span><span class="t"><b>${t('Həkim kodum var')}</b><small class="muted">${t('Həkimin verdiyi kodla ona qoşul')}</small></span>${sv('chev',16)}</button></section>`;
   if(at)at.insertAdjacentHTML('afterend',ca);}
  v.querySelectorAll('.ti4soon').forEach(hideEl);}
 if(h==='#experts')v.querySelectorAll('section.e3cat').forEach(s=>{if(/Məşqçi/.test((s.querySelector('.h2')||{}).textContent||''))hideEl(s);});
 if(/^#(care|mutexessis|experts|home|tools)/.test(h)){
  v.querySelectorAll('[data-go="#care-inbox"]').forEach(el=>{if(/Bütün müraciətlərim/.test(el.textContent))hideEl(el);});
  txt(v,/Müraciət/,n=>{n.nodeValue=n.nodeValue.replace(/^(\s*)Müraciətlərim(\s*)$/,'$1'+t('Görüşlərim')+'$2').replace(/Müraciətlərə bax/,t('Görüşlərimə bax'));});
  if(h==='#care-inbox'){v.querySelectorAll('[data-go="#care-inbox"]').forEach(hideEl);txt(v,/^\s*Görüşlərim\s*$/,n=>{if(!n.parentElement.closest('header'))n.nodeValue=t('Həkim görüşləri');});}}
 if(h==='#profile-doctor'&&tabOf(backOf(h)||'')==='pro'){const ey=v.querySelector(':scope > header .ey');if(ey&&ey.textContent!==t('Mütəxəssislər'))ey.textContent=t('Mütəxəssislər');}}
const OLDEY=/^(Əsas|Qidalanma|Mətbəx|Sağlamlığım|Lifestyle|Ana səhifə)$/i;
function screens(v,h){links(v,h);care(v,h);
 const T=tabOf(h),ey=v.querySelector(':scope > header .ey');if(T&&ey&&!ey.children.length&&OLDEY.test(ey.textContent.trim())&&ey.textContent!==t(TABN[T]))ey.textContent=t(TABN[T]); /* M37: bir tab — bir ad */
 if(h==='#profile'){v.querySelectorAll('nav.ql52').forEach(hideEl);v.querySelectorAll('[data-go="#profile-doctor"]').forEach((el,i,a)=>{if(a.length>1&&/Mütəxəssisimlə|Analizlərimi/.test(el.textContent))hideEl(el);});}
 if(h==='#rmd'){const nt=[...v.querySelectorAll(':scope > .note, :scope > p, :scope > small')].find(x=>/bildiriş göndərilmir/.test(x.textContent));const hd=v.querySelector(':scope > header');
  if(nt&&hd&&hd.nextElementSibling!==nt){nt.classList.add('f1rn');hd.after(nt);}}
 if(h==='#ai')v.querySelectorAll('[data-act="aiask"]').forEach(b=>{if(/Kompas|Sağlamlığım/.test((b.dataset.v||'')+b.textContent))hideEl(b);});
 if(/^#nutrition-mk/.test(h))catSync(h);
 try{u15(v,h);}catch(e){console.error('f1nav u15',e);}}

/* M12 · Menyu kateqoriyası ünvanda: #nutrition-mk-<kat> (toxunuşda cari qeyd əvəzlənir — geri yemək səhifəsindən kateqoriyaya qayıdır) */
function catSync(h){let c=null;try{c=(M.ST.ui||{}).v61cat||null;}catch(e){}const want=c&&MKCAT.test('#nutrition-mk-'+c)?'#nutrition-mk-'+c:'#nutrition-mk';
 if(/^#nutrition-mk(-[a-z]+)?$/.test(h)&&h!==want&&(MKCAT.test(h)||h==='#nutrition-mk')){if(replaceTo(want,false)){const S=ST.s.menu;if(S.length&&S[S.length-1]===h)S[S.length-1]=want;else ST.s.menu=[want];ST.prev=want;keep();}}}

/* ═════ Render-dən sonra (digər qatlardan SONRA: setTimeout) */
let tq=0;
function pass(){tq=0;tsSync();if(!on())return;const v=document.getElementById('view');if(!v)return;const h=H();
 try{screens(v,h);}catch(e){console.error('f1nav ia',e);}
 try{const h1=v.querySelector('h1');if(h1&&!isRoot(h)){const c=h1.cloneNode(true);c.querySelectorAll('.s235bx,small,.sr').forEach(x=>x.remove());const s=(c.textContent||'').trim().split('\n')[0].replace(/\s+/g,' ').slice(0,36);if(s)ST.tt[h]=s;}fixBack(v,h);}catch(e){console.error('f1nav back',e);}
 try{fixTabs();}catch(e){}keep();}
function sched(){if(tq)return;tq=setTimeout(pass,0);[70,260].forEach(ms=>setTimeout(()=>{if(on())pass();},ms));}
function restore(){if(!ret||!on())return;const h=H();const y=ST.sc[h]||0;ret=false;if(y<40)return;const at=Date.now();let mine=-1;
 [0,90,250,600].forEach(ms=>setTimeout(()=>{if(H()!==h||Date.now()-at>1500)return;const cur=window.scrollY||0;if(mine>=0&&Math.abs(cur-mine)>4)return; /* istifadəçi sürüşdürüb */
  window.scrollTo(0,y);mine=window.scrollY||0;},ms));}


/* ═════ H3 · U15: Mom360 yalnız lazım olanda; AI Asistan kartları görünən bölmələrə */
const prof=()=>{try{return (M.ST&&M.ST.profile)||{};}catch(e){return {};}};
function u15(v,h){const p=prof();const sp=p.special||[];const mom=p.sex==='f'&&(sp.includes('preg')||sp.includes('bf')||sp.includes('plan'));
 if(!mom)v.querySelectorAll('[data-go^="#pk-mom360"]:not(.back)').forEach(hideEl);
 if(p.sex==='m')v.querySelectorAll('.li,.chip').forEach(el=>{if(/^\s*Mom360\b/.test(el.textContent)&&!el.querySelector('input'))hideEl(el);});
 if(/^#ai/.test(h))v.querySelectorAll('section.mod5').forEach(c=>{const b=c.querySelector('button[data-go]');if(!b)return;const n=((c.querySelector('.h2')||{}).textContent||'');
  if(/Metabolik|çəki/i.test(n)&&b.dataset.go!=='#nutrition-plan')b.dataset.go='#nutrition-plan';else if(/necəsən|30 saniyə/i.test(n)&&b.dataset.go!=='#home')b.dataset.go='#home';
  const T=tabOf(b.dataset.go);const tn=T?t(TABN[T]):t('Profilim');const cr=c.querySelector('.crumb5');if(cr&&!cr.dataset.f1){cr.dataset.f1='1';const sv0=cr.querySelector('svg');cr.textContent=' '+tn+' › '+n.trim();if(sv0)cr.prepend(sv0);}
  c.querySelectorAll('ol.st5 li').forEach(li=>{if(/^\s*(Sağlamlıq Alyansı|Kompasım?|Sağlamlığım|Lifestyle)\s*›/.test(li.textContent))li.textContent=b.dataset.go==='#nutrition-plan'&&/Metabolik|çəki/i.test(n)?tn+' › '+t('Hədəf çəki və «+ Çəki»'):tn+' › '+n.trim();});});}

/* ═════ H3 · U7: ikiqat toxunuş qoruyucusu — keçiddən və ya pəncərə açılandan sonra ~350 ms yeni görünüşə toxunuş qəbul olunmur */
const GMS=350;let guard=0;const arm=()=>{guard=Date.now()+GMS;};
const real=e=>e.isTrusted||(e.type==='click'&&e.detail>0);
['pointerdown','pointerup','mousedown','mouseup','click','dblclick'].forEach(tp=>window.addEventListener(tp,e=>{if(!on()||Date.now()>=guard||!real(e))return;
 e.preventDefault();e.stopImmediatePropagation();},true));
window.addEventListener('hashchange',()=>{if(on())arm();},true);
/* ödəniş / sifariş / ləğv: ilk toxunuşdan sonra düymə bağlanır (render-ə və ya 1,5 s-yə qədər) */
const ONCE=/^(Ödə\b|Ödənişə keç|Sifarişi (təsdiqlə|ləğv et)|Bəli, ləğv et|(?:Abunəni|Görüşü|Müraciəti) ləğv et|Ləğv et|Abunəni (təsdiqlə|başlat)|Təsdiqlə və ödə|Sifariş et$)/;
const busy=new WeakMap();
window.addEventListener('click',e=>{if(!on())return;const b=e.target.closest&&e.target.closest('button,a.btn,[role="button"]');if(!b)return;const tx=(b.textContent||'').trim();if(!ONCE.test(tx))return;
 const at=busy.get(b);if(at&&Date.now()-at<1500){e.preventDefault();e.stopImmediatePropagation();return;}
 busy.set(b,Date.now());setTimeout(()=>{if(b.isConnected){b.setAttribute('aria-disabled','true');b.classList.add('f1busy');setTimeout(()=>{b.removeAttribute('aria-disabled');b.classList.remove('f1busy');},1500);}},0);},true);

/* ═════ H3 · U14: «Ən böyük» mətn ölçüsü (--ts ≥ 1.25) → html.f1ts */
function tsSync(){const r=document.documentElement;const v=parseFloat(getComputedStyle(r).getPropertyValue('--ts'))||1;const big=on()&&v>=1.25;if(r.classList.contains('f1ts')!==big)r.classList.toggle('f1ts',big);}

/* ═════ H3 · U15: önizləmə bərpası (qabığın mkp_lasthash → {t:'go'}) — gizli marşrut və ya yeni gün → #home */
const DK='f1nav_day';const dToday=()=>{try{return M.TODAY();}catch(e){return '';}};
let bootAt=Date.now(),restored=false;
const hiddenH=h=>{h=(h||'').split('?')[0];return !!redir(h)||HIDEGO.test(h)||dead(h);};
let uTap=0;document.addEventListener('pointerdown',()=>{uTap=Date.now();},true);
function bootCheck(h){if(restored||Date.now()-bootAt>8000||!on())return false;restored=true;let last='';try{last=localStorage.getItem(DK)||'';}catch(x){}const td=dToday();
 return hiddenH(h)||!!(last&&td&&last!==td&&h!=='#home');}
window.addEventListener('message',e=>{const m=e.data;if(!m||!m.mkp||m.t!=='go')return;if(bootCheck(m.h)){e.stopImmediatePropagation();if(H()!=='#home'){try{location.hash='#home';}catch(x){}}}},true);
/* qabıq ünvanı bizdən əvvəl qoyubsa (hissələr gec yüklənəndə) — ilk, istifadəçi toxunuşu olmayan keçid */
window.addEventListener('hashchange',()=>{if(restored||Date.now()-bootAt>3000||Date.now()-uTap<1500)return;const h=H();if(bootCheck(h)&&h!=='#home'){try{location.hash='#home';}catch(x){}}},true);
const markDay=()=>{try{const d=dToday();if(d&&localStorage.getItem(DK)!==d)localStorage.setItem(DK,d);}catch(e){}};

/* ═════ Stil */
const css=document.createElement('style');css.id='f1nav240';
css.textContent=`html.cm230 .f1h:not(#_a){display:none!important}
${['#events','#ai-spec','#alliance-partner','#nd-code'].map(g=>g==='#ai-spec'?'html.cm230 #view [data-go="#ai-spec"]:not(.back)':`html.cm230 #view [data-go^="${g}"]:not(.back)`).join(',')}{display:none!important}
.f1em{display:flex;flex-direction:column;gap:6px;border:1px solid #E7B9B2;background:#FFF4F2;color:#5A1A12;margin:10px 0}
.f1em b{font-size:15px}.f1em span{font-size:14px;line-height:1.4}
.f1em .f1emb{align-self:flex-start;min-height:44px;display:inline-flex;align-items:center;padding:0 16px;background:#9B1C1C;color:#fff;border-radius:20px;text-decoration:none;font-weight:700}
.f1ca{display:flex;flex-direction:column;gap:2px;padding:6px 8px}
.f1mg{display:flex;flex-direction:column;gap:2px;margin:10px 0}.f1mg>.h2{margin:2px 4px 6px}
.f1mr{display:flex;align-items:center;gap:10px;width:100%;min-height:48px;padding:8px 4px;border:0;background:none;text-align:left;font:inherit;color:inherit;border-top:1px solid rgba(0,0,0,.06);cursor:pointer}
.f1mr .ic{flex:0 0 auto;display:inline-flex;color:var(--ti,#195435)}.f1mr .t{flex:1;display:flex;flex-direction:column;min-width:0}.f1mr small{color:#62575B;font-size:13px}.f1mr .f1w{font-size:12px;color:#62575B}
.f1tr{display:flex;gap:8px;flex-wrap:wrap;margin:12px 0}.f1tr .btn{flex:1 1 140px;min-height:44px}
.f1rn{margin:6px 0 10px}
@media (prefers-reduced-motion:reduce){.f1mr{transition:none}}
.f1busy{opacity:.6;pointer-events:none}
p.note.cm232alg,p.note.sp49w{display:block}p.note.sp49w .lnk{display:inline-flex;min-height:44px;align-items:center}
html.f1ts #view :where(p,span,small,b,strong,h1,h2,h3,h4,label,dd,dt,td,th,li,a,button,div,output){overflow-wrap:break-word!important;word-break:normal!important;hyphens:manual}
html.f1ts #view :where(.chip,.pill,.btn,button){white-space:normal!important;height:auto!important;max-width:100%}
html.f1ts #view :where(.chip,.btn,button){min-height:44px}
html.f1ts #view .chips:not(.scroll):not([class*="row"]){flex-wrap:wrap}
html.f1ts #view .row.sp{flex-wrap:wrap;row-gap:8px}
html.f1ts #view :where(.card,section,article){min-width:0;max-width:100%}
html.f1ts #view input::placeholder{font-size:.85em}
html.f1ts #view details.cm233mac{flex:1 1 100%;min-width:100%;grid-column:1/-1}
html.f1ts #view table{font-size:.86em;table-layout:auto!important}html.f1ts #view table :where(td,th){padding-left:4px;padding-right:4px}
html.f1ts #view :where(input,select,textarea){max-width:100%;min-width:0;text-overflow:ellipsis}`;

/* ═════ Başlanğıc */
function start(){if(!document.getElementById('f1nav240'))document.head.appendChild(css);
 const v=document.getElementById('view'),tb=document.getElementById('tabs');
 if(v)new MutationObserver(()=>{if(on())sched();}).observe(v,{childList:true});
 if(tb)new MutationObserver(()=>{if(on())fixTabs();}).observe(tb,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});
 window.addEventListener('hashchange',()=>{if(!on())return;sched();restore();});
 /* tab toxunuşu: kateqoriya sıfırlanmır (köhnə davranış); toxunuşda ünvan kateqoriyanı göstərir */
 document.addEventListener('click',e=>{if(!on())return;const a=e.target.closest&&e.target.closest('[data-act="v61cat"]');if(a&&/^#nutrition-mk/.test(H()))setTimeout(()=>catSync(H()),0);});
 if(on()){const h=H();const r=redir(h,true);if(r)replaceTo(r,true);else{if(!ST.prev||ST.prev!==h)track(h,ST.prev);ST.prev=h;keep();sched();}}
 /* U7: pəncərə (role=dialog) açılanda qoruyucu */
 new MutationObserver(ms=>{if(!on())return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches('[role="dialog"],[aria-modal="true"]')||n.querySelector('[role="dialog"],[aria-modal="true"]'))){arm();return;}}).observe(document.body,{childList:true});
 if(on()&&H()!=='#home'&&location.hash&&bootCheck(H()))location.hash='#home';
 tsSync();setTimeout(markDay,9000);window.addEventListener('hashchange',()=>{tsSync();if(Date.now()-bootAt>8000)markDay();});
 new MutationObserver(tsSync).observe(document.documentElement,{attributes:true,attributeFilter:['style','class']});}
M.F1=M.F1||{};M.F1.tabOf=tabOf;M.F1.back=backOf;M.F1.navCat=()=>cat().slice();M.F1.go=h=>{const r=redir(h);return r||h;};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
