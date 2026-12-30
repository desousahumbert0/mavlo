import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-mayusculas-y-minusculas",
  texts: {
    name: "Mayúsculas y minúsculas",
    title: "Convertir mayúsculas y minúsculas: Title Case, camelCase y más",
    metaDescription: "Convierte texto a mayúsculas, minúsculas, Title Case, frase, camelCase, PascalCase, kebab-case y snake_case al instante. Copia cualquier resultado con un clic.",
    h1: "Conversor de mayúsculas y minúsculas",
    tagline: "Cambia las mayúsculas de cualquier texto a ocho formatos a la vez, en directo mientras escribes.",
  },
  keywords: ["mayúsculas", "minúsculas", "title case", "capitalizar", "camelcase", "pascalcase", "kebab case", "snake case", "convertir texto", "cambiar mayúsculas", "slug"],
  content: {
    intro: [
      "Este conversor cambia las mayúsculas y minúsculas de cualquier texto a ocho formatos habituales a la vez: MAYÚSCULAS, minúsculas, Title Case, Sentence case (frase), camelCase, PascalCase, kebab-case y snake_case. Pega o escribe tu texto una vez y cada resultado se actualiza mientras escribes, con su propio botón de copiar.",
      "Quienes escriben lo usan para corregir un titular tecleado en mayúsculas u ordenar un ensayo, y quienes programan para convertir una frase en el nombre de una variable, una clase CSS o una URL amigable. Todo se ejecuta en tu navegador, así que el texto que pegas nunca se sube.",
    ],
    howTo: [
      "Escribe o pega tu texto en el cuadro.",
      "Mira los resultados. Cada formato tiene su propia tarjeta y se actualiza al instante.",
      "Pulsa Copiar en la tarjeta que quieras. El texto convertido va a tu portapapeles.",
      "Edita el texto original para probar otra cosa. Usa Borrar para empezar de nuevo.",
    ],
    howItWorks: {
      paragraphs: [
        "MAYÚSCULAS y minúsculas cambian cada letra y funcionan también con alfabetos acentuados y no latinos. Title Case pone en mayúscula cada palabra salvo las palabras cortas como a, an, the, of, in y or en medio del texto, la convención de la mayoría de las guías de estilo en inglés. Ten en cuenta que esta regla está pensada para el inglés.",
        "Los formatos de programación primero separan el texto en palabras. El separador reconoce espacios, signos de puntuación, guiones bajos y guiones, y también divide camelCase y PascalCase, de modo que «XMLHttpRequest» se convierte en XML, Http y Request. Después las palabras se unen según el formato: camelCase empieza en minúscula, PascalCase con mayúscula, kebab-case las une con guiones y snake_case con guiones bajos.",
        "La puntuación y los símbolos se eliminan en los formatos de programación porque no son válidos en la mayoría de los identificadores. Los números se conservan como parte de las palabras.",
        "El conversor trabaja sobre el texto carácter a carácter en tu navegador, así que es instantáneo incluso con un capítulo entero de un libro. El formato de frase y el formato de título no son lo mismo: el de frase solo pone en mayúscula la primera letra de cada frase, mientras que el de título pone en mayúscula las palabras principales de un encabezado. El botón de copiar pone el resultado en tu portapapeles exactamente como se muestra, sin formato pegado, así que se pega limpio en cualquier aplicación.",
      ],
      formula: "camelCase: holaMundoGrande · PascalCase: HolaMundoGrande\nkebab-case: hola-mundo-grande · snake_case: hola_mundo_grande",
    },
    examples: [
      { title: "Un titular escrito en mayúsculas", body: "«BREAKING NEWS: THE QUICK BROWN FOX» pasa a «Breaking News: The Quick Brown Fox» en Title Case." },
      { title: "Una frase convertida en nombre de variable", body: "«imagen de perfil de usuario» da imagenDePerfilDeUsuario en camelCase e ImagenDePerfilDeUsuario en PascalCase." },
      { title: "Un título de página convertido en URL amigable", body: "«Diez consejos para dormir mejor» pasa a diez-consejos-para-dormir-mejor en kebab-case." },
      { title: "Arreglar un párrafo escrito con el bloqueo de mayúsculas puesto", body: "Pega el párrafo A GRITOS, elige formato de frase, y recupera un texto normal sin reescribir ni una palabra." },
    ],
    useCases: [
      "Arreglar texto escrito con el bloqueo de mayúsculas activado o copiado en el formato equivocado.",
      "Dar formato coherente a titulares, títulos y encabezados.",
      "Nombrar variables, funciones, clases, clases CSS y archivos en código.",
      "Crear URL amigables e identificadores limpios a partir de frases normales.",
      "Pasar una lista de nombres de productos a un formato de título uniforme para un catálogo o un menú.",
    ],
    tips: [
      "Title Case sigue las reglas generales de las guías de estilo en inglés. Los nombres de marca como iPhone o eBay pueden necesitar un retoque manual.",
      "Para una URL amigable usa kebab-case y quita antes los acentos si tu web no los admite.",
      "Los estilos de título varían: esta herramienta pone en mayúscula la primera y la última palabra y las principales entre medias, lo que va bien en titulares. Revisa después nombres y siglas, porque se pasan a minúscula como todo lo demás.",
    ],
    faqs: [
      { q: "¿Qué diferencia hay entre camelCase y PascalCase?", a: "Ambos unen las palabras sin separadores y ponen en mayúscula cada palabra nueva. camelCase empieza con minúscula (nombreUsuario) y PascalCase con mayúscula (NombreUsuario)." },
      { q: "¿Cómo trata Title Case las palabras cortas?", a: "Palabras cortas inglesas como a, an, and, of, in, on, or, the y to quedan en minúscula en medio de un título, pero se ponen en mayúscula al principio, al final o después de dos puntos o un punto." },
      { q: "¿Funciona con letras acentuadas y otros alfabetos?", a: "Sí. Los cambios de mayúsculas usan reglas Unicode, así que letras como é, ñ y ü funcionan, igual que el griego y el cirílico. Los alfabetos sin mayúsculas y minúsculas, como el chino, no cambian." },
      { q: "¿Se sube o se guarda mi texto?", a: "No. La conversión ocurre en tu navegador y el texto desaparece en cuanto cierras o recargas la página." },
      { q: "¿Por qué se quitan los signos de puntuación en camelCase y kebab-case?", a: "Esos formatos se usan para nombres en código y direcciones web, donde normalmente no se permite la puntuación. Solo se conservan letras y números." },
      { q: "¿Por qué mis siglas y nombres pasaron a minúscula?", a: "La conversión trata todas las palabras por igual, así que NASA se convierte en Nasa en formato de título. La herramienta no puede saber qué palabras son nombres o siglas, así que da una lectura rápida al resultado y restaura las que importen." },
    ],
  },
};
