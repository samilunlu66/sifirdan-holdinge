// Bütün oyunu telefona indirir: sonra internetsiz açılır. Liste ve sürüm derlemede yazılır (vite.config.ts > web).
const SURUM = '8b03e9cb478b'
const DOSYALAR = JSON.parse('["./","./oyun.bin","./uygulama.webmanifest","./simge-180.png","./simge-192.png","./simge-512.png","./r-42ab588390.bin","./r-8535bbb373.bin","./r-fab6d83c5e.bin","./r-baef68100c.bin","./r-40c1dbf738.bin","./r-f574705528.bin","./r-64492795cb.bin","./r-5c8c15b2b0.bin","./r-2bef049a45.bin","./r-d46b474722.bin","./r-70b5a1a7eb.bin","./r-283eda032d.bin","./r-52de4468d9.bin","./r-b5372ead9c.bin","./r-8b849b581b.bin","./r-892f0953a3.bin","./r-66dfaa6ec6.bin","./r-c6b87a2a67.bin","./r-fbf5497b05.bin","./r-ed81260a4c.bin","./r-c29534f839.bin","./r-f917eb96f2.bin","./r-60d98d3e3d.bin","./r-3265a70eb5.bin","./r-3c7aab508d.bin","./r-1b9c3877c5.bin","./r-53dd1cc4c8.bin","./r-89be70c0d7.bin","./r-9477d1723e.bin","./r-4ddc3947bf.bin","./r-7d283b5149.bin","./r-e4addb7433.bin","./r-76fb501013.bin","./r-47d244bd83.bin","./r-3b1a11276a.bin","./r-10167072c8.bin","./r-c8dba0e4a8.bin","./r-bab65463b2.bin","./r-364b4eb415.bin","./r-d1057937c9.bin","./r-83a9014a12.bin","./r-2a14ef3fe4.bin","./r-7bc6e18460.bin","./r-9526094383.bin","./r-53b295d548.bin","./r-2cebd7ebce.bin","./r-dbd29bb107.bin","./r-1552988d56.bin","./r-3bbb35b5f6.bin","./r-771711695f.bin","./r-654aec440c.bin","./r-211402049c.bin","./r-ba12480c1f.bin","./r-862e86299a.bin","./r-5ae655a47b.bin","./r-f7ad6165d1.bin","./r-5106692e14.bin","./r-2b7edec714.bin","./r-ad1754c890.bin","./r-99db4ff45d.bin","./r-c62a2bb5d1.bin","./r-5b900785cd.bin","./r-8fa702f3c0.bin","./r-9eb3db38ea.bin"]')
const ON_EK = 'oyun-'

self.addEventListener('install', (o) => o.waitUntil(caches.open(ON_EK + SURUM).then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, d.startsWith('./r-') ? {} : { cache: 'reload' }))))))
// Yeni sürüm, oyun kapatılıp açılınca devreye girer; oynarken dosyalar değişmez. Kayıt burada değil, localStorage'dadır.
self.addEventListener('activate', (o) =>
  o.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith(ON_EK) && k !== ON_EK + SURUM).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (o) => {
  if (o.request.method !== 'GET' || !o.request.url.startsWith(self.registration.scope)) return
  const istek = o.request.mode === 'navigate' ? './' : o.request
  o.respondWith(caches.open(ON_EK + SURUM).then((c) => c.match(istek, { ignoreSearch: true })).then((r) => r ?? fetch(o.request)))
})
