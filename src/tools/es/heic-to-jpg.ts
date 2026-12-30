import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "heic-a-jpg",
  texts: {
    name: "HEIC a JPG",
    title: "Conversor de HEIC a JPG: fotos de iPhone a JPG o PNG",
    metaDescription: "Convierte fotos HEIC y HEIF del iPhone a JPG o PNG en tu navegador. Conversión por lotes, calidad ajustable y descarga en ZIP. Las fotos no se suben.",
    h1: "Conversor de HEIC a JPG",
    tagline: "Convierte las fotos HEIC del iPhone en JPG o PNG que se abren en cualquier sitio.",
  },
  keywords: ["heic", "heif", "iphone", "convertir", "jpg", "jpeg", "png", "foto", "apple", "heic a jpg", "heic a png", "ios"],
  content: {
    intro: [
      "Desde iOS 11, los iPhone y iPad guardan las fotos en HEIC, también llamado HEIF, un formato que conserva las imágenes con la mitad de peso que JPEG y una calidad parecida. El problema es la compatibilidad: muchos PC con Windows, móviles Android antiguos, webs, formularios y servicios de impresión no abren archivos HEIC. Este conversor los transforma en JPG o PNG.",
      "La conversión se hace por completo en tu navegador. Tus fotos no se suben, lo que importa porque las fotos de móvil suelen contener caras, documentos y la ubicación exacta donde se hicieron.",
    ],
    howTo: [
      "Suelta tus archivos HEIC o HEIF en el recuadro o elígelos desde tu dispositivo. Puedes seleccionar muchos a la vez.",
      "Elige JPG o PNG como formato de salida. Para JPG, elige una calidad; el 90 % es un buen valor por defecto.",
      "Pulsa Convertir. Cada foto se convierte de una en una para que incluso un móvil lento siga respondiendo.",
      "Descarga las fotos una a una o todas juntas en un ZIP.",
    ],
    howItWorks: {
      paragraphs: [
        "HEIC es un contenedor que guarda imágenes comprimidas con el códec de vídeo HEVC. El conversor carga una pequeña biblioteca de decodificación la primera vez que pulsas Convertir (pesa cerca de 1 MB y no se descarga en otras páginas), decodifica cada foto a píxeles y la vuelve a codificar como JPG o PNG.",
        "JPG tiene pérdida, así que el resultado es una nueva compresión de la imagen original. Con calidad 90 % la diferencia es invisible, aunque el archivo suele pesar más que el HEIC original. PNG no tiene pérdida y genera archivos mucho mayores, así que úsalo solo si necesitas píxeles exactos o transparencia.",
        "La conversión no conserva los metadatos igual que el original, y las Live Photos y la información de profundidad no se mantienen. Solo se convierte la imagen fija principal. Los perfiles de color como Display P3 se convierten a colores estándar.",
        "HEIC es el formato que usan los iPhone para guardar fotos con aproximadamente la mitad de tamaño que un JPEG y una calidad parecida, pero muchos PC con Windows, sitios web y aplicaciones antiguas aún no pueden abrirlo. El conversor decodifica cada foto HEIC en tu navegador y la vuelve a codificar como un JPG estándar, conservando la orientación y las dimensiones. Como el JPG es con pérdida, puede haber una pérdida de calidad muy pequeña, y el movimiento de las fotos en vivo y los datos de profundidad no se trasladan: solo la imagen fija.",
      ],
      formula: "HEIC → decodificar a píxeles → codificar como JPG (calidad %) o PNG",
    },
    examples: [
      { title: "Enviar fotos del iPhone a un PC con Windows", body: "Selecciona las fotos HEIC, conviértelas a JPG al 90 % y descarga el ZIP. Los archivos se abren en cualquier visor o editor de Windows." },
      { title: "Subir una foto a un formulario", body: "Muchos portales de solicitudes solo aceptan JPG o PNG. Convierte la foto HEIC y sube el JPG." },
      { title: "Un lote de 40 fotos", body: "Suéltalas todas, conviértelas y descarga un solo ZIP en lugar de 40 archivos sueltos." },
      { title: "Fotos para un formulario que solo acepta JPG", body: "Selecciona las cinco fotos HEIC de tu iPhone, conviértelas en un solo lote y sube los JPG al formulario de seguros que rechazó los originales." },
    ],
    useCases: [
      "Abrir fotos del iPhone en Windows, móviles Android antiguos o programas antiguos.",
      "Subir fotos a webs, tiendas de segunda mano y formularios que rechazan HEIC.",
      "Compartir imágenes con personas que no pueden abrir HEIC.",
      "Preparar fotos para servicios de impresión que exigen JPG.",
      "Convertir fotos de iPhone antes de adjuntarlas a un correo para alguien con un PC con Windows antiguo.",
    ],
    tips: [
      "Para evitar conversiones en tu iPhone, ve a Ajustes, Cámara, Formatos y elige «Más compatible». Las fotos se guardarán como JPG, con archivos más grandes.",
      "Tras convertir, usa el Compresor de imágenes si los JPG pesan demasiado para un límite de subida.",
      "Convierte con la calidad más alta cuando los JPG sean para imprimir o archivar; usa una más baja cuando solo vayan a un formulario web con límite de tamaño.",
    ],
    faqs: [
      { q: "¿Qué es un archivo HEIC?", a: "HEIC es el formato de imagen por defecto de Apple en iPhone y iPad. Guarda las fotos con aproximadamente la mitad de peso que JPEG con una calidad parecida, pero no es compatible en todas partes." },
      { q: "¿Se suben mis fotos?", a: "No. La conversión se hace en tu dispositivo, dentro del navegador. Los archivos no llegan a nuestros servidores, así que tus fotos y su ubicación siguen siendo privadas." },
      { q: "¿Perderé calidad?", a: "JPG tiene pérdida, así que hay un cambio muy pequeño. Con calidad 90 % no se ve a simple vista. Elige PNG para evitar la compresión, a costa de archivos mayores." },
      { q: "¿Por qué mi JPG pesa más que el HEIC?", a: "HEIC es un formato más eficiente, por lo que la misma imagen ocupa más como JPG. Baja la calidad del JPG o pasa el resultado por el Compresor de imágenes si necesitas archivos más pequeños." },
      { q: "¿Funciona en iPhone y Android?", a: "Sí, en cualquier navegador moderno. Convertir lotes muy grandes en un móvil antiguo puede ser lento, así que hazlo en grupos más pequeños." },
      { q: "¿Por qué no puedo abrir archivos HEIC en mi ordenador?", a: "HEIC es el formato de foto elegido por Apple y su soporte fuera de los dispositivos Apple es irregular: muchas aplicaciones de Windows y Android y la mayoría de sitios web no pueden decodificarlo. El JPG se entiende en todas partes, y por eso convertir es la solución más sencilla." },
    ],
  },
};
