import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-temperatura",
  texts: {
    name: "Conversor de temperatura",
    title: "Conversor de temperatura: Celsius, Fahrenheit, Kelvin",
    metaDescription:
      "Convierte Celsius, Fahrenheit y Kelvin al instante, con las fórmulas, tabla en cada escala y temperaturas de referencia. Gratis y exacto.",
    h1: "Conversor de temperatura",
    tagline: "Celsius, Fahrenheit y Kelvin convertidos al instante, con la fórmula a la vista.",
  },
  keywords: [
    "conversor de temperatura",
    "celsius a fahrenheit",
    "fahrenheit a celsius",
    "celsius a kelvin",
    "kelvin a celsius",
    "convertir temperatura",
    "100 grados fahrenheit en celsius",
    "temperatura corporal en fahrenheit",
  ],
  presets: [
    { label: "Celsius a Fahrenheit", query: "from=c&to=f", keywords: ["celsius a fahrenheit", "c a f", "grados celsius a fahrenheit"] },
    { label: "Fahrenheit a Celsius", query: "from=f&to=c", keywords: ["fahrenheit a celsius", "f a c", "grados fahrenheit a celsius"] },
    { label: "Celsius a Kelvin", query: "from=c&to=k", keywords: ["celsius a kelvin", "c a k"] },
    { label: "Kelvin a Celsius", query: "from=k&to=c", keywords: ["kelvin a celsius", "k a c"] },
  ],
  content: {
    quickAnswer:
      "Para pasar de Celsius a Fahrenheit, multiplica por 9/5 y suma 32: 100 °C son 212 °F. Para pasar de Fahrenheit a Celsius, resta 32 y multiplica por 5/9: 68 °F son 20 °C. Kelvin es Celsius desplazado en 273,15: 0 °C son 273,15 K, y el kelvin nunca baja de cero. Escribe arriba cualquier valor y este conversor lo muestra en las tres escalas a la vez.",
    intro: [
      "Este conversor pasa Celsius a Fahrenheit, Fahrenheit a Celsius y cualquiera de los dos a Kelvin, en ambas direcciones, mientras escribes. Bajo el resultado tienes el mismo valor en cada escala a la vez, más una tabla de temperaturas de referencia (agua que se congela, temperatura corporal, agua que hierve) para comprobar de un vistazo si el número tiene sentido.",
      "Convertir temperaturas confunde más que cualquier otro cambio de unidades porque las escalas no comparten el cero. Cero grados Celsius no son cero grados Fahrenheit, así que convertir no es una simple multiplicación como pasar de metros a pies: cada fórmula lleva un desplazamiento, y usar la que no toca (u olvidar si hay que sumar o restar 32) es el error clásico. El conversor se encarga de los desplazamientos, y la explicación de abajo muestra justo lo que hace.",
    ],
    howTo: [
      "Escribe la temperatura en el campo de valor.",
      "Elige la escala de partida en el primer desplegable y la escala destino en el segundo.",
      "Lee la temperatura convertida, o abre la tabla para ver el valor en Celsius, Fahrenheit y Kelvin a la vez.",
      "Usa el botón de intercambio para dar la vuelta a la conversión con el resultado ya puesto.",
    ],
    howItWorks: {
      paragraphs: [
        "Celsius y Fahrenheit reparten el tramo entre el agua que se congela y el agua que hierve en 100 y 180 grados, pero empiezan en puntos distintos: el agua se congela a 0 °C y a 32 °F. Por eso pasar de Celsius a Fahrenheit es estirar y desplazar (multiplicar por 9/5, la razón entre los tamaños de grado, y sumar 32, el desplazamiento entre los ceros), mientras que volver atrás deshace ambas cosas en orden inverso: restar 32 y luego multiplicar por 5/9.",
        "Kelvin es la escala científica. Usa el mismo tamaño de grado que Celsius pero empieza en el cero absoluto, la temperatura más fría que puede existir, así que pasar entre Celsius y Kelvin es un desplazamiento puro de 273,15 sin multiplicación alguna. Las temperaturas bajo el cero absoluto (−273,15 °C, −459,67 °F, 0 K) son imposibles en física, y el conversor avisa si un valor queda por debajo.",
        "Una coincidencia útil: −40 es la misma temperatura en Celsius y en Fahrenheit, el único punto donde ambas escalas se cruzan. Y una diferencia de 1 °C es una diferencia exacta de 1 K, pero de 1,8 °F: conviene recordarlo cuando una receta o una ficha habla de una subida de tantos grados en lugar de una temperatura.",
      ],
      formula: "°F = °C × 9/5 + 32\n°C = (°F − 32) × 5/9\nK = °C + 273,15",
    },
    examples: [
      { title: "Temperatura de horno: 180 °C en Fahrenheit", body: "180 °C son 356 °F, el horno medio estándar en casi cada receta (a menudo redondeado a 350 °F). En marcas de gas es el 4." },
      { title: "Una fiebre: 38,5 °C en Fahrenheit", body: "38,5 °C son 101,3 °F. La temperatura corporal normal es 37 °C, es decir 98,6 °F, la cifra que usan los termómetros americanos." },
      { title: "El tiempo en Estados Unidos: 77 °F en Celsius", body: "77 °F son 25 °C, un día cálido. El rango de previsión de 50 a 90 °F, que a ojos europeos parece extremo, es solo de 10 a 32 °C." },
      { title: "El cero absoluto en cada escala", body: "El cero absoluto es −273,15 °C, −459,67 °F y 0 K exactos. Nada puede estar más frío, por eso el kelvin no tiene temperaturas negativas ni símbolo de grado." },
    ],
    useCases: [
      "Seguir recetas escritas para la otra escala, sobre todo temperaturas de horno.",
      "Entender las previsiones del tiempo al viajar entre Europa y Estados Unidos.",
      "Leer la temperatura corporal en un termómetro que muestra la escala menos familiar.",
      "Trabajo escolar y de laboratorio con Kelvin, el cero absoluto y diferencias de temperatura.",
      "Comprobar fichas técnicas de aparatos, materiales y procesos industriales.",
    ],
    tips: [
      "Para una estimación rápida de cabeza, dobla los Celsius y suma 30: 20 °C dan unos 70 °F (la respuesta exacta es 68). Vale para el tiempo, no para cocinar ni para medicina.",
      "Nunca escribas grados Kelvin: la unidad es simplemente kelvin, símbolo K, sin signo de grado y con el nombre en minúscula.",
      "Cuando un texto da una diferencia de temperatura y no una temperatura, no sumes 32: una subida de 10 °C es una subida de 18 °F, sin más.",
    ],
    faqs: [
      { q: "¿Cómo paso de Celsius a Fahrenheit?", a: "Multiplica la temperatura Celsius por 9/5 y suma 32. Ejemplo: 25 °C por 9/5 son 45, más 32 dan 77 °F. Para volver, resta primero 32 y multiplica después por 5/9." },
      { q: "¿Cuánto son 100 grados Fahrenheit en Celsius?", a: "100 °F son 37,8 °C: resta 32 y quedan 68, multiplicados por 5/9 dan 37,8. Queda un poco por encima de la temperatura corporal normal, por eso 100 °F se siente como un día de calor." },
      { q: "¿Cómo paso de Celsius a Kelvin?", a: "Suma 273,15. Una habitación a 21 °C está a 294,15 K, y el agua se congela a 273,15 K. De Kelvin a Celsius es el mismo paso al revés: restar 273,15." },
      { q: "¿Por qué el kelvin no lleva símbolo de grado?", a: "Porque el kelvin mide desde un cero absoluto y físico, no desde un punto arbitrario de una escala, así que la unidad se escribe solo K, como los metros o los segundos. 300 K se lee trescientos kelvin, nunca trescientos grados kelvin." },
      { q: "¿Dónde dan Celsius y Fahrenheit el mismo número?", a: "En −40. Es la única temperatura donde ambas escalas se cruzan: −40 °C son −40 °F, un dato útil para el frío serio de Canadá y del norte de Estados Unidos." },
      { q: "¿Qué es el cero absoluto?", a: "La temperatura más baja posible, donde las partículas tienen la mínima energía que permite la física: −273,15 °C, −459,67 °F y 0 K exactos por definición. Nada puede estar más frío, así que cualquier valor por debajo es un error en el dato de partida." },
    ],
  },
};
