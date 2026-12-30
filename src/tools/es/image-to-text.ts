import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "imagen-a-texto",
  texts: {
    name: "Imagen a texto (OCR)",
    title: "Imagen a texto: extrae texto de imágenes con OCR",
    metaDescription: "Extrae texto de una foto, un escaneo o una captura con OCR en tu navegador. Inglés, español, francés, alemán, portugués e italiano. Copia o descarga el texto.",
    h1: "Imagen a texto (OCR)",
    tagline: "Convierte el texto de una imagen en texto que puedes copiar. La imagen se queda en tu dispositivo.",
  },
  keywords: ["ocr", "imagen a texto", "extraer texto", "foto a texto", "escaneo a texto", "texto de una imagen", "leer texto", "tesseract", "captura a texto", "jpg a texto", "png a texto"],
  content: {
    intro: [
      "El reconocimiento óptico de caracteres, u OCR, lee las letras de una imagen y las devuelve como texto que puedes copiar, editar y buscar. Úsalo con la foto de una página, un documento escaneado, una captura o un cartel, y pega las palabras en un documento en lugar de volver a teclearlas.",
      "El reconocimiento se ejecuta dentro de tu navegador con un motor de código abierto, así que la imagen no se sube nunca. La primera vez que lo usas hay que descargar el motor y los datos del idioma elegido, lo que tarda un poco y ocupa unos megabytes.",
    ],
    howTo: [
      "Elige el idioma del texto de la imagen. Inglés viene seleccionado por defecto.",
      "Suelta una imagen en el recuadro o elige un archivo. Sirven JPG, PNG y WebP.",
      "Pulsa Extraer texto. Una barra de progreso muestra los pasos y puedes cancelar en cualquier momento.",
      "Lee el resultado, corrige los errores en el cuadro y copia el texto o descárgalo como archivo .txt.",
    ],
    howItWorks: {
      paragraphs: [
        "La herramienta usa Tesseract, un conocido motor OCR de código abierto compilado para funcionar en un navegador. Encuentra líneas de texto en la imagen, las divide en caracteres y palabras y elige las letras más probables con un modelo de lenguaje. Como el modelo es específico de cada idioma, elegir el idioma correcto mejora mucho el resultado.",
        "El programa del motor y los datos del idioma se descargan la primera vez que se usan desde una red de distribución de contenidos pública (jsDelivr), y tu navegador puede conservarlos para la próxima vez. Tu imagen no se envía allí: solo se descargan los archivos del motor y el reconocimiento ocurre en tu dispositivo.",
        "El OCR nunca es perfecto y el resultado puede contener errores, así que revísalo siempre. El texto impreso limpio, bien iluminado, recto y de alto contraste funciona mejor. La escritura a mano, las tipografías decorativas, la letra muy pequeña, las páginas curvas, los fondos con ruido y las imágenes de baja resolución dan peores resultados.",
        "El reconocimiento de texto (OCR) ejecuta una red neuronal en tu navegador que estudia las formas de las letras en la imagen y reconstruye las palabras. La precisión depende mucho más de la entrada que del motor: un texto recto, con luz uniforme y sobre fondo liso se lee casi perfecto, mientras que la escritura a mano, el texto curvo de un envase y las fotos hechas en ángulo pierden letras o confunden caracteres parecidos como el 0 y la O. Revisa todo lo que importe, sobre todo los números.",
      ],
    },
    examples: [
      { title: "La foto de una página impresa", body: "Fotografía la página plana y con buena luz, elige su idioma y extrae el texto. Después corrige los pequeños errores en el cuadro antes de copiar." },
      { title: "Una captura con texto que no puedes seleccionar", body: "Sube la captura para copiar un párrafo, un mensaje de error o una tabla de números como texto." },
      { title: "Una carta escaneada", body: "Usa un escaneo de al menos 200 a 300 puntos por pulgada para el resultado más claro y descarga el texto como archivo .txt." },
      { title: "El acta desde una página fotografiada", body: "Fotografía el acta firmada de una reunión, extrae el texto y pégalo en el documento compartido en lugar de teclear tres páginas a mano." },
    ],
    useCases: [
      "Copiar texto de capturas, fotos y páginas escaneadas.",
      "Hacer buscables y editables documentos impresos antiguos.",
      "Guardar el texto de un cartel, una carta o una etiqueta que fotografiaste.",
      "Sacar citas y cifras de una imagen para pegarlas en tus notas.",
      "Copiar el texto de un cartel, una etiqueta o un mensaje de error que no puedes seleccionar directamente.",
    ],
    tips: [
      "Endereza y recorta la imagen para que el texto ocupe la mayor parte del encuadre antes de subirla.",
      "Si el resultado es malo, prueba con una imagen más nítida o más grande, comprueba que el idioma sea el correcto y evita sombras y reflejos.",
      "Recorta la imagen dejando solo el bloque de texto antes de procesarla: quitar logotipos, bordes y desorden del fondo mejora el resultado de forma notable.",
    ],
    faqs: [
      { q: "¿Se sube mi imagen?", a: "No. El reconocimiento se ejecuta en tu navegador. Solo se descargan el motor OCR y los archivos del idioma la primera vez que usas la herramienta." },
      { q: "¿Qué precisión tiene?", a: "Depende de la imagen. El texto impreso limpio en una buena fotografía suele leerse bien, pero el resultado puede tener errores, sobre todo con escritura a mano, letra pequeña o mala iluminación. Revisa siempre el texto." },
      { q: "¿Qué idiomas admite?", a: "Inglés, español, francés, alemán, portugués e italiano. Cada idioma necesita sus propios datos, que se descargan la primera vez que lo eliges." },
      { q: "¿Por qué tarda más la primera vez?", a: "El motor y los datos del idioma deben descargarse antes del primer reconocimiento. Tu navegador puede conservarlos, así que las siguientes veces pueden ser más rápidas." },
      { q: "¿Puede leer escritura a mano?", a: "No de forma fiable. El motor está pensado para texto impreso y la escritura a mano suele dar malos resultados." },
      { q: "¿Por qué se equivocó en algunas palabras?", a: "El OCR lee formas, no significados, así que la impresión desgastada, las fuentes raras y el poco contraste lo confunden. Una foto más recta, nítida y con más contraste corrige la mayoría de errores; comprueba siempre cifras y nombres carácter a carácter." },
    ],
  },
};
