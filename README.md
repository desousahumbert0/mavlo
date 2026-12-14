# Mavlo — herramientas online gratuitas que funcionan en el navegador

Proyecto completo y definitivo: **41 herramientas** (28 anteriores + 13 nuevas: Quitar fondo, PDF a Word, Comprimir vídeo, Firmar PDF, Recortar imagen, Recortar vídeo, Calculadora IMC, Conversor de tallas, Imágenes a GIF, Calculadora de préstamos, Marca de agua, Collage de fotos, Temporizador) (las 18 anteriores + 10 restauradas: PDF Compressor, Split PDF, PDF to JPG, Image Format Converter, QR Code Scanner, Image to Text, Video to GIF, Audio Trimmer, JSON Formatter, Base64), editores de **PDF** y **Word**, **inglés y español** con selector de idioma, **interfaz rediseñada (buscador grande, barra de categorías con contadores y tarjetas legibles) con modo claro y oscuro**, SEO técnico, huecos de AdSense apagados y todo listo para Vercel.
Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · sin base de datos.

Correo de contacto: **infomavlotools@gmail.com** (configuración, pie de página, avisos legales y diccionarios; una prueba automática falla si queda un correo temporal).

## Herramientas (todas se ejecutan en el navegador; nada se sube a ningún servidor)

| Categoría | Herramientas |
|---|---|
| Calculators | Age Calculator · Date Calculator · Percentage Calculator · Aspect Ratio Calculator |
| Converters | Length Converter · Weight Converter |
| Image Tools | Image Compressor · Image Resizer · HEIC to JPG · Image Format Converter (JPG/PNG/WebP) · QR Code Scanner · Image to Text (OCR) |
| PDF Tools | Merge PDF · Split PDF · PDF Compressor · PDF to JPG · JPG to PDF · **PDF Editor** |
| Text Tools | Word Counter · Case Converter · **Word Document Editor** |
| Generators | QR Code Generator · Password Generator |
| Audio & Video | MP4 to MP3 · Audio Trimmer · Video to GIF |
| Developer Tools | JSON Formatter & Validator · Base64 Encoder & Decoder |

**Image to Text (OCR)** descarga el motor y los datos de idioma desde jsDelivr la primera vez que se usa (tu imagen no se envía; está indicado en los avisos legales). El resto no hace ninguna petición externa con tus archivos. Video to GIF y Audio Trimmer usan los decodificadores del navegador (sin FFmpeg), así que los formatos admitidos dependen de tu navegador.

## Instalar y ejecutar

Requisitos: Node.js 20 o superior.

```bash
npm install          # instala dependencias y copia pdf.js a public/vendor
cp .env.example .env.local    # (Windows: copy .env.example .env.local) y revisa los valores
npm run dev          # http://localhost:3000  → redirige a /en
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run typecheck` | Comprueba los tipos de TypeScript |
| `npm test` | 160 pruebas: lógica, SEO, idiomas, correo, sitemap, renderizado de las 41 herramientas en inglés y español |
| `npm run build` | Build de producción (necesita internet: descarga la tipografía Inter con `next/font`) |

**Antes de subirlo:** ejecuta `npm run typecheck`, `npm test` y `npm run build`. Si algo falla, copia el error completo.

### Si ya tienes el proyecto en tu ordenador
1. Haz una copia de tu carpeta (por si acaso) y conserva tu `.env.local` y la carpeta `.git`.
2. Descomprime este ZIP **sobre** tu carpeta del proyecto y acepta reemplazar.
3. Ejecuta `npm install` y después los comandos de arriba.
4. Súbelo a GitHub como siempre; Vercel lo desplegará solo. Si en Vercel definiste `NEXT_PUBLIC_CONTACT_EMAIL`, ese valor manda sobre el del código: pon `infomavlotools@gmail.com`.

## Variables de entorno

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública (canonical, sitemap, Open Graph) |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Correo mostrado en el pie de página y las páginas legales |
| `NEXT_PUBLIC_ADS_ENABLED` | `true` para activar anuncios. **Por defecto `false`** |
| `NEXT_PUBLIC_ADSENSE_CLIENT` y `..._SLOT_BELOW_TOOL / _IN_CONTENT / _SIDEBAR` | Datos de AdSense |
| `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION` | Analytics y Search Console (opcional) |

Antes de activar AdSense o Analytics en la UE/Reino Unido hay que configurar un CMP de consentimiento y actualizar las políticas de privacidad y cookies.

## Diseño

- Tokens de color, sombras y modo oscuro en `src/app/globals.css` (variables RGB). El modo oscuro sigue el ajuste del dispositivo y se puede cambiar con el botón de la cabecera; la elección se recuerda (`localStorage`) y se aplica antes de pintar, sin parpadeos.
- Tipografía Inter (`next/font`), tarjetas, cabecera con desenfoque, portada con buscador grande, accesos rápidos, directorio de todas las herramientas por categoría y adaptación a móviles.
- Para cambiar la marca: `name` en `src/config/site.ts` y los colores `--brand` / `--brand-2` en `globals.css`.

## Idiomas

- `/en/...` y `/es/...` con hreflang, canonical y sitemap. El selector está arriba a la derecha y abre **la misma página traducida** (o la portada si aún no existe en ese idioma).
- Las **41 herramientas están en español e inglés**: título, descripción, categoría, contenido de la página (qué es, cómo se usa, ejemplos, FAQ), palabras clave de búsqueda y textos de la interfaz. Cada una tiene su slug traducido (por ejemplo `/es/herramientas/...`) y aparecen las 8 categorías en `/es`.
- Cómo funciona: el contenido español vive en `src/tools/es/<id>.ts` (se fusiona en `registry.ts`) y los textos de la interfaz en `src/tools/ui-es.ts`; los componentes usan `tr("English text")` (`src/i18n/tr.tsx`) y, si falta una traducción, se muestra el inglés. Para traducir un texto nuevo, añádelo a `ui-es.ts`. Limitación: algunos mensajes de error de librerías, etiquetas `aria-label` con variables y la página 404 pueden seguir parcialmente en inglés.
- Añadir otro idioma: ver `src/i18n/config.ts` (lista de idiomas), `src/i18n/dictionaries/`, `src/config/categories.ts` y `src/content/legal.ts`.

## Añadir una herramienta

1. Crea `src/tools/<slug>/index.ts` (metadatos y contenido; copia uno existente) y `Tool.tsx` (componente de cliente que recibe `{ locale }`).
2. Añádela al array de `src/tools/registry.ts`.
3. `npm test`: una puerta de calidad exige ≥ 300 palabras de guía, ≥ 4 preguntas frecuentes, ≥ 2 ejemplos, enlaces relacionados y metadatos con longitud correcta. También se aplica en `npm run build`.

## Notas técnicas

- Las librerías pesadas se cargan solo cuando se usan: `pdf-lib`, `heic2any`, `qrcode`, `jsqr`, `tesseract.js`, `mammoth`, `docx`, `@breezystack/lamejs` (importaciones dinámicas) y `pdf.js` (se copia a `public/vendor/pdfjs` y se sirve desde tu propia web; esa carpeta no se sube a git).
- Redirecciones sin idioma (`/tools/x`, `/converters`…) → `/en/...` en `next.config.ts`; `/` → `/en`.
- Cabeceras de seguridad básicas incluidas. No hay Content-Security-Policy todavía (debe diseñarse junto con AdSense/Analytics).

## Qué se probó y qué no

Probado en este entorno: 79 pruebas unitarias; 68 comprobaciones en un navegador real (Chromium sin interfaz) de los editores de PDF y Word en inglés y español, el selector de idioma y el modo oscuro; los PDF descargados se validaron con qpdf, poppler y pypdf (también con páginas giradas y CropBox) y los .docx con python-docx y LibreOffice; capturas de pantalla de la portada, categorías, páginas de herramienta y legales en claro, oscuro y móvil. (Esta línea es de una fase anterior; la interfaz fue rediseñada después y esas capturas no se repitieron.)

**No probado aquí** (no había internet para instalar Next ni las librerías): `npm run typecheck` y `npm run build` completos, `mammoth` con tus propios .docx (se probó con el HTML que genera pandoc), `next/font`, Safari, Firefox y móviles reales. Revisa especialmente esas partes.

## Límites conocidos

**PDF Editor:** no edita el texto existente (añade texto, resaltados, cajas e imágenes y reorganiza páginas); «Tapar» no elimina el texto de debajo; el texto añadido usa Helvetica (sin griego, cirílico, árabe, chino ni emoji); no abre PDF con contraseña; máx. 100 MB y 400 páginas.
**Word Document Editor:** reconstruye el .docx desde el texto editado (no conserva fuentes, colores, márgenes, encabezados, comentarios ni control de cambios); solo .docx; usa `document.execCommand` (obsoleto pero compatible con todos los navegadores).
**Otros:** la página 404 sale en inglés.

## Verificado y no verificado

Verificado: 160 pruebas automáticas (lógica de las 41 herramientas, SEO, idiomas, correo, renderizado en inglés y español) y el renderizado en servidor de la portada, /tools y una categoría en ambos idiomas (41 tarjetas cada una). Sin verificar: el aspecto real en el navegador tras el rediseño. Sin verificar en mi entorno: `npm run typecheck`, `npm run build`, mammoth con un .docx real y Safari/Firefox/móviles. Ejecuta esos comandos tras `npm install`.


## Herramientas nuevas: motores pesados y licencias

- **ffmpeg.wasm** (Comprimir y Recortar vídeo): el núcleo `@ffmpeg/core` es GPL-2.0-or-later. Se copia a `public/vendor/ffmpeg` (script `postinstall`) y se sirve desde tu propia web; las herramientas enlazan su código fuente: https://github.com/ffmpegwasm/ffmpeg.wasm. La primera vez descarga unos 30 MB.
- **MediaPipe Selfie Segmentation** (Quitar fondo): Apache-2.0. Se copia a `public/vendor/selfie`. Solo recorta personas.
- No se usa `@imgly/background-removal` (AGPL-3.0).
- Sin verificar en mi entorno (sin red): `npm run typecheck`, `npm run build`, la carga real de ffmpeg.wasm y MediaPipe en un navegador, y el aspecto en móviles.
