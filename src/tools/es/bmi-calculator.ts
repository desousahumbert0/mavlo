import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "calculadora-imc",
  texts: {
    name: "Calculadora de IMC",
    title: "Calculadora de IMC: índice de masa corporal y peso saludable",
    metaDescription: "Calcula tu IMC con peso y altura en kg/cm o lb/pies. Mira tu categoría de la OMS, tu rango de peso saludable y una escala clara. Gratis y privado.",
    h1: "Calculadora de IMC",
    tagline: "Calcula tu índice de masa corporal y mira dónde queda en la escala de la OMS.",
  },
  keywords: ["calculadora imc", "indice de masa corporal", "imc", "calcular imc", "tabla imc", "peso saludable", "peso ideal", "imc kg cm", "imc adultos"],
  content: {
    intro: [
        "El índice de masa corporal, o IMC, es un número que relaciona tu peso con tu altura. Se usa mucho para detectar en adultos las categorías de peso, desde el bajo peso hasta la obesidad. Esta calculadora toma tu peso y tu altura en unidades métricas o imperiales, muestra tu IMC, la categoría de la Organización Mundial de la Salud en la que cae y el rango de pesos que darían un IMC entre 18,5 y 24,9 con tu altura.",
        "Todo se calcula en tu navegador mientras escribes. Nada de lo que introduces se envía ni se guarda, algo importante para un dato que mucha gente considera personal.",
      ],
      howTo: [
        "Elige métrico (kilogramos y centímetros) o imperial (libras, pies y pulgadas).",
        "Escribe tu peso y tu altura. El resultado se actualiza al momento.",
        "Lee tu IMC, tu categoría en la escala y el rango de peso saludable para tu altura.",
        "Si quieres comparar, cambia el peso y mira cómo se mueven el IMC y el marcador.",
      ],
      howItWorks: {
        paragraphs: [
        "El IMC es tu peso en kilogramos dividido entre tu altura en metros al cuadrado. Una persona que pesa 70 kg y mide 1,75 m tiene un IMC de 70 entre 3,0625, es decir, unos 22,9. Con libras y pulgadas la herramienta convierte primero a kilogramos y centímetros, así que el resultado es el mismo con cualquier unidad.",
        "Las categorías siguen a la Organización Mundial de la Salud para adultos: por debajo de 18,5 es bajo peso (dividido en delgadez leve, moderada y severa), de 18,5 a 24,9 es peso saludable, de 25 a 29,9 es sobrepeso y 30 o más es obesidad, dividida en clases I, II y III en 30, 35 y 40. El rango saludable que se muestra es el conjunto de pesos que mantienen el IMC entre 18,5 y 24,9 para tu altura.",
        "El IMC es una herramienta de cribado, no un diagnóstico. No distingue grasa de músculo, así que una persona muy musculosa puede tener un IMC alto sin exceso de grasa. No tiene en cuenta la edad, el sexo, la complexión ni dónde se acumula la grasa, y no está pensado para niños, adolescentes ni embarazadas, que usan otras tablas. Úsalo como punto de partida y habla con un médico sobre tu salud.",
          "El IMC es un cociente de cribado, no un diagnóstico: compara el peso con el cuadrado de la altura y ordena el resultado en las franjas definidas por la Organización Mundial de la Salud. No distingue el músculo de la grasa, ni dónde se reparte el peso, así que los deportistas suelen salir altos y las personas mayores pueden salir en rango normal teniendo poco músculo. Trata la cifra como el inicio de una conversación con un profesional, no como un veredicto sobre tu salud.",
        ],
        formula: "IMC = peso (kg) ÷ altura (m)²\nIMC = 703 × peso (lb) ÷ altura (in)²",
      },
      examples: [
        { title: "70 kg y 175 cm", body: "El IMC es de unos 22,9, dentro del rango saludable de 18,5 a 24,9. Con 175 cm los pesos saludables van de unos 56,7 kg a 76,3 kg." },
        { title: "154 lb y 5 pies 9 pulgadas", body: "La herramienta convierte a unos 69,9 kg y 175,3 cm y muestra un IMC cercano a 22,7, dentro del rango saludable." },
        { title: "95 kg y 180 cm", body: "El IMC es de unos 29,3, en el extremo alto del sobrepeso. El rango saludable para 180 cm es de aproximadamente 59,9 a 80,7 kg." },
        { title: "Comprobar un dato en la cartilla de crecimiento", body: "Una enfermera anota 41 kg y 1,42 m: el IMC de 20,3 se puede situar en la tabla específica por edad, que es la comparación correcta para los niños, no las franjas de adultos." },
      ],
      useCases: [
        "Hacerte una idea rápida de dónde queda tu peso para tu altura.",
        "Consultar el rango de peso asociado a un IMC saludable antes de hablar con un médico o un dietista.",
        "Seguir cómo cambia tu IMC a medida que cambia tu peso con el tiempo.",
        "Comparar valores métricos e imperiales sin hacer la conversión a mano.",
        "Obtener una primera indicación de en qué franja de peso estás antes de una revisión médica o un programa de ejercicio.",
      ],
      tips: [
        "Mide tu altura sin zapatos y tu peso a la misma hora del día para tener resultados comparables.",
        "Si entrenas mucho, toma el IMC con cautela: el músculo pesa más que la grasa.",
        "Mídete la altura sin zapatos, y por la mañana si puedes: casi todo el mundo mide unos milímetros más antes de que el día comprima la columna.",
      ],
      faqs: [
        { q: "¿Qué es un IMC saludable?", a: "En adultos, un IMC de 18,5 a 24,9 se considera peso saludable según la Organización Mundial de la Salud." },
        { q: "¿Es preciso el IMC?", a: "Es un número sencillo de cribado. No distingue músculo de grasa e ignora edad, sexo y complexión, así que puede confundir en deportistas, personas mayores y algunos tipos de cuerpo." },
        { q: "¿Puedo usarlo con niños o adolescentes?", a: "No. A niños y adolescentes se les evalúa con tablas de percentiles de IMC por edad, que esta herramienta no usa. Consulta con un pediatra." },
        { q: "¿La herramienta guarda mi peso o mi altura?", a: "No. El cálculo se hace en tu navegador y no se envía ni se guarda nada." },
        { q: "¿Por qué mi resultado difiere de otra calculadora?", a: "El redondeo y límites de categoría ligeramente distintos pueden cambiar los decimales, pero la fórmula es la misma. Las diferencias suelen ser de una o dos décimas." },
        { q: "¿Por qué mi IMC sale mal si estoy en forma?", a: "El IMC no distingue el músculo de la grasa, y el músculo es más denso, así que las personas musculosas suben de franja. La medida de la cintura y la composición corporal dan una imagen más completa; usa el IMC solo como un cribado aproximado." },
      ],
  },
};
