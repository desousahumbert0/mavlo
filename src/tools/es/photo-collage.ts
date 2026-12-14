import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "crear-collage-de-fotos",
  texts: {
    name: "Crear collage de fotos",
    title: "Crear collage de fotos: une fotos en una cuadrícula y descarga",
    metaDescription: "Crea un collage de fotos online. Elige la cuadrícula, ajusta separación, borde y fondo, ordena las fotos y descarga JPG o PNG. Sin subir nada.",
    h1: "Creador de collages de fotos",
    tagline: "Une varias fotos en una sola imagen con la cuadrícula que elijas.",
  },
  keywords: ["collage de fotos", "crear collage", "hacer un collage", "cuadricula de fotos", "collage online", "unir fotos", "collage instagram", "mosaico de fotos", "crear collage de fotos", "juntar fotos en una"],
  content: {
    intro: [
        "Un collage reúne varias fotos en una sola imagen, algo útil para compartir un viaje, un evento o un antes y después en una sola publicación. Esta herramienta coloca tus fotos en una cuadrícula. Eliges el número de columnas y filas, la forma de la imagen final, la separación entre fotos, el borde, las esquinas y el color de fondo, y puedes reordenar o mezclar las fotos hasta que quede bien.",
        "El collage se crea en tu navegador. Tus fotos no se suben y la imagen terminada se genera en tu dispositivo con el ancho que elijas.",
      ],
      howTo: [
        "Suelta tus fotos en el recuadro. Añade hasta 24 y verás enseguida la vista previa.",
        "Elige una distribución como 2 × 2 o 3 × 3 y la forma del collage, por ejemplo 1:1 o 4:5.",
        "Ajusta la separación, el borde, las esquinas redondeadas y el color de fondo. Usa las flechas o Mezclar para cambiar el orden.",
        "Elige el ancho y el formato, y pulsa Descargar collage.",
      ],
      howItWorks: {
        paragraphs: [
        "Las fotos llenan las celdas de la cuadrícula de izquierda a derecha y de arriba abajo, en el orden de la lista bajo la vista previa. Cada foto se escala para cubrir su celda por completo y se centra, así la celda queda llena sin deformar la imagen; los bordes que no caben se recortan. Si tienes más fotos que celdas, las sobrantes se muestran atenuadas y se dejan fuera; si tienes menos, las celdas vacías se muestran en gris y se dejan con el color de fondo.",
        "La separación y el borde se definen para un collage de 1000 píxeles de ancho y se escalan con el ancho final, de modo que la vista previa se parece a lo que descargas. Los anchos de 1080, 1600 y 2400 píxeles sirven para publicaciones sociales, pantallas e impresiones. Una forma más alta como 4:5 o 9:16 va bien en pantallas de móvil e historias, y 16:9 en presentaciones y miniaturas de vídeo.",
        "JPG da un archivo pequeño y va bien para fotografías; PNG conserva cada píxel y va bien para collages con gráficos o capturas. Las fotos con marca de orientación del móvil se enderezan al añadirlas. Los collages muy grandes necesitan mucha memoria, así que si tu dispositivo se resiente, elige un ancho menor.",
        ],
      },
      examples: [
        { title: "Un resumen de vacaciones", body: "Elige 3 × 3 en 1:1 con una separación de 10 píxeles y fondo blanco para nueve fotos en una publicación cuadrada." },
        { title: "Un antes y después", body: "Elige 2 × 1 y 3:2, añade las dos fotos y descarga una comparación lado a lado." },
        { title: "Un collage para historias", body: "Elige 2 × 3 en 9:16 para seis fotos en una imagen alta pensada para pantallas de móvil." },
      ],
      useCases: [
        "Compartir varias fotos de un evento en una sola publicación.",
        "Hacer una comparación de antes y después.",
        "Crear un moodboard o un resumen de productos.",
        "Imprimir una imagen al estilo de una hoja de contactos.",
      ],
      tips: [
        "Elige fotos con orientación e iluminación similares para que la cuadrícula quede ordenada.",
        "Una separación pequeña y un fondo blanco o negro queda limpio en la mayoría de los muros.",
      ],
      faqs: [
        { q: "¿Se suben mis fotos?", a: "No. El collage se crea en tu navegador y tus fotos se quedan en tu dispositivo." },
        { q: "¿Cuántas fotos puedo añadir?", a: "Hasta 24, y la cuadrícula puede tener hasta 16 celdas (4 × 4)." },
        { q: "¿Puedo mover o ampliar una foto dentro de su celda?", a: "Cada foto se centra para llenar su celda. Puedes cambiar qué foto va en cada sitio reordenando la lista, y cambiar la forma del collage para variar el recorte." },
        { q: "¿Qué formato debo usar?", a: "JPG para fotografías y archivos pequeños, PNG para la máxima calidad." },
        { q: "¿Por qué algunas fotos aparecen atenuadas en la lista?", a: "No caben en la distribución elegida. Elige una cuadrícula mayor o quita algunas fotos." },
      ],
  },
};
