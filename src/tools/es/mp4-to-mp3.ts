import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "mp4-a-mp3",
  texts: {
    name: "MP4 a MP3",
    title: "MP4 a MP3: extrae el audio de un vídeo online",
    metaDescription: "Extrae la pista de audio de un vídeo MP4 o WebM y guárdala como archivo MP3. Elige la tasa de bits y descarga. Se convierte en tu navegador, sin subir nada.",
    h1: "Conversor de MP4 a MP3",
    tagline: "Saca el sonido de un vídeo y guárdalo como MP3, en tu propio dispositivo.",
  },
  keywords: ["mp4 a mp3", "vídeo a mp3", "extraer audio", "webm a mp3", "extractor de audio", "convertir vídeo a audio", "conversor mp3", "música de un vídeo"],
  content: {
    intro: [
      "A veces solo necesitas el sonido de un vídeo: una clase para escuchar en movimiento, una canción de un clip que grabaste, una nota de voz o una entrevista. Esta herramienta extrae la pista de audio de un vídeo MP4 o WebM y la guarda como archivo MP3, que se reproduce en prácticamente cualquier dispositivo.",
      "La conversión se hace en tu navegador. El vídeo no se sube nunca, lo que mantiene privadas las grabaciones privadas y evita esperar a una subida. Elige una tasa de bits, pulsa Convertir y descarga el resultado cuando termine.",
    ],
    howTo: [
      "Suelta un vídeo MP4 o WebM en el recuadro o elige uno desde tu dispositivo.",
      "Elige una calidad MP3. 128 kbps basta para voz, 192 kbps es un buen valor para música y 320 kbps es el máximo.",
      "Pulsa Convertir a MP3 y espera. Una barra de progreso muestra cuánto falta.",
      "Escucha la vista previa y descarga el archivo MP3.",
    ],
    howItWorks: {
      paragraphs: [
        "El navegador decodifica primero la pista de audio del vídeo a muestras de sonido en bruto con su motor Web Audio integrado. Después la herramienta comprime esas muestras con una pequeña biblioteca codificadora de MP3 que se ejecuta en tu dispositivo, por bloques cortos para que la página siga respondiendo. La biblioteca codificadora solo se descarga cuando la necesitas.",
        "MP3 es un formato con pérdida. La tasa de bits fija cuántos kilobits de datos se usan por segundo de sonido: una tasa mayor da un archivo más grande y más fiel al original. Un tamaño aproximado es la duración en segundos multiplicada por la tasa y dividida entre 8. A 192 kbps un minuto de audio ocupa unos 1,4 MB.",
        "El sonido se decodifica tal como lo oye el navegador, así que la conversión solo funciona con formatos de audio que tu navegador pueda reproducir, como AAC en un MP4 u Opus y Vorbis en un WebM. El estéreo sigue siendo estéreo y el mono, mono. Los vídeos muy largos o muy grandes necesitan mucha memoria, así que la herramienta rechaza archivos de más de 500 MB.",
        "La herramienta extrae la pista de audio del vídeo y la codifica como MP3 en tu navegador, usando la maquinaria de audio que el propio navegador trae. La pista de imagen se descarta, y por eso el MP3 pesa una fracción del vídeo. Si el sonido del vídeo ya estaba comprimido, el MP3 no puede sonar mejor que la fuente; elegir una tasa de bits mayor conserva más de lo que hay, hasta la calidad de la grabación original.",
      ],
      formula: "tamaño del archivo (bytes) ≈ segundos × tasa de bits (kbps) × 1000 ÷ 8\n1 minuto a 192 kbps ≈ 1,4 MB",
    },
    examples: [
      { title: "Una clase grabada", body: "Convierte una clase de una hora a 128 kbps para obtener un MP3 de unos 58 megabytes, fácil de escuchar en movimiento." },
      { title: "Una canción de un vídeo que grabaste", body: "Usa 192 o 256 kbps para que la música suene bien y descarga el MP3 para reproducirlo en cualquier dispositivo." },
      { title: "Un mensaje de voz guardado como vídeo", body: "Extráelo a 96 o 128 kbps. La voz se oye clara con estos ajustes y el archivo sigue siendo pequeño." },
      { title: "Una clase que puedes escuchar corriendo", body: "Extrae el audio de una clase grabada, pasa el MP3 a tu teléfono y repasa a doble velocidad mientras haces ejercicio." },
    ],
    useCases: [
      "Escuchar clases, entrevistas, pódcast y seminarios web sin el vídeo.",
      "Guardar el audio de tus propias grabaciones, conciertos y vídeos familiares.",
      "Crear archivos de audio pequeños, más fáciles de compartir que un vídeo completo.",
      "Preparar audio para programas de edición o transcripción que no aceptan vídeo.",
      "Sacar el sonido de un vídeo de una reunión o una entrevista para transcribirlo o archivarlo.",
    ],
    tips: [
      "Convierte solo vídeos que tengas derecho a usar. Los derechos de autor afectan al audio de los vídeos de otras personas.",
      "Si la conversión falla, prueba una versión actual de Chrome, Edge o Firefox. Algunos vídeos usan formatos de audio que un navegador no puede reproducir.",
      "Para la voz, una tasa de bits media sobra y mantiene los archivos pequeños; reserva la más alta para la música, donde la diferencia sí se oye.",
    ],
    faqs: [
      { q: "¿Se sube mi vídeo a algún sitio?", a: "No. El audio se decodifica y se codifica en tu dispositivo. El archivo de vídeo nunca llega a nuestros servidores." },
      { q: "¿Qué tasa de bits debo elegir?", a: "Usa 128 kbps para voz, 192 kbps como valor general y de 256 a 320 kbps para música que te importe. Más alta significa un archivo mayor. Un origen de baja calidad no sonará mejor a una tasa más alta." },
      { q: "¿Por qué falló la conversión?", a: "Los motivos más comunes son un vídeo sin audio, un formato de audio que el navegador no puede decodificar o un archivo demasiado grande para la memoria de tu dispositivo. Prueba con otro navegador o con un archivo más pequeño." },
      { q: "¿Hay un límite de tamaño?", a: "La herramienta rechaza archivos de más de 500 MB, porque el navegador debe mantener el sonido decodificado en memoria. Las grabaciones largas tardan proporcionalmente más en convertirse." },
      { q: "¿Puedo convertir vídeos de YouTube?", a: "Esta herramienta solo funciona con archivos de vídeo que ya tienes en tu dispositivo. No descarga vídeos de sitios web." },
      { q: "¿Puedo extraer el audio de un vídeo de más de una hora?", a: "Normalmente sí, pero el archivo entero se mantiene en memoria mientras se procesa, así que los vídeos muy largos o muy grandes pueden forzar un teléfono antiguo. Si le cuesta, recorta primero el vídeo a la parte que necesitas y después extrae." },
    ],
  },
};
