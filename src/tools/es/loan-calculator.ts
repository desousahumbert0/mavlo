import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "calculadora-de-prestamos",
  texts: {
    name: "Calculadora de préstamos",
    title: "Calculadora de préstamos: cuota mensual y tabla de amortización",
    metaDescription: "Calcula la cuota mensual, los intereses totales y la tabla de amortización de un préstamo a tipo fijo. Prueba pagos extra y descarga el cuadro en CSV.",
    h1: "Calculadora de préstamos",
    tagline: "Mira tu cuota mensual, los intereses totales y un cuadro de pagos mes a mes.",
  },
  keywords: ["calculadora de prestamos", "calculadora de cuota", "cuota mensual", "tabla de amortizacion", "calculadora hipoteca", "intereses prestamo", "prestamo coche", "prestamo personal", "amortizacion anticipada", "cuadro de amortizacion"],
  content: {
    intro: [
        "Una calculadora de préstamos responde a lo que te preguntas antes de pedir dinero: cuánto pagaré cada mes, cuánto de eso son intereses y cuándo habré terminado de pagar. Introduce el importe, el tipo de interés anual y el plazo, y esta herramienta muestra la cuota mensual, los intereses totales, el total que devolverás y un cuadro de amortización completo con una fila por mes.",
        "También puedes añadir un pago extra cada mes para ver cuántos intereses ahorrarías y cuántos meses antes terminaría el préstamo. Todo el cálculo se hace en tu navegador; las cifras que escribes no se envían ni se guardan.",
      ],
      howTo: [
        "Escribe el importe del préstamo y el tipo de interés anual en porcentaje.",
        "Introduce el plazo en años, más meses si hace falta, y elige un símbolo de moneda.",
        "Lee la cuota mensual, los intereses totales y el total devuelto. Añade un pago extra mensual opcional para comparar.",
        "Recorre el cuadro de amortización, muestra todos los meses o descárgalo en CSV para una hoja de cálculo.",
      ],
      howItWorks: {
        paragraphs: [
        "La herramienta usa la fórmula estándar de amortización a tipo fijo que usan la mayoría de los bancos en hipotecas y préstamos personales: cuota = P × r ÷ (1 − (1 + r)^−n), donde P es el importe, r el tipo mensual (el anual dividido entre 12) y n el número de cuotas mensuales. Con tipo cero la cuota es simplemente el importe dividido entre los meses.",
        "Cada mes el interés es el saldo pendiente multiplicado por el tipo mensual, y el resto de la cuota reduce el saldo. Por eso las primeras cuotas son sobre todo intereses y las últimas sobre todo capital. Los importes se redondean a céntimos cada mes, como hacen los prestamistas, y la última cuota se ajusta para que el saldo termine exactamente en cero.",
        "Un pago extra mensual va directamente al capital, lo que reduce el saldo más rápido, así que se acumulan menos intereses y el préstamo termina antes. Es una estimación para un tipo fijo con cuotas iguales. No incluye comisiones, seguros, impuestos ni tipos variables o promocionales, y usa el tipo nominal en lugar de la TAE, por lo que las cifras oficiales de tu entidad pueden diferir un poco.",
          "La cuota mensual se calcula con la fórmula estándar de amortización, que reparte el préstamo para que cada cuota sea igual mientras la deuda baja. Las primeras cuotas son casi todo intereses, porque los intereses se cobran sobre todo lo que aún debes; las últimas son casi todo capital. La cifra de intereses totales es el coste honesto del préstamo, y crece rápido con el plazo: estirar un préstamo a más años reduce la cuota mensual pero puede añadir una cantidad grande de intereses extra.",
        ],
        formula: "cuota = P × r ÷ (1 − (1 + r)^−n)\nr = tipo anual ÷ 12, n = número de meses",
      },
      examples: [
        { title: "200.000 al 5 % a 30 años", body: "La cuota mensual es de unos 1.073,64. En 360 meses devuelves unos 386.500, de los que aproximadamente 186.500 son intereses." },
        { title: "15.000 al 7 % a 5 años", body: "La cuota es de unos 297,02 al mes y los intereses totales rondan los 2.821 en 60 meses." },
        { title: "Añadir 100 al mes a un préstamo de 10.000 al 6 % a 5 años", body: "El pago extra recorta el plazo casi dos años, de 60 a unos 38 meses, y ahorra aproximadamente 600 en intereses frente a pagar solo la cuota normal." },
        { title: "Cinco años o siete para el mismo coche", body: "Pedir 15.000 al 6 %: a cinco años la cuota mensual es mayor, pero los intereses totales son mucho menores que a siete, y la tabla de amortización muestra ambos efectos con claridad." },
      ],
      useCases: [
        "Comparar ofertas de distintas entidades por cuota mensual e intereses totales.",
        "Comprobar cuánto tardará de verdad un préstamo de coche o personal.",
        "Ver cómo los pagos extra acortan una hipoteca y ahorran intereses.",
        "Exportar un cuadro de pagos a una hoja de cálculo para tu presupuesto.",
        "Comprobar qué cuota mensual supondría una cantidad y un plazo dados antes de visitar un concesionario o un banco.",
      ],
      tips: [
        "Compara préstamos por intereses totales, no solo por la cuota: un plazo más largo baja la cuota pero sube el coste total.",
        "Prueba primero un pago extra pequeño; incluso una cantidad modesta puede quitar meses a un préstamo largo.",
        "Compara los préstamos por el total que devuelves, no solo por la cuota mensual; una cuota menor a menudo significa simplemente un préstamo más largo y más caro.",
      ],
      faqs: [
        { q: "¿Es precisa esta calculadora para una hipoteca?", a: "Es precisa para préstamos a tipo fijo con cuotas mensuales iguales. Las hipotecas con tipo variable, comisiones, seguros o impuestos diferirán, así que úsala como estimación y consulta con tu entidad." },
        { q: "¿Qué es un cuadro de amortización?", a: "Es una tabla que muestra, en cada pago, cuánto va a intereses, cuánto reduce la deuda y qué saldo queda." },
        { q: "¿Ahorran dinero de verdad los pagos extra?", a: "Sí. Cada cantidad extra va al capital, así que los intereses futuros se calculan sobre un saldo menor. Comprueba que tu entidad permite amortizar antes sin penalización." },
        { q: "¿Puedo poner un tipo de interés de cero?", a: "Sí. Con 0 % la cuota es el importe dividido entre el número de meses y los intereses son cero." },
        { q: "¿Se envían mis datos a algún sitio?", a: "No. Todos los números se calculan en tu navegador y no se guarda ni se sube nada." },
        { q: "¿La cuota incluye seguros o comisiones?", a: "No. La calculadora muestra la cuota para la cantidad, el tipo de interés y el plazo que introduces. Las comisiones de apertura, los seguros y las penalizaciones por cancelación anticipada los fija la entidad y van aparte, así que súmalos cuando compares ofertas reales." },
      ],
  },
};
