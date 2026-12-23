/* myKAHI service worker (M9, 15 §6.3) — build.mjs (KAHI_TARGET=web) versiyanı və precache siyahısını yazır.
   - app shell (index + hash-li JS/CSS + offline.html) quraşdırmada keşə alınır → internetsiz soyuq açılış;
   - i18n, şəkillər: keşdən dərhal, arxada yenilənir (stale-while-revalidate);
   - köhnə görünüş (legacy/) və owner.html: əvvəl şəbəkə, yoxdursa keş, o da yoxdursa offline.html;
   - yeni versiya özü aktivləşmir: tətbiq «Yeni versiya var — yenilə» deyir, istifadəçi basanda 'skip' gəlir.
   localStorage/Preferences-ə toxunmur — yeniləmədə məlumat silinmir (T16). Köhnə iPhone linkinin «mykahi-*» keşləri silinir. */
const V = '76795520cd', PRE = ["./","index.html","offline.html","manifest.webmanifest","icon-180.png","assets/c/Brands.CAKQGXPE.js","assets/c/Orders.HCO3AYMN.js","assets/c/PlanRoot.DTW23O3T.js","assets/c/DishScreen.7NPZW6UH.js","assets/c/PlanDay.PAIUG5OV.js","assets/c/Diary.QWIA5KU5.js","assets/c/Scan.56F5Z6YE.js","assets/c/chunk.F7B4E7KQ.js","assets/c/Reminders.DDSDJ6LB.js","assets/c/Mom360.MXCVNP72.js","assets/c/Learn.NVD6TVKW.js","assets/c/Health8.LLMTG43V.js","assets/c/Plan8.43SEW53A.js","assets/c/chunk.6Z5CLDQN.js","assets/c/SpecWait.7QSJAK7W.js","assets/c/chunk.AZ5ZUPG6.js","assets/c/m360.gen.5UKW6ESJ.js","assets/c/SearchSheet.YW2JUIWH.js","assets/c/chunk.GP7AC5JT.js","assets/c/Checkout.UPH7B74L.js","assets/c/Menu8.XA5DVNXF.js","assets/c/MenuRoot.DTOA3F5Z.js","assets/c/ProfilePages.DTJITDQV.js","assets/c/Auth.CCLDLULJ.js","assets/c/chunk.CDPNDVRQ.js","assets/c/chunk.DAPBM2XI.js","assets/c/chunk.QRT47PEQ.js","assets/c/chunk.3QHBVOJV.js","assets/c/chunk.H2FV3CDO.js","assets/c/chunk.KWAK6M4H.js","assets/c/Progress.LUOXE6O7.js","assets/c/chunk.ZPHGQDKO.js","assets/c/SubscriptionScreen.GLZBPJ7C.js","assets/c/Wizard.BYRNQYT3.js","assets/c/legacyMap.2RJALV74.js","assets/c/aiEngine.VH3FFXST.js","assets/c/AskSheet.SFQMQ44Q.js","assets/c/Folder.7YZ6ZQCE.js","assets/c/chunk.GMZBXGC6.js","assets/c/chunk.ZAOKKOPH.js","assets/c/chunk.NKQEA22E.js","assets/c/chunk.W4BLKYV3.js","assets/c/chunk.44HLF6MR.js","assets/c/chunk.6NYTDRXK.js","assets/c/chunk.KEG2F625.js","assets/c/chunk.EVI34TIT.js","assets/c/WeightGoal.3CJSQJPC.js","assets/c/ProfileSheet.7OQHBTS7.js","assets/c/chunk.Q5UI726N.js","assets/c/chunk.RKQKMIW2.js","assets/c/chunk.HCYN7HRC.js","assets/app.YIU5MERW.js","assets/c/chunk.567L53VM.js","assets/c/chunk.5A6HQCUY.js","assets/c/chunk.TWTCDKNH.js","assets/c/legacyM7.HXVXTHVB.js","assets/c/notify.AVBDRTT4.js","assets/c/Profile8.YVGG5XTN.js","assets/c/chunk.HDNVCPPI.js","assets/c/HealthRoot.YAUVUW3A.js","assets/c/Experts.YZDP37ZD.js","assets/c/chunk.VG5VPFOV.js","assets/c/chunk.X5AREBZW.js","assets/c/chunk.M2NQFIT3.js","assets/c/chunk.3JF65TVR.js","assets/c/chunk.X24QVJBN.js","assets/c/TodayAppt.6JNSCHUY.js","assets/c/chunk.THJ3ILOE.js","assets/c/chunk.RAZRZEX7.js","assets/c/chunk.JRBW7GWC.js","assets/c/chunk.KOG5SNGP.js","assets/c/Subscribe.MQA2KFW5.js","assets/c/chunk.7I6HT5JW.js","assets/c/chunk.E3SN4UTG.js","assets/c/chunk.CKUF6MTT.js","assets/c/chunk.EHSCZ276.js","assets/c/chunk.4YKKJ6U4.js","assets/c/chunk.4W2F7C24.js","assets/c/chunk.UFPO6KJD.js","assets/c/chunk.NE73A45D.js","assets/c/chunk.4MGF7B5I.js","assets/c/chunk.P3FHODVC.js","assets/c/chunk.ZYO5HIFY.js","assets/c/chunk.4H352N5H.js","assets/c/chunk.4Y3AGLG6.js","assets/c/chunk.WB7JOVZZ.js","assets/c/chunk.Z2EKPFPN.js","assets/c/chunk.COCASPS5.js","assets/c/chunk.NMOHDMRZ.js","assets/c/chunk.PJTNM5DP.js","assets/c/chunk.ORLLQYAK.js","assets/c/chunk.QX6THLT3.js","assets/c/chunk.SRSSHIGM.js","assets/c/chunk.YH5I56A2.js","assets/c/chunk.L5BV5KP7.js","assets/app.4bc3ada1e2.css"], SHELL = 'mk-shell-' + V, RT = 'mk-rt-1';
self.addEventListener('install', (e) => { e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRE))); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => (k.startsWith('mk-shell-') && k !== SHELL) || k.startsWith('mykahi-')).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); else if (e.data === 'version' && e.source) e.source.postMessage({ sw: V }); });
const scope = () => new URL(self.registration.scope).pathname;
const put = (req, res) => { if (res && res.ok && res.type === 'basic') { const cp = res.clone(); caches.open(RT).then((c) => c.put(req, cp)); } return res; };
const offline = () => caches.match('offline.html', { cacheName: SHELL });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return; const u = new URL(r.url); if (u.origin !== location.origin) return;
  const p = u.pathname.slice(scope().length);
  /* F3/F4: yeni tətbiqin öz şəkilləri (img/) keş birinci: dəyişməz fayllardır, oflayn da görünür */
  if (p.startsWith('img/')) {
    e.respondWith(caches.match(r, { cacheName: RT }).then((c) => c || fetch(r).then((res) => put(r, res)).catch(() => Response.error())));
    return;
  }
  /* köhnə görünüş və sahib girişi: şəbəkə birinci */
  if (p.startsWith('legacy/') || p === 'owner.html') {
    e.respondWith(fetch(r).then((res) => put(r, res)).catch(() => caches.match(r, { ignoreSearch: r.mode === 'navigate' }).then((m) => m || (r.mode === 'navigate' ? offline() : Response.error()))));
    return;
  }
  /* yeni tətbiqin səhifəsi: app shell keşdən (index.html bütün hash ünvanlarını özü həll edir) */
  if (r.mode === 'navigate' && (p === '' || p === 'index.html')) {
    e.respondWith(caches.match('index.html', { cacheName: SHELL }).then((m) => m || fetch(r).catch(offline)));
    return;
  }
  e.respondWith(caches.match(r, { cacheName: SHELL }).then((m) => m || caches.match(r, { cacheName: RT }).then((c) => {
    const net = fetch(r).then((res) => put(r, res));
    if (c) { net.catch(() => {}); return c; }
    return net.catch(() => (r.mode === 'navigate' ? offline() : Response.error()));
  })));
});
