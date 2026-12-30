import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "contador-de-palabras",
  texts: {
    name: "Contador de palabras",
    title: "Contador de palabras: palabras, caracteres y tiempo de lectura",
    metaDescription: "Cuenta palabras, caracteres, frases y párrafos mientras escribes, y ve el tiempo de lectura, la densidad de palabras y los límites de X y de las meta etiquetas.",
    h1: "Contador de palabras",
    tagline: "Palabras, caracteres, frases, tiempo de lectura y palabras más usadas, en directo.",
  },
  keywords: ["contar palabras", "contador de caracteres", "número de palabras", "tiempo de lectura", "contador de frases", "longitud de texto", "densidad de palabras clave", "límite de caracteres", "meta descripción"],
  content: {
    intro: [
      "Este contador de palabras mide tu texto mientras lo escribes o lo pegas. Muestra el número de palabras, los caracteres con y sin espacios, las frases y los párrafos, cuánto se tarda en leerlo en voz alta o en silencio y qué palabras usas más. No hay nada que enviar: las cifras cambian con cada tecla.",
      "Está pensado para los límites con los que se topa quien escribe a diario: un ensayo con extensión mínima, una publicación en X, el título de un producto o una meta descripción SEO. Las barras de límite bajo las estadísticas indican cuánto margen te queda en cada caso.",
    ],
    howTo: [
      "Escribe o pega tu texto en el cuadro. Todo se cuenta al instante.",
      "Lee los recuentos principales: palabras, caracteres, caracteres sin espacios, frases y párrafos.",
      "Mira los tiempos de lectura y de locución para saber si el texto sirve para un discurso, un guion o un artículo.",
      "Usa las barras de límite y la lista de palabras para recortar el texto o detectar palabras repetidas.",
    ],
    howItWorks: {
      paragraphs: [
        "Las palabras son secuencias de letras y números, así que «no» y «bien-conocido» cuentan cada una como una palabra. En idiomas que se escriben sin espacios, como el chino, el japonés o el tailandés, el contador usa la segmentación de texto del propio navegador para hallar los límites de palabra.",
        "Los caracteres se cuentan como caracteres visibles y no como unidades de código, de modo que un emoji o una letra acentuada cuenta como uno. Las frases terminan en punto, exclamación, interrogación o puntos suspensivos, y los párrafos son bloques separados por una línea en blanco.",
        "El tiempo de lectura supone unas 238 palabras por minuto, la media de un adulto que lee en silencio un texto de no ficción, y el de locución 150 palabras por minuto, un ritmo cómodo para una presentación. La densidad ignora palabras muy cortas, números y muletillas comunes.",
        "El recuento se hace en tu dispositivo mientras escribes, usando la segmentación de texto del navegador, y por eso los caracteres con acentos, los emojis y los idiomas que se escriben sin espacios, como el chino o el japonés, se tratan con sensatez. Una palabra es una serie de caracteres separados por espacios o signos de puntuación; las palabras con guion cuentan como una, y los números cuentan como palabras, igual que en la mayoría de editores y formularios. El tiempo de lectura supone una velocidad media de lectura adulta, así que tómalo como una orientación, no como una medida.",
      ],
      formula: "tiempo de lectura = palabras ÷ 238 por minuto\ntiempo de locución = palabras ÷ 150 por minuto\ndensidad = apariciones ÷ total de palabras × 100",
    },
    examples: [
      { title: "Un ensayo de 500 palabras", body: "Pega el ensayo para confirmar que alcanza el mínimo. A 238 palabras por minuto, 500 palabras se leen en unos 2 minutos." },
      { title: "Un tuit o publicación social", body: "Vigila la barra de 280 caracteres. Cuando se pone en rojo, la publicación es demasiado larga para una publicación estándar en X." },
      { title: "Una meta descripción SEO", body: "Mantén la descripción cerca de 150 a 160 caracteres para que los resultados de búsqueda no la corten." },
      { title: "Un trabajo que debe tener 1.500 palabras", body: "Pega el borrador y mira el contador: con 1.382 palabras sabes exactamente cuánto te falta por escribir, y el número de párrafos muestra si es un solo bloque largo que conviene dividir." },
    ],
    useCases: [
      "Cumplir el límite de palabras de un ensayo, trabajo, solicitud o artículo.",
      "Ajustar un texto a un límite de caracteres, como un tuit, un SMS, una etiqueta de título o una meta descripción.",
      "Cronometrar un discurso o un guion de vídeo a partir de su número de palabras.",
      "Detectar palabras repetidas en exceso con la lista de palabras más usadas.",
      "Comprobar que la descripción de un producto, un resumen o una carta de presentación encaja en un límite estricto de caracteres antes de enviarla.",
    ],
    tips: [
      "Cada programa cuenta las palabras de forma ligeramente distinta. Si hay un límite estricto, deja un pequeño margen.",
      "Selecciona el fragmento que quieres medir, cópialo y pégalo aquí para contar solo una parte de un documento largo.",
      "Los límites de caracteres de los formularios suelen contar también los espacios; este contador muestra los caracteres con y sin espacios, así que comprueba la cifra que usa realmente el formulario.",
    ],
    faqs: [
      { q: "¿Cómo decide el contador qué es una palabra?", a: "Una palabra es una secuencia continua de letras y números, a veces unida por apóstrofo o guion. La puntuación suelta se ignora, así que «bien-conocido» cuenta como una palabra." },
      { q: "¿Se incluyen los espacios en el recuento de caracteres?", a: "Se muestran las dos cifras: caracteres con espacios y sin ellos. Los saltos de línea cuentan como espacios en la primera cifra y no entran en la segunda." },
      { q: "¿Cómo se calcula el tiempo de lectura?", a: "Se divide el número de palabras entre 238, la velocidad media de lectura silenciosa de un adulto. El tiempo de locución divide entre 150 palabras por minuto. Son estimaciones que varían de una persona a otra." },
      { q: "¿Funciona con chino, japonés u otros idiomas?", a: "Sí. En idiomas sin espacios entre palabras, el contador usa la segmentación del navegador para estimar las palabras, y el recuento de caracteres es exacto." },
      { q: "¿Se guarda o se envía mi texto?", a: "No. El texto se queda en la pestaña de tu navegador y desaparece al cerrar o recargar la página, por lo que es seguro para borradores y escritos confidenciales." },
      { q: "¿Por qué mi procesador de textos da un recuento ligeramente distinto?", a: "Los programas difieren en los casos límite: palabras con guion, números, direcciones web y palabras unidas por barras pueden contar como una o como dos. Diferencias de unas pocas palabras en un texto largo son normales; si un límite es estricto, quédate un poco por debajo." },
    ],
  },
};
