import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "video-a-gif",
  texts: {
    name: "Vídeo a GIF",
    title: "Vídeo a GIF: convierte un clip de vídeo en un GIF animado",
    metaDescription: "Crea un GIF animado a partir de un vídeo MP4 o WebM. Elige inicio, final, tamaño y fotogramas por segundo y cancela cuando quieras. Sin subir nada.",
    h1: "Conversor de vídeo a GIF",
    tagline: "Corta un clip breve de un vídeo y guárdalo como GIF animado, en tu dispositivo.",
  },
  keywords: ["vídeo a gif", "mp4 a gif", "webm a gif", "crear gif", "hacer gif", "gif animado", "convertir vídeo a gif", "clip a gif", "grabación de pantalla a gif"],
  content: {
    intro: [
      "Un GIF animado es un clip breve, mudo y en bucle que se reproduce casi en cualquier sitio sin reproductor de vídeo: en chats, documentación, correos y páginas web. Esta herramienta convierte un tramo de un vídeo en un GIF. Elige el inicio y el final, el ancho y los fotogramas por segundo, y mira el progreso mientras se crea.",
      "El GIF se construye por completo en tu navegador a partir de los fotogramas de tu vídeo. El archivo no se sube y ningún servidor hace el trabajo. La contrapartida es que el procesamiento lo hace tu dispositivo, así que los clips largos y los tamaños grandes tardan y gastan memoria, y la herramienta te avisa antes de que eso sea un problema.",
    ],
    howTo: [
      "Suelta un vídeo MP4 o WebM en el recuadro. Aparece un reproductor de vista previa.",
      "Fija los tiempos de inicio y fin en segundos. Reproduce la vista previa y pulsa los botones para tomar el inicio o el fin de la posición actual.",
      "Elige el ancho y los fotogramas por segundo. Menos fotogramas y un ancho menor dan un GIF más pequeño.",
      "Pulsa Crear GIF. Mira el progreso, cancela si lo necesitas, y luego previsualiza y descarga el resultado.",
    ],
    howItWorks: {
      paragraphs: [
        "Tu navegador reproduce el vídeo y la herramienta le pide una imagen en cada instante del tramo elegido: con 10 fotogramas por segundo y un clip de 3 segundos son 30 imágenes. Cada una se escala al ancho elegido y se guarda en memoria. Después un pequeño codificador integrado elige una paleta de hasta 256 colores y escribe el archivo GIF.",
        "GIF es un formato antiguo con límites que explican su comportamiento. No tiene sonido y solo 256 colores por imagen, así que los degradados y las fotografías pueden verse con bandas. La opción de «mejores colores» añade tramado, que mezcla puntos de colores distintos para ocultar las bandas, pero también suele agrandar los archivos.",
        "La memoria es el límite principal. Cada fotograma se guarda sin comprimir mientras se hace el GIF, así que la herramienta se niega a empezar cuando los fotogramas previstos necesitarían demasiada memoria para un navegador. Si ocurre, acorta el clip, baja los fotogramas por segundo o elige un ancho menor.",
        "La herramienta toma fotogramas del vídeo con la frecuencia y el tamaño que elijas y los monta en un GIF en tu navegador. Dos números deciden el tamaño del archivo: el ancho en píxeles y los fotogramas por segundo. Reducir el ancho a la mitad reduce a la cuarta parte los píxeles de cada fotograma, y por eso un tamaño modesto mantiene los GIF lo bastante pequeños para publicarlos. Los clips largos generan archivos pesados los ajustes que uses, así que el GIF premia los momentos cortos y con fuerza.",
      ],
      formula: "memoria ≈ ancho × alto × 4 bytes × fotogramas",
    },
    examples: [
      { title: "Un clip de reacción de 3 segundos", body: "A 10 fotogramas por segundo y 320 píxeles de ancho, un clip de tres segundos son 30 fotogramas, un tamaño moderado para chat y correo." },
      { title: "Una grabación de pantalla para documentación", body: "Usa de 8 a 12 fotogramas por segundo y un ancho de unos 640 píxeles para que el texto de la interfaz siga legible." },
      { title: "Un GIF más pequeño para una página web", body: "Reduce el ancho a 240 o 320, baja los fotogramas a 8 y acorta el clip para recortar el tamaño del archivo." },
      { title: "Una reacción de tres segundos", body: "Recorta hasta los tres segundos exactos de la celebración de un gol, exporta con un ancho modesto, y tendrás un GIF de reacción que se carga al instante en un chat." },
    ],
    useCases: [
      "Crear clips cortos en bucle para chats, foros y publicaciones sociales.",
      "Mostrar un paso de un tutorial de software o de un informe de error como animación.",
      "Convertir una grabación de pantalla en un GIF para documentación.",
      "Hacer una vista previa animada y ligera de un vídeo.",
      "Mostrar un movimiento rápido de un producto o un cambio de antes y después en un anuncio o un artículo de ayuda, sin incrustar un vídeo.",
    ],
    tips: [
      "Mantén los clips cortos, idealmente de menos de diez segundos. Los GIF crecen rápido con la duración y el tamaño.",
      "Si el GIF es demasiado grande, baja primero el ancho, luego los fotogramas por segundo y después acorta el clip.",
      "Recorta el clip bien justo antes de convertir: cada segundo extra se paga en tamaño de archivo, y el primer fotograma es lo que la gente ve mientras carga.",
    ],
    faqs: [
      { q: "¿Se sube mi vídeo?", a: "No. El GIF se crea en tu navegador y tu vídeo nunca sale de tu dispositivo." },
      { q: "¿Por qué mi GIF es tan grande?", a: "GIF comprime mal en comparación con el vídeo. Reduce el ancho, baja los fotogramas por segundo, acorta el clip o deja desactivado el tramado." },
      { q: "¿Qué formatos de vídeo funcionan?", a: "Cualquier vídeo que tu navegador pueda reproducir, lo que suele incluir MP4 (H.264) y WebM. Si el vídeo no se reproduce en tu navegador, la herramienta no puede leer sus fotogramas." },
      { q: "¿Puedo cancelar mientras trabaja?", a: "Sí. Pulsa Cancelar durante la captura de fotogramas o la codificación y el trabajo se detiene sin generar ningún archivo." },
      { q: "¿El GIF incluye sonido?", a: "No. El formato GIF no tiene sonido. Para conservar el audio de un vídeo, usa la herramienta MP4 a MP3." },
      { q: "¿Por qué mi archivo GIF pesa tanto?", a: "Un GIF guarda cada fotograma como una imagen completa, con una compresión básica. Reduce el ancho, baja la frecuencia de fotogramas o acorta el clip; el ancho es lo que más efecto tiene, porque encoge todos los fotogramas a la vez." },
    ],
  },
};
