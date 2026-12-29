// Bütün oyunu telefona indirir: sonra internetsiz açılır. Liste ve sürüm derlemede yazılır (vite.config.ts > web).
const SURUM = 'b360f2e15017'
const DOSYALAR = JSON.parse('["./","./oyun.bin","./uygulama.webmanifest","./simge-180.png","./simge-192.png","./simge-512.png"]')
const ON_EK = 'oyun-'

self.addEventListener('install', (o) => o.waitUntil(caches.open(ON_EK + SURUM).then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, { cache: 'reload' }))))))
// Yeni sürüm, oyun kapatılıp açılınca devreye girer; oynarken dosyalar değişmez. Kayıt burada değil, localStorage'dadır.
self.addEventListener('activate', (o) =>
  o.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith(ON_EK) && k !== ON_EK + SURUM).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (o) => {
  if (o.request.method !== 'GET' || !o.request.url.startsWith(self.registration.scope)) return
  const istek = o.request.mode === 'navigate' ? './' : o.request
  o.respondWith(caches.open(ON_EK + SURUM).then((c) => c.match(istek, { ignoreSearch: true })).then((r) => r ?? fetch(o.request)))
})
