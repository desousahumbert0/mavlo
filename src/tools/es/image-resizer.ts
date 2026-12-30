import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "cambiar-tamano-de-imagen",
  texts: {
    name: "Cambiar tamaño de imagen",
    title: "Cambiar tamaño de imagen: ancho y alto en píxeles o %",
    metaDescription: "Redimensiona imágenes JPG, PNG y WebP a un ancho y alto exactos en píxeles o por porcentaje, mantén la proporción y descarga. Gratis y privado, sin subir nada.",
    h1: "Cambiar tamaño de imagen",
    tagline: "Fija un tamaño exacto en píxeles o porcentaje, mantén las proporciones y descarga el resultado.",
  },
  keywords: ["redimensionar", "cambiar tamaño", "tamaño de imagen", "escalar imagen", "reducir imagen", "ampliar", "dimensiones", "ancho", "alto", "píxeles", "miniatura"],
  content: {
    intro: [
      "Las webs, las redes sociales, los formularios y las impresoras piden imágenes de un tamaño concreto. Esta herramienta cambia el ancho y el alto de una imagen JPG, PNG o WebP al número exacto de píxeles que necesitas, o la escala por un porcentaje, y te deja descargar el resultado enseguida.",
      "Mantén el candado activado y el otro lado se ajusta solo, de modo que la imagen nunca se estira ni se aplasta. El cambio de tamaño ocurre en tu navegador: tu foto no se sube a ningún sitio y el archivo original nunca se modifica.",
    ],
    howTo: [
      "Suelta una imagen en el recuadro o elige una desde tu dispositivo. Se muestra su tamaño actual.",
      "Elige Píxeles o Porcentaje y escribe un ancho o un alto nuevos. Con el candado activado, el otro valor se actualiza para mantener las proporciones.",
      "Elige el formato de salida y, para JPG o WebP, una calidad.",
      "Pulsa Cambiar tamaño, revisa la vista previa y el tamaño del archivo nuevo y descarga.",
    ],
    howItWorks: {
      paragraphs: [
        "Redimensionar vuelve a dibujar la imagen en un lienzo del tamaño nuevo con suavizado de alta calidad. Reducir una imagen descarta los píxeles que ya no necesita, lo que da un archivo más pequeño. Ampliar añade píxeles por interpolación, así que hace la imagen más grande pero no más nítida, y las ampliaciones fuertes se ven borrosas.",
        "Mantener la proporción significa multiplicar ancho y alto por el mismo factor. Si una foto de 4000 por 3000 se fija en 1200 píxeles de ancho, el alto pasa a 1200 × 3000 ÷ 4000, es decir, 900 píxeles. Si desbloqueas la proporción puedes escribir ambos valores libremente, a costa de deformar la imagen.",
        "Las fotos se giran según la orientación registrada por la cámara, así que las verticales no quedan de lado. Las zonas transparentes de PNG y WebP se conservan y se rellenan de blanco al guardar como JPG, porque JPG no tiene transparencia. Los navegadores limitan el tamaño del lienzo, por lo que los tamaños extremos pueden rechazarse.",
        "Redimensionar remuestrea la imagen: al reducir, se promedian los píxeles vecinos en menos pasos más grandes, y al ampliar se interpolan píxeles nuevos entre los existentes, y por eso una imagen ampliada nunca gana detalle real. Elegir el tamaño exacto en píxeles que pide tu destino, como 1080 píxeles de ancho para una publicación, evita un segundo redimensionado sin control por parte de la plataforma, que a menudo suaviza la imagen más que hacerlo tú mismo.",
      ],
      formula: "alto nuevo = ancho nuevo × alto original ÷ ancho original\nporcentaje: tamaño nuevo = tamaño original × porcentaje ÷ 100",
    },
    examples: [
      { title: "Una foto de móvil para una web", body: "Una foto de 4000 × 3000 redimensionada a 1600 píxeles de ancho pasa a 1600 × 1200. Guárdala como WebP al 80 % para que el archivo también pese mucho menos." },
      { title: "Una foto de perfil de exactamente 400 × 400", body: "Desactiva el candado y escribe 400 y 400. Si la foto no es cuadrada, recórtala antes para que la cara no se deforme." },
      { title: "Capturas a la mitad de tamaño", body: "Cambia a Porcentaje y escribe 50. Una captura de 2560 × 1440 pasa a 1280 × 720." },
      { title: "Una foto que cumple el límite de subida", body: "Un portal acepta como máximo 1200 píxeles en el lado más largo: redimensiona la foto de 4000 píxeles de la cámara a 1200 de ancho y se sube a la primera, con el aspecto exacto que querías." },
    ],
    useCases: [
      "Preparar imágenes para blogs, tiendas online, redes sociales y firmas de correo.",
      "Cumplir las dimensiones en píxeles que exige un formulario o un servicio de impresión.",
      "Crear miniaturas pequeñas a partir de fotos grandes.",
      "Reducir el peso de una imagen encogiéndola antes de compartirla.",
      "Dejar un conjunto de fotos de productos todas con las mismas dimensiones para una tienda o un catálogo.",
    ],
    tips: [
      "Redimensiona siempre desde la imagen original. Ampliar una imagen que ya se redujo da malos resultados.",
      "Usa la Calculadora de relación de aspecto para hallar un alto que case con un ancho en una proporción como 16:9.",
      "Redimensiona una copia, nunca tu único original, y mantén bloqueada la proporción salvo que quieras estirar la imagen a propósito.",
    ],
    faqs: [
      { q: "¿Se sube mi imagen a un servidor?", a: "No. La imagen se redimensiona dentro de tu navegador. Nunca sale de tu dispositivo y el archivo original no se modifica." },
      { q: "¿Cómo evito que la imagen se vea estirada?", a: "Deja el candado activado. Al cambiar el ancho, el alto se calcula a partir de las proporciones originales, y al revés." },
      { q: "¿Reducir el tamaño baja la calidad?", a: "Reducir mantiene las imágenes nítidas. Ampliar no puede añadir detalle real, así que las ampliaciones grandes se ven borrosas. JPG y WebP también pierden algo de detalle con calidades bajas." },
      { q: "¿Qué formatos admite?", a: "Se pueden abrir JPG, PNG y WebP, y guardar el resultado en cualquiera de los tres. Para fotos HEIC del iPhone usa antes la herramienta HEIC a JPG." },
      { q: "¿Cuál es el tamaño máximo que puedo crear?", a: "Los navegadores limitan el tamaño del lienzo, así que esta herramienta permite hasta 16.384 píxeles por lado y unos 100 megapíxeles en total, y menos en móviles antiguos." },
      { q: "¿Por qué mi imagen ampliada se ve borrosa?", a: "Al ampliar se inventan los píxeles intermedios promediando sus vecinos, así que los bordes se suavizan. Nada puede recuperar el detalle que no se capturó; para imprimir o mostrar en grande, parte del original más grande que tengas." },
    ],
  },
};
