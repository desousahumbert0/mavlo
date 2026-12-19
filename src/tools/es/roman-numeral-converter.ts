import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-numeros-romanos",
  texts: {
    name: "Conversor de números romanos",
    title: "Conversor de números romanos: de números a romanos y al revés",
    metaDescription: "Convierte números a números romanos y números romanos a números, del 1 al 3999, con validación al instante, ejemplos resueltos y la tabla completa de símbolos.",
    h1: "Conversor de números romanos",
    tagline: "De números a números romanos y al revés, con validación estricta de las reglas clásicas.",
  },
  keywords: ["números romanos", "conversor de números romanos", "convertir a números romanos", "de romano a número", "cómo se escribe en números romanos", "tabla de números romanos", "números romanos del 1 al 100", "2026 en números romanos"],
  content: {
    quickAnswer:
      "Para escribir un número en números romanos, sepáralo en miles, centenas, decenas y unidades y escribe cada parte con los símbolos I (1), V (5), X (10), L (50), C (100), D (500) y M (1000): 2026 = MM + XX + VI = MMXXVI. Para leerlo al revés, suma el valor de los símbolos de izquierda a derecha, restando el símbolo menor que vaya justo antes de uno mayor. Este conversor funciona en los dos sentidos del 1 al 3999 y rechaza formas no estándar como IIII o IC.",
    intro: [
      "Este conversor de números romanos funciona en los dos sentidos: escribe un número normal y obtén su número romano, o escribe un número romano y obtén su valor en cifras. Cubre el rango estándar del 1 al 3999, valida lo que escribes al momento y te avisa cuando un número romano rompe las reglas, en vez de adivinar en silencio lo que querías decir.",
      "Los números romanos siguen por todas partes: el año al final de los créditos de una película, los capítulos de los libros, las esferas de relojes, los nombres de reyes y papas, las ediciones de grandes eventos deportivos y las fechas talladas en edificios y monumentos. También son un clásico del colegio. Lo que los hace complicados es que no son posicionales como nuestras cifras: el valor de un símbolo depende de los símbolos que tiene al lado, así que el orden importa tanto como los propios símbolos.",
    ],
    howTo: [
      "Elige un sentido: de número a números romanos a la izquierda, o de números romanos a número a la derecha.",
      "Escribe tu valor. Los números pueden ir del 1 al 3999; los números romanos solo pueden usar los símbolos I, V, X, L, C, D y M, en mayúsculas o minúsculas.",
      "Lee el resultado mientras escribes y cópialo con el botón Copiar.",
      "Si un número romano no es estándar, la herramienta te lo dice y te muestra los errores más comunes, para que corrijas el orden de los símbolos y lo intentes de nuevo.",
    ],
    howItWorks: {
      paragraphs: [
        "Los números romanos se construyen con siete símbolos: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500 y M = 1000. Un número romano se lee de izquierda a derecha sumando el valor de cada símbolo, con una excepción: cuando un símbolo menor va justo antes de uno mayor, se resta en vez de sumarse. Esa regla de resta solo tiene seis parejas permitidas: IV (4), IX (9), XL (40), XC (90), CD (400) y CM (900).",
        "Para convertir un número, la herramienta lo separa en miles, centenas, decenas y unidades y convierte cada cifra por separado con la tabla de símbolos y parejas de resta. Por eso 1994 se convierte en M (1000) + CM (900) + XC (90) + IV (4) = MCMXCIV, y nunca en algo como MDCCCCLXXXXIIII. Las cifras son independientes: la parte de las centenas nunca afecta a cómo se escriben las decenas.",
        "La validación es estricta a propósito. Los símbolos I, X, C y M pueden repetirse como máximo tres veces seguidas, V, L y D no pueden repetirse nunca, y un símbolo solo puede restarse de uno de los dos valores mayores siguientes, así que 99 es XCIX y nunca IC. El conversor comprueba cada número romano convirtiéndolo a cifra y de vuelta: si el viaje de ida y vuelta no reproduce exactamente lo que escribiste, la forma no es la estándar y se rechaza con una explicación.",
      ],
      formula: "2026 = 2000 + 20 + 6 = MM + XX + VI = MMXXVI\n1994 = 1000 + 900 + 90 + 4 = M + CM + XC + IV = MCMXCIV",
    },
    examples: [
      { title: "El año 2026 en números romanos", body: "2026 se separa en 2000 (MM), 20 (XX) y 6 (VI), y da MMXXVI. Es la forma que verás en los créditos de películas y en las portadas fechadas este año." },
      { title: "1994 en números romanos", body: "1994 = 1000 + 900 + 90 + 4, es decir, M + CM + XC + IV = MCMXCIV. Es el ejemplo clásico de las tres parejas de resta funcionando en un solo número." },
      { title: "¿Qué número es XLII?", body: "XL es 40 (50 − 10) e II es 2, así que XLII es 42. Léelo por bloques: primero las decenas y luego las unidades." },
      { title: "La Super Bowl LIX", body: "LIX es 59: L vale 50 e IX vale 9. Los eventos deportivos, los reyes y los papas son los sitios donde más aparecen hoy los números romanos." },
    ],
    useCases: [
      "Leer el año en créditos de películas, edificios, monumentos y portadas.",
      "Numerar capítulos, tomos, anexos y esquemas formales.",
      "Entender las esferas de los relojes y por qué allí el 4 suele escribirse IIII.",
      "Descifrar nombres de reyes y papas, como Enrique VIII o Luis XIV.",
      "Deberes, cuestionarios y exámenes del colegio sobre números romanos.",
    ],
    tips: [
      "Lee un número romano largo por bloques desde la izquierda: miles, luego centenas, luego decenas y luego unidades. Cada bloque sigue el mismo patrón con un juego distinto de símbolos.",
      "Solo pueden restar I, X y C, y cada uno solo ante los dos símbolos mayores siguientes: I ante V o X, X ante L o C, C ante D o M.",
      "En los números romanos no existe el cero ni hay forma de escribir números negativos; el sistema, sencillamente, no los tenía.",
    ],
    faqs: [
      { q: "¿Cómo se escribe 2026 en números romanos?", a: "2026 es MMXXVI: MM para 2000, XX para 20 y VI para 6. Cada parte del número se convierte por separado y las piezas se unen en orden." },
      { q: "¿Cuál es el número más grande que convierte esta herramienta?", a: "3999, que es MMMCMXCIX. Más allá, los escritores históricos usaban una raya encima del número (el vinculum) para multiplicarlo por 1000, pero esa notación no se puede escribir con un teclado normal y no forma parte del sistema estándar que se enseña hoy." },
      { q: "¿Es válido escribir 99 como IC?", a: "No. Un símbolo solo puede restarse de uno de los dos valores mayores siguientes, e I solo puede ir ante V o X. La forma estándar de 99 es XCIX: XC para 90 e IX para 9." },
      { q: "¿Por qué los relojes muestran IIII en vez de IV?", a: "Por tradición. Los relojeros llevan siglos usando IIII, probablemente porque equilibra el VIII del lado opuesto de la esfera y porque también era habitual en tiempos de Roma. Es una excepción deliberada en las esferas, no la forma estándar." },
      { q: "¿Cómo se escribe 5000 en números romanos?", a: "No hay una forma estándar con un solo símbolo. En la escritura medieval y posterior, 5000 se escribía como una V con una raya encima, que significa 5 × 1000. En la práctica, el sistema estándar llega hasta 3999." },
      { q: "¿Qué número es MMXXVI?", a: "MMXXVI es 2026: MM = 2000, XX = 20 y VI = 6. Es el número romano que se usa para este año en créditos, certificados y monumentos." },
    ],
  },
};
