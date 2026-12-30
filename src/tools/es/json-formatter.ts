import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "formateador-de-json",
  texts: {
    name: "Formateador y validador de JSON",
    title: "Formateador y validador de JSON: embellece, minifica y corrige",
    metaDescription: "Formatea, minifica y valida JSON en tu navegador. Errores claros con línea y columna, orden opcional de claves, copia y descarga. Tus datos no se suben.",
    h1: "Formateador y validador de JSON",
    tagline: "Embellece, minifica y comprueba JSON, con los errores explicados en lenguaje claro.",
  },
  keywords: ["json", "formateador json", "validador json", "embellecer json", "minificar json", "dar formato a json", "validar json", "visor json", "respuesta de api", "analizador json"],
  content: {
    intro: [
      "JSON es el formato que usan la mayoría de servicios web para intercambiar datos, y no perdona: una sola comilla que falta o una coma de más invalidan todo el documento. Esta herramienta comprueba tu JSON mientras escribes, te dice exactamente dónde falla y te deja formatearlo con sangría o comprimirlo en una sola línea.",
      "Todo se procesa en tu navegador. El texto que pegas, que puede incluir respuestas de API, archivos de configuración o tokens, nunca se sube ni se guarda.",
    ],
    howTo: [
      "Pega o escribe tu JSON en el cuadro de entrada. Se comprueba al instante.",
      "Si no es válido, lee el mensaje bajo el cuadro. Nombra el problema y la línea y columna, y el botón de al lado salta a ese punto.",
      "Elige Formatear para aplicar sangría al documento (2 espacios, 4 espacios o tabuladores) o Minificar para quitar todo el espacio innecesario. Marca «Ordenar claves» para ordenarlas de la A a la Z.",
      "Copia el resultado o descárgalo como archivo .json.",
    ],
    howItWorks: {
      paragraphs: [
        "La herramienta usa su propio analizador estricto que sigue el estándar JSON (RFC 8259). Eso significa solo cadenas y nombres de propiedad entre comillas dobles, sin comentarios, sin comas finales, sin comillas simples y sin palabras sueltas salvo true, false y null. Cuando algo incumple esas reglas, el mensaje explica qué esperaba el analizador.",
        "Formatear no pasa por el paso habitual de analizar y reescribir. El analizador conserva el texto original de cada número y cada cadena, de modo que los valores nunca se alteran: un identificador largo como 12345678901234567890 queda exactamente como se escribió en lugar de redondearse, y 1.10 no pasa a 1.1. Solo cambia el espacio en blanco.",
        "Algunos productores escriben la misma clave dos veces en un objeto. El estándar no lo prohíbe, pero la mayoría de lectores conservan solo el último valor, por lo que la herramienta te avisa cuando lo detecta.",
        "El formateador analiza el JSON de forma estricta, así que un documento que se formatea bien también es válido, y uno que falla informa de la posición del problema en lugar de adivinar. Formatear solo cambia los espacios en blanco: el orden de las claves, los números y las cadenas quedan exactamente igual, y minificar vuelve a quitar los espacios sin tocar los datos. Los documentos grandes se manejan en tu navegador, así que las respuestas de API con tokens o datos personales nunca se envían a un servidor para ponerlas en orden.",
      ],
      formula: "minificar = quitar el espacio en blanco fuera de las cadenas",
    },
    examples: [
      { title: "Una coma final en un objeto", body: "{\"nombre\": \"Ana\", \"edad\": 30,} se marca como no válido con la nota de que no se permite una coma final. Quita la coma antes de la llave de cierre y pasa a ser válido." },
      { title: "Comillas simples copiadas de JavaScript", body: "{'nombre': 'Ana'} no es JSON. El mensaje señala que las cadenas y los nombres de propiedad necesitan comillas dobles." },
      { title: "Minificar antes de enviar", body: "Una configuración formateada de varios cientos de líneas puede minificarse en una sola línea para pegarla en el cuerpo de una petición o en una variable de entorno." },
      { title: "Encontrar la coma que falta", body: "Pega un archivo de configuración que una aplicación se niega a cargar: el formateador señala la línea exacta, y el resultado bien indentado hace que la coma sobrante se vea enseguida." },
    ],
    useCases: [
      "Leer una respuesta de API que llega en una sola línea continua.",
      "Encontrar la línea exacta de un error de sintaxis en un archivo de configuración.",
      "Minificar JSON antes de guardarlo o enviarlo.",
      "Ordenar las claves para comparar dos documentos más fácilmente a simple vista.",
      "Dar formato legible a la respuesta de una API que llega en una sola línea para leer su estructura y encontrar un campo.",
    ],
    tips: [
      "Los comentarios, las comas finales y las comillas simples son habituales en objetos de JavaScript y en archivos como tsconfig.json, pero no son JSON válido. Quítalos antes de usar el texto como JSON.",
      "Si tu texto empieza con un carácter suelto, como una marca de orden de bytes, la herramienta lo ignora por ti.",
      "Si una aplicación rechaza un JSON que aquí se formatea bien, busca comentarios o comas finales en el original: ambos son habituales en archivos editados a mano y ninguno es JSON legal.",
    ],
    faqs: [
      { q: "¿Se envía mi JSON a un servidor?", a: "No. El análisis y el formateo ocurren en tu navegador y el texto nunca sale de tu dispositivo." },
      { q: "¿Qué acepta este validador como JSON válido?", a: "Sigue el estándar JSON de forma estricta: un solo valor, cadenas y nombres entre comillas dobles, sin comentarios ni comas finales, números sin ceros a la izquierda y solo las secuencias de escape que el estándar permite." },
      { q: "¿Por qué mi JSON no es válido si funciona en mi código?", a: "JavaScript permite comillas simples, claves sin comillas, comentarios y comas finales en los literales de objeto. JSON no, así que un literal que funciona puede ser JSON no válido." },
      { q: "¿Formatear cambiará mis números?", a: "No. Los números y las cadenas se copian exactamente como se escribieron. Solo cambia el espacio entre valores y, si eliges ordenar, el orden de las claves." },
      { q: "¿Por qué dice que mi JSON no es válido si se ve bien?", a: "Los culpables habituales son las comas finales tras el último elemento, las comillas simples en lugar de dobles, los comentarios o las claves sin comillas. La posición del error que indica la herramienta es donde falló el análisis, que normalmente está en el error real o justo después." },
    ],
  },
};
