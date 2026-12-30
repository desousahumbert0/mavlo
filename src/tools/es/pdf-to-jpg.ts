import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "pdf-a-jpg",
  texts: {
    name: "PDF a JPG",
    title: "PDF a JPG: convierte páginas de PDF en imágenes online",
    metaDescription: "Convierte páginas de PDF en imágenes JPG o PNG. Elige páginas, resolución y calidad y descarga imágenes sueltas o un ZIP. Sin subir nada.",
    h1: "Conversor de PDF a JPG",
    tagline: "Convierte páginas de PDF en imágenes JPG o PNG, con la resolución que elijas.",
  },
  keywords: ["pdf a jpg", "pdf a jpeg", "pdf a png", "pdf a imagen", "convertir pdf", "páginas de pdf a imágenes", "captura de pdf", "extraer páginas como imágenes"],
  content: {
    intro: [
      "Una página PDF no es una imagen, pero a veces la necesitas como tal: para ponerla en una diapositiva, publicar un documento como imagen o enviar una página a un programa que solo acepta JPG o PNG. Este conversor convierte en imágenes las páginas que elijas, con la resolución que quieras, y te deja descargarlas una a una o en un ZIP.",
      "La conversión ocurre en tu navegador con el mismo motor de código abierto que usa Firefox para mostrar PDF. El documento no se sube nunca y no se guarda nada al cerrar la página.",
    ],
    howTo: [
      "Suelta un PDF en el recuadro. Se muestra el número de páginas.",
      "Elige las páginas. Deja el cuadro vacío para todas o escribe una selección como 1-3, 5, 8-fin.",
      "Elige JPG o PNG, una resolución y, para JPG, una calidad.",
      "Pulsa Convertir. Una barra de progreso muestra cada página y puedes cancelar. Descarga las imágenes una a una o en un ZIP.",
    ],
    howItWorks: {
      paragraphs: [
        "Un PDF describe las páginas con texto, formas e imágenes de un tamaño fijo medido en puntos, donde 72 puntos hacen una pulgada. Para crear una imagen, el motor dibuja la página en un lienzo con la resolución elegida y el lienzo se guarda como JPG o PNG. A 72 ppp una página A4 mide unos 595 por 842 píxeles. A 150 ppp mide unos 1240 por 1754.",
        "La resolución decide la nitidez y el tamaño del archivo. De 100 a 150 ppp basta para ver en pantalla y de 200 a 300 ppp conviene para imprimir y para texto pequeño. Las páginas grandes con alta resolución necesitan mucha memoria, así que la herramienta limita el tamaño de una imagen a unos 40 millones de píxeles y baja la resolución cuando se supera.",
        "JPG da archivos más pequeños y es lo mejor para páginas con fotografías. PNG no tiene pérdida y es más nítido para texto y diagramas, pero los archivos son mayores. Las zonas transparentes se dibujan sobre blanco. El resultado es una imagen: el texto que contiene ya no se puede seleccionar. Los PDF protegidos con contraseña no se pueden abrir.",
        "Cada página se renderiza con la resolución que elijas y se guarda como una imagen JPG, así que el resultado se ve exactamente como la página en pantalla. Más resolución significa imágenes más grandes y nítidas y archivos más pesados: unos 150 DPI van bien para compartir y para diapositivas, mientras que 300 DPI es el ajuste a elegir si la imagen se va a imprimir. El texto del JPG forma parte de la imagen y ya no se puede seleccionar ni buscar, a diferencia del PDF.",
      ],
      formula: "A4 a 150 ppp ≈ 1240 × 1754 px",
    },
    examples: [
      { title: "Una página de un informe para una presentación", body: "Escribe el número de página, elige PNG a 150 ppp y descarga una imagen nítida para colocar en una diapositiva." },
      { title: "Un folleto entero para compartir como imágenes", body: "Deja el cuadro de páginas vacío, elige JPG a 100 ppp y calidad 80 y descarga todas las páginas en un ZIP." },
      { title: "Una página que quieres imprimir como foto", body: "Elige JPG a 300 ppp y calidad 90 para conservar el detalle fino." },
      { title: "Una página para una presentación", body: "Convierte la página 6 de un informe en un JPG de alta resolución y colócala en una presentación, en lugar de capturar la pantalla del visor de PDF con sus barras de herramientas." },
    ],
    useCases: [
      "Poner páginas de PDF como imágenes en diapositivas, documentos y webs.",
      "Compartir una página en plataformas que no aceptan archivos PDF.",
      "Crear miniaturas o vistas previas de documentos.",
      "Enviar páginas a programas que solo abren JPG o PNG.",
      "Crear imágenes de vista previa de las páginas de un documento para un sitio web, un anuncio o una publicación en redes.",
    ],
    tips: [
      "Empieza con 150 ppp. Súbela solo si el texto se ve borroso, porque el tamaño de los archivos y el tiempo crecen rápido.",
      "Para hacer el camino inverso, usa JPG a PDF y vuelve a meter las imágenes en un PDF.",
      "Convierte solo las páginas que necesites: un documento de 100 páginas a 300 DPI genera cien imágenes grandes y una espera larga.",
    ],
    faqs: [
      { q: "¿Se sube mi PDF?", a: "No. Las páginas se generan en tu navegador y el documento nunca sale de tu dispositivo." },
      { q: "¿Cómo elijo páginas concretas?", a: "Escríbelas en el cuadro de páginas, separadas por comas, por ejemplo 1-3, 5, 8-fin. Déjalo vacío para todas." },
      { q: "¿Qué resolución debo usar?", a: "De 100 a 150 ppp va bien para pantallas. Usa de 200 a 300 ppp para imprimir o cuando el texto pequeño deba seguir nítido. Valores mayores dan imágenes más grandes y tardan más." },
      { q: "¿Por qué una página se ve distinta en mi visor de PDF?", a: "Si una fuente no está incrustada en el PDF, el motor la sustituye por una parecida. Las páginas con fuentes incrustadas se ven igual." },
      { q: "¿Puedo convertir un PDF largo?", a: "Sí, hasta 200 páginas por vez. Cada página consume memoria y tiempo, así que en documentos largos conviértelos por grupos." },
      { q: "¿Por qué el JPG se ve más suave que el PDF?", a: "Una página PDF se dibuja desde texto y vectores al tamaño al que la veas, mientras que un JPG es una cuadrícula fija de píxeles. Si se ve suave, sube la resolución y convierte de nuevo; la página original se puede renderizar tan grande como necesites." },
    ],
  },
};
