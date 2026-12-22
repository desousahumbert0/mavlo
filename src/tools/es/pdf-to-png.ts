import type { ToolEs } from "./types";

export const es: ToolEs = {
  "slug": "pdf-a-png",
  "texts": {
    "name": "PDF a PNG",
    "title": "PDF a PNG: convierte páginas de PDF en imágenes PNG",
    "metaDescription": "Convierte páginas de PDF en imágenes PNG nítidas y sin pérdida en tu navegador. Elige páginas y resolución hasta 300 ppp. Sin subidas.",
    "h1": "Conversor de PDF a PNG",
    "tagline": "Genera páginas de PDF como imágenes PNG nítidas y sin pérdida, con la resolución que elijas."
  },
  "keywords": [
    "pdf a png",
    "convertir pdf a png",
    "conversor pdf a png",
    "páginas de pdf a png",
    "extraer páginas de pdf como png",
    "pdf a imagen png"
  ],
  "content": {
    "quickAnswer": "Para pasar un PDF a PNG, suelta aquí tu PDF, elige las páginas que necesitas, deja PNG como formato seleccionado, escoge 150 ppp para pantalla o 300 ppp para imprimir y pulsa Convertir. Cada página se convierte en una imagen PNG sin pérdida, generada por completo en tu navegador, así que tu documento nunca se sube a ningún servidor.",
    "intro": [
      "A veces una página de PDF necesita convertirse en imagen, y necesita ser una imagen buena. PNG es el formato a elegir cuando la página contiene texto, diagramas, tablas, dibujos de línea o una firma: como PNG carece de pérdida, las letras se mantienen muy nítidas y las líneas finas no se disuelven en ese halo borroso que la compresión JPG deja alrededor. Este conversor de PDF a PNG genera cada página que selecciones como PNG, con la resolución que elijas, lista para diapositivas, documentos, herramientas de diseño y archivos.",
      "La página ya viene ajustada a PNG, así que solo decides qué páginas y qué resolución. Descarga las imágenes una a una o en un ZIP. La generación usa el mismo motor de código abierto que utiliza Firefox para mostrar PDF, y se ejecuta por completo en tu navegador: contratos, extractos y documentos personales nunca salen de tu dispositivo."
    ],
    "howTo": [
      "Suelta un PDF en el recuadro. La herramienta lo lee de forma local y muestra cuántas páginas tiene.",
      "Elige las páginas: deja el cuadro vacío para todas o escribe una selección como 1-3, 5, 8-fin.",
      "Comprueba que PNG es el formato seleccionado; en esta página ya lo es.",
      "Escoge una resolución: 150 ppp para pantallas y diapositivas, de 200 a 300 ppp para imprimir y para texto pequeño.",
      "Pulsa Convertir, sigue el avance página a página y descarga los PNG uno a uno o en un ZIP."
    ],
    "howItWorks": {
      "paragraphs": [
        "Una página de PDF es un conjunto de instrucciones de dibujo, texto, formas e imágenes incrustadas, con un tamaño medido en puntos, donde 72 puntos hacen una pulgada. Para convertirla en PNG, el motor sigue esas instrucciones y pinta la página en un lienzo con la resolución seleccionada, y después guarda ese lienzo como PNG. A 150 ppp una página A4 se convierte en unos 1240 por 1754 píxeles; a 300 ppp, en unos 2480 por 3508, y por eso las resoluciones mayores producen archivos más nítidos y también mucho más pesados.",
        "PNG es lo que diferencia esta página del conversor de PDF a JPG. JPG comprime por aproximación, lo cual es eficiente en fotografías pero difumina justo aquello de lo que están hechos los documentos: texto negro sobre blanco, bordes finos de tablas, líneas de gráficos y letra pequeña. PNG comprime sin pérdida, así que una página generada queda perfecta píxel a píxel y se mantiene así en cada guardado posterior. El coste es el tamaño: una página de texto que pesa 150 KB en JPG a 150 ppp puede pesar 600 KB o más en PNG, y las páginas con fotografías grandes crecen todavía más.",
        "Conviene conocer algunos límites. El resultado es una imagen, así que el texto que contiene ya no se puede seleccionar, buscar ni copiar; si necesitas el texto en sí, usa en su lugar las herramientas de PDF a Word o de imagen a texto. Las partes transparentes de una página se pintan sobre blanco. Los PDF protegidos con contraseña no se pueden abrir. Si una fuente no está incrustada en el PDF, el motor la sustituye por otra parecida, así que esa página puede diferir un poco de lo que muestra tu visor habitual. Las páginas muy grandes con resoluciones muy altas se limitan a unos 40 millones de píxeles por imagen para proteger la memoria de tu navegador, y se pueden convertir hasta 200 páginas en una sola pasada."
      ],
      "formula": "píxeles = tamaño de página en puntos x ppp / 72 · un A4 a 300 ppp mide unos 2480 x 3508 px"
    },
    "examples": [
      {
        "title": "La página de un contrato para una presentación",
        "body": "Convierte solo la página 1 a 200 ppp. El PNG entra en la presentación con el texto nítido y sin emborronamiento gris alrededor de las letras, incluso proyectado en grande."
      },
      {
        "title": "Un gráfico o una tabla que deben quedar exactos",
        "body": "Las tablas financieras y los diagramas técnicos son donde PNG se gana su sitio: las líneas de la cuadrícula mantienen un píxel de grosor y las cifras siguen legibles, donde un JPG suavizaría ambas cosas."
      },
      {
        "title": "Una página firmada para tu archivo",
        "body": "Genera la página de la firma a 300 ppp en PNG. Los trazos finos de la firma se conservan sin pérdida, algo importante si la imagen se compara algún día con el original."
      },
      {
        "title": "Páginas para un programa de diseño o maquetación",
        "body": "Muchas herramientas de diseño colocan PNG con más fiabilidad que PDF. Convertir las páginas que necesitas a 300 ppp entrega al diseñador imágenes listas para imprimir sin pasar por un editor de PDF."
      }
    ],
    "useCases": [
      "Colocar páginas de PDF en presentaciones, documentos y páginas web como imágenes nítidas.",
      "Extraer gráficos, tablas y diagramas sin perder la calidad de las líneas.",
      "Crear imágenes de vista previa o miniaturas fieles de documentos.",
      "Enviar páginas sueltas a programas y plataformas que aceptan imágenes pero no PDF.",
      "Archivar páginas clave, como las firmadas o selladas, como imágenes sin pérdida."
    ],
    "tips": [
      "Empieza con 150 ppp y sube solo si el texto pequeño se ve suave; el tamaño de los PNG crece rápido con la resolución.",
      "En páginas formadas sobre todo por fotografías, la página de PDF a JPG dará archivos mucho menores sin diferencia visible.",
      "Convierte los documentos largos por grupos de páginas en lugar de todos a la vez; cada página generada consume memoria."
    ],
    "faqs": [
      {
        "q": "¿En qué se diferencian PDF a PNG y PDF a JPG?",
        "a": "En nitidez y tamaño. PNG carece de pérdida, así que el texto, las líneas y los diagramas quedan exactos, pero los archivos pesan más. JPG pesa menos y va bien en páginas fotográficas, pero suaviza un poco el texto y las líneas finas. Esta página usa PNG por defecto; la de PDF a JPG usa JPG."
      },
      {
        "q": "¿Qué resolución debo elegir para PNG?",
        "a": "150 ppp basta para pantallas, diapositivas y compartir. Usa de 200 a 300 ppp para imprimir, para texto pequeño o para páginas en las que harás zoom. Por encima de 300 ppp los archivos se hacen muy grandes con poca ganancia visible."
      },
      {
        "q": "¿Puedo convertir solo algunas páginas del PDF?",
        "a": "Sí. Escribe las páginas que quieras en el cuadro de páginas, por ejemplo 1-3, 5, 8-fin, o déjalo vacío para convertir todas, hasta 200 por vez."
      },
      {
        "q": "¿Mi PDF se sube a un servidor?",
        "a": "No. Tu propio navegador genera las páginas usando el mismo motor que Firefox, y el documento nunca sale de tu dispositivo. Nada se guarda al cerrar la página."
      },
      {
        "q": "¿Por qué mi PNG pesa tanto?",
        "a": "La compresión sin pérdida de una página en alta resolución ocupa espacio, sobre todo si la página contiene fotografías. Baja la resolución a 150 ppp, o usa JPG en páginas fotográficas, si el tamaño importa más que la exactitud."
      },
      {
        "q": "¿Puedo extraer el texto del PNG después?",
        "a": "El PNG es una imagen, así que su texto no se puede seleccionar. Si necesitas texto editable, convierte el PDF con la herramienta de PDF a Word, o pasa el PNG por la herramienta de imagen a texto para extraer las palabras."
      }
    ]
  }
};
