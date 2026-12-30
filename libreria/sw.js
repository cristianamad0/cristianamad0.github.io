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

const pide = async (e, clave) => {
  const r = await fetch(new URL(e.request.url).href, { cache: 'no-cache', credentials: 'same-origin' });
  if (r.ok) await (await caches.open(CACHE)).put(clave, r.clone()).catch(() => {});
  return r;
};
// La página abre enseguida con lo guardado, sin esperar a la red. Ella misma pregunta después si hay una versión nueva (alDia).
const deUna = async e => (await (await caches.open(CACHE)).match('./')) || pide(e, './').catch(() => Response.error());
// Se pregunta a la red. Si no responde en 5 segundos, sale lo guardado.
const deRed = async (e, clave) => {
  const guardada = await (await caches.open(CACHE)).match(clave),
    red = pide(e, clave);
  e.waitUntil(red.catch(() => {}));
  if (!guardada) return red.catch(() => Response.error());
  return Promise.race([red.catch(() => guardada), new Promise(z => setTimeout(z, 5000, guardada))]);
};
// Los archivos que se piden con su versión (?v=) no cambian: si ya están, salen de una. Al llegar otra versión se suelta la de antes.
const deVersion = async (e, url) => {
  const c = await caches.open(CACHE),
    clave = url.pathname + url.search,
    hay = await c.match(clave);
  if (hay) return hay;
  try {
    const r = await pide(e, clave);
    if (r.ok)
      for (const k of await c.keys()) {
        const u = new URL(k.url);
        if (u.pathname === url.pathname && u.search !== url.search) await c.delete(k);
      }
    return r;
  } catch {
    return (await c.match(clave, { ignoreSearch: true })) || Response.error();
  }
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
  if (e.request.mode === 'navigate') return e.respondWith(deUna(e));
  // La pregunta por una versión nueva: va a la red y lo que llega queda guardado para abrir la próxima vez.
  if (url.origin + url.pathname === self.registration.scope) return e.respondWith(pide(e, './').catch(() => Response.error()));
  if (!PROPIOS.has(url.pathname)) return;
  e.respondWith(url.search.startsWith('?v=') ? deVersion(e, url) : deRed(e, url.pathname));
});
