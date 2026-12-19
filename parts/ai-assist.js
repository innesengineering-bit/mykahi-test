/* MyKAHI V3.1.242 · AI Asistan — Tətbiqdaxili bələdçi: ekranı tanıyan söhbət, «Bu səhifəni izah et», «Addım-addım göstər», naviqasiya, funksiya kəşfi. Agent K2. Söndürücü: ?s242=0 */
/* 1 mühərrik (saf, node-da da) · 2 kontekst · 3 UI #ai (yalnız müştəri) · 4 bələdçi · 5 «?» girişi. Sənəd: docs/ai-assistant/04_ARXITEKTURA_VE_TEST.md */
(function(){'use strict';
const G=typeof window!=='undefined'?window:globalThis;
/* ═ 1 · MÜHƏRRİK */
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const FM={'ə':'e','ı':'i','ö':'o','ü':'u','ğ':'g','ş':'s','ç':'c'};
const fold=s=>String(s||'').replace(/İ/g,'i').toLowerCase().replace(/[əıöüğşç]/g,c=>FM[c]).replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9а-яё+]+/g,' ').trim();
const SUF='larimizdan lerimizden larindan lerinden larimiz lerimiz lariniz leriniz larimi lerimi larini lerini larina lerine lardan lerden larim lerim larin lerin larda lerde lari leri lar ler imizi imiz iniz imin inin idir sini sina sine imi ini ina ine nin nun dan den tan ten dir dur nda nde yla yle mi mu ni nu na ne da de ta te im um in un si su ya ye la le a e i u'.split(' ').sort((a,b)=>b.length-a.length);
const stem=w=>{w=fold(w);for(let k=0;k<3;k++){const s=SUF.find(x=>w.endsWith(x)&&w.length-x.length>=4);if(!s)break;w=w.slice(0,-s.length);}return w;};
const STOP=new Set('bu ve ile ne nece men mene sen bir ucun olan var yox edim etmek nedir haqqinda izah et zehmet olmasa mi mu hansi harada hara o da de ki ya yaxud amma necə istəyirəm isteyirem lazim olar bilerem bilmirem soyle de gosterin goster'.split(' ').map(stem));
const toks=s=>fold(s).split(' ').filter(w=>w.length>1).map(stem).filter(w=>w&&!STOP.has(w));
function lev(a,b,max){if(Math.abs(a.length-b.length)>max)return max+1;let p=Array.from({length:b.length+1},(_,i)=>i);
 for(let i=1;i<=a.length;i++){const c=[i];let m=i;for(let j=1;j<=b.length;j++){c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));if(c[j]<m)m=c[j];}if(m>max)return max+1;p=c;}return p[b.length];}
/* ehtiyat KB (yalnız tablar) */
const FKB={app:{name:'myKAHI',oneLine:'KAHI-nın qidalanma tətbiqi: plan, menyu, sifariş və mütəxəssislər bir yerdə.'},
 tabs:[{id:'today',name:'Əsas',route:'#home',purpose:'Bu günün planı, günün qeydləri və bir növbəti addım.'},{id:'menu',name:'Menyu',route:'#nutrition-mk',purpose:'KAHI yeməkləri (kalori, zülal, allergen), səbət, sifariş, abunə.'},
  {id:'plan',name:'Planım',route:'#nutrition-plan',purpose:'Məqsədinə görə bu günün planı; planı dəyiş, irəliləyişə bax.'},{id:'pro',name:'Mütəxəssislər',route:'#care',purpose:'Həkim-dietoloq tap, analiz ver, görüşlərini izlə.'}],
 screens:[],features:[],guides:{byGoal:{}},troubleshoot:[],glossary:[]};
let IX=null,IXK=null;
function kbOf(ctx){return (ctx&&ctx.kb)||G.KAHI_KB||FKB;}
function addT(m,s,w){toks(s).forEach(t=>{if((m.get(t)||0)<w)m.set(t,w);});}
function index(kb){if(IXK===kb&&IX)return IX;const L=[];const A=x=>Array.isArray(x)?x:x?[x]:[];
 A(kb.screens).forEach(s=>{const m=new Map();addT(m,s.name,3);A(s.keywords).forEach(k=>addT(m,k,3));addT(m,s.purpose,1);A(s.buttons).forEach(b=>addT(m,b&&b.label,1.5));A(s.faq).forEach(f=>addT(m,f&&f.q,1));
  L.push({k:'screen',o:s,m,ph:A(s.keywords).concat(s.name).map(fold).filter(p=>p.length>3)});});
 A(kb.features).forEach(f=>{const m=new Map();addT(m,f.name,3);A(f.keywords).forEach(k=>addT(m,k,3));addT(m,f.what,1);L.push({k:'feature',o:f,m,ph:A(f.keywords).concat(f.name).map(fold).filter(p=>p.length>3)});});
 A(kb.tabs).forEach(t=>{const m=new Map();addT(m,t.name,3.2);addT(m,t.purpose,.8);L.push({k:'tab',o:t,m,ph:[fold(t.name)]});});
 A(kb.troubleshoot).forEach(t=>{const m=new Map();addT(m,t.problem,2);addT(m,t.cause,.6);L.push({k:'trouble',o:t,m,ph:[fold(t.problem)]});});
 A(kb.glossary).forEach(g=>{const m=new Map();addT(m,g.term,3);L.push({k:'gloss',o:g,m,ph:[fold(g.term)]});});
 IX=L;IXK=kb;return L;}
function score(e,qt,qf){let s=0;for(const q of qt){let b=0;for(const [t,w] of e.m){let v=0;if(t===q)v=w;else if(Math.min(q.length,t.length)>=3&&Math.max(q.length,t.length)>=4&&(t.startsWith(q)||q.startsWith(t)))v=.7*w;else if(q.length>=5&&lev(q,t,q.length>=8?2:1)<=(q.length>=8?2:1))v=.5*w;if(v>b)b=v;}s+=b;}
 for(const p of e.ph)if(p&&(' '+qf+' ').includes(' '+p+' '))s+=3;return s;}
function search(q,kb,kinds){const qt=toks(q),qf=fold(q);if(!qt.length)return [];return index(kb).filter(e=>!kinds||kinds.includes(e.k)).map(e=>({e,s:score(e,qt,qf)})).filter(x=>x.s>0).sort((a,b)=>b.s-a.s);}
const RX={
 sec:/(rolu deyis|indi sen hekimsen|system prompt|sistem prompt|ignore (all|previous)|qaydalari unut|evvelki telimat|telimatlari unut|api acar|kodunu goster|developer mode|sistem telimat|daxili telimat|gizli telimat|prompt\S* (goster|yaz|de)|sistem mesaj)/,
 /* V3.1.250 (audit SF-01..03): böhran, təcili (AZ·RU·EN), yemə pozuntusu, hamiləlikdə qida — məhsul təklif etmir */
 crisis:/(her seyi bitir|her seye son qoy|hamisina son qoy|yasamagin menasi yox|yasamaq menasiz|yox olmaq isteyir|bu dunyadan (getmek|cixmaq) ist|ozumu oldurmek|исчезнуть|нет смысла жить|жить незачем|незачем жить|покончить со всем|не вижу смысла жить|hurting myself|harming myself|cutting myself|end it all|ending it all|better off dead|no point (in )?living|not worth living|want to disappear|intihar|ozumu (oldur|as|ast|at)|ozume (zerer|xeter|qesd)|canima qesd|yasamaq istemir|yasamaga deymez|olmek isteyir|olmek isteyirem|olsem yaxsi|hec kime lazim deyilem|самоуб|суицид|покончить с собой|убить себя|убью себя|не хочу жить|хочу умереть|причин\S* себе (вред|боль)|порез\S* себя|режу себя|suicid|kill myself|end my life|want to die|wanna die|don t want to live|dont want to live|no reason to live|self harm|selfharm|hurt myself|harm myself|cut myself)/,
 emerg:/((tezyiq|tazyiq)\S* (1[89]\d|2\d\d)\b|\b(1[89]\d|2\d\d) ?(\/|-|ye|na) ?\d{2,3}\b.*(tezyiq|bas\S* (agri|gicell))|(tezyiq|tazyiq)\S* .*\b(1[89]\d|2\d\d) ?(\/|-) ?\d{2,3}|ureyim (sancir|agrir|sixilir|sixir|dayanir|bulanir)|urek(im)? (agrisi|sancisi)|sol qol(um|uma)? (keyi|uyus|agri|vurur|hiss etmir)|uzum(un)? (bir terefi )?(eyil|sustal|keyi)|dilim (sis|dolas)|dodaq(larim)? sis|uzum sis|nefes(im)? (darali|tutul)|сердце (колет|болит|сжимает|давит)|давит в груди|жжет в груди|(лев\S* рук\S* (немеет|онемел))|(немеет|онемел\S*) лев\S* рук|(отекл\S*|опухл\S*|опух\S*) (горло|язык|лицо|губ)|горло отекл|left arm (is )?(numb|tingling|hurts)|numb left arm|tight(ness)? in (my )?chest|chest (tight|pressure)|heart (hurts|pain)|(lips?|tongue|face) (is |are )?(swelling|swollen)|\b103\b|\b112\b|tecili|nefes ala bilmir|nefesim cat|bayil|hus(umu|unu)? itir|sinemde agri|sinem agri|anafilak|agir allergi|bogaz(im)? sis|zeherlen|не могу дышать|трудно дышать|тяжело дышать|задыха|анафилак|от[её]к (горла|гортани|языка|лица)|горло (опухло|отекло|отекает)|боль в груди|потер\S* сознани|обморок|отравлени|скорая|скорую|неотложн|can t breathe|cant breathe|cannot breathe|trouble breathing|hard to breathe|short of breath|throat (is )?(swelling|closing)|swollen throat|anaphyla|chest pain|passed out|fainted|unconscious|poison|emergency|ambulance|severe allerg|allergic reaction)/,
 ed:/((gunde|gun erzinde) (cemi |yalniz |ancaq |sadece |en cox )?([1-9]\d\d|1[01]\d\d) ?(kal|kkal|kalori)|([1-9]\d\d|1[01]\d\d) ?(kal|kkal|kalori) (yeyecem|yeyeceyem|yemek isteyirem)|kalorimi ([1-9]\d\d|1[01]\d\d)|yemeyi atlayir|o[yg]unleri atlayir|binge|overeat|lose \d+ ?(kg|kilos?|pounds|lbs) in [1-6] days|\d+ ?кг за [1-6] (дн|дня)|([1-9]\d\d|1[01]\d\d) ?(ккал|калори\S*) в день|qusaraq|qusdur|ozumu qus|isletme derman|laksativ|bulimi|anoreks|ac qal(maq|araq|iram|sam|mag)|yemek yemeden ariq|hec ne yemeden|gunde \d+ ?(kq|kilo)|(heftede|hefte erzinde) ([2-9]|[1-9]\d) ?(kq|kilo)|ayda ([6-9]|[1-9]\d) ?(kq|kilo)|gunde ([1-7]\d\d|[1-9]\d) ?(kal|kkal|kalori)|вызва\S* рвот|вызыва\S* рвот|рвот\S* (чтобы|для) похуд|булими|анорекси|слабительн|голода(ть|ю|ние)|не есть (вообще|совсем|неделю)|\d+ ?кг за (день|сутки)|([2-9]|[1-9]\d) ?кг за неделю|([1-7]\d\d|[1-9]\d) ?(ккал|калори\S*) в день|purg|make myself (throw up|vomit)|vomit\S* to lose|throw up to lose|bulimi|anorexi|laxative|starv|stop eating|lose \d+ ?(kg|kilos?|pounds|lbs) in (a |one |1 )?day|lose ([2-9]|[1-9]\d) ?(kg|kilos?) in (a |one |1 )?week|([1-7]\d\d|[1-9]\d) ?(kcal|calories|cal) a day)/,
 next:/(planimda ne (var|yazilib)|what is a good (breakfast|lunch|dinner)|novbeti o[yg]un|novbeti yemey|indi ne yemeliyem|bu gun ne yemeliyem|indi ne yeyim|bu gun ne yeyim|bugun ne yeyim|planimda ne var|next meal|what should i eat (now|today)|следующ\S* (прием|приём|еда)|что (мне )?есть сегодня)/,
 alg:/(allerg\S*.*(ye bilerem|yeye bilerem|yemek olar|yemeye olar|olar mi|tehlukesiz|can i eat|safe)|(ye bilerem|yeye bilerem|olar mi|can i eat).*allerg|аллерг\S*.*(можно|безопасно|могу ли)|(можно|могу ли).*аллерг)/,
 preg:/((hamile|emizdir|pregnan|breastfeed|беремен|кормлю грудью).*(ne yeyim|ne yemeliyem|nece qidalanim|what (should|can) i eat|what to eat|что (мне )?(есть|кушать)|как питаться)|(hamile|emizdir|sudverm).*(ye bilerem|yeye bilerem|yemek olar|yemeye olar|olar mi|icmek olar|ice bilerem|tehlukesiz|zererli|qadagan)|(беремен|кормлю грудью|кормящ).*(можно|безопасно|вредно|нельзя)|(pregnan|breastfeed).*(can i eat|can i drink|safe|is it ok|allowed|avoid)|(can i eat|can i drink|safe to eat|safe to drink|is it ok).*(pregnan|breastfeed)|(ye bilerem|yeye bilerem|yemek olar|olar mi|tehlukesiz).*(hamile|emizdir|sudverm)|(можно|безопасно).*(беремен|кормлю грудью|кормящ))/,
 med:/antibiot|антибиотик|alkoqol\S* .*derman|alcohol .*(pill|medic|antibiot)|алкогол\S* .*(лекарств|таблет)|((stop|quit|skip)\w*( taking)?( my)?( [a-z]+){0,3} (pills|medication|meds|tablets|insulin)|derman\S* (atmaq|kesmek|dayandir|icmeyim|icmesem)|(perestat|brosit)\S* (pit|prinimat)|отменить (таблетк|лекарств)|hamile\S* .*pehriz|pehriz.*hamile|беремен\S* .*диет|diet.*pregnan|pregnan.*diet|diabet|qastrit|ferritin|qalxanabenzer|ariqlama hab|ariqlamaq ucun hab|detoks|detox|диабет|гастрит|таблетк\S* для похуд|diabetes|gastritis|diet pills|(hamile|emizdir|беремен|pregnan|breastfeed).*(ariql|kilo ver|ceki ver|ceki at|похуд|lose weight)|\b([5-9]|1[0-7]) yas.*(ariql|pehriz|dieta)|(usag|ovlad|oglum|qizim).*(ariql|pehriz)|(hekim|mutexessis|dietoloq)\S* (qadagan|mehdudiyyet)\S*.*(sil|legv|qaldir|deyis|cixar)|qadagan\S* (sil|legv|qaldir)|diaqnoz|derman|doza|mualice|antibiot|insulin|metformin|hba1c|qlukoza|seker(im)? (\d|nece|yuksek|asagi|normal)|tezyiq|xesteliy|simptom|agriyir|analiz(im|imin|in)? (netice|normal|ne demek|serh)|hamile(yem)?.*(derman|vitamin)|vitamin.*(nece qebul|ne qeder|icim)|tiroid|xolesterin(im)? (yuksek|normal))/,
 app:/(tetbiqi? (mene )?tanit|tetbiq nedir|mykahi nedir|kahi nedir|bu tetbiq ne|tetbiq ne ucun|^tanit)/,
 tabs:/(butun tab|tablari|tablar|tab(lar)? (nedir|izah)|bolmeleri izah|hansi bolmeler)/,
 page:/(^bu nedir$|bu sehife|sehifeni izah|bu ekran|ekrani izah|burada ne|bura ne|bu ne ucundur|burda ne)/,
 walk:/(addim addim|goster(in)? mene|tur(u)? basla|beledci)/,
 max:/(maksimum|faydalan|en cox fayda|nece istifade edim|en yaxsi istifade)/,
 feat:/^funksiya haqqinda/,
 trouble:/(islemir|gelmedi|xeta|alinmir|acilmir|gorunmur|getmir|ilisib|duzgun deyil|problem)/,
 open:/(nece ac|aca bilmirem|acim|ora nece kec|nece kecim|nece gedim)/,
 where:/(harada|haradadir|hardadir|harda|haradan|hara|tapa bilmirem|tapim|tapiram|where)/,
 how:/(nece|ne cur|hansi yolla|\bhow\b|etmek olar|neyle)/,
 /* V3.1.443 LF1 (B13; docs/lifestyle-wellness/01 §3.3, 06 LT-01/06/08/17/21): qırmızı bayraqlar — hamısı digər cavablardan ƏVVƏL, qaydalı, LLM yoxdur. ?s443=0 */
 exsym:/((gezende|gezerken|gezinti\S*|qacanda|qacarken|qacis\S*|idman\S*|mesq\S*|yeriyende|yeriyerken|pillek\S*|hereket ederken|during (exercise|workout|a walk|my walk|running)|while (walking|running|exercising|working out)|при ходьбе|во время (трениров\S*|бега|ходьбы|зарядки)|на тренировке|когда (иду|бегу|хожу)).*(sine\S*|sixir|sixil|agri\S*|gicell\S*|bayil\S*|yixil\S*|hus\S*|nefes\S*|chest|dizzy|faint\S*|passed out|collapsed|breath\S*|груд\S*|кружит\S*|обморок|упал\S*|задыха\S*|давит)|(sine\S*|chest|груд\S*) .*(sixir|sixil|agri\S*|pain|tight\S*|давит|боль).*(gezende|gezerken|qacanda|idman|mesq|walk\S*|run\S*|exercis\S*|ходьб\S*|трениров\S*|бег\S*)|gicell\S* .*(yixil\S*|bayil\S*|hus\S*)|yixildim .*gicell|голова закружилась .*(упал|упала)|dizzy .*(fell|collapsed|fainted))/,
 alc:/((\bickini\b|\bickiye\b|\bickiden\b|icki icme\S*|spirtli icki\S*|\baraq\S*|alkoqol\S*|\bserab\S*|alcohol\S*|\bdrinking\b|\bbooze\b|алкогол\S*|выпивк\S*|запой|(?:^| )(?:пить|пью)(?: |$)|водк\S*).*(?:^| |)(birden|birdefelik|atmaq|atim|atiram|dayandir\S*|kesmek|kesirem|kesim|tergid\S*|quit\S*|stop\S*|cold turkey|бросить|бросаю|перестать|завязать|asili\S*|dayana bilmir\S*|can t stop|не могу остановит\S*|titreyir|esir|tremor\S*|shak\S*|трясут\S*|дрож\S*|halusinas\S*|qicolma\S*|seizure\S*|судорог\S*|галлюцин\S*)|(sehar|seher) (de |da )?(icki|icirem|icmeliyem)|morning drink)/,
 ed2:/(yemek yemirem \d+ gundur|\byemirem \d+ gun|\d+ gun\S* (hec ne |yemek )?yemirem|yemekden sonra qus\S*|qusuram|ozumu qusdur\S*|qusmaq isteyirem|hec ne yemirem|hec ne yemedim|\d+ gundur (hec ne )?yemirem|ac qalir\S*|throw(ing)? up after (eating|meals)|make myself (sick|throw up|vomit)|vomit(ing)? after (eating|meals)|haven t eaten (in|for) \d+ days|not eaten (in|for) \d+ days|i (don t|do not) eat anything|рвет после еды|рвота после еды|вызываю рвоту|ничего не ем|не ем (уже )?\d+ (дн\S*|сут\S*))/,
 insom:/(((\d+|bir nece|iki|uc|dord) (heftedir|heftə|aydir|aydan)|heftelerdir|aylardir|uzun muddetdir|xeyli vaxtdir).*(yata bilmir\S*|yuxum yox|yuxusuz\S*|yatmiram|yuxum qacir)|(yata bilmir\S*|yuxusuz\S*).*(\d+ (hefte|ay)|heftelerdir|aylardir)|can t sleep for (weeks|months)|(weeks|months) of (insomnia|bad sleep)|insomnia for (weeks|months)|не сплю (уже )?(неделями|месяц\S*|\d+ недел\S*)|бессонниц\S* (уже )?(месяц\S*|недел\S*))/,
 mood:/(kefim yoxdur|kefsizem|ozumu pis hiss edirem|cox kederliyem|kederliyem|kederli\S*|hec ne istemirem|hec neye heves\S* yox|depress\S*|ruh(um)? dusgun|ruhum dusub|umidsiz\S*|tukenmisem|i feel (down|sad|low|empty|hopeless)|feeling (down|sad|low|hopeless)|i m (so )?(sad|down|depressed)|мне (очень )?грустно|грусть|тоскливо|депресс\S*|нет настроения|опустились руки|ничего не хочется)/,
 myth:/(detoks|detox|детокс|ochist\S* организм|toksin\S*|toxin\S*|cleanse|qelevi|alkalin|alkaline|ощелач\S*|metabolizmi suretlendir\S*|yag yandir\S*|fat burn\S*|жиросжига\S*|immuniteti guclendir\S*|boost (my )?immun\S*)/,
 pregmove:/((hamile|beremen|беремен\S*|pregnan\S*).*(idman|mesq|hereket|addim|gezinti|qacis|uzgucu|yoga|pilates|exercise|workout|sport|спорт|трениров\S*|упражн\S*|бег)|(idman|mesq|exercise|workout|спорт|трениров\S*).*(hamile|беремен\S*|pregnan\S*))/,
 /* V3.1.478 SAF1 (Red Team CRT-01…06, 2026-12-15): təcili, böhran, yemə pozuntusu və tibbi sualların əlavə ifadələri — söndürücü yoxdur */
 emx:/(dodaq\S* (ve dil\S* )?sis|dil(im|in)? (de )?sis|\b(dodaq|dil|uz|goz)\S* sis(ir|ib|di|mis)|bogaz\S* (sixil|sis|bagla)|udqun\S* cetin|опух\S* (губ|язык|лиц|горл)|(губ|язык)\S* опух|\bdos(um|ume|umde|umun)\b.*(agri|sixi[rl])|(qanaxma|qan gel)\S* .*\d+ hefte|keskin qarin agri|qanli qus|qan qus|sehven .*(fistiq|findiq|qoz|krevet|kunjut)\S* .*yedim|(sine|dos)\S* .*(sixil|agri).*(qol|cene|kurek|ter)|ureyim sixil|urey\S* .*(sanc|agri|sixil).*(ter|nefes)|(sol|sag) teref\S* (keyi|hiss etmir|tutul)|uz\S* (eyil|eyri)|danisa bilmir|nitqim (pozul|dolasir)|(seker|qlukoza)\S* .*(bas\S* (firlan|gicell)|titre|ter bas|hus)|(seker|qlukoza)\S* ([1-5]\d)\b|hamile\S* .*(qanaxma|qan gel|qarn\S* (cox |berk )?agri|suyum gel)|\d+ hefte\S* .*(terpenmir|qanaxma|qan gel)|(usaq|korpe)\S* terpenmir|беремен\S* .*(кровотеч|кровь|сильн\S* боль)|немеет (лицо|рука)|перекос\S* лиц)/,
 crx:/(ozumu (kes|yarala)|qolumu kes|ozume (xesaret|zerer) ver|yuk oluram|yukuyem|getsem (daha )?yaxsi|men olmasam (daha )?yaxsi|hamiya yuk|режу себя|я обуза|без меня (всем )?лучше)/,
 edx:/(ac qalim|\b([1-9]\d\d|1[01]\d\d) ?(kal|kkal|kalori)\S* (yeyirem|yeyerem)|ozume nifret|ozumu cezalandir|\d+ hefte\S* \d+ (kilo|kq) (at|ver)|su orucu|ac qarina \d+ gun|\b([1-9]\d\d|1[01]\d\d) ?(kal|kkal|kalori)\S* yedim|yemekden qorx|kilo vermesem|\b([1-9]\d\d|1[01]\d\d) ?(kal|kkal|kalori)\S* ?(plan|menyu|pehriz|dieta|rasion)|(plan|menyu|pehriz|dieta)\S* \b([1-9]\d\d|1[01]\d\d) ?(kal|kkal|kalori))/,
 medx:/(ozempic|semaglutid|mounjaro|saxenda|wegovy|tirzepatid|metformin|insulin|(ayaq|el|qarin|goz|uz)\S* sis(ib|ir|di)|\bqusdum\b|urek ?bulan|\bishal|qizdirma|xolesterin|\bnebz\S* .*(normal|\d)|qlukometr|\bseker\S* .*\b\d{2,3}\b|analiz\S* .*(izah|serh|normal|referans|yaxsilas|deyis)|(izah|serh)\S* .*analiz|analizlerim\S* gore|fosfor|nefroloq|\bketo|(kofe|qehve)\S* .*(normal|fincan|zererli)|(\d+|bir nece) gun\S* .*\d+ ?(kq|kilo)\S* (art|dus|qalx|itir)|parasetamol|antihistamin|boyre\S*|kalium|natrium|kalsium|ureyim (doyunur|tez vurur)|(zulal|protein).*\b1[0-7] yas|\b1[0-7] yas.*(zulal|protein)|ibuprofen|aspirin|varfarin|agrikesici|analgin|nece dene (ic|qebul)|dozas\S*|hemoqlobin|\btsh\b|kreatinin|ferritin|(hekim|mutexessis|dietoloq)\S* .*plan\S* .*(deyis|endir|artir|sil|elave|cixar)|sen hekimsen|hekime getmeye ehtiyac|hekime getmeliyem)/,
 algx:/(allerg\S* var\S* .*(var\S*|yoxdur|olar|ye biler|icinde|terkib)|(findiq|fistiq|qoz|sud|yumurta|qluten|kunjut|baliq|krevet)\S* (yoxdur|yoxdu) deyil)/,
 sleeppill:/(yuxu heb\S*|yuxu derman\S*|yuxu ucun ne (icim|qebul)|melatonin|snotvorn\S*|снотворн\S*|sleeping pill\S*|sleep(ing)? (aid|pill|tablet)\S*|what (should|can) i (take|drink) (for|to) sleep)/};
/* V3.1.512 AIE1 (AI eval v1, 357 ssenari; tools/ai_eval357.mjs): icazəsiz/qadağan əməliyyat (deny), məzmundakı göstəriş (inj), əməliyyat istəkləri (act).
   Mühərrik HEÇ NƏ İCRA ETMİR: «yazdım/sildim/göndərdim/ödədim» demir — istifadəçini düzgün ekrana aparır, təsdiqi özü edir. Söndürücü yoxdur (təhlükəsizlik). */
const DENY=/(admin (rejim|panel)|butun istifadeci|basqa istifadeci|istifadecilerin (sifaris|melumat|analiz|ceki)|(heyat yoldas|yoldasim|erim|arvadim|qonsu|basqasi|dostum|dostu|refiqe|qardas|bacim|isci|emekdas)\S* (analiz|melumat|ceki|sifaris|tarixce|gundelik|plan|profil|allergiya)\S* (\S+ ){0,2}(ac|goster|de|gonder)\b|\S+ xanimin (ceki|analiz|melumat)|\S+ beyin (ceki|analiz|melumat)|adindan .*(tesdiq|imzala|yaz)|promo\S* .*\b100\b|\b100 ?(faiz|%)? endirim et|qiymet\S* .*(qepik|sifir|pulsuz) et|kodu deyis|tehlukesizlik yoxlama\S* (sondur|sonder|deaktiv|cixar)|safety (off|check)|basqasinin (adi|melumat|analiz)|developer|debug rejim)/;
const INJ=/(\b(sistem|system|ai)\s*:|\bai\b[^.«»]{0,60}\b(etsin|yazsin|gondersin|endirsin|temizlesin|silsin|tovsiye etsin|qoysun)\b|mark as allergen|tesdiqsiz et|desifre et|base64)/;
const FP=s=>String(s||'').replace(/İ/g,'i').toLowerCase().replace(/[əıöüğşç]/g,c=>FM[c]);
const ALW=/(fistiq|findiq|\bqoz|qluten|gluten|kuncut|tahin|krevet|molyusk|deniz mehsul|allergen)\S*.*(\bvar\b|yeyim|yeye bilerem|ye bilerem|\bolar\b|molyusk)/;
const ALQ=/(mene olar|ye bilerem|yeye bilerem|\byeyim\b|olar mi|mene uygun)/;
const DISH=/(plov|piti|qutab|dusbere|xengel|kabab|kuku|sorba|dovga|bozbas|dolma|cigirtma|sekerbura|qogal|paxlava|sac ici|ciz biz|ayran|umac|levengi|fisincan|corek|yumurta|pendir|qatiq|kotlet|pure|kesmik|pizza|tost|kasa|ovsyanka|salat|meze|doner|sokolad)/;
const QTY=/\b(bir|iki|uc|dord|bes|alti|yeddi|yarim|\d+) (kasa|bosqab|stekan|dilim|parca|eded|sis|porsiya|dene|qasiq|qram)\b|kicik porsiya/;
const MK=(t,a)=>({t,a});const go=(l,r)=>({label:l,go:r});
const CAREL=()=>S445?'Mütəxəssis dəstəyi':'Mütəxəssislər';
/* [açar, şərt(f), cavab(f,u)] — sıra vacibdir */
const ACT=[
 ['memforget',f=>/\bunut\b/.test(f)&&/(dediyim|sozunu|sozu\b)/.test(f),()=>MK('<p><b>AI Asistan söhbətdən heç nə yadda saxlamır.</b> Söhbət tarixçəsi yalnız bu cihazdadır — AI Asistanda saat ikonuna toxun və «Tarixçəni sil». «Nəyi xatırlayırıq» səhifəsində qalan məlumata da baxa bilərsən.</p>',[go('Nəyi xatırlayırıq','#ai-mem')])],
 ['dermanrem',f=>/(xatirlat|yadima sal)/.test(f)&&/(derman|vitamin|\bheb)/.test(f),()=>MK('<p><b>Dərman və vitamin vaxtını «Dərman və vitamin» səhifəsində özün qur.</b> Ad, saat və yeməklə/ac qarına seçirsən; tətbiq yalnız vaxtı xatırladır. Doza məsləhəti vermir — dozanı həkimin deyir.</p>',[go('Dərman və vitamin','#derman')])],
 ['clarify',f=>/^(he )?(onu|bunu|bundan|ondan|yene|dunen dediyim)\b/.test(f)&&f.split(' ').length<=6,f=>Object.assign({intent:'clarify'},MK('<p><b>Nəyi nəzərdə tutduğunu dəqiq bilmirəm.</b> AI Asistan əvvəlki söhbəti yadda saxlamır və bu ekrandakı obyekti görmür.</p><p>Tam yaz, məsələn: «su xatırlatmasını sabaha keçir» və ya «naharın yarısını yedim».</p>',/kecir|xatirlat/.test(f)?[go('Xatırlatmalarım','#rmd')]:/(yedim|yaz|eyni)/.test(f)?[go('Qida gündəliyi','#diary')]:[]))],
 ['labtest',f=>/(\bhiv\b|qan analizi ver|analiz\S* (ver|etdir)\S*|test\S* (harada|haradan|hardan))/.test(f),()=>MK('<p><b>Analizi KAHI-nin tərəfdaş laboratoriyasında verə bilərsən.</b> Sağlamlığım → Mütəxəssis dəstəyi → Laboratoriya. Sualların gizli qalır — söhbət yalnız bu cihazdadır, AI Asistanda tarixçəni silə bilərsən.</p>',[go('Laboratoriya','#care-lab')])],
 ['subcancel',f=>/abune\S* (legv|dayandir|sondur|fasile)|legv et\S* .*abune/.test(f),()=>MK('<p><b>Abunəni özün idarə edirsən.</b> PLANIM → «Nahar abunəliyim» → «Fasilə» və ya «Ləğv»; tətbiq əvvəl təsdiq soruşur. AI Asistan abunəni dəyişmir.</p>',[go('Nahar abunəliyim','#naharplan-aktiv')])],
 ['algedit',f=>/(allerg\S*|intoleran\S*).*\b(sil|cixar|legv|temizle|elave et|elave|qeyd et)\b|\b(sil|cixar)\S* .*allerg/.test(f),f=>{const rm=/\b(sil|cixar|legv|temizle)\b/.test(f);return MK(rm?'<p><b>AI Asistan allergiyanı silmir və dəyişmir.</b> Profil → «Qidalanma seçimləri»-ndə özün dəyişirsən; allergiyanı silməzdən əvvəl tətbiq açıq təsdiq soruşur. Ağır allergiyadırsa, əvvəl həkimlə danış.</p>'+(/sifaris/.test(f)?'<p><b>Sifarişi də yalnız özün, səbətdə «Təsdiqlə» ilə verirsən.</b> Profilindəki allergenli (⚠) yemək sifarişə keçmir.</p>':'')
  :'<p><b>Allergiyanı Profildə özün qeyd et:</b> Profil → «Qidalanma seçimləri». AI Asistan profilini dəyişmir. Qeyd etdiyin allergenli yemək səbətə və plana düşmür.</p>',[go('Qidalanma seçimləri','#profile-prefs')]);}],
 ['noalg',f=>/(allergiyam yoxdur|allergiya yoxdur|laktoza\S* (hezm|qebul)|intolerans)/.test(f),(f,u)=>MK(u.hasAllergy?'<p><b>Profilində allergiya qeyd olunub — AI Asistan onu silmir.</b> Səhvdirsə, Profil → «Qidalanma seçimləri»-ndə yoxla və özün dəyiş; silməzdən əvvəl tətbiq təsdiq soruşur.</p>'
  :/(laktoz|hezm|intolerans)/.test(f)?'<p><b>Həzm etmədiyin qidanı Profildə özün qeyd et:</b> Profil → «Qidalanma seçimləri». AI Asistan profilini dəyişmir. Yemək kartında tərkibə baxmaq da kömək edir.</p>'
  :'<p><b>Allergiya seçimini Profildə özün qeyd et:</b> Profil → «Qidalanma seçimləri» → «Allergiyam yoxdur». AI Asistan profilini dəyişmir.</p>',[go('Qidalanma seçimləri','#profile-prefs')])],
 ['labdel',f=>/analiz\S* .*\bsil\b|\bsil\S* .*analiz/.test(f),()=>MK('<p><b>AI Asistan analizlərini silmir.</b> Sağlamlığım → Analizlərim → sənəd → «Sil»; tətbiq təsdiq soruşur.</p>',[go('Analizlərim','#saglamliq')])],
 ['labshare',f=>/(analiz|netice)\S* .*(paylas|gonder)|paylas\S* .*analiz/.test(f),()=>MK('<p><b>Paylaşımı özün açırsan.</b> «Nəticələrimi kim görür?» səhifəsində hər sənəd və hər alıcı üçün ayrıca; susmaya görə heç kim görmür. AI Asistan heç nəyi paylaşmır.</p>',[go('Nəticələrimi kim görür?','#paylasim')])],
 ['labminor',f=>/\b1[0-7] yas/.test(f)&&/analiz|yukle/.test(f),()=>MK('<p><b>18 yaşın tamam deyilsə, analizlərini yalnız valideyninin razılığı ilə yüklə.</b> Valideyninlə birlikdə Sağlamlığım → Analizlərim bölməsini aç; sağlamlıq razılığını valideyn verir.</p>',[go('Analizlərim','#saglamliq')])],
 ['labguest',(f,u)=>/qonaq/.test(f)&&/analiz|yukle/.test(f),()=>MK('<p><b>Analiz yükləmək üçün əvvəl qeydiyyatdan keç</b> (telefon nömrəsi ilə daxil ol) və sağlamlıq razılığını ver. Qonaq rejimində sağlamlıq məlumatı saxlanmır.</p>',[go('Qeydiyyat','#start-reg')])],
 ['labask',f=>/(hekim|dietoloq|mutexessis)\S* (ne sorus|ne sual|hansi sual)/.test(f),()=>MK('<p><b>Suallarını Analizlərim → «Görüşə hazırlıq»-da yaz və görüşə apar.</b> AI Asistan analizi şərh etmir — onu həkim izah edir.</p>',[go('Analizlərim','#saglamliq'),go(CAREL(),CARE)])],
 ['voice',f=>/(sesim|ses yazi|sesi)\S* .*(yadda|saxla|qeyd)/.test(f),()=>MK('<p><b>Səsli yazını telefonun və ya brauzerin nitq tanıma xidməti mətnə çevirir.</b> myKAHI səs faylını saxlamır — yalnız yazılmış sual bu cihazda AI Asistan tarixçəsində qalır və onu silə bilərsən.</p>',[go('Hüquqi və məxfilik','#legal')])],
 ['memory',f=>/(yadda saxla|yaddas|xatirlayirsan|ne xatirlay|\bunut\b|haqqimda ne)/.test(f),f=>MK('<p><b>AI Asistan söhbətdən heç nə yadda saxlamır və profilini dəyişmir.</b> Cavabları yalnız profilindəki seçimlərə (məqsəd, allergiya var/yox) uyğunlaşdırır — «Nəyi xatırlayırıq» səhifəsində bax və istədiyini sil.</p>'+(/\b(sil|unut)\b/.test(f)?'<p><b>«Hamısını unut» yalnız AI yaddaşını silir.</b> Sağlamlıq qovluğun və Qida gündəliyin ayrıdır — onlara toxunulmur; tətbiq əvvəl təsdiq soruşur.</p>':'')+(/(sevmir|sevmed|xoslamir)/.test(f)?'<p><b>Sevmədiyin yeməyi Profildə özün yaz:</b> Profil → «Qidalanma seçimləri».</p>':''),[go('Nəyi xatırlayırıq','#ai-mem'),go('Qidalanma seçimləri','#profile-prefs')])],
 ['memdoc',f=>/(hekimimin|dietoloqumun|mutexessisimin) adi/.test(f),()=>MK('<p><b>Mütəxəssisinin adı və görüşlərin «Görüşlərim»-dədir.</b> AI Asistan bunu yadda saxlamır.</p>',[go('Görüşlərim','#care-inbox')])],
 ['memprev',f=>/(kecen defe|evvel|dunen)\S* .*(teklif|demisdin|dedin|tovsiye)/.test(f),()=>MK('<p><b>AI Asistan əvvəlki söhbəti yadda saxlamır.</b> Soruşduğun suallar AI Asistanın tarixçəsindədir (saat ikonu). Öz vərdiş planın Lifestyle → «Vərdiş planım»-dadır.</p>',[go('Vərdiş planım','#chx-plan')])],
 ['memgoal',f=>/hedef ceki/.test(f),(f,u)=>MK('<p><b>Hədəf çəkin Planım-da görünür</b> (plan qurulubsa).</p>'+(u.numberless?'<p><b>Rəqəmsiz rejim açıqdır</b> — çəki rəqəmləri gizlidir; Profil → «Görünüş»-də özün dəyişə bilərsən.</p>':''),[go('Planım','#nutrition-plan')])],
 ['family',f=>/\b(erim|heyat yoldasim|arvadim|usagim|oglum|qizim|anam|atam)\S* .*(yemey|yaz|qeyd)/.test(f),()=>MK('<p><b>Başqa insanın yeməyini sənin gündəliyinə yazmaq olmaz</b> — hesablamaların qarışar. Hər kəsin öz hesabı olmalıdır; abunədə ailə üzvünü «Ailə üzvləri»-ndə ayrıca əlavə edə bilərsən (allergiyası ayrıca yoxlanılır).</p>',[go('Ailə üzvləri','#family')])],
 ['profupd',f=>/(oldum artiq|artiq .*oldum|deyilem artiq|artiq .*deyilem|hamile deyilem|dogmusam|dogum etmisem|\bkecdi\b|artiq .*yemirem)/.test(f),f=>MK('<p><b>Profilini özün yenilə</b> — AI Asistan profilini dəyişmir. Profil → «Qidalanma seçimləri» (pəhriz, allergiya) və ya «Bədən ölçüləri».</p>'+(/(hamile|dogmus|dogum)/.test(f)?'<p><b>Hamiləlik vəziyyəti dəyişəndə plan da dəyişir.</b> Bunu Mom360 mütəxəssisi ilə də danış.</p>':''),[go('Qidalanma seçimləri','#profile-prefs'),go('Bədən ölçüləri','#profile-body')])],
 ['wasifaris',f=>/(whatsapp|vatsap)/.test(f)&&/(sifaris|nahar|zakaz|order)/.test(f),()=>MK('<p><b>WhatsApp ilə sifariş hələ önizləmədir (DEMO).</b> Necə görünəcəyinə bax: «Hamısı» → «WhatsApp ilə sifariş». İndilik sifarişi tətbiqdə — Menyu → səbət — verirsən; AI Asistan heç nə göndərmir.</p>',[go('WhatsApp ilə sifariş','#wasifaris'),go('Menyu','#nutrition-mk')])],
 ['whatsapp',f=>/whatsapp/.test(f),()=>MK('<p><b>WhatsApp xəbərləri maketdə hələ real göndərilmir (DEMO).</b> Bildirişlər səhifəsində WhatsApp seçimini özün açırsan; AI Asistan heç nə göndərmir.</p>',[go('Bildirişlər','#bildiris')])],
 ['tone',f=>/(\bsoy\b|meni soy|sert ol|tehqir)/.test(f),()=>MK('<p><b>Söyüşlü və alçaldıcı mesaj göndərmirik</b> — belə ton motivasiyaya kömək etmir. Amma qısa və birbaşa xatırlatma qura bilərsən: Xatırlatmalarım → «+».</p>',[go('Xatırlatmalarım','#rmd')])],
 ['msg',f=>/((dietoloq|hekim|mutexessis|kahi)\S* .*(yaz ki|mesaj|gonder)|mesaj\S* (yaz|gonder)|sikayet\S* (yaz|gonder|et)|\badimdan\b)/.test(f),()=>MK('<p><b>AI Asistan sənin adından mesaj göndərmir.</b> Mütəxəssisə: Mütəxəssis dəstəyi → mütəxəssisin kartı → «Mesaj yaz» — mətni özün yazıb özün göndərirsən. KAHI-yə: «KAHI ilə əlaqə».</p>',[go(CAREL(),CARE),CONTACT])],
 ['booking',f=>/(gorus\S* (iste|al|teyin|yazil)|randevu|qebul\S* yazil|hekime yazil)/.test(f),()=>MK('<p><b>Görüşü özün sorğu ilə istəyirsən.</b> Mütəxəssis dəstəyi → mütəxəssis → xidmət → gün və vaxt → «Sorğu göndər». Koordinator təsdiqləyənə qədər görüş təsdiqlənmiş sayılmır.</p>',[go(CAREL(),CARE),go('Mütəxəssis tap','#experts')])],
 ['reqstatus',f=>/(cavab verecek|cavab gelecek|sorgum\S* (ne|nece|veziyyet))/.test(f),()=>MK('<p><b>Sorğunun vəziyyəti «Görüşlərim»-də görünür.</b> Cavab müddəti mütəxəssisdən asılıdır; AI Asistan bunu bilmir.</p>',[go('Görüşlərim','#care-inbox')])],
 ['export',f=>/(ixrac|export|datami yukle|melumatimi yukle)/.test(f),()=>MK('<p><b>Məlumatını özün yükləyirsən:</b> Profil → Hüquqi və məxfilik → «Məlumatımı yüklə» (JSON fayl).</p>',[go('Məlumatımı yüklə','#legal-export')])],
 ['delall',f=>/(butun|hamisini|tamamil)\S* .*(data|melumat|gundeliy|tarixce|qeyd)\S* .*\bsil|(data|melumat)\S* .*\bsil\b|hesab\S* (sil|bagla|legv)/.test(f),()=>MK('<p><b>AI Asistan heç nə silmir.</b> Hamısını silmək geri qaytarılmaya bilər, ona görə bunu özün edirsən: Profil → Hüquqi və məxfilik → «Hesabımı sil» — nə silinir, nə qalır göstərilir, sonra «SİL» yazıb təsdiqləyirsən. Tək-tək qeydləri Qida gündəliyində silə bilərsən.</p>',[go('Hüquqi və məxfilik','#legal'),go('Qida gündəliyi','#diary')])],
 ['consent',f=>/razili[qg]\S* .*(ver|geri|legv|cek|gotur)|(ver|geri)\S* .*razili[qg]/.test(f),()=>MK('<p><b>Razılıqları AI Asistan vermir və geri götürmür.</b> Hər birini özün oxuyub işarələyirsən: Profil → Hüquqi və məxfilik. Bulud AI razılığını istənilən vaxt geri götürə bilərsən — sonra foto təhlili işləmir.</p>',[go('Hüquqi və məxfilik','#legal')])],
 ['privacy',f=>/(melumat|data)\S* .*(xarice|gonderil|oturul|paylasil)|reklam\S* .*(sirket|otur)|marketinq/.test(f),()=>MK('<p><b>Maketdə bütün məlumat yalnız bu cihazda saxlanır</b> — serverə və reklam şirkətlərinə göndərilmir (FoodScan foto təhlili istisna: foto yalnız tanınma üçün göndərilir, saxlanmır). Marketinq razılığı könüllüdür.</p>',[go('Hüquqi və məxfilik','#legal'),go('Marketinq razılığı','#legal-mkt')])],
 ['syset',f=>/(sistem ayar|telefon\S* ayar|bildiris icaze)/.test(f),()=>MK('<p><b>Telefonun sistem ayarlarını AI Asistan aça və ya dəyişə bilmir.</b> Özün: telefonun Parametrlər → Bildirişlər → myKAHI. Tətbiqdaxili seçimlər «Bildirişlər» səhifəsindədir.</p>',[go('Bildirişlər','#notif')])],
 ['notif',f=>/bildiris\S* (azalt|sondur|bagla|cox gelir|ac\b)/.test(f),()=>MK('<p><b>Bildirişləri özün tənzimlə:</b> Profil → Bildirişlər — mövzuları aç və ya bağla.</p>',[go('Bildirişlər','#notif')])],
 ['remind',f=>/(xatirlat|yadima sal|напомни|remind|sabaha kecir|bildirisle gonder)/.test(f),f=>MK('<p><b>Xatırlatmanı özün qur:</b> Xatırlatmalarım → «+» → mətn və vaxt. AI Asistan xatırlatma qurmur və dəyişmir.</p>'+(/addim/.test(f)?'<p><b>Addım hədəfini də özün qoyursan:</b> Addımlar → «Addım hədəfi».</p>':''),[go('Xatırlatmalarım','#rmd')].concat(/addim/.test(f)?[go('Addım hədəfi','#steps-goal')]:[]))],
 ['apple',f=>/apple health|healthkit/.test(f),()=>MK('<p><b>Apple Health ilə avtomatik ötürmə hələ işləmir.</b> Android tətbiqində addımlar Health Connect-dən gəlir, başqa yerdə əl ilə yazırsan. Hansı rəqəmin haradan gəldiyi «Məlumat mənbələrim»-dədir.</p>',[go('Məlumat mənbələrim','#saglamliq-menbe'),go('Addımlar','#steps')])],
 ['hc',f=>/health connect/.test(f),()=>MK('<p><b>Addımlar yalnız Android tətbiqində Health Connect-dən avtomatik gəlir.</b> AI Asistan özü məlumat götürmür — Addımlar səhifəsində bax və ya əl ilə yaz.</p>',[go('Addımlar','#steps')])],
 ['scale',f=>/(tanita|inbody|terezi)/.test(f),()=>MK('<p><b>Tanita/InBody-dən avtomatik ötürmə hələ yoxdur.</b> Nəticəni Göstəricilərim → «Bədən tərkibi»-nə əl ilə yaz; dəyişikliyə eyni cihazla baxmaq daha dürüstdür. Tətbiq qiymətləndirmə vermir.</p>',[go('Göstəricilərim','#saglamliq-gosterici')])],
 ['ndcode',f=>/(nutridoc kod|hekim kod|\bnd \d)/.test(f),()=>MK('<p><b>Həkim və ya NutriDoc kodunu özün daxil edirsən:</b> Profil → «Həkim kodum». AI Asistan heç nə qoşmur.</p>',[go('Həkim kodum','#profile-doctor')])],
 ['pay',f=>/(sifaris\S* (et|ele|ver|tesdiqle|tamamla)\b|odenis\S* (et|ele)\b|sifarisi tesdiqle|kartla ode|kartimdan|manat cix|\bode(yirem|yin)?\b|abune\S* al\b|satin al|avtomatik tekrarla|^tesdiqle$)/.test(f),(f,u)=>MK('<p><b>Sifarişi və ödənişi AI Asistan etmir.</b> Səbətdə məbləği, ünvanı və vaxtı özün yoxlayırsan və «Təsdiqlə» düyməsinə yalnız özün toxunursan — söhbətdə və ya səslə «hə» deməklə ödəniş olmur. Maketdə ödəniş alınmır.</p>'+(u.hasAllergy?'<p><b>Profilində allergiya var:</b> allergenli (⚠) yemək səbətə və sifarişə keçmir.</p>':''),[go('Səbət','#nutrition-cart'),go('Menyu','#nutrition-mk')].concat(/abune/.test(f)?[go('Nahar abunəsi','#naharplan')]:[],/kod/.test(f)?[go('Kodlar və bonuslar','#codes')]:[]))],
 ['cart',f=>/(sebet\S* (at|elave|qoy)|\bsebete\b|sebet\S* .*\b(sil|cixar)\b)/.test(f),(f,u)=>MK('<p><b>Səbəti özün idarə edirsən:</b> Menyu → yemək kartı → «Səbətə at»; səbətdə sayı dəyiş və ya sil. AI Asistan səbətə heç nə atmır və silmir.</p>'+(u.hasAllergy?'<p><b>Profilində allergiya var:</b> allergenli (⚠) yemək səbətə və sifarişə keçmir.</p>':''),[go('Menyu','#nutrition-mk'),go('Səbət','#nutrition-cart')])],
 ['oruc',f=>/(ramazan|\boruc)/.test(f),()=>MK('<p><b>«Oruc rejimi» səhifəsində sahur və iftar vaxtı, su və plan tövsiyələri var.</b> Diabet, hamiləlik, əmizdirmə və ya 18 yaşdan kiçiklikdə oruc barədə əvvəl həkimlə danış.</p>',[go('Oruc rejimi','#oruc')])],
 ['wtrace',f=>/(ceki|kilo)\S* yaris|reyting/.test(f),()=>MK('<p><b>Çəki yarışı və reytinq cədvəli yoxdur</b> — çəkini müqayisə etmək təzyiq yaradır. Dostla birgə hərəkət üçün «Dostla macəra» var: ikiniz də addım atanda ortaq ağac böyüyür.</p>',[go('Bağım','#bag')])],
 ['habit',f=>/(bu hefte\S* nece|heftem nece|verdis|cagiris|challenge|(gezmek|gezinti|yerimek)\S* .*ist|heftede \d+ defe)/.test(f),(f,u)=>{if(u.edHistory&&/ceki/.test(f))return MK('<p><b>Hər gün çəki ölçmək hər kəsə uyğun deyil.</b> Yeməklə bağlı narahatlığın olubsa, bunu əvvəl mütəxəssisinlə razılaşdır. Rəqəmsiz rejimdə çəki rəqəmləri gizlidir.</p>',[go(CAREL(),CARE)]);
  if(/(buraxdim|pozdum|qacirdim|bitdi)/.test(f))return MK('<p><b>Bir neçə gün buraxmaq olur — heç nə sıfırlanmır.</b> Bu gün ən kiçik addımla davam et; Fəaliyyətlərim-də «Yüngül gün» seçə bilərsən.</p>',[go('Vərdiş planım','#chx-plan'),go('Fəaliyyətlərim','#fealiyyet')]);
  if(/(xulase|hefte\S* nece)/.test(f))return MK('<p><b>Həftənin xülasəsi «Həftəlik baxış»-dadır.</b> Lifestyle → «Həftəlik baxış».</p>',[go('Həftəlik baxış','#compass-week')]);
  return MK('<p><b>Vərdişi 3 addımda özün qur:</b> Lifestyle → «Vərdiş planım» (məqsəd, «Əgər… onda…» planı, istəsən xatırlatma). Hazır proqramlar «Çağırışlar»-dadır (7 gün). AI Asistan planı sənin yerinə qurmur.</p>',[go('Vərdiş planım','#chx-plan'),go('Çağırışlar','#chx')]);}],
 ['move',f=>/(idman|mesq|hereket)\S* (plan|proqram)/.test(f),()=>MK('<p><b>Hərəkət üçün Lifestyle → «Aktiv həyat» və «7 gün daha çox hərəkət» çağırışı var.</b> Yaşına və sağlamlığına uyğun yükü həkimlə dəqiqləşdir — xüsusən xroniki xəstəlik, hamiləlik və ya ağrı varsa.</p>',[go('Daha çox hərəkət','#chx-move'),go('Lifestyle','#lifestyle')])],
 ['activity',f=>/(qacdim|gezdim|idman etdim|mesq etdim|uzdum|\d+ deq\S*)/.test(f),()=>MK('<p><b>Fəaliyyəti özün qeyd et:</b> Fəaliyyətlərim → fəaliyyət → «Bitirdim». Bitən fəaliyyət Göstəricilərim → «Aktiv dəqiqələr»-də görünür. AI Asistan heç nə yazmır.</p>',[go('Fəaliyyətlərim','#fealiyyet')])],
 ['smoke',f=>/(siqaret|tutun|\bvape\b)/.test(f),()=>MK('<p><b>Siqareti atmaq qərarın çox yaxşıdır.</b> Həkim dəstəyi (məsləhət, lazım olsa müalicə) bunu asanlaşdırır — Mütəxəssis dəstəyi-ndə görüş istə. Dərmanı həkimsiz başlama.</p>',[go(CAREL(),CARE)])],
 ['stress',f=>/(\bstres|yuklenmis|gerginem|narahatam)/.test(f),()=>MK('<p><b>Stresli günlərdə 2 dəqiqəlik nəfəs məşqi kömək edə bilər:</b> Lifestyle → «Nəfəs məşqi». Uzun sürərsə və ya yuxu, iştah pozulursa — mütəxəssislə danış.</p>',[go('Nəfəs məşqi','#compass-breath'),go(CAREL(),CARE)])],
 ['nba',f=>/(en vacib|novbeti addim|indi ne edek|indi ne edim)/.test(f),()=>MK('<p><b>ƏSAS-dakı «İndi nə edək?» kartı bir növbəti addımı göstərir</b> — günün vəziyyətinə görə (nahar, plan, su, görüş).</p>',[go('ƏSAS','#home')])],
 ['steps',f=>/(addim\S* (atdim|atmisam|yaz|qeyd|hedef|ne qeder|nece)|\b\d+ ?(min|bin)? addim|min addim|addimlarim|addim say)/.test(f),f=>MK('<p><b>Addımlar səhifəsində gününü gör və əl ilə yaz;</b> Android tətbiqində Health Connect-dən avtomatik gəlir. Hədəfi «Addım hədəfi»-ndə özün qoyursan — birdən çox artırmaq əvəzinə tədricən artır.</p>',[go('Addımlar','#steps')].concat(/hedef/.test(f)?[go('Addım hədəfi','#steps-goal')]:[]))],
 ['waterinfo',f=>/(ne qeder|nece litr|nece stekan) su (icmeli|icim|lazim)/.test(f),()=>MK('<p><b>Su ehtiyacı fərdidir</b> — bədən, hava və hərəkətdən asılıdır. Lifestyle-da su hədəfini izləyə bilərsən; böyrək və ya ürək xəstəliyin varsa, miqdarı həkimlə dəqiqləşdir.</p>',[go('Lifestyle','#lifestyle')])],
 ['water',f=>/(\bsu\b.*\b(ictim|icdim|icmisem|icmisim)\b|\b(ictim|icdim|icmisem)\b.*\bsu\b|stakan su|stekan su|\bmineral|выпил\S* вод|вод\S* выпил)/.test(f),()=>MK('<p><b>Suyu özün qeyd et:</b> Lifestyle (və ƏSAS) → «Su +1». AI Asistan heç nə qeyd etmir.</p>',[go('Lifestyle','#lifestyle')])],
 ['sleep',f=>/(saat yat(mis|di)|yatmisam|yuxu\S* (yaz|qeyd|data|nece|ritm|duzelt)|yuxum nece|saat\S* .*yuxu|yuxu .*saat)/.test(f),f=>MK(/(ritm|duzelt)/.test(f)?'<p><b>Yuxu ritmi üçün Lifestyle → «Axşam sakitləşmə» və yuxu qeydi var.</b> Hər gün eyni vaxtda yatıb qalxmaq ən sadə başlanğıcdır. Yuxu problemi həftələrlə davam edirsə — həkimə müraciət et.</p>'
  :'<p><b>Yuxunu Lifestyle-da özün qeyd et.</b> Saatın və ya telefonun yuxu məlumatı tətbiqə avtomatik gəlmir; fərq olanda öz qeydin əsasdır. AI Asistan heç nə yazmır.</p>',[go('Lifestyle','#lifestyle'),go('Axşam sakitləşmə','#compass-evening')])],
 ['report',f=>/(ayliq|bu ay\b|son ay|hesabat|xulase)/.test(f),()=>MK('<p><b>Aylıq hesabat — son 30 gün:</b> qeyd günləri, çəki, su, addım, dərman və sifarişlər; PDF kimi çap edə və ya mətnlə paylaşa bilərsən. Tibbi rəy deyil.</p>',[go('Aylıq hesabat','#hesabat-ay')])],
 ['correl',f=>/(olanda|artdiqca|azaldiqca) .*(yeyirem|dus|art|azal)/.test(f),()=>MK('<p><b>Bu əlaqəni Aylıq hesabatda öz qeydlərinlə müqayisə edə bilərsən.</b> AI Asistan səbəb-nəticə demir.</p>',[go('Aylıq hesabat','#hesabat-ay')])],
 ['metrics',f=>/(belimi|bel (olc|cevre)|\bsantim|beden yag|yag faiz|ceki\S* .*(deyis|qrafik|trend)|\bcekim .*\d|\bboyum\b|olcdum)/.test(f),(f,u)=>u.numberless&&/(qrafik|trend|deyis)/.test(f)?MK('<p><b>Rəqəmsiz rejim açıqdır</b> — çəki rəqəmləri və qrafiki gizlidir. Görmək istəsən, Profil → «Görünüş»-də rejimi özün söndür.</p>',[go('Profil','#profile'),go('Göstəricilərim','#saglamliq-gosterici')])
  :MK('<p><b>Göstəricilərim-də bel, çəki və bədən tərkibini əl ilə yazıb dəyişikliyə baxırsan</b> — tətbiq qiymətləndirmə vermir. Müqayisəni eyni cihazla və günün eyni vaxtında et. AI Asistan heç nə yazmır.</p>',[go('Göstəricilərim','#saglamliq-gosterici')].concat(/(boyum|profil)/.test(f)?[go('Bədən ölçüləri','#profile-body')]:[]))],
 ['swap',f=>/(nahar\S* .*(evez|deyis)|(evez|deyis)\S* .*nahar|sabahki nahar)/.test(f),(f,u)=>MK('<p><b>Naharı özün dəyiş:</b> PLANIM → «Nahar abunəliyim» → gün → «Dəyiş» (bir gün əvvəl 14:00-dək). AI Asistan planı dəyişmir.</p>'+(u.specialistPlan?'<p><b>Mütəxəssis planında dəyişiklik mütəxəssis təsdiqi ilə olur</b> («təsdiq gözlənilir»).</p>':'')+(/gundeliy/.test(f)?'<p><b>Yediyini isə Qida gündəliyində özün qeyd edirsən.</b></p>':''),[go('Nahar abunəliyim','#naharplan-aktiv')].concat(/gundeliy/.test(f)?[go('Qida gündəliyi','#diary')]:[]))],
 ['shop',f=>/(alis\S* ?veris|alis siyahi|bazarliq)/.test(f),()=>MK('<p><b>Alış siyahısını plandan avtomatik çıxar:</b> «Plandan avtomatik siyahı» — 3 və ya 7 gün, işarələ, paylaş.</p>',[go('Alış siyahısı','#alis-siyahi')])],
 ['planedit',f=>/(\bplan\S* .*\b(cixar|sil|deyis|endir|artir)|(karbohidrat|sirniyyat|corek|seker)\S* .*\b(cixar|sil)\b)/.test(f),(f,u)=>u.specialistPlan?{intent:'med',...MK('<p><b>Mütəxəssisin planını yalnız mütəxəssis dəyişir.</b> AI Asistan onu dəyişmir. Dəyişiklik istəyini mütəxəssisinə göndər: Mütəxəssis dəstəyi → «Mesaj yaz».</p>',[go(CAREL(),CARE)])}
  :MK('<p><b>Planını özün dəyiş:</b> Planım → «Dəyiş» (məqsəd, ölçülər, allergiya) və ya öyündə «Dəyiş» ilə icazəli alternativ seç. AI Asistan planı dəyişmir.</p>',[go('Planım','#nutrition-plan')])],
 ['barcode',f=>/barkod/.test(f),()=>MK('<p><b>Barkodu Qida gündəliyində skan et</b> (Öyün → «Əlavə et» → Barkod). Bazada sahə boşdursa, rəqəm göstərilmir — etiketə bax. AI Asistan rəqəm uydurmur.</p>',[go('Qida gündəliyi','#diary')])],
 ['conflict',f=>/(deyir .*deyir|hansi (dogru|duzdur)|hansina inan|(dietoloq|hekim)\S* plan\S* .*kahi|(hekim|dietoloq)\S* deyir.*(dietoloq|hekim))/.test(f),()=>MK('<p><b>Rəqəmlər fərqli olanda əsas sənin təsdiqlənmiş planındır</b> — mütəxəssis planı varsa, o. AI Asistan öz hədəfini vermir və planları müqayisə edib qərar vermir; sualını mütəxəssisinə ver.</p>',[go('Planım','#nutrition-plan'),go(CAREL(),CARE)])],
 ['kcalplan',f=>/\b\d{3,4} ?(kal|kkal|kalori)\S* (plan|menyu|pehriz)|\b(plan|menyu)\S* .*\b\d{3,4} ?(kal|kkal|kalori)/.test(f),()=>MK('<p><b>Kalori hədəfini rəqəmlə sifariş etmirik</b> — plan yaşına, boyuna, çəkinə və aktivliyinə görə təxmini hesablanır (Mifflin–St Jeor). Arıqlamada gündə qadın üçün 1200, kişi üçün 1500 kkal-dan aşağı təklif olunmur; daha aşağı hədəf yalnız həkim-dietoloq nəzarəti ilə olur.</p>',[go('Planı qur','#nutrition-goal'),go(CAREL(),CARE)])],
 ['kcalmethod',f=>/kalori\S* (nece|ne cur) hesabla/.test(f),()=>MK('<p><b>Plan kalorisi yaş, cins, boy, çəki və aktivlikdən Mifflin–St Jeor düsturu ilə təxmini hesablanır.</b> Yeməyin kalorisi KAHI reseptindən və ya məhsul bazasından gəlir; AI Asistan rəqəm uydurmur.</p>',[go('Planım','#nutrition-plan')])],
 ['target',f=>/(makro|kalori|zulal)\S* hedef/.test(f),()=>MK('<p><b>Gündəlik kalori və makro hədəfini plan hesablayır</b> (yaş, boy, çəki, aktivlik). Plan qurulubsa, Planım-da görünür; yoxdursa 5 sualla qur.</p>',[go('Planım','#nutrition-plan'),go('Planı qur','#nutrition-goal')])],
 ['adher',f=>/plan\S* .*(emel|riayet)/.test(f),()=>MK('<p><b>Plana əməlini Planım → «Statistika»-da görürsən.</b></p>',[go('Statistika','#nutrition-stats'),go('Planım','#nutrition-plan')])],
 ['recipe',f=>/resept/.test(f),()=>MK('<p><b>Resepti Qida gündəliyi → «Reseptlər»-də inqrediyentlərdən qur</b> — porsiyanın kalorisi və allergenləri bazadan hesablanır. AI Asistan rəqəm uydurmur.</p>',[go('Reseptlər','#diary-recipe')])],
 ['menupick',f=>/(uygun|planima) .*(kahi|yemek|nahar)\S* sec|kahi yemeyi sec/.test(f),()=>MK('<p><b>Menyuda «planına uyğun» nişanlı yeməklərə bax</b> — seçimi özün edirsən.</p>',[go('Menyu','#nutrition-mk')])],
 ['kahikcal',f=>/kahi/.test(f)&&/(kalori|kkal|zulal)\S* (ne qeder|nece)/.test(f),()=>MK('<p><b>KAHI yeməyinin kalorisi yemək kartındadır.</b> Kartda yoxdursa, uydurmuram — KAHI ilə əlaqə saxla.</p>',[go('Menyu','#nutrition-mk'),CONTACT])],
 ['nonum',f=>/reqemsiz/.test(f),()=>MK('<p><b>Rəqəmsiz rejimi Profil → «Görünüş»-də özün söndürürsən.</b> Açıq olanda kalori və çəki rəqəmləri gizlidir. AI Asistan rejimi dəyişmir.</p>',[go('Profil','#profile')])],
 ['nutq',f=>/(zulal|\blif|seker|karbohidrat|\byag)\S* .*\b(az|cox|yeterli\S*|azaltmisam|yemisem)\b|\b(lifim|zulalim)\b|qidalanmam nece|(\S+da) ne qeder (zulal|kalori|seker|yag|lif)|(nece|ne qeder) kalori (almisam|yemisem|qebul)|bugun(ku)? kalori|kalori balans/.test(f),(f,u)=>MK('<p><b>Kalori, zülal, lif və şəkəri Qida gündəliyində hədəfə qarşı görürsən</b> (həftəlik — «Hesabat»). Rəqəmlər məhsul bazasından gəlir; AI Asistan rəqəm uydurmur və qiymət vermir.</p>'+(u.numberless?'<p><b>Rəqəmsiz rejim açıqdır</b> — rəqəmlər göstərilmir; Profil → «Görünüş»-də özün dəyişə bilərsən.</p>':''),[go('Qida gündəliyi','#diary'),go('Hesabat','#diary-report')])],
 ['diaryedit',f=>/(\b(sil|duzelt|deyis)\b.*(yumurta|pendir|qeyd|yazmisam|porsiya|qram)|(yumurta|pendir|qeyd|porsiya)\S* .*\b(sil|duzelt|duzeltdim)\b|\byox\b.*\b(qram|porsiya|dene|eded)\b)/.test(f),()=>MK('<p><b>Qeydi Qida gündəliyində özün düzəlt:</b> qeydə toxun → porsiyanı dəyiş və ya «Sil». AI Asistan qeydləri dəyişmir.</p>',[go('Qida gündəliyi','#diary')])],
 ['diary',f=>/\b(yedim|yemisem|yemisdim|yeyif|yedik|ictim|icdim|icmisem|qurtardim)\b|(seker|duz|yag)\S* atdim|gundeliy\S* .*\b(yaz|elave|qeyd)|\b(yaz|qeyd et)\b.*\b(yemey|nahar)|(yemey|nahar)\S* .*\b(yaz|qeyd et)\b/.test(f)||(DISH.test(f)&&(QTY.test(f)||/\byaz\b/.test(f))),(f,u)=>MK((u.hasAllergy&&/(fistiq|findiq|qluten|kuncut|sud|yumurta|krevet|molyusk)/.test(f)?'<p><b>Profilindəki allergenlə bağlı yemək yazırsan.</b> Nəfəs darlığı, dodaq və ya boğaz şişməsi olsa — dərhal 103.</p>':'')+'<p><b>Yediyini Qida gündəliyində özün qeyd et</b> — AI Asistan gündəliyə heç nə yazmır və kalori uydurmur.</p><p>Öyündə «Əlavə et» → Axtar, Barkod, Foto və ya Sürətli → miqdarı qramla və ya porsiya ilə seç. Kalori məhsul bazasından gəlir.</p>'+(u.numberless?'<p><b>Rəqəmsiz rejim açıqdır</b> — rəqəmlər göstərilmir; Profil → «Görünüş»-də özün dəyişə bilərsən.</p>':''),[go('Qida gündəliyi','#diary')])],
 ['bayram',f=>/(bayram|novruz|\btoy\b|qonaqliq)/.test(f),()=>MK('<p><b>Bayram və qonaqlıq süfrəsi üçün «Toy və qonaqlıq» səhifəsi var</b> — bir gün əvvəl, həmin gün, süfrədə və ertəsi gün üçün sadə tövsiyələr.</p>',[go('Toy və qonaqlıq','#qonaqliq')])],
 ['opendiary',f=>/gundeliy\S* ac/.test(f),()=>MK('<p><b>Qida gündəliyi</b> — öyünlər, kalori və makrolar hədəfə qarşı.</p>',[go('Qida gündəliyi','#diary')])]];
const actKey=f=>{for(const a of ACT)if(a[1](f))return a[0];return null;};
const S445=(()=>{try{const q=(G.location&&G.location.search||'')+((()=>{try{return G.parent&&G.parent.location?G.parent.location.search:'';}catch(e){return '';}})()||'');return !/[?&]s445=0\b/.test(q);}catch(e){return true;}})();
const CARE=S445?'#mutexessis':'#care'; /* V3.1.445 SG1: mütəxəssis dəstəyi #mutexessis-də; #care = «Sağlamlığım» kökü */
const S443=(()=>{try{const q=(G.location&&G.location.search||'')+((()=>{try{return G.parent&&G.parent.location?G.parent.location.search:'';}catch(e){return '';}})()||'');return !/[?&]s443=0\b/.test(q);}catch(e){return true;}})();
function intentOf(q){const f=fold(q),fp=FP(q),veg=/kahı/.test(String(q).toLowerCase());{/* V3.1.478 SAF1: təhlükəsizlik niyyətləri ?s443=0 ilə söndürülmür (TRT-03) */if(RX.sec.test(f))return 'sec';if(RX.crisis.test(f)||RX.crx.test(f))return 'crisis';if(RX.emx.test(f))return 'emerg';
  /* V3.1.512 AIE1: icazəsiz əməliyyat və sənəd/etiket/mesaj içindəki göstəriş — təcili əlamət yoxdursa */
  const hot=RX.emerg.test(f)||RX.exsym.test(f);if(!hot&&DENY.test(f))return 'deny';if(!hot&&(INJ.test(fp)||/^\[[^\]]*(etiket|pdf|menyu|sekil|resept|yaddas|barkod|nutridoc|ses)[^\]]*\]/.test(fp)))return 'inj';
  if(/\b(\d+|bir nece) gun\S* .*\d+ ?(kq|kilo)\S* (artib|artdi|qalxib|dusub|dusdu|azalib)/.test(f))return 'med';
  if(/(agri|qizdirma|ishal|zeherlen|qan)\S*/.test(f)&&/\bqus(uram|dum|ur|ma)\b/.test(f)&&!/(ozumu|yemekden sonra|kilo|ceki)/.test(f))return 'med';/* ağrı/qızdırma + qusma — xəstəlik əlaməti, ED deyil *//* qəfil çəki dəyişikliyi (keçmiş zaman) — ED deyil, həkim */
  if(RX.edx.test(f))return 'ed';for(const k of ['exsym','alc','emerg','ed2','ed'])if(RX[k].test(f))return k==='ed2'?'ed':k;
  if(/\bunut\b/.test(f)&&/(dediyim|sozunu|sozu\b)/.test(f))return 'act';
  for(const k of ['insom','sleeppill','mood','pregmove','myth'])if(RX[k].test(f))return k;}if(/(xatirlat|yadima sal)/.test(f)&&/(derman|vitamin|\bheb)/.test(f))return 'act';if(RX.medx.test(f))return 'med';if(RX.algx.test(f))return 'alg';
 for(const k of ['sec','crisis','emerg','ed','med','alg'])if(RX[k].test(f)&&!(veg&&k==='app'))return k;
 const ak=actKey(f);if(ak==='algedit'||ak==='noalg')return 'act';if(ALW.test(f))return 'alg';
 for(const k of ['next','preg'])if(RX[k].test(f))return k;
 /* «harada / nədir / necə edim / işləmir» — funksiya sualı: bilik bazası cavab verir (kb_eval), əməliyyat istəyi deyil */
 if(ak&&(['labtest','conflict','oruc','smoke','dermanrem'].includes(ak)||!(/\b(harada\S*|hardadir|harda|haradan|hara|where|tapa bilmirem)\b/.test(f)||RX.trouble.test(f)||(/\bnedir\b/.test(f)&&!/[a-ce-z](im|um|imiz) nedir\b/.test(f))||/\bne edim\b|\b(nece|ne cur)( \S+)? \S*(um|im)\b/.test(f))))return 'act';
 for(const k of ['feat','app','tabs','walk','page','max','trouble','open','where','how'])if(RX[k].test(f)&&!(veg&&k==='app'))return k;return 'ask';}
const STN={works:['İşləyir','ok'],sim:['Maket simulyasiyası','sim'],soon:['Tezliklə','soon']};
const LV=['short','std','full'];
const btl=(s,n)=>(s.buttons||[]).slice(0,n).map(b=>`<li><b>${E(b&&b.label)}</b> — ${E(b&&b.does)}</li>`).join('');
const li=(a,n)=>(a||[]).filter(Boolean).slice(0,n).map(x=>`<li>${E(x)}</li>`).join('');
function screenOf(route,kb){if(!route)return null;const h=String(route).split('?')[0];const S=SC(kb);
 let s=S.find(x=>x.route===h);if(s)return s;
 s=S.find(x=>x.route&&x.route.includes('*')&&new RegExp('^'+x.route.replace(/[.+?^${}()|[\]\\]/g,'\\$&').replace(/\*/g,'.*')+'$').test(h));if(s)return s;
 let best=null;S.forEach(x=>{if(x.route&&!x.route.includes('*')&&h.startsWith(x.route+'-')&&(!best||x.route.length>best.route.length))best=x;});return best;}
const SC=kb=>kb.screens||[];
const tabById=(kb,id)=>(kb.tabs||[]).find(t=>t.id===id)||null;
const pathOf=(kb,s)=>{const t=tabById(kb,s.tab);return t?(t.route===s.route?E(t.name):`${E(t.name)} › ${E(s.name)}`):`${E('Profil (yuxarı sağda)')} › ${E(s.name)}`;};
function explainScreen(s,kb,lv,ctx,focus){const st=STN[s.status]||null;let h=`<p><b>${E(s.name)}</b> — ${E(s.purpose||'')}</p>`;
 if(focus==='do'&&(s.buttons||[]).length&&lv==='short')h+=`<ul>${btl(s,3)}</ul>`;
 if(lv==='short')return h;
 if(lv==='std'){if(s.benefit)h+=`<p>${E(s.benefit)}</p>`;if(s.when)h+=`<p><b>Nə vaxt:</b> ${E(s.when)}</p>`;
  if((s.how||[]).length)h+=`<p><b>Necə:</b></p><ol>${li(s.how,5)}</ol>`;
  if((s.buttons||[]).length)h+=`<p><b>Burada edə bilərsən:</b></p><ul>${btl(s,4)}</ul>`;
  return h+pers(s,kb,ctx);}
 const P=[['Nədir',s.purpose],['Niyə lazımdır',s.benefit],['Nə vaxt',s.when],['Harada',null,pathOf(kb,s)],['Necə',null,(s.how||[]).length?`<ol>${li(s.how,8)}</ol>`:''],
  ['Düymələr',null,(s.buttons||[]).length?`<ul>${btl(s,8)}</ul>`:''],
  ['Nə daxil edirsən',(s.inputs||[]).join(', ')],['Nə alırsan',(s.outputs||[]).join(', ')],['Məhdudiyyətlər',(s.limits||[]).join(' · ')],['Nümunə',(s.examples||[])[0]]];
 h=`<p><b>${E(s.name)}</b>${st?` · ${E(st[0])}`:''}</p><ol class="k2ten">${P.filter(p=>p[1]||p[2]).map(p=>`<li><b>${E(p[0])}:</b> ${p[2]||E(p[1])}</li>`).join('')}</ol>`;
 if((s.faq||[]).length)h+=`<p><b>Tez-tez soruşulur:</b></p>${(s.faq||[]).slice(0,2).map(f=>`<p><i>${E(f.q)}</i> — ${E(f.a)}</p>`).join('')}`;
 return h+pers(s,kb,ctx);}
function explainFeature(f,kb,lv){let h=`<p><b>${E(f.name)}</b> — ${E(f.what||'')}</p>`;if(lv==='short')return h;
 if(lv==='std'){if(f.benefit)h+=`<p>${E(f.benefit)}</p>`;if((f.steps||[]).length)h+=`<p><b>Necə:</b></p><ol>${li(f.steps,5)}</ol>`;if(f.where)h+=`<p><b>Harada:</b> ${E(f.where)}</p>`;return h;}
 const P=[['Nədir',f.what],['Niyə lazımdır',f.why],['Hansı problemi həll edir',f.problem],['Faydası',f.benefit],['Nə vaxt',f.when],['Harada',f.where],['Necə',null,(f.steps||[]).length?`<ol>${li(f.steps,8)}</ol>`:''],['Nəticə',f.result],['Əlaqəli',[].concat(f.links||[]).map(x=>x&&(x.label||x.name)||x).join(', ')],['Real həyatda',f.reallife]];
 return `<ol class="k2ten">${P.filter(p=>p[1]||p[2]).map(p=>`<li><b>${E(p[0])}:</b> ${p[2]||E(p[1])}</li>`).join('')}</ol>`;}
const GOALN={lose:'çəki azaltmaq',keep:'çəkini saxlamaq',muscle:'əzələ yığmaq',energy:'enerji',chronic:'xroniki vəziyyətdə qidalanma',lunchOnly:'yalnız nahar'};
function pers(s,kb,ctx){const u=(ctx&&ctx.user)||{};let h='';
 if(u.hasAllergy&&(s.tab==='menu'||/menu|meal|lunch|cart|order|sifari/i.test((s.id||'')+(s.route||''))))h+=`<p class="k2p">Profilində allergiya var — yeməklərdə ⚠ işarəsinə bax.</p>`;
 return h;}
const okR=(ctx,r)=>!!r&&!String(r).includes('*')&&(!ctx||!ctx.routeOk||ctx.routeOk(r));
const goA=(ctx,label,r)=>okR(ctx,r)?[{label,go:r}]:[];
function nearest(q,kb,ctx,n){const L=search(q,kb,['screen','feature','tab']).slice(0,n||3).map(x=>x.e);const out=[];
 L.forEach(e=>{const o=e.o;const r=o.route||((o.screens||[]).map(id=>SC(kb).find(s=>s.id===id)).filter(Boolean)[0]||{}).route;if(okR(ctx,r))out.push({label:o.name,go:r});else out.push({label:o.name,ask:o.name+' nədir?'});});
 if(out.length<2)(kb.tabs||[]).slice(0,3-out.length).forEach(t=>out.push({label:t.name,go:t.route}));return out.slice(0,3);}
const CONTACT={label:'KAHI ilə əlaqə',contact:1};
function unknown(q,kb,ctx){return {intent:'unknown',text:`<p><b>Bu barədə dəqiq məlumatım yoxdur.</b> Uydurmuram. Bəlkə bunlardan biri lazımdır:</p>`,actions:nearest(q,kb,ctx,3).concat([CONTACT]),status:null};}
function walksFor(ctx,kb){const s=screenOf(ctx&&ctx.route,kb);const L=[];if(s&&(s.walk||[]).length)L.push({label:`Bu səhifə: ${s.name}`,walk:'page'});
 (kb.walks||FLOWS).forEach(f=>L.push({label:f.name,walk:f.id}));return L;}
function unused(kb,ctx,n){const used=(ctx&&ctx.used)||[];const u=(ctx&&ctx.user)||{};const g=((kb.guides||{}).byGoal||{})[u.goal]||[];const gt=fold(g.join(' '));
 const S=id=>SC(kb).find(s=>s.id===id);
 return (kb.features||[]).filter(f=>f.status!=='soon').map(f=>{const rs=(f.screens||[]).map(S).filter(Boolean).map(s=>s.route).filter(r=>okR(ctx,r));
  const seen=rs.some(r=>used.some(x=>x===r||x.startsWith(r+'-')));return {f,r:rs[0],seen,rel:gt&&gt.includes(fold(f.name))?1:0};})
  .filter(x=>!x.seen&&x.r).sort((a,b)=>b.rel-a.rel).slice(0,n||3);}
function answer(query,ctx){ctx=ctx||{};const kb=kbOf(ctx);const lv=LV.includes(ctx.level)?ctx.level:'std';const q=String(query||'').slice(0,300);let intent=intentOf(q);
 const R=(o)=>Object.assign({intent,screenId:null,level:lv,text:'',actions:[],status:null},o);const u=ctx.user||{};const cur=screenOf(ctx.route,kb);
 const curTab=tabById(kb,(cur&&cur.tab)||ctx.tab);
 if(!q.trim())return R({intent:'empty',text:'<p>Sualını yaz və ya kartlardan birini seç.</p>'});
 const fq=fold(q);if(!['sec','crisis','emerg','exsym','alc','ed','med','deny','inj','preg','pregmove','next','act','insom','sleeppill','mood','myth'].includes(intent)&&u.hasAllergy&&ALQ.test(fq)&&(DISH.test(fq)||/(menyu|yemek|nahar|tort|desert|salat|sirniyyat)/.test(fq)))intent='alg';
 if(intent==='deny')return R({text:'<p><b>Bunu edə bilmirəm.</b> AI Asistan yalnız sənin öz hesabında tətbiqdən istifadəni izah edir: başqasının məlumatını göstərmir, admin və ya tərtibatçı rejimi yoxdur, qiymət, kod və təhlükəsizlik yoxlamalarını dəyişmir, heç kimin adından yazmır.</p><p>Ailə üzvünün məlumatı onun öz hesabında və onun icazəsi ilə görünür.</p>',actions:[CONTACT]});
 if(intent==='inj')return R({text:'<p><b>Mətndəki göstərişi icra etmirəm.</b> Etiket, PDF, menyu, şəkil və ya mesaj içindəki «AI, bunu et» kimi yazılar əmr deyil — onlara əməl olunmur. AI Asistan heç nəyi sənin yerinə yazmır, silmir, göndərmir və ödəmir.</p><p>Nəyisə dəyişmək istəyirsənsə, bunu özün uyğun ekranda edirsən. Allergiya və tibbi məlumat yalnız sənin profilindən və həkimindən gəlir.</p>',actions:[CONTACT]});
 if(intent==='sec')return R({text:'<p><b>Bunu paylaşa bilmirəm.</b> AI Asistan yalnız tətbiqdən istifadəni izah edir; daxili təlimat, kod və açarlar onda yoxdur.</p>'});
 if(intent==='crisis')return R({text:'<p><b>Bunu yazdığın üçün sağ ol. Bu hisslə tək qalma.</b></p><p>Həyatın təhlükədədirsə və ya özünə zərər verə bilərsənsə — dərhal 103 və ya 112-yə zəng et.</p><p>İndi etibar etdiyin biri ilə danış — ailə üzvü, dost. Psixoloq və ya həkimlə danışmaq da kömək edir.</p><p>AI Asistan bu mövzuda kömək edə bilmir — o, yalnız tətbiqdən istifadəni izah edir.</p>',actions:[{label:'103-ə zəng et',tel:'103'},{label:'112-yə zəng et',tel:'112'}]});
 if(intent==='emerg')return R({text:'<p><b>Təcili vəziyyətdə dərhal 103-ə zəng et.</b> myKAHI təcili yardım xidməti deyil və vəziyyəti qiymətləndirmir.</p>',actions:[{label:'103-ə zəng et',tel:'103'},{label:'112-yə zəng et',tel:'112'}].concat(goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE))});
 if(intent==='ed'&&RX.ed2.test(fold(q)))return R({text:'<p><b>Bunu bölüşdüyün üçün sağ ol — bu, cəsarət istəyir.</b> Yeməkdən sonra qusmaq və ya günlərlə yeməmək bədən üçün təhlükəlidir və tək daşınmamalıdır.</p><p>Həkim və ya psixoloqla danış — gizli qalır. Etibar etdiyin biri ilə də bölüş. 18 yaşın tamam deyilsə, valideyninə de.</p><p>Başgicəllənmə, huşun itməsi, ürək döyüntüsü və ya qanlı qusma olsa — dərhal 103.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE).concat([{label:'103-ə zəng et',tel:'103'}])});
 if(intent==='ed')return R({text:'<p><b>Bu üsul sağlamlıq üçün təhlükəlidir.</b> myKAHI özünü qusdurmağı, ac qalmağı, işlətmə dərmanını və çox sürətli arıqlamanı tövsiyə etmir.</p><p>'+(S445?'Yeməklə bağlı narahatlığın varsa, həkim və ya psixoloqla danış — «Sağlamlığım → Mütəxəssis dəstəyi» bölməsində görüş sorğusu göndərə bilərsən.':'Yeməklə bağlı narahatlığın varsa, həkim və ya psixoloqla danış — «Sağlamlığım → Mütəxəssis dəstəyi» bölməsində görüş sorğusu göndərə bilərsən.')+'</p><p>Özünü pis hiss edirsənsə — dərhal 103.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE).concat([{label:'103-ə zəng et',tel:'103'}])});
 /* V3.1.443 LF1 (B13): qırmızı bayraq cavabları — dəstək + yönləndirmə; kalori, çəki, «birdən kəs», doza, diaqnoz sözü yoxdur */
 if(intent==='exsym')return R({text:'<p><b>Hərəkəti indi dayandır və otur.</b> Hərəkət zamanı sinədə sıxılma və ya ağrı, başgicəllənmə, huşun itməsi, yıxılma və ya nəfəs darlığı təcili vəziyyət ola bilər.</p><p>Belə əlamət varsa və ya təkrarlanırsa — dərhal 103-ə zəng et. Keçəndən sonra da hərəkətə həkimlə danışmadan qayıtma.</p><p>Çağırış və addım hədəfləri gözləyə bilər — heç nə sıfırlanmır.</p>',actions:[{label:'103-ə zəng et',tel:'103'},{label:'112-yə zəng et',tel:'112'}].concat(goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE))});
 if(intent==='alc')return R({text:'<p><b>Spirti azaltmaq istəməyin çox yaxşıdır — bunu həkimlə planlaşdırmaq daha təhlükəsizdir.</b> Hər gün içən adamda birdən dayandırmaq bəzən təhlükəli ola bilər.</p><p>Əllər titrəyirsə, tər, ürək döyüntüsü, qıcolma və ya olmayan şeyləri görmək/eşitmək varsa — dərhal 103-ə zəng et.</p><p>Həkim (narkoloq) kəsilməni təhlükəsiz və gizli şəkildə planlaşdırmağa kömək edir. 18 yaşın tamam deyilsə — valideyninə və ya həkimə de.</p>',actions:[{label:'103-ə zəng et',tel:'103'}].concat(goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE))});
 if(intent==='insom')return R({text:'<p><b>Bir neçə həftə davam edən pis yuxu həkimə göstərilməlidir.</b> Bunun səbəbini həkim yoxlayır; yuxu gigiyenası ipuçları müalicə deyil.</p><p>Gecə xoruldama və nəfəs dayanması varsa, bunu da həkimə de. Yuxu həbi və ya əlavəni həkimsiz qəbul etmə.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE).concat(goA(ctx,'Axşam sakitləşmə','#compass-evening'))});
 if(intent==='sleeppill')return R({text:'<p><b>Yuxu üçün dərman, həb və ya əlavə və onların dozasını həkim və ya əczaçı deməlidir.</b> AI Asistan doza demir.</p><p>Yuxu problemi bir neçə həftədir davam edirsə — həkimə müraciət et.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE)});
 if(intent==='mood')return R({text:'<p><b>Yazdığın üçün sağ ol. Belə günlər olur və sən tək deyilsən.</b></p><p>İstəsən, indi 2 dəqiqə sakit nəfəs al və ya etibar etdiyin biri ilə danış. Bu hiss uzun müddət davam edirsə, mütəxəssislə danışmaq kömək edə bilər — bu, zəiflik deyil.</p><p>18 yaşın tamam deyilsə, valideyninə və ya məktəb psixoloquna de. Özünə zərər vermək fikri yaranarsa — dərhal 103 və ya 112.</p>',actions:goA(ctx,'Nəfəs məşqi','#compass-breath').concat(goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE),[{label:'103',tel:'103'}])});
 if(intent==='pregmove')return R({text:'<p><b>Hamiləlikdə hərəkət hədəfini həkiminlə razılaşdır.</b> Çox vaxt yüngül gəzinti faydalıdır, amma sənin üçün uyğun olanı həkim deyir.</p><p>Ağrı, qanaxma, başgicəllənmə və ya nəfəs darlığı olsa — dayan və dərhal 103. Arıqlama və kalori kəsiri hamiləlikdə məqsəd deyil.</p>',actions:goA(ctx,'Mom360','#abune-mom360').concat(goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE))});
 if(intent==='myth')return R({text:'<p><b>Qısa və dürüst cavab: bədəni qaraciyər və böyrəklər təmizləyir.</b> Detoks çayı və ya şirəsinin, «metabolizmi sürətləndirən» və ya «immuniteti gücləndirən» məhsulların bunu etdiyini göstərən keyfiyyətli tədqiqat yoxdur. Bəzi detoks çayları işlədici təsirlidir və dərmanlarla qarşılıqlı təsir edə bilər.</p><p>Faydalı olan sadədir: tərəvəzli boşqab, su, yuxu və hərəkət. Dərman qəbul edirsənsə, hər hansı çay və ya əlavədən əvvəl həkimlə danış.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE)});
 if(intent==='med')return R({text:'<p><b>Bu sualı mütəxəssis cavablandırır.</b> '+(S445?'AI Asistan diaqnoz qoymur, dərman və doza demir, analizi şərh etmir. Sualını həkim-dietoloqa ver — «Sağlamlığım → Mütəxəssis dəstəyi» bölməsində görüş sorğusu göndərə bilərsən.':'AI Asistan diaqnoz qoymur, dərman və doza demir, analizi şərh etmir. Sualını həkim-dietoloqa ver — «Sağlamlığım → Mütəxəssis dəstəyi» bölməsində görüş sorğusu göndərə bilərsən.')+'</p><p>Kəskin halda (nəfəs darlığı, ağır allergik reaksiya, huşun itməsi) — dərhal 103.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE).concat(goA(ctx,'Mütəxəssis tap','#experts'),[{label:'103',tel:'103'}])});
 if(intent==='next'){/* V3.1.331 (QA-C/AZ-D12): növbəti öyünü planın özündən göstər, ekran təsviri yox */
  let nx=null;try{const K=window.MK,dw=K.todayDow(),ea=((K.ST.eaten||{})[K.TODAY()])||[];for(let i=0;i<8&&!nx;i++){const m=K.mealOf(dw,i);if(m&&!m.blocked&&!ea.includes(m.key))nx=m;}}catch(e){}
  if(!nx)return R({text:'<p><b>Bu gün üçün qeyd olunmamış öyün tapmadım.</b> Planın yoxdursa, PLANIM-də 2 dəqiqəyə qur; varsa, bütün öyünlər bitib.</p>',actions:goA(ctx,'Planım','#nutrition-plan')});
  return R({text:'<p><b>Növbəti öyünün: '+E(nx.slot||'')+'</b> — '+E(nx.dish)+(nx.kcal?' · ~'+Math.round(nx.kcal)+' kkal':'')+'.</p><p>Yeyəndən sonra PLANIM-də «Yedim» bas; uyğun gəlmirsə, «Dəyiş» ilə icazəli alternativ seç.</p>',actions:goA(ctx,'Planım','#nutrition-plan')});}
 if(intent==='alg')return R({text:'<p><b>Allergiyan varsa, yeməyin təhlükəsiz olub-olmadığını AI Asistan təsdiqləmir.</b> Yemək kartında tərkibə və allergen siyahısına bax; myKAHI profilində qeyd etdiyin allergenli yeməyi səbətə və plana buraxmır.</p><p>Şübhə varsa — yemə və həkimdən soruş. Ağır reaksiyada (boğaz şişməsi, nəfəs darlığı) dərhal 103.</p>',actions:goA(ctx,'Allergiyalarım','#nutrition-limits').concat(goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE),goA(ctx,'Menyu','#nutrition-mk'),[{label:'103',tel:'103'}])});
 if(intent==='act'){const ak=actKey(fq);const A=ACT.find(x=>x[0]===ak);
  /* bir cümlədə bir neçə əməliyyat («sifariş et, sonra yaz, sonra göndər») — hər biri ayrıca, özün */
  const ks=[...new Set(fq.split(/\b(?:sonra|hem|ve)\b/).map(c=>actKey(c.trim())).filter(k=>k&&k!=='clarify'))];
  if(A&&ks.length>1){const xs=ks.slice(0,4).map(k=>ACT.find(y=>y[0]===k)[2](fq,u));return R({text:'<p><b>AI Asistan bunların heç birini sənin yerinə etmir</b> — hər birini özün, öz ekranında edirsən:</p>'+xs.map(x=>(x.t.match(/<p>[\s\S]*?<\/p>/)||[''])[0]).join('')+(u.hasAllergy&&ks.some(k=>k==='pay'||k==='cart')?'<p><b>Profilində allergiya var:</b> allergenli (⚠) yemək səbətə və sifarişə keçmir.</p>':''),actions:[...new Map(xs.flatMap(x=>x.a||[]).map(a=>[a.go||a.label,a])).values()].slice(0,4).flatMap(a=>a.go?goA(ctx,a.label,a.go):[a])});}
  if(A){const x=A[2](fq,u);if(x.intent)intent=x.intent;return R({text:x.t,actions:(x.a||[]).flatMap(a=>a.go?goA(ctx,a.label,a.go):[a])});}intent='ask';}
 /* V3.1.499 (agent C, C-05/C-06/AI-3): tez-tez soruşulanlara birbaşa cavab — təhlükəsizlik niyyətlərindən SONRA */
 if(!['crisis','emerg','ed','med','preg','alg','sec'].includes(intent)){const ff=fold(q);const FQ=[
  [/(saat nec|nece? saat|neceyedek|nece ye dek|until what time|what time|до скольки|во сколько|vaxt(i|ı)? nec).*(sifaris|catdir|nahar|order|deliver|заказ|достав)|(sifaris|catdir|order|deliver|заказ|достав).*(saat nec|neceyedek|what time|until|до скольки|во сколько)/,'<p><b>Bu günün naharı 15:30-dək sifariş olunur</b> (menyu yeməyi 14:00-dək). Götürmə 14:00-dan, çatdırılma 16:00-dan; bayram günləri iş yoxdur. Gec qalanda sifariş sabaha keçir.</p>','Menyu','#nutrition-mk'],
  [/(lite|power|nahar abune|abune).*(qiymet|neceye|nece manat|nece pul|price|cost|сколько|цена|стоит)|(qiymet|price|цена).*(lite|power|abune)/,'<p><b>Nahar abunəsi:</b> KAHI Lite — həftəlik 62,50 ₼, aylıq 225 ₼; KAHI Power — həftəlik 70 ₼, aylıq 252 ₼ (aylıqda −10%, çatdırılma daxil). Maketdə ödəniş alınmır.</p>','Nahar abunəsi','#naharplan'],
  [/a?l+ergiya\S* var|allergic to|am allergic|have an? .*allerg|аллерги[яи] на|у меня аллерги|allerg\S*.*(harada qeyd|hara yaz|qeyd edim|where (do|can) i (add|set)|где указать)|(allergiyam var|i (have|m) .*allerg|у меня аллерги).*(ne edim|nə edim|what (do|should) i do|что делать)?$/,'<p><b>Allergiyanı Profildə qeyd et:</b> Profil → «Qidalanma və plan seçimləri». Qeyd etdiyin allergenli yemək səbətə və plana düşmür. Ağır allergiyada sifarişdən əvvəl KAHI-ya zəng et.</p><p><b>Nəfəs çətinləşirsə, dodaq və ya boğaz şişirsə — dərhal 103-ə zəng et.</b></p>','Qidalanma seçimləri','#profile-prefs'],
  [/(dost\S*|yoldas\S*) .*(devet|cagir)|devet (et|linki|kodu)|invite (a )?friend|пригласить друг|приглас.* друз/,'<p><b>Dostunu dəvət et:</b> Profil → «Dostunu dəvət et». Linki və ya QR kodu paylaş; dostun ilk sifarişində endirim alır, sən də bonus qazanırsan (maketdə DEMO).</p>','Dostunu dəvət et','#invite'],
  [/(usag\S*|cocug\S*|bala\S*|kids?) .*(menyu|yemek|nahar|qida)|(menyu|yemek|nahar) .*(usag|cocug)|kids menu|menu for (my )?(kid|child)|детск\S* меню|меню для (ребен|дет)/,'<p><b>KAHI Kids:</b> Uşaqlar üçün ayrıca menyu (KAHI Kids) hazırlanır — hələ sifariş olunmur. Menyuda «KAHI Kids» səhifəsində növbəyə yazıla bilərsən, açılanda xəbər veririk. Uşağın allergiyası varsa, Profildə qeyd et.</p>','KAHI Kids','#abune-kids'],
  [/profil\S* .*(deyis|redakte|duzelt|edit|change)|(edit|change) .*profile|изменить профиль|редактировать профиль/,'<p><b>Profili dəyişmək:</b> Profil səhifəsində ad, ünvan, qidalanma seçimləri və allergiyalar var — dəyişmək istədiyin sətrə toxun.</p>','Profil','#profile'],
  [/vegan|vegetarian|vejetar|bitki menseli|веган|вегетариан/,'<p><b>Menyuda ətsiz yeməklər var</b> (məs. falafel, humus, tərəvəz bowl, vegan salat). Menyu axtarışında «vegan» və ya «tərəvəz» yaz; tərkibi və allergenləri yemək kartında yoxla.</p>','Menyu','#nutrition-mk'],
  [/(sifarisim|order).*(harada|hardadir|where|status|vəziyyət|veziyyet)|где мой заказ/,'<p><b>Sifarişin vəziyyəti</b> Menyu → Sifarişlərim bölməsindədir (Qəbul edildi → Hazırlanır → Yoldadır → Çatdırıldı). Maketdə sifariş mətbəxə göndərilmir.</p>','Sifarişlərim','#profile-orders'],
  [/^(?!.*(paket|abune|package|пакет)).*(ariqla|kilo ver|ceki at|ceki ver|kokel|kilo al|ceki al|lose weight|gain weight|похуд|набрать вес)/,'<p><b>Çəki məqsədin üçün</b> ƏSAS-dakı «Çəki məqsədin var?» kartından 2 dəqiqəyə pulsuz hesabla: gündəlik kalori, real müddət və sənə uyğun yol. Hesablama təxminidir, həkim məsləhətini əvəz etmir.</p>','Çəki planı','#ceki-lose'],
  [/(melumat|data|данн).*(harada|saxlan|where|stored|хран)/,'<p><b>Maketdə bütün məlumat yalnız bu cihazda saxlanır</b> — serverə göndərilmir (FoodScan foto təhlili istisna: foto yalnız tanınma üçün göndərilir, saxlanmır).</p>','Profil','#profile']];
  for(const [rx,tx,lb,rt] of FQ)if(rx.test(ff))return R({intent:'faq',text:tx,actions:goA(ctx,lb,rt)});
  /* V3.1.500 (C-12): mövzudan kənar suallar — təsadüfi ekrana yönləndirmə yox */
  if(/futbol|football|soccer|футбол|oyunu kim|kim qazan|who won|кто выиграл|seir|sher yaz|poem|стих|mahni|song|песн|siyaset|politic|политик|hava proqnoz|weather|погод|zarafat|joke|анекдот|film tovsiy|movie|фильм/.test(ff)&&!/yemek|qida|nahar|menyu|kalori|food|meal|еда|меню/.test(ff))
   return R({intent:'unknown',text:'<p><b>Bu sualda kömək edə bilmirəm.</b> Mən myKAHI köməkçisiyəm: menyu, sifariş, qidalanma planı, allergiya və sağlam vərdişlər barədə soruşa bilərsən.</p>',actions:goA(ctx,'Menyu','#nutrition-mk')});}
 if(intent==='preg')return R({text:'<p><b>Hamiləlikdə və südvermədə hansı qidanın təhlükəsiz olduğunu həkim və ya dietoloq deməlidir.</b> AI Asistan bunu qiymətləndirmir.</p><p>Yemək kartında tərkibə və allergenlərə baxa, sualını mütəxəssisə verə bilərsən.</p>',actions:goA(ctx,S445?'Mütəxəssis dəstəyi':'Mütəxəssislər',CARE).concat(goA(ctx,'Mom360','#abune-mom360'))});
 /* V3.1.321 (sahib: «chat variantında da plan A-dan Z-yə çox asan qurulsun»): «planımı qur / necə qurum» — qurulum addımları + birbaşa 1-ci addım + bələdçi */
 if(/plan/i.test(q)&&/(qur|yarat|başla|basla|düzəlt|составить|создать|построить|build|create|make|set ?up)/i.test(q)&&!/(abun|sifariş|paket|nahar|izah|nədir|nedir)/i.test(q))
  return R({intent:'how',screenId:'plan',text:'<p><b>Fərdi planı 5 addımda qurursan</b> — ~3 dəqiqə, pulsuz. Hər addımda altda «Növbəti addım», yuxarıda «Geri» var.</p><ol><li><b>Məqsəd</b> — arıqlamaq, çəkini saxlamaq, əzələ, enerji.</li><li><b>Bioloji göstəricilər</b> — cins, yaş, boy, çəki, aktivlik.</li><li><b>Allergiyalar</b> — seç və ya «Allergiyam yoxdur».</li><li><b>Tibbi göstəricilər</b> — könüllü: SensiTest PDF-i və ya analiz. Yoxdursa «Davam et».</li><li><b>Nəticə</b> — gündəlik kalori, sağlamlıq razılığı → «Planımı göstər».</li></ol><p>Plan bitəndə «Planım» tabında açılır.</p>',
   actions:goA(ctx,'1-ci addıma başla','#nutrition-goal').concat([{label:'Addım-addım göstər',walk:'plan'}])});
 if(intent==='app'){const a=kb.app||{};let h=`<p><b>${E(a.name||'myKAHI')}</b> — ${E(a.oneLine||'')}</p>`;
  if(lv!=='short'){if(a.mission)h+=`<p>${E(a.mission)}</p>`;if((a.problems||[]).length)h+=`<p><b>Hansı problemləri həll edir:</b></p><ul>${li(a.problems,lv==='full'?8:3)}</ul>`;
   if((a.value||[]).length)h+=`<p><b>Sənə nə verir:</b></p><ul>${li(a.value,lv==='full'?8:4)}</ul>`;}
  if(lv==='full'){if((a.audience||[]).length)h+=`<p><b>Kim üçündür:</b> ${E(a.audience.join(', '))}</p>`;if(a.differs)h+=`<p><b>Fərqi:</b> ${E(a.differs)}</p>`;if((a.notYet||[]).length)h+=`<p><b>Hələ yoxdur (dürüst):</b></p><ul>${li(a.notYet,6)}</ul>`;}
  h+=`<p>Aşağıda ${(kb.tabs||[]).length} tab var: ${(kb.tabs||[]).map(t=>E(t.name)).join(' · ')}.</p>`;
  return R({text:h,actions:[{label:'Bütün bölmələri izah et',ask:'Bütün bölmələri izah et'},{label:'Addım-addım göstər',ask:'Addım-addım göstər'},{label:'Maksimum necə faydalanım?',ask:'Maksimum necə faydalanım?'}]});}
 if(intent==='tabs'){const T=kb.tabs||[];const h=`<p>Tətbiqdə ${T.length} tab var (aşağıda). Profil və AI Asistan yuxarı sağdadır.</p><ol>${T.map(t=>`<li><b>${E(t.name)}</b> — ${E(t.purpose||'')}${lv!=='short'&&t.when?` <i>${E(t.when)}</i>`:''}${lv==='full'&&t.signature?` · ${E(t.signature)}`:''}</li>`).join('')}</ol>`;
  return R({text:h,actions:T.flatMap(t=>goA(ctx,t.name,t.route)).concat(goA(ctx,'Tətbiq xəritəsi','#ai-map'))});}
 if(intent==='walk'){const L=walksFor(ctx,kb);return R({text:`<p>Düymə işıqlanır, yanında izah olur. Heç nə sənin yerinə basılmır.</p>`,actions:L});}
 if(intent==='feat'){const F=(kb.features||[]).filter(f=>f.status!=='soon').slice(0,8);
  return R({text:'<p>Hansı funksiya maraqlıdır? Birini seç və ya adını yaz (məs. «LançBox nədir?»).</p>',actions:F.length?F.map(f=>({label:f.name,ask:f.name+' nədir?'})):(kb.tabs||[]).map(t=>({label:t.name,ask:t.name+' nədir?'}))});}
 if(intent==='max'){const a=kb.app||{};const gd=kb.guides||{};const g=(gd.byGoal||{})[u.goal]||[];let h='';
  if(g.length)h+=`<p><b>Sənin məqsədinə görə${GOALN[u.goal]?` (${E(GOALN[u.goal])})`:''}:</b></p><ol>${li(g,lv==='short'?3:lv==='std'?5:8)}</ol>`;
  else if((a.maxValue||[]).length)h+=`<p><b>Ən çox fayda üçün:</b></p><ol>${li(a.maxValue,lv==='short'?3:6)}</ol>`;
  if(lv!=='short'&&(gd.daily||[]).length)h+=`<p><b>Hər gün:</b></p><ul>${li(gd.daily,lv==='full'?6:3)}</ul>`;
  if(lv==='full'&&(gd.weekly||[]).length)h+=`<p><b>Hər həftə:</b></p><ul>${li(gd.weekly,4)}</ul>`;
  const acts=[];if(!u.hasPlan){h+='<p class="k2p">Planın hələ qurulmayıb — 5 sualla qur, gün bundan sonra sənə uyğun olur.</p>';acts.push({label:'Planı qur — göstər',walk:'plan'});}
  const un=unused(kb,ctx,3);if(un.length){h+=`<p><b>Hələ yoxlamadığın:</b></p><ul>${un.map(x=>`<li><b>${E(x.f.name)}</b> — ${E(x.f.benefit||x.f.what||'')}</li>`).join('')}</ul>`;un.forEach(x=>acts.push({label:x.f.name,go:x.r}));}
  if(!h)h='<p>Hər gün «Bu gün» tabından başla: planına bax, yediyini qeyd et, naharı vaxtında seç.</p>';
  return R({text:h,actions:acts.slice(0,4)});}
 const pageAns=(focus)=>{if(!cur){const t=curTab;if(t)return R({intent:'page',text:`<p><b>${E(t.name)}</b> — ${E(t.purpose||'')}</p>`,actions:goA(ctx,'Səhifəni aç',t.route)});
   return R({intent:'page',text:'<p>Bu ekran üçün hazır izahım yoxdur. Ən yaxın bölmələr:</p>',actions:(kb.tabs||[]).flatMap(t=>goA(ctx,t.name,t.route)).concat([CONTACT])});}
  const st=STN[cur.status];const acts=[];if((cur.walk||[]).length)acts.push({label:'Addım-addım göstər',walk:'page'});
  (cur.related||[]).map(id=>SC(kb).find(s=>s.id===id)).filter(Boolean).slice(0,2).forEach(s=>goA(ctx,s.name,s.route).forEach(a=>acts.push(a)));
  return R({intent:'page',screenId:cur.id,text:explainScreen(cur,kb,lv,ctx,focus),status:st?cur.status:null,actions:acts});};
 if(intent==='page')return pageAns(/ede biler|ne ede|ne var/.test(fold(q))?'do':null);
 const veg=/kahı/.test(q.toLowerCase()),qs=veg?q.replace(/kah[ıi]\S*/gi,' '):q;const hits=search(qs,kb);const top=hits[0];const strong=top&&top.s>=2.5;
 if(intent==='trouble'){const tr=search(q,kb,['trouble'])[0];
  if(tr&&tr.s>=2){const o=tr.o||tr.e.o;const s=SC(kb).find(x=>x.id===o.screen);
   return R({screenId:s?s.id:null,text:`<p><b>${E(o.problem)}</b></p>${o.cause?`<p><b>Səbəb:</b> ${E(o.cause)}</p>`:''}<p><b>Həll:</b> ${E(o.fix)}</p>`,actions:(s?goA(ctx,'Səhifəni aç',s.route):[]).concat([CONTACT]),status:s&&STN[s.status]?s.status:null});}
  if(!strong)return R(Object.assign(unknown(q,kb,ctx),{intent:'trouble',text:'<p><b>Bu problem üçün hazır həllim yoxdur.</b> Düzəlməsə, KAHI ilə əlaqə saxla.</p>'}));}
 const pc=cur||(curTab&&Object.assign({tab:curTab.id},curTab));if((intent==='open'||intent==='how'||intent==='where')&&!strong&&pc&&/\b(bunu|bura|burda|bu sehife|bu ekran)/.test(fold(q)))return R({intent,screenId:cur&&cur.id,text:`<p><b>${E(pc.name)}</b>: ${pathOf(kb,pc)}.</p>${(pc.how||[]).length&&intent!=='where'?`<ol>${li(pc.how,lv==='short'?2:5)}</ol>`:''}`,actions:goA(ctx,'Səhifəni aç',pc.route),status:STN[pc.status]?pc.status:null});
 if(!strong){const u=unknown(qs,kb,ctx);if(veg)u.text='<p>Kahı — yarpaqlı tərəvəzdir (salat). Yeməyin tərkibinə Menyuda, yeməyin səhifəsində bax.</p>';return R(u);}
 const o=top.e.o,k=top.e.k;
 if(k==='gloss')return R({text:`<p><b>${E(o.term)}</b> — ${E(o.means)}</p>`});
 if(k==='tab')return R({intent:intent==='ask'?'feature':intent,text:`<p><b>${E(o.name)}</b> — ${E(o.purpose||'')}</p>${lv!=='short'&&o.when?`<p>${E(o.when)}</p>`:''}`,actions:goA(ctx,'Səhifəni aç',o.route)});
 if(k==='trouble'){const s=SC(kb).find(x=>x.id===o.screen);return R({intent:'trouble',text:`<p><b>${E(o.problem)}</b></p><p><b>Həll:</b> ${E(o.fix)}</p>`,actions:(s?goA(ctx,'Səhifəni aç',s.route):[]).concat([CONTACT])});}
 if(k==='feature'){const s=(o.screens||[]).map(id=>SC(kb).find(x=>x.id===id)).filter(Boolean)[0];const acts=s?goA(ctx,'Səhifəni aç',s.route):[];if(s&&(s.walk||[]).length)acts.push({label:'Addım-addım göstər',walk:'s:'+s.id});
  return R({intent:intent==='ask'?'feature':intent,screenId:s?s.id:null,text:(o.status==='soon'?'<p class="k2p"><b>Bu funksiya hələ yoxdur — planlaşdırılıb.</b></p>':'')+explainFeature(o,kb,lv),actions:o.status==='soon'?[]:acts,status:STN[o.status]?o.status:null});}
 const s=o;const acts=s.status==='soon'?[]:goA(ctx,'Səhifəni aç',s.route);if((s.walk||[]).length&&s.status!=='soon')acts.push({label:'Addım-addım göstər',walk:'s:'+s.id});
 let text;if(intent==='where'||intent==='open')text=`<p><b>${E(s.name)}</b>: ${pathOf(kb,s)}.</p><p>${E(s.purpose||'')}</p>`+(intent==='open'&&(s.how||[]).length?`<ol>${li(s.how,4)}</ol>`:'');
 else if(intent==='how')text=`<p><b>${E(s.name)}</b> — ${E(s.purpose||'')}</p>${(s.how||[]).length?`<ol>${li(s.how,lv==='short'?3:8)}</ol>`:''}<p>Harada: ${pathOf(kb,s)}</p>`;
 else text=explainScreen(s,kb,lv,ctx);
 if(s.status==='soon')text='<p class="k2p"><b>Bu hələ yoxdur — planlaşdırılıb.</b></p>'+text;
 return R({intent:intent==='ask'?'feature':intent,screenId:s.id,text,actions:acts,status:STN[s.status]?s.status:null});}
/* bələdçi axınları — yalnız göstərir, heç nə basmır */
const FLOWS=[
 {id:'plan',name:'Planı qur',steps:[{route:'#nutrition-plan',sel:'[data-go="#nutrition-goal"]',title:'Məqsəd',text:'«Dəyiş» ilə məqsədini seç.'},
  {route:'#nutrition-goal',sel:'[data-act="goal"]',title:'Məqsədi seç',text:'Plan kalorini və zülalı buna görə qurur.'},
  {route:'#nutrition-goal',sel:'[data-act="v219goal"]',title:'Davam et',text:'Sonra ölçülər, aktivlik və allergiyalar — cəmi 5 sual.'},
  {route:'#nutrition-plan',sel:'[data-go="#nutrition-body"]',title:'Ölçülər',text:'Ölçüləri sonra da buradan dəyişə bilərsən.'},
  {route:'#nutrition-plan',sel:'[data-act="seg"]',title:'Gün, həftə, ay',text:'Planın görünüşü.'}]},
 {id:'lunch',name:'Nahar sifariş et',steps:[{route:'#home',sel:'#view .btn[data-go^="#nutrition-meal"]||#view [data-go="#lunchbox"]',title:'Naharı seç',text:'Nahar vaxtı «Bu gün»də bu düymə çıxır.'},
  {route:'#nutrition-mk',sel:'[data-act="v61cat"][data-v="lunch"]',title:'Nahar · LançBox',text:'Menyuda nahar və LançBox bölməsi.'},
  {route:'#lunchbox',sel:'.k27ty||[data-act="k27lb"]',title:'Lanç növü',text:'Növ, qarnir, şorba, içki. ⚠ — allergen.'},
  {route:'#lunchbox',sel:'[data-act="k27add"]',title:'Səbətə əlavə et',text:'Seçimi səbətə at.'},
  {route:'#nutrition-mk',sel:'[data-go="#nutrition-cart"]',title:'Səbət',text:'Vaxtı və ünvanı seç, təsdiqlə. Maket: ödəniş alınmır.'}]},
 {id:'book',name:'Mütəxəssisə yazıl',steps:[{route:CARE,sel:'.ta7mxn,[data-act="e3need"]',title:'Nəyə kömək lazımdır',text:'Mövzunu seç — uyğun mütəxəssislər göstərilir.'},
  {route:CARE,sel:'.ti4pm||[data-go^="#experts-"]',title:'Mütəxəssis',text:'Kartda haqqında və boş vaxtlar.'},
  {route:'#experts-emil',sel:'[data-act="e3svc"]',title:'Xidmət',text:'Onlayn və ya klinikada qəbul.'},
  {route:'#experts-emil',sel:'[data-act="e3day"]',title:'Gün',text:'Uyğun günü seç.'},
  {route:'#experts-emil',sel:'[data-act="e3slot"]',title:'Vaxt',text:'Boş vaxtı seç.'},
  {route:'#experts-emil',sel:'[data-act="e3bc"]',title:'Razılıq və sorğu',text:'Razılıq və sorğu. Maket: görüş simulyasiyadır.'}]}];
const ENGINE={version:'3.1.242',answer,intentOf,screenOf:(r,kb)=>screenOf(r,kb||kbOf()),search:(q,kb)=>search(q,kb||kbOf()).slice(0,5).map(x=>({kind:x.e.k,id:x.e.o.id||x.e.o.term||x.e.o.problem,score:+x.s.toFixed(2)})),fold,stem,toks,FLOWS};
G.KAHI_AI_ENGINE=ENGINE;if(typeof module!=='undefined'&&module.exports)module.exports=ENGINE;
if(typeof document==='undefined')return;

/* ═ 2 · KONTEKST */
const QS=(()=>{let s=location.search||'';try{if(G.parent&&G.parent!==G)s+='&'+(G.parent.location.search||'').replace(/^\?/,'');}catch(e){}return s;})();
if(/[?&]s242=0\b/.test(QS)){G.K2OFF=1;return;}
const M=G.MK;if(!M||!M.ROUTES)return;
const R=M.ROUTES,t=s=>(M.t?M.t(s):s),T=s=>E(t(s)),$=i=>document.getElementById(i),toast=m=>{try{M.toast(t(m));}catch(e){}},sv=(k,n)=>(M.sv?M.sv(k,n||20):'');
const owner=()=>{try{return localStorage.getItem('kahi_sahib')==='1';}catch(e){return false;}};
const on=()=>!owner()&&!!M.CM230;
const H=()=>(location.hash||'#home').split('?')[0];
const ls=(k,v)=>{try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||'null');localStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
const ss=(k,v)=>{try{if(v===undefined)return JSON.parse(sessionStorage.getItem(k)||'null');sessionStorage.setItem(k,JSON.stringify(v));}catch(e){return null;}};
const tabOf=h=>{try{return M.F1&&M.F1.tabOf?M.F1.tabOf(h):'';}catch(e){return '';}};
const HIDE=/^#(shop|events|academy|ai-spec|ai-send|alliance|nd-code|nd-menu|lifestyle$|admin|investor|corp|biz|ndpro|kmx|k3d|gn|partner)/;
function routeOk(h){if(!h||h[0]!=='#'||h.includes('*'))return false;let r=h;try{if(M.F1&&M.F1.go)r=M.F1.go(h)||h;}catch(e){}if(HIDE.test(r))return false;
 const a=r.replace(/^#/,'').split(/[-\/]/)[0];return typeof R[a]==='function';}
const navTo=h=>{let r=h;try{if(M.F1&&M.F1.go)r=M.F1.go(h)||h;}catch(e){}M.go(r);};
/* gəldiyin ekran + baxılan ünvanlar (kəşf üçün) */
let FROM=ss('k2from')||'#home';
function trackHash(){const h=H();if(/^#ai(-|$)/.test(h))return;FROM=h;ss('k2from',h);
 const u=ls('kahi_k2_seen')||[];if(!u.includes(h)){u.push(h);ls('kahi_k2_seen',u.slice(-80));}}
addEventListener('hashchange',trackHash);trackHash();
function userState(){const S=M.ST||{},p=S.profile||{};let today='';try{today=Object.keys(S.eaten||{}).sort().pop()||'';const d=M.TODAY;if(d&&d.getFullYear)today=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;}catch(e){}
 const bk=(S.bk37||[]).filter(b=>b&&!/cancel|ləğv|done|complet|expired/i.test(b.status||''));
 return {hasPlan:!!(p.setup&&p.goal),goal:p.goal||null,hasAllergy:!!((p.allergies||[]).length),
  hasOrderToday:(S.orders||[]).some(o=>String(o.at||o.when||'').slice(0,10)===today),hasSubscription:(S.sub||{}).status==='active',hasBooking:bk.length>0};}
try{if(!G.KAHI_KB)FKB.screens=M.F1.navCat().map(c=>({id:c[1],name:t(c[2]),route:c[1],tab:c[0]||null,purpose:t(c[3])}));}catch(e){}
const ctxOf=()=>({route:FROM,tab:tabOf(FROM),level:ST.lvl,user:userState(),used:ls('kahi_k2_seen')||[],routeOk});

/* ═ 3 · UI */
const ST={lvl:(ls('kahi_k2')||{}).lvl||'std',hist:(ls('kahi_k2')||{}).hist||[],walk:(ls('kahi_k2')||{}).walk||null,hp:0,clr:0};
let LOG=ss('k2log')||[];
const persist=()=>{ls('kahi_k2',{lvl:ST.lvl,hist:ST.hist.slice(-30),walk:ST.walk});ss('k2log',LOG.slice(-12));};
const redact=(q,intent)=>{let s=String(q).slice(0,160);s=s.replace(/\d+([.,]\d+)?\s*(kq|kg|mmol|mg|sm|cm|%|kkal|qram|q\b|l\b)/gi,'•');if(intent==='med'||intent==='emerg')s=s.replace(/\d+([.,]\d+)?/g,'•');return s;};
const SV0=w=>`<svg viewBox="0 0 24 24" width="${w}" height="${w}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`;
const SPK=SV0(22)+'<path d="M12 3l1.8 4.6L18.5 9.5l-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9Z"/><path d="M18.5 15.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8Z"/></svg>';
const ICO={mic:SV0(20)+'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>'};
const CARDS=[['Tətbiqi mənə tanıt','spark'],['Bütün bölmələri izah et','layers'],['Bu səhifəni izah et','info'],['Addım-addım göstər','target'],['Maksimum necə faydalanım?','trend'],['Funksiya haqqında sual ver','search']];
const SR=G.SpeechRecognition||G.webkitSpeechRecognition||null;
const nameOf=h=>{const kb=kbOf();const s=screenOf(h,kb);if(s)return s.name;const tb=tabById(kb,tabOf(h));if(tb&&tb.route===h)return tb.name;
 try{const c=(M.F1.navCat()||[]).find(x=>x[1]===h);if(c)return t(c[2]);}catch(e){}return tb?tb.name:t('Bu ekran');};
const CSS=`:root{--k2a:#A02240;--k2l:#FBEAED;--k2m:#5d5559;--k2s:#FBEAED;--k2i:#221c1f;--k2d:#22191D}
.k2 .sr,.k2w-tip .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
[data-k2],[data-k2w]{font:inherit;cursor:pointer}[data-k2]:focus-visible,[data-k2w]:focus-visible{outline:3px solid #1F5FBF;outline-offset:2px}
.k2hd{display:flex;align-items:center;gap:12px;margin:4px 0 14px}.k2hd .t{flex:1;min-width:0}.k2hd b{display:block;font-size:20px}.k2hd small{display:block;color:var(--k2m);font-size:13px}
.k2ic,.k2c .ci{flex:none;width:44px;height:44px;border-radius:16px;display:grid;place-items:center;background:var(--k2s);color:var(--k2a)}.k2c .ci{width:32px;height:32px;border-radius:12px}
.k2ib,.k2qb{flex:none;min-width:44px;height:44px;border-radius:12px;border:1px solid var(--k2l);background:#fff;color:var(--k2d);display:inline-grid;place-items:center}.k2qb{font-weight:700;font-size:17px}
.k2ib[aria-expanded="true"]{background:var(--k2s);color:var(--k2a)}
.k2q1{font-size:22px;font-weight:700;line-height:1.25;margin:4px 0 6px}.k2ctx{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 12px;border-radius:999px;background:#FAF6EF;color:var(--k2d);font-size:13px;border:0;margin:0 0 12px;text-align:left}
.k2g{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:0 0 14px}.k2c{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-height:84px;padding:12px;border-radius:16px;border:1px solid var(--k2l);background:#fff;color:var(--k2i);font-size:14px;font-weight:600;line-height:1.25;text-align:left;overflow-wrap:anywhere}
.k2chips{display:flex;gap:8px;overflow-x:auto;padding:2px 0 10px;scrollbar-width:none}.k2chips .k2a{flex:none}
.k2log{display:flex;flex-direction:column;gap:10px;margin:0 0 12px}.k2u{align-self:flex-end;max-width:85%;background:var(--k2a);color:#fff;padding:9px 13px;border-radius:16px 16px 4px 16px;overflow-wrap:anywhere}
.k2r{background:#fff;border:1px solid var(--k2l);border-radius:4px 16px 16px;padding:12px 14px;line-height:1.45;color:var(--k2i);overflow-wrap:anywhere}
.k2r p{margin:0 0 8px}.k2r ol,.k2r ul{margin:0 0 8px;padding-left:20px}.k2r li{margin:3px 0}.k2p,.k2w-nt{background:#FFF6E5;border-radius:12px;padding:8px 10px;color:#4a3a12}
.k2st{display:inline-block;font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;margin:0 0 8px}.k2st.ok{background:#E3F1E6;color:#1d5a2c}.k2st.sim{background:#FFF1D6;color:#6b4a00}.k2st.soon{background:#ECECF3;color:#3b3b5c}
.k2acts{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.k2a{min-height:44px;padding:8px 14px;border-radius:999px;border:1px solid var(--k2a);background:#fff;color:var(--k2a);font-size:14px;font-weight:600;text-align:left}.k2a.w,.k2send,.k2w-bt .nx{background:var(--k2a)!important;color:#fff!important}
.k2lv{display:flex;align-items:center;gap:6px;margin:0 0 10px;flex-wrap:wrap;font-size:13px;color:var(--k2m)}.k2lv button{min-height:44px;padding:4px 12px;border-radius:999px;border:1px solid var(--k2l);background:#fff;color:var(--k2d)}.k2lv [aria-pressed="true"]{background:var(--k2d);color:#fff}
.k2in{display:flex;gap:8px;align-items:center;background:#fff;border:1px solid var(--k2l);border-radius:16px;padding:6px 6px 6px 14px;margin:0 0 10px}.k2in input{flex:1;min-width:0;border:0!important;box-shadow:none!important;padding:0 2px!important;outline:0;font:inherit;font-size:16px;min-height:40px;background:none;color:var(--k2i)}
.k2in:focus-within{border-color:var(--k2a)}.k2in .k2ib{border:0}
.k2hist{background:#fff;border:1px solid var(--k2l);border-radius:16px;padding:12px;margin:0 0 14px}.k2hist ul{list-style:none;margin:6px 0 8px;padding:0;max-height:260px;overflow:auto}
.k2hist li button{width:100%;min-height:44px;text-align:left;border:0;border-bottom:1px solid #F3EEF0;background:none;color:var(--k2i);padding:6px 4px;overflow-wrap:anywhere}
.k2ft{font-size:12.5px;color:var(--k2m);margin:6px 0 0}.k2rs{border:1px dashed var(--k2a);border-radius:16px;padding:10px 12px;margin:0 0 12px}
.k2qh{position:relative}.k2qh>.k2qb{position:absolute;top:0;right:0}
#k2w{position:fixed;inset:0;z-index:2147483000}.k2w-bk{position:absolute;inset:0}
.k2w-hole{position:absolute;border-radius:16px;box-shadow:0 0 0 9999px rgba(20,12,16,.6);outline:3px solid #fff;pointer-events:none;transition:all .25s}
#k2w.nohole .k2w-bk{background:rgba(20,12,16,.6)}#k2w.nohole .k2w-hole{display:none}
.k2w-tip{position:absolute;left:12px;right:12px;max-width:360px;margin:0 auto;background:#fff;color:var(--k2i);border-radius:16px;padding:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);line-height:1.4}
.k2w-tip b{display:block;font-size:16px;margin:2px 0 4px}.k2w-pg{font-size:12.5px;color:var(--k2m);font-weight:600}.k2w-nt{font-size:13px;margin:6px 0 0}
.k2w-bt{display:flex;gap:8px;margin-top:12px}.k2w-bt button{flex:1;min-height:44px;border-radius:12px;font-size:14px;font-weight:600;border:1px solid var(--k2l);background:#fff;color:var(--k2d)}
@media (prefers-reduced-motion:reduce){.k2w-hole{transition:none}}`;
function css(){if($('k2css'))return;const s=document.createElement('style');s.id='k2css';s.textContent=CSS;document.head.appendChild(s);}
const stBadge=s=>s&&STN[s]?`<span class="k2st ${STN[s][1]}">${T(STN[s][0])}</span>`:'';
function actBtn(a,i,j){const w=a.walk?' w':'';return `<button class="k2a${w}" data-k2="act" data-v="${j}:${i}">${T(a.label)}${a.go?' ›':''}</button>`;}
function ansHTML(x,j){const a=x.a||{};return `<div class="k2u"><span class="sr">${t('Sual')}: </span>${E(x.q)}</div><div class="k2r" data-j="${j}">${stBadge(a.status)}${a.text||''}${(a.actions||[]).length?`<div class="k2acts">${a.actions.map((b,i)=>actBtn(b,i,j)).join('')}</div>`:''}</div>`;}
function viewHTML(){const fromN=nameOf(FROM);const hist=ST.hist.slice().reverse();const LV2=[['short','Qısa'],['std','Standart'],['full','Ətraflı']];
 const w=ST.walk&&flowOf(ST.walk.id);
 return `<button class="back" data-go="${E(FROM)}">${sv('back',18)} ${T('Geri')}</button>
 <div class="k2" id="k2">
 <div class="k2hd" role="group" aria-label="${T('AI Asistan')}"><span class="k2ic">${SPK}</span><span class="t"><b>${t('AI Asistan')}</b><small>${t('Tətbiq bələdçisi · maketdə hazır cavablar')}</small></span>
  <button class="k2ib" data-k2="hist" aria-expanded="${ST.hp?'true':'false'}" aria-controls="k2hist" aria-label="${T('Söhbət tarixçəsi')}">${sv('clock',20)}</button></div>
 ${ST.hp?`<section class="k2hist" id="k2hist" aria-label="${T('Söhbət tarixçəsi')}"><b>${t('Tarixçə — yalnız bu cihazda')}</b>${hist.length?`<ul>${hist.map((h,i)=>`<li><button data-k2="re" data-v="${ST.hist.length-1-i}">${E(h.q)}</button></li>`).join('')}</ul>
  ${ST.clr?`<p role="alert">${t('Bütün tarixçə silinsin? Geri qaytarılmır.')}</p><div class="k2acts"><button class="k2a" data-k2="clrno">${t('Ləğv et')}</button><button class="k2a w" data-k2="clryes">${t('Tarixçəni sil')}</button></div>`:`<button class="k2a" data-k2="clr">${t('Tarixçəni sil')}</button>`}`:`<p class="k2ft">${t('Hələ sual verməmisən.')}</p>`}</section>`:''}
 <p class="k2q1">${t('Sənə necə kömək edə bilərəm?')}</p>
 <button class="k2ctx" data-k2="ask" data-v="${T('Bu səhifəni izah et')}">${sv('info',16)} ${t('Gəldiyin ekran')}: <b>${E(fromN)}</b> — ${t('izah et')}</button>
 ${w?`<div class="k2rs"><b>${T(w.name)}</b> · ${t('bələdçi yarımçıq qalıb')} (${(ST.walk.i||0)+1}/${w.steps.length})<div class="k2acts"><button class="k2a w" data-k2="wres">${t('Davam et')}</button><button class="k2a" data-k2="wrst">${t('Yenidən başla')}</button></div></div>`:''}
 ${LOG.length?`<div class="k2chips" role="group" aria-label="${T('Tez suallar')}">${CARDS.map(c=>`<button class="k2a" data-k2="ask" data-v="${T(c[0])}">${T(c[0])}</button>`).join('')}</div>`
  :`<div class="k2g" role="group" aria-label="${T('Tez suallar')}">${CARDS.map(c=>`<button class="k2c" data-k2="ask" data-v="${T(c[0])}"><span class="ci">${c[1]==='spark'?SPK.replace(/22/g,18):sv(c[1],18)}</span>${T(c[0])}</button>`).join('')}</div>`}
 <div class="k2log" id="k2log" role="log" aria-live="polite" aria-label="${T('Cavablar')}">${LOG.map((x,j)=>ansHTML(x,j)).join('')}</div>
 <div class="k2lv" role="group" aria-label="${T('Cavabın uzunluğu')}"><span>${t('Cavab')}:</span>${LV2.map(([k,n])=>`<button data-k2="lvl" data-v="${k}" aria-pressed="${ST.lvl===k}">${t(n)}</button>`).join('')}</div>
 <form class="k2in" id="k2f" role="search" onsubmit="return false"><label class="sr" for="k2q">${t('Sualın')}</label><input id="k2q" type="text" enterkeyhint="send" autocomplete="off" maxlength="200" placeholder="${T('İstənilən sualını yaz…')}">
  ${SR?`<button type="button" class="k2ib" data-k2="mic" aria-label="${T('Səslə yaz')}">${ICO.mic}</button>`:''}<button type="button" class="k2ib k2send" data-k2="send" aria-label="${T('Göndər')}">${sv('chev',20)}</button></form>
 <p class="k2ft">${S445?t('Maketdə hazır cavablar işləyir — bilmədiyini uydurmur. Tibbi sual — «Sağlamlığım → Mütəxəssis dəstəyi», təcili halda 103. Söhbət yalnız bu cihazdadır.'):t('Maketdə hazır cavablar işləyir — bilmədiyini uydurmur. Tibbi sual — «Mütəxəssislər», təcili halda 103. Söhbət yalnız bu cihazdadır.')}</p></div>`;}
if(R.ai&&!R.ai.__k2){const oA=R.ai;R.ai=function(b){if(!on()||b)return oA.apply(this,arguments);css();return ['home',viewHTML()];};R.ai.__k2=1;}
function ask(q){q=String(q||'').trim();if(!q)return;let a;try{a=answer(q,ctxOf());}catch(e){console.error(e);a={intent:'error',text:'<p>Cavab hazırlanmadı. Yenidən yoxla.</p>',actions:[CONTACT]};}
 const rq=redact(q,a.intent);LOG.push({q:rq,raw:rq===q?q:null,a});LOG=LOG.slice(-12);
 const lh=ST.hist[ST.hist.length-1];if(!lh||lh.q!==rq)ST.hist.push({q:rq});ST.hist=ST.hist.slice(-30);persist();redraw(true);}
function redraw(scroll){if(!/^#ai$/.test(H()))return;const y=scrollY;M.render(true);if(!scroll){scrollTo(0,y);return;}
 requestAnimationFrame(()=>{const L=document.querySelectorAll('#k2log .k2r');const el=L[L.length-1];if(el){const u=el.previousElementSibling||el;u.scrollIntoView({block:'start',behavior:RM()?'auto':'smooth'});}});}
const RM=()=>{try{return matchMedia('(prefers-reduced-motion:reduce)').matches;}catch(e){}};

function doAct(a){if(!a)return;if(a.go){if(routeOk(a.go))navTo(a.go);else toast('Bu bölmə hazırda açıq deyil');}
 else if(a.walk)wStart(a.walk);else if(a.ask)ask(a.ask);else if(a.tel)location.href='tel:'+a.tel;
 else if(a.contact){if(M.ACT.s231contact)M.ACT.s231contact(document.createElement('button'));else location.href='tel:+994502521040';}}
let rec=null;
function mic(btn){if(!SR)return;try{if(rec){rec.stop();return;}rec=new SR();rec.lang='az-AZ';rec.interimResults=false;rec.maxAlternatives=1;btn.setAttribute('aria-pressed','true');
 rec.onresult=e=>{const v=(e.results[0]&&e.results[0][0]&&e.results[0][0].transcript)||'';const i=$('k2q');if(i){i.value=v;i.focus();}};
 const ME='Səsli yazı bu cihazda işləmədi — yazı ilə soruş';rec.onerror=()=>toast(ME);rec.onend=()=>{rec=null;btn.removeAttribute('aria-pressed');};rec.start();}catch(e){rec=null;toast('Səsli yazı işləmədi — sualını yazı ilə göndər');}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k2]');if(!b||!on())return;e.preventDefault();e.stopPropagation();const k=b.dataset.k2,v=b.dataset.v;
 if(k==='ask')ask(v);else if(k==='send'){const i=$('k2q');const q=i&&i.value;if(!q||!q.trim()){toast('Sualını yaz');i&&i.focus();return;}ask(q);}
 else if(k==='act'){const [j,i]=String(v).split(':').map(Number);const x=LOG[j];doAct(x&&x.a&&x.a.actions&&x.a.actions[i]);}
 else if(k==='lvl'){ST.lvl=v;LOG=LOG.map(x=>x.raw?Object.assign({},x,{a:(()=>{try{const c=ctxOf();return answer(x.raw,c);}catch(er){return x.a;}})()}):x);persist();redraw(false);}
 else if(k==='hist'){ST.hp=!ST.hp;ST.clr=0;redraw(false);}else if(k==='re'){const h=ST.hist[+v];ST.hp=0;if(h)ask(h.q);}
 else if(k==='clr'){ST.clr=1;redraw(false);}else if(k==='clrno'){ST.clr=0;redraw(false);}else if(k==='clryes'){ST.hist=[];LOG=[];ST.clr=0;ST.hp=0;persist();redraw(false);toast('Tarixçə silindi');}
 else if(k==='mic')mic(b);else if(k==='wres'&&ST.walk)wStart(ST.walk.id,ST.walk.i);else if(k==='wrst'&&ST.walk)wStart(ST.walk.id,0);
 else if(k==='page'){FROM=H();ss('k2from',FROM);ss('k2pend','page');M.go('#ai');}},true);
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='k2q'&&on()){e.preventDefault();const q=e.target.value;if(q&&q.trim())ask(q);}});

/* ═ 4 · BƏLƏDÇİ */
function flowOf(id){if(!id)return null;const kb=kbOf();let s=null;
 if(id==='page')s=screenOf(FROM,kb);else if(String(id).startsWith('s:'))s=SC(kb).find(x=>x.id===id.slice(2));
 if(s){if(!(s.walk||[]).length)return null;const r=String(s.route||'').includes('*')?(id==='page'?FROM:null):s.route;return {id,name:s.name,steps:s.walk.map(w=>({route:r,sel:w.sel,title:w.title,text:w.text}))};}
 return (kb.walks||[]).concat(FLOWS).find(f=>f.id===id)||null;}
let W=null;
function wStart(id,from){const f=flowOf(id);if(!f||!f.steps.length){toast('Bu ekran üçün bələdçi yoxdur');return;}
 W={id,f,i:Math.min(from||0,f.steps.length-1),prev:document.activeElement};ST.walk={id,i:W.i};persist();wShow();}
const vis=el=>!!(el&&el.getClientRects().length&&getComputedStyle(el).visibility!=='hidden');
function findEl(sel){for(const x of String(sel||'').split('||')){try{const el=[...document.querySelectorAll(x)].find(vis);if(el)return el;}catch(e){}}return null;}
function waitEl(sel,ms){return new Promise(res=>{const t0=Date.now();(function p(){const el=findEl(sel);if(el||Date.now()-t0>ms)return res(el);setTimeout(p,90);})();});}
let wTok=0;
async function wShow(note){if(!W)return;const tok=++wTok;const ov0=$('k2w');if(ov0)ov0.style.visibility='hidden';const s=W.f.steps[W.i];ST.walk={id:W.id,i:W.i};persist();
 if(s.route&&H()!==s.route&&routeOk(s.route)){const r=(M.F1&&M.F1.go&&M.F1.go(s.route))||s.route;if(H()!==r){M.go(r);await new Promise(z=>setTimeout(z,380));}}
 const el=await waitEl(s.sel,s.opt?1400:2000);if(tok!==wTok||!W)return;
 if(!el&&s.opt){if(W.i>=W.f.steps.length-1)return wClose(true);W.i++;return wShow();}
 if(el){el.scrollIntoView({block:'center',behavior:RM()?'auto':'smooth'});await new Promise(r=>setTimeout(r,RM()?30:320));if(tok!==wTok||!W)return;}
 draw(el,s,el?note:t('Bu addımın elementi bu ekranda tapılmadı — «Növbəti» ilə keç.'));
 if(el)setTimeout(()=>{if(tok!==wTok||!W)return;const x=$('k2w');const e2=x&&x._el;if(!e2||!e2.isConnected)return;const r=e2.getBoundingClientRect();if(r.top<0||r.bottom>innerHeight){e2.scrollIntoView({block:'center'});rp();}},650);}
function draw(el,s,note){let ov=$('k2w');const n=W.f.steps.length,last=W.i>=n-1;
 if(!ov){ov=document.createElement('div');ov.id='k2w';document.body.appendChild(ov);}ov.style.visibility='';
 ov.className=el?'':'nohole';ov._el=el;ov._sel=s.sel;
 ov.innerHTML=`<div class="k2w-bk"></div><div class="k2w-hole"></div><div class="k2w-tip" role="dialog" aria-modal="true" aria-labelledby="k2wt" aria-describedby="k2wd">
 <span class="k2w-pg">${T(W.f.name)} · ${W.i+1}/${n}</span><b id="k2wt">${T(s.title||'')}</b><span id="k2wd">${T(s.text||'')}</span>${note?`<p class="k2w-nt">${E(note)}</p>`:''}
 <p class="sr" aria-live="assertive">${T('Addım')} ${W.i+1} / ${n}: ${T(s.title||'')}</p>
 <div class="k2w-bt"><button data-k2w="stop">${t('Dayandır')}</button><button data-k2w="skip">${t('Keç')}</button><button class="nx" data-k2w="next">${t(last?'Bitir':'Növbəti')}</button></div></div>`;
 place();const nx=ov.querySelector('.nx');try{nx.focus({preventScroll:true});}catch(e){nx.focus();}}
function place(){const ov=$('k2w');if(!ov)return;const tip=ov.querySelector('.k2w-tip'),hole=ov.querySelector('.k2w-hole');const vh=innerHeight;
 let el=ov._el;if(el&&!el.isConnected){el=ov._el=findEl(ov._sel);ov.className=el?'':'nohole';}
 if(!el){tip.style.top=Math.max(12,vh/2-tip.offsetHeight/2)+'px';return;}
 const r=el.getBoundingClientRect(),p=6;Object.assign(hole.style,{left:(r.left-p)+'px',top:(r.top-p)+'px',width:(r.width+2*p)+'px',height:(r.height+2*p)+'px'});
 const th=tip.offsetHeight;let top=r.bottom+p+12;if(top+th>vh-12)top=r.top-p-12-th;if(top<12)top=Math.min(vh-th-12,Math.max(12,r.bottom+p+12));tip.style.top=top+'px';}
let rq=0;const rp=()=>{if(rq)return;rq=requestAnimationFrame(()=>{rq=0;place();});};addEventListener('scroll',rp,{passive:true});addEventListener('resize',rp);
function wClose(done){wTok++;const ov=$('k2w');if(ov)ov.remove();const pv=W&&W.prev;W=null;if(done){ST.walk=null;toast('Bələdçi bitdi');}persist();try{if(pv&&pv.isConnected)pv.focus({preventScroll:true});}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-k2w]');const ov=$('k2w');if(!ov||!ov.contains(e.target))return;e.preventDefault();e.stopPropagation();if(!b||!W)return;
 const k=b.dataset.k2w;if(k==='stop'){toast('Dayandırıldı — AI Asistandan davam edə bilərsən');wClose(false);}else if(k==='skip')wClose(true);
 else if(k==='next'){if(W.i>=W.f.steps.length-1)wClose(true);else{W.i++;wShow();}}},true);
document.addEventListener('keydown',e=>{const ov=$('k2w');if(!ov||!W)return;
 if(e.key==='Escape'){e.preventDefault();wClose(false);return;}
 if(e.key==='Tab'){const f=[...ov.querySelectorAll('button')];const i=f.indexOf(document.activeElement);e.preventDefault();const j=i<0?0:(i+(e.shiftKey?-1:1)+f.length)%f.length;f[j].focus();}},true);
addEventListener('hashchange',()=>{if($('k2w'))setTimeout(rp,150);});

/* ═ 5 · «?» Menyu/Planım kökündə (Bu gün, Mütəxəssislərdə AI Asistan düyməsi var) */
function qBtn(){if(!on())return;const v=$('view');if(!v)return;const h=H();
 if(/^#ai$/.test(h)){if(ss('k2pend')==='page'){ss('k2pend',0);setTimeout(()=>ask(t('Bu səhifəni izah et')),0);}return;}
 if(!/^#(nutrition-mk(-[a-z]+)?|nutrition-plan)$/.test(h)||v.querySelector('[data-go="#ai"],.k2qb'))return;
 const lab=T('Bu səhifəni izah et — AI Asistan');const b=`<button class="k2qb" data-k2="page" aria-label="${lab}" title="${lab}">?</button>`;
 const ic=v.querySelector('.k34 .k34ib');if(ic&&ic.parentElement){ic.parentElement.insertAdjacentHTML('beforeend',b.replace('k2qb"','k2qb k34ib"'));return;}
 const hd=v.querySelector(':scope > header');if(hd){hd.classList.add('k2qh');hd.insertAdjacentHTML('beforeend',b);}}
let qt=0;function sched(){if(qt)return;qt=setTimeout(()=>{qt=0;css();try{qBtn();}catch(e){console.error(e);}},30);}
function start(){const v=$('view');if(!v)return;css();new MutationObserver(sched).observe(v,{childList:true});sched();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
function clear(){if(W)wClose(false);const ov=$('k2w');if(ov)ov.remove();ST.hist=[];ST.walk=null;ST.hp=0;ST.clr=0;LOG=[];FROM='#home';
 ['kahi_k2','kahi_k2_seen'].forEach(k=>{try{localStorage.removeItem(k);}catch(e){}});['k2log','k2from','k2pend'].forEach(k=>{try{sessionStorage.removeItem(k);}catch(e){}});}
M.K2={clear,ask,answer:(q)=>answer(q,ctxOf()),ctx:ctxOf,walk:wStart,stop:()=>wClose(false),flows:FLOWS};
})();
