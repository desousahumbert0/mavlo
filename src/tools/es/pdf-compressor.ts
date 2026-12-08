import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "comprimir-pdf",
  texts: {
    name: "Comprimir PDF",
    title: "Comprimir PDF: reduce el peso de un PDF en tu navegador",
    metaDescription: "Reduce el tamaño de un PDF con una limpieza sin pérdida o convirtiendo las páginas en imágenes comprimidas. Compara tamaños y descarga. No se sube nada.",
    h1: "Compresor de PDF",
    tagline: "Reduce un PDF en tu dispositivo, con un informe honesto de lo que cambió.",
  },
  keywords: ["comprimir pdf", "reducir tamaño de pdf", "compresor de pdf", "pdf más pequeño", "peso del pdf", "optimizar pdf", "pdf demasiado grande", "pdf escaneado"],
  content: {
    intro: [
      "Un PDF demasiado grande para enviarlo por correo o subirlo es una molestia habitual, y la causa suelen ser las imágenes. Esta herramienta ofrece dos formas de reducir un PDF, explica qué hace cada una con tu documento e informa de los tamaños reales antes y después para que decidas si el resultado vale la pena.",
      "Todo se hace en tu navegador. Tu documento no se sube nunca, lo que importa para contratos, facturas y escaneos de identidad. No se promete ningún tamaño objetivo: cuánto se reduce un archivo depende de lo que contiene, y algunos no se pueden reducir apenas.",
    ],
    howTo: [
      "Suelta un PDF en el recuadro o elige uno desde tu dispositivo.",
      "Elige un método. «Conservar el texto» es una limpieza suave. «Archivo más pequeño» convierte cada página en una imagen, lo que puede reducir mucho los escaneos pero elimina el texto seleccionable.",
      "Con «Archivo más pequeño», elige una resolución y una calidad y pulsa Comprimir.",
      "Compara el tamaño original y el nuevo. Si el archivo nuevo es menor y válido, descárgalo. Si no, la herramienta te lo dice.",
    ],
    howItWorks: {
      paragraphs: [
        "Conservar el texto reescribe la estructura del archivo: vuelve a cargar el documento y lo guarda de nuevo con sus objetos internos empaquetados y comprimidos. Las páginas, el texto, las fuentes, las imágenes y los enlaces no cambian, así que no se pierde nada. El ahorro suele ser pequeño y a veces nulo, porque la mayor parte del peso de un PDF está en sus imágenes.",
        "Archivo más pequeño funciona de otra forma. Dibuja cada página como una imagen a la resolución que elijas, la comprime como JPEG con tu ajuste de calidad y construye un PDF nuevo con esas imágenes. Eso puede reducir mucho un documento escaneado o con muchas fotos, porque se recomprimen las imágenes. El precio es que el texto deja de ser seleccionable y se pierden los enlaces y los formularios.",
        "Tras comprimir, la herramienta vuelve a abrir el archivo nuevo y comprueba que es un PDF válido con el mismo número de páginas. Si el archivo nuevo no es menor que el original, lo dice y conserva el original. Los PDF protegidos con contraseña no se pueden procesar, y los documentos muy grandes usan mucha memoria del navegador.",
      ],
      formula: "reducción % = (tamaño original − tamaño nuevo) ÷ tamaño original × 100\nArchivo más pequeño: cada página → imagen (resolución, calidad) → PDF nuevo",
    },
    examples: [
      { title: "Un contrato escaneado de 20 páginas", body: "Archivo más pequeño a 150 ppp y calidad 70 es un buen primer intento. Los escaneos son sobre todo imágenes, así que aquí el método ayuda más." },
      { title: "Un informe de texto exportado desde un procesador de textos", body: "Conservar el texto suele ahorrar poco. Archivo más pequeño puede hacer el PDF mayor y quita la selección de texto, y la herramienta te avisa cuando ocurre." },
      { title: "Un PDF que supera un poco el límite de subida", body: "Prueba primero Conservar el texto. Si sigue siendo grande, usa Archivo más pequeño y baja la resolución un paso cada vez." },
    ],
    useCases: [
      "Hacer que un documento escaneado quepa en el límite de tamaño de un correo o un portal.",
      "Reducir folletos y presentaciones con muchas fotos.",
      "Limpiar un PDF guardado por una herramienta que escribe archivos poco eficientes.",
      "Comprobar rápido cuánto podría reducirse un documento antes de decidir qué hacer.",
    ],
    tips: [
      "Guarda una copia del original. Archivo más pequeño sustituye el texto por imágenes y no se puede deshacer.",
      "150 ppp es legible para la mayoría de escaneos en pantalla. Usa 200 ppp o más si el texto debe seguir nítido, y 100 ppp o menos cuando lo que importa es el tamaño.",
    ],
    faqs: [
      { q: "¿Se sube mi PDF?", a: "No. El archivo se procesa en tu navegador y nunca sale de tu dispositivo." },
      { q: "¿Pueden garantizar un tamaño objetivo?", a: "No. El resultado depende del contenido. Un escaneo puede reducirse muchísimo, mientras que un documento de texto puede reducirse poco o nada. La herramienta muestra los tamaños reales para que juzgues." },
      { q: "¿Por qué mi PDF ha crecido?", a: "Cuando una página es sobre todo texto, convertirla en imagen necesita más espacio que el texto. En ese caso la herramienta indica que no se logró reducción y no ofrece el archivo mayor." },
      { q: "¿Se podrá seguir seleccionando el texto?", a: "Con Conservar el texto, sí. Con Archivo más pequeño, no: las páginas pasan a ser imágenes, así que el texto no se puede seleccionar, buscar ni copiar, y se pierden los enlaces y los formularios." },
      { q: "¿Por qué se rechazó mi PDF?", a: "El motivo más común es la protección con contraseña. Quita antes la contraseña. Un archivo dañado o que no sea realmente un PDF también se rechaza." },
    ],
  },
};
