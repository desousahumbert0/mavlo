import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "calculadora-de-porcentajes",
  texts: {
    name: "Calculadora de porcentajes",
    title: "Calculadora de porcentajes: porcentaje de, variación y más",
    metaDescription: "Calcula el X % de un número, qué porcentaje es un número de otro, variaciones, aumentos y descuentos, y el total a partir de una parte. Instantánea y gratis.",
    h1: "Calculadora de porcentajes",
    tagline: "Cinco cálculos de porcentajes habituales, resueltos mientras escribes.",
  },
  keywords: ["porcentaje", "tanto por ciento", "por ciento", "variación porcentual", "aumento porcentual", "descuento", "recargo", "iva", "propina", "regla de tres", "%"],
  content: {
    intro: [
      "Un porcentaje es una forma de decir «de cada cien», y aparece en todas partes: descuentos en tiendas, intereses de ahorros, impuestos en una factura, cambios de precio o de nota. Esta calculadora resuelve las cinco preguntas de porcentajes más habituales, cada una en su propia caja, para que no tengas que recordar qué fórmula usar.",
      "Rellena los números de la caja que se parezca a tu pregunta y la respuesta aparece al instante. Puedes usar varias cajas a la vez y cada una muestra la fórmula para que compruebes el cálculo.",
    ],
    howTo: [
      "Busca la caja que coincida con tu pregunta, por ejemplo «¿Cuánto es el X % de Y?».",
      "Escribe los dos números. Valen decimales como 12,5 y también negativos cuando tienen sentido.",
      "Lee la respuesta bajo los campos. Se actualiza con cada pulsación.",
      "Usa la fórmula de cada caja si quieres repetir el cálculo a mano.",
    ],
    howItWorks: {
      paragraphs: [
        "Todo problema de porcentajes relaciona tres números: una parte, un total y un porcentaje. Conociendo dos, se obtiene el tercero. El porcentaje de un número se calcula dividiendo el porcentaje entre 100 y multiplicando por el número.",
        "La variación porcentual compara un valor nuevo con uno antiguo: resta el antiguo al nuevo, divide entre el antiguo y multiplica por 100. Un resultado positivo es un aumento y uno negativo una bajada. Ojo: la base importa, y un precio que sube un 50 % y luego baja un 50 % acaba por debajo del inicial.",
        "Cuando el número de partida es cero, la variación porcentual o el porcentaje de cero no están definidos, así que la calculadora muestra un guion en lugar de una cifra engañosa.",
        "La calculadora cubre las tres preguntas a las que se reduce casi todo problema de porcentajes: cuánto es el X % de un número, qué porcentaje es un número de otro, y cuánto ha crecido o caído algo en porcentaje. La tercera es la que más se suele fallar: subir de 40 a 50 es un aumento del 25 %, no del 10, porque el cambio se mide contra el punto de partida. Las tres se calculan al instante mientras escribes, con la fórmula a la vista para que puedas comprobar el cálculo.",
      ],
      formula: "X % de Y = Y × X / 100\nX es qué % de Y = X / Y × 100\nvariación % = (nuevo − antiguo) / |antiguo| × 100\naumentar X % = Y × (1 + X / 100)\ntotal = parte / X × 100",
    },
    examples: [
      { title: "Una propina del 15 % sobre una cuenta de 48,60", body: "En «¿Cuánto es el X % de Y?» introduce 15 y 48,60. La propina es 7,29, así que el total es 55,89." },
      { title: "Un precio sube de 80 a 92", body: "En «Variación porcentual» introduce 80 y 92. El cambio es +15 %, porque 12 es el 15 % de 80." },
      { title: "Un descuento del 20 % sobre 250", body: "En «Aumentar o disminuir» introduce 250 y 20 y elige disminuir. El precio rebajado es 200." },
      { title: "30 es el 12 % de ¿qué número?", body: "En «X es el Y % de ¿qué número?» introduce 30 y 12. El total es 250." },
      { title: "Una subida de sueldo, en porcentaje", body: "Tu sueldo pasa de 1.850 a 1.950 al mes. La subida es de 100, que contra los 1.850 iniciales es un 5,4 %, la cifra que hay que comparar con la inflación." },
    ],
    useCases: [
      "Calcular descuentos, IVA o impuestos y propinas al comprar o pagar una cuenta.",
      "Comparar precios, sueldos o estadísticas de dos años distintos.",
      "Comprobar notas, como 42 aciertos sobre 60 expresados en porcentaje.",
      "Hallar el precio original cuando solo conoces el precio rebajado y el descuento.",
      "Calcular una propina, un impuesto o el precio con descuento mientras compras, sin hacer el cálculo mentalmente.",
    ],
    tips: [
      "Para quitar un porcentaje que se sumó, como el IVA, divide entre 1 + tasa en lugar de restar la tasa: 120 con un 20 % de IVA son 100 sin IVA.",
      "Dos variaciones porcentuales sucesivas no se suman. Multiplica los factores: +10 % y luego +10 % es +21 %.",
      "Para descuentos, resta primero el porcentaje de 100: pagar el 70 % del precio equivale a un 30 % de descuento, y un solo cálculo da directamente el precio final.",
    ],
    faqs: [
      { q: "¿Cómo se calcula un porcentaje de un número?", a: "Divide el porcentaje entre 100 y multiplica por el número. Por ejemplo, el 20 % de 150 es 0,20 × 150, es decir, 30." },
      { q: "¿Cómo se calcula un aumento porcentual?", a: "Resta el valor antiguo al nuevo, divide entre el antiguo y multiplica por 100. Si un precio pasa de 50 a 60, el aumento es 10 ÷ 50 × 100 = 20 %." },
      { q: "¿Qué diferencia hay entre porcentaje y puntos porcentuales?", a: "Un punto porcentual es la diferencia simple entre dos porcentajes. Si una tasa pasa del 4 % al 5 %, sube un punto porcentual, que es un aumento del 25 % de la propia tasa." },
      { q: "¿Por qué la calculadora muestra un guion?", a: "Un guion indica que la respuesta no está definida, por ejemplo una variación desde cero o preguntar qué porcentaje es un número de cero. Comprueba que el número por el que divides no sea cero." },
      { q: "¿Puedo usar negativos o decimales?", a: "Sí. Los decimales funcionan en todas partes y los negativos donde tienen sentido, como una variación desde un valor inicial negativo." },
      { q: "¿Por qué una pérdida del 50 % no se deshace con una ganancia del 50 %?", a: "Porque los porcentajes se aplican a cantidades de partida distintas. Perder el 50 % de 100 deja 50; ganar el 50 % de 50 solo añade 25. Para recuperarse de una pérdida del 50 % hace falta una ganancia del 100 %." },
    ],
  },
};
