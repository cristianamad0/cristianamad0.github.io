// Guarda la librería en este dispositivo para que abra sin internet.
// Solo atiende su propia carpeta. Los libros no pasan por aquí: viven en el navegador.
const CACHE = 'libreria-pagina';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const cuenta = url.origin === location.origin && /\/(cuenta|config)\.js$/.test(url.pathname);
  if (e.request.mode !== 'navigate' && !cuenta) return;
  const clave = cuenta ? url.pathname : './';
  // Los dos archivos se piden siempre al día, para que no se mezclen con una página más nueva.
  e.respondWith(fetch(e.request, cuenta ? { cache: 'no-cache' } : {})
    .then(r => {
      if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(clave, copia))); }
      return r;
    })
    .catch(async () => (await (await caches.open(CACHE)).match(clave)) || Response.error()));
});
