import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-peso",
  texts: {
    name: "Conversor de peso",
    title: "Conversor de peso: kilos, libras, onzas, stones",
    metaDescription: "Convierte kilogramos, gramos, libras, onzas, stones y toneladas con factores exactos. Mira tu peso en todas las unidades a la vez. Gratis e instantáneo.",
    h1: "Conversor de peso",
    tagline: "De kilos a libras y a cualquier otra unidad de peso, con factores exactos.",
  },
  keywords: ["peso", "masa", "convertir", "kilos", "kilogramos", "libras", "onzas", "gramos", "stone", "tonelada", "peso corporal"],
  presets: [
    { label: "Kilos a libras", query: "from=kg&to=lb", keywords: ["kilogramos a libras", "kg a lbs", "kg a lb"] },
    { label: "Libras a kilos", query: "from=lb&to=kg", keywords: ["libras a kilogramos", "lbs a kg", "lb a kg"] },
    { label: "Gramos a onzas", query: "from=g&to=oz", keywords: ["g a oz"] },
    { label: "Onzas a gramos", query: "from=oz&to=g", keywords: ["oz a g"] },
    { label: "Stone a kilos", query: "from=st&to=kg", keywords: ["stone a kilogramos", "st a kg"] },
  ],
  content: {
    intro: [
      "Este conversor de peso convierte kilogramos en libras, libras en kilogramos y cualquier otra combinación de unidades de masa habituales: miligramos, gramos, onzas, stones y toneladas. Escribe un valor, elige las dos unidades y lee la respuesta. Una tabla de abajo muestra el mismo peso en todas las unidades.",
      "En rigor, los kilogramos y las libras miden masa, mientras que el peso es la fuerza de la gravedad sobre una masa. En el uso cotidiano, en las tiendas, las recetas y los formularios, «peso» significa masa, y eso es lo que convierte esta herramienta.",
    ],
    howTo: [
      "Escribe el peso en el campo Valor.",
      "Elige la unidad de partida en «De» y la de destino en «A».",
      "Lee el peso convertido y cópialo si lo necesitas en otro sitio.",
      "Abre la tabla para comparar el mismo peso en todas las unidades, como kilogramos, libras y stones.",
    ],
    howItWorks: {
      paragraphs: [
        "Cada unidad está definida como una fracción o un múltiplo exacto del kilogramo y el conversor pasa por él. La libra avoirdupois internacional son exactamente 0,45359237 kilogramos y la onza es una dieciseisava parte de una libra, o 28,349523125 gramos. Un stone son 14 libras.",
        "Como los factores son definiciones exactas, el único redondeo se produce al mostrar la respuesta, con hasta diez cifras significativas.",
        "La palabra «ton» tiene tres significados: la tonelada métrica de 1.000 kilogramos, la tonelada corta de EE. UU. de 2.000 libras y la tonelada larga del Reino Unido de 2.240 libras. Cada una tiene su propia entrada para evitar ambigüedades.",
        "Todas las conversiones pasan por el kilogramo como base común: el valor que escribes se convierte primero a kilogramos con la definición internacional exacta de su unidad, y desde ahí a todas las demás. Por eso la cifra en libras coincide exactamente con la tabla de cualquier fabricante de básculas, mientras que las conversiones de cocina como tazas o cucharadas se dejan fuera a propósito: una taza de harina no pesa lo mismo que una de azúcar, y un factor único sería engañoso.",
      ],
      formula: "resultado = valor × (kg de la unidad de origen) ÷ (kg de la unidad de destino)\n1 lb = 0,45359237 kg · 1 oz = 28,349523125 g · 1 st = 14 lb",
    },
    examples: [
      { title: "Peso corporal: 70 kg en libras y stones", body: "70 kilogramos son 154,32 libras, o unos 11,02 stones, es decir, 11 stones y 0,3 libras." },
      { title: "Una bolsa de harina de 5 lb", body: "5 libras son 2,268 kilogramos, o 2.268 gramos." },
      { title: "Un ingrediente de 250 g", body: "250 gramos son 8,818 onzas, algo más de 8¾ oz." },
      { title: "Un límite de maleta de 23 kg", body: "23 kilogramos son 50,71 libras, así que un límite de 50 lb de una aerolínea es algo menos de 23 kg." },
      { title: "Un paquete frente al límite del mensajero", body: "El mensajero admite 70 lb. Escribe 32 kg y mira la fila de libras: 70,55 lb, así que el paquete se pasa un poco y hay que aligerarlo antes de enviarlo." },
    ],
    useCases: [
      "Convertir peso corporal, peso de bebés y equipaje entre kilogramos y libras.",
      "Adaptar recetas que usan onzas y gramos.",
      "Revisar pesos de envíos y correos, a menudo indicados en libras o kilogramos.",
      "Leer etiquetas de productos y equipamiento deportivo en el otro sistema.",
      "Convertir el peso de un recién nacido o de una mascota entre kilogramos y libras para historiales que usan el otro sistema.",
    ],
    tips: [
      "Para estimar rápido de kilos a libras, duplica los kilos y suma un 10 %.",
      "Búsquedas como «Kilos a libras» en el buscador abren este conversor con esas unidades elegidas.",
      "Para el equipaje, pésate con la maleta y luego sin ella y convierte la diferencia: la mayoría de básculas de baño son más precisas en su zona media.",
    ],
    faqs: [
      { q: "¿Cuántas libras tiene un kilogramo?", a: "Un kilogramo son unas 2,2046 libras. La relación exacta es 1 libra = 0,45359237 kilogramos, así que kilogramos ÷ 0,45359237 da las libras." },
      { q: "¿Cómo paso de libras a kilogramos?", a: "Multiplica las libras por 0,45359237. Por ejemplo, 150 libras son 68,04 kilogramos." },
      { q: "¿Cuántas onzas tiene una libra?", a: "Una libra tiene 16 onzas. Son onzas avoirdupois, usadas para mercancías en general. Las onzas troy, de metales preciosos, son distintas y no están incluidas." },
      { q: "¿Qué es un stone?", a: "Un stone es una unidad británica de 14 libras, unos 6,35 kilogramos. Aún se usa mucho para el peso corporal en el Reino Unido e Irlanda." },
      { q: "¿Es lo mismo una ton que una tonelada métrica?", a: "No. Una tonelada métrica son 1.000 kilogramos, una tonelada corta de EE. UU. son 2.000 libras (907,18 kg) y una tonelada larga del Reino Unido son 2.240 libras (1.016,05 kg)." },
      { q: "¿Por qué mi peso se ve distinto en libras y en stones?", a: "Es la misma masa expresada en unidades distintas. Un stone son exactamente 14 libras, así que 70 kg son 154,32 lb, es decir, 11 stones y 0,32 lb. El conversor muestra ambas para que leas la que use tu báscula o tu tabla." },
    ],
  },
};
