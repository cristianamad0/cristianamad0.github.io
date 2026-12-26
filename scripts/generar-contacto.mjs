// Crea contacto.vcf (la tarjeta de contacto del botón "Guardar contacto") con lo que dice config.json.
// Uso: node scripts/generar-contacto.mjs
// Si cambias tu nombre, tu foto o tus redes en config.json, vuelve a correrlo (o pídeselo a Claude).
import { readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const raiz = new URL('../', import.meta.url);
const config = JSON.parse(readFileSync(new URL('config.json', raiz), 'utf8'));
const enIngles = config.idioma === 'en';
const c = enIngles && config.contacto?.en ? { ...config.contacto, ...config.contacto.en } : (config.contacto || {});
const pagina = c.pagina || 'https://cristianamad0.github.io/';

// Texto de vCard: escapa comas, punto y coma y saltos de línea.
const texto = s => String(s).replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n');

// Cada red con su nombre, sacada de los bloques de config.json.
const NOMBRES = { github: 'GitHub', instagram: 'Instagram', spotify: 'Spotify', tiktok: 'TikTok', pinterest: 'Pinterest', facebook: 'Facebook', youtube: 'YouTube', x: 'X', linkedin: 'LinkedIn', discord: 'Discord', twitch: 'Twitch', steam: 'Steam' };
const redes = [];
for (const b of config.bloques || []) {
  if (b.oculto || b.enContacto === false) continue;
  if (b.tipo === 'librerias' && b.usuario) redes.push(['GitHub', 'https://github.com/' + b.usuario]);
  else if (b.tipo === 'instagram') redes.push(['Instagram', b.url]);
  else if (b.tipo === 'spotify' && b.url) redes.push(['Spotify', b.url]);
  else if (['enlace', 'destacado'].includes(b.tipo) && NOMBRES[b.icono]) redes.push([NOMBRES[b.icono], b.url]);
}

const lineas = [
  'BEGIN:VCARD', 'VERSION:3.0',
  `N:${texto(c.apellido || '')};${texto(c.nombre || '')};;;`,
  `FN:${texto([c.nombre, c.apellido].filter(Boolean).join(' '))}`,
  c.apodo && `NICKNAME:${texto(c.apodo)}`,
  `item1.URL:${pagina}`, `item1.X-ABLabel:${enIngles ? 'My page' : 'Mi página'}`,
  ...redes.flatMap(([nombre, url], i) => [`item${i + 2}.URL:${url}`, `item${i + 2}.X-ABLabel:${texto(nombre)}`]),
  c.nota && `NOTE:${texto(c.nota)}`,
].filter(Boolean);

// Foto: la de perfil, reducida a 256×256 en JPEG para que la tarjeta pese poco.
const foto = c.foto ?? config.perfil?.foto;
if (foto) {
  const jpg = execFileSync('python3', ['-I', '-c', `
import io, sys
from PIL import Image
im = Image.open(sys.argv[1]).convert('RGB')
im.thumbnail((256, 256))
b = io.BytesIO(); im.save(b, 'JPEG', quality=85)
sys.stdout.buffer.write(b.getvalue())`, new URL(foto, raiz).pathname]);
  lineas.push('PHOTO;ENCODING=b;TYPE=JPEG:' + jpg.toString('base64'));
}
lineas.push('END:VCARD');

// Las líneas largas se parten en pedazos de 75 caracteres, como pide el formato vCard.
const partir = l => l.length <= 75 ? l : l.match(/.{1,74}/g).map((p, i) => (i ? ' ' : '') + p).join('\r\n');
writeFileSync(new URL('contacto.vcf', raiz), lineas.map(partir).join('\r\n') + '\r\n');
console.log(`contacto.vcf listo: ${redes.length + 1} enlaces${foto ? ' y foto' : ''}.`);
