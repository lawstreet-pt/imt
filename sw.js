const CACHE_NAME = 'calc-fiscal-v3'; // mudar a cada versão para os telemóveis receberem os ficheiros novos
const ASSETS = [
  './',
  './index.html',
  './taxas.js',
  './html2pdf.bundle.min.js',
  './manifest.json',
  './fulllogo.jpg' // Certifique-se que o nome do ficheiro da logo coincide
];

// Instalação e Cache (a versão nova activa-se logo, sem esperar que se fechem os separadores)
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
});

// Ao activar: apaga as caches das versões anteriores (senão continuariam a servir os ficheiros antigos)
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((nomes) => Promise.all(nomes.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n))))
      .then(() => self.clients.claim())
  );
});

// Responder offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
