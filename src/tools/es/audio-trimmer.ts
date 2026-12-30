import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "cortador-de-audio",
  texts: {
    name: "Cortador de audio",
    title: "Cortador de audio: recorta MP3, WAV y OGG online, gratis",
    metaDescription: "Corta un fragmento de un audio: mira la forma de onda, fija inicio y final, escucha el corte, añade fundidos y exporta en WAV o MP3. Sin subir nada.",
    h1: "Cortador de audio",
    tagline: "Selecciona la parte que quieres, escúchala y guarda solo esa parte.",
  },
  keywords: ["cortador de audio", "recortar audio", "cortar audio", "cortador de mp3", "cortar mp3", "hacer tono de llamada", "editor de audio", "acortar audio", "recortar mp3", "cortar wav"],
  content: {
    intro: [
      "Un cortador de audio conserva solo la parte de una grabación que quieres: una frase de una entrevista, el estribillo de una canción, un efecto de sonido o un tono de llamada. Carga un archivo, arrastra los marcadores de inicio y final sobre la forma de onda, escucha tu selección y guárdala como archivo nuevo.",
      "Todo ocurre en tu navegador. Tu audio se decodifica, se corta y se guarda en tu dispositivo. No se sube nunca y el archivo original no cambia.",
    ],
    howTo: [
      "Suelta un archivo de audio en el recuadro. Aparece la forma de onda de todo el archivo.",
      "Fija el inicio y el final con los controles deslizantes, o escribe tiempos exactos como 1:23,5.",
      "Pulsa Reproducir selección para oír el corte. Ajusta hasta que quede bien. Si quieres, añade un breve fundido de entrada o de salida.",
      "Elige WAV o MP3, pulsa Exportar y descarga el archivo recortado.",
    ],
    howItWorks: {
      paragraphs: [
        "Tu navegador decodifica el archivo a muestras de sonido en bruto, los números que describen la forma de onda. Recortar significa conservar solo las muestras entre el inicio y el final que elegiste. La herramienta dibuja la forma de onda con esas muestras para que veas dónde están las partes fuertes y las silenciosas, y reproduce la selección directamente desde ellas.",
        "Exportar escribe las muestras conservadas en un archivo nuevo. WAV es exacto y sin comprimir: sonido de 16 bits con la misma frecuencia de muestreo y canales que el audio decodificado, así que es grande (unos 10 megabytes por minuto de estéreo a 44,1 kHz) pero no pierde nada. MP3 se comprime con un pequeño codificador que se ejecuta en tu dispositivo y pesa mucho menos, con una pérdida leve.",
        "Los archivos que puedes abrir dependen de tu navegador, porque es el navegador quien decodifica. MP3, WAV y OGG suelen funcionar en todas partes, y M4A, AAC, FLAC y el audio WebM funcionan en muchos navegadores actuales. Si un archivo no se puede leer, la herramienta lo dice en lugar de fingir.",
        "Recortar copia el tramo que selecciones en un archivo de audio nuevo en tu navegador. Cuando el formato lo permite, el corte se hace sin volver a codificar, así que la calidad del sonido es exactamente la original y la exportación es rápida. La forma de onda que ves se dibuja desde los picos reales del audio, lo que hace fáciles de localizar los silencios, las intros y los aplausos: las partes tranquilas son donde la onda se aplana, y el contenido suele empezar donde crece.",
      ],
      formula: "tamaño WAV ≈ frecuencia de muestreo × canales × 2 bytes × segundos",
    },
    examples: [
      { title: "Un tono de llamada de 30 segundos a partir de una canción", body: "Selecciona los 30 segundos que te gustan, añade un fundido de salida de un segundo y exporta como MP3 para obtener un archivo pequeño." },
      { title: "Una respuesta de una entrevista larga", body: "Acerca la forma de onda para encontrar la pausa antes y después de la respuesta, fija ahí el inicio y el final y exporta como WAV para conservar toda la calidad." },
      { title: "Un efecto de sonido sin silencios", body: "Mueve el marcador de inicio al punto donde empieza el sonido y el de final justo después de que se apague, y exporta." },
      { title: "Un tono de llamada desde una canción favorita", body: "Selecciona los 20 segundos del estribillo y exporta un MP3 que tu teléfono puede usar como tono de llamada." },
    ],
    useCases: [
      "Hacer un tono de llamada o de alerta a partir de una canción o una grabación.",
      "Sacar una cita o una respuesta de una entrevista o una nota de voz.",
      "Quitar el silencio o el ruido no deseado del principio y del final de una grabación.",
      "Preparar muestras cortas para vídeos, presentaciones y juegos.",
      "Quitar el silencio y los arranques en falso del principio de una nota de voz o la grabación de un podcast.",
    ],
    tips: [
      "Usa el fundido de entrada y de salida para evitar un chasquido brusco al principio y al final del corte.",
      "Conserva una copia del original. La herramienta nunca lo cambia, y el archivo exportado tampoco reemplaza nada, así que puedes intentarlo de nuevo.",
      "Haz zoom en la forma de onda en los puntos de corte y colócalos en las pausas naturales; un corte a mitad de palabra o de golpe es el que los oyentes notan.",
    ],
    faqs: [
      { q: "¿Se sube mi audio?", a: "No. El archivo se decodifica, se corta y se guarda en tu navegador y nunca sale de tu dispositivo." },
      { q: "¿Qué formatos puedo abrir?", a: "Los que tu navegador pueda decodificar. MP3, WAV y OGG suelen funcionar, y M4A, AAC, FLAC y el audio WebM funcionan en muchos navegadores actuales. Si un archivo no se puede leer, la herramienta lo indica." },
      { q: "¿Exporto WAV o MP3?", a: "WAV lo conserva todo pero es grande. MP3 es mucho más pequeño y vale para la mayoría de usos. Elige 192 kbps o más para música y 128 kbps para voz." },
      { q: "¿Recortar reduce la calidad?", a: "Cortar no cambia el sonido en sí. Exportar a WAV es exacto, mientras que exportar a MP3 vuelve a comprimir el audio y descarta un poco de detalle." },
      { q: "¿Hay un límite de tamaño?", a: "Se rechazan archivos de más de 300 MB, porque el navegador debe mantener el audio decodificado en memoria. Las grabaciones muy largas pueden ir lentas en un móvil." },
      { q: "¿Recortar reduce la calidad del sonido?", a: "Cuando el audio se copia sin recodificar, no: el tramo exportado es el mismo sonido bit a bit. Si eliges otro formato de salida, se codifica una sola vez desde el original, lo que mantiene cualquier pérdida al mínimo." },
    ],
  },
};
