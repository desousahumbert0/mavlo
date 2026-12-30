import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-longitud",
  texts: {
    name: "Conversor de longitud",
    title: "Conversor de longitud: metros, pies, pulgadas, millas y más",
    metaDescription: "Convierte entre milímetros, centímetros, metros, kilómetros, pulgadas, pies, yardas y millas con factores exactos y una tabla con todas las unidades a la vez.",
    h1: "Conversor de longitud",
    tagline: "Unidades métricas e imperiales de longitud, con factores de conversión exactos.",
  },
  keywords: ["longitud", "distancia", "convertir", "métrico", "imperial", "centímetros", "pulgadas", "pies", "metros", "millas", "kilómetros", "yardas", "altura"],
  presets: [
    { label: "CM a pulgadas", query: "from=cm&to=in", keywords: ["centímetros a pulgadas", "cm a in"] },
    { label: "Pulgadas a CM", query: "from=in&to=cm", keywords: ["pulgadas a centímetros", "in a cm"] },
    { label: "Pies a metros", query: "from=ft&to=m", keywords: ["pies a metros", "ft a m"] },
    { label: "Metros a pies", query: "from=m&to=ft", keywords: ["metros a pies", "m a ft"] },
    { label: "Millas a KM", query: "from=mi&to=km", keywords: ["millas a kilómetros", "mi a km"] },
    { label: "KM a millas", query: "from=km&to=mi", keywords: ["kilómetros a millas", "km a mi"] },
  ],
  content: {
    intro: [
      "Este conversor de longitud cambia una medida de una unidad a otra: centímetros a pulgadas, pies a metros, millas a kilómetros y cualquier combinación. Escribe un valor, elige las unidades y la respuesta aparece al instante, junto con una tabla que muestra la misma longitud en todas las unidades.",
      "Conviven dos sistemas de medida. El sistema métrico, basado en el metro, se usa en casi todos los países, mientras que el imperial y el sistema usual de EE. UU., con pulgadas, pies, yardas y millas, siguen siendo habituales para alturas, distancias por carretera y obras en Estados Unidos y el Reino Unido.",
    ],
    howTo: [
      "Escribe en el campo Valor la medida que quieres convertir.",
      "Elige la unidad que tienes en «De» y la que quieres en «A». Pulsa el botón de intercambio para invertirlas.",
      "Lee el resultado en el recuadro destacado y cópialo con un clic.",
      "Usa la tabla de abajo para ver la misma longitud en todas las demás unidades.",
    ],
    howItWorks: {
      paragraphs: [
        "Cada unidad está definida como un número exacto de metros y el conversor pasa por el metro. Primero multiplica el valor por el tamaño de la unidad de origen en metros y luego divide entre el tamaño de la unidad de destino. Por ejemplo, 1 pulgada son exactamente 25,4 milímetros y 1 pie, exactamente 0,3048 metros.",
        "Como esas definiciones son exactas, los factores no tienen redondeo. El único redondeo está en la pantalla, donde los resultados muestran hasta diez cifras significativas para que valores pequeños y grandes sean legibles.",
        "La milla náutica es exactamente 1.852 metros. El pie topográfico de EE. UU., una unidad ligeramente distinta usada en algunos levantamientos, no está incluido.",
        "Toda conversión pasa por el metro con definiciones exactas: una pulgada son exactamente 25,4 mm, un pie exactamente 0,3048 m y una milla internacional exactamente 1.609,344 m, así que convertir de ida y vuelta devuelve tu valor inicial sin desviaciones. Las millas náuticas se incluyen con su propia definición, exactamente 1.852 m, y por eso una milla náutica es más larga que una milla terrestre y las velocidades en el mar se dan en nudos.",
      ],
      formula: "resultado = valor × (metros de la unidad de origen) ÷ (metros de la unidad de destino)\n1 in = 0,0254 m · 1 ft = 0,3048 m · 1 mi = 1.609,344 m",
    },
    examples: [
      { title: "Altura: 180 cm en pies y pulgadas", body: "180 cm son 5,9055 pies. La parte decimal, 0,9055 pies, equivale a unas 10,9 pulgadas, así que 180 cm son aproximadamente 5 pies y 11 pulgadas." },
      { title: "Una carrera de 10 km en millas", body: "10 kilómetros son 6,2137 millas. Un maratón de 42,195 km son 26,2188 millas." },
      { title: "Un televisor de 55 pulgadas", body: "55 pulgadas son 139,7 centímetros. Los tamaños de pantalla se miden en diagonal." },
      { title: "Una pista de 3.000 metros", body: "3.000 metros son 9.842,5 pies, o 1,864 millas." },
      { title: "Un televisor que cabe en el hueco", body: "El hueco mide 120 cm de ancho. Escribe 120 cm y mira la fila de pulgadas: 47,24 in, así que un televisor de 48 pulgadas no cabe, mientras que uno de 43 deja margen." },
    ],
    useCases: [
      "Convertir alturas y tallas de ropa o muebles entre sistema métrico e imperial.",
      "Leer distancias en señales, mapas y rutas de running o ciclismo.",
      "Traducir planos técnicos, piezas y materiales de construcción.",
      "Comprobar ejercicios y problemas sobre unidades.",
      "Convertir la longitud de un bebé o la altura de un niño entre centímetros y pies y pulgadas para la familia que vive fuera.",
    ],
    tips: [
      "Para pasar de pulgadas a centímetros de cabeza, multiplica por 2,5. De pies a metros, multiplica por 0,3.",
      "Enlaces como «CM a pulgadas» en el buscador abren este conversor con las unidades ya elegidas.",
      "Las pantallas y la madera se anuncian en pulgadas nominales: un listón '2x4' no mide exactamente 2 por 4 pulgadas, así que convierte la medida real, no el nombre.",
    ],
    faqs: [
      { q: "¿Cuántos centímetros tiene una pulgada?", a: "Una pulgada son exactamente 2,54 centímetros. Para pasar de pulgadas a centímetros multiplica por 2,54, y para pasar de centímetros a pulgadas divide entre 2,54." },
      { q: "¿Cuántos kilómetros tiene una milla?", a: "Una milla internacional son exactamente 1,609344 kilómetros. Una estimación rápida es multiplicar las millas por 1,6." },
      { q: "¿Cómo convierto pies a metros?", a: "Multiplica los pies por 0,3048. Por ejemplo, 6 pies son 1,8288 metros." },
      { q: "¿Son exactos los factores de conversión?", a: "Sí. La pulgada, el pie, la yarda y la milla están definidos a partir del metro por acuerdo internacional, así que los factores son exactos. Los resultados solo se redondean para mostrarlos." },
      { q: "¿Es lo mismo la milla náutica que la milla?", a: "No. Una milla náutica son exactamente 1.852 metros, un 15 % más larga que la milla terrestre de 1.609,344 metros. Se usa en aviación y navegación." },
      { q: "¿Por qué una milla náutica es más larga que una milla normal?", a: "Vienen de definiciones distintas. La milla terrestre son 5.280 pies por ley, mientras que la milla náutica es un minuto de arco de la circunferencia terrestre, fijado en exactamente 1.852 m. El conversor las mantiene como unidades separadas para que las distancias marítimas y aéreas sean correctas." },
    ],
  },
};
