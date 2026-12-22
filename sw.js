/* myKAHI service worker (M9, 15 §6.3) — build.mjs (KAHI_TARGET=web) versiyanı və precache siyahısını yazır.
   - app shell (index + hash-li JS/CSS + offline.html) quraşdırmada keşə alınır → internetsiz soyuq açılış;
   - i18n, şəkillər: keşdən dərhal, arxada yenilənir (stale-while-revalidate);
   - köhnə görünüş (legacy/) və owner.html: əvvəl şəbəkə, yoxdursa keş, o da yoxdursa offline.html;
   - yeni versiya özü aktivləşmir: tətbiq «Yeni versiya var — yenilə» deyir, istifadəçi basanda 'skip' gəlir.
   localStorage/Preferences-ə toxunmur — yeniləmədə məlumat silinmir (T16). Köhnə iPhone linkinin «mykahi-*» keşləri silinir. */
const V = 'a73bbe2d19', PRE = ["./","index.html","offline.html","manifest.webmanifest","icon-180.png","assets/c/PlanRoot.VZW4MFSC.js","assets/c/DishScreen.CGZNEV33.js","assets/c/PlanDay.LD6KZYZ4.js","assets/c/Reminders.LDBTHOLV.js","assets/c/m360.gen.CG2V7YSD.js","assets/c/Mom360.ZFIY7DHQ.js","assets/c/chunk.BXJ2MERG.js","assets/c/Learn.XPEJ2JIW.js","assets/c/Health8.WAT6YR4P.js","assets/c/Plan8.2SYXY5U6.js","assets/c/chunk.6Z5CLDQN.js","assets/c/Brands.5O7YRRMW.js","assets/c/Orders.GXA5G3VA.js","assets/c/Checkout.3YW3N6KW.js","assets/c/Menu8.A76BJAZF.js","assets/c/MenuRoot.LSU4V4M6.js","assets/c/ProfilePages.Z6A42LKF.js","assets/c/Auth.TP2NH6UL.js","assets/c/chunk.7TVB6DTC.js","assets/c/chunk.KOSQK2PV.js","assets/c/chunk.7DTSL2SX.js","assets/c/chunk.BBJUNX3K.js","assets/c/chunk.SBCQ6ZEE.js","assets/c/chunk.XWMKRBVC.js","assets/c/Progress.IF62O6BF.js","assets/c/Diary.JIB4I3IM.js","assets/c/chunk.UVNG5IZS.js","assets/c/Scan.WL5AIN7Y.js","assets/c/chunk.RBHNADNG.js","assets/c/SubscriptionScreen.QXJW4KP4.js","assets/c/Wizard.CY5C4XYT.js","assets/c/legacyMap.DH2GY4MG.js","assets/c/legacyEngine.2UIGS4YQ.js","assets/c/AskSheet.KNEYR5HP.js","assets/c/Folder.3EFGPD4O.js","assets/c/chunk.4KII4NZZ.js","assets/c/chunk.PPG47NCL.js","assets/c/chunk.UMHJXWW3.js","assets/c/chunk.6NYTDRXK.js","assets/c/chunk.HLSSVR5S.js","assets/c/WeightGoal.V2D2EEJI.js","assets/c/ProfileSheet.PS5ZSPIP.js","assets/c/chunk.B3ZXFD4Y.js","assets/c/chunk.E5XUXYSS.js","assets/c/chunk.BZNB22SD.js","assets/app.O4ARMIVF.js","assets/c/chunk.6U7SK353.js","assets/c/chunk.KU2XFFEZ.js","assets/c/chunk.JUZI4UZL.js","assets/c/chunk.MBBHGE5V.js","assets/c/legacyM7.GORNHMHI.js","assets/c/notify.4TOEJDMI.js","assets/c/Profile8.SEMMD7ST.js","assets/c/chunk.ATGR5YSQ.js","assets/c/HealthRoot.OY6IF5ZJ.js","assets/c/Experts.CJCIUCNI.js","assets/c/chunk.BDEIKMFV.js","assets/c/chunk.6FSSFKQF.js","assets/c/chunk.GVBHTAVP.js","assets/c/chunk.NGOGFNNS.js","assets/c/chunk.X24QVJBN.js","assets/c/TodayAppt.ZS5W4J75.js","assets/c/chunk.BM3OCSEI.js","assets/c/chunk.THJ3ILOE.js","assets/c/chunk.2HAHNZR5.js","assets/c/chunk.KOG5SNGP.js","assets/c/Subscribe.Z56KSNJK.js","assets/c/chunk.YX3AJGRY.js","assets/c/chunk.IZ5GKKGU.js","assets/c/chunk.OYKPDARU.js","assets/c/chunk.IVKXDYYL.js","assets/c/chunk.KVYSWEYJ.js","assets/c/chunk.NX7S53YB.js","assets/c/chunk.77WWHGEK.js","assets/c/chunk.WVDLKKSF.js","assets/c/chunk.Y2VIQ6AU.js","assets/c/chunk.HYUZZ6FV.js","assets/c/chunk.GVBS6Z7U.js","assets/c/chunk.AZGVFV2R.js","assets/c/chunk.B3MCWJ46.js","assets/c/chunk.PJTNM5DP.js","assets/c/chunk.5732RXUV.js","assets/c/chunk.HRUZ6EUG.js","assets/c/chunk.UNW2P7RO.js","assets/c/chunk.YH5I56A2.js","assets/c/chunk.KVLVFPYI.js","assets/app.18f2b8fc6e.css"], SHELL = 'mk-shell-' + V, RT = 'mk-rt-1';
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
