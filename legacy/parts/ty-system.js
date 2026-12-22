/* MyKAHI V3.1.248 · Tipoqrafiya sistemi (TY) — rem tokenləri, 9 rol, semantik mətn rəngləri, kontrast, böyütmə. Söndürücü: ?s248=0
   Qərarlar H1–H5, H7, H10 (docs/QERARLAR_REYESTRI.md) · audit docs/typography/01 · benchmark 02 §4–§7 · sənədlər docs/typography/03–06, 12, 13.
   ds.js (V3.1.244) qatının DAVAMIDIR: onun --ds-* rəng tokenləri saxlanır, köhnə --fs-* ölçü tokenləri rem-ə keçir, px «snap» söndürülür.
   Rollar (rem × --ts; 1rem = 16 px):
     display 32/700/40 · title-1 26/700/32 · title-2 22/700/28 · title-3 18/600/24 · title-card 16/600/22 ·
     body 16/400/24 · body-s 14/400/20 · label 14/600/20 · caption 12/400/16 · metric-l/m/s (= 26/18/14 + 700/700/600 + tabular-nums).
   Rolu mövcud data-tr atributlarından (V3.1.119 typeset) götürür — markup yenidən yazılmır. Rolsuz qalan mətn JS ilə ən yaxın pilləyə çəkilir.
   Yeni kod üçün siniflər: .ty-display .ty-title-1 .ty-title-2 .ty-title-3 .ty-title-card .ty-body .ty-body-s .ty-label .ty-caption
     .ty-metric-l .ty-metric-m .ty-metric-s .ty-price · rəng: .ty-c-primary … .ty-c-on-brand. JS: MK.TY.html(rol, mətn, {tag,color}).
   Qayda: yalnız müştəri rejimində (sahib rejimi və tünd tema toxunulmur). Mətnə toxunmur (yalnız CSS text-transform:none). */
(function(){'use strict';
const QS=(()=>{let s=location.search||'';try{if(window.parent&&window.parent!==window)s+='&'+(window.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s248=0\b/.test(QS)){window.TY_OFF=true;return;}
const D=document.documentElement;
const M=window.MK||(window.MK={});
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};

/* ═════ 1 · Tokenlər ═════ */
const S329=!/[?&]s329=0\b/.test(QS);
const ROLES={ /* ölçü rem, qalınlıq, sətir (nisbət), hərf arası, --ts tavanı */
/* V3.1.329 (sahib: «başlıqlar qalın və böyük gəlir, kobud görünməsin»): başlıqlar bir pillə yüngül — 700→600, ölçü −2px. ?s329=0 köhnə şkala */
 'display':   S329?[1.75, 600,1.2857,'-.01em',1.15]:[2,    700,1.25,  '-.01em',1.15],
 'title-1':   S329?[1.5,  600,1.25,  '-.01em',1.15]:[1.625,700,1.2308,'-.01em',1.15],
 'title-2':   S329?[1.25, 600,1.3,   '0',     1.25]:[1.375,700,1.2727,'0',     1.25],
 'title-3':   S329?[1.0625,600,1.4118,'0',    0]:[1.125,600,1.3333,'0',     0],
 'title-card':[1,    600,1.375, '0',     0],
 'body':      [1,    400,1.5,   '0',     0],
 'body-s':    [.875, 400,1.4286,'0',     0],
 'label':     [.875, 600,1.4286,'0',     0],
 'caption':   [.75,  400,1.3333,'.01em', 0],
 'metric-l':  [1.625,700,1.2308,'0',     1.15],
 'metric-m':  [1.125,700,1.3333,'0',     0],
 'metric-s':  [.875, 600,1.4286,'0',     0]
};
const SCALE_PX=[12,14,16,18,22,26,32];
const COLOR={ /* semantik mətn rəngləri (05_RENG_VE_KONTRAST.md — nisbətlər ağ/krem fonda) */
 'primary':'#22191D','secondary':'#62575B','tertiary':'#62575B','muted':'#62575B','disabled':'#62575B',
 'inverse':'#FFFFFF','success':'#2E6B3A','warning':'#8A4B00','error':'#B3261E','link':'#A02240','on-brand':'#FFFFFF'};
const BG={'page':'#FAF6EF','surface':'#FFFFFF','surface-2':'#FAF6EF','brand':'#A02240','inverse':'#22191D','disabled':'#F3EDE4',
 'success':'#E8F1E4','warning':'#FFF2DE','error':'#FDECEA','info':'#E7EEF6'};
const INK={today:'#195435',menu:'#8C4222',plan:'#435A19',care:'#2C4F73'}; /* tab rəngləri dəyişmir; kiçik mətn üçün eyni ailənin tünd çaları */
const TABC={today:'#195435',menu:'#A4502A',plan:'#4F6A1E',care:'#2C4F73'};
const SPACE=[4,8,12,16,20,24,32,40,48];

const fsv=(r)=>{const [s,,,,cap]=ROLES[r];return cap?`calc(${s}rem * min(var(--ts,1),${cap}))`:`calc(${s}rem * var(--ts,1))`;};
let rootVars=`--font-family:var(--ds-font,"SFT Schrifted Sans",system-ui,sans-serif);--fw-400:400;--fw-600:600;--fw-700:700;`;
for(const r in ROLES){const [s,w,lh,ls]=ROLES[r];rootVars+=`--fs-${r}:${s}rem;--fw-${r}:${w};--lh-${r}:${lh};--ls-${r}:${ls};`;}
for(const k in COLOR)rootVars+=`--color-text-${k}:${COLOR[k]};`;
for(const k in BG)rootVars+=`--color-bg-${k}:${BG[k]};`;
for(const k in INK)rootVars+=`--ti-${k}-ink:${INK[k]};--ti-${k}:${TABC[k]};`;
for(const n of SPACE)rootVars+=`--space-${n}:${n}px;`;
/* köhnə tokenlər (V3.1.119 + ds.js) → rem: bütün data-tr qaydaları avtomatik rem olur */
const LEGACY=`--fs-t1:1.625rem;--fs-t2:1.125rem;--fs-t3:1rem;--fs-body:1rem;--fs-sec:.875rem;--fs-cap:.75rem;--fs-micro:.75rem;--fs-num:1.125rem;--fs-numxl:1.625rem;
 --ds-t1:1.625rem;--ds-t2:1.375rem;--ds-t3:1rem;--ds-t4:.875rem;--ds-t5:.875rem;--ds-t6:.75rem;--ds-body:1rem;--fw-m:600;--fw-num:700;
 --lh-tight:1.2308;--lh-head:1.3333;--lh-body:1.5;--lh-small:1.4286`;

/* P — ds.js-dən (3 id) və V3.1.119-dan (2 id) güclü; köhnə qatlara toxunmadan üstün gəlir. Tünd tema (dsdk) istisna. */
const P='html.ty248:not(.dsdk) body:not(#_a):not(#_b):not(#_c):not(#_d)';
const PB='html.ty248.tybig:not(.dsdk) body:not(#_a):not(#_b):not(#_c):not(#_d):not(#_e)'; /* böyük mətn rejimi */
const role=(r,extra='')=>{const [,w,lh,ls]=ROLES[r];return `font-size:${fsv(r)}!important;font-weight:${w}!important;line-height:${lh}!important;letter-spacing:${ls}!important;${extra}`;};
const TNUM='font-variant-numeric:tabular-nums lining-nums!important;';

/* data-tr (V3.1.119) → rol */
const MAP={t1:'title-1',t2:'title-3',t3:'title-card',em:'title-card',body:'body',sec:'body-s',lbl:'label',cap:'caption',meta:'caption',
 ey:'label',badge:'caption',micro:'caption',btn:'title-card',btns:'label',btnxs:'caption',num:'metric-m',numxl:'metric-l',nav:'caption',seg:'label'};
const W600=new Set(); /* caption həmişə 400 — nişan fonu, aktiv tab kapsulu fərqi göstərir (ekranda ölçü×qalınlıq ≤ 6–7) */
let css=`
:root.ty248.ty248{${rootVars}}
html.ty248.ty248:not(.dsdk){${LEGACY}}
`;
for(const k in MAP){const r=MAP[k];css+=`${P} [data-tr="${k}"]{${role(r,(W600.has(k)?'font-weight:600!important;':'')+(r.startsWith('metric')?TNUM:''))}}\n`;}
css+=`
/* ═════ 2 · Rol xəritəsi: struktur seçicilər ═════ */
/* başlıq zonası və ekran başlığı */
${P} #view h1[data-tr], ${P} #view .h1[data-tr], ${P} .ds-hd h1{${role('title-1')}}
${P} #view .ds-h1b, ${P} #view .ds-h1b[data-tr]{${role('title-2')}}
/* pəncərə (sheet/modal) başlıqları — bir rol */
${P} :is([aria-modal="true"],[role="dialog"],.sheet,.dt242sh) :is(h1,h2,.h2,b.h2,h3)[data-tr]:not(button *){${role('title-2')}}
${P} :is([aria-modal="true"],[role="dialog"],.sheet,.dt242sh) :is(h1,h2,.h2,b.h2):not([data-tr]){${role('title-2')}}
/* bölmə başlıqları (h2, b.h2, .h33, .ti4h) */
${P} #view :is(h2,b.h2,.h2,.h33,.ti4h):not(.ds-h1b):not(.tim-h)[data-tr]:not([data-tr="num"]):not([data-tr="numxl"]){${role('title-3')}}
${P} #view :is(h3,h4):not([data-tr]){${role('title-card')}}
/* aktiv tab / seqment: 600, passiv: 400 */
${P} #tabs [data-tr="nav"]{font-size:min(calc(.75rem * var(--ts,1)),.9375rem)!important;font-weight:400!important;line-height:1.3333!important;letter-spacing:0!important;white-space:nowrap!important;text-align:center}
${PB} #tabs [data-tr="nav"]{white-space:normal!important;overflow-wrap:anywhere;max-width:100%}
${P} #tabs{padding-left:0!important;padding-right:0!important}
${P} #tabs .tab{padding-left:0!important;padding-right:0!important;min-width:0}
${P} #tabs [aria-current] [data-tr="nav"], ${P} #tabs .on [data-tr="nav"]{font-weight:400!important} /* aktiv tab: kapsul + rəng; qalınlıq dəyişmir (sığma, sakit nav) */
${P} [data-tr="seg"]{font-weight:400!important}
/* qalınlıq balansı (H1: qalın mətn ≤ 30 %): vurğu yalnız ad/dəyər (b, strong) və düymədə; izah, tarix, say — 400 */
${P} [data-tr="em"]:not(b):not(strong):not(h3):not(h4):not(button *):not(.btn *):not(a *){font-weight:400!important;line-height:1.5!important}
${P} [data-tr="lbl"]:not(b):not(strong):not(button *):not(.btn *):not(.chip *):not(label *):not(a *){font-weight:400!important}
${P} [data-tr="meta"]:not(.pill):not(.tag):not(.badge):not(.ti-chip):not(.btn):not(button){font-weight:400!important}
${P} [data-tr="badge"]:not(.pill):not(.tag):not(.badge):not(.ti-chip):not(.chip):not(.st):not(.btn):not(button){font-weight:400!important}
/* eyebrow (köhnə BÖYÜK HƏRFLİ «kicker») → adi registr, body-s 14/400, öz rəngində */
${P} :is([data-tr="ey"],.ey,.ti-eyebrow,.v115e,.v113ey,.v174e,.ql52h:not(b),.c62ale)[data-tr]{${role('body-s')}}
${P} .on>[data-tr="seg"], ${P} [data-tr="seg"].on, ${P} [aria-selected="true"][data-tr="seg"], ${P} [aria-checked="true"][data-tr="seg"], ${P} [aria-pressed="true"][data-tr="seg"]{font-weight:600!important}
/* düymələr: əsas = title-card (16/600), kiçik = label (14/600), mətn düyməsi = label */
${P} .btn:not(.sm):not(.ds-x), ${P} .btn33, ${P} .ds-buy .btn{font-size:${fsv('title-card')}!important;font-weight:600!important;line-height:1.375!important}
${P} .btn.sm:not(.ds-x), ${P} .ds-tool, ${P} .lnk, ${P} .lnk33, ${P} .k34lnk, ${P} .v110lnk2, ${P} .ds-sos{font-size:${fsv('label')}!important;font-weight:600!important;line-height:1.4286!important}
${P} .btn [data-tr], ${P} .btn33 [data-tr], ${P} .lnk [data-tr]{font-size:inherit!important;line-height:inherit!important}
/* çip, nişan, pill */
${P} .chip, ${P} .ti-chip, ${P} .chip [data-tr], ${P} .ti-chip [data-tr]{font-size:${fsv('label')}!important;line-height:1.4286!important}
${P} .chip:not(.on):not([aria-pressed="true"]):not([aria-checked="true"]):not([aria-selected="true"]), ${P} .chip:not(.on) [data-tr]:not(b):not(strong){font-weight:400!important}
${P} .pill, ${P} .tag, ${P} .pill [data-tr], ${P} .tag [data-tr], ${P} .badge{font-size:${fsv('caption')}!important;font-weight:400!important;line-height:1.3333!important}
/* forma sahələri: ≥16 px (iOS fokus zamanı yaxınlaşdırmasın) */
${P} input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), ${P} select, ${P} textarea{font-size:max(1rem, calc(1rem * var(--ts,1)))!important;font-weight:400!important;line-height:1.5!important}
${P} label[data-tr]:not(.chip):not(.btn){${role('label')}}
${P} ::placeholder{color:var(--color-text-muted)!important;opacity:1}
/* qiymət, kkal, makro, vaxt → metric + tabular */
${P} :is(.price,.pf6p,.ow,.tot,.e2big,.k27pz,output,time,.tm,[data-tynum]){${TNUM}}
${P} :is(.e2big,.k27pz)[data-tr]{${role('metric-l',TNUM)}}
${P} .price[data-tr]:not([data-tr="num"]):not([data-tr="numxl"]){font-weight:600!important}

/* ═════ 2b · BÖYÜK HƏRF yox (H7): eyebrow-lar adi registrdə; mətnin özü dəyişmir ═════ */
${P} *{text-transform:none!important}
${P} [data-tr="ey"], ${P} .ey, ${P} .ti-eyebrow, ${P} .v115e, ${P} .v113ey, ${P} .v174e, ${P} .ql52h{letter-spacing:0!important}

/* ═════ 2c · rolsuz mətn (JS: data-tyfs / data-tyfw) ═════ */
${SCALE_PX.map(n=>`${P} [data-tyfs="${n}"]{font-size:calc(${n/16}rem * var(--ts,1))!important;line-height:${n<=12?1.3333:n<=14?1.4286:n<=16?1.5:n<=18?1.3333:1.25}!important}`).join('\n')}
${P} [data-tyfw="400"]{font-weight:400!important}
${P} [data-tyfw="600"]{font-weight:600!important}
${P} [data-tyfw="700"]{font-weight:700!important}

/* ═════ 3 · Kontrast (audit §5.1) — semantik tokenlərlə ═════ */
/* LançBox seqmenti: aktiv (crimson) seqmentdə alt yazı fonla eyni idi (≈1:1) */
${P} :is(.on,[aria-pressed="true"],[aria-selected="true"],[aria-checked="true"],[aria-current]) .s235bx{color:inherit!important;opacity:1!important}
${P} .s235bx{color:var(--color-text-secondary)}
/* ox «→» crimson düymədə crimson idi (1:1) */
${P} :is(.btn,.btn33,button,a) .ar33{color:inherit!important}
/* #qp «Hazır paketi sına» tünd fonda (2,33) */
${P} #view .v144s, ${P} #view .v144s *{color:#F3D9A4!important}
${P} #view button.lnk.v144s, ${P} #view button.lnk.v144s *{color:#F8E7EA!important}
/* opacity ilə boz mətn yox (02 §5) */
${P} .s232pd{opacity:1!important;color:var(--color-text-secondary)!important}
${P} .f0pq{opacity:1!important;color:var(--color-text-warning)!important}
${P} .k222s{opacity:1!important;color:var(--color-text-secondary)!important}
/* JS təhlükəsizlik toru (data-tyc): eyni rəng ailəsinin tünd çaları və ya semantik token */
${P} [data-tyc="secondary"]{color:var(--color-text-secondary)!important;opacity:1!important}
${P} [data-tyc="primary"]{color:var(--color-text-primary)!important;opacity:1!important}
${P} [data-tyc="inverse"]{color:var(--color-text-inverse)!important;opacity:1!important}
${Object.keys(INK).map(k=>`${P} [data-tyc="${k}"]{color:var(--ti-${k}-ink)!important;opacity:1!important}`).join('\n')}
/* söndürülmüş düymə: mətn ≥ 3:1 (opacity yox, öz tokeni) */
${P} :is(.btn,.btn33,button.chip,button.lnk):is([disabled],[aria-disabled="true"],.cm231off):not(.ds-sos){opacity:1!important;filter:none!important;background:var(--color-bg-disabled)!important;background-image:none!important;color:var(--color-text-disabled)!important;box-shadow:inset 0 0 0 1px #D9D0C8!important;border-color:#D9D0C8!important}
${P} :is(.btn,.btn33,button.chip,button.lnk):is([disabled],[aria-disabled="true"],.cm231off) *{color:inherit!important}

/* ═════ 4 · Böyütmə və responsiv ═════ */
${P} #view :is(p,small,span,b,strong,li,h1,h2,h3,label,.lead,.muted,a){overflow-wrap:break-word}
${P} #view :is(h1,h2,h3,p,.lead){min-width:0;max-width:100%}
/* #care lead (ti-care.js) — sabit enli sətir */
${P} #view .ti-hero :is(p,.ti-lead,small), ${P} #view .ti4sig :is(p,small){white-space:normal!important;max-width:100%!important;overflow-wrap:anywhere}
/* başlıq zonası: dar ekranda sağ qrup sıxılır, başlıq sətrə keçir */
${P} .ds-hd h1{overflow-wrap:break-word}
${P} #view .v173h{grid-template-columns:minmax(0,1fr)!important}
/* başlıq zonası: sığmırsa ikonlar YUXARI sətrə keçir (wrap-reverse), başlıq altda tam enində — kəsilmə və üfüqi sürüşmə yox */
${P} .ds-hd{flex-wrap:wrap-reverse!important;row-gap:4px}
${P} .ds-hd > :first-child{flex:1 1 auto!important;min-width:auto!important}
${P} .ds-hd > :is(.ds-rg,.g196,.rg196){margin-left:auto}
@media (max-width:359px){${P} header.top50 .v147w{zoom:.8;margin-right:6px!important}${P} header.top50 .rg196{gap:6px!important}${P} #tabs .tab{margin-left:0!important;margin-right:0!important}}
/* yemək səhifəsi pill-ləri sətrə keçsin */
${P} #view :is(.pills,.f0pills,.tags){flex-wrap:wrap}
/* böyük mətn (--ts ≥ 1,3 və ya root ≥ 130 %): 2 sütun → 1, 3–4 sütun → 2 */
${P} [data-ty1col]{grid-template-columns:minmax(0,1fr)!important}
${P} [data-ty2col]{grid-template-columns:repeat(2,minmax(0,1fr))!important}
${PB} #view .btn{white-space:normal!important;height:auto!important;padding-top:10px!important;padding-bottom:10px!important}
${PB} #view .row.sp{flex-wrap:wrap;row-gap:4px}
/* QA: Planım öyün sətri 320 px və böyük mətndə — «Plan: 447 ×1,15 · KAHI 389 kkal» kəsilmir, «Yedim»/«Yeməyi dəyiş» sətrə keçir; Bu gün ritmində uzun yemək adı */
${P} #view .chips:not([class*="days"]) > *{max-width:100%;min-width:0} /* QA: 320 px — «Onlayn konsultasiya · video zəng · 30 dəq» çipi ekrandan çıxırdı */ ${P} #view small.f0por{white-space:normal!important;overflow:visible!important;text-overflow:clip!important} ${P} #view .meal .hd{flex-wrap:wrap;row-gap:4px} ${P} #view .macts .btn{white-space:normal!important;height:auto!important} ${P} #view button.plan .ds{overflow-wrap:anywhere}
${PB} #view :is(.li,.i18row){flex-wrap:wrap;row-gap:8px} ${PB} #view :is(.chips,.f0pills) > *, ${PB} #view .chip{max-width:100%;white-space:normal!important} /* QA: 320 px + root 160 % — dil seçimi, say (− +), gün çipləri ekrandan çıxmasın */
/* QA: başlıq ikonlarının altındakı «Köməkçi», «Profil» yazısı (::after) 11 px idi, RU-da 9,5 px + kəsilmə — caption 12 px, «Mətn ölçüsü» və root ilə böyüyür (tavan 14 px, qonşu ikonla üst-üstə düşməsin) */
${P} :is(.ai196,.av196)::after{font-size:min(calc(.75rem * var(--ts,1)),14px)!important;font-weight:400!important;color:var(--color-text-secondary)!important;max-width:none!important;text-overflow:clip!important;letter-spacing:0!important} /* QA: böyük mətndə «ad + nişan» sətri ekrandan çıxmasın (yemək səhifəsi, root 160 %) */

/* ═════ 5 · Boşluq (4 pt) ═════ */
${P} #view{padding-left:var(--space-16)!important;padding-right:var(--space-16)!important}
${P} #view .card.li, ${P} #view .card.f1em{padding-left:var(--space-16)!important;padding-right:var(--space-16)!important}
${P} #view :is(h1,h2,.h2)[data-tr] + :is(p,small,.lead,.muted,.sub){margin-top:var(--space-4)!important}
${P} #view :is(p,small,.lead,.muted)[data-tr] + :is(.btn,.btn33){margin-top:var(--space-16)!important}
${P} #view section > :is(h2,b.h2,.h2)[data-tr="t2"]:first-child{margin-bottom:var(--space-12)}

/* ═════ 6 · Komponent sinifləri (yeni ekranlar üçün) ═════ */
${Object.keys(ROLES).map(r=>`.ty-${r}{font-family:var(--font-family);${role(r,r.startsWith('metric')?TNUM:'')}}`).join('\n')}
.ty-price{font-family:var(--font-family);${role('metric-m',TNUM)}}
.ty-tnum{${TNUM}}
${Object.keys(COLOR).map(k=>`.ty-c-${k}{color:var(--color-text-${k})!important}`).join('\n')}
${Object.keys(INK).map(k=>`.ty-c-${k}{color:var(--ti-${k}-ink)!important}`).join('\n')}
`;

/* ═════ <style> ═════ (ds.js öz stilini sonda saxlayır — biz spesifikliklə qalib gəlirik, «sonuncu ol» yarışına girmirik) */
let st=null;
function style(){if(!st){st=document.createElement('style');st.id='ty248css';st.textContent=css;}if(!st.isConnected)document.head.appendChild(st);}

/* ═════ rejim ═════ */
/* V3.1.522 PK11: qat sahib rejimində də işləyir (sahib/investor/dietoloq panelləri — 12 px, 400/600/700, rem); ?s522=0 → köhnə (sahib kənarda) */
const S522=!/[?&]s522=0\b/.test(QS);
function mode(){const on=S522||!owner();D.classList.toggle('ty248',on);return on;}
function tsv(){return parseFloat(getComputedStyle(D).getPropertyValue('--ts'))||1;}
function rootPx(){return parseFloat(getComputedStyle(D).fontSize)||16;}
function big(){const b=tsv()>=1.3||rootPx()>=20.8;D.classList.toggle('tybig',b);return b;}

/* ═════ rolsuz mətn → ən yaxın pillə; icazəsiz qalınlıq → 400/600/700 ═════ */
const MAPPED=new Set(Object.keys(MAP));
const nearest=px=>{let b=SCALE_PX[0],bd=1e9;for(const s of SCALE_PX){const d=Math.abs(s-px);if(d<bd-0.01||(Math.abs(d-bd)<0.01&&s>b)){bd=d;b=s;}}return b;};
const hasText=e=>{for(const n of e.childNodes)if(n.nodeType===3&&/[\p{L}\p{N}]/u.test(n.textContent))return true;return false;};
const NUMRX=/\d/;const UNITRX=/(₼|kkal|kcal|\bkq\b|\bq\b|\bml\b|%|\d:\d\d|×\s?\d|\bdəq\b|\bgün\b)/;
function normalize(root){if(!root)return;const ts=tsv();
 for(const e of root.querySelectorAll('*')){
  if(e.closest('svg,.lg50,script,style')||!hasText(e))continue;
  const cs=getComputedStyle(e);const fs=parseFloat(cs.fontSize);if(!fs||fs<1)continue;
  const tr=e.dataset.tr;
  if(!(tr&&MAPPED.has(tr))&&!e.dataset.tyfs){
   const p=e.parentElement;const pf=p?parseFloat(getComputedStyle(p).fontSize):0;
   const inh=p&&Math.abs(pf-fs)<0.05&&(p.dataset.tyfs||(p.dataset.tr&&MAPPED.has(p.dataset.tr))||p.closest('[data-tyfs],[data-tr]'));
   if(!inh){e.dataset.tyfs=String(nearest(fs/ts));}
  }
  const fw=parseInt(cs.fontWeight);
  if(fw!==400&&fw!==600&&fw!==700){e.dataset.tyfw=fw<500?'400':fw>650?'700':(e.closest('button,a,[role="button"],.chip,.pill,.tag,label,summary,b,strong,h1,h2,h3,h4')?'600':'400');}
  if(!e.dataset.tynum){let t='';for(const n of e.childNodes)if(n.nodeType===3)t+=n.textContent;if(NUMRX.test(t)&&UNITRX.test(t))e.dataset.tynum='1';}
 }}

/* ═════ kontrast toru ═════ */
const parse=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return null;return [+m[0],+m[1],+m[2],m.length>3?+m[3]:1];};
const lin=v=>{v/=255;return v<=0.03928?v/12.92:Math.pow((v+0.055)/1.055,2.4);};
const Lm=c=>0.2126*lin(c[0])+0.7152*lin(c[1])+0.0722*lin(c[2]);
const blend=(f,b,a)=>[f[0]*a+b[0]*(1-a),f[1]*a+b[1]*(1-a),f[2]*a+b[2]*(1-a)];
const hex2=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const ratio=(a,b)=>{const x=Lm(a),y=Lm(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
function ctx(el){let layers=[],img=false,op=1,anim=false;
 for(let e=el;e&&e.nodeType===1;e=e.parentElement){const cs=getComputedStyle(e);op*=parseFloat(cs.opacity);
  if(!anim&&e.getAnimations&&e.getAnimations().some(a=>a.playState==='running'))anim=true;
  if(cs.backgroundImage&&cs.backgroundImage!=='none'&&!/^url\("data:image\/svg/.test(cs.backgroundImage))img=true;
  const c=parse(cs.backgroundColor);if(c&&c[3]>0){layers.push(c);if(c[3]>=.99)break;}
  if(e.tagName==='IMG'||e.tagName==='VIDEO')img=true;}
 let bg=[255,255,255];for(let i=layers.length-1;i>=0;i--)bg=blend(layers[i],bg,layers[i][3]);return {bg,img,op,anim};}
function tabOf(rgb){for(const k in TABC){const t=hex2(TABC[k]);if(Math.abs(t[0]-rgb[0])+Math.abs(t[1]-rgb[1])+Math.abs(t[2]-rgb[2])<24)return k;}return '';}
let lt=0;function later(){if(!lt)lt=setTimeout(()=>{lt=0;sched();},700);}
function contrast(root){if(!root)return;
 for(const e of root.querySelectorAll('*')){
  if(e.dataset.tyc||e.closest('svg,.lg50,[disabled],[aria-disabled="true"],.cm231off')||!hasText(e))continue;
  const r=e.getBoundingClientRect();if(r.width<=1||r.height<=1)continue;
  const cs=getComputedStyle(e);if(cs.visibility==='hidden')continue;
  const c=ctx(e);if(c.anim){later();continue;} /* görünmə animasiyası (opacity) bitməyib — sonra yoxla */
  if(c.img||c.op<=0.05)continue;
  const fg=parse(cs.color);if(!fg)continue;
  const eff=blend(fg,c.bg,fg[3]*c.op);const fs=parseFloat(cs.fontSize),fw=parseInt(cs.fontWeight);
  const need=(fs>=24||(fs>=18.66&&fw>=700))?3:4.5;if(ratio(eff,c.bg)>=need)continue;
  const dark=Lm(c.bg)<0.18;let pick='';
  if(dark)pick='inverse';
  else{const tk=tabOf(fg);const cand=[];if(tk)cand.push([tk,INK[tk]]);cand.push(['secondary',COLOR.secondary],['primary',COLOR.primary]);
   for(const [k,h] of cand){if(ratio(blend(hex2(h),c.bg,c.op),c.bg)>=need){pick=k;break;}}
   if(!pick)pick='primary';}
  e.dataset.tyc=pick;}}

/* ═════ böyük mətndə şəbəkə: 2 sütun → 1 ═════ */
function grids(root){if(!root)return;const on=big();
 root.querySelectorAll('[data-ty1col],[data-ty2col]').forEach(g=>{if(!on){g.removeAttribute('data-ty1col');g.removeAttribute('data-ty2col');}});
 if(!on)return;
 for(const g of root.querySelectorAll('*')){if(g.dataset.ty1col||g.dataset.ty2col)continue;const cs=getComputedStyle(g);if(cs.display!=='grid'&&cs.display!=='inline-grid')continue;
  if(g.closest('#tabs,svg'))continue;const cols=cs.gridTemplateColumns.split(' ').filter(Boolean).length;if(cols<2)continue;
  const w=g.getBoundingClientRect().width;if(!w||!g.textContent.trim())continue;const per=w/cols;
  if(per>=180)continue; /* kifayət qədər enli sütun */
  if(cols===2)g.dataset.ty1col='1';else if(cols<=4&&w/2>=120)g.dataset.ty2col='1';}}

/* ═════ dövr ═════ */
let q=0;
function roots(){return [document.getElementById('view'),document.getElementById('tabs'),...document.querySelectorAll('[aria-modal="true"],[role="dialog"],.sheet,.dt242sh,.ds-buy,.toast,#toast,header.top50')].filter(Boolean);}
function run(){q=0;style();if(!mode())return;
 const rs=roots();
 try{rs.forEach(normalize);}catch(e){console.error('ty248 normalize',e);}
 try{grids(document.getElementById('view'));}catch(e){console.error('ty248 grids',e);}
 try{rs.forEach(contrast);}catch(e){console.error('ty248 contrast',e);}}
function sched(){if(q)return;q=setTimeout(run,90);} /* rAF fon iframe-də dayanır */
function start(){style();mode();big();
 /* ds.js-in px «snap»-ı əvəzinə rem rolları: əvvəl qoyulmuş inline ölçüləri götür */
 document.querySelectorAll('[data-dsfs]').forEach(e=>{e.style.removeProperty('font-size');e.removeAttribute('data-dsfs');});
 new MutationObserver(recs=>{for(const r of recs){const n=r.target;if(n===document.head)continue;if(r.type==='attributes'){if(n===D){sched();return;}continue;}sched();return;}})
  .observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['style']});
 window.addEventListener('hashchange',sched);window.addEventListener('resize',sched);window.addEventListener('storage',sched);
 sched();}

/* ═════ JS köməkçi (yeni kod üçün) ═════ */
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TAG={'display':'p','title-1':'h1','title-2':'h2','title-3':'h2','title-card':'h3','body':'p','body-s':'p','label':'span','caption':'small','metric-l':'b','metric-m':'b','metric-s':'b'};
M.TY={on:true,v:'3.1.248',roles:ROLES,scale:SCALE_PX,color:COLOR,bg:BG,ink:INK,space:SPACE,refresh:sched,
 cls:(r,c)=>'ty-'+r+(c?' ty-c-'+c:''),
 html:(r,txt,o={})=>{const tg=o.tag||TAG[r]||'span';return `<${tg} class="ty-${r}${o.color?' ty-c-'+o.color:''}">${o.raw?txt:E(txt)}</${tg}>`;}};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
