import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "recortar-video",
  texts: {
    name: "Recortar vídeo",
    title: "Recortar vídeo: corta un fragmento de un MP4 con inicio y fin",
    metaDescription: "Corta un tramo de un vídeo indicando el inicio y el final. El modo rápido conserva toda la calidad en segundos; el exacto corta al fotograma. Sin subir nada.",
    h1: "Recortar vídeo",
    tagline: "Corta un tramo de un vídeo eligiendo el inicio y el final, en tu dispositivo.",
  },
  keywords: ["recortar video", "cortar video", "cortador de video", "recortar mp4", "cortar mp4", "cortar un fragmento de video", "video trimmer", "quitar parte de un video", "cortar video online", "acortar video"],
  content: {
    intro: [
        "Recortar un vídeo significa quedarte solo con la parte que necesitas y descartar el resto. Esta herramienta corta un tramo de un archivo MP4, MOV o WebM: fijas un tiempo de inicio y un tiempo final, previsualizas el clip y lo descargas como archivo nuevo. Sirve para compartir el mejor momento de una grabación larga, quitar los primeros y últimos segundos o hacer un clip corto para un mensaje.",
        "El vídeo lo corta ffmpeg ejecutándose en tu navegador. No se sube nada y no se guarda nada. La primera vez se descarga desde esta web el motor, de unos 30 MB.",
      ],
      howTo: [
        "Suelta un vídeo en el recuadro. Aparece un reproductor de vista previa.",
        "Reproduce la vista previa y pulsa Usar actual en los momentos adecuados para fijar el inicio y el final, o escribe los tiempos en minutos y segundos.",
        "Elige Rápido (sin pérdida de calidad) o Exacto al fotograma.",
        "Pulsa Recortar vídeo, mira el resultado y descárgalo.",
      ],
      howItWorks: {
        paragraphs: [
        "El modo rápido copia el vídeo y el sonido tal cual, sin recodificar. Es muy veloz y conserva la calidad original, pero el vídeo se guarda en grupos de fotogramas y un corte solo puede empezar limpiamente al principio de un grupo, llamado fotograma clave. Por eso el clip empieza en el fotograma clave anterior más cercano a tu tiempo de inicio, que suele ser una fracción de segundo y a veces algo más.",
        "El modo exacto recodifica el clip con vídeo H.264 y sonido AAC, así que puede empezar justo en el momento que fijes. Tarda más, según la duración del clip, y la imagen es muy ligeramente distinta de la original porque se comprime otra vez, aunque con un ajuste de calidad alto. El resultado es un MP4.",
        "Los tiempos pueden escribirse en segundos, minutos y segundos, u horas, minutos y segundos, como 1:23,5. El final debe ser posterior al inicio y estar dentro del vídeo. Como el navegador mantiene el archivo en memoria, los vídeos de más de 1 GB se rechazan. Si tu navegador no puede reproducir un vídeo, la herramienta intenta cortarlo igualmente, pero no verás la vista previa.",
        ],
      },
      examples: [
        { title: "Los mejores 20 segundos de una grabación larga", body: "Fija el inicio en 4:10 y el final en 4:30, usa el modo rápido y obtienes el clip en segundos con toda la calidad." },
        { title: "Quitar los primeros 5 segundos", body: "Fija el inicio en 0:05 y el final en la duración completa del vídeo." },
        { title: "Un corte preciso para una presentación", body: "Usa el modo exacto para que el clip empiece en el fotograma que elegiste y no en el fotograma clave más cercano." },
      ],
      useCases: [
        "Compartir un momento destacado de una grabación larga.",
        "Quitar un error al principio o al final de un clip.",
        "Hacer un clip corto para un chat o una publicación social.",
        "Acortar un vídeo antes de comprimirlo, lo que acelera la compresión.",
      ],
      tips: [
        "Usa primero el modo rápido; si el inicio no queda exactamente donde quieres, cambia al exacto.",
        "Corta primero y comprime después: el vídeo más pequeño se comprime más rápido.",
      ],
      faqs: [
        { q: "¿Se sube mi vídeo?", a: "No. El vídeo lo corta ffmpeg dentro de tu navegador y nunca sale de tu dispositivo." },
        { q: "¿Por qué el clip empieza un poco antes en el modo rápido?", a: "El vídeo solo puede cortarse sin recodificar en un fotograma clave. El clip empieza en el fotograma clave anterior más cercano. Usa el modo exacto para un inicio preciso al fotograma." },
        { q: "¿El modo rápido reduce la calidad?", a: "No. Copia los datos originales, así que la calidad es idéntica y el corte tarda segundos." },
        { q: "¿Qué formatos admite?", a: "Archivos MP4, MOV y WebM que tu navegador pueda leer. El modo rápido conserva el mismo contenedor; el exacto produce un MP4." },
        { q: "¿Hay un límite de tamaño?", a: "Los vídeos de más de 1 GB se rechazan porque el navegador debe mantener el vídeo en memoria." },
      ],
  },
};
