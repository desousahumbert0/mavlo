import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "calculadora-de-fechas",
  texts: {
    name: "Calculadora de fechas",
    title: "Calculadora de fechas: días entre dos fechas y sumar días",
    metaDescription: "Suma o resta días, semanas, meses y años a cualquier fecha, o cuenta los días exactos entre dos fechas, con días laborables. Gratis, exacta y privada.",
    h1: "Calculadora de fechas",
    tagline: "Días entre dos fechas, o suma y resta tiempo a una fecha.",
  },
  keywords: ["fecha", "días entre fechas", "diferencia de fechas", "sumar días", "restar días", "días laborables", "cuenta atrás", "días hasta", "calendario"],
  content: {
    quickAnswer:
      "Respuesta rápida: para saber cuántos días hay de una fecha a otra solo tienes que elegir arriba la fecha de inicio y la de fin: la calculadora te da los días exactos y te permite contar días, meses y años entre dos fechas con su desglose. Por ejemplo, del 1 de julio al 31 de diciembre hay 183 días. También sirve como contador de días a partir de una fecha y puede sumar o restar días, semanas, meses y años a cualquier fecha para saber qué día será.",
    intro: [
      "La calculadora de fechas responde a las dos preguntas más habituales sobre calendarios: cuánto tiempo hay entre dos fechas y qué fecha resulta al sumar o restar un periodo. Sirve para contar los días hasta un plazo, calcular la duración de un contrato o saber qué día será dentro de 90 días.",
      "En el modo diferencia obtienes el intervalo en años, meses y días, además del total de días, semanas y días laborables. En el modo sumar o restar introduces cualquier combinación de años, meses, semanas y días y ves la fecha resultante y su día de la semana.",
    ],
    howTo: [
      "Elige «Diferencia entre fechas» o «Sumar o restar».",
      "Para una diferencia, elige la fecha de inicio y la de fin. Marca la casilla si el día final debe contar como día completo.",
      "Para sumar o restar, elige la fecha de inicio, indica si sumas o restas e introduce años, meses, semanas y días.",
      "Lee el resultado. Se actualiza al cambiar cualquier campo.",
    ],
    howItWorks: {
      paragraphs: [
        "Las fechas se tratan como días de calendario sin hora, así que los cambios de horario de verano nunca afectan a la cuenta. El total de días es la diferencia exacta entre las dos fechas en el calendario gregoriano real, con los días bisiestos incluidos.",
        "Al sumar meses se mantiene el día del mes siempre que es posible. Si el mes de destino es más corto, el resultado es su último día: 31 de enero más un mes es 28 de febrero, o 29 en año bisiesto. Los años se suman como 12 meses cada uno.",
        "Los días laborables son los de lunes a viernes dentro del intervalo. No se descuentan los festivos porque cambian según el país y la región, así que réstalos tú cuando necesites días hábiles.",
      ],
      formula: "días = fecha final − fecha inicial  (+1 si se cuenta el día final)\ndías laborables = días que caen de lunes a viernes",
    },
    examples: [
      { title: "Días entre el 1 de enero y el 31 de diciembre de 2024", body: "2024 es bisiesto, así que la diferencia es de 365 días, o 52 semanas y 1 día. Contando el primer y el último día salen 366 días." },
      { title: "Una fecha 90 días después del 15 de octubre de 2026", body: "Elige Sumar, escribe 90 días y el resultado es el 13 de enero de 2027, que cae en miércoles." },
      { title: "Sumar un mes al 31 de enero", body: "Febrero no tiene día 31, así que el resultado es el último día de febrero: el 28, o el 29 en año bisiesto." },
      { title: "45 días antes del 1 de febrero", body: "Elige Restar, selecciona el 1 de febrero de 2027 y escribe 45 días. El resultado es el 18 de diciembre de 2026, que cae en viernes." },
    ],
    useCases: [
      "Contar los días que faltan para un plazo, un viaje, un examen o una fecha de parto.",
      "Calcular preavisos, periodos de garantía y duraciones de contratos.",
      "Encontrar fechas como «30 días después de la factura» para condiciones de pago.",
      "Estimar los días laborables de un calendario de proyecto.",
    ],
    tips: [
      "Marca «Contar el día final» cuando cuenten tanto el primer como el último día, como en una reserva de hotel.",
      "Resta los festivos del recuento de días laborables para estimar los días hábiles.",
    ],
    faqs: [
      { q: "¿Cuántos días hay entre dos fechas?", a: "Introduce ambas fechas en el modo diferencia. La calculadora resta la fecha inicial a la final y muestra el total de días, además de semanas y días laborables. Activa la opción de contar el día final si ambos extremos cuentan." },
      { q: "¿Tiene en cuenta los años bisiestos?", a: "Sí. Usa el calendario real, así que el 29 de febrero se cuenta siempre que cae dentro del intervalo." },
      { q: "¿Qué pasa al sumar un mes a un día 31?", a: "Si el mes siguiente tiene menos días, el resultado es su último día. Por ejemplo, 31 de enero más un mes es el 28 de febrero, o el 29 en año bisiesto." },
      { q: "¿Se excluyen fines de semana y festivos del recuento de días laborables?", a: "Los fines de semana se excluyen porque solo se cuentan de lunes a viernes. Los festivos no, porque varían según el país, la región y el año." },
      { q: "¿Puedo restar una fecha a otra posterior?", a: "El orden no importa en el modo diferencia. Si la fecha final es anterior a la inicial, la calculadora las intercambia y te lo indica." },
      { q: "¿Qué fecha es 45 días antes del 1 de febrero?", a: "Elige el 1 de febrero como fecha de inicio, selecciona Restar e introduce 45 días. Para el 1 de febrero de 2027 el resultado es el 18 de diciembre de 2026. Los mismos pasos sirven para cualquier fecha y cualquier cantidad de días, semanas, meses o años." },
    ],
  },
};
