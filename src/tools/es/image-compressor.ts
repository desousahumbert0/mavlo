import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "compresor-de-imagenes",
  texts: {
    name: "Compresor de imágenes",
    title: "Compresor de imágenes: reduce el peso de JPG, PNG y WebP",
    metaDescription: "Comprime imágenes JPG, PNG y WebP en tu navegador. Elige calidad y tamaño, compara el antes y el después y descarga un archivo o un ZIP. No se sube nada.",
    h1: "Compresor de imágenes",
    tagline: "Haz las fotos más pequeñas para la web o el correo. Privado: nada sale de tu dispositivo.",
  },
  keywords: ["comprimir", "imagen", "foto", "reducir tamaño", "reducir peso", "optimizar", "jpg", "jpeg", "png", "webp", "kb", "mb", "comprimir imagen"],
  content: {
    intro: [
      "Las fotos grandes ralentizan las webs, llenan los archivos adjuntos del correo y superan los límites de los formularios. Este compresor de imágenes reduce el peso de archivos JPG, PNG y WebP volviéndolos a codificar con la calidad que elijas y, si quieres, escalándolos a un ancho o alto máximo. Verás el tamaño nuevo y el porcentaje ahorrado de cada archivo.",
      "A diferencia de la mayoría de compresores online, el trabajo se hace en tu navegador. Tus imágenes no se suben nunca, así que es seguro para fotos de carnet, documentos y fotos privadas, y no hay que esperar a ningún servidor.",
    ],
    howTo: [
      "Suelta las imágenes en el recuadro o elige archivos. Puedes añadir varios a la vez.",
      "Elige un formato de salida y una calidad. Entre 75 y 85 es un buen rango para fotos.",
      "Si quieres, limita el lado más largo, por ejemplo a 1920 píxeles para una imagen web a pantalla completa.",
      "Revisa el tamaño y el ahorro de cada archivo y descárgalos uno a uno o todos juntos en un ZIP.",
    ],
    howItWorks: {
      paragraphs: [
        "JPEG y WebP son formatos con pérdida: ahorran espacio descartando detalles que el ojo apenas nota. El ajuste de calidad controla cuánto se descarta. Bajarla de 100 a 80 suele reducir una foto a un tercio o menos sin diferencia visible, mientras que por debajo de 60 empiezan a verse artefactos en bloques.",
        "PNG no tiene pérdida, así que el control de calidad no afecta a la salida PNG. Para que un PNG pese menos hay que reducir sus dimensiones en píxeles o convertirlo a WebP o JPEG. Convierte a JPEG solo si la imagen no tiene transparencia, porque JPEG rellena de blanco las zonas transparentes.",
        "Casi todo el peso de una foto viene de su número de píxeles. Una imagen de 4.000 píxeles de ancho mostrada en un hueco de 1.000 desperdicia cerca del 94 % de sus píxeles, y por eso limitar el lado más largo suele ser el mayor ahorro. Si un resultado pesara más que el original, la herramienta conserva el archivo original.",
        "La compresión vuelve a codificar la foto con el nivel de calidad que elijas, intercambiando una pequeña cantidad de detalle fino por un archivo mucho más pequeño. El ahorro es mayor en las fotos de cámara, que los teléfonos guardan con ajustes de calidad muy altos. La compresión es con pérdida y acumulativa: comprimir de nuevo una imagen ya comprimida exprime dos veces los mismos píxeles, así que parte siempre de la foto original cuando necesites otro tamaño u otra calidad.",
      ],
      formula: "tamaño nuevo ≈ píxeles × bits por píxel a la calidad elegida\nahorro % = (original − nuevo) ÷ original × 100",
    },
    examples: [
      { title: "Una foto de móvil de 4 MB para una web", body: "Pon calidad 80, limita el lado más largo a 1920 píxeles y mantén JPEG. La foto suele bajar a unos cientos de kilobytes." },
      { title: "Una captura de pantalla guardada como PNG", body: "Elige WebP con calidad 85. Las capturas de colores planos se comprimen muy bien en WebP, a menudo a una fracción del tamaño del PNG." },
      { title: "Un adjunto demasiado grande", body: "Redimensiona a 1600 píxeles y usa calidad 75 para que varias fotos quepan en el límite de un correo o formulario." },
      { title: "Un anuncio inmobiliario que acepta 2 MB", body: "Diez fotos de teléfono de 6 MB cada una se comprimen a menos de 1 MB por foto con la calidad recomendada, y el portal acepta el conjunto entero sin una queja." },
    ],
    useCases: [
      "Acelerar una web o blog reduciendo sus imágenes, lo que también ayuda al posicionamiento.",
      "Meter fotos en adjuntos de correo, portales de solicitudes y formularios con límite de tamaño.",
      "Ahorrar espacio en el móvil, en un disco o en la nube.",
      "Preparar imágenes de producto, perfil y redes sociales con un tamaño coherente.",
      "Reducir fotos para que un formulario, un mercado de segunda mano o una plataforma de cursos acepte la subida.",
    ],
    tips: [
      "Comprime siempre desde la foto original, no desde una imagen ya comprimida. La compresión con pérdida repetida se acumula.",
      "Elige WebP si controlas dónde se usará la imagen. Todos los navegadores modernos lo admiten y los archivos suelen pesar entre un 25 y un 35 % menos que el JPEG.",
      "Las caras y el texto son lo primero que sufre cuando la calidad baja demasiado; si una foto contiene alguno de los dos, mantén los ajustes de calidad altos y acepta el archivo más grande.",
    ],
    faqs: [
      { q: "¿Se suben mis imágenes a un servidor?", a: "No. Tu navegador decodifica y vuelve a codificar las imágenes de forma local usando el lienzo. Nunca salen de tu dispositivo y se descartan al cerrar la pestaña." },
      { q: "¿Qué calidad debo elegir?", a: "Para fotos, entre 75 y 85 da un gran ahorro con casi ninguna pérdida visible. Para imágenes con texto o bordes marcados, prueba entre 85 y 90. Compara el resultado antes de usarlo en un sitio importante." },
      { q: "¿Por qué mi PNG no ha reducido su tamaño?", a: "PNG no tiene pérdida e ignora el ajuste de calidad. Reduce el tamaño máximo o elige WebP o JPEG como formato de salida. Si nada ayuda, el archivo ya estaba bien optimizado y la herramienta conserva el original." },
      { q: "¿Se eliminan metadatos como la ubicación?", a: "Sí. Al volver a codificar por el lienzo se pierden los metadatos EXIF, incluida la ubicación GPS y los datos de la cámara. La imagen sigue girada correctamente según su orientación." },
      { q: "¿Hay límite de archivos o de tamaño?", a: "Este sitio no impone límite. Las imágenes muy grandes o muchos archivos a la vez pueden ir lentos en móviles antiguos, así que procesa los lotes grandes en grupos más pequeños." },
      { q: "¿Qué nivel de calidad debería usar?", a: "La zona media-alta es el punto dulce para la mayoría de fotos: los archivos se reducen muchísimo mientras la diferencia es invisible en una pantalla. Baja más solo cuando un límite estricto de tamaño te obligue, y revisa después caras y textos." },
    ],
  },
};
