import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "unir-pdf",
  texts: {
    name: "Unir PDF",
    title: "Unir PDF: combina archivos PDF en uno, gratis y privado",
    metaDescription: "Combina varios archivos PDF en un solo documento. Reordénalos, mira las páginas y descarga el PDF unido. Se ejecuta en tu navegador, sin subir nada.",
    h1: "Unir archivos PDF",
    tagline: "Combina PDF en un solo documento, en el orden que elijas. No se sube nada.",
  },
  keywords: ["pdf", "unir", "combinar", "juntar", "fusionar", "unir pdf", "combinar pdf", "documentos", "archivos"],
  content: {
    intro: [
      "Unir PDF es una de las tareas con documentos más habituales: un contrato firmado y sus anexos, un escaneo y su portada, o facturas reunidas en un solo archivo para la gestoría. Esta herramienta combina cualquier número de archivos PDF en un documento, conservando cada página tal cual, en el orden que elijas.",
      "La mayoría de unidores online te obligan a subir tus documentos a un servidor. Este no. La unión se hace dentro de tu navegador, así que contratos, escaneos de documentos de identidad y estados financieros nunca salen de tu dispositivo, y ningún servidor impone un límite de tamaño de archivo.",
    ],
    howTo: [
      "Suelta dos o más archivos PDF en el recuadro o elígelos desde tu dispositivo.",
      "Usa los botones de subir y bajar para poner los archivos en el orden en que deben aparecer. Quita los que hayas añadido por error.",
      "Revisa las páginas y el tamaño de cada archivo, y el total al final.",
      "Pulsa Unir PDF y descarga el documento combinado.",
    ],
    howItWorks: {
      paragraphs: [
        "Un archivo PDF es un contenedor estructurado de páginas, fuentes, imágenes y metadatos. El unidor lee cada documento de origen, copia sus páginas a un documento nuevo y guarda el resultado como un único PDF. Las páginas se copian tal cual, así que el texto sigue siendo seleccionable y buscable, y los gráficos vectoriales y las imágenes conservan su calidad.",
        "Los PDF protegidos con contraseña no se pueden leer sin ella, por lo que se rechazan con un mensaje claro. Quita la protección en el programa que los creó y añádelos de nuevo. Los campos de formulario y los enlaces suelen sobrevivir, pero los marcadores y las funciones del documento, como los índices de los archivos de origen, pueden no conservarse.",
        "El documento unido se construye en memoria en tu dispositivo. Con archivos muy grandes, como cientos de megabytes en total, un móvil antiguo puede quedarse sin memoria. En ese caso, une en grupos más pequeños y luego une los resultados.",
        "El orden que fijes es el orden del documento final, y los números de página impresos en las propias páginas no cambian: si tus páginas llevan números impresos, ordena los archivos para que esos números vayan en secuencia. Unir también aplana la frontera entre documentos, así que comprueba al final que el total de páginas coincide con la suma de las partes, y hojea las uniones entre archivos, donde un anexo mal colocado se detecta más fácil.",
      ],
      formula: "unido.pdf = páginas(archivo 1) + páginas(archivo 2) + … + páginas(archivo n)",
    },
    examples: [
      { title: "Un contrato con sus anexos", body: "Añade el contrato y los tres anexos, pon los anexos por orden debajo del contrato y únelos en un archivo para enviar por correo." },
      { title: "Páginas escaneadas en archivos separados", body: "Añade cada escaneo, ordénalos por número de página y únelos en un PDF para subirlo a un portal." },
      { title: "Facturas mensuales para la gestoría", body: "Añade doce PDF de facturas, ordénalos por mes y únelos en un documento de fin de año." },
      { title: "Un paquete de solicitud de visado", body: "Combina el escaneo del pasaporte, los extractos bancarios, la carta de la empresa y el formulario completado, en el orden en que los pide la lista de verificación, en un solo PDF listo para subir." },
    ],
    useCases: [
      "Combinar un contrato, sus anexos y las páginas de firma en un solo archivo.",
      "Reunir páginas escaneadas, formularios y documentos justificativos para una solicitud.",
      "Juntar recibos o facturas en un único PDF para gastos o contabilidad.",
      "Hacer un solo documento a partir de varios capítulos, informes o diapositivas exportados a PDF.",
      "Unir las fichas de trabajo de la semana de un profesor en un solo paquete imprimible para la clase.",
    ],
    tips: [
      "Pon números en los nombres de los archivos (01, 02, 03) antes de unirlos para que ya estén en el orden correcto al añadirlos.",
      "Si el archivo unido es demasiado grande para enviarlo, pasa las fotos y los escaneos por el Compresor de imágenes antes de convertirlos en PDF.",
      "Después de unir, abre el resultado y revisa las uniones entre archivos; si el total de páginas coincide con la suma de las partes, no se perdió ni se duplicó nada.",
    ],
    faqs: [
      { q: "¿Se suben mis archivos PDF a un servidor?", a: "No. Los archivos se leen y se combinan dentro de tu navegador. Nunca llegan a nuestros servidores, lo que hace la herramienta adecuada para documentos confidenciales." },
      { q: "¿Hay límite de tamaño o de número de archivos?", a: "Este sitio no fija ninguno. El límite práctico es la memoria de tu dispositivo. Unir unos cuantos archivos de varios megabytes funciona con fluidez en cualquier móvil u ordenador moderno." },
      { q: "¿Cambiará la calidad de mis PDF?", a: "No. Las páginas se copian sin recomprimirse ni convertirse en imágenes. El texto sigue nítido y buscable y las imágenes conservan su calidad." },
      { q: "¿Por qué se rechazó uno de mis archivos?", a: "El motivo más común es la protección con contraseña. La herramienta no puede abrir PDF cifrados, así que quita antes la contraseña. Un archivo dañado o que no sea un PDF también se rechaza." },
      { q: "¿Puedo cambiar el orden después de añadir los archivos?", a: "Sí. Usa los botones de subir y bajar junto a cada archivo para reordenarlos antes de unir. También puedes quitar los que no necesites." },
      { q: "¿Puedo unir PDF con páginas de tamaños distintos?", a: "Sí. Cada página conserva su tamaño en el archivo unido, así que una mezcla de páginas A4 y carta, o verticales y horizontales, queda exactamente como estaba. Los visores y las impresoras gestionan la mezcla página a página." },
    ],
  },
};
