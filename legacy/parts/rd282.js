/* MyKAHI V3.1.282 · Dizayn uyğunlaşdırması — qalan ekranlar (5-ci direktiv, scorecard «95-ə çatmaq üçün qalanlar»).
   1) Uzun siyahılar qısalır: ilk N element + «Daha çox (qalan)» düyməsi — heç bir kontent silinmir.
      #sub-active günlər (3), #wellness proqram bölmələri (3), #dyk faktlar (5, hər dəfə +5).
   2) Vahid başlıq: <header> içində h1.h1 olan, amma v115 sisteminə düşməyən ekranlar (#abune-balans və s.) nar xətt alır.
   3) #abune-balans: aktiv abunəsi olanda «Seçimin» kartı yapışqan deyil (ekranın yarısını örtmür).
   4) #scan: əsas hərəkət «QR kodu skan et» yuxarıda; kodu əl ilə yazmaq ikinci dərəcəli (kontur düymə).
   Söndürücü: ?s282=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s282=0\b/.test(QS))return;
const M=window.MK;if(!M)return;const t=s=>(M.t?M.t(s):s);
const st=document.createElement('style');st.textContent=`
[data-rd282h]{display:none!important}
.rd282m{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;min-height:44px;margin:8px 0 4px;border-radius:16px;border:1px solid var(--line,#E7E1D8);background:#fff;color:var(--ti,var(--brand,#A51C30));font:inherit;font-weight:600;font-size:.9375rem}
html body #view:not(#_a):not(#_b):not(#_c) section.card.e2sum.rd282st{position:static!important;box-shadow:none!important}`;
document.head.appendChild(st);
const path=()=>(location.hash||'#home').split('?')[0];
const open=new Set(); /* açılmış siyahılar (ünvan + açar) — yenidən çəkilişdə açıq qalır */
function limit(box,items,n,key,step){if(!box||items.length<=n)return;const k=path()+'|'+key;
 let shown=open.has(k)?items.length:n;const btn=document.createElement('button');btn.type='button';btn.className='rd282m';
 const paint=()=>{items.forEach((e,i)=>{if(i<shown)e.removeAttribute('data-rd282h');else e.setAttribute('data-rd282h','');});
  const rest=items.length-shown;if(rest<=0){btn.remove();return;}btn.textContent=t('Daha çox')+' ('+rest+')';};
 btn.addEventListener('click',()=>{shown=step?shown+step:items.length;if(shown>=items.length)open.add(k);paint();});
 const last=items[items.length-1];last.after(btn);box.setAttribute('data-rd282','1');paint();}
function run(){const v=document.getElementById('view');if(!v)return;const p=path();
 /* 2) vahid başlıq */
 v.querySelectorAll(':scope > header').forEach(hd=>{if(hd.classList.contains('v115h')||hd.classList.contains('row'))return;
  const h1=hd.querySelector(':scope > h1.h1');if(!h1)return;hd.classList.add('v115h','v115s');h1.classList.add('v115t');
  const ey=hd.querySelector(':scope > .ey');if(ey)ey.classList.add('v115e');});
 if(p==='#sub-active'){const l=v.querySelector('section.s231days > div.list');if(l&&!l.dataset.rd282)limit(l,[...l.children].filter(e=>e.classList.contains('li')),3,'days');}
 if(p==='#wellness'){v.querySelectorAll(':scope > section.pg28s').forEach((s,i)=>{if(s.dataset.rd282)return;limit(s,[...s.querySelectorAll(':scope > button.pg28c')],3,'w'+i);});}
 if(p==='#dyk'){const d=v.querySelector(':scope > div.dishes');if(d&&!d.dataset.rd282)limit(d,[...d.querySelectorAll(':scope > section.q23d')],5,'dyk',5);}
 if(p==='#abune-balans'){const c=v.querySelector('section.card.e2sum');if(c&&/Aktiv abunən var|active subscription|активная подписка/i.test(c.textContent))c.classList.add('rd282st');}
 if(p==='#scan'){const fs=v.querySelector(':scope > section.fs251');const code=v.querySelector('#q23s');const cc=code&&code.closest('section.card');
  if(fs&&cc&&cc.parentElement===v&&cc.compareDocumentPosition(fs)&Node.DOCUMENT_POSITION_FOLLOWING){cc.before(fs);}
  const y=cc&&cc.querySelector('button[data-act="q23scan"]');if(y&&!y.classList.contains('o'))y.classList.add('o');}}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},40);};
const v=document.getElementById('view')||document.body;new MutationObserver(sch).observe(v,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
})();
