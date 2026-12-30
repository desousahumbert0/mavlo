import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "codificador-y-decodificador-base64",
  texts: {
    name: "Codificador y decodificador Base64",
    title: "Codificar y decodificar Base64: texto y archivos con UTF-8",
    metaDescription: "Codifica texto o archivos a Base64 y decodifica Base64 a texto. Maneja UTF-8, emojis, Base64 URL-safe y relleno ausente, con errores claros. En tu navegador.",
    h1: "Codificador y decodificador Base64",
    tagline: "Convierte texto y archivos a Base64 y de vuelta, sin romper acentos ni emojis.",
  },
  keywords: ["base64", "codificar base64", "decodificar base64", "codificar", "decodificar", "base64 a texto", "texto a base64", "base64 url safe", "data url", "atob", "btoa", "utf-8", "archivo a base64"],
  content: {
    intro: [
      "Base64 es una forma de escribir cualquier dato, incluidos texto, imágenes y archivos, usando solo 64 caracteres seguros: letras, dígitos, el signo más y la barra. Se usa en correos, direcciones web, URL de datos y tokens de API siempre que hay que hacer viajar datos binarios por un canal que solo maneja texto plano.",
      "Esta herramienta codifica texto o un archivo a Base64 y decodifica Base64 de vuelta. Trata el texto como UTF-8, de modo que acentos, alfabetos no latinos y emojis sobreviven al viaje de ida y vuelta, que es donde fallan muchas herramientas rápidas de Base64. Todo se ejecuta en tu navegador.",
    ],
    howTo: [
      "Elige Codificar o Decodificar.",
      "Escribe o pega tu texto. Para codificar un archivo, usa el cuadro de archivo y elígelo desde tu dispositivo.",
      "Al codificar, elige el alfabeto URL-safe o quita el relleno si el sistema receptor lo pide.",
      "Copia el resultado o descárgalo. Si los datos decodificados no son texto, descárgalos como archivo.",
    ],
    howItWorks: {
      paragraphs: [
        "Base64 toma los datos de tres en tres bytes y escribe cada grupo de 24 bits como cuatro caracteres, seis bits por carácter. La salida es aproximadamente un tercio mayor que la entrada. Cuando los datos no llenan el último grupo, se añaden uno o dos signos = como relleno. La forma URL-safe sustituye + por - y / por _ para que el texto pueda ir dentro de una dirección web.",
        "El texto debe convertirse en bytes antes de codificarse. Esta herramienta usa UTF-8, la codificación de la web, así que «café» pasa a ser cinco bytes y «😀» cuatro. Funciones antiguas del navegador como btoa solo trabajan con caracteres de un byte y fallan o estropean cualquier otra cosa, por lo que aquí la decodificación también comprueba que el resultado sea UTF-8 válido.",
        "La decodificación es tolerante con la disposición y estricta con el contenido. Los espacios y saltos de línea se ignoran, el relleno ausente se añade, se aceptan los alfabetos estándar y URL-safe, pero no mezclados, y cualquier carácter que no sea de Base64 se señala con su posición.",
        "Base64 representa cada tres bytes de datos como cuatro caracteres de un alfabeto de 64, y por eso el texto codificado es aproximadamente un tercio más largo que el original. El texto se trata como UTF-8 antes de codificar, así que las letras con acentos y los emojis sobreviven a la ida y la vuelta, a diferencia de algunas herramientas que estropean todo lo que sale del ASCII básico. La opción segura para URL cambia dos caracteres y elimina el relleno, para valores que viajan dentro de direcciones web y tokens.",
      ],
      formula: "tamaño codificado ≈ tamaño original × 4 ÷ 3",
    },
    examples: [
      { title: "Codificar «Hello»", body: "Hello pasa a SGVsbG8=. Al decodificar esa cadena se obtiene Hello." },
      { title: "Acentos y emojis", body: "«café 😀» se codifica como Y2Fmw6kg8J+YgA==. Al decodificarlo se obtiene el mismo texto, porque ambos lados usan UTF-8." },
      { title: "Base64 URL-safe", body: "Marca URL-safe para sustituir + y / por - y _, y quita el relleno para usar el resultado dentro de una URL o de un token." },
      { title: "Leer un valor escondido en un token", body: "Pega la sección central de un token web JSON y decodifícala para leer los datos que contiene, como la hora de caducidad, sin enviar el token a ningún servidor." },
    ],
    useCases: [
      "Leer el contenido de un token o de un valor de configuración guardado como Base64.",
      "Incrustar un archivo o una imagen pequeña como URL de datos en HTML, CSS o JSON.",
      "Preparar texto para sistemas que solo aceptan caracteres ASCII.",
      "Comprobar qué contiene realmente una cadena codificada antes de fiarse de ella.",
      "Incrustar una imagen pequeña o una fuente como URI de datos en una hoja de estilos o una plantilla de correo.",
    ],
    tips: [
      "Si al decodificar aparecen caracteres ilegibles, los datos probablemente no son texto, por ejemplo una imagen o un archivo comprimido. Descárgalos como archivo.",
      "Base64 no oculta nada. Trata las contraseñas y claves codificadas como si fueran texto plano.",
      "Si una decodificación falla, busca espacios o saltos de línea copiados con el texto, y prueba el alfabeto seguro para URL si el valor venía de la barra de direcciones.",
    ],
    faqs: [
      { q: "¿Se suben mis datos?", a: "No. La codificación y la decodificación ocurren en tu navegador y no se envía nada a un servidor." },
      { q: "¿Por qué Base64 hace los datos más grandes?", a: "Cada 3 bytes pasan a ser 4 caracteres, así que el resultado es aproximadamente un 33 % mayor que el original, más un poco de relleno." },
      { q: "¿Maneja bien UTF-8 y emojis?", a: "Sí. El texto se convierte a bytes UTF-8 antes de codificar y se decodifica de forma estricta desde UTF-8 después, así que se conservan acentos, otros alfabetos y emojis." },
      { q: "¿Qué es Base64 URL-safe?", a: "Una variante que usa - y _ en lugar de + y /, para que el texto no necesite escaparse dentro de una dirección web. A menudo omite también el relleno =. El decodificador acepta ambas formas." },
      { q: "¿Es Base64 una forma de proteger información?", a: "No. Es una codificación reversible que cualquiera puede deshacer. No la uses para proteger contraseñas ni datos privados." },
      { q: "¿Base64 es una forma de cifrado?", a: "No. Base64 es solo una codificación: cualquiera puede decodificarla al instante y no protege nada. Existe para transportar datos binarios con seguridad por sistemas que solo manejan texto, nunca para guardar secretos." },
    ],
  },
};
