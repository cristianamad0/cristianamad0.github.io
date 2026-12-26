// Revisa config.json antes de publicarlo: que sea JSON válido y que cada bloque tenga lo que necesita.
// Uso: node scripts/revisar-config.mjs
import { readFileSync, existsSync } from 'node:fs';

const errores = [];
const leer = ruta => readFileSync(new URL('../' + ruta, import.meta.url), 'utf8');
const existe = ruta => existsSync(new URL('../' + ruta, import.meta.url));

let config;
try {
  config = JSON.parse(leer('config.json'));
} catch (e) {
  console.error('config.json no es JSON válido: ' + e.message);
  console.error('Revisa comas de más o de menos, comillas sin cerrar y llaves { } o corchetes [ ] sin cerrar.');
  process.exit(1);
}

const js = leer('pagina.js');
const html = leer('index.html');
const versiones = [...html.matchAll(/(?:temas\.css|estilos\.css|pagina\.js)\?v=(\w+)/g)].map(m => m[1]);
if (versiones.length !== 3 || new Set(versiones).size !== 1) errores.push(`index.html: las versiones de temas.css, estilos.css y pagina.js deben ser el mismo número (hay: ${versiones.join(', ') || 'ninguna'})`);
const temas = [...js.matchAll(/^\s{2}(\w+):\s*\{ nombre:/gm)].map(m => m[1]);
const iconos = [...html.matchAll(/<symbol id="i-([\w-]+)"/g)].map(m => m[1]);
const tipos = ['enlace', 'destacado', 'librerias', 'instagram', 'spotify', 'cuenta', 'seccion', 'contacto', 'actividad'];

const urlValida = u => { try { return ['https:', 'http:', 'mailto:', 'tel:'].includes(new URL(u).protocol); } catch { return false; } };
const archivo = (ruta, donde) => { if (ruta && !urlValida(ruta) && !existe(ruta)) errores.push(`${donde}: no existe el archivo "${ruta}"`); };

if ('idioma' in config && !['es', 'en'].includes(config.idioma)) errores.push('"idioma" debe ser "en" o "es"');
if (!temas.includes(config.tema)) errores.push(`"tema" debe ser uno de: ${temas.join(', ')}`);
if ('cambiarTema' in config && typeof config.cambiarTema !== 'boolean') errores.push('"cambiarTema" debe ser true o false, sin comillas');
archivo(config.perfil?.foto, 'perfil.foto');
if (!Array.isArray(config.bloques)) errores.push('"bloques" debe ser una lista [ ... ]');

(config.bloques || []).forEach((b, i) => {
  const donde = `bloque ${i + 1}${b?.titulo ? ` ("${b.titulo}")` : ''}`;
  if (!b || typeof b !== 'object') return errores.push(`${donde}: no es un bloque { ... }`);
  if (!tipos.includes(b.tipo)) return errores.push(`${donde}: "tipo" debe ser uno de: ${tipos.join(', ')}`);
  if (b.tipo !== 'seccion' && !b.titulo) errores.push(`${donde}: le falta "titulo"`);
  if ('en' in b && (typeof b.en !== 'object' || Array.isArray(b.en))) errores.push(`${donde}: "en" debe ser un grupo { ... } con los textos en inglés`);
  if ('enContacto' in b && typeof b.enContacto !== 'boolean') errores.push(`${donde}: "enContacto" debe ser true o false`);
  if ('traducir' in b && typeof b.traducir !== 'boolean') errores.push(`${donde}: "traducir" debe ser true o false`);
  if (b.icono && !iconos.includes(b.icono)) errores.push(`${donde}: el ícono "${b.icono}" no existe. Disponibles: ${iconos.join(', ')}`);
  if (['enlace', 'destacado', 'instagram'].includes(b.tipo) && !urlValida(b.url)) errores.push(`${donde}: "url" debe empezar por https://`);
  if (b.tipo === 'spotify') {
    if (b.url && !urlValida(b.url)) errores.push(`${donde}: "url" debe empezar por https://`);
    (b.canciones || []).forEach((c, j) => {
      if (!/^[A-Za-z0-9]{22}$/.test(c?.id || '')) errores.push(`${donde}, canción ${j + 1}: "id" debe ser el código de 22 letras y números del enlace de la canción`);
      if (c?.color && !/^#[0-9a-f]{6}$/i.test(c.color)) errores.push(`${donde}, canción ${j + 1}: "color" debe ser un color como "#295e00"`);
    });
  }
  if (b.tipo === 'instagram') (b.fotos || []).forEach(f => archivo(f, donde));
  if (b.tipo === 'librerias') {
    if (!/^[A-Za-z0-9-]+$/.test(b.usuario || '')) errores.push(`${donde}: "usuario" debe ser tu usuario de GitHub`);
    (b.repos || []).forEach((r, j) => { if (!r?.nombre) errores.push(`${donde}, repo ${j + 1}: le falta "nombre"`); });
  }
  if (b.tipo === 'actividad' && !/^[A-Za-z0-9-]+$/.test(b.usuario || '')) errores.push(`${donde}: "usuario" debe ser tu usuario de GitHub`);
  if (b.tipo === 'contacto') archivo(b.archivo || 'contacto.vcf', donde);
  if (b.tipo === 'cuenta' && !/^\d{4}-\d{2}-\d{2}$/.test(b.fecha || '')) errores.push(`${donde}: "fecha" debe tener la forma AAAA-MM-DD, por ejemplo 2027-01-15`);
});

// Aviso (no error): si la tarjeta de contacto no tiene algún enlace de config.json, está desactualizada.
if (existe('contacto.vcf')) {
  const vcf = leer('contacto.vcf').replace(/\r\n /g, '');
  const faltan = (config.bloques || []).filter(b => !b.oculto && b.enContacto !== false && ['enlace', 'destacado', 'instagram'].includes(b.tipo) && b.url && !vcf.includes(b.url)).map(b => b.titulo);
  if (faltan.length) console.warn(`Aviso: contacto.vcf no tiene ${faltan.join(', ')}. Corre node scripts/generar-contacto.mjs para actualizarlo.`);
}

if (errores.length) {
  console.error('config.json tiene problemas:\n- ' + errores.join('\n- '));
  process.exit(1);
}
console.log(`config.json está bien: tema "${config.tema}", ${config.bloques.length} bloques.`);
