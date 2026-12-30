import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "pdf-a-word",
  texts: {
    name: "PDF a Word",
    title: "PDF a Word: convierte un PDF en un DOCX editable",
    metaDescription: "Convierte un PDF con texto en un documento de Word editable (.docx) en tu navegador. Conserva títulos, párrafos y listas. Sin subir nada, sin registro, gratis.",
    h1: "Conversor de PDF a Word",
    tagline: "Convierte un PDF con texto en un documento de Word editable, en tu navegador.",
  },
  keywords: ["pdf a word", "pdf a docx", "convertir pdf a word", "pdf a word online", "pdf a doc", "pdf editable", "extraer texto de pdf", "convertidor pdf", "pdf a word gratis", "pasar pdf a word"],
  content: {
    intro: [
        "Un PDF está pensado para verse igual en todas partes, y eso lo hace difícil de editar. Esta herramienta lee el texto de un PDF y lo reconstruye como un documento de Word que puedes modificar: los títulos pasan a ser títulos de Word, las líneas se convierten en párrafos, las viñetas en listas y cada página del PDF empieza en una página nueva. Funciona mejor con documentos que son sobre todo texto, como cartas, informes, artículos y contratos.",
        "La conversión se hace en tu navegador. Tu PDF no se sube, no hace falta cuenta y el archivo de Word se crea en tu dispositivo.",
      ],
      howTo: [
        "Suelta un PDF en el recuadro. La conversión empieza enseguida.",
        "Espera mientras se leen las páginas; una barra de progreso indica cuánto falta y puedes cancelar.",
        "Lee el resumen, que indica cuántas páginas no tenían texto.",
        "Descarga el archivo .docx y ábrelo en Word, LibreOffice o Google Docs para editarlo.",
      ],
      howItWorks: {
        paragraphs: [
        "La herramienta pide al motor de PDF cada fragmento de texto de cada página junto con su posición y tamaño de letra. Une los fragmentos que están en la misma línea y después une las líneas en párrafos cuando están cerca y tienen el mismo tamaño. El texto claramente mayor que el del cuerpo pasa a ser un título, las líneas que empiezan con un símbolo de viñeta pasan a ser elementos de lista y las palabras partidas con guion al final de la línea se vuelven a unir.",
        "Es una conversión de texto, no una copia del diseño de la página. Las imágenes no se copian, las tablas salen como líneas de texto en lugar de tablas reales y las páginas con varias columnas pueden mezclar sus líneas. Las fuentes, los colores y el espaciado exacto se sustituyen por un estilo estándar limpio. Para el mejor resultado, elige un PDF creado desde un procesador de textos, no un escaneo.",
        "Un PDF escaneado contiene imágenes de páginas y no texto, así que no hay nada que leer. La herramienta te avisa cuando ocurre y deja esas páginas en blanco. Para leer un escaneo, usa la herramienta Imagen a texto, que aplica reconocimiento óptico de caracteres. Los PDF protegidos con contraseña deben desbloquearse antes, y los archivos muy grandes se rechazan para proteger la memoria de tu navegador.",
          "La conversión lee la capa de texto del PDF página a página y la reconstruye como un documento de Word editable, colocando los párrafos en orden de lectura. Un PDF guarda fragmentos de texto posicionados, no párrafos, así que el conversor tiene que decidir dónde se unen las líneas y dónde se separan las columnas; los documentos sencillos salen casi perfectos, mientras que los diseños densos a varias columnas pueden necesitar retoques. Las páginas escaneadas no contienen texto, solo una imagen de él, así que llegan a Word como imágenes salvo que el escaneo se procesara antes con OCR.",
        ],
      },
      examples: [
        { title: "Un informe exportado desde un procesador de textos", body: "Los títulos, párrafos y listas pasan limpios y se pueden editar de inmediato." },
        { title: "Una carta de dos páginas", body: "Cada página pasa a ser una página de Word, con los párrafos reconstruidos a partir de las líneas del PDF." },
        { title: "Un formulario escaneado", body: "La herramienta avisa de que las páginas no tienen texto seleccionable. Usa en su lugar Imagen a texto para reconocer la escritura." },
        { title: "Reutilizar un informe que solo tienes en PDF", body: "Convierte el informe en PDF del trimestre pasado, actualiza las cifras y la fecha en Word y exporta un PDF nuevo, en lugar de reescribir diez páginas." },
      ],
      useCases: [
        "Editar el texto de un PDF que has recibido sin volver a teclearlo.",
        "Copiar el contenido de un informe a un documento de Word.",
        "Actualizar un documento antiguo cuando ya no tienes el archivo original.",
        "Preparar el texto de un PDF para traducirlo o corregirlo.",
        "Convertir un formulario o una carta en PDF en un documento editable que puedes completar, corregir y devolver.",
      ],
      tips: [
        "Si una tabla es importante, revísala tras convertir; puedes rehacerla en el Editor de documentos Word.",
        "Convierte solo las páginas que necesitas: divide antes el PDF para un resultado más rápido y limpio.",
        "Convierte primero una página representativa y revisa el resultado antes de convertir un documento largo; si el diseño sobrevive a la primera página, suele sobrevivir al resto.",
      ],
      faqs: [
        { q: "¿Se sube mi PDF?", a: "No. La conversión se hace en tu navegador y el archivo nunca sale de tu dispositivo." },
        { q: "¿El diseño será idéntico al del PDF?", a: "No. La herramienta reconstruye texto, títulos y listas, no el diseño exacto. Las imágenes y las tablas no se reproducen." },
        { q: "¿Por qué algunas páginas salen en blanco?", a: "Esas páginas no contienen texto seleccionable, lo que suele significar que son imágenes escaneadas. Usa Imagen a texto para leerlas." },
        { q: "¿Funciona con PDF protegidos con contraseña?", a: "No. Quita primero la contraseña y luego convierte el archivo." },
        { q: "¿Con qué puedo abrir el .docx?", a: "Con Microsoft Word, LibreOffice Writer, Google Docs y la mayoría de procesadores de texto." },
        { q: "¿El documento convertido se verá exactamente como el PDF?", a: "El texto y la estructura básica se conservan, y los diseños sencillos salen muy parecidos. Las fuentes exactas, el espaciado preciso y las tablas o columnas complejas son aproximaciones, porque un PDF no los guarda como estructura editable. Espera un documento fácil de editar, no una copia perfecta al píxel." },
      ],
  },
};
