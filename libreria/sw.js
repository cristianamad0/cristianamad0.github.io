// Guarda la librería en este dispositivo para que abra sin internet desde la primera visita.
// Solo atiende su propia carpeta y las carátulas de los libros guardados. Los libros no pasan por aquí: viven en el navegador.
const CACHE = 'libreria-pagina',
  CARATULAS = 'libreria-caratulas';
const BASE = [
  './',
  'cuenta.js',
  'config.js',
  'catalogo.json',
  'letras/lora-600.woff2',
  'letras/figtree-400.woff2',
  'letras/figtree-600.woff2',
  'letras/figtree-800.woff2',
];
const DESPUES = [
  'lector.js',
  'lector.wasm',
  'letras/marcellus-400.woff2',
  'letras/gloock-400.woff2',
  'letras/mulish-400.woff2',
  'letras/mulish-600.woff2',
  'letras/mulish-800.woff2',
];
const ruta = archivo => (archivo === './' ? './' : new URL(archivo, self.registration.scope).pathname);
const PROPIOS = new Set([...BASE, ...DESPUES].map(ruta));
const guardar = async lista => {
  const c = await caches.open(CACHE);
  await Promise.all(
    lista.map(async archivo => {
      const r = await fetch(new URL(archivo, self.registration.scope), { cache: 'no-cache' });
      if (r.ok) await c.put(ruta(archivo), r);
    }),
  );
};

self.addEventListener('install', e => {
  self.skipWaiting();
  // Si algo falla no se bloquea la instalación: se guardará al usarlo.
  e.waitUntil(guardar(BASE).catch(() => {}));
});
self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
  // El lector pesa cerca de 1 MB: va después, sin hacer esperar a la página.
  e.waitUntil(guardar(DESPUES).catch(() => {}));
});

// Se pregunta siempre si hay una versión nueva. Si la red no responde en 5 segundos, se abre la guardada.
const deRed = async (e, clave) => {
  const c = await caches.open(CACHE);
  const red = fetch(new URL(e.request.url).href, { cache: 'no-cache', credentials: 'same-origin' }).then(async r => {
    if (r.ok) await c.put(clave, r.clone()).catch(() => {});
    return r;
  });
  e.waitUntil(red.catch(() => {}));
  const guardada = await c.match(clave);
  if (!guardada) return red.catch(() => Response.error());
  return Promise.race([red.catch(() => guardada), new Promise(z => setTimeout(z, 5000, guardada))]);
};
// Lo que casi no cambia sale de lo guardado. Las letras, las flores, los objetos y las fotos se vuelven a guardar si se borraron: otra página del mismo sitio puede limpiar lo guardado.
const guardada = async (cache, e) => {
  const c = await caches.open(cache),
    clave = cache === CACHE ? new URL(e.request.url).pathname : e.request.url,
    hay = await c.match(clave);
  if (hay) return hay;
  const r = await fetch(e.request);
  if (cache === CACHE && r.ok) {
    await c.put(clave, r.clone()).catch(() => {});
    // Al llegar imágenes nuevas se sueltan las de antes.
    const arte = clave.match(/.*\/arte-\w+\//)?.[0];
    if (arte)
      for (const k of await c.keys()) {
        const { pathname: p } = new URL(k.url);
        if (/\/(flores|fotos|objetos)\//.test(p) && !p.startsWith(arte)) await c.delete(k);
      }
  }
  return r;
};

// La página manda la lista completa de carátulas: se piden las que faltan, de a cuatro, y se sueltan las que ya no están.
const caratulas = async lista => {
  const c = await caches.open(CARATULAS),
    hay = new Set((await c.keys()).map(r => r.url)),
    quiero = new Set(lista);
  await Promise.all([...hay].filter(u => !quiero.has(u)).map(u => c.delete(u)));
  const faltan = [...quiero].filter(u => !hay.has(u));
  const uno = async () => {
    for (let u; (u = faltan.pop());) {
      try {
        const r = await fetch(u, { mode: 'no-cors' });
        if (r.ok || r.type === 'opaque') await c.put(u, r);
      } catch {}
    }
  };
  await Promise.all([uno(), uno(), uno(), uno()]);
};
self.addEventListener('message', e => {
  if (Array.isArray(e.data?.caratulas))
    e.waitUntil(
      caratulas(e.data.caratulas.filter(u => /^https:\/\/(books\.google\.com|covers\.openlibrary\.org)\//.test(u))).catch(
        () => {},
      ),
    );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (/^(books\.google\.com|covers\.openlibrary\.org)$/.test(url.hostname) && e.request.mode === 'no-cors')
    return e.respondWith(guardada(CARATULAS, e));
  if (url.origin !== location.origin) return;
  if (/\/(letras|flores|fotos|objetos)\//.test(url.pathname)) return e.respondWith(guardada(CACHE, e));
  if (PROPIOS.has(url.pathname)) return e.respondWith(deRed(e, url.pathname));
  if (e.request.mode === 'navigate') e.respondWith(deRed(e, './'));
});
