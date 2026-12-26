# cristianamad0.github.io

Mi página de enlaces: **https://cristianamad0.github.io**. Reemplaza a Linktree, sin publicidad y gratis con GitHub Pages.

## Cómo cambiar algo

Todo lo que se ve en la página sale de **`config.json`**: el tema, el nombre, la bio y cada botón. Se puede editar desde el celular en GitHub (abre el archivo y toca el lápiz). GitHub publica el cambio en uno o dos minutos.

```json
{
  "tema": "oscuro",
  "cambiarTema": true,
  "perfil": { "nombre": "@cristianamad0", "bio": "A parchar con Shrek y el combo.", "foto": "avatar.png" },
  "bloques": [ ... ],
  "pie": "© 2026 cristianamad0"
}
```

- **`tema`**: `oscuro`, `vidrio`, `claro`, `neo`, `terminal`, `papel` o `pantano`.
- **`cambiarTema`**: con `true`, los visitantes ven un botón con una paleta para escoger otro tema (se les queda guardado en su celular). Con `false`, todos ven el tuyo.
- **`bloques`**: los botones, en el orden en que salen. Para esconder uno sin borrarlo, agrégale `"oculto": true`. Para que una red salga en la página pero no en la tarjeta de "Guardar contacto", agrégale `"enContacto": false` (así está Steam).
- **Traductor del navegador:** si alguien traduce la página, los nombres de las redes no se traducen (así "Steam" no sale como "Vapor"). Esto pasa solo cuando el título es igual al ícono. Para proteger otro título, agrégale `"traducir": false`. Los usuarios, las canciones y los nombres de los repos tampoco se traducen.

### Tipos de bloque

| `tipo` | Qué muestra | Campos |
| --- | --- | --- |
| `enlace` | Un botón | `titulo`, `url`, `icono`, y opcional `usuario` o `subtitulo` |
| `destacado` | Un botón resaltado | lo mismo que `enlace`, más `etiqueta` (el texto pequeño de arriba) |
| `librerias` | Tus repos de GitHub, con lenguaje y estrellas en vivo | `titulo`, `usuario`, `repos` (cada uno con `nombre` y `nota`) |
| `instagram` | Tarjeta con 5 fotos | `titulo`, `usuario`, `url`, `fotos`, `boton` |
| `spotify` | Canciones para escuchar ahí mismo | `titulo`, `subtitulo`, `canciones` (cada una con `id` y `nombre`), `url`, `boton` |
| `cuenta` | Cuenta regresiva a una fecha | `titulo`, `fecha` (AAAA-MM-DD), y opcional `url` |
| `seccion` | Un título pequeño para separar grupos | `titulo` |
| `actividad` | Tu última versión publicada y tu último cambio en GitHub, con hace cuánto | `titulo`, `usuario`, y opcional `excluir` (repos que no quieres mostrar) |
| `contacto` | Botón que guarda tu contacto en el celular de quien lo toca | `titulo`, `subtitulo` |

Ejemplos para copiar:

```json
{ "tipo": "enlace", "titulo": "YouTube", "usuario": "cristianamad0", "icono": "youtube", "url": "https://www.youtube.com/@cristianamad0" }
{ "tipo": "cuenta", "titulo": "Versión 1.0 de mis librerías", "fecha": "2027-01-15" }
{ "tipo": "seccion", "titulo": "Mis redes" }
```

### Idioma

Toda la página sale en el idioma de `"idioma"` en `config.json`: `"en"` (inglés) o `"es"` (español). Los botones y ventanas ya están traducidos. Tus propios textos se escriben en español y su traducción va en `"en"`, en el perfil, en cada bloque o en cada repo; lo que no tenga `"en"` sale igual:

```json
{ "tipo": "enlace", "titulo": "Mi blog", "url": "https://…", "icono": "web", "en": { "titulo": "My blog" } }
```

Si cambias el idioma, cambia también la descripción en las etiquetas del inicio de `index.html` (son las de la vista previa al compartir) y vuelve a crear `contacto.vcf`.

Las estrellas de GitHub solo salen cuando un repo tiene al menos una. El `id` de una canción de Spotify es el código que va después de `/track/` en su enlace. El `color` (opcional, como `"#295e00"`) es el del fondo de la tarjeta que Spotify le pone a esa canción; las barritas y la línea de avance usan ese tono. Sin `color`, usan el color del tema.

**Íconos disponibles:** `github`, `instagram`, `spotify`, `tiktok`, `pinterest`, `facebook`, `youtube`, `whatsapp`, `x`, `linkedin`, `discord`, `twitch`, `steam`, `correo`, `enlace`, `codigo`, `musica`, `estrella`, `calendario`, `ubicacion`, `juego`, `web`. Son de [Tabler Icons](https://tabler.io/icons) (MIT) y están dentro de `index.html`.

### Lo que no está en config.json

- **La vista previa al compartir el enlace** (WhatsApp, Instagram, Facebook): las apps no leen `config.json`, así que si cambias el nombre o la bio, cámbialos también en las etiquetas `og:title`, `og:description` y `description` al inicio de `index.html`.
- **Las fotos:** reemplaza `avatar.png` (400×400), `ig-1.jpg` (la grande, 600×800) e `ig-2.jpg` a `ig-5.jpg` (400×400). Súbelas sin la ubicación del celular. `preview.png` (1200×630) es la imagen de la vista previa y `qr.png` es el código QR.
- **Cómo se guarda el contacto:** en iPhone, Safari abre la tarjeta y ofrece *Crear contacto nuevo*. En Android se descarga `Cristian Amado.vcf` y al abrirlo se agrega a Contactos. Dentro de Instagram, TikTok, Facebook o Pinterest no se puede guardar un contacto, así que la página explica cómo abrirla en el navegador.
- **La tarjeta de contacto:** el botón `contacto` abre `contacto.vcf`, con tu nombre, tu foto y tus redes. Se arma con lo que está en `"contacto"` y en los bloques de `config.json` corriendo `node scripts/generar-contacto.mjs`. Si cambias tus redes, vuelve a correrlo o pídeselo a Claude; la revisión automática te avisa si quedó desactualizada.
- **Los temas:** están en `temas.css`. Para crear uno, copia un bloque, cámbiale el nombre y los colores, y agrégalo a la lista `TEMAS` al inicio de `pagina.js`.
- **La versión de los archivos:** `index.html` pide `temas.css`, `estilos.css` y `pagina.js` con `?v=` y un número. Si cambias alguno de esos tres archivos, sube ese número en las tres líneas; así los celulares traen todo nuevo de una vez. Cambiar solo `config.json` no necesita nada de esto: se actualiza solo en unos 10 minutos.

## Instalarla como app

La página se puede instalar como una app, con la foto de perfil como ícono, y abre aunque no haya internet (con lo último que se vio).

- **iPhone:** en Safari, Compartir → **Agregar a inicio**.
- **Android y Chrome en computador:** aparece un botón con un celular arriba a la derecha; también sale en el menú del navegador como **Instalar app**.

Los íconos son `icono-192.png`, `icono-512.png` e `icono-adaptable-512.png` (el dibujo con margen, para Android). Si cambias la foto de perfil, cámbialos también. `sw.js` es lo que guarda la página para abrirla sin internet.

## Revisión automática

Cada vez que cambias algo, GitHub revisa `config.json` con `scripts/revisar-config.mjs`: que esté bien escrito, que el tema y los íconos existan, que los enlaces empiecen por `https://` y que las fotos estén en el repo. Si algo falla, sale una X roja en el cambio, te llega un correo y el mensaje dice qué arreglar. Lo más común es una coma de más o de menos.

## Visitas y clics

La página cuenta visitas y en qué botón tocan con [GoatCounter](https://www.goatcounter.com), gratis y sin cookies. Crea la cuenta con el código de sitio **cristianamad0** y verás los datos en https://cristianamad0.goatcounter.com.

## Volver a una versión anterior

- `respaldo-v2`: la página antes de `config.json` y los temas, con todo escrito en `index.html`.
- `respaldo-v1`: la primera versión, antes de animaciones, QR y contador.

Para volver a una, pídeselo a Claude o en GitHub: abre la rama, *Compare & pull request* hacia `main` y haz merge.

La idea de un solo archivo de configuración con temas intercambiables viene de [linkyee](https://github.com/ZhgChgLi/linkyee) (MIT); esta página no usa su código.
