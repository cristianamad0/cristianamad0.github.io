// Guarda la librería en este dispositivo para que abra sin internet.
// Solo atiende su propia carpeta. Los libros no pasan por aquí: viven en el navegador.
const CACHE = 'libreria-pagina';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  const cuenta = url.origin === location.origin && /\/(cuenta\.js|config\.js|catalogo\.json)$/.test(url.pathname);
  if (e.request.mode !== 'navigate' && !cuenta) return;
  const clave = cuenta ? url.pathname : './';
  // Se pregunta siempre si hay una versión nueva, para no mostrar una página vieja.
  e.respondWith(fetch(url.href, { cache: 'no-cache', credentials: 'same-origin' })
    .then(r => {
      if (r.ok) { const copia = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(clave, copia))); }
      return r;
    })
    .catch(async () => (await (await caches.open(CACHE)).match(clave)) || Response.error()));
});
