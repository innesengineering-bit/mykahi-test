/* myKAHI service worker (M9, 15 §6.3) — build.mjs (KAHI_TARGET=web) versiyanı və precache siyahısını yazır.
   - app shell (index + hash-li JS/CSS + offline.html) quraşdırmada keşə alınır → internetsiz soyuq açılış;
   - i18n, şəkillər: keşdən dərhal, arxada yenilənir (stale-while-revalidate);
   - köhnə görünüş (legacy/) və owner.html: əvvəl şəbəkə, yoxdursa keş, o da yoxdursa offline.html;
   - yeni versiya özü aktivləşmir: tətbiq «Yeni versiya var — yenilə» deyir, istifadəçi basanda 'skip' gəlir.
   localStorage/Preferences-ə toxunmur — yeniləmədə məlumat silinmir (T16). Köhnə iPhone linkinin «mykahi-*» keşləri silinir. */
const V = '6ecc2e635c', PRE = ["./","index.html","offline.html","manifest.webmanifest","icon-180.png","assets/c/Brands.TZBA773T.js","assets/c/Orders.7SYXIU6E.js","assets/c/PlanRoot.HZ53MOA2.js","assets/c/DishScreen.I5C6HDMP.js","assets/c/PlanDay.7SJVCEI5.js","assets/c/Diary.CFMIFQDV.js","assets/c/Scan.FWUP63OR.js","assets/c/chunk.IMNCW6C5.js","assets/c/Reminders.PFREHZUG.js","assets/c/Mom360.V6HTCVFG.js","assets/c/Learn.Z6IOC4WA.js","assets/c/Health8.UDFBZNR5.js","assets/c/Plan8.UKJZC37L.js","assets/c/chunk.6Z5CLDQN.js","assets/c/SpecWait.OLKOFXQJ.js","assets/c/chunk.SXXSM73D.js","assets/c/m360.gen.5UKW6ESJ.js","assets/c/SearchSheet.MBR7ICSQ.js","assets/c/chunk.AACEGO64.js","assets/c/Checkout.ENAIDLX7.js","assets/c/Menu8.6SAMH76F.js","assets/c/MenuRoot.VFEGFEDL.js","assets/c/ProfilePages.VCSRXS7M.js","assets/c/Auth.SDAGTUG3.js","assets/c/chunk.76BILBWB.js","assets/c/chunk.LOCRBRTI.js","assets/c/chunk.KZDDIN4J.js","assets/c/chunk.2CIRMBVA.js","assets/c/chunk.FREORWBR.js","assets/c/chunk.EJLQF4HN.js","assets/c/Progress.FSSBIIHI.js","assets/c/chunk.WAGIOHYI.js","assets/c/SubscriptionScreen.G3ALWGYH.js","assets/c/Wizard.XGZMKNAS.js","assets/c/legacyMap.ERM6TX5S.js","assets/c/aiEngine.VH3FFXST.js","assets/c/AskSheet.XXPL345P.js","assets/c/Folder.IPXX3MSO.js","assets/c/chunk.JA4AXAMJ.js","assets/c/chunk.5HEYM6JJ.js","assets/c/chunk.KPKPKAG5.js","assets/c/chunk.OHWY7CQM.js","assets/c/chunk.2FJHIYBJ.js","assets/c/chunk.6NYTDRXK.js","assets/c/chunk.N35KUGQG.js","assets/c/chunk.EVI34TIT.js","assets/c/WeightGoal.K2SIORCH.js","assets/c/ProfileSheet.AOTCS6R7.js","assets/c/chunk.JYOSWUXU.js","assets/c/chunk.RKQKMIW2.js","assets/c/chunk.SVU33GQO.js","assets/app.6DYW6SWN.js","assets/c/chunk.5QQ626HM.js","assets/c/chunk.6KTEFSL6.js","assets/c/chunk.J2BXCJOV.js","assets/c/legacyM7.HXVXTHVB.js","assets/c/notify.JOZXPTXB.js","assets/c/Profile8.N2XDKTY6.js","assets/c/chunk.N5K72GSO.js","assets/c/HealthRoot.ZUCFJDBI.js","assets/c/Experts.TUFZ56KX.js","assets/c/chunk.MBPJANOT.js","assets/c/chunk.DEZBBKIY.js","assets/c/chunk.32YAFXGB.js","assets/c/chunk.3JF65TVR.js","assets/c/chunk.X24QVJBN.js","assets/c/TodayAppt.6A4T273U.js","assets/c/chunk.PJJ5UAF4.js","assets/c/chunk.MB7OP3GO.js","assets/c/chunk.XWQPGL4N.js","assets/c/chunk.KOG5SNGP.js","assets/c/Subscribe.IHJ4CMBS.js","assets/c/chunk.JMQCOIPX.js","assets/c/chunk.E3SN4UTG.js","assets/c/chunk.25TLEANU.js","assets/c/chunk.SXTYR3CI.js","assets/c/chunk.QJLEGF6B.js","assets/c/chunk.4OSID2VE.js","assets/c/chunk.4LKJFNMU.js","assets/c/chunk.S76YECRG.js","assets/c/chunk.VYPAWUUY.js","assets/c/chunk.5FQZMHGE.js","assets/c/chunk.G3UOAHWA.js","assets/c/chunk.U3ZQG22E.js","assets/c/chunk.4X2MATUG.js","assets/c/chunk.UFNXFPKI.js","assets/c/chunk.3LHH3JD3.js","assets/c/chunk.COCASPS5.js","assets/c/chunk.S5MVCVZH.js","assets/c/chunk.PJTNM5DP.js","assets/c/chunk.Z5UAAAQC.js","assets/c/chunk.XYEELLOF.js","assets/c/chunk.LDVPKGTV.js","assets/c/chunk.YH5I56A2.js","assets/c/chunk.L5BV5KP7.js","assets/app.84f8dafe5a.css"], SHELL = 'mk-shell-' + V, RT = 'mk-rt-1';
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
