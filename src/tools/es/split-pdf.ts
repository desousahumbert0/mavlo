import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "dividir-pdf",
  texts: {
    name: "Dividir PDF",
    title: "Dividir PDF: extrae páginas o divide por intervalos, gratis",
    metaDescription: "Extrae páginas de un PDF, divídelo por intervalos o en páginas sueltas y descarga PDF válidos o un ZIP. Se conserva el orden. Sin subir nada.",
    h1: "Dividir PDF",
    tagline: "Saca las páginas que necesitas o corta un PDF en varios archivos.",
  },
  keywords: ["dividir pdf", "extraer páginas", "separar pdf", "partir pdf", "cortar pdf", "quitar páginas", "páginas de pdf", "intervalo de páginas"],
  content: {
    intro: [
      "A veces solo necesitas unas pocas páginas de un PDF largo: la página de firma de un contrato, un capítulo de un informe o una factura suelta de un paquete mensual. Esta herramienta extrae las páginas que eliges en un PDF nuevo, o corta un documento en varios archivos, de la forma que te convenga.",
      "Funciona en tu navegador, así que tu documento no se sube nunca. El archivo original no cambia y cada resultado se comprueba como PDF válido antes de que puedas descargarlo.",
    ],
    howTo: [
      "Suelta un PDF en el recuadro. Se muestra su número de páginas.",
      "Elige qué hacer: extraer páginas en un archivo, dividir por intervalos, dividir cada varias páginas o dividir en páginas sueltas.",
      "Para los intervalos, escribe las páginas, por ejemplo 1-3, 5, 8-fin. Usa «fin» para la última página.",
      "Pulsa Dividir y descarga cada archivo o todos en un ZIP.",
    ],
    howItWorks: {
      paragraphs: [
        "La herramienta lee el PDF, copia las páginas que pides a un documento nuevo y lo guarda. Las páginas se copian tal cual, así que el texto sigue siendo seleccionable y las imágenes conservan su calidad. Las páginas salen en el orden en que las escribes: pedir «5, 1-2» da primero la página 5 y después las páginas 1 y 2.",
        "Hay cuatro formas de dividir. Extraer páginas crea un PDF con las páginas que indicas. Dividir por intervalos crea un archivo por cada intervalo, así que «1-3, 4-6, 7-fin» da tres archivos. Cada N páginas corta el documento en partes iguales de N páginas, con una última parte más corta si hace falta. Cada página por separado crea un archivo por página.",
        "Copiar páginas conserva su contenido pero no las funciones que pertenecen al documento entero. Los marcadores, el índice y los datos de formulario ligados al documento no se trasladan, y un enlace que apunte a una página que ya no está en el archivo no funcionará. Los PDF protegidos con contraseña no se pueden procesar.",
      ],
      formula: "1-3, 5, 8-fin → páginas 1, 2, 3, 5, 8 … última, en ese orden",
    },
    examples: [
      { title: "Solo la página de firma de un contrato de 40 páginas", body: "Elige Extraer páginas y escribe 40. Obtienes un PDF de una página con la última del documento." },
      { title: "Un informe dividido por capítulos", body: "Elige Dividir por intervalos y escribe 1-12, 13-30, 31-fin para obtener un archivo por capítulo." },
      { title: "Un escaneo de muchas cartas de una página", body: "Elige Cada página por separado y descárgalas todas en un ZIP." },
    ],
    useCases: [
      "Enviar solo las páginas relevantes de un documento grande.",
      "Separar un escaneo combinado en documentos individuales.",
      "Dividir un archivo largo para cumplir un límite de tamaño de subida.",
      "Sacar una página para firmarla o adjuntarla a otro documento.",
    ],
    tips: [
      "Para quitar páginas, extrae las que quieres conservar, por ejemplo 1-4, 7-fin para eliminar las páginas 5 y 6.",
      "Usa después Unir PDF para volver a juntar piezas de distintos archivos en un orden nuevo.",
    ],
    faqs: [
      { q: "¿Se sube mi PDF?", a: "No. El documento se divide en tu navegador y nunca sale de tu dispositivo." },
      { q: "¿Se conserva el orden de las páginas?", a: "Sí. Las páginas aparecen en el orden en que las escribes. Un intervalo como 3-5 mantiene su orden natural." },
      { q: "¿Cómo escribo los intervalos de páginas?", a: "Separa los elementos con comas. Usa un guion para un intervalo y la palabra fin para la última página, por ejemplo 1-3, 7, 10-fin." },
      { q: "¿Cambiará la calidad o el texto?", a: "No. Las páginas se copian sin convertirse ni recomprimirse, así que el texto, las imágenes y el diseño quedan como están." },
      { q: "¿Por qué no puedo abrir mi PDF?", a: "El motivo más común es la protección con contraseña. Quita antes la contraseña. Un archivo dañado o que no sea realmente un PDF también se rechaza." },
    ],
  },
};
