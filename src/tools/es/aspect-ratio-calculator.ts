import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "calculadora-de-relacion-de-aspecto",
  texts: {
    name: "Relación de aspecto",
    title: "Calculadora de relación de aspecto: 16:9, 4:3, 1:1 y más",
    metaDescription: "Calcula el ancho o el alto de cualquier relación de aspecto, como 16:9, 9:16, 4:3, 1:1 o 21:9, o halla la relación de un tamaño. Con tabla de tamaños.",
    h1: "Calculadora de relación de aspecto",
    tagline: "Halla el alto o el ancho que corresponde a una proporción, o la proporción de cualquier tamaño.",
  },
  keywords: ["relación de aspecto", "proporción", "16:9", "4:3", "1:1", "21:9", "9:16", "resolución", "tamaño de pantalla", "tamaño de vídeo", "dimensiones de imagen", "escalar"],
  content: {
    intro: [
      "La relación de aspecto de una imagen, un vídeo o una pantalla es la proporción entre su ancho y su alto, escrita como dos números, por ejemplo 16:9. Esta calculadora responde a las dos preguntas más comunes: qué alto corresponde a un ancho dado para una relación elegida (y al revés), y qué relación tiene un tamaño concreto.",
      "Elige una relación habitual como 16:9, 9:16, 4:3, 1:1 o 21:9, o escribe la tuya, y luego introduce un ancho o un alto. El otro lado se calcula al instante y una tabla lista tamaños equivalentes para la relación elegida.",
    ],
    howTo: [
      "Elige una relación en los botones, o selecciona Personalizada y escribe tus dos números.",
      "Escribe un ancho para obtener el alto, o un alto para obtener el ancho. El último valor que escribas es el que queda fijo.",
      "Lee el resultado y la tabla de tamaños habituales para la misma relación.",
      "Para hallar la relación de un tamaño existente, introduce su ancho y alto en el segundo recuadro.",
    ],
    howItWorks: {
      paragraphs: [
        "Una relación a:b significa que por cada a unidades de ancho hay b unidades de alto. Para hallar el alto de un ancho conocido, multiplica el ancho por b y divide entre a. Para hallar el ancho de un alto conocido, multiplica el alto por a y divide entre b. Una imagen de 1920 píxeles de ancho en 16:9 mide 1920 × 9 ÷ 16 = 1080 píxeles de alto.",
        "Para hallar la relación de un tamaño, divide ambos números entre su máximo común divisor, el mayor número que divide a los dos exactamente. 1920 y 1080 comparten el divisor 120, lo que da 16:9. Cuando un tamaño no se reduce a una relación limpia, la calculadora muestra el valor decimal (ancho entre alto) y la relación habitual más cercana.",
        "Los tamaños en píxeles deben ser números enteros, así que un resultado como 607,5 se muestra con su valor redondeado. Si necesitas píxeles exactos, ajusta el ancho hasta que el alto salga entero. Respetar la relación es lo que evita que las imágenes se vean estiradas al redimensionarlas.",
        "Una proporción es una relación, no un tamaño: 16:9 describe la forma de una pantalla sea un teléfono o una sala de cine. La calculadora reduce tu ancho y tu alto a su proporción más simple dividiendo ambos por su máximo común divisor, y escala un lado cuando fijas el otro. Por eso 1920x1080 y 1280x720 tienen la misma forma, y por eso redimensionar a un ancho nuevo es una multiplicación, no una adivinanza.",
      ],
      formula: "alto = ancho × b ÷ a\nancho = alto × a ÷ b\nrelación = ancho ÷ mcd : alto ÷ mcd",
    },
    examples: [
      { title: "Un vídeo de 1280 píxeles de ancho en 16:9", body: "El alto es 1280 × 9 ÷ 16 = 720 píxeles, así que el tamaño es 1280 × 720, conocido como HD." },
      { title: "Una historia vertical de 1080 píxeles de ancho", body: "En 9:16 el alto es 1080 × 16 ÷ 9 = 1920 píxeles, el tamaño estándar de Stories, Reels y Shorts." },
      { title: "¿Qué relación tiene 2560 × 1080?", body: "Ambos números se dividen entre 40 y dan 64:27, cercano a 21:9, así que es un tamaño ultrapanorámico." },
      { title: "Una miniatura que no será recortada", body: "La foto de tu cámara es 4000x3000, una forma 4:3. Para llenar una miniatura de vídeo 16:9 necesitas 4000x2250, así que sabes que debes recortar 750 píxeles de alto antes de empezar a diseñar." },
    ],
    useCases: [
      "Elegir el tamaño adecuado para vídeo, miniaturas e imágenes de redes sociales.",
      "Redimensionar o recortar una foto sin deformarla.",
      "Calcular las dimensiones de pantallas, monitores y proyectores.",
      "Diseñar maquetas, marcadores de posición e incrustaciones adaptables que mantengan sus proporciones.",
      "Calcular el tamaño de impresión que mantiene la forma de una foto con una resolución dada.",
    ],
    tips: [
      "Usa «Cambiar tamaño de imagen» con el tamaño calculado para modificar una imagen sin estirarla.",
      "En CSS la misma relación se escribe como aspect-ratio: 16 / 9.",
      "Cuando una plataforma indica una proporción, ajústate a ella exactamente y no aproximadamente; una diferencia pequeña también activa el recorte propio de la plataforma.",
    ],
    faqs: [
      { q: "¿Qué es una relación de aspecto?", a: "Es la relación entre el ancho y el alto de una imagen o pantalla, escrita como ancho:alto. Una pantalla 16:9 mide 16 unidades de ancho por cada 9 de alto." },
      { q: "¿Cómo calculo el alto a partir del ancho?", a: "Multiplica el ancho por el segundo número de la relación y divide entre el primero. Para 16:9 y un ancho de 1920, el alto es 1920 × 9 ÷ 16 = 1080." },
      { q: "¿Cómo hallo la relación de aspecto de una imagen?", a: "Divide su ancho y su alto entre su máximo común divisor. Para 1600 × 1200 ese divisor es 400, así que la relación es 4:3. El segundo recuadro lo hace por ti." },
      { q: "¿Qué relación de aspecto uso para redes sociales?", a: "El cuadrado 1:1 y el vertical 4:5 sirven para publicaciones del feed, 9:16 para Stories, Reels, TikTok y Shorts, y 16:9 para YouTube y la mayoría del vídeo horizontal. Las plataformas cambian sus reglas, así que consulta las vigentes." },
      { q: "¿Por qué mi resultado tiene decimales?", a: "No todos los anchos encajan en una relación con un alto entero. Redondea al píxel más cercano o cambia el ancho hasta que el alto salga entero." },
      { q: "¿Qué diferencia hay entre proporción y resolución?", a: "La resolución es el número real de píxeles, como 1920x1080. La proporción es solo la forma que esos píxeles dibujan, 16:9. Dos imágenes pueden compartir proporción con resoluciones y calidades completamente distintas." },
    ],
  },
};
