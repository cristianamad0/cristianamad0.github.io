// Service worker: deja abrir la página sin internet y la hace cargar más rápido.
// - La página (index.html): siempre se pide a internet; sin conexión se muestra la última guardada.
// - config.json: también se pide siempre a internet, para que tus cambios salgan sin subir la versión.
// - temas.css, estilos.css y pagina.js con ?v=: se guardan y no se vuelven a pedir,
//   porque cada cambio sube el número de versión y entonces son archivos nuevos.
// - Fotos y lo demás de la página: se muestra lo guardado y se actualiza por detrás.
// - Lo de otros sitios (GitHub, Spotify, GoatCounter) no pasa por aquí.
const CACHE = 'pagina-1';

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'avatar.png'])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(nombres => Promise.all(nombres.filter(n => n !== CACHE).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const pedido = e.request;
  const url = new URL(pedido.url);
  if (pedido.method !== 'GET' || url.origin !== location.origin) return;

  if (pedido.mode === 'navigate') {
    e.respondWith(fetch(pedido)
      .then(r => { guardar('./', r.clone()); return r; })
      .catch(() => caches.match('./')));
  } else if (url.pathname.endsWith('/config.json')) {
    e.respondWith(fetch(pedido)
      .then(r => { if (r.ok) guardar(pedido, r.clone(), url); return r; })
      .catch(() => caches.match(pedido, { ignoreSearch: true })));
  } else if (url.searchParams.has('v')) {
    e.respondWith(caches.match(pedido).then(guardado => guardado || fetch(pedido).then(r => {
      if (r.ok) guardar(pedido, r.clone(), url);
      return r;
    })));
  } else {
    e.respondWith(caches.match(pedido).then(guardado => {
      const nuevo = fetch(pedido).then(r => { if (r.ok) guardar(pedido, r.clone()); return r; });
      if (guardado) { e.waitUntil(nuevo.catch(() => {})); return guardado; }
      return nuevo;
    }));
  }
});

// Guarda una respuesta; si es un archivo con versión, borra las versiones viejas del mismo archivo.
async function guardar(pedido, respuesta, url) {
  const cache = await caches.open(CACHE);
  if (url) {
    for (const viejo of await cache.keys()) {
      const u = new URL(viejo.url);
      if (u.pathname === url.pathname && u.search !== url.search) await cache.delete(viejo);
    }
  }
  await cache.put(pedido, respuesta);
}
