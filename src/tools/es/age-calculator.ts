import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "calculadora-de-edad",
  texts: {
    name: "Calculadora de edad",
    title: "Calculadora de edad: edad exacta en años, meses y días",
    metaDescription: "Calcula tu edad exacta en años, meses y días, los días vividos, el día de la semana en que naciste y cuánto falta para tu próximo cumpleaños. Gratis y privada.",
    h1: "Calculadora de edad",
    tagline: "Edad exacta en años, meses y días a partir de cualquier fecha de nacimiento.",
  },
  keywords: ["edad", "cuántos años tengo", "cumpleaños", "fecha de nacimiento", "calcular edad", "años cumplidos", "próximo cumpleaños", "días vividos"],
  content: {
    quickAnswer:
      "Respuesta rápida: para calcular la edad con la fecha de nacimiento, introduce arriba la fecha y obtendrás la edad exacta en años, meses y días a día de hoy. Por ejemplo, si naciste en 2002, en 2026 cumples 24 años (23 si tu cumpleaños aún no ha llegado), y si alguien nace en 2013, en 2026 tiene 13 años, o 12 hasta que llegue su cumpleaños.",
    intro: [
      "Esta calculadora de edad te dice exactamente cuántos años tiene alguien, hasta el día. Introduce una fecha de nacimiento y obtendrás la edad en años, meses y días, junto con el total de meses, semanas, días y horas vividos, el día de la semana en que nació y la cuenta atrás hasta el próximo cumpleaños.",
      "Por defecto la edad se calcula a fecha de hoy, pero puedes cambiar la fecha de «Edad a» para saber qué edad tenía alguien en una fecha pasada o qué edad tendrá en una futura, por ejemplo el primer día de colegio o el día de la jubilación.",
    ],
    howTo: [
      "Escribe la fecha de nacimiento o elígela en el calendario.",
      "Deja «Edad a» en hoy o elige otra fecha para calcular la edad en ese día.",
      "Lee la edad exacta en la parte superior de los resultados.",
      "Revisa las cifras adicionales: total de días, semanas, horas, día de la semana de nacimiento y días hasta el próximo cumpleaños.",
    ],
    howItWorks: {
      paragraphs: [
        "La calculadora cuenta primero los años completos, después los meses completos y por último los días restantes, que es como se dicen normalmente las edades. Una persona nacida el 15 de marzo de 1990 tiene exactamente 34 años el 15 de marzo de 2024 y 34 años y 1 día el 16 de marzo de 2024.",
        "El total de días es la diferencia entre las dos fechas del calendario, de modo que los días bisiestos se cuentan bien. Todo el cálculo se hace con fechas simples, así que las zonas horarias y los cambios de horario no pueden desplazar el resultado un día.",
        "Para quien nació un 29 de febrero, en un año no bisiesto esta calculadora celebra el cumpleaños el 28 de febrero, una convención que usan muchos sistemas legales. Algunos países usan el 1 de marzo, así que consulta la normativa local cuando el día exacto importe.",
        "El cálculo cuenta los años completos, y después los meses y días desde el último cumpleaños, con aritmética de calendario real, así que los años bisiestos y los meses de distinta longitud se tratan con exactitud. Esa precisión importa más de lo que parece: las edades oficiales, desde la entrada al colegio hasta las fechas de pensión, se resuelven todas con esta misma regla de años completos, y quien nace un 29 de febrero plantea la pregunta del cumpleaños en cada año que no tiene 29 de febrero.",
      ],
      formula: "edad = años completos + meses completos + días restantes\ntotal de días = (fecha de «Edad a») − (fecha de nacimiento)",
    },
    examples: [
      { title: "Nacido el 15 de marzo de 1990, edad a 20 de mayo de 2024", body: "El resultado es 34 años, 2 meses y 5 días. Son 12.485 días vividos en total y el próximo cumpleaños es el 15 de marzo de 2025." },
      { title: "Edad en una fecha futura", body: "Un niño nacido el 1 de septiembre de 2018 empieza el colegio el 1 de septiembre de 2024. Pon esa fecha en «Edad a» y verás que tendrá exactamente 6 años." },
      { title: "Cumpleaños en día bisiesto", body: "Con la fecha de nacimiento 29 de febrero de 2000, la calculadora muestra el próximo cumpleaños el 28 de febrero en un año no bisiesto y el 29 de febrero en uno bisiesto." },
      { title: "Una fecha límite de entrada al colegio", body: "Un niño nacido el 2 de septiembre de 2021 aún tiene 4 años el 1 de septiembre de 2026, que es exactamente el tipo de diferencia de un día del que dependen las fechas límite escolares." },
    ],
    useCases: [
      "Comprobar si alguien cumple la edad mínima o máxima para un curso, concurso, trabajo o trámite.",
      "Rellenar formularios que piden la edad en años y meses, como los pediátricos o escolares.",
      "Planificar un cumpleaños o un hito viendo cuántos días faltan.",
      "Saber cuántos días tienes o cuándo cumplirás una cifra redonda como los 10.000 días.",
      "Calcular la edad exacta de una mascota en años, meses y días para una cartilla veterinaria o un formulario de seguro.",
    ],
    tips: [
      "Para saber la edad en una fecha pasada, como el día de un suceso, cambia la fecha de «Edad a».",
      "En el móvil usa el selector de fecha, o escribe la fecha con el formato habitual de tu navegador.",
      "En los formularios oficiales, la edad que cuenta es la de la fecha que el formulario pregunta, no la de hoy; fija la fecha de cálculo en la fecha límite o en la del viaje.",
    ],
    faqs: [
      { q: "¿Cómo se calcula la edad en años, meses y días?", a: "La calculadora cuenta los años completos entre las fechas, luego los meses completos que sobran y por último los días restantes. Es el mismo método que usamos al decir que alguien tiene «34 años y 2 meses»." },
      { q: "¿Puedo calcular mi edad en una fecha futura o pasada?", a: "Sí. Cambia el campo «Edad a» por cualquier fecha y la herramienta mostrará la edad en ese día, útil para plazos, requisitos de edad y planificación." },
      { q: "¿Por qué el total de días no coincide con mi cálculo mental?", a: "Los meses tienen longitudes distintas y los años bisiestos añaden un día, así que las estimaciones a ojo se desvían. La calculadora usa el calendario real y su total de días es exacto." },
      { q: "¿Se guarda o se envía mi fecha de nacimiento?", a: "No. El cálculo se hace en tu navegador y la fecha que introduces nunca sale de tu dispositivo." },
      { q: "¿Cómo se tratan los cumpleaños del 29 de febrero?", a: "Al calcular el próximo cumpleaños, el 29 de febrero se trata como 28 de febrero en los años que no son bisiestos. La edad en años, meses y días se calcula igualmente a partir de la fecha real." },
      { q: "¿Cómo se cuenta la edad de alguien nacido un 29 de febrero?", a: "Por años completos, como todo el mundo. En los años sin 29 de febrero, la mayoría de ordenamientos tratan el cumpleaños como si cayera el 28 de febrero o el 1 de marzo, lo que puede mover una edad oficial un día alrededor de esa fecha." },
    ],
  },
};
