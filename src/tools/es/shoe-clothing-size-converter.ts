import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-tallas",
  texts: {
    name: "Conversor de tallas",
    title: "Conversor de tallas de zapatos y ropa: EU, US, UK",
    metaDescription: "Convierte tallas de calzado y de ropa entre EU, US y UK para hombre y mujer. Mira la longitud del pie en cm y la talla en letras, con notas sobre las marcas.",
    h1: "Conversor de tallas de zapatos y ropa",
    tagline: "Traduce tallas de calzado y ropa entre EU, US y UK en un solo paso.",
  },
  keywords: ["conversor de tallas", "tallas de zapatos", "tallas de ropa", "talla eu a us", "talla us a eu", "talla uk", "tabla de tallas", "equivalencia de tallas", "tallas calzado", "convertir talla zapato"],
  content: {
    intro: [
        "Comprar ropa o zapatos de otro país suele obligar a descifrar un sistema de tallas distinto. Un 40 europeo, un 8 estadounidense y un 6 británico pueden describir el mismo zapato, y una mediana puede ser un 38 o un 10 según dónde compres. Este conversor traduce tallas de calzado y de ropa entre EU, US y UK para hombre y mujer, y muestra también la longitud del pie en centímetros y la talla en letras.",
        "Funciona por completo en tu navegador con tablas incluidas, así que no se sube nada. Los resultados son orientativos: las tallas no están normalizadas entre marcas, así que úsalos para acotar tu elección y luego consulta la tabla de tallas del vendedor.",
      ],
      howTo: [
        "Elige Calzado o Ropa, y después Mujer u Hombre.",
        "Selecciona el sistema que conoces (EU, US, UK, longitud del pie o letra) y elige tu talla de la lista.",
        "Lee las tallas equivalentes en los otros sistemas, mostradas una junto a otra.",
        "Antes de comprar, compara el resultado con la tabla de la marca y, en zapatos, con la longitud de tu pie.",
      ],
      howItWorks: {
        paragraphs: [
        "Las tallas de calzado de esta herramienta se derivan todas de un único dato, la longitud del pie. Una talla US 7 de hombre corresponde a un pie de unos 25,0 cm, y cada talla entera suma aproximadamente 0,85 cm, la antigua unidad del grano de cebada. La talla europea sigue el sistema de puntos de París, unas 1,5 veces la longitud del pie más un margen, y se redondea a medias tallas. Las tallas US de mujer van unos 1,5 por encima de las de hombre para el mismo pie, y las UK son aproximadamente una (hombre) o dos (mujer) menos que la US.",
        "Las tallas de ropa usan tablas compactas. En mujer, una 36 europea equivale a una 8 UK, una 4 US y una S, y cada paso de dos en la talla EU suma dos tallas UK y dos US. En las prendas superiores de hombre, las tallas US y UK son el contorno de pecho en pulgadas, mientras que el número EU es la talla de chaqueta. La columna en centímetros da el pecho aproximado como guía.",
        "La realidad es más desordenada que cualquier tabla. Las marcas usan sus propias hormas y patrones, el calzado deportivo suele calzar distinto del de vestir, y muchas etiquetas salen pequeñas o grandes. Toma el resultado como el equivalente estándar más cercano, con una media talla de margen en zapatos, y consulta siempre la tabla de la marca cuando la haya.",
          "Las tallas de calzado y de ropa son etiquetas, no medidas, y cada sistema creció por su cuenta, y por eso las conversiones son tablas y no fórmulas. Para el calzado, el único terreno común fiable es la longitud de tu pie en centímetros: mídela de pie, por la tarde, y busca esa longitud en la tabla. La ropa añade otra capa, porque las marcas cortan distinto dentro de la misma talla etiquetada, así que trata las conversiones de ropa como un punto de partida y consulta la tabla propia del fabricante antes de pedir.",
        ],
        formula: "EU ≈ 1,5 × (longitud del pie en cm + 1,5)\nUS hombre ≈ 7 + (longitud − 25) ÷ 0,847",
      },
      examples: [
        { title: "Zapatos de mujer EU 39", body: "Equivale a unos US 8, UK 6 y una longitud de pie cercana a 24,5 cm." },
        { title: "Zapatos de hombre US 10", body: "Equivale a unos UK 9, EU 43,5 y una longitud de pie cercana a 27,5 cm." },
        { title: "Talla M de mujer", body: "Una mediana equivale a unas EU 38, UK 10 y US 6, con un pecho de alrededor de 90 cm." },
        { title: "Pedir unas zapatillas en una tienda de Estados Unidos", body: "Tu pie mide 26,5 cm, un 42 europeo. La tabla lo muestra como un 9 de hombre en Estados Unidos, y pides eso en lugar de adivinar desde la talla que usas en otra marca." },
      ],
      useCases: [
        "Pedir zapatos o ropa de una tienda internacional.",
        "Entender una talla mostrada en otro sistema en la página de un producto.",
        "Elegir la talla de un regalo cuando solo conoces la talla de otro país.",
        "Saber qué talla esperar al viajar y comprar en el extranjero.",
        "Comprar ropa en una tienda extranjera como regalo cuando solo conoces la talla que la persona usa en su país.",
      ],
      tips: [
        "Mide tu pie por la tarde, cuando es más grande, y usa el pie más largo.",
        "Si estás entre dos tallas, mucha gente elige la mayor en zapatos y consulta opiniones en ropa.",
        "Mide los pies por la tarde y de pie: los pies se ensanchan y alargan un poco durante el día, y la mayoría de devoluciones son zapatos que por la mañana parecían perfectos.",
      ],
      faqs: [
        { q: "¿Son exactas estas conversiones?", a: "No. Son equivalentes estándar cercanos. Las tallas no están normalizadas entre marcas, así que un zapato puede calzar media talla distinto según el fabricante." },
        { q: "¿Qué diferencia hay entre las tallas de calzado UK y US?", a: "Para el mismo pie, una talla UK es aproximadamente una menos que la US en hombre y unas dos menos en mujer." },
        { q: "¿Por qué difieren las tallas de hombre y de mujer?", a: "Las escalas se definieron por separado. Una talla US de mujer es unas 1,5 más alta que la US de hombre para la misma longitud de pie." },
        { q: "¿Incluye la herramienta tallas infantiles?", a: "No. Esta versión cubre adultos, hombre y mujer. Las tallas infantiles siguen otras tablas y cambian rápido, así que usa la tabla de la marca." },
        { q: "¿Se envía algo a un servidor?", a: "No. Las tablas forman parte de la página y la conversión se hace en tu navegador." },
        { q: "¿Por qué la misma talla sienta distinto según la marca?", a: "La talla etiquetada sale de la horma o el patrón propios de cada fabricante, y no hay una norma obligatoria detrás del número. El conversor relaciona los sistemas oficiales; cada marca puede seguir yendo grande o pequeña, algo de lo que las reseñas suelen avisar." },
      ],
  },
};
