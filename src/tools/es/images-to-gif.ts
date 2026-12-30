import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "crear-gif-desde-imagenes",
  texts: {
    name: "Crear GIF desde imágenes",
    title: "Crear GIF desde imágenes: une fotos en un GIF animado",
    metaDescription: "Une varias imágenes en un GIF animado. Ordena los fotogramas, ajusta velocidad y tamaño, reproduce adelante y atrás y descarga. En tu navegador, sin subir nada.",
    h1: "Creador de GIF desde imágenes",
    tagline: "Convierte un conjunto de imágenes en un GIF animado con la velocidad que elijas.",
  },
  keywords: ["crear gif desde imagenes", "imagenes a gif", "fotos a gif", "hacer gif con fotos", "crear gif animado", "jpg a gif", "png a gif", "gif de presentacion", "unir imagenes en gif", "generador de gif"],
  content: {
    intro: [
        "Una animación GIF es solo una pila de imágenes mostradas una tras otra. Esta herramienta te permite crear una con tus propias imágenes: añade dos o más, colócalas en el orden que quieras, elige cuánto tiempo permanece cada una en pantalla y qué ancho debe tener el GIF, y descarga la animación terminada. Sirve para presentaciones de fotos, demostraciones paso a paso, vistas de producto y experimentos de stop motion.",
        "La animación se crea en tu navegador. Tus imágenes no se suben nunca y el GIF lo codifica un pequeño programa que se ejecuta en tu propio dispositivo.",
      ],
      howTo: [
        "Suelta dos o más imágenes, o elígelas desde tu dispositivo. Puedes añadir más en cualquier momento.",
        "Usa las flechas para poner los fotogramas en orden y la cruz para quitar uno.",
        "Fija el ancho, el tiempo por imagen y cómo se tratan las imágenes de distinta forma. Opcionalmente reproduce adelante y atrás.",
        "Pulsa Crear GIF, mira el progreso, previsualiza la animación y descárgala.",
      ],
      howItWorks: {
        paragraphs: [
        "Todos los fotogramas comparten un tamaño. La primera imagen marca la forma y el ancho que elijas marca el tamaño en píxeles. Las imágenes de otra forma se ajustan dentro del fotograma con barras del color que elijas, o se amplían para llenarlo y se recortan en los bordes. Las fotos con marca de orientación del móvil se enderezan primero.",
        "La velocidad es el tiempo que cada imagen permanece en pantalla, desde una veinteava parte de segundo hasta tres segundos. GIF guarda los tiempos en centésimas de segundo, así que los valores se redondean a eso. La opción de adelante y atrás reproduce los fotogramas en orden y luego a la inversa sin repetir los de los extremos, lo que da un bucle suave para sujetos como un producto que gira o una planta que crece.",
        "GIF es un formato antiguo con límites. Cada imagen solo puede usar 256 colores, así que las fotos pueden mostrar bandas, y el archivo puede crecer con muchos fotogramas o un ancho grande. La opción de mejores colores añade tramado, que oculta las bandas pero agranda el archivo. Para controlar la memoria, la herramienta rechaza combinaciones que necesitarían demasiada y te pide usar menos imágenes o un ancho menor.",
          "El GIF se monta fotograma a fotograma en tu navegador: cada imagen se convierte en un fotograma, dibujado con el tamaño que elijas y mantenido durante el retardo que fijes. El formato GIF solo admite 256 colores por fotograma, así que las fotografías se convierten a una paleta adaptativa y los degradados suaves pueden verse a bandas. Reducir el tamaño de salida y no abusar del número de fotogramas mantiene el archivo lo bastante pequeño para aplicaciones de chat y foros.",
        ],
        formula: "memoria ≈ ancho × alto × 4 bytes × fotogramas",
      },
      examples: [
        { title: "Una presentación de fotos", body: "Añade 8 fotos, fija 1,5 segundos por imagen y un ancho de 640 píxeles para una presentación en bucle." },
        { title: "Un clip de stop motion", body: "Añade 12 fotogramas, fija 0,1 segundos por imagen y un ancho de 480 píxeles para una animación fluida." },
        { title: "Un producto girando", body: "Añade las vistas desde distintos ángulos, fija 0,2 segundos y activa adelante y atrás para un balanceo continuo." },
        { title: "Un producto que gira", body: "Añade ocho fotos de una taza artesanal tomadas desde distintos ángulos, fija un retardo de 200 ms y bucle infinito: el resultado gira como en un expositor dentro de un anuncio o un mensaje." },
      ],
      useCases: [
        "Hacer una presentación de fotos en bucle para un chat o una página web.",
        "Mostrar una serie de pasos o capturas como una sola animación.",
        "Crear una animación sencilla de stop motion a partir de fotografías.",
        "Construir un banner animado ligero o un avatar.",
        "Convertir una secuencia de capturas de pantalla en una sola imagen animada que muestra los pasos de un proceso.",
      ],
      tips: [
        "Mantén moderados el número de imágenes y el ancho para archivos pequeños: de 6 a 12 fotogramas a 480 píxeles funciona bien.",
        "Usa imágenes con la misma orientación para evitar barras o recortes.",
        "El orden importa: renombra los archivos 01, 02, 03 antes de añadirlos para que la animación se reproduzca en la secuencia correcta desde el principio.",
      ],
      faqs: [
        { q: "¿Se suben mis imágenes?", a: "No. El GIF se crea por completo en tu navegador." },
        { q: "¿Cuántas imágenes puedo usar?", a: "Hasta 120 imágenes, siempre que la combinación de ancho y número de fotogramas quepa en la memoria de tu dispositivo." },
        { q: "¿Por qué mi GIF es grande?", a: "GIF comprime mal. Usa menos imágenes, un ancho menor o deja desactivada la opción de mejores colores." },
        { q: "¿Puedo cambiar la velocidad de cada imagen por separado?", a: "No. Todas las imágenes comparten el mismo tiempo en pantalla, lo que mantiene la animación estable." },
        { q: "¿Conserva la transparencia?", a: "No. Las zonas transparentes se rellenan con el color de las barras que elijas, blanco por defecto." },
        { q: "¿Por qué mi GIF se ve granuloso o a bandas?", a: "El GIF está limitado a 256 colores por fotograma, así que las fotos con cielos suaves o tonos de piel se aproximan. Reducir el tamaño de salida disimula casi todo, y las imágenes de colores planos, como logotipos y pixel art, quedan perfectamente nítidas." },
      ],
  },
};
