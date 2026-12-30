import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "jpg-a-pdf",
  texts: {
    name: "JPG a PDF",
    title: "JPG a PDF: une imágenes JPG, PNG y WebP en un solo PDF",
    metaDescription: "Convierte imágenes JPG, PNG y WebP en un solo PDF. Reordena las páginas, elige A4, Carta o el tamaño de la imagen y descarga. Sin subir nada.",
    h1: "Conversor de JPG a PDF",
    tagline: "Mete una o muchas imágenes en un solo PDF, en el orden que elijas.",
  },
  keywords: ["jpg a pdf", "jpeg a pdf", "png a pdf", "imagen a pdf", "foto a pdf", "imágenes a pdf", "webp a pdf", "escaneo a pdf", "convertir imagen en pdf", "unir imágenes"],
  content: {
    intro: [
      "Los formularios, las solicitudes y los adjuntos de correo suelen pedir un PDF cuando solo tienes una foto o un escaneo. Esta herramienta convierte imágenes JPG, PNG y WebP en un documento PDF: una imagen por página, en el orden que elijas, listo para descargar en unos segundos.",
      "Todo ocurre dentro de tu navegador. Tus fotos, escaneos de documentos de identidad y recibos nunca se suben a un servidor, lo que la hace una opción segura para documentos privados. Puedes añadir muchas imágenes a la vez, reordenarlas y quitar las que no quieras antes de crear el archivo.",
    ],
    howTo: [
      "Suelta tus imágenes en el recuadro o elígelas desde tu dispositivo. Puedes añadir más en cualquier momento.",
      "Usa las flechas para poner las páginas en el orden correcto y quita las imágenes que no quieras.",
      "Elige un tamaño de página (A4, Carta de EE. UU. o el tamaño exacto de cada imagen) y un margen.",
      "Pulsa Crear PDF y descarga el archivo terminado.",
    ],
    howItWorks: {
      paragraphs: [
        "Una página PDF puede contener una imagen directamente. En los archivos JPG la herramienta incrusta los datos JPEG originales sin recomprimir, así que la calidad es exactamente la que aportaste y el PDF pesa casi lo mismo que las fotos. Las imágenes PNG se incrustan sin pérdida, con su transparencia. Las imágenes WebP se convierten antes a JPEG de alta calidad, porque PDF no puede guardar WebP.",
        "Las fotos de móvil suelen guardarse de lado con una pequeña etiqueta que indica al software cómo girarlas. La herramienta lee esa etiqueta y, cuando una foto necesita girarse, la vuelve a dibujar del derecho antes de añadirla, de modo que las páginas nunca salen giradas.",
        "Con A4 o Carta, cada imagen se escala para caber en la página y se centra, y las imágenes horizontales reciben una página horizontal. Con «Mismo tamaño que la imagen» cada página coincide con su imagen, lo mejor para escaneos y capturas de pantalla. Los márgenes añaden espacio en blanco alrededor.",
        "Cada imagen se convierte en una página, con el tamaño de la imagen salvo que elijas un formato de página fijo como A4, en cuyo caso la foto se ajusta dentro de la página con márgenes. Las imágenes se incrustan en el PDF tal cual, así que un PDF hecho con fotos grandes seguirá pesando mucho; pasar las fotos antes por el Compresor de imágenes mantiene el documento lo bastante ligero para enviarlo por correo. El orden de páginas sigue el orden en que dispongas las miniaturas.",
      ],
      formula: "página = imagen escalada para caber en (tamaño de página − márgenes), centrada\npágina del tamaño de la imagen = píxeles de la imagen × 0,75 pt",
    },
    examples: [
      { title: "Fotos de móvil de un documento firmado", body: "Añade las fotos en el orden de las páginas, elige A4 con un margen pequeño y crea el PDF. Cada foto pasa a ser una página A4, lista para enviar por correo." },
      { title: "Capturas de una conversación o de una web", body: "Elige «Mismo tamaño que la imagen» sin margen para que cada página coincida con su captura, sin bordes blancos." },
      { title: "Recibos para un informe de gastos", body: "Añade todas las fotos de los recibos, ordénalas por fecha y descarga un solo PDF para adjuntarlo a la solicitud." },
      { title: "Recibos para una reclamación de gastos", body: "Fotografía seis recibos de papel, añádelos en orden de fecha, elige A4 y envía un solo PDF ordenado a administración en lugar de seis adjuntos sueltos." },
    ],
    useCases: [
      "Enviar documentos escaneados o fotografiados a una empresa, colegio, banco o portal público.",
      "Combinar varios recibos, facturas o certificados en un solo archivo.",
      "Crear un álbum de fotos o un portfolio sencillo que se abra igual en todas partes.",
      "Archivar capturas e imágenes en un formato que no cambie entre dispositivos.",
      "Convertir las fotos de las notas de una pizarra tomadas en una reunión en un solo PDF para archivarlo con el proyecto.",
    ],
    tips: [
      "Si el PDF es demasiado grande para un límite de subida, reduce antes las imágenes con el Compresor de imágenes o con Cambiar tamaño de imagen.",
      "Para añadir después PDF que ya tengas, usa la herramienta Unir PDF.",
      "Elige la orientación de página que coincida con la mayoría de tus fotos; una foto horizontal apretada en una página vertical deja bandas vacías grandes.",
    ],
    faqs: [
      { q: "¿Se suben mis imágenes a un servidor?", a: "No. El PDF se construye por completo en tu navegador. Tus imágenes no salen de tu dispositivo y desaparecen al cerrar la página." },
      { q: "¿Se reducirá la calidad de las imágenes?", a: "Las imágenes JPG y PNG se incrustan tal cual, sin compresión adicional. Las imágenes WebP se convierten a JPEG de alta calidad porque PDF no puede guardar WebP." },
      { q: "¿Cómo cambio el orden de las páginas?", a: "Usa las flechas de subir y bajar junto a cada imagen. La primera imagen de la lista pasa a ser la primera página." },
      { q: "¿Puedo convertir también archivos PNG o WebP?", a: "Sí. La herramienta acepta JPG, PNG y WebP, y puedes mezclarlos en el mismo PDF. Las zonas transparentes de un PNG siguen siendo transparentes." },
      { q: "¿Hay límite en el número de imágenes?", a: "Este sitio no fija ninguno. Los lotes muy grandes de fotos de alta resolución usan mucha memoria, así que en un móvil antiguo crea varios PDF más pequeños y combínalos con Unir PDF." },
      { q: "¿Mis fotos perderán calidad dentro del PDF?", a: "Las imágenes se incrustan sin recompresión adicional más allá de la que elijas, así que lo que entra es lo que el PDF muestra. Si el archivo queda demasiado grande para enviarlo, comprime las fotos primero y vuelve a generar el PDF." },
    ],
  },
};
