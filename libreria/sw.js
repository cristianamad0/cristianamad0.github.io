// Guarda la librería en este dispositivo para que abra sin internet.
// Solo atiende su propia carpeta. Los libros no pasan por aquí: viven en el navegador.
const CACHE = 'libreria-pagina';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request)
    .then(r => {
      if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put('./', copia))); }
      return r;
    })
    .catch(async () => (await (await caches.open(CACHE)).match('./')) || Response.error()));
});
