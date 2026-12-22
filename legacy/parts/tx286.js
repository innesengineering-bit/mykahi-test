/* MyKAHI V3.1.286 · Sahib 2026-12-06: «dəyişdiyin ekranların üzərindəki yazılar eyni ilə nümunə ekranlardakı kimi olsun — əlavələr etmə».
   MENYU (KAHI Kitchen) və ƏSAS (qonaq) — mətnlər konsept şəkillərindən hərfi-hərfi; konseptdə olmayan yazılı bloklar gizli (funksiya başqa yerdə qalır):
   MENYU: vaxt nişanı, «Abunən aktivdir», «Fərdi məqsədin var? GoFitt…», «KAHI təklifləri», HomeStyle «ev yeməkləri» etiketi.
   Söndürücü: ?s286=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s286=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const MENU=[['KAHI Mətbəxi','KAHI Kitchen'],['KAHI mətbəxindən süfrənə.','KAHI mətbəxindən süfrənizə.'],
 ['Özün və ya şirkətin üçün müntəzəm nahar — hər gün fərqli menyu, sabahkı yeməyi əvvəlcədən seçirsən.','Özünüz və ya şirkətiniz üçün müntəzəm nahar xidməti.'],
 ['Necə işləyir, qaydalar və qiymət →','Nümunə menyulara bax →'],['Necə işləyir, qaydalar və qiymət','Nümunə menyulara bax'],
 ['Ev yeməklərinin dadı — ailə üçün birdəfəlik sifariş.','Ev yeməklərinin dadı, gündəlik rahatlıq.'],
 ['3–14 yaş, məktəb qutusu · tezliklə — növbəyə yazıl.','Kiçiklər üçün dadlı və balanslı yeməklər.'],
 ['Övladın üçün bax →','Övladın üçün seç →'],['Övladın üçün bax','Övladın üçün seç']];
if(!/[?&]s52[57]=0\b/.test(QS))MENU.shift(); /* V3.1.527 NAME-1 (04 §8): AZ-da «KAHI Mətbəxi» qalır, «KAHI Kitchen» yox */
const HOME=[['Sağlamlıq məqsədin nədir?','Sağlamlıq məqsədiniz nədir?'],
 ['Ehtiyacına uyğun fərdi sağlamlıq yolunu kəşf et — 5 sual, ~3 dəqiqə, pulsuz.','Ehtiyaclarınıza uyğun fərdi sağlamlıq yolunu kəşf edin.'],
 ['Sağlam həyat üçün imkanların','Sağlam həyat üçün imkanlarınız'],['Zehni rifah','Mental wellness'],
 ['Sual ver — sənə uyğun bölməni göstərək.','Sağlamlıq ekosisteminizi kəşf edin.']];
const st=document.createElement('style');st.textContent=`
html body #view section.k34 section.tim-hero .tim-pill,html body #view section.k34 button.mn255act,html body #view section.k34 button.mn255pl,
html body #view section.k34 section.mn268,html body #view section.k34 small.s235bx{display:none!important}`;
document.head.appendChild(st);
function swap(root,map){if(!root)return;const mp=new Map();map.forEach(([a,b])=>{mp.set(a,b);mp.set(t(a),b);});
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;const todo=[];
 while(n=w.nextNode()){const x=n.nodeValue.trim();if(mp.has(x))todo.push([n,t(mp.get(x))]);}
 todo.forEach(([n,v])=>{if(v==='KAHI Kitchen'&&n.parentElement)n.parentElement.setAttribute('translate','no'); /* marka adı — i18n onu «KAHI Mətbəxi»nə qaytarmasın */
  if(n.nodeValue.trim()!==v)n.nodeValue=v;});}
function run(){const p=(location.hash||'#home').split('?')[0];
 if(/^#nutrition-(mk|kitchen)$/.test(p))swap(document.querySelector('#view section.k34'),MENU);
 if(p==='#home'||p===''||p==='#')swap(document.querySelector('#view .d256'),/[?&]s514=0\b/.test(location.search+((()=>{try{return parent.location.search}catch(e){return ''}})()))?HOME:HOME.filter(x=>!/(iniz|ınız|unuz|ünüz|\bedin\b)/.test(x[1])));} /* V3.1.514b CL P8: ƏSAS-da «siz» yox — tətbiq hər yerdə «sən» deyir */
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},50);};
const v=document.getElementById('view')||document.body;new MutationObserver(sch).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
})();
