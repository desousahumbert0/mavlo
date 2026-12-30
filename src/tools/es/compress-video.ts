import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "comprimir-video",
  texts: {
    name: "Comprimir vídeo",
    title: "Comprimir vídeo: reduce el peso de un MP4 en tu navegador",
    metaDescription: "Reduce el peso de un vídeo MP4 o MOV eligiendo calidad y resolución. Se ejecuta en tu dispositivo con ffmpeg, así que tu vídeo no se sube. Gratis.",
    h1: "Comprimir vídeo",
    tagline: "Reduce el peso de un vídeo eligiendo calidad y resolución, en tu dispositivo.",
  },
  keywords: ["comprimir video", "compresor de video", "reducir peso de video", "reducir tamaño de video", "comprimir mp4", "video mas pequeño", "reducir mp4", "comprimir video online", "video para whatsapp", "comprimir video para correo"],
  content: {
    intro: [
        "Los vídeos pesan mucho y los límites del correo, las aplicaciones de mensajería y los formularios de subida son pequeños. Esta herramienta vuelve a codificar un vídeo para que ocupe menos: eliges la calidad y, si quieres, una resolución menor, y obtienes un MP4 nuevo que se reproduce casi en cualquier sitio. También puedes quitar el sonido para un archivo aún más pequeño.",
        "El trabajo lo hace ffmpeg dentro de tu navegador. Tu vídeo no se sube y no se guarda nada. La primera vez que la usas se descarga desde esta web el motor de vídeo, de unos 30 MB, y tu navegador lo conserva.",
      ],
      howTo: [
        "Suelta un vídeo MP4, MOV o WebM en el recuadro y revisa la vista previa.",
        "Elige la calidad (alta, equilibrada o archivo más pequeño) y, si quieres, una resolución menor como 720p o 480p.",
        "Pulsa Comprimir vídeo y espera. Una barra de progreso indica cuánto falta y puedes cancelar en cualquier momento.",
        "Compara los tamaños anterior y nuevo, mira el resultado y descarga el MP4.",
      ],
      howItWorks: {
        paragraphs: [
        "La herramienta codifica el vídeo con el códec H.264, el más compatible, y el sonido con AAC. La calidad se controla con un ajuste llamado CRF: los números bajos conservan más detalle y hacen archivos mayores. Calidad alta usa 23, equilibrada usa 28 y archivo más pequeño usa 32. Elegir una resolución menor marca la mayor diferencia, porque una imagen de 720p tiene menos de la mitad de píxeles que una de 1080p. La resolución solo se reduce, nunca se amplía.",
        "Comprimir en un navegador es más lento que en un programa de escritorio, a menudo varias veces la duración del vídeo, porque el motor se ejecuta como WebAssembly en un solo hilo. Un clip corto tarda segundos o uno o dos minutos; una película larga puede tardar mucho más. Mantén la pestaña abierta e intenta no ejecutar otras páginas pesadas al mismo tiempo. Los navegadores también limitan la memoria, así que los archivos muy grandes se rechazan y los de más de 300 MB muestran un aviso.",
        "El resultado no siempre es más pequeño. Un vídeo que ya estaba muy comprimido puede salir del mismo tamaño o algo mayor, y la herramienta lo dice en lugar de ocultarlo. En ese caso baja la resolución o elige la calidad de archivo más pequeño. La compresión pierde información, así que el archivo nuevo nunca tiene más calidad que el original.",
          "La compresión vuelve a codificar el vídeo en tu navegador con una tasa de bits menor y, donde lo elijas, con una resolución más pequeña. La tasa de bits decide la mayor parte del tamaño: reducirla a la mitad reduce el archivo más o menos a la mitad. Las escenas con mucho movimiento y detalle, como el deporte o el confeti, necesitan más tasa para verse limpias que una persona hablando, así que el mismo ajuste puede quedar estupendo en un clip y a bloques en otro; la vista previa te deja juzgar antes de comprometerte con un trabajo largo.",
        ],
        formula: "menor peso = menor resolución + CRF más alto\nCRF 23 (alta) · 28 (equilibrada) · 32 (más pequeño)",
      },
      examples: [
        { title: "Un vídeo de móvil de 200 MB en 1080p", body: "Con calidad equilibrada y 720p suele reducirse a una fracción del tamaño y sigue viéndose bien en un móvil." },
        { title: "Una grabación de pantalla para correo", body: "Elige 720p y el archivo más pequeño para bajar del límite de un adjunto; el texto sigue siendo legible en 720p." },
        { title: "Un clip para una aplicación de mensajería", body: "Usa 480p y quita el sonido si no lo necesitas para un archivo muy pequeño." },
        { title: "Un clip por debajo del límite de mensajería", body: "Un vídeo de teléfono de dos minutos y 180 MB se comprime a menos de 25 MB con el ajuste de mensajería, lo bastante pequeño para enviarlo en un chat sin partirlo en trozos." },
      ],
      useCases: [
        "Hacer que un vídeo quepa bajo el límite de un correo o de una app de mensajería.",
        "Reducir el tamaño de los vídeos antes de subirlos a una web.",
        "Liberar espacio reduciendo grabaciones antiguas.",
        "Preparar una versión más ligera de un vídeo para una conexión lenta.",
        "Reducir una grabación de pantalla para que quepa en el límite de adjuntos de un correo o en el límite de subida de una plataforma de cursos.",
      ],
      tips: [
        "Bajar la resolución es lo que más espacio ahorra. Prueba 720p antes de tocar la calidad.",
        "Recorta antes el vídeo con Recortar vídeo: un vídeo más corto pesa menos y se comprime más rápido.",
        "Comprime primero un tramo corto y míralo a tamaño completo; si las caras y el texto se mantienen limpios ahí, los mismos ajustes son seguros para todo el archivo.",
      ],
      faqs: [
        { q: "¿Se sube mi vídeo?", a: "No. El vídeo lo procesa ffmpeg dentro de tu navegador y nunca sale de tu dispositivo. Solo se descargan desde esta web los archivos del motor." },
        { q: "¿Por qué tarda tanto?", a: "Codificar en el navegador es más lento que en un programa de escritorio. Los clips cortos son rápidos y los vídeos largos pueden tardar muchos minutos. Mantén la pestaña abierta." },
        { q: "¿Por qué el archivo nuevo no es más pequeño?", a: "Si el original ya estaba muy comprimido, hay poco que ganar. Elige una resolución menor o la calidad de archivo más pequeño." },
        { q: "¿Cuál es el formato de salida?", a: "Un MP4 con vídeo H.264 y sonido AAC, que se reproduce en prácticamente cualquier móvil, ordenador y navegador." },
        { q: "¿Hay un límite de tamaño?", a: "Los vídeos de más de 1 GB se rechazan y los de más de 300 MB muestran un aviso, porque el navegador tiene que mantener el vídeo en memoria." },
        { q: "¿Cuánta calidad voy a perder?", a: "Algo, siempre: al recodificar se descarta información que el codificador considera que no echarás de menos. Con los ajustes más altos la diferencia apenas se ve en la pantalla de un teléfono; con los tamaños más pequeños, el detalle fino y el movimiento rápido se suavizan primero." },
      ],
  },
};
