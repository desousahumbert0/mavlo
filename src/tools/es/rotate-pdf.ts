import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "girar-pdf",
  texts: {
    name: "Girar PDF",
    title: "Girar PDF: rota páginas a izquierda o derecha",
    metaDescription:
      "Gira páginas PDF gratis en tu navegador. Rota páginas sueltas o el documento entero 90, 180 o 270 grados y guárdalo para siempre. Sin subidas.",
    h1: "Girar páginas PDF",
    tagline: "Corrige para siempre las páginas del revés o de lado, una a una o todas, en tu dispositivo.",
  },
  keywords: [
    "girar pdf",
    "rotar pdf",
    "girar páginas pdf",
    "pdf del revés",
    "rotar pdf en línea",
    "corregir orientación pdf",
    "girar una página de un pdf",
  ],
  content: {
    quickAnswer:
      "Para girar un PDF, suelta aquí el archivo, usa las flechas de izquierda y derecha bajo cada página que esté mal puesta (o los botones de girar todo cuando el documento entero está de lado) y pulsa Descargar PDF girado. La rotación se escribe dentro del archivo guardado, así que las páginas quedan bien en cualquier lector y en cualquier dispositivo, para siempre. Nada se sube a ningún servidor.",
    intro: [
      "Los escáneres, las fotos de móvil y los archivos unidos producen la misma molestia: un PDF donde algunas páginas están de lado o del revés. Muchos lectores permiten girar la vista en pantalla, pero ese arreglo vive solo en ese lector: envías el archivo a otra persona y las páginas vuelven a estar mal. Esta herramienta cambia la rotación guardada dentro del propio PDF, así que la orientación corregida viaja con el archivo.",
      "Cada página se muestra en una vista previa, para ver exactamente cuáles necesitan el giro: un contrato escaneado con una tabla apaisada, un lote de recibos fotografiados en ángulos raros, un capítulo unido con la orientación cambiada. Gira las páginas una a una, gira el documento entero con un solo botón cuando todo falla por igual, y descarga el resultado sabiendo que se ha comprobado página a página antes de guardarlo.",
    ],
    howTo: [
      "Suelta tu PDF en el recuadro o elígelo desde tu dispositivo.",
      "Mira las vistas previas y localiza las páginas que están mal puestas.",
      "Usa las flechas de izquierda y derecha bajo cada página para girarla de 90 en 90 grados, o los botones de girar todo cuando cada página necesita el mismo giro. El número bajo cada vista previa muestra su orientación final.",
      "Pulsa Descargar PDF girado y guarda el archivo corregido. Tu PDF original nunca se modifica.",
    ],
    howItWorks: {
      paragraphs: [
        "Cada página PDF lleva un valor de rotación de 0, 90, 180 o 270 grados que dice a los lectores cómo mostrarla. Esta herramienta lee ese valor en cada página, suma los giros que elijas y escribe el nuevo valor en el archivo. El contenido de la página (texto, imágenes, fuentes y vectores) no se vuelve a dibujar ni a comprimir, así que el PDF girado es idéntico al original en calidad y casi idéntico en tamaño.",
        "Por eso girar aquí es distinto de girar la vista en un lector. El comando de girar vista de un lector cambia solo lo que ves en esa ventana; el archivo sigue diciendo que la página está de lado. Cambiar la rotación guardada cambia el archivo, así que la corrección se mantiene en otros lectores, en navegadores, en móviles y al imprimir.",
        "Algunas páginas llegan ya giradas de fábrica: un caso típico es una página apaisada guardada con una rotación de 90 grados para verse derecha. Las vistas previas muestran las páginas tal como las enseñan los lectores, y el número bajo cada vista previa es la orientación final guardada tras tus giros, así que lo que ves es justo lo que tendrá el archivo descargado.",
      ],
      formula: "Orientación nueva = orientación guardada + tus giros (pasos de 90°, con vuelta a 360°)",
    },
    examples: [
      { title: "Un documento escaneado con páginas de lado", body: "El escáner metió dos páginas giradas. Gira solo esas dos vistas previas 90 grados a la derecha y el documento entero se lee seguido, en cualquier lector." },
      { title: "Una tabla apaisada en un informe vertical", body: "Una tabla ancha se añadió de lado para que cupiera en la página. Gira solo esa página y se abrirá del derecho cuando alguien llegue a ella." },
      { title: "Fotos de móvil guardadas como PDF del revés", body: "Las fotos hechas con el móvil girado a menudo acaban invertidas en un PDF. Gira todo a la derecha dos veces (o a la izquierda dos veces) y cada página da la vuelta 180 grados de golpe." },
      { title: "Un archivo unido con orientaciones mezcladas", body: "Tras unir archivos de orígenes distintos, recorre las vistas previas y corrige cada página por separado; las que ya están bien conservan intacta su orientación guardada." },
    ],
    useCases: [
      "Corregir documentos escaneados cuyas páginas salieron de lado o del revés.",
      "Arreglar una sola página apaisada dentro de un documento vertical.",
      "Preparar PDF para imprimir, de modo que cada página salga del derecho.",
      "Ordenar PDF unidos desde archivos con orientaciones distintas.",
      "Hacer que un PDF se lea bien en móviles y lectores electrónicos sin opción de girar la vista.",
    ],
    tips: [
      "Girar aquí es permanente y sin pérdida: si giras una página por error, gírala de vuelta o abre de nuevo el archivo original; el contenido de la página no puede dañarse.",
      "Si el documento entero está mal por igual, los botones de girar todo son más rápidos que corregir página a página.",
      "Una página que se ve derecha en la vista previa pero sale de lado al imprimir suele tener el problema en el ajuste de orientación de la impresora, no en el archivo.",
    ],
    faqs: [
      { q: "¿La rotación es permanente?", a: "Sí. La rotación se escribe en el archivo PDF guardado, no solo en tu vista, así que las páginas se muestran del derecho en cualquier lector y dispositivo. Tu archivo original no cambia: descargas una copia nueva ya corregida." },
      { q: "¿Girar un PDF reduce su calidad?", a: "No. Solo cambia el valor de rotación de cada página. El texto, las imágenes y los vectores no se vuelven a codificar ni comprimir, así que la calidad y el contenido son exactos a los del original y el tamaño apenas se mueve." },
      { q: "¿Puedo girar una sola página de un PDF?", a: "Sí. Cada vista previa tiene sus propias flechas de izquierda y derecha, y las páginas que no toques conservan su orientación actual. Los botones de girar todo están para documentos donde cada página necesita el mismo giro." },
      { q: "¿Qué giros son posibles?", a: "Las páginas giran en pasos de 90 grados: 90, 180 o 270, a izquierda o derecha. El formato PDF guarda la orientación en cuartos de vuelta, así que una página no puede girarse un ángulo pequeño como 5 grados: eso sería volver a dibujarla, trabajo de un editor de imágenes." },
      { q: "¿Por qué mi PDF se ve bien aquí pero de lado en otro sitio?", a: "Algunos lectores giran las páginas al mostrarlas según su contenido. La orientación guardada es la que viaja con el archivo; las vistas previas de aquí muestran esa orientación guardada, y el número bajo cada una dice el valor exacto que se va a guardar." },
      { q: "¿Mis archivos se suben a un servidor?", a: "No. El PDF lo lee, lo gira y lo guarda tu propio navegador, en tu dispositivo. Contratos, facturas y documentos personales nunca salen de tu equipo." },
    ],
  },
};
