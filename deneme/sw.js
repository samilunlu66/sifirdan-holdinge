// Bütün oyunu telefona indirir: sonra internetsiz açılır. Liste ve sürüm derlemede yazılır (vite.config.ts > web).
const SURUM = 'c3f96eb85ded'
const DOSYALAR = JSON.parse('["./","./oyun.bin","./uygulama.webmanifest","./simge-180.png","./simge-192.png","./simge-512.png","./r-6299b8ac41.bin","./r-f634d68f98.bin","./r-5368fb600c.bin","./r-86ab185337.bin","./r-42483d68ed.bin","./r-98f8993bb5.bin","./r-ea70d3a9bf.bin","./r-f9c1450fe3.bin","./r-16a21c1ab9.bin","./r-2cb65660a3.bin","./r-27ea72dcee.bin","./r-6703c3b9be.bin","./r-d9d6f1f53d.bin","./r-2b5e81abb1.bin","./r-9d89a4c757.bin","./r-6a29692b85.bin","./r-63324cbcb3.bin","./r-ab8ae7c67f.bin","./r-bbcba0e703.bin","./r-629dc21b2f.bin","./r-193a2292df.bin","./r-6ba9fa4572.bin","./r-7812412472.bin","./r-eebe64df56.bin","./r-9dfe499fe5.bin","./r-bbe988708f.bin","./r-084b2e3c1c.bin","./r-a29a0c07bd.bin","./r-0533821c58.bin","./r-5d3d4e6c56.bin","./r-a644d1d467.bin","./r-b63bd7015f.bin","./r-770ad33397.bin","./r-a5e1a2a61b.bin","./r-0d0234f637.bin","./r-fa5a87ebd7.bin","./r-abf121e15f.bin","./r-9d0c1ca2a9.bin","./r-eb90400572.bin","./r-cb258bf995.bin","./r-8af1cc90a4.bin","./r-88753f9cd0.bin","./r-62058818e4.bin","./r-9a8ddca646.bin","./r-23abf7d7b4.bin","./r-3800ec451f.bin","./r-ddf1eaea5e.bin","./r-f0ae6ca395.bin","./r-1bff4af2b3.bin","./r-f2acb7a155.bin","./r-cba7f8da87.bin","./r-6e22717589.bin","./r-e65e53f293.bin","./r-b75db59b93.bin","./r-46c5426fe7.bin","./r-2023de62fa.bin","./r-883959b82f.bin","./r-bad297dec2.bin","./r-5326d3c1e7.bin","./r-66e3a675c7.bin","./r-31b4127218.bin","./r-19d482c002.bin","./r-ca64148d9c.bin","./r-d841a989e0.bin","./r-13d33dc0b0.bin","./r-d3ec2e74db.bin","./r-e93ca00af9.bin","./r-ac30c297da.bin","./r-3dd140b5bb.bin"]')
const ON_EK = 'deneme-'

self.addEventListener('install', (o) => o.waitUntil(caches.open(ON_EK + SURUM).then((c) => c.addAll(DOSYALAR.map((d) => new Request(d, d.startsWith('./r-') ? {} : { cache: 'reload' }))))))
// Yeni sürüm, oyun kapatılıp açılınca devreye girer; oynarken dosyalar değişmez. Kayıt burada değil, localStorage'dadır.
self.addEventListener('activate', (o) =>
  o.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith(ON_EK) && k !== ON_EK + SURUM).map((k) => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', (o) => {
  if (o.request.method !== 'GET' || !o.request.url.startsWith(self.registration.scope)) return
  const istek = o.request.mode === 'navigate' ? './' : o.request
  o.respondWith(caches.open(ON_EK + SURUM).then((c) => c.match(istek, { ignoreSearch: true })).then((r) => r ?? fetch(o.request)))
})
