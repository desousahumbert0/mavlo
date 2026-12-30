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
        title: "Free Online Calculators: Age, Dates, BMI & Loans",
        metaDescription:
          "Free online calculators for everyday numbers: percentages, exact age, date differences, BMI, loan payments and aspect ratio. Instant answers with clear formulas, all in your browser.",
        h1: "Online calculators",
        blurb: "Percentages, age, dates, BMI, loans and more",
        intro: [
          "These calculators cover the small calculations that come up all the time: how much is 15% of a bill, how old someone is today, how many days remain until a deadline, what a loan costs each month, or whether a BMI sits in the healthy range. Each one shows the result straight away and explains the formula behind it, so you can check the logic instead of trusting a black box.",
          "Everything is calculated on your device. Nothing you type is sent anywhere, and no account is needed.",
          "Each calculator is built for the way the question is actually asked. The age calculator works in completed years, months and days, because that is what forms and deadlines use; the date calculator counts real calendar days; and the loan calculator shows the full repayment picture, so the cost of a longer term is visible instead of being hidden inside a smaller monthly figure.",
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
          { q: "Can I rely on these for official deadlines or payments?", a: "The arithmetic is exact, and each page explains its method so you can verify it. For legal deadlines, taxes or a real loan contract, confirm the specific rules that apply to your case, because conventions such as business days or fee structures vary." },
          { q: "Do the calculators work on a phone?", a: "Yes. They load fast, work with touch input and keep working offline once the page has loaded, because everything runs on the device." },
        ],
      },
      es: {
        slug: "calculadoras",
        name: "Calculadoras",
        title: "Calculadoras gratis: edad, fechas, IMC y préstamos",
        metaDescription:
          "Calculadoras online gratuitas para el día a día: porcentajes, edad exacta, diferencia entre fechas, IMC, cuotas de préstamos y relación de aspecto. Resultados al instante con fórmulas claras, en tu navegador.",
        h1: "Calculadoras online",
        blurb: "Porcentajes, edad, fechas, IMC, préstamos y más",
        intro: [
          "Estas calculadoras resuelven los pequeños cálculos que surgen a diario: cuánto es el 15 % de una cuenta, qué edad tiene alguien hoy, cuántos días faltan para una fecha límite, cuánto pagarías al mes por un préstamo o si un IMC está en el rango saludable. Cada una muestra el resultado al instante y explica la fórmula, para que puedas comprobar la lógica en lugar de fiarte a ciegas.",
          "Todo se calcula en tu dispositivo. Nada de lo que escribes se envía a ningún sitio y no necesitas cuenta.",
          "Cada calculadora está construida para la forma en que la pregunta se hace de verdad. La calculadora de edad trabaja con años, meses y días completos, porque es lo que usan los formularios y las fechas límite; la de fechas cuenta días reales de calendario; y la de préstamos muestra el coste completo, para que el precio de un plazo más largo se vea en lugar de esconderse dentro de una cuota mensual menor.",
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
          { q: "¿Puedo fiarme de ellas para plazos oficiales o pagos?", a: "La aritmética es exacta, y cada página explica su método para que puedas comprobarlo. Para plazos legales, impuestos o un contrato de préstamo real, confirma las reglas concretas de tu caso, porque convenciones como los días laborables o las comisiones varían." },
          { q: "¿Las calculadoras funcionan en el móvil?", a: "Sí. Cargan rápido, funcionan con la pantalla táctil y siguen funcionando sin conexión una vez cargada la página, porque todo se ejecuta en el dispositivo." },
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
          "Size conversion is the exception that proves the rule: there is no formula for clothing, because a size is a label agreed by each industry rather than a measurement. The size converter therefore works from the standard tables and from foot length in centimetres, the one measurement every shoe system can be traced back to.",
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
          { q: "Why do my converted results sometimes differ from another site?", a: "For units, they should not: the factors are exact legal definitions, and small differences usually come from rounding. For clothing and shoe sizes, tables genuinely differ between sources and brands, and the converter follows the most widely used charts." },
          { q: "Can I convert between any two units directly?", a: "Yes. Pick any starting unit and the value is shown in every other unit of the same family at once, so you can read the one you need without a second conversion." },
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
          "La conversión de tallas es la excepción que confirma la regla: no hay fórmula para la ropa, porque una talla es una etiqueta acordada por cada industria y no una medida. Por eso el conversor de tallas trabaja desde las tablas estándar y desde la longitud del pie en centímetros, la única medida a la que todo sistema de calzado puede remontarse.",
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
          { q: "¿Por qué mis resultados convertidos difieren a veces de los de otro sitio?", a: "En unidades no deberían: los factores son definiciones legales exactas, y las diferencias pequeñas suelen venir del redondeo. En tallas de ropa y calzado, las tablas difieren de verdad entre fuentes y marcas, y el conversor sigue las más utilizadas." },
          { q: "¿Puedo convertir directamente entre dos unidades cualesquiera?", a: "Sí. Elige cualquier unidad de partida y el valor se muestra a la vez en todas las demás unidades de la misma familia, para que leas la que necesitas sin una segunda conversión." },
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
        title: "Free Online Image Tools: Compress, Resize & Remove BG",
        metaDescription:
          "Free image tools that run in your browser: compress and resize photos, convert HEIC to JPG, remove backgrounds, crop, add watermarks, make collages and GIFs and extract text from images. Nothing is uploaded.",
        h1: "Image tools",
        blurb: "Compress, convert, resize, remove backgrounds and more",
        intro: [
          "Photos are often larger than they need to be, in the wrong format, or in need of a quick fix before you can use them. These tools shrink and resize images for the web or email, convert iPhone HEIC photos to widely supported JPG files, remove backgrounds, crop, add watermarks, build collages and GIFs, and pull the text out of a picture.",
          "Unlike most online image services, nothing is uploaded: your pictures are processed by your own browser, which is both faster and more private.",
          "The tools are deliberately single-purpose: one job per page, with the settings that job actually needs and no more. A photo that needs several jobs, such as converting from HEIC, then resizing and compressing, can go through the tools in sequence, downloading the result at each step and adding it to the next.",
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
          { q: "Will my photos lose quality?", a: "It depends on the job. Cropping keeps the pixels it keeps untouched. Converting and compressing re-encode the image, and the tools let you choose the quality to balance size against sharpness. The original file on your device is never modified." },
          { q: "Which formats are supported?", a: "JPG, PNG, WebP, GIF and HEIC cover most photos and screenshots. The browser does the decoding, so a format your browser cannot open cannot be processed; the tool tells you when that happens." },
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
          "Las herramientas son de un solo propósito a propósito: un trabajo por página, con los ajustes que ese trabajo necesita de verdad y nada más. Una foto que necesita varios trabajos, como convertir desde HEIC, después redimensionar y comprimir, puede pasar por las herramientas en secuencia, descargando el resultado en cada paso y añadiéndolo a la siguiente.",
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
          { q: "¿Mis fotos perderán calidad?", a: "Depende del trabajo. Recortar conserva intactos los píxeles que conserva. Convertir y comprimir vuelven a codificar la imagen, y las herramientas te dejan elegir la calidad para equilibrar tamaño y nitidez. El archivo original de tu dispositivo nunca se modifica." },
          { q: "¿Qué formatos se admiten?", a: "JPG, PNG, WebP, GIF y HEIC cubren la mayoría de fotos y capturas. La decodificación la hace el navegador, así que un formato que tu navegador no puede abrir no se puede procesar; la herramienta te avisa cuando pasa." },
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
          "There are no page credits to buy and no documents held behind a watermark: the file you download is the file the tool made, at full quality. Because the work happens on your device, the tools are also quick with the files people actually have, from a one-page form to a long scanned report.",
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
          { q: "Is there a limit on file size or pages?", a: "This site sets none. The practical limit is your device's memory: very large files, or PDFs with hundreds of pages, can be slow on an older phone, and splitting the job into smaller parts usually fixes that." },
          { q: "Do the tools add a watermark or change my documents?", a: "No watermark is ever added. Each tool changes only what it is for: merging, for example, copies pages exactly. Every tool page explains what it preserves and what it cannot." },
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
          "No hay créditos de páginas que comprar ni documentos retenidos tras una marca de agua: el archivo que descargas es el que la herramienta ha hecho, a máxima calidad. Y como el trabajo se hace en tu dispositivo, las herramientas también son rápidas con los archivos que la gente tiene de verdad, desde un formulario de una página hasta un informe escaneado y largo.",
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
          { q: "¿Hay límite de tamaño de archivo o de páginas?", a: "Este sitio no impone ninguno. El límite práctico es la memoria de tu dispositivo: los archivos muy grandes, o los PDF con cientos de páginas, pueden ir lentos en un móvil antiguo, y partir el trabajo en trozos más pequeños suele arreglarlo." },
          { q: "¿Las herramientas añaden marca de agua o cambian mis documentos?", a: "Nunca se añade ninguna marca de agua. Cada herramienta cambia solo aquello para lo que sirve: unir, por ejemplo, copia las páginas con exactitud. Cada página de herramienta explica qué conserva y qué no puede conservar." },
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
          "The editor opens real Word documents (.docx) in the browser, so a file from a colleague can be corrected and saved without installing office software, and the counters update as you type rather than after a paste-and-submit round trip. For writers, the word counter reports reading time and repeated words alongside the count, which is the information that actually improves a draft.",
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
          { q: "Can I edit a .docx without Microsoft Word?", a: "Yes. The online Word editor opens, edits and saves .docx files in your browser. Complex documents with elaborate layouts may simplify slightly, but everyday letters, essays and reports come through intact." },
          { q: "What counts as a word?", a: "A run of characters separated by spaces or punctuation. Hyphenated words count as one and numbers count as words, matching how most editors and submission forms count." },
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
          "El editor abre documentos reales de Word (.docx) en el navegador, así que un archivo de un compañero se puede corregir y guardar sin instalar programas de oficina, y los contadores se actualizan mientras escribes en lugar de tras pegar y enviar. Para quien escribe, el contador de palabras informa del tiempo de lectura y de las palabras repetidas junto al recuento, que es la información que de verdad mejora un borrador.",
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
          { q: "¿Puedo editar un .docx sin Microsoft Word?", a: "Sí. El editor de Word en línea abre, edita y guarda archivos .docx en tu navegador. Los documentos complejos con diseños elaborados pueden simplificarse un poco, pero las cartas, trabajos e informes cotidianos pasan intactos." },
          { q: "¿Qué cuenta como una palabra?", a: "Una serie de caracteres separados por espacios o signos de puntuación. Las palabras con guion cuentan como una y los números cuentan como palabras, igual que en la mayoría de editores y formularios." },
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
          "The password generator uses your browser's cryptographic randomness, not a formula that could be predicted, and the QR generator produces static codes whose data lives in the pattern itself. Both are cases where doing the job on your device is not just more private but more correct: a password a server has seen is a password you have shared.",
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
          { q: "Are the generated passwords strong?", a: "They are drawn from the browser's cryptographic random generator, and length does the heavy lifting: a random password of 16 or more characters is beyond practical guessing. Use a different one for every account and keep them in a password manager." },
          { q: "What can a QR code contain?", a: "Links, plain text, Wi-Fi network details, contact cards and more. The more data a code holds, the denser its pattern, so keep addresses short for reliable scanning at small sizes." },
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
          "El generador de contraseñas usa la aleatoriedad criptográfica de tu navegador, no una fórmula que pudiera predecirse, y el generador de QR produce códigos estáticos cuyos datos viven en el propio patrón. Ambos son casos en los que hacer el trabajo en tu dispositivo no es solo más privado, sino más correcto: una contraseña que un servidor ha visto es una contraseña que has compartido.",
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
          { q: "¿Las contraseñas generadas son seguras?", a: "Salen del generador aleatorio criptográfico del navegador, y la longitud hace el trabajo pesado: una contraseña aleatoria de 16 o más caracteres está fuera del alcance práctico de la adivinación. Usa una distinta para cada cuenta y guárdalas en un gestor de contraseñas." },
          { q: "¿Qué puede contener un código QR?", a: "Enlaces, texto sin formato, datos de una red Wi-Fi, tarjetas de contacto y más. Cuantos más datos guarda un código, más denso es su patrón, así que mantén las direcciones cortas para que se escaneen bien en tamaños pequeños." },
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
          "The honest trade-off of working in the browser is that your device does the heavy lifting: a short clip is processed in seconds, while a two-hour recording asks a lot of a phone. Each tool states its limits up front and refuses files it cannot handle rather than failing halfway through.",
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
          { q: "Which formats work best?", a: "MP4 video with H.264 and AAC, and MP3, WAV or WebM audio, are the safest choices because every modern browser can decode them. Other formats depend on the browser you use." },
          { q: "Will compressing or trimming change the quality?", a: "Trimming copies the streams without re-encoding, so quality is identical. Compressing re-encodes at a lower bitrate, which trades some detail for a much smaller file; the preview shows the result before you download." },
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
          "El intercambio honesto de trabajar en el navegador es que tu dispositivo hace el trabajo pesado: un clip corto se procesa en segundos, mientras que una grabación de dos horas le pide mucho a un teléfono. Cada herramienta declara sus límites desde el principio y rechaza los archivos que no puede manejar en lugar de fallar a la mitad.",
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
          { q: "¿Qué formatos funcionan mejor?", a: "El vídeo MP4 con H.264 y AAC, y el audio MP3, WAV o WebM, son las opciones más seguras porque cualquier navegador moderno puede decodificarlos. Otros formatos dependen del navegador que uses." },
          { q: "¿Comprimir o recortar cambia la calidad?", a: "Recortar copia las pistas sin volver a codificar, así que la calidad es idéntica. Comprimir vuelve a codificar con una tasa de bits menor, lo que intercambia algo de detalle por un archivo mucho más pequeño; la vista previa muestra el resultado antes de descargar." },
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
          "The point of doing this in the browser is trust: a JSON payload from production, or a Base64 string that turns out to hold a token, should not be pasted into a stranger's server just to be formatted. Here it is not, and reloading the page brings nothing you pasted back.",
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
          { q: "Does the JSON formatter change my data?", a: "No. Formatting changes only whitespace. Key order, values and number formats are preserved exactly, and minifying removes the whitespace again without touching the data." },
          { q: "Why does Base64 make text longer?", a: "Base64 encodes every three bytes as four characters, so the output is about a third longer than the input. That overhead is the price of carrying binary data through systems designed for text." },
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
          "El sentido de hacer esto en el navegador es la confianza: un JSON de producción, o una cadena Base64 que resulta contener un token, no debería pegarse en el servidor de un desconocido solo para darle formato. Aquí no se hace, y al recargar la página no vuelve nada de lo que pegaste.",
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
          { q: "¿El formateador de JSON cambia mis datos?", a: "No. Formatear solo cambia los espacios en blanco. El orden de las claves, los valores y los formatos de número se conservan con exactitud, y minificar vuelve a quitar los espacios sin tocar los datos." },
          { q: "¿Por qué Base64 alarga el texto?", a: "Base64 codifica cada tres bytes como cuatro caracteres, así que la salida es aproximadamente un tercio más larga que la entrada. Ese sobrecoste es el precio de transportar datos binarios por sistemas diseñados para texto." },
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
