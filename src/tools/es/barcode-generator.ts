import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "generador-de-codigos-de-barras",
  texts: {
    name: "Generador de códigos de barras",
    title: "Generador de códigos de barras: EAN-13 y Code 128",
    metaDescription:
      "Crea códigos de barras gratis en tu navegador: Code 128, EAN-13, Code 39 y UPC con dígito de control automático. Descarga en PNG o SVG. Sin subidas.",
    h1: "Generador de códigos de barras",
    tagline: "Códigos Code 128, EAN-13, Code 39 y UPC con el dígito de control correcto, listos para descargar.",
  },
  keywords: [
    "generador de códigos de barras",
    "crear código de barras",
    "hacer un código de barras",
    "generador ean-13",
    "generador code 128",
    "generador upc",
    "código de barras gratis",
    "descargar código de barras png",
  ],
  content: {
    quickAnswer:
      "Para crear un código de barras, elige el formato (Code 128 para texto general, EAN-13 o UPC para productos de tienda, Code 39 para industria), escribe el valor y descarga el código en PNG o SVG. En EAN-13 puedes escribir 12 dígitos y el dígito de control se calcula y se añade solo; en UPC escribe 11 dígitos. El código se dibuja en tu navegador y el PNG se genera al triple del tamaño en pantalla para que salga nítido al imprimir.",
    intro: [
      "Este generador crea los cuatro formatos que cubren casi cualquier trabajo diario: Code 128 para etiquetas, entradas y control interno, EAN-13 para productos vendidos en casi todo el mundo, UPC para productos vendidos en Estados Unidos y Canadá, y Code 39 para industria, logística y bibliotecas. Elige un formato, escribe el valor y el código se actualiza mientras escribes, con controles de tamaño y color para etiquetas y documentos.",
      "El detalle que separa un código que funciona de un dibujo de código es el dígito de control. EAN-13 y UPC terminan en un dígito calculado desde todos los demás, y los lectores rechazan los códigos donde ese dígito falla. Aquí puedes escribir la forma corta (12 dígitos en EAN-13, 11 en UPC) y el dígito correcto se calcula y se añade de forma automática; si escribes el código completo, el dígito se comprueba y se te avisa cuando no coincide.",
    ],
    howTo: [
      "Elige el formato del código: Code 128, EAN-13, Code 39 o UPC, según dónde se vaya a leer.",
      "Escribe el texto o número a codificar. En EAN-13 escribe 12 dígitos (el de control se añade) o el código entero de 13; en UPC escribe 11 o el entero de 12.",
      "Ajusta el grosor de las barras, la altura y los colores si el código va sobre una etiqueta o un fondo de color.",
      "Descarga el código en PNG para documentos e impresión, o en SVG para programas de diseño y escalado sin límites.",
    ],
    howItWorks: {
      paragraphs: [
        "Cada formato codifica los caracteres como patrones de barras y espacios anchos y estrechos, con marcas de inicio y fin para que un lector pueda leer en ambas direcciones. Code 128 mete letras, números y símbolos en poco espacio y añade su propia suma de control interna. Code 39 codifica letras mayúsculas, números y algunos símbolos con un patrón más simple y tolerante. EAN-13 y UPC son formatos solo de números para tiendas: los primeros dígitos señalan el país o el sistema de numeración, el bloque siguiente señala la empresa, después va el producto y el último dígito es el de control.",
        "El dígito de control se calcula con una suma ponderada: en EAN-13, los dígitos en posición impar cuentan una vez y los de posición par cuentan tres veces; el dígito de control es lo que falta para que el total sea múltiplo de diez. UPC usa la misma idea con los pesos cambiados. Este generador hace esa cuenta por ti y valida los códigos completos, por eso un código creado aquí se lee en caja en lugar de dar error.",
        "Las descargas salen de la misma descripción vectorial que la vista previa. El SVG es el código en vector real y escala a cualquier tamaño sin perder nitidez, ideal para envases y programas de diseño. El PNG se genera al triple del tamaño en pantalla, resolución de sobra para etiquetas, documentos e impresión de oficina.",
      ],
      formula: "Dígito EAN-13: (10 − (suma de dígitos con pesos 1,3,1,3… módulo 10)) módulo 10\nDígito UPC: (10 − (suma de dígitos con pesos 3,1,3,1… módulo 10)) módulo 10",
    },
    examples: [
      { title: "Un EAN-13 para un producto que vendes", body: "Tu prefijo de empresa de GS1 más tu número de producto forman los primeros 12 dígitos. Escríbelos, el generador añade el dígito de control y el código resultante es el que va a la imprenta de etiquetas." },
      { title: "Etiquetas Code 128 para cajas de almacén", body: "Codifica tu referencia interna, como CAJA-2026-014, en Code 128. Acepta letras, números y símbolos mezclados y queda compacto incluso con referencias largas." },
      { title: "Code 39 para etiquetas de equipos", body: "Los equipos de mantenimiento e informática etiquetan aparatos en Code 39 porque casi cualquier lector y muchas impresoras de etiquetas lo admiten de serie, incluso con sus fuentes internas." },
      { title: "Un UPC para una tienda de Norteamérica", body: "Las tiendas en línea de Estados Unidos y Canadá piden un UPC. Escribe los 11 dígitos de tu número asignado y descarga el código completo de 12 dígitos en SVG para el diseño del envase." },
    ],
    useCases: [
      "Crear códigos de tienda para productos, con el dígito de control calculado bien.",
      "Imprimir etiquetas de almacén, inventario y equipos en Code 128 o Code 39.",
      "Añadir códigos a facturas, entradas, tarjetas de socio y pases de evento.",
      "Producir la imagen de un código para bocetos de envase y fichas de tienda en línea.",
      "Comprobar que un código se lee bien antes de encargar una tirada grande.",
    ],
    tips: [
      "Deja una zona libre: los lectores necesitan espacio claro alrededor del código, al menos el ancho de varias barras a cada lado. El generador añade un margen; no lo recortes.",
      "Barras negras sobre blanco dan las lecturas más fiables. Los códigos de color pueden funcionar, pero evita barras rojas (invisibles para muchos láseres de lector) y combinaciones de poco contraste.",
      "Para productos en venta, EAN-13 y UPC necesitan un prefijo de empresa asignado de verdad por GS1; un número inventado chocará con el producto de otra empresa.",
    ],
    faqs: [
      { q: "¿Qué formato de código elijo?", a: "Para productos de tienda, EAN-13 (casi todo el mundo) o UPC (Estados Unidos y Canadá), con un número asignado a través de GS1. Para etiquetas, entradas, almacén y uso interno, Code 128 es el más flexible. Code 39 es la opción simple y muy extendida para industria y etiquetas de equipos." },
      { q: "¿Cómo funciona el dígito de control?", a: "EAN-13 y UPC terminan en un dígito calculado desde todos los anteriores con una suma ponderada, para que los lectores detecten errores de lectura. Escribe 12 dígitos en EAN-13 u 11 en UPC y el generador lo añade; escribe el código completo y se comprueba por ti." },
      { q: "¿Puedo vender productos con un código creado aquí?", a: "La imagen del código es correcta, pero el número de dentro tiene que ser tuyo: los códigos de tienda codifican un prefijo de empresa asignado por GS1, la organización que mantiene los números únicos en el mundo. Inventar un número arriesga duplicar el código de otro producto." },
      { q: "¿Descargo PNG o SVG?", a: "SVG para diseño, envases y cualquier cosa que se vaya a escalar o imprimir de forma profesional, porque es vector real. PNG para documentos, páginas web e impresión de oficina; se genera al triple del tamaño en pantalla para que quede nítido." },
      { q: "¿El código se lee desde una pantalla o un papel?", a: "Sí, si se muestra con tamaño suficiente y sin deformarlo. Imprímelo al tamaño generado o mayor, conserva el margen blanco de alrededor y pruébalo con una aplicación de códigos del móvil antes de una tirada grande." },
      { q: "¿El valor que codifico se envía a algún sitio?", a: "No. El código lo genera una librería que corre en tu propio navegador. Los números de producto y las referencias internas nunca salen de tu dispositivo." },
    ],
  },
};
