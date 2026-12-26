// Arma la página con lo que dice config.json. Para cambiar enlaces, textos o tema, edita config.json.

// Temas disponibles. El nombre de la izquierda es el que va en "tema" en config.json.
// "barra" es el color de la barra del navegador en el celular; "muestra", los colores del botón en el selector.
const TEMAS = {
  oscuro:   { nombre: 'Oscuro', en: 'Dark',   barra: '#141414', muestra: ['#141414', '#000000', '#ff6b6b'] },
  vidrio:   { nombre: 'Vidrio', en: 'Glass',   barra: '#e9eefc', muestra: ['#dfe7ff', '#ffffff', '#6d28d9'] },
  claro:    { nombre: 'Claro', en: 'Light',    barra: '#f5f5f3', muestra: ['#f5f5f3', '#ffffff', '#e11d48'] },
  neo:      { nombre: 'Neo', en: 'Neo',      barra: '#fff5d6', muestra: ['#fff5d6', '#ff90e8', '#000000'] },
  terminal: { nombre: 'Terminal', en: 'Terminal', barra: '#0c0f0a', muestra: ['#0c0f0a', '#11150f', '#7dff42'] },
  papel:    { nombre: 'Papel', en: 'Paper',    barra: '#fef6ee', muestra: ['#fef6ee', '#fffaf2', '#e07856'] },
  pantano:  { nombre: 'Pantano', en: 'Swamp',  barra: '#141c0b', muestra: ['#1f2d0f', '#3b5a12', '#c6e548'] },
};

// Colores de los lenguajes en la lista de librerías (los mismos que usa GitHub).
const LENGUAJES = { Java: '#b07219', TypeScript: '#3178c6', JavaScript: '#f1e05a', Python: '#3572A5', Kotlin: '#A97BFF', HTML: '#e34c26', CSS: '#663399', Shell: '#89e051' };

// Versión con la que index.html pidió este archivo; config.json se pide con la misma para que no se mezclen.
const VERSION = new URL(document.currentScript.src).searchParams.get('v') || '0';
const raiz = document.documentElement;
// Navegadores dentro de otras apps (Instagram, Facebook, TikTok, Pinterest, Snapchat), que no dejan guardar contactos.
const NAVEGADOR_DE_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Pinterest|Snapchat/i.test(navigator.userAgent);

// Textos de la página en español e inglés. Los textos propios (bio, títulos, notas) van en config.json,
// dentro de "en" en cada parte que se quiera traducir.
const TEXTOS = {
  es: {
    verLibrerias: n => `Ver las ${n} librerías`, ocultarLista: 'Ocultar la lista', compartir: x => `Compartir ${x}`,
    escuchar: (x, a) => `Escuchar ${x}${a ? ', de ' + a : ''}`, enSpotify: x => `${x} en Spotify`, cancion: 'Canción',
    estrellas: n => `${n} estrellas`, copiado: 'Enlace copiado', nuevaVersion: 'Nueva versión', ultimoCambio: 'Último cambio', actualizado: x => `Actualizado ${x}`,
    falta: n => n === 1 ? 'Falta 1 día' : `Faltan ${n} días`, hoy: '¡Es hoy!', hace: n => n === 1 ? 'Fue ayer' : `Hace ${n} días`,
    error: 'No se pudo cargar la página. Mientras tanto, mis proyectos están en ',
    qr: 'Mostrar el código QR de esta página', temas: 'Cambiar el tema de la página', compartirPagina: 'Compartir esta página',
    avatar: 'Tocar a la chucha', redes: 'Mis redes',
    qrTitulo: 'Escanea y parcha', qrTexto: 'Muéstrale este código a quien quiera estas redes.', qrAlt: 'Código QR de cristianamad0.github.io',
    abreElArchivo: 'Abre el archivo descargado para agregar el contacto', abrirTitulo: 'Ábrela en tu navegador', abrirTexto: 'El navegador de esta app no deja guardar contactos. Toca ••• arriba y escoge Abrir en el navegador (Safari o Chrome); ahí vuelve a tocar Guardar contacto.', copiarEnlace: 'Copiar enlace',
    instalar: 'Instalar como app', instalada: 'Listo, ya está en tu pantalla de inicio',
    descargar: 'Descargar', cerrar: 'Cerrar', temasTitulo: 'Escoge un tema', temasTexto: 'Se queda guardado en este celular o computador.', listo: 'Listo',
  },
  en: {
    verLibrerias: n => `See all ${n} libraries`, ocultarLista: 'Hide the list', compartir: x => `Share ${x}`,
    escuchar: (x, a) => `Play ${x}${a ? ' by ' + a : ''}`, enSpotify: x => `${x} on Spotify`, cancion: 'Song',
    estrellas: n => `${n} stars`, copiado: 'Link copied', nuevaVersion: 'New release', ultimoCambio: 'Latest change', actualizado: x => `Updated ${x}`,
    falta: n => n === 1 ? '1 day to go' : `${n} days to go`, hoy: "It's today!", hace: n => n === 1 ? 'Yesterday' : `${n} days ago`,
    error: "The page couldn't load. Meanwhile, my projects are at ",
    qr: "Show this page's QR code", temas: "Change the page's theme", compartirPagina: 'Share this page',
    avatar: 'Poke the opossum', redes: 'My links',
    qrTitulo: 'Scan me', qrTexto: 'Show this code to anyone who wants these links.', qrAlt: 'QR code for cristianamad0.github.io',
    abreElArchivo: 'Open the downloaded file to add the contact', abrirTitulo: 'Open it in your browser', abrirTexto: "This app's browser can't save contacts. Tap ••• at the top and choose Open in browser (Safari or Chrome), then tap Save contact again.", copiarEnlace: 'Copy link',
    instalar: 'Install as an app', instalada: 'Done, it is on your home screen',
    descargar: 'Download', cerrar: 'Close', temasTitulo: 'Pick a theme', temasTexto: "It's saved on this phone or computer.", listo: 'Done',
  },
};

// Idioma de toda la página: el de "idioma" en config.json ("en" o "es"). Se fija al cargar config.json.
let idioma = 'es';
const tx = clave => TEXTOS[idioma][clave];

// Mezcla los textos en inglés de config.json ("en") cuando la página está en inglés.
function local(obj) {
  return idioma === 'en' && obj && obj.en ? { ...obj, ...obj.en } : obj;
}
const main = document.querySelector('main');
const lista = document.querySelector('.links');
let temaDelDueño = 'oscuro';

// --- Utilidades ---

function el(tag, atributos = {}, ...hijos) {
  const nodo = document.createElement(tag);
  for (const [k, v] of Object.entries(atributos)) {
    if (v === undefined || v === null || v === false) continue;
    if (k === 'class') nodo.className = v;
    else if (k === 'text') nodo.textContent = v;
    else if (k === 'style') nodo.style.cssText = v;
    else nodo.setAttribute(k, v === true ? '' : v);
  }
  for (const h of hijos.flat()) if (h) nodo.append(h);
  return nodo;
}

function icono(nombre) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('class', 'icon');
  svg.setAttribute('aria-hidden', 'true');
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', '#i-' + (document.getElementById('i-' + nombre) ? nombre : 'enlace'));
  svg.append(use);
  return svg;
}

// Solo deja pasar enlaces web, correo, teléfono o archivos de esta misma página.
function urlSegura(url) {
  if (typeof url !== 'string' || !url.trim()) return null;
  try {
    const u = new URL(url, location.href);
    return ['https:', 'http:', 'mailto:', 'tel:'].includes(u.protocol) ? u.href : null;
  } catch { return null; }
}

function slug(texto) {
  return String(texto || 'enlace').normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function botonCompartir(url, titulo) {
  return el('button', { class: 'more', type: 'button', 'data-share': url, 'data-title': titulo, 'aria-label': tx('compartir')(titulo) }, icono('puntos'));
}

// Los nombres propios no se traducen: si el navegador traduce la página (por ejemplo al español),
// "Steam" no debe salir como "Vapor". Un título es nombre propio si es igual al ícono
// (Steam con el ícono steam) o si el bloque trae "traducir": false. Los usuarios nunca se traducen.
function esNombrePropio(b, iconoPequeño) {
  if (b.traducir === false) return true;
  const icono = b.icono || iconoPequeño;
  return Boolean(icono && b.titulo) && b.titulo.toLowerCase().replace(/\s+/g, '') === icono;
}

// Título del botón, con la etiqueta de arriba y el texto pequeño de abajo (subtítulo o usuario).
function etiqueta(b, iconoPequeño) {
  const pequeño = b.subtitulo || b.usuario;
  return el('span', { class: 'label' },
    b.etiqueta && el('span', { class: 'tag', text: b.etiqueta }),
    el('strong', { text: b.titulo, translate: esNombrePropio(b, iconoPequeño) ? 'no' : null }),
    pequeño && el('small', { translate: b.subtitulo ? null : 'no' }, iconoPequeño ? icono(iconoPequeño) : null, pequeño));
}

// --- Tipos de bloque ---

const BLOQUES = {
  enlace(b) {
    const url = urlSegura(b.url);
    if (!url) return null;
    return el('div', { class: 'item' },
      el('a', { href: url, rel: b.mio === false ? null : 'me', 'data-goatcounter-click': b.id || slug(b.titulo) }, icono(b.icono), etiqueta(b)),
      b.compartir === false ? null : botonCompartir(url, b.titulo));
  },

  destacado(b) {
    const nodo = BLOQUES.enlace(b);
    nodo?.classList.add('featured');
    return nodo;
  },

  librerias(b) {
    const usuario = b.usuario;
    const perfil = 'https://github.com/' + encodeURIComponent(usuario);
    const repos = (b.repos || []).filter(r => r && r.nombre).map(local);
    const idLista = 'repos-' + slug(usuario);
    const ul = el('ul', { class: 'repos', id: idLista, hidden: true },
      repos.map(r => el('li', {},
        el('a', { href: perfil + '/' + encodeURIComponent(r.nombre), 'data-repo': r.nombre, 'data-goatcounter-click': 'repo-' + slug(r.nombre) },
          el('strong', { text: r.nombre, translate: 'no' }),
          r.nota && el('small', { text: r.nota }),
          el('span', { class: 'meta' })))));
    const boton = el('button', { class: 'toggle', type: 'button', 'aria-expanded': 'false', 'aria-controls': idLista },
      tx('verLibrerias')(repos.length), icono('flecha'));
    boton.addEventListener('click', () => {
      const abrir = ul.hidden;
      ul.hidden = !abrir;
      boton.setAttribute('aria-expanded', String(abrir));
      boton.firstChild.textContent = abrir ? tx('ocultarLista') : tx('verLibrerias')(repos.length);
    });
    if (b.estrellas !== false) cargarDatosDeGitHub(usuario, ul);
    return el('div', { class: 'item featured' },
      el('a', { href: perfil, rel: 'me', 'data-goatcounter-click': b.id || 'librerias' }, icono(b.icono || 'codigo'), etiqueta(b)),
      botonCompartir(perfil, b.titulo),
      repos.length ? boton : null,
      repos.length ? ul : null);
  },

  instagram(b) {
    const url = urlSegura(b.url);
    if (!url) return null;
    const fotos = (b.fotos || []).slice(0, 5);
    return el('div', { class: 'item card' },
      el('a', { href: url, rel: 'me', 'data-goatcounter-click': b.id || 'instagram' },
        fotos.length ? el('div', { class: 'grid' }, fotos.map((f, i) => el('img', { src: f, alt: '', loading: i ? 'lazy' : null }))) : null,
        etiqueta(b, 'instagram'),
        b.boton && el('span', { class: 'follow', text: b.boton })),
      botonCompartir(url, b.titulo));
  },

  // Lista de canciones con un solo reproductor: al tocar una canción, suena en el reproductor de Spotify
  // y unas barritas se mueven mientras suena. Si la herramienta de Spotify no carga, tocar una canción
  // solo la pone en el reproductor y el visitante le da play ahí.
  spotify(b) {
    const url = urlSegura(b.url);
    const canciones = (b.canciones || []).filter(c => /^[A-Za-z0-9]{22}$/.test(c.id || '')).map(c => {
      const [titulo, artista] = (c.nombre || '').split(', de ');
      return { id: c.id, titulo: c.titulo || titulo || tx('cancion'), artista: c.artista || artista || '', color: /^#[0-9a-f]{6}$/i.test(c.color || '') ? c.color : null };
    });
    if (!canciones.length) return null;
    const reproductor = el('iframe', {
      title: tx('enSpotify')(canciones[0].titulo),
      src: urlDelReproductor(canciones[0].id), height: '80', loading: 'lazy',
      allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture',
    });
    const filas = canciones.map((c, i) => el('li', {},
      el('button', { type: 'button', class: 'cancion', style: c.color ? `--cancion-clara:${tono(c.color, 0.62)};--cancion-oscura:${tono(c.color, 0.36)}` : null, 'aria-pressed': String(i === 0), 'aria-label': tx('escuchar')(c.titulo, c.artista), 'data-goatcounter-click': 'cancion-' + slug(c.titulo) },
        el('span', { class: 'num', 'aria-hidden': 'true' }, el('b', { text: String(i + 1) }), el('i', { class: 'eq' }, el('span'), el('span'), el('span'))),
        el('span', { class: 'datos', translate: 'no' }, el('strong', { text: c.titulo }), c.artista && el('small', { text: c.artista })),
        el('span', { class: 'avance', 'aria-hidden': 'true' }))));
    const lista = el('ol', { class: 'canciones' }, filas);
    conectarReproductor(reproductor, lista, canciones);
    return el('div', { class: 'item card music' },
      el('div', { class: 'card-body' },
        etiqueta({ ...b, usuario: null }, 'spotify'),
        el('div', { class: 'reproductor' }, reproductor),
        lista,
        url && b.boton && el('a', { class: 'follow', href: url, rel: 'me', 'data-goatcounter-click': b.id || 'spotify', text: b.boton })),
      url ? botonCompartir(url, b.titulo) : null);
  },

  // Botón que abre contacto.vcf: el celular ofrece guardar a la persona en los contactos.
  // iPhone (Safari): abre la tarjeta y ofrece "Crear contacto". Android: descarga el archivo y al
  // abrirlo lo agrega a Contactos. Dentro de Instagram, TikTok o Facebook no se puede guardar un
  // contacto, así que se explica cómo abrir la página en el navegador.
  contacto(b) {
    const archivo = b.archivo || 'contacto.vcf';
    const c = configuracion?.contacto || {};
    const nombre = ([c.nombre, c.apellido].filter(Boolean).join(' ') || 'contacto') + '.vcf';
    const enlace = el('a', { href: archivo, type: 'text/vcard', 'data-goatcounter-click': b.id || 'guardar-contacto', download: /Android/i.test(navigator.userAgent) ? nombre : null },
      icono(b.icono || 'contacto'), etiqueta(b));
    enlace.addEventListener('click', e => {
      if (NAVEGADOR_DE_APP) { e.preventDefault(); document.getElementById('abrir-navegador').showModal(); }
      else if (/Android/i.test(navigator.userAgent)) notify(tx('abreElArchivo'));
    });
    return el('div', { class: 'item' }, enlace);
  },

  cuenta(b) {
    const fecha = /^\d{4}-\d{2}-\d{2}$/.test(b.fecha || '') ? new Date(b.fecha + 'T00:00:00') : null;
    if (!fecha || isNaN(fecha)) return null;
    const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
    const dias = Math.round((fecha - hoy) / 86400000);
    const texto = dias > 0 ? tx('falta')(dias) : dias === 0 ? tx('hoy') : tx('hace')(-dias);
    const contenido = [el('span', { class: 'numero', text: dias === 0 ? '🎉' : String(Math.abs(dias)) }),
      el('span', { class: 'label' }, el('strong', { text: b.titulo }), el('small', { text: texto }))];
    const url = urlSegura(b.url);
    return el('div', { class: 'item card cuenta' },
      url ? el('a', { href: url, 'data-goatcounter-click': b.id || slug(b.titulo) }, contenido) : el('div', { class: 'card-body' }, contenido));
  },

  // Lo último que publicaste en GitHub: la versión más reciente y el último cambio. Si GitHub no
  // responde, la tarjeta no aparece.
  actividad(b) {
    if (!/^[A-Za-z0-9-]+$/.test(b.usuario || '')) return null;
    const filas = el('div', { class: 'actividad' });
    const tarjeta = el('div', { class: 'item card', hidden: true },
      el('div', { class: 'card-body' }, etiqueta({ ...b, usuario: null }, b.subtitulo ? 'cohete' : null), filas));
    cargarActividad(b.usuario, b.excluir || [b.usuario + '.github.io']).then(({ version, cambio }) => {
      const fila = (icon, que, nombre, url, fecha) => el('a', { href: url, 'data-goatcounter-click': 'actividad-' + slug(nombre) },
        icono(icon), el('span', {}, el('small', { text: que }), el('strong', { text: nombre })), el('time', { datetime: fecha, text: haceCuanto(fecha) }));
      if (version) filas.append(fila('cohete', tx('nuevaVersion'), version.nombre, version.url, version.fecha));
      if (cambio) filas.append(fila('commit', tx('ultimoCambio'), cambio.nombre, cambio.url, cambio.fecha));
      if (version || cambio) tarjeta.hidden = false;
    }).catch(() => {});
    return tarjeta;
  },

  seccion(b) {
    return b.titulo ? el('h2', { class: 'seccion', text: b.titulo }) : null;
  },
};

// --- Reproductor de Spotify (https://developer.spotify.com/documentation/embeds/references/iframe-api) ---

// El mismo color con otra luminosidad (de 0 a 1), para que las barritas se vean sobre fondos oscuros
// y claros sin perder el tono de la tarjeta de Spotify.
function tono(hex, luz) {
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  const l = (max + min) / 2;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  return `hsl(${Math.round(h * 60 + 360) % 360} ${Math.round(Math.min(Math.max(s, 0.45), 0.75) * 100)}% ${Math.round(luz * 100)}%)`;
}

function urlDelReproductor(id) {
  return `https://open.spotify.com/embed/track/${id}?utm_source=generator&theme=0`;
}

function conectarReproductor(reproductor, lista, canciones) {
  const botones = [...lista.querySelectorAll('.cancion')];
  let actual = 0, control = null;

  function marcar(i, sonando) {
    botones.forEach((b, j) => {
      b.setAttribute('aria-pressed', String(j === i));
      b.classList.toggle('sonando', j === i && sonando);
      if (j !== i) b.style.removeProperty('--avance');
    });
  }

  botones.forEach((boton, i) => boton.addEventListener('click', () => {
    if (control && i === actual) { control.togglePlay(); return; }
    actual = i;
    marcar(i, false);
    if (control) {
      control.loadUri('spotify:track:' + canciones[i].id);
      control.play();
    } else {
      reproductor.src = urlDelReproductor(canciones[i].id);
      reproductor.title = tx('enSpotify')(canciones[i].titulo);
    }
  }));

  // La herramienta de Spotify toma el reproductor y avisa cuando suena, se pausa o avanza.
  conHerramientaDeSpotify(api => {
    if (!reproductor.isConnected) return;
    api.createController(reproductor, { uri: 'spotify:track:' + canciones[actual].id, width: '100%', height: 80 }, c => {
      control = c;
      c.addListener('playback_update', e => {
        const { isPaused, position, duration } = e.data || {};
        marcar(actual, !isPaused);
        if (duration) botones[actual].style.setProperty('--avance', (100 * position / duration).toFixed(1) + '%');
      });
    });
  });
}

// La herramienta de Spotify se carga una sola vez; si la página se vuelve a armar, se reutiliza.
let herramientaDeSpotify = null;
const esperandoSpotify = [];
window.onSpotifyIframeApiReady = api => {
  herramientaDeSpotify = api;
  esperandoSpotify.splice(0).forEach(f => f(api));
};
function conHerramientaDeSpotify(f) {
  // Espera a que el bloque ya esté en la página antes de entregarle el reproductor a Spotify.
  if (herramientaDeSpotify) return queueMicrotask(() => f(herramientaDeSpotify));
  esperandoSpotify.push(f);
  if (!document.getElementById('spotify-api')) {
    document.body.append(el('script', { id: 'spotify-api', src: 'https://open.spotify.com/embed/iframe-api/v1', async: true }));
  }
}

// --- Estrellas y lenguajes desde GitHub (una sola consulta, guardada una hora) ---

async function cargarDatosDeGitHub(usuario, ul) {
  const clave = 'github2:' + usuario;
  let datos = null;
  try {
    const guardado = JSON.parse(sessionStorage.getItem(clave) || 'null');
    if (guardado && Date.now() - guardado.t < 3600e3) datos = guardado.d;
  } catch {}
  if (!datos) {
    try {
      const r = await fetch(`https://api.github.com/users/${encodeURIComponent(usuario)}/repos?per_page=100`);
      if (!r.ok) return;
      datos = {};
      for (const repo of await r.json()) datos[repo.name] = [repo.stargazers_count, repo.language, repo.pushed_at];
      try { sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), d: datos })); } catch {}
    } catch { return; }
  }
  ul.querySelectorAll('[data-repo]').forEach(a => {
    const info = datos[a.dataset.repo];
    if (!info) return;
    const [estrellas, lenguaje, cambio] = info;
    const meta = a.querySelector('.meta');
    if (lenguaje) meta.append(el('span', { class: 'lang', style: `--lang:${LENGUAJES[lenguaje] || '#888'}`, text: lenguaje }));
    if (estrellas > 0) meta.append(el('span', { 'aria-label': tx('estrellas')(estrellas) }, icono('estrella'), String(estrellas)));
    if (cambio) meta.append(el('time', { datetime: cambio, text: tx('actualizado')(haceCuanto(cambio)) }));
  });
}

// --- Actividad pública en GitHub (una consulta, guardada una hora) ---

async function cargarActividad(usuario, excluir) {
  const clave = 'actividad:' + usuario;
  let eventos = null;
  try {
    const guardado = JSON.parse(sessionStorage.getItem(clave) || 'null');
    if (guardado && Date.now() - guardado.t < 3600e3) eventos = guardado.d;
  } catch {}
  if (!eventos) {
    const r = await fetch(`https://api.github.com/users/${encodeURIComponent(usuario)}/events/public?per_page=100`);
    if (!r.ok) throw new Error('GitHub respondió ' + r.status);
    eventos = (await r.json()).map(e => ({
      tipo: e.type, repo: e.repo?.name || '', fecha: e.created_at,
      accion: e.payload?.action, fusionado: !!e.payload?.pull_request?.merged,
      version: e.payload?.release?.tag_name, url: e.payload?.release?.html_url,
    }));
    try { sessionStorage.setItem(clave, JSON.stringify({ t: Date.now(), d: eventos })); } catch {}
  }
  const corto = repo => repo.split('/').pop();
  const visibles = eventos.filter(e => !excluir.includes(corto(e.repo)));
  const v = visibles.find(e => e.tipo === 'ReleaseEvent' && e.accion === 'published' && e.version);
  const c = visibles.find(e => e.tipo === 'PushEvent' || (e.tipo === 'PullRequestEvent' && e.accion === 'closed' && e.fusionado));
  return {
    version: v && { nombre: `${corto(v.repo)} ${v.version}`, url: v.url || `https://github.com/${v.repo}/releases`, fecha: v.fecha },
    cambio: c && { nombre: corto(c.repo), url: `https://github.com/${c.repo}/commits`, fecha: c.fecha },
  };
}

// "hace 5 días", "hace 2 horas"… en el idioma de la página.
function haceCuanto(fecha) {
  const segundos = (new Date(fecha) - Date.now()) / 1000;
  const formato = new Intl.RelativeTimeFormat(idioma, { numeric: 'auto' });
  for (const [unidad, s] of [['year', 31536000], ['month', 2592000], ['week', 604800], ['day', 86400], ['hour', 3600], ['minute', 60]]) {
    if (Math.abs(segundos) >= s) return formato.format(Math.round(segundos / s), unidad);
  }
  return formato.format(0, 'minute');
}

// --- Temas ---

function aplicarTema(nombre) {
  const tema = TEMAS[nombre] ? nombre : 'oscuro';
  raiz.dataset.tema = tema;
  document.querySelector('meta[name="theme-color"]').setAttribute('content', TEMAS[tema].barra);
  document.querySelectorAll('.temas button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tema === tema)));
}

function temaGuardado() {
  try { return localStorage.getItem('tema'); } catch { return null; }
}

function prepararSelectorDeTemas() {
  const ventana = document.getElementById('ventana-temas');
  const cuadricula = ventana.querySelector('.temas');
  for (const [clave, t] of Object.entries(TEMAS)) {
    const [fondo, tarjeta, acento] = t.muestra;
    const b = el('button', { type: 'button', 'data-tema': clave, 'aria-pressed': 'false' },
      el('span', { class: 'muestra', style: `background:${fondo}` },
        el('i', { style: `background:${tarjeta};width:80%;outline:1px solid rgba(0,0,0,.08)` }),
        el('i', { style: `background:${acento};width:50%` })),
      el('span', { class: 'nombre-tema' }));
    b.addEventListener('click', () => {
      aplicarTema(clave);
      try { clave === temaDelDueño ? localStorage.removeItem('tema') : localStorage.setItem('tema', clave); } catch {}
    });
    cuadricula.append(b);
  }
  document.getElementById('abrir-temas').hidden = false;
  document.getElementById('abrir-temas').addEventListener('click', () => { aplicarTema(raiz.dataset.tema); ventana.showModal(); });
  document.getElementById('cerrar-temas').addEventListener('click', () => ventana.close());
  ventana.addEventListener('click', e => { if (e.target === ventana) ventana.close(); });
}

// --- Armar la página ---

let configuracion = null;

function armar(config) {
  configuracion = config;
  idioma = config.idioma === 'en' ? 'en' : 'es';
  temaDelDueño = TEMAS[config.tema] ? config.tema : 'oscuro';
  if (config.cambiarTema !== false) prepararSelectorDeTemas();
  aplicarTema((config.cambiarTema !== false && TEMAS[temaGuardado()]) ? temaGuardado() : temaDelDueño);
  const p = config.perfil || {};
  if (p.foto) {
    document.querySelector('.avatar').src = p.foto;
    raiz.style.setProperty('--foto', `url("${encodeURI(p.foto)}")`);
  }
  pintar(config);
}

// Pone los textos y los bloques en el idioma de la página.
function pintar(config) {
  raiz.lang = idioma;
  document.querySelectorAll('[data-t]').forEach(n => { n.textContent = tx(n.dataset.t); });
  document.querySelectorAll('[data-t-aria]').forEach(n => n.setAttribute('aria-label', tx(n.dataset.tAria)));
  document.querySelectorAll('[data-t-alt]').forEach(n => n.setAttribute('alt', tx(n.dataset.tAlt)));
  document.querySelectorAll('.temas button').forEach(b => { b.querySelector('.nombre-tema').textContent = TEMAS[b.dataset.tema][idioma === 'en' ? 'en' : 'nombre']; });

  const p = local(config.perfil || {});
  if (p.textoFoto) document.querySelector('.avatar').alt = p.textoFoto;
  if (p.nombre) document.querySelector('h1').textContent = p.nombre;
  if (p.bio) document.querySelector('.bio').textContent = p.bio;
  if (p.golpe) document.querySelector('.pow').textContent = p.golpe;
  const pie = local(config).pie;
  if (pie) document.querySelector('footer').textContent = pie;

  lista.querySelectorAll(':scope > :not(noscript)').forEach(n => n.remove());
  let i = 0;
  for (const original of config.bloques || []) {
    if (!original || original.oculto) continue;
    const b = local(original);
    const crear = BLOQUES[b.tipo];
    if (!crear) { console.warn('Tipo de bloque desconocido en config.json:', b.tipo); continue; }
    const nodo = crear(b);
    if (!nodo) { console.warn('Bloque incompleto en config.json:', b); continue; }
    nodo.style.setProperty('--i', i++);
    lista.append(nodo);
  }
}

function avisarError(error) {
  console.error(error);
  lista.append(el('p', { class: 'aviso' },
    tx('error'),
    el('a', { href: 'https://github.com/cristianamad0', text: 'github.com/cristianamad0' }), '.'));
}

// Contador de visitas y clics, sin cookies (https://www.goatcounter.com). Se carga después de armar
// la página para que cuente los toques en los botones.
function cargarContador() {
  if (!/\.github\.io$/.test(location.hostname)) return;
  const s = el('script', { 'data-goatcounter': 'https://cristianamad0.goatcounter.com/count', async: true, src: 'https://gc.zgo.at/count.js' });
  document.body.append(s);
}

const temaPrevio = temaGuardado();
if (TEMAS[temaPrevio]) raiz.dataset.tema = temaPrevio;

fetch(`config.json?v=${VERSION}`)
  .then(r => { if (!r.ok) throw new Error('config.json respondió ' + r.status); return r.json(); })
  .then(armar)
  .catch(avisarError)
  .finally(() => { main.classList.add('listo'); cargarContador(); });

// --- Compartir, golpe de la chucha y QR ---

const toast = document.querySelector('.toast');
function notify(texto) {
  toast.textContent = texto;
  toast.classList.add('show');
  clearTimeout(notify.t);
  notify.t = setTimeout(() => toast.classList.remove('show'), 1800);
}

// Compartir: abre el menú de compartir del celular; en computador copia el enlace.
document.addEventListener('click', async e => {
  const btn = e.target.closest('[data-share]');
  if (!btn) return;
  const url = btn.dataset.share, title = btn.dataset.title;
  if (navigator.share) {
    try { await navigator.share({ title, url }); return; } catch (err) { if (err.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); notify(tx('copiado')); }
  catch { notify(url); }
});

const avatar = document.getElementById('avatar');
avatar.addEventListener('click', () => {
  avatar.classList.remove('punch');
  void avatar.offsetWidth; // reinicia la animación si la tocan seguido
  avatar.classList.add('punch');
  if (navigator.vibrate) navigator.vibrate(30);
});

// --- Instalar como app ---
// Android y Chrome avisan cuando se puede instalar; ahí aparece el botón. En iPhone se instala desde
// Compartir → Agregar a inicio, porque Safari no deja mostrar un botón propio.
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
let pedidoDeInstalar = null;
const botonInstalar = document.getElementById('instalar');
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  pedidoDeInstalar = e;
  botonInstalar.hidden = false;
});
botonInstalar.addEventListener('click', async () => {
  if (!pedidoDeInstalar) return;
  pedidoDeInstalar.prompt();
  const { outcome } = await pedidoDeInstalar.userChoice;
  pedidoDeInstalar = null;
  botonInstalar.hidden = true;
  if (outcome === 'accepted') notify(tx('instalada'));
});

const ventanaNavegador = document.getElementById('abrir-navegador');
document.getElementById('cerrar-navegador').addEventListener('click', () => ventanaNavegador.close());
document.getElementById('copiar-enlace').addEventListener('click', async e => {
  e.preventDefault();
  try { await navigator.clipboard.writeText(location.origin + '/'); notify(tx('copiado')); } catch { notify(location.origin + '/'); }
});

const qr = document.getElementById('qr');
document.getElementById('open-qr').addEventListener('click', () => qr.showModal());
document.getElementById('close-qr').addEventListener('click', () => qr.close());
qr.addEventListener('click', e => { if (e.target === qr) qr.close(); });
