import type { ToolEs } from "./types";

export const es: ToolEs = {
  "slug": "png-a-jpg",
  "texts": {
    "name": "PNG a JPG",
    "title": "PNG a JPG: haz tus archivos PNG mucho menores",
    "metaDescription": "Convierte PNG a JPG gratis en tu navegador y reduce fotos y capturas hasta un 90 por ciento. Por lotes, con ZIP, sin subidas ni marcas.",
    "h1": "Conversor de PNG a JPG",
    "tagline": "Haz que fotos y capturas PNG pesen mucho menos convirtiéndolas a JPG."
  },
  "keywords": [
    "png a jpg",
    "png a jpeg",
    "convertir png a jpg",
    "conversor png a jpg",
    "pasar png a jpg",
    "reducir png"
  ],
  "content": {
    "quickAnswer": "Para pasar un PNG a JPG, suelta aquí tu archivo .png, deja JPG seleccionado, elige una calidad de 85 a 90 y pulsa Convertir. El JPG pesará normalmente varias veces menos que el PNG, así que será mucho más fácil enviarlo por correo, subirlo o compartirlo. Las zonas transparentes pasan a blanco, y la herramienta te avisa cuando tu PNG las tiene de verdad.",
    "intro": [
      "PNG es el formato adecuado para capturas, logotipos y gráficos, pero es un formato pesado para las fotografías. Una sola foto en PNG puede pesar diez megabytes o más, y por eso los servicios de correo la rechazan, los formularios de subida se agotan y las páginas cargan despacio. Convertir PNG a JPG es la solución habitual: en fotos e imágenes parecidas a fotos, JPG mantiene el aspecto de la imagen recortando mucho el peso, a menudo entre un 80 y un 90 por ciento.",
      "Esta página ya viene ajustada a JPG, así que convertir lleva segundos. Añade un PNG o un lote entero, elige una calidad, convierte y descarga los JPG uno a uno o en un ZIP. Todo se ejecuta en tu navegador, así que las capturas de documentos, las fotos familiares y los gráficos de trabajo nunca se suben a ningún sitio."
    ],
    "howTo": [
      "Suelta tus imágenes PNG en el recuadro o elígelas desde tu dispositivo.",
      "Comprueba que JPG es el formato de salida seleccionado; en esta página ya lo es.",
      "Ajusta la calidad. De 85 a 90 va bien para la mayoría de fotos; usa de 90 a 95 si la imagen se va a imprimir o a editar de nuevo.",
      "Lee el aviso de transparencia si aparece. JPG carece de fondo transparente, así que los píxeles transparentes pasan a blanco.",
      "Pulsa Convertir y descarga cada JPG o todos juntos en un ZIP."
    ],
    "howItWorks": {
      "paragraphs": [
        "PNG guarda cada píxel de forma exacta, con compresión sin pérdida. Eso es perfecto para texto, logotipos y gráficos planos, pero un derroche en fotografías, donde los píxeles vecinos son casi idénticos y el ojo no percibe diferencias mínimas. JPG plantea lo contrario: analiza la imagen en bloques pequeños, conserva la información a la que el ojo es sensible y descarta buena parte del resto. Por eso una fotografía que pesa 8 MB en PNG puede convertirse en un JPG de 700 KB con el mismo aspecto a un tamaño de visualización normal.",
        "El control de calidad decide cuánto se descarta. Con 90 solo se va el detalle muy fino; con 70, los degradados suaves como los cielos pueden empezar a mostrar bloques tenues; con 50, el daño salta a la vista. Esta herramienta vuelve a codificar tu PNG una sola vez, directamente desde los píxeles originales, así que el resultado es tan limpio como puede ser un JPG de esa imagen. Convertir después un JPG de vuelta a PNG no restauraría nada, y por eso conviene guardar el PNG original de todo lo que quizá necesites editar otra vez.",
        "La transparencia es lo principal que PNG puede hacer y JPG no. Los logotipos, las pegatinas y los recortes de producto suelen apoyarse en ella. Cuando la herramienta encuentra píxeles realmente transparentes en tu PNG, te lo dice, y esas zonas se rellenan de blanco en el JPG. Si la transparencia es imprescindible, conserva el PNG o convierte a WebP, que sí la admite y además comprime bien las fotos. El texto es la otra precaución: JPG suaviza un poco los bordes muy nítidos, así que en capturas formadas sobre todo por texto, PNG sigue siendo la opción más nítida salvo que el peso obligue a cambiar."
      ],
      "formula": "PNG (sin pérdida, pesado en fotos) -> JPG con calidad 85-90 -> misma imagen, a menudo un 80-90 % menor"
    },
    "examples": [
      {
        "title": "Una captura demasiado grande para enviar por correo",
        "body": "Una captura PNG a pantalla completa puede pesar 4 MB o más. Convertida a JPG con calidad 85 suele bajar de 500 KB y se adjunta sin problemas, manteniendo el texto perfectamente legible."
      },
      {
        "title": "Fotos exportadas desde un programa de diseño",
        "body": "Las herramientas de diseño y fotografía exportan a menudo en PNG por defecto. Convertir un lote de fotos de producto exportadas a JPG con calidad 90 las deja listas para una tienda en línea, donde el peso de la página afecta directamente al tiempo de carga."
      },
      {
        "title": "Una foto PNG para un formulario con límite de tamaño",
        "body": "Las candidaturas de empleo, los portales universitarios y los formularios oficiales suelen limitar las subidas a 1 o 2 MB. Una conversión a JPG con calidad de 80 a 85 deja una foto PNG grande por debajo del límite sin reducir sus dimensiones."
      },
      {
        "title": "Un logotipo transparente, convertido a sabiendas",
        "body": "Un logotipo PNG con fondo transparente se convierte en un JPG sobre blanco. Para un documento o una diapositiva de fondo blanco es justo lo que se busca; la herramienta te avisa antes para que el cambio sea una elección, no una sorpresa."
      }
    ],
    "useCases": [
      "Reducir fotos y capturas PNG para poder enviarlas por correo, subirlas o compartirlas.",
      "Preparar imágenes para páginas web y tiendas en línea, donde los archivos menores cargan antes.",
      "Cumplir los límites de tamaño de formularios de empleo, universidades y administraciones.",
      "Convertir lotes de exportaciones PNG de herramientas de diseño en JPG listos para publicar.",
      "Aplanar gráficos PNG transparentes sobre blanco para documentos y diapositivas."
    ],
    "tips": [
      "Guarda el PNG original de todo lo que puedas volver a editar; la conversión a JPG es una puerta de un solo sentido para el detalle fino.",
      "En capturas formadas sobre todo por texto, compara con zoom al 100 por ciento: si el texto se ve suave, conserva el PNG o sube la calidad a 95.",
      "Si el peso no importa y la transparencia sí, WebP ofrece ambas cosas; usa para ello el conversor general de imágenes."
    ],
    "faqs": [
      {
        "q": "¿Cuánto menor será el JPG?",
        "a": "En fotografías, normalmente entre un 80 y un 90 por ciento menor que el PNG. En gráficos planos de pocos colores el ahorro es menor, y un gráfico muy sencillo ya puede pesar poco en PNG. La herramienta muestra el peso de cada archivo convertido antes de que lo descargues."
      },
      {
        "q": "¿Mi imagen se verá peor en JPG?",
        "a": "Con calidad de 85 a 90, las fotografías se ven igual en un uso normal. Las pérdidas aparecen primero en bordes muy nítidos y degradados suaves, y solo se hacen evidentes con calidades bajas o al ampliar mucho un texto."
      },
      {
        "q": "¿Qué pasa con el fondo transparente de mi PNG?",
        "a": "Pasa a blanco, porque JPG no puede guardar transparencia. La herramienta detecta los píxeles transparentes reales y te avisa antes de convertir, para que puedas detenerte y conservar el PNG o elegir WebP."
      },
      {
        "q": "¿La conversión se hace en línea o en mi dispositivo?",
        "a": "En tu dispositivo. Tu navegador decodifica el PNG y escribe el JPG de forma local; la imagen nunca se sube, lo que además hace que los archivos grandes se conviertan tan rápido como permita tu ordenador."
      },
      {
        "q": "¿Puedo convertir muchos PNG de una vez?",
        "a": "Sí. Añade varios PNG, conviértelos con los mismos ajustes y descárgalos uno a uno o reunidos en un ZIP."
      },
      {
        "q": "¿Debo convertir las capturas a JPG?",
        "a": "Si necesitas compartirlas y el peso importa, sí, con calidad 90 o superior. Si la captura es documentación que archivarás y leerás de cerca, PNG mantiene el texto un poco más nítido."
      }
    ]
  }
};
