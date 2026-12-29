import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "svg-a-png",
  texts: {
    name: "SVG a PNG",
    title: "SVG a PNG: convierte vectores a PNG en línea",
    metaDescription:
      "Convierte SVG a PNG gratis en tu navegador. Elige el ancho de salida, conserva la transparencia o añade un fondo y descarga un ZIP. Sin subidas.",
    h1: "Conversor de SVG a PNG",
    tagline: "Convierte archivos vectoriales SVG en imágenes PNG al tamaño exacto que necesitas, en tu dispositivo.",
  },
  keywords: [
    "svg a png",
    "convertir svg a png",
    "conversor svg a png",
    "pasar svg a png",
    "exportar svg como png",
    "svg a png en línea",
  ],
  content: {
    quickAnswer:
      "Para pasar un SVG a PNG, suelta aquí el archivo .svg, elige el ancho de salida (la altura sigue las proporciones del dibujo), decide si el fondo queda transparente y pulsa Convertir a PNG. Tu propio navegador genera el PNG al tamaño elegido, así que un logo exportado a 1024 px es una imagen real de 1024 px y no una miniatura ampliada. Nada se sube a ningún servidor.",
    intro: [
      "SVG es el formato de los logos, iconos e ilustraciones porque guarda los dibujos como formas y trazos en lugar de píxeles: el archivo pesa poco y se ve nítido a cualquier tamaño. El problema llega cuando el sitio donde necesitas la imagen (un documento, una tienda en línea, una presentación, una red social o un programa antiguo) no acepta SVG o lo muestra mal. Convertir el SVG a PNG lo resuelve: PNG se acepta en todas partes y conserva la transparencia que hace tan útil al arte vectorial.",
      "La decisión importante en este conversor es el tamaño de salida. Un PNG tiene píxeles fijos, así que el ancho que elijas decide la nitidez del resultado donde lo uses. Elige el ancho que de verdad necesitas (512 px para un icono, 1024 o 2048 px para un logo en una web o para imprimir) y la herramienta dibuja el vector a esa resolución, siempre más limpio que ampliar después un PNG pequeño. Puedes convertir un archivo o un lote entero y descargar todo junto en un ZIP.",
    ],
    howTo: [
      "Suelta tus archivos SVG en el recuadro o elígelos desde tu dispositivo.",
      "Elige el ancho de salida: el tamaño original declarado en el archivo, un valor como 512, 1024 o 2048 px, o un ancho propio. La altura se calcula desde las proporciones del dibujo.",
      "Elige el fondo: transparente (el PNG conserva la transparencia del dibujo), blanco o negro.",
      "Pulsa Convertir a PNG y descarga cada PNG por separado o todos juntos en un ZIP.",
    ],
    howItWorks: {
      paragraphs: [
        "Tu navegador carga el SVG igual que en una página web y lo dibuja sobre un lienzo al tamaño pedido. Como la fuente es vectorial, el navegador vuelve a dibujar cada forma y cada curva a la resolución destino en lugar de estirar píxeles; por eso un SVG exportado a 2048 px se ve nítido mientras que un PNG de 256 px ampliado a ese tamaño se emborronaría. Después el lienzo se guarda como archivo PNG, sin pérdida.",
        "El tamaño del dibujo sale del propio SVG: de los atributos de ancho y alto cuando están, o del viewBox cuando no están. Si un SVG no declara ninguno de los dos, su tamaño no se puede saber y la herramienta lo dice en lugar de inventarlo. El texto dentro de un SVG se dibuja con las fuentes disponibles en tu dispositivo, y un SVG que cargue imágenes u hojas de estilo externas no podrá dibujar esas partes: es una limitación de cualquier conversor en el navegador, porque el archivo se queda en tu equipo a propósito.",
        "La transparencia se conserva por defecto. PNG admite canal alfa igual que SVG, así que un logo sin nada detrás se queda así. Elegir fondo blanco o negro pinta ese color bajo el dibujo antes de exportar, útil para tiendas y formularios que aplanan la transparencia de forma imprevisible, o para comprobar cómo queda el diseño sobre una página oscura.",
      ],
      formula: "Formas del SVG -> dibujo al ancho elegido -> píxeles PNG (sin pérdida, con transparencia)",
    },
    examples: [
      { title: "Un logo para la cabecera de una web", body: "El diseñador envió el logo en SVG pero el constructor de la página solo acepta PNG. Expórtalo a 1024 px de ancho con fondo transparente y se verá nítido en pantallas normales y retina." },
      { title: "Iconos para una aplicación o una presentación", body: "Los juegos de iconos vienen en SVG. Convierte los que necesites a 512 px y entrarán en diapositivas, documentos y proyectos sin ningún programa de vectores." },
      { title: "Una ilustración vectorial para una tienda en línea", body: "Algunas tiendas rechazan las subidas en SVG. Convierte a 2048 px sobre fondo blanco y la ficha mostrará el dibujo tal cual, sin sorpresas con la transparencia." },
      { title: "Un gráfico para un informe", body: "Los gráficos de datos se exportan a menudo en SVG. Un PNG de 1600 px de ancho se pega sin problemas en Word, en informes PDF y en correos, donde un SVG puede ni siquiera verse." },
    ],
    useCases: [
      "Preparar logos e iconos para webs, aplicaciones y documentos que solo aceptan imágenes de píxeles.",
      "Subir ilustraciones vectoriales a tiendas, redes sociales y formularios que rechazan SVG.",
      "Imprimir ilustraciones, gráficos y diagramas recibidos en SVG.",
      "Crear versiones PNG de un juego de iconos en varios tamaños en un solo lote.",
      "Comprobar cómo queda un logo transparente sobre fondo blanco o negro antes de publicarlo.",
    ],
    tips: [
      "Exporta al mayor tamaño que puedas necesitar: reducir un PNG grande después apenas pierde, ampliar uno pequeño sí.",
      "Si el PNG irá sobre una página de color, deja el fondo transparente para que el color de la página se vea de forma natural.",
      "Para iconos de 16 a 32 px, exporta también una versión pequeña y comprueba que el dibujo se sigue entendiendo; el detalle fino desaparece.",
    ],
    faqs: [
      { q: "¿Por qué convertir SVG a PNG?", a: "Porque muchos programas, webs y formularios todavía no aceptan SVG o lo muestran de forma irregular. PNG se abre en todas partes y conserva la transparencia, así que es la versión de píxeles más segura de un dibujo vectorial." },
      { q: "¿Qué tamaño elijo para el PNG?", a: "El tamaño donde lo vas a usar, o un poco más. Los iconos suelen necesitar de 256 a 512 px, los logos de web de 512 a 1024 px, y la impresión o las pantallas grandes 2048 px o más. Una exportación mayor siempre es más nítida y reducirla después no pierde calidad." },
      { q: "¿El PNG conserva el fondo transparente?", a: "Sí, con la opción de fondo transparente, que es la marcada por defecto. PNG admite canal alfa igual que SVG. Elige blanco o negro si el destino aplana la transparencia o si quieres ver el dibujo sobre ese fondo." },
      { q: "¿Puedo convertir varios SVG a la vez?", a: "Sí. Añade tantos archivos SVG como quieras, conviértelos con los mismos ajustes y descarga los PNG uno a uno o todos juntos en un archivo ZIP." },
      { q: "¿Por qué mi SVG se ve distinto tras convertirlo?", a: "Casi siempre por las fuentes o por referencias externas. El texto se dibuja con las fuentes instaladas en tu dispositivo, y un SVG que cargue imágenes o estilos desde internet no puede traerlos aquí, porque la conversión nunca sale de tu equipo. Pasar el texto a trazos en tu editor vectorial evita ambos problemas." },
      { q: "¿Mis archivos se suben a un servidor?", a: "No. El SVG lo dibuja y el PNG lo escribe tu propio navegador, en tu dispositivo. Puedes desconectarte de internet tras cargar la página y la conversión seguirá funcionando." },
    ],
  },
};
