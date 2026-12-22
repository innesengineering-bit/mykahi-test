/* myKAHI service worker (M9, 15 §6.3) — build.mjs (KAHI_TARGET=web) versiyanı və precache siyahısını yazır.
   - app shell (index + hash-li JS/CSS + offline.html) quraşdırmada keşə alınır → internetsiz soyuq açılış;
   - i18n, şəkillər: keşdən dərhal, arxada yenilənir (stale-while-revalidate);
   - köhnə görünüş (legacy/) və owner.html: əvvəl şəbəkə, yoxdursa keş, o da yoxdursa offline.html;
   - yeni versiya özü aktivləşmir: tətbiq «Yeni versiya var — yenilə» deyir, istifadəçi basanda 'skip' gəlir.
   localStorage/Preferences-ə toxunmur — yeniləmədə məlumat silinmir (T16). Köhnə iPhone linkinin «mykahi-*» keşləri silinir. */
const V = '0a2ac7d476', PRE = ["./","index.html","offline.html","manifest.webmanifest","icon-180.png","assets/c/Brands.ZL77IYWC.js","assets/c/Orders.7C6RZWRE.js","assets/c/PlanRoot.N4TB6ZGP.js","assets/c/DishScreen.VD5TGMP7.js","assets/c/PlanDay.WTCYGWIS.js","assets/c/Diary.YW3FXVC6.js","assets/c/Scan.CGVBPEDZ.js","assets/c/chunk.KYDU3KTQ.js","assets/c/Reminders.A363FIVW.js","assets/c/Mom360.4MHQRDAW.js","assets/c/Learn.YNNT3SWV.js","assets/c/Health8.FZVCH3L3.js","assets/c/Plan8.3XXDCFFN.js","assets/c/chunk.6Z5CLDQN.js","assets/c/SpecWait.WZB4JRO2.js","assets/c/chunk.MBVTX6VQ.js","assets/c/m360.gen.5UKW6ESJ.js","assets/c/SearchSheet.LWMPQKY3.js","assets/c/chunk.5RETR6VV.js","assets/c/Checkout.OTZA3J6G.js","assets/c/Menu8.3DQ57VZW.js","assets/c/MenuRoot.QTURO67J.js","assets/c/ProfilePages.7QVLAJRK.js","assets/c/Auth.U7OOUHPS.js","assets/c/chunk.Z66GSORA.js","assets/c/chunk.WLQGMP63.js","assets/c/chunk.GCAADQXX.js","assets/c/chunk.TAYP7BEM.js","assets/c/chunk.O2VUYHTF.js","assets/c/chunk.KWAK6M4H.js","assets/c/Progress.TI2UBSQ5.js","assets/c/chunk.GUI5VGEO.js","assets/c/SubscriptionScreen.QFQEJLSH.js","assets/c/Wizard.HD6WFU2K.js","assets/c/legacyMap.2RJALV74.js","assets/c/aiEngine.TOHBCUYE.js","assets/c/AskSheet.RKYXELB2.js","assets/c/Folder.272W56O5.js","assets/c/chunk.USLRXSBB.js","assets/c/chunk.RG63DETT.js","assets/c/chunk.CJBVMLRI.js","assets/c/chunk.7RT7X7O6.js","assets/c/chunk.C7KM45X4.js","assets/c/chunk.6NYTDRXK.js","assets/c/chunk.KEG2F625.js","assets/c/chunk.2YT2B2HR.js","assets/c/WeightGoal.MDINT2WL.js","assets/c/ProfileSheet.AWNSNPUO.js","assets/c/chunk.OFBTFCYR.js","assets/c/chunk.RKQKMIW2.js","assets/c/chunk.HCYN7HRC.js","assets/app.S5C476YA.js","assets/c/chunk.ZXUID6WH.js","assets/c/chunk.4JRCJLZZ.js","assets/c/chunk.TWTCDKNH.js","assets/c/legacyM7.HXVXTHVB.js","assets/c/notify.AKOSHJVY.js","assets/c/Profile8.FJIPFMJO.js","assets/c/chunk.XDV45UAI.js","assets/c/HealthRoot.VEPYO7CA.js","assets/c/Experts.DL5C6ANP.js","assets/c/chunk.FGQFTGMD.js","assets/c/chunk.6LKP3ZB4.js","assets/c/chunk.EUMUMAOZ.js","assets/c/chunk.3JF65TVR.js","assets/c/chunk.X24QVJBN.js","assets/c/TodayAppt.BEUZA77V.js","assets/c/chunk.THJ3ILOE.js","assets/c/chunk.5LR576TL.js","assets/c/chunk.5JBWNEPB.js","assets/c/chunk.KOG5SNGP.js","assets/c/Subscribe.K24AVN35.js","assets/c/chunk.4F6B5J2T.js","assets/c/chunk.E3SN4UTG.js","assets/c/chunk.MDW6NOJU.js","assets/c/chunk.RLLCF6OD.js","assets/c/chunk.IB6AOW3R.js","assets/c/chunk.IZ3AV7KI.js","assets/c/chunk.MSSXT3CY.js","assets/c/chunk.7CL2WCDB.js","assets/c/chunk.BDOT6FDN.js","assets/c/chunk.PINGVGW3.js","assets/c/chunk.OFAXF3GP.js","assets/c/chunk.BJDPVFUB.js","assets/c/chunk.LA7GEJQK.js","assets/c/chunk.SQ5GP2N2.js","assets/c/chunk.5F6W72BE.js","assets/c/chunk.COCASPS5.js","assets/c/chunk.RZJGQCP3.js","assets/c/chunk.PJTNM5DP.js","assets/c/chunk.X7P474P7.js","assets/c/chunk.EEEMB2ZA.js","assets/c/chunk.SRSSHIGM.js","assets/c/chunk.YH5I56A2.js","assets/c/chunk.L5BV5KP7.js","assets/app.4bc3ada1e2.css"], SHELL = 'mk-shell-' + V, RT = 'mk-rt-1';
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
