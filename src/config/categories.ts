import type { ByLocale, Locale } from "@/i18n/config";

export type CategoryId = "calculators" | "converters" | "image-tools" | "pdf-tools" | "text-tools" | "generators" | "audio-video" | "developer-tools";

export type CategoryTexts = {
  slug: string;
  name: string;
  /** SEO title without the brand suffix. */
  title: string;
  metaDescription: string;
  h1: string;
  blurb: string;
  intro: string[];
  faqs: { q: string; a: string }[];
};

export type CategoryConfig = {
  id: CategoryId;
  order: number;
  texts: ByLocale<CategoryTexts>;
};

export const categories: CategoryConfig[] = [
  {
    id: "calculators",
    order: 1,
    texts: {
      en: {
        slug: "calculators",
        name: "Calculators",
        title: "Free Online Calculators: Percentages, Age, Dates, BMI, Loans & More",
        metaDescription:
          "Free online calculators for everyday numbers: percentages, exact age, date differences, BMI, loan payments and aspect ratio. Instant answers with clear formulas, all in your browser.",
        h1: "Online calculators",
        blurb: "Percentages, age, dates, BMI, loans and more",
        intro: [
          "These calculators cover the small calculations that come up all the time: how much is 15% of a bill, how old someone is today, how many days remain until a deadline, what a loan costs each month, or whether a BMI sits in the healthy range. Each one shows the result straight away and explains the formula behind it, so you can check the logic instead of trusting a black box.",
          "Everything is calculated on your device. Nothing you type is sent anywhere, and no account is needed.",
        ],
        faqs: [
          {
            q: "Are the results exact?",
            a: "Yes. The calculators use exact calendar arithmetic and standard floating-point maths, and display results rounded only for readability. Each tool page explains its formula so you can verify it by hand.",
          },
          {
            q: "Do you store what I enter?",
            a: "No. Calculations run in your browser and the values you type never leave your device.",
          },
        ],
      },
      es: {
        slug: "calculadoras",
        name: "Calculadoras",
        title: "Calculadoras online gratis: porcentajes, edad, fechas, IMC y préstamos",
        metaDescription:
          "Calculadoras online gratuitas para el día a día: porcentajes, edad exacta, diferencia entre fechas, IMC, cuotas de préstamos y relación de aspecto. Resultados al instante con fórmulas claras, en tu navegador.",
        h1: "Calculadoras online",
        blurb: "Porcentajes, edad, fechas, IMC, préstamos y más",
        intro: [
          "Estas calculadoras resuelven los pequeños cálculos que surgen a diario: cuánto es el 15 % de una cuenta, qué edad tiene alguien hoy, cuántos días faltan para una fecha límite, cuánto pagarías al mes por un préstamo o si un IMC está en el rango saludable. Cada una muestra el resultado al instante y explica la fórmula, para que puedas comprobar la lógica en lugar de fiarte a ciegas.",
          "Todo se calcula en tu dispositivo. Nada de lo que escribes se envía a ningún sitio y no necesitas cuenta.",
        ],
        faqs: [
          {
            q: "¿Los resultados son exactos?",
            a: "Sí. Las calculadoras usan aritmética de calendario exacta y matemáticas estándar de coma flotante, y solo redondean para que el resultado sea legible. La página de cada herramienta explica su fórmula para que puedas verificarla a mano.",
          },
          {
            q: "¿Guardáis lo que escribo?",
            a: "No. Los cálculos se hacen en tu navegador y los valores que escribes nunca salen de tu dispositivo.",
          },
        ],
      },
    },
  },
  {
    id: "converters",
    order: 2,
    texts: {
      en: {
        slug: "converters",
        name: "Converters",
        title: "Free Unit Converters: Length, Weight, Shoe & Clothing Sizes",
        metaDescription:
          "Free online converters for length, weight and shoe and clothing sizes, with every common metric and imperial unit, exact conversion factors and full tables.",
        h1: "Unit converters",
        blurb: "Length, weight and clothing sizes",
        intro: [
          "Converters turn a measurement from one system into another: centimetres to inches, kilograms to pounds, miles to kilometres, or a shoe or clothing size from one country to another. The converters here use exact, internationally defined conversion factors, and show the same value in every other unit so you can pick the one you need.",
          "Results update as you type and work offline once the page has loaded.",
        ],
        faqs: [
          {
            q: "Which conversion factors do you use?",
            a: "The exact definitions: for example 1 inch is 25.4 mm, 1 pound is 0.45359237 kg and 1 international mile is 1,609.344 m. These are legal definitions, not rounded approximations.",
          },
          {
            q: "Why do some results show many digits?",
            a: "Results are shown with up to 10 significant digits so that small differences are not lost. Round the number to the precision you need.",
          },
        ],
      },
      es: {
        slug: "conversores",
        name: "Conversores",
        title: "Conversores gratis: longitud, peso y tallas de calzado y ropa",
        metaDescription:
          "Conversores online gratuitos de longitud, peso y tallas de calzado y ropa, con todas las unidades métricas e imperiales habituales, factores exactos y tablas completas.",
        h1: "Conversores de unidades",
        blurb: "Longitud, peso y tallas",
        intro: [
          "Los conversores pasan una medida de un sistema a otro: centímetros a pulgadas, kilogramos a libras, millas a kilómetros o la talla de un zapato o una prenda de un país a otro. Los de aquí usan factores de conversión exactos definidos internacionalmente y muestran el mismo valor en todas las demás unidades para que elijas la que necesitas.",
          "Los resultados se actualizan mientras escribes y funcionan sin conexión una vez cargada la página.",
        ],
        faqs: [
          {
            q: "¿Qué factores de conversión usáis?",
            a: "Las definiciones exactas: por ejemplo, 1 pulgada son 25,4 mm, 1 libra son 0,45359237 kg y 1 milla internacional son 1609,344 m. Son definiciones legales, no aproximaciones redondeadas.",
          },
          {
            q: "¿Por qué algunos resultados tienen tantos decimales?",
            a: "Los resultados se muestran con hasta 10 cifras significativas para no perder diferencias pequeñas. Redondea el número a la precisión que necesites.",
          },
        ],
      },
    },
  },
  {
    id: "image-tools",
    order: 3,
    texts: {
      en: {
        slug: "image-tools",
        name: "Image tools",
        title: "Free Online Image Tools: Compress, Convert, Resize & Remove Backgrounds",
        metaDescription:
          "Free image tools that run in your browser: compress and resize photos, convert HEIC to JPG, remove backgrounds, crop, add watermarks, make collages and GIFs and extract text from images. Nothing is uploaded.",
        h1: "Image tools",
        blurb: "Compress, convert, resize, remove backgrounds and more",
        intro: [
          "Photos are often larger than they need to be, in the wrong format, or in need of a quick fix before you can use them. These tools shrink and resize images for the web or email, convert iPhone HEIC photos to widely supported JPG files, remove backgrounds, crop, add watermarks, build collages and GIFs, and pull the text out of a picture.",
          "Unlike most online image services, nothing is uploaded: your pictures are processed by your own browser, which is both faster and more private.",
        ],
        faqs: [
          {
            q: "Are my images uploaded anywhere?",
            a: "No. Images are decoded, resized and re-encoded locally in your browser. Closing the tab discards them.",
          },
          {
            q: "Is there a file size limit?",
            a: "There is no limit set by this site. The practical limit is your device's memory: very large photos or many files at once can be slow on older phones, so process big batches in smaller groups.",
          },
        ],
      },
      es: {
        slug: "herramientas-de-imagen",
        name: "Herramientas de imagen",
        title: "Herramientas de imagen gratis: comprime, convierte, redimensiona y quita fondos",
        metaDescription:
          "Herramientas de imagen gratuitas en tu navegador: comprime y redimensiona fotos, convierte HEIC a JPG, quita fondos, recorta, añade marcas de agua, crea collages y GIF y extrae el texto de una imagen. No se sube nada.",
        h1: "Herramientas de imagen",
        blurb: "Comprime, convierte, redimensiona, quita fondos y más",
        intro: [
          "Las fotos suelen pesar más de lo necesario, estar en un formato que no toca o necesitar un arreglo rápido antes de poder usarlas. Estas herramientas reducen y redimensionan imágenes para la web o el correo, convierten las fotos HEIC del iPhone a archivos JPG compatibles con casi todo, quitan fondos, recortan, añaden marcas de agua, crean collages y GIF y extraen el texto de una imagen.",
          "A diferencia de la mayoría de servicios de imagen en línea, no se sube nada: tu propio navegador procesa las imágenes, lo que es más rápido y más privado.",
        ],
        faqs: [
          {
            q: "¿Mis imágenes se suben a algún sitio?",
            a: "No. Las imágenes se decodifican, redimensionan y vuelven a codificar en tu navegador. Al cerrar la pestaña se descartan.",
          },
          {
            q: "¿Hay un límite de tamaño de archivo?",
            a: "Esta web no impone ningún límite. El límite práctico es la memoria de tu dispositivo: fotos muy grandes o muchos archivos a la vez pueden ir lentos en móviles antiguos, así que procesa los lotes grandes en grupos más pequeños.",
          },
        ],
      },
    },
  },
  {
    id: "pdf-tools",
    order: 4,
    texts: {
      en: {
        slug: "pdf-tools",
        name: "PDF tools",
        title: "Free Online PDF Tools: Edit, Merge, Split, Sign & Convert",
        metaDescription:
          "Free PDF tools that run entirely in your browser: edit and sign PDFs, merge and split files, compress them and convert PDF to Word or JPG and images to PDF. No sign-up, no watermark.",
        h1: "PDF tools",
        blurb: "Edit, merge, split, sign and convert PDFs",
        intro: [
          "PDF files often contain contracts, invoices or personal documents, which is exactly the kind of file you should think twice about uploading to a stranger's server. The PDF tools here work on your device, so the documents never leave it.",
          "You can edit a PDF and fill in forms, sign documents, combine several files into one, split or compress them, convert them to Word or images, and download the result immediately, with no watermark.",
        ],
        faqs: [
          {
            q: "Is it safe to use these tools with private documents?",
            a: "Files are read and processed by your browser and are not sent to a server. Closing the tab removes them from memory.",
          },
          {
            q: "Can you open password-protected PDFs?",
            a: "Not at the moment. Remove the password in the app that created the file, then add it again.",
          },
        ],
      },
      es: {
        slug: "herramientas-pdf",
        name: "Herramientas PDF",
        title: "Herramientas PDF gratis: edita, une, divide, firma y convierte",
        metaDescription:
          "Herramientas PDF gratuitas que se ejecutan en tu navegador: edita y firma PDF, une y divide archivos, comprímelos y convierte PDF a Word o JPG e imágenes a PDF. Sin registro y sin marca de agua.",
        h1: "Herramientas PDF",
        blurb: "Edita, une, divide, firma y convierte PDF",
        intro: [
          "Los PDF suelen contener contratos, facturas o documentos personales, justo el tipo de archivo que conviene pensarse dos veces antes de subir al servidor de un desconocido. Las herramientas PDF de aquí funcionan en tu dispositivo, así que los documentos nunca salen de él.",
          "Puedes editar un PDF, rellenar formularios y firmarlo, unir varios archivos en uno, dividirlo o comprimirlo, convertirlo a Word o a imágenes y descargar el resultado al instante, sin marca de agua.",
        ],
        faqs: [
          {
            q: "¿Es seguro usar estas herramientas con documentos privados?",
            a: "Tu navegador lee y procesa los archivos, que no se envían a ningún servidor. Al cerrar la pestaña desaparecen de la memoria.",
          },
          {
            q: "¿Podéis abrir PDF protegidos con contraseña?",
            a: "Por ahora no. Quita la contraseña en la aplicación que creó el archivo y vuelve a añadirlo.",
          },
        ],
      },
    },
  },
  {
    id: "text-tools",
    order: 5,
    texts: {
      en: {
        slug: "text-tools",
        name: "Text tools",
        title: "Free Online Text Tools: Word Editor, Word Counter & Case Converter",
        metaDescription:
          "Free text tools for writers, students and marketers: edit Word documents, count words and characters, check reading time and keyword density, and convert text case. Private and instant.",
        h1: "Text tools",
        blurb: "Edit documents, count and convert text",
        intro: [
          "Text tools help you create, measure and shape writing: edit a Word document without installing anything, check how long an essay is, whether a meta description fits, or which words you repeat too often. They work as you type, so you can edit and re-check in one place.",
          "Your text stays in the browser. Nothing is saved or sent, which makes these tools safe for drafts and confidential documents.",
        ],
        faqs: [
          {
            q: "Is my text stored?",
            a: "No. The text you paste exists only in your browser tab and disappears when you close it.",
          },
          {
            q: "Do the tools work with languages other than English?",
            a: "Yes. Counting handles accented characters, emoji and languages written without spaces, such as Chinese or Japanese, using the browser's built-in text segmentation.",
          },
        ],
      },
      es: {
        slug: "herramientas-de-texto",
        name: "Herramientas de texto",
        title: "Herramientas de texto gratis: editor de Word, contador de palabras y más",
        metaDescription:
          "Herramientas de texto gratuitas: edita documentos de Word (.docx), cuenta palabras y caracteres, revisa el tiempo de lectura y convierte entre mayúsculas y minúsculas. Privadas e instantáneas, en tu navegador.",
        h1: "Herramientas de texto",
        blurb: "Edita documentos, cuenta y convierte texto",
        intro: [
          "Las herramientas de texto te ayudan a crear, medir y dar forma a lo que escribes: editar un documento de Word, saber cuánto mide un ensayo, si una meta descripción cabe, qué palabras repites demasiado o cambiar un texto de mayúsculas a minúsculas. Funcionan mientras escribes, así que puedes editar y volver a comprobar en el mismo sitio.",
          "Tu texto se queda en el navegador. No se guarda ni se envía nada, lo que hace que estas herramientas sean seguras para borradores y documentos confidenciales.",
        ],
        faqs: [
          {
            q: "¿Mi texto se guarda?",
            a: "No. El texto que pegas solo existe en la pestaña de tu navegador y desaparece al cerrarla.",
          },
          {
            q: "¿Las herramientas funcionan con otros idiomas además del inglés?",
            a: "Sí. El recuento admite caracteres con acentos, emojis e idiomas que se escriben sin espacios, como el chino o el japonés, usando la segmentación de texto del propio navegador.",
          },
        ],
      },
    },
  },
  {
    id: "generators",
    order: 6,
    texts: {
      en: {
        slug: "generators",
        name: "Generators",
        title: "Free Online Generators: QR Codes, Passwords & More",
        metaDescription:
          "Free online generators that run in your browser. Create QR codes for links, Wi-Fi and contacts, and generate strong random passwords. Download the results and use them anywhere.",
        h1: "Generators",
        blurb: "QR codes, passwords and more",
        intro: [
          "Generators create something new from a few inputs: a QR code for a link, a Wi-Fi network or a contact card, or a strong password you do not have to invent yourself. The results are produced on your device and can be downloaded in print-ready formats.",
          "Because nothing is sent to a server, the data you encode, such as a Wi-Fi password, and the passwords you generate are never shared with us.",
        ],
        faqs: [
          {
            q: "Do generated codes expire?",
            a: "No. The QR codes here are static: the data is stored in the image itself, so they work forever and do not depend on this website.",
          },
          {
            q: "Can I use the results commercially?",
            a: "Yes. What you generate is yours to use, including on printed materials.",
          },
        ],
      },
      es: {
        slug: "generadores",
        name: "Generadores",
        title: "Generadores gratis: códigos QR, contraseñas y más",
        metaDescription:
          "Generadores online gratuitos que funcionan en tu navegador. Crea códigos QR para enlaces, Wi-Fi y contactos, y genera contraseñas seguras y aleatorias. Descarga los resultados y úsalos donde quieras.",
        h1: "Generadores",
        blurb: "Códigos QR, contraseñas y más",
        intro: [
          "Los generadores crean algo nuevo a partir de unos pocos datos: un código QR para un enlace, una red Wi-Fi o una tarjeta de contacto, o una contraseña segura que no tienes que inventarte. Los resultados se producen en tu dispositivo y se pueden descargar en formatos listos para imprimir.",
          "Como no se envía nada a un servidor, los datos que codificas, por ejemplo la contraseña de una red Wi-Fi, y las contraseñas que generas nunca se comparten con nosotros.",
        ],
        faqs: [
          {
            q: "¿Los códigos generados caducan?",
            a: "No. Los códigos QR de aquí son estáticos: los datos están guardados en la propia imagen, así que funcionan siempre y no dependen de esta web.",
          },
          {
            q: "¿Puedo usar los resultados con fines comerciales?",
            a: "Sí. Lo que generas es tuyo, también en materiales impresos.",
          },
        ],
      },
    },
  },
  {
    id: "audio-video",
    order: 7,
    texts: {
      en: {
        slug: "audio-video",
        name: "Audio & Video",
        title: "Free Online Audio & Video Tools: Trim, Compress, Convert & Make GIFs",
        metaDescription:
          "Free audio and video tools that run in your browser: trim and compress video, trim audio, extract the sound from a video as MP3 and turn a clip into an animated GIF. Nothing is uploaded.",
        h1: "Audio and video tools",
        blurb: "Trim and compress video, make GIFs, extract sound",
        intro: [
          "These tools handle the small jobs people do with sound and video: cutting a section out of a recording or a video, shrinking a video file so it fits an upload limit, pulling the audio track out of a video, or turning a short clip into an animated GIF. They use the audio and video decoders already built into your browser.",
          "Your files are processed on your device and are never uploaded. That keeps private recordings private, but it also means the work depends on your browser and your device: which formats open is up to the browser, and long or very large files take time and memory.",
        ],
        faqs: [
          {
            q: "Are my audio and video files uploaded?",
            a: "No. They are decoded, edited and saved in your browser, so they never reach our servers.",
          },
          {
            q: "Why can my browser not open some files?",
            a: "The browser does the decoding, so it can open only the formats it supports. MP3, WAV, OGG and WebM audio work widely, and MP4 with H.264 and AAC works in most current browsers. If a file cannot be read, the tool says so.",
          },
          {
            q: "Is there a size limit for large files?",
            a: "The files are held in memory while they are processed, so each tool declines files that are too large for a browser. Very long recordings and videos can be slow on a phone.",
          },
        ],
      },
      es: {
        slug: "audio-y-video",
        name: "Audio y vídeo",
        title: "Herramientas de audio y vídeo gratis: recorta, comprime, convierte y crea GIF",
        metaDescription:
          "Herramientas gratuitas de audio y vídeo en tu navegador: recorta y comprime vídeos, recorta audio, extrae el sonido de un vídeo como MP3 y convierte un clip en un GIF animado. No se sube nada.",
        h1: "Herramientas de audio y vídeo",
        blurb: "Recorta y comprime vídeo, crea GIF, extrae sonido",
        intro: [
          "Estas herramientas resuelven los trabajos pequeños con sonido y vídeo: cortar un fragmento de una grabación o de un vídeo, reducir el peso de un vídeo para que quepa en un límite de subida, sacar la pista de audio de un vídeo o convertir un clip corto en un GIF animado. Usan los decodificadores de audio y vídeo que ya trae tu navegador.",
          "Tus archivos se procesan en tu dispositivo y nunca se suben. Eso mantiene privadas las grabaciones, pero también significa que el resultado depende de tu navegador y tu dispositivo: los formatos que se abren los decide el navegador, y los archivos largos o muy grandes tardan y consumen memoria.",
        ],
        faqs: [
          {
            q: "¿Se suben mis archivos de audio y vídeo?",
            a: "No. Se decodifican, editan y guardan en tu navegador, así que nunca llegan a nuestros servidores.",
          },
          {
            q: "¿Por qué mi navegador no abre algunos archivos?",
            a: "La decodificación la hace el navegador, así que solo abre los formatos que admite. MP3, WAV, OGG y audio WebM funcionan en casi todos, y MP4 con H.264 y AAC en la mayoría de navegadores actuales. Si un archivo no se puede leer, la herramienta te lo dice.",
          },
          {
            q: "¿Hay límite de tamaño?",
            a: "Los archivos se mantienen en memoria mientras se procesan, así que cada herramienta rechaza los que son demasiado grandes para un navegador. Las grabaciones y vídeos muy largos pueden ir lentos en un móvil.",
          },
        ],
      },
    },
  },
  {
    id: "developer-tools",
    order: 8,
    texts: {
      en: {
        slug: "developer-tools",
        name: "Developer Tools",
        title: "Free Online Developer Tools: JSON Formatter & Base64",
        metaDescription:
          "Free developer tools that run in your browser: format and validate JSON with clear errors, and encode or decode Base64 without breaking Unicode. Your data stays local.",
        h1: "Developer tools",
        blurb: "JSON and Base64",
        intro: [
          "Developers deal every day with small chunks of data that need checking or converting: an API response that arrives on one line, a token that is stored as Base64, a configuration file with a missing comma. These tools do those jobs in one click and explain what they find.",
          "Everything runs in your browser. The text you paste, which can include API responses and secrets, is never sent to a server or stored.",
        ],
        faqs: [
          {
            q: "Is the data I paste kept or sent anywhere?",
            a: "No. The text is processed in your browser and disappears when you close or refresh the page.",
          },
          {
            q: "Do the tools follow the standards?",
            a: "The JSON tool uses a strict parser that follows the JSON standard, and the Base64 tool follows the standard and URL-safe alphabets and treats text as UTF-8.",
          },
        ],
      },
      es: {
        slug: "herramientas-para-desarrolladores",
        name: "Herramientas para desarrolladores",
        title: "Herramientas para desarrolladores gratis: JSON y Base64",
        metaDescription:
          "Herramientas gratuitas para desarrolladores en tu navegador: formatea y valida JSON con errores claros y codifica o decodifica Base64 sin romper Unicode. Tus datos no salen de tu equipo.",
        h1: "Herramientas para desarrolladores",
        blurb: "JSON y Base64",
        intro: [
          "Los desarrolladores manejan a diario pequeños trozos de datos que hay que revisar o convertir: una respuesta de una API que llega en una sola línea, un token guardado en Base64, un archivo de configuración al que le falta una coma. Estas herramientas lo resuelven con un clic y explican lo que encuentran.",
          "Todo se ejecuta en tu navegador. El texto que pegas, que puede incluir respuestas de API y secretos, nunca se envía a un servidor ni se guarda.",
        ],
        faqs: [
          {
            q: "¿Se guarda o se envía a algún sitio lo que pego?",
            a: "No. El texto se procesa en tu navegador y desaparece al cerrar o recargar la página.",
          },
          {
            q: "¿Las herramientas siguen los estándares?",
            a: "La herramienta de JSON usa un analizador estricto que sigue el estándar JSON, y la de Base64 sigue los alfabetos estándar y URL-safe y trata el texto como UTF-8.",
          },
        ],
      },
    },
  },
];

export function getCategory(id: CategoryId): CategoryConfig {
  const found = categories.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown category: ${id}`);
  return found;
}

export function categoryTexts(id: CategoryId, locale: Locale): CategoryTexts {
  return getCategory(id).texts[locale] ?? getCategory(id).texts.en;
}

export function categoryBySlug(locale: Locale, slug: string): CategoryConfig | undefined {
  return categories.find((c) => (c.texts[locale]?.slug ?? c.texts.en.slug) === slug && (locale === "en" || c.texts[locale]));
}

export function categoryPath(id: CategoryId, locale: Locale): string {
  return `/${locale}/${categoryTexts(id, locale).slug}`;
}

export const sortedCategories = [...categories].sort((a, b) => a.order - b.order);
