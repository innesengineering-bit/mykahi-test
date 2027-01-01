/* myKAHI service worker (M9, 15 §6.3) — build.mjs (KAHI_TARGET=web) versiyanı və precache siyahısını yazır.
   - app shell (index + hash-li JS/CSS + offline.html) quraşdırmada keşə alınır → internetsiz soyuq açılış;
   - i18n, şəkillər: keşdən dərhal, arxada yenilənir (stale-while-revalidate);
   - köhnə görünüş (legacy/) və owner.html: əvvəl şəbəkə, yoxdursa keş, o da yoxdursa offline.html;
   - yeni versiya özü aktivləşmir: tətbiq «Yeni versiya var — yenilə» deyir, istifadəçi basanda 'skip' gəlir.
   localStorage/Preferences-ə toxunmur — yeniləmədə məlumat silinmir (T16). Köhnə iPhone linkinin «mykahi-*» keşləri silinir. */
const V = '17ec99813b', PRE = ["./","index.html","offline.html","manifest.webmanifest","icon-180.png","assets/c/Brands.6UEEI4M5.js","assets/c/Orders.LPOKCIJR.js","assets/c/PlanRoot.KFJ3BDEN.js","assets/c/DishScreen.MOIEJJGE.js","assets/c/PlanDay.KC32GJI6.js","assets/c/Diary.W2DOWQM5.js","assets/c/Scan.KSURUNTX.js","assets/c/chunk.LR76Z4XV.js","assets/c/Reminders.LLTTVUOP.js","assets/c/Mom360.A37W6GYT.js","assets/c/Learn.IVIONRXP.js","assets/c/Health8.IUSK2XTI.js","assets/c/Plan8.M5VHTJGR.js","assets/c/chunk.6Z5CLDQN.js","assets/c/SpecWait.773VRZWK.js","assets/c/chunk.CAOKBFBU.js","assets/c/m360.gen.5UKW6ESJ.js","assets/c/SearchSheet.I7IGCCZV.js","assets/c/chunk.TJ277EZW.js","assets/c/Checkout.IB3PWZPZ.js","assets/c/Menu8.KQSEFOFH.js","assets/c/MenuRoot.6EL52JXQ.js","assets/c/ProfilePages.SKQZFUS6.js","assets/c/Auth.2HMSAD7C.js","assets/c/chunk.UZRWZTL6.js","assets/c/chunk.H5OL6FPD.js","assets/c/chunk.I57QAOL4.js","assets/c/chunk.ZPMZIJTQ.js","assets/c/chunk.UL43V4AP.js","assets/c/chunk.EJLQF4HN.js","assets/c/Progress.Q5GX4IR2.js","assets/c/chunk.6KO3S7GU.js","assets/c/SubscriptionScreen.PRWKXDZO.js","assets/c/Wizard.U774LLVY.js","assets/c/legacyMap.ERM6TX5S.js","assets/c/aiEngine.Y6MS3XVH.js","assets/c/AskSheet.NIFDSBO6.js","assets/c/Folder.XCSLM57S.js","assets/c/chunk.W5L2R5SN.js","assets/c/chunk.UWC3DTPI.js","assets/c/chunk.4RM54S3L.js","assets/c/chunk.STRTQLHP.js","assets/c/chunk.IYSO5IIL.js","assets/c/chunk.6NYTDRXK.js","assets/c/chunk.N35KUGQG.js","assets/c/chunk.EVI34TIT.js","assets/c/WeightGoal.GY3UKVMQ.js","assets/c/ProfileSheet.MG5DEVOD.js","assets/c/chunk.KJNJF4JE.js","assets/c/chunk.RKQKMIW2.js","assets/c/chunk.SVU33GQO.js","assets/app.VCG5QUR5.js","assets/c/chunk.QA4KV2UX.js","assets/c/chunk.4KNAN6V4.js","assets/c/chunk.J2BXCJOV.js","assets/c/legacyM7.HXVXTHVB.js","assets/c/notify.EM657S5X.js","assets/c/Profile8.FRWF7DZA.js","assets/c/chunk.MEDATF5A.js","assets/c/HealthRoot.ARQKL6ER.js","assets/c/Experts.LPGSKAIX.js","assets/c/chunk.R6IN2SP2.js","assets/c/chunk.6PFKX2TA.js","assets/c/chunk.KH5MDDR4.js","assets/c/chunk.3JF65TVR.js","assets/c/chunk.X24QVJBN.js","assets/c/TodayAppt.DKLA66XS.js","assets/c/chunk.T5E3ZKTB.js","assets/c/chunk.YVVJ4QXR.js","assets/c/chunk.QLHL4ZWR.js","assets/c/chunk.KOG5SNGP.js","assets/c/Subscribe.A6S3GW5L.js","assets/c/chunk.O53T27KB.js","assets/c/chunk.E3SN4UTG.js","assets/c/chunk.SIZ7X6T7.js","assets/c/chunk.MBWFSRZG.js","assets/c/chunk.OS5ECMJY.js","assets/c/chunk.TZGVCBH2.js","assets/c/chunk.HARXXD34.js","assets/c/chunk.GYCZHV7A.js","assets/c/chunk.SJTFQUDC.js","assets/c/chunk.UJJSDDYR.js","assets/c/chunk.AGEK6K7F.js","assets/c/chunk.75IXDRDW.js","assets/c/chunk.UKV4GFW6.js","assets/c/chunk.6GQ7LFBF.js","assets/c/chunk.66KLHW76.js","assets/c/chunk.COCASPS5.js","assets/c/chunk.3BCH4GXX.js","assets/c/chunk.PJTNM5DP.js","assets/c/chunk.PRRBYLNA.js","assets/c/chunk.EKQK3YK4.js","assets/c/chunk.LDVPKGTV.js","assets/c/chunk.YH5I56A2.js","assets/c/chunk.L5BV5KP7.js","assets/app.84f8dafe5a.css"], SHELL = 'mk-shell-' + V, RT = 'mk-rt-1';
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
