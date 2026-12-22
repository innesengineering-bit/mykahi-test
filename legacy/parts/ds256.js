/* MyKAHI V3.1.256 · ƏSAS — qonaq/plansız ekran sahibin konseptinə uyğun (Master direktiv §33 State A/B, §34–35). Söndürücü: ?s256=0
   «Haradan başlayaq?» siyahısı (f1-today) gizlənir (silinmir) → yerinə: məqsəd kartı (bir əsas CTA) + «Sağlam həyat üçün imkanların» 2×2 kart + AI Asistan.
   Düymələr f1-today-in data-f1seg mexanizmindən keçir (seçim yadda qalır, kart sonra yox olur). Real foto: yalnız KAHI yeməyi və KAHI həkimi;
   lifestyle üçün foto yoxdur → illüstrasiya (saxta «real» foto qoyulmur).
   V3.1.293 (sahib: «Real foto», pulsuz stok): ls_hero/ls_move/ls_mind.webp — Unsplash License, mənbə docs/design/PHOTO_CREDITS.md; illüstrasiya ehtiyat qalır. */
(function(){'use strict';
const QS=(location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})();
if(/[?&]s256=0\b/.test(QS)||!window.TI)return;
const M=window.MK;if(!M)return;
const t=s=>(M.t?M.t(s):s);const sv=(k,n)=>M.sv?M.sv(k,n):'';
const IMG=k=>(window.IMGD||{})[k]||'';
const S322=!/[?&]s322=0\b/.test((location.search||'')+(()=>{try{return parent.location.search||''}catch(e){return ''}})()); /* V3.1.322 (sahib): «Peşəkar dəstək al» — neytral mütəxəssis fotosu (Unsplash), real həkim deyil */
const ILL={
 move:`<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="100" fill="#EFEAF5"/><circle cx="128" cy="24" r="14" fill="#F6D9A8"/><path d="M0 78c30-18 60-22 90-10s50 8 70-4v36H0z" fill="#EEE8F4"/><path d="M0 88c40-10 80-8 160-2v14H0z" fill="#C4B3DD"/><g stroke="#6B5689" stroke-width="3.2" stroke-linecap="round" fill="none"><circle cx="74" cy="30" r="5" fill="#6B5689" stroke="none"/><path d="M74 37l-3 18 9 12M71 55l-9 13M73 43l11 4M73 43l-10 7"/></g></svg>`,
 mind:`<svg viewBox="0 0 160 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="160" height="100" fill="#F3F7EF"/><circle cx="80" cy="46" r="34" fill="#E3EEDB"/><circle cx="80" cy="46" r="22" fill="#CFE0C8"/><g stroke="#195435" stroke-width="3" stroke-linecap="round" fill="none"><circle cx="80" cy="30" r="5" fill="#195435" stroke="none"/><path d="M80 37v16M66 64c6-6 22-6 28 0M80 45l-12 8M80 45l12 8"/></g><path d="M30 86c10-8 20-8 30 0M100 86c10-8 20-8 30 0" stroke="#9BBF8E" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`,
 hero:`<svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="g256" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#DCEBD3"/><stop offset="1" stop-color="#F3F7EF"/></linearGradient></defs><rect width="360" height="150" fill="url(#g256)"/><circle cx="292" cy="40" r="22" fill="#F6E2B5"/><path d="M0 110c60-30 120-34 180-14s120 18 180-10v64H0z" fill="#BFD8B2"/><path d="M0 128c70-18 150-16 240-4s90 4 120-2v28H0z" fill="#9CC28C"/><g fill="#195435"><path d="M64 118c0-26 10-44 26-52-2 20-10 38-26 52z"/><path d="M84 122c4-18 16-30 30-34-4 16-14 28-30 34z" opacity=".7"/><path d="M262 120c-2-20 6-34 20-42 0 16-8 30-20 42z" opacity=".8"/></g><path d="M150 132c10-10 22-14 34-10" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></svg>`};
const S310=!/[?&]s310=0\b/.test(QS);const S325=!/[?&]s325=0\b/.test(QS);const hp325=()=>{if(!S325)return false;try{const M=window.MK;return !!(M.ST&&M.ST.profile&&M.ST.profile.setup&&M.goal&&M.goal());}catch(e){return false;}};/* V3.1.325 (sahib 2026-12-07): 4 plitə AI Asistan/KAHI ilə əlaqədən ayrı bölmə, yeni başlıqlar; ?s325=0 → köhnə */const S319=!/[?&]s319=0\b/.test(QS);/* V3.1.319 (sahib 2026-12-07): ƏSAS plitələrində yenə canlı foto (ikon yox); ?s319=0 → ikon *//* V3.1.310: şəkil yerinə rəngli ikon (sahib) */
const I310={lunch:['bowl','#A4502A','#F6E6DA'],expert:['team','#2C4F73','#E3EBF3'],move:['walk','#2F5A3F','#E8F1E4'],mind:['brain','#6B5689','#EEE8F4']};
const tile=(seg,img,ill,ti,d,ik0)=>{const ik=S319?'':ik0;return `<button type="button" class="d256t${S310&&ik?' d310t':''}${S319?' d319t':''}" data-f1seg="${seg}">${S310&&ik?`<span class="d310i" style="color:${I310[ik][1]};background:${I310[ik][2]}">${sv(I310[ik][0],26)}</span>`:img&&IMG(img)?`<img src="${IMG(img)}" alt="" loading="lazy">`:`<span class="ill">${ILL[ill]}</span>`}<span class="tx"><b>${t(ti)}</b><small>${t(d)}</small></span></button>`;};
function block(){return `<div class="d256" data-d256="1">
 <div class="d256g">${IMG('ls_hero.webp')?`<img class="d256gi" src="${IMG('ls_hero.webp')}" alt="" loading="lazy">`:`<span class="ill">${ILL.hero}</span>`}<div class="in">${hp325()?`<h2>${t('Planın hazırdır')}</h2><p>${t('Bugünkü öyünlərin və irəliləyişin PLANIM bölməsindədir.')}</p>
  <button type="button" class="btn full" data-go="#nutrition-plan">${t('Planıma bax')}</button>`:`<h2>${t('Sağlamlıq məqsədin nədir?')}</h2><p>${t('Ehtiyacına uyğun fərdi sağlamlıq yolunu kəşf et — 5 sual, ~3 dəqiqə, pulsuz.')}</p>
  <button type="button" class="btn full" data-f1seg="plan">${t('Fərdi planımı qur')}</button>`}</div></div>
 ${/[?&]s318=0\b/.test(QS)?'':`<button type="button" class="d318dc" data-go="#profile-doctor"><span class="d318di">${sv('people',22)}</span><span class="d318dt"><b>${t('Həkim tövsiyəsi ilə gəlmisən?')}</b><small>${t('Həkim kodunu daxil et — planın həkiminlə bağlansın.')}</small></span>${sv('chev',18)}</button>`}
 ${S325?`<div class="d325hd"><h3 class="d256h">${t('Sağlam həyatın 4 yolu')}</h3><p>${t('Qidalanma, mütəxəssis, hərəkət və rahatlıq — birindən başla.')}</p></div>`:`<h3 class="d256h">${t('Sağlam həyat üçün imkanların')}</h3>`}
 <div class="d256grid">${tile('lunch','s_chicken.webp','','Sağlam qidalan','KAHI mətbəxini kəşf et','lunch')}${tile('expert',S322?'st_expert.jpg':'doc_emil.webp','','Peşəkar dəstək al','Mütəxəssislə tanış ol','expert')}${tile('ls','ls_move.webp','move','Aktiv həyat yaşa','Sağlam vərdişlər yarat','move')}${tile('ls','ls_mind.webp','mind','Özünə vaxt ayır','Zehni rifah','mind')}</div>
 ${S310&&S325&&/[?&]s329=0\b/.test(QS)?`<div class="d325hd d325hl"><h3 class="d256h">${t('Kömək lazımdır?')}</h3><p>${t('AI Asistan dərhal cavab verir, KAHI komandası zəng və WhatsApp-da kömək edir.')}</p></div>`:''}${S310?`<div class="d310p"><button type="button" class="d310c" data-go="#ai"><span class="d310k" style="color:#195435;background:#E8F1E4">${sv('spark',22)}</span><b>${t('AI Asistan')}</b><small>${t('Sual ver — uyğun bölməni göstərək.')}</small></button><button type="button" class="d310c" data-act="s231contact"><span class="d310k" style="color:#A02240;background:#FBEAED"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg></span><b>${t('KAHI ilə əlaqə')}</b><small>${t('Zəng və WhatsApp')}</small></button></div>`:''}${S310?'':`<button type="button" class="d256ai" data-go="#ai"><span class="ic">${sv('spark',20)}</span><span class="tx"><b>${t('myKAHI AI Asistan')}</b><small>${t('Sual ver — sənə uyğun bölməni göstərək.')}</small></span>${sv('chev',16)}</button>`}</div>`;}
TI.on('today',v=>{const ch=v.querySelector('section.ti1 .f1ch');const old=v.querySelector('section.ti1 [data-d256]');
 if(!ch){if(old)old.remove();return;}
 const hero=ch.parentElement;if(!hero)return;hero.setAttribute('data-d256hide','');
 if(old&&old.previousElementSibling===hero)return;if(old)old.remove();hero.insertAdjacentHTML('afterend',block());});
const st=document.createElement('style');st.textContent=`[data-d256hide]{display:none!important}
.d256{display:grid;gap:14px;margin:2px 0 14px}.d256g{border-radius:20px;overflow:hidden;background:#E8F1E4;border:1px solid #CFE0C8}
.d256g .ill svg{display:block;width:100%;height:96px}.d256g .d256gi{display:block;width:100%;aspect-ratio:16/9;max-height:180px;object-fit:cover;object-position:50% 50%}.d256g .in{display:grid;gap:8px;padding:14px 16px 16px}.d256g h2{margin:0;font-size:1.25rem;font-weight:700;color:#195435}.d256g p{margin:0;color:#62575B}
.d256g .btn{background:#195435!important;border-color:#195435!important;color:#fff!important;min-height:48px;border-radius:16px}
.d256h{margin:6px 0 0;font-size:1.0625rem;font-weight:700}.d325hd{display:grid;gap:2px;margin-top:6px}.d325hd .d256h{margin:0}.d325hd p{margin:0;font-size:.8125rem;color:#62575B}.d325hl{margin-top:22px;padding-top:18px;border-top:1px solid #E8DFD4}.d256grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.d256t{display:grid;grid-template-rows:96px auto;padding:0;overflow:hidden;border-radius:16px;background:#fff;border:1px solid #E7E1D8;font:inherit;color:var(--ink);text-align:left}
.d256t.d319t{grid-template-rows:124px auto}.d256t.d319t img{height:124px!important}
.d256t img,.d256t .ill svg{width:100%;height:96px;object-fit:cover;object-position:50% 25%;display:block}.d256t .tx{display:grid;gap:2px;padding:10px 12px 12px}.d256t b{font-size:1rem}.d256t small{color:var(--muted,#6b6b6b);font-size:.8125rem}
.d310t{grid-template-rows:auto auto!important;padding:16px 14px 14px!important;gap:12px;align-content:start}
.d310t .tx{padding:0!important}
.d310i{display:grid;place-items:center;width:52px;height:52px;border-radius:16px}
.d310i svg{width:26px;height:26px}
.d310p{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.d310c{display:grid;justify-items:start;align-content:start;gap:6px;padding:14px;border-radius:16px;background:#fff;border:1px solid #E7E1D8;font:inherit;color:var(--ink);text-align:left;cursor:pointer;min-height:44px}
.d310c b{font-size:.9375rem;line-height:1.25}.d310c small{color:var(--muted,#6b6b6b);font-size:.8125rem;line-height:1.35}
.d310k{display:grid;place-items:center;width:40px;height:40px;border-radius:12px;margin-bottom:2px}
.d256ai{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border-radius:16px;background:#E8F1E4;border:1px solid #CFE0C8;font:inherit;color:var(--ink);text-align:left}
html body:not(#_a):not(#_b) #view .d318 .v109e{text-transform:none!important;letter-spacing:.01em!important;font-weight:700!important}
html body:not(#_a):not(#_b) #view .d318{margin:0 0 4px}
html body:not(#_a):not(#_b) #view .d318dc{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;padding:12px 14px;border-radius:16px;background:#fff;border:1px solid #2F7A4E;font:inherit;color:#22191D;text-align:left;cursor:pointer}
html body:not(#_a):not(#_b) #view .d318di{display:inline-flex;align-items:center;justify-content:center;flex:none;width:44px;height:44px;border-radius:12px;background:#E8F1E4;color:#195435}
html body:not(#_a):not(#_b) #view .d318dt{flex:1;min-width:0;display:grid;gap:2px}
html body:not(#_a):not(#_b) #view .d318dt b{font-size:calc(1rem * var(--ts,1));font-weight:700}
html body:not(#_a):not(#_b) #view .d318dt small{font-size:calc(.875rem * var(--ts,1));color:#62575B}
html body:not(#_a):not(#_b) #view .d318dc > svg{flex:none;color:#195435}
.d256ai .ic{color:#195435;display:grid}.d256ai .tx{flex:1;display:grid;gap:2px}.d256ai small{color:#62575B}`;document.head.appendChild(st);

/* V3.1.258: PLANIM (plansız) konsept üslubunda — tünd yaşıl giriş kartı + «Planını necə hazırlamaq istəyirsən?» 3 yol. KAHI sifarişi şərt deyil (§65). ?s258=0 */
if(!/[?&]s258=0\b/.test(QS)){
 const row=(go,ic,ti,d)=>`<button type="button" class="d258r" data-go="${go}"><span class="ic">${sv(ic,20)}</span><span class="tx"><b>${t(ti)}</b><small>${t(d)}</small></span>${sv('chev',16)}</button>`;
 const S306=!/[?&]s306=0\b/.test(QS);
 /* V3.1.318 (sahib 2026-12-07, şəkil): yaşıl «Öz qidalanma yolunu yarat» bloku → Qidalanmadakı «ÖZ PLANINI QUR · Sənə uyğun menyu» foto kartı. ?s318=0 köhnə */
 const S318=!/[?&]s318=0\b/.test(QS);
 const blk=()=>`<div class="d258" data-d258="1"><p class="d258l"><b class="d262h">${t('Hər insan fərqlidir.')}</b>${t('Qidalanma planın da sənin ehtiyacına uyğun olmalıdır.')}</p>
  ${S318?`<section class="d318" aria-label="${t('Sənə uyğun menyu')}"><div class="v109p"><img class="v109bg" src="${IMG('b_salmon_chickpea.webp')}" alt="" loading="lazy"><div class="v109o"></div>
   <div class="v109c"><span class="v109e">${sv('target',16)} ${t('Öz planını qur')}</span><b>${t('Sənə uyğun menyu')}</b><small>${t('Məqsədinə, allergiyana və analizinə görə KAHI menyusu')}</small>
    <ol class="v109f"><li><i>1</i>${t('Planla')}</li><li><i>2</i>${t('Seç')}</li><li><i>3</i>${t('Qapına gəlsin')}</li></ol><div class="v109t"><span>${t('5 sual')}</span><span>${t('pulsuz')}</span><span>~3 ${t('dəq')}</span></div>
    <button class="v109b" data-go="#nutrition-goal">${t('Başla')} ${sv('chev',16)}</button></div></div></section>`:`
  <div class="d258h${S306&&IMG('ls_hero.webp')?' d306c':''}">${S306&&IMG('ls_hero.webp')?`<div class="d306f"><img src="${IMG('ls_hero.webp')}" alt="" loading="lazy"><span class="d306q">${t('Kiçik addımlar — böyük nəticə.')}</span><span class="d306t">${t('Pulsuz')} · ~3 ${t('dəq')}</span></div>
   <div class="d306b"><span class="d306e">${t('Fərdi qidalanma')}</span><h2>${t('Öz qidalanma yolunu yarat')}</h2><p>${t('Məqsədinə uyğun plan — yeməyi özün hazırla və ya KAHI-dan sifariş et.')}</p>`
   :`<span class="ic">${sv('cal',26)}</span><h2>${t('Fərdi qidalanma yolunu yarat')}</h2><p>${t('Məqsədinə və həyat tərzinə uyğun plan. Yeməkləri özün hazırlaya və ya istəsən KAHI-dan sifariş edə bilərsən.')}</p>`}
   ${!S306?'':`<ol class="d306" aria-label="${t('Nəticəyə aparan yol')}">${[['target','Məqsəd','5 sual'],['list','Plan qur','kalori, zülal, su'],['bowl','Süfrə','özün və ya KAHI'],['trend','Nəticə','həftəlik irəliləyiş']].map(([i,a,b],k)=>`<li><span class="n">${sv(i,18)}</span><b>${t(a)}</b><small>${t(b)}</small></li>`).join('')}</ol>`}${S306&&IMG('ls_hero.webp')?'</div>':''}
   ${/[?&]s299=0\b/.test(QS)?`<button type="button" class="d258b" data-go="#nutrition-goal">${t('Fərdi planı qur')}</button>`:''}</div>
  `}
  <h3 class="d256h">${t('Planını necə hazırlamaq istəyirsən?')}</h3>
  <div class="d258l2">${row('#nutrition-goal','user','Planımı özüm qururam','5 sual · ~3 dəq · pulsuz')}${row('#experts','team','Mütəxəssislə plan qururam','Dietoloq və ya həkimlə fərdi yanaşma')}${row('#profile-doctor','list','NutriDoc planım var','Həkimin verdiyi kodla planı qoş')}</div></div>`;
 M.D258={blk};/* V3.1.302: ta297 plansız PLANIM A çərçivəsində bu bloku istifadə edir */
 TI.on('plan',(v,h)=>{if(String(h).split('?')[0]!=='#nutrition-plan')return;const e=v.querySelector('section.cm230e');const old=v.querySelector('[data-d258]');
  if(!e){if(old)old.remove();return;}if(!/Planın hələ yoxdur/.test(e.textContent)&&!e.querySelector('[data-go="#nutrition-goal"]'))return;
  e.setAttribute('data-d256hide','');if(old&&old.previousElementSibling===e)return;if(old)old.remove();e.insertAdjacentHTML('afterend',blk());});
 const s2=document.createElement('style');s2.textContent=`.d258{display:grid;gap:12px;margin:0 0 14px}
.d262h{display:block;font-size:1.375rem;line-height:1.25;color:var(--ink,#1d1d1b);margin-bottom:2px}
#view .d258 .d258b:not(#_a){color:#2F5A3F!important;background:#fff!important;font-weight:700!important}
#view .d258 .d258r .ic:not(#_a){background:#E8F1E4!important;color:#2F5A3F!important}.d258l{margin:-4px 0 2px;color:var(--muted,#666)}
.d258h.d306c{padding:0;gap:0;overflow:hidden;background:#2F5A3F;box-shadow:0 6px 20px rgba(31,61,42,.18)}
.d306f{position:relative;height:150px;overflow:hidden}
.d306f img{display:block;width:100%;height:100%;object-fit:cover;object-position:center 60%}
.d306f::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(31,61,42,0) 35%,rgba(47,90,63,.92) 100%)}
.d306q{position:absolute;left:18px;right:18px;bottom:12px;z-index:1;color:#fff;font-weight:700;font-size:1.0625rem;line-height:1.25;letter-spacing:-.01em;text-shadow:0 1px 6px rgba(0,0,0,.25)}
.d306t{position:absolute;top:12px;right:12px;z-index:1;padding:4px 10px;border-radius:99px;background:rgba(255,255,255,.92);color:#2F5A3F;font-size:.75rem;font-weight:700;line-height:1.3}
.d306b{display:grid;gap:6px;padding:14px 18px 18px}
.d306e{font-size:.6875rem;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#B9D3AC}
.d306b h2{margin:0;font-size:1.25rem;line-height:1.25;font-weight:700;color:#fff;letter-spacing:-.01em}
.d306b p{margin:0;font-size:.9375rem;line-height:1.45;color:#DDEBD3}
.d306{list-style:none;margin:8px 0 0;padding:14px 0 0;border-top:1px solid rgba(221,235,211,.25);display:grid;grid-template-columns:repeat(4,1fr);gap:4px;position:relative}
.d306 li{display:grid;justify-items:center;align-content:start;gap:3px;text-align:center;position:relative;min-width:0}
.d306 li:not(:last-child)::after{content:'';position:absolute;top:19px;left:calc(50% + 24px);right:calc(-50% + 22px);height:2px;border-radius:2px;background:rgba(221,235,211,.45)}
.d306 .n{display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.14);color:#fff;border:1.5px solid rgba(221,235,211,.55)}
.d306 li:last-child .n{background:#DDEBD3;color:#2F5A3F;border-color:#DDEBD3}
.d306 b{font-size:.8125rem;line-height:1.25;color:#fff;font-weight:700;margin-top:4px}
.d306 small{font-size:.6875rem;line-height:1.3;color:#B9D3AC;overflow-wrap:anywhere;max-width:84px}
.d258h{display:grid;gap:8px;padding:18px;border-radius:20px;background:#2F5A3F;color:#fff}.d258h .ic{color:#DDEBD3}.d258h h2{margin:0;font-size:1.25rem;font-weight:700;color:#fff}.d258h p{margin:0;color:#DDEBD3}
.d258b{margin-top:6px;min-height:48px;border-radius:16px;border:0;background:#fff;color:#2F5A3F;font:inherit;font-weight:700}
.d258l2{display:grid;gap:10px}.d258r{display:flex;align-items:center;gap:12px;width:100%;padding:14px;border-radius:16px;background:#fff;border:1px solid var(--line,#E7E1D8);font:inherit;color:var(--ink);text-align:left;min-height:64px}
.d258r .ic{flex:none;width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:#EEF5EA;color:#4F6A1E}.d258r .tx{flex:1;display:grid;gap:2px}.d258r small{color:var(--muted,#666)}
.mn255p .mn255c img,.mn255p .mn255c .ph{width:84px;height:84px}`;document.head.appendChild(s2);}

/* V3.1.259: Mütəxəssislər — «Care Center» (§36, §71–75). Təcili yardım YUXARIDA qalır (yığcam). Təkrarlar (Digər addımlar, 4 plitə, ikinci mütəxəssis siyahısı, 2-ci «Bütün mütəxəssislər») gizlənir (silinmir) →
   «Sağlamlıq xidmətləri» siyahısı; «Etibar» bloku açılan «Tərəfdaşlar, məxfilik və etibar» içinə köçür. ?s259=0 */
if(!/[?&]s259=0\b/.test(QS)){
 const N262c=!/[?&]s262=0\b/.test(QS); /* V3.1.262: başlıq, axtarış, «bilmirsən?» kartı, 4 addım */
 const r=(go,ic,ti,d,cls)=>`<button type="button" class="d258r${cls?' '+cls:''}" data-go="${go}"><span class="ic">${sv(ic,20)}</span><span class="tx"><b>${t(ti)}</b><small>${d}</small></span>${sv('chev',16)}</button>`;
 TI.on('pro',(v,h)=>{if(String(h).split('?')[0]!=='#care')return;const ps=v.querySelector('section.ti4ps');if(!ps)return;
  ['section.v174s','.c62four','.cm232ib','section.c62sec','.ti4all'].forEach(q=>v.querySelectorAll(q).forEach(e=>e.setAttribute('data-d256hide','')));
  v.querySelectorAll('.ti4pl button').forEach(b=>{if(b.textContent.trim()===t('Vaxt seç')&&/nümunə|пример|sample/i.test((b.parentElement||{}).textContent||''))b.textContent=t('Müraciət et');});
  if(N262c){const ld=v.querySelector('p.v115d');if(ld)ld.setAttribute('data-d256hide','');}
  if(N262c){const em=v.querySelector('section.f1em');const sg=v.querySelector('section.ti4sig');
   if(em&&!v.querySelector('.d262l'))em.insertAdjacentHTML('beforebegin',`<div class="d262l" data-d262="1"><p class="d258l"><b class="d262h">${t('Sağlamlıq yolunda tək deyilsən.')}</b>${t('Ehtiyacına uyğun peşəkar dəstək al.')}</p><button type="button" class="d262s" data-go="#experts">${sv('search',18)}<span>${t('Mütəxəssis və ya xidmət axtar')}</span></button></div>`);
   if(sg){const ey=sg.querySelector('.ti-eyebrow');if(ey)ey.setAttribute('data-d256hide','');const hh=sg.querySelector('.ti4h');if(hh)hh.textContent=t('Hansı dəstəyə ehtiyacın var?');
    if(!v.querySelector('.d262c'))sg.insertAdjacentHTML('afterend',`<div class="d258h d262c"><span class="ic">${sv('spark',22)}</span><h2>${t('Hansı mütəxəssisi seçəcəyini bilmirsən?')}</h2><p>${t('Ehtiyacına uyğun mütəxəssisi tapmağa kömək edək.')}</p><button type="button" class="d258b" data-go="#ai">${t('Uyğun mütəxəssisi tap')}</button></div>`);}
   const pl=v.querySelector('section.ti4ps');const ST=[['Mütəxəssisini seç','İxtisası və xidmətləri ilə tanış ol.'],['Görüş planlaşdır','Sənə uyğun vaxtı seç.'],['Fərdi dəstək al','Tövsiyə və qidalanma planı.'],['Planını izlə','myKAHI ilə gündəlik tətbiq et.']];
   if(pl&&!v.querySelector('.d262w'))pl.insertAdjacentHTML('afterend',`<section class="d262w"><h3 class="d256h">${t('Konsultasiya necə işləyir?')}</h3><ol>${ST.map((x,i)=>`<li><i>${i+1}</i><span><b>${t(x[0])}</b><small>${t(x[1])}</small></span></li>`).join('')}</ol></section>`);}
  if(v.querySelector('[data-d259]'))return;
  const ib=v.querySelector('.cm232ib');const it=ib?ib.innerText:'';const st=E2(/hələ yoxdur/.test(it)||!it?t('Hələ müraciət yoxdur'):it.replace(/^\s*(Görüşlərim|Müraciətlərim)\s*/,'').trim().split('\n')[0]);
  ps.insertAdjacentHTML('afterend',`<section class="d259" data-d259="1"><h3 class="d256h">${t('Sağlamlıq xidmətləri')}</h3><div class="d258l2">
   ${r('#care-clinic','store','Klinikalar',E2(t('Tərəfdaş klinika — CitoMed')))}${r('#care-lab','list','Analizlər',E2(t('Laboratoriya və hazırlıq qaydaları')))}${r('#care-ck','check','Müayinə paketləri',E2(t('Profilaktik yoxlamalar')))}${r('#care-inbox','cal','Görüşlərim',st)}
   ${r('#profile-doctor','user','Mütəxəssis kodun var?',E2(t('Həkiminlə və fərdi planınla əlaqələn')),'d259k')}</div>
   <details class="d259tr"><summary>${sv('check',18)} <span>${t('Tərəfdaşlar, məxfilik və etibar')}</span></summary></details></section>`);
  const tr=v.querySelector('section.ti4tr');const d=v.querySelector('.d259tr');if(tr&&d)d.appendChild(tr);});
 const E2=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const s3=document.createElement('style');s3.textContent=`.d259{display:grid;gap:10px;margin:14px 0}
.d262l{display:grid;gap:12px;margin:0 0 12px}.d262s span{font-weight:400;color:var(--muted,#777)}.d262s{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 14px;border-radius:16px;border:1px solid var(--line,#E7E1D8);background:#fff;font:inherit;color:var(--muted,#777);text-align:left}
.d262c{margin:12px 0}#view .d262c .ic:not(#_a){background:transparent!important;color:#DDEBD3!important;width:auto;height:auto}#view .d262c .d258b:not(#_a){color:#2F5A3F!important;background:#fff!important;font-weight:700!important}
.d262w{margin:14px 0}.d262w ol{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:12px}.d262w li{display:flex;gap:12px;align-items:flex-start}.d262w i{flex:none;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#E8F1E4;color:#2F5A3F;font-style:normal;font-weight:700}.d262w li span{display:grid;gap:2px}.d262w small{color:var(--muted,#666)}.d259 .d258r .ic{background:#E7EEF6;color:#2C4F73}.d259k{background:#E7EEF6!important;border-color:#E7EEF6!important}
.d259tr{border-radius:16px;border:1px solid var(--line,#E7E1D8);background:#fff;padding:0 14px}.d259tr summary{display:flex;align-items:center;gap:10px;min-height:52px;cursor:pointer;color:#2C4F73;font-weight:600}
.d259tr section{margin:0 0 12px;box-shadow:none;border:0;padding:0}
section.f1em{padding:12px 14px!important;gap:6px!important}section.f1em span{font-size:.8125rem;line-height:1.35}section.f1em .btn{min-height:40px}`;document.head.appendChild(s3);}
/* V3.1.263: PLANIM addım 5 — «Yeməkləri necə hazırlayacaqsan?» (plan KAHI-dan asılı deyil, §65–66). Seçim ST.profile.prep: self | kahi | both. ?s264=0 (V3.1.266 təsiri də) */
if(!/[?&]s264=0\b/.test(QS)){
 const PREP=[['self','Özüm hazırlayıram','Resept və ərzaq siyahısı ilə'],['kahi','KAHI-dan sifariş edirəm','Hazır öyünlər — səhər, nahar, şam'],['both','Hər ikisi','Bəzi günlər özüm, bəzi günlər KAHI']].filter(x=>x[0]!=='both'||/[?&]s326=0\b/.test(QS)); /* V3.1.327 (sahib: «bu hissəni sil»): «Hər ikisi» seçimi götürüldü */
 const E3=x=>String(x==null?'':x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const box=()=>{const p=(M.ST&&M.ST.profile)||{};const g=(M.GOALS||{})[p.goal];const al=Array.isArray(p.allergies)?p.allergies:[];const cur=p.prep||'';
  return `<section class="card d263" data-d263="1"><b class="h2">${t('Yeməkləri necə hazırlayacaqsan?')}</b><small class="muted">${t('Plan KAHI-dan asılı deyil — istədiyin vaxt dəyişə bilərsən.')}</small>
   <div class="d263p" role="radiogroup">${PREP.map(([k,a,b])=>`<button type="button" role="radio" aria-checked="${cur===k}" data-d263="${k}"><b>${t(a)}</b><small>${t(b)}</small></button>`).join('')}</div></section>`;};
 TI.on('plan',(v,h)=>{if(String(h).split('?')[0]!=='#nutrition-result')return;const fin=v.querySelector('[data-act="finish"]');if(!fin||v.querySelector('[data-d263="1"]'))return;fin.insertAdjacentHTML('beforebegin',box());});
 document.addEventListener('click',e=>{const b=e.target&&e.target.closest&&e.target.closest('[data-d263]:not(section)');if(!b)return;e.preventDefault();e.stopPropagation();
  const p=(M.ST.profile=M.ST.profile||{});p.prep=b.dataset.d263;if(M.save)M.save();b.parentElement.querySelectorAll('button').forEach(x=>x.setAttribute('aria-checked',String(x===b)));},true);
 /* V3.1.266: seçim plan ekranına təsir edir — self: «Resepti aç» əsas, sifariş ikinci; both: hər ikisi bərabər; kahi: dəyişiklik yox */
 const PL={self:'Özüm hazırlayıram',kahi:'KAHI-dan sifariş edirəm',both:'Hər ikisi'};
 TI.on('plan',(v,h)=>{if(String(h).split('?')[0]!=='#nutrition-plan')return;const pr=((M.ST&&M.ST.profile)||{}).prep;if(!pr)return;
  const d0=v.querySelector('button[data-act="seg"]');const sec=d0&&d0.parentElement;
  if(sec&&!v.querySelector('.d266'))sec.insertAdjacentHTML('beforebegin',`<button type="button" class="d266" data-go="#nutrition-result"><span>${t('Hazırlama yolu')}: <b>${t(PL[pr]||'')}</b></span><i>${t('Dəyiş')}</i></button>`);
  if(pr==='kahi')return;
  v.querySelectorAll('button[data-act="buy"]:not([data-d266])').forEach(b=>{b.setAttribute('data-d266','1');const k=b.dataset.k;if(!k)return;
   b.insertAdjacentHTML('beforebegin',`<button type="button" class="btn ${pr==='self'?'l':'o'} sm" data-go="#nutrition-recipe-${E3(String(k).replace(/:/g,'_'))}">${t('Resepti aç')}</button>`);
   if(pr==='self'){b.classList.remove('l');b.classList.add('o');}});});
 const s4=document.createElement('style');s4.textContent=`.d263{display:grid;gap:8px}.d263s{display:grid;grid-template-columns:auto 1fr;gap:4px 12px;margin:0 0 6px}.d263s dt{color:var(--muted,#666)}.d263s dd{margin:0;font-weight:600}
.d263p{display:grid;gap:8px;margin-top:4px}.d263p button{display:grid;gap:2px;text-align:left;padding:12px 14px;border-radius:16px;border:1px solid var(--ti-line,#ddd);background:#fff;font:inherit;color:var(--ink)}
.d266{display:flex;justify-content:space-between;align-items:center;gap:10px;width:100%;min-height:44px;margin:0 0 10px;padding:8px 14px;border-radius:16px;border:1px solid #CFE0C8;background:#F1F6EE;font:inherit;color:var(--ink);text-align:left}.d266 i{font-style:normal;font-weight:700;color:#2F5A3F}
.d263p button small{color:var(--muted,#666)}.d263p button[aria-checked="true"]{border:2px solid #2F5A3F;background:#F1F6EE}`;document.head.appendChild(s4);}
})();
