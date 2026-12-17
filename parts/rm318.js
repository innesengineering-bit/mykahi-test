/* MyKAHI V3.1.318 · Xatırlatma zəngi (sahib 2026-12-07): «Xatırlatmalara qeyd düşəndə ana ekranın yuxarı naviqasiyasında zəng işarəsi».
   ƏSAS başlığında (header.top50 .rg196) AI Asistanın solunda zəng düyməsi → #rmd. Yalnız qarşıdakı 7 gündə xatırlatma olanda görünür
   (öz xatırlatmaların + avtomatik: çatdırılma, menyu son vaxtı — M.rmItems). Nişan: bu günkü sayı (yoxdursa — həftəlik say). Söndürücü ?s318=0 */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s318=0\b/.test(QS))return;
const M=window.MK;if(!M)return;
const t=s=>(M.t?M.t(s):s);
const BELL='<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>';
const ymd=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function counts(){let L=[];try{L=M.rmItems?M.rmItems():[];}catch(e){L=[];}
 const now=M.now?M.now():new Date();const T=ymd(now);const W=ymd(new Date(now.getTime()+6*864e5));
 return {today:L.filter(x=>x.d===T).length,week:L.filter(x=>x.d>=T&&x.d<=W).length};}
const st=document.createElement('style');st.id='rm318';const P='html body:not(#_a):not(#_b)';st.textContent=`
${P} header.top50 .rg196 button.rm318{position:relative;overflow:visible;display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;min-width:44px;padding:0;border-radius:50%;background:#fff;border:0;border:1px solid #E8DFD4;color:#22191D;cursor:pointer;flex:none}
${P} header.top50 .rg196 button.nt503{position:relative;overflow:visible}${P} header.top50 .rg196 button.nt503 .nt503n{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:#A02240;color:#fff;font-size:12px;font-weight:700;line-height:16px;text-align:center;box-sizing:border-box;border:2px solid #FBF6F2}
${P} #view .list .nd{display:inline-block;width:10px;height:10px;border-radius:50%;background:#A02240;flex:none;margin-right:10px}${P} #view .list .nd.off{background:transparent;border:1px solid #D8D0C4}${P} #view .list button.li:has(.nd.off) b{font-weight:500;color:#525C54}
${P} header.top50 .rg196 button.rm318::after{content:none!important;display:none!important}
${P} header.top50 .rg196 button.rm318 .rm318n{position:absolute;top:-3px;right:-3px;min-width:20px;height:20px;padding:0 5px;border-radius:99px;background:#A02240;color:#fff;font-size:12px;font-weight:700;line-height:16px;text-align:center;box-sizing:border-box;border:2px solid #FBF6F2}`;
const put=()=>{if(!st.isConnected||document.head.lastElementChild!==st)document.head.appendChild(st);};
function run(){put();const g=document.querySelector('#view header.top50 .rg196');if(!g)return;
 const h=(location.hash||'#home').split('?')[0];const old=g.querySelector('button.rm318');
 const c=/^#(home)?$/.test(h)?counts():{today:0,week:0};
 if(!c.week||((M.ST&&M.ST.notifs)||[]).some(n=>!n.read)){if(old)old.remove();return;} /* V3.1.503: oxunmamış bildiriş zəngi önə */
 const n=c.today||c.week;const cap=t('Xatırlatma');
 const lbl=t('Xatırlatmalar')+': '+(c.today?t('bu gün')+' '+c.today:t('bu həftə')+' '+c.week);
 if(old&&old.dataset.n===String(n)&&old.dataset.cap===cap)return;
 const b=old||document.createElement('button');b.type='button';b.className='rm318';b.dataset.go='#rmd';b.dataset.n=String(n);b.dataset.cap=cap;
 b.setAttribute('aria-label',lbl);b.innerHTML=BELL+`<span class="rm318n" aria-hidden="true">${n>9?'9+':n}</span>`;
 if(!old){const ai=g.querySelector('.ai196');ai?g.insertBefore(b,ai):g.appendChild(b);}}
let q=0;const sch=()=>{if(q)return;q=1;setTimeout(()=>{q=0;run();},80);};
const v0=document.getElementById('view');if(v0&&window.MutationObserver)new MutationObserver(m=>{if(m.every(x=>[...x.addedNodes,...x.removedNodes].every(n=>n.nodeType===1&&n.closest&&(n.matches('button.rm318')||n.closest('button.rm318')))))return;sch();}).observe(v0,{childList:true,subtree:true});
window.addEventListener('hashchange',sch);sch();
M.RM318={run,counts};
})();
