import type { ToolEs } from "./types";

export const es: ToolEs = {
  "slug": "jpg-a-png",
  "texts": {
    "name": "JPG a PNG",
    "title": "JPG a PNG: copias de trabajo sin pérdida",
    "metaDescription": "Convierte JPG a PNG gratis en tu navegador. Obtén una copia sin pérdida, segura para editar muchas veces y capaz de guardar transparencia.",
    "h1": "Conversor de JPG a PNG",
    "tagline": "Convierte imágenes JPG en copias PNG sin pérdida que aguantan ediciones repetidas."
  },
  "keywords": [
    "jpg a png",
    "jpeg a png",
    "convertir jpg a png",
    "conversor jpg a png",
    "pasar jpg a png",
    "jpg a png transparente"
  ],
  "content": {
    "quickAnswer": "Para pasar un JPG a PNG, suelta aquí tu archivo .jpg, deja PNG seleccionado y pulsa Convertir. PNG carece de pérdida, así que el PNG contiene exactamente los píxeles que tenía tu JPG, sin perder más calidad, y es el formato que prefieren los editores, las herramientas de diseño y los flujos de capturas. El archivo pesará normalmente más que el JPG, y la conversión no puede recuperar el detalle que el JPG ya descartó en su día.",
    "intro": [
      "JPG está pensado para archivos pequeños, no para editar. Cada vez que un editor abre un JPG y lo guarda de nuevo, la imagen se comprime otra vez y pierde un poco más de detalle, y por eso las imágenes editadas muchas veces empiezan a verse cansadas. Convertir JPG a PNG detiene ese ciclo: PNG carece de pérdida, así que una vez que tu imagen es un PNG puedes recortarla, anotarla, añadir texto o combinarla con otros gráficos y guardarla tantas veces como quieras sin que se degrade más.",
      "Esta página ya viene ajustada a PNG. Suelta un JPG o un lote, convierte y descarga los PNG uno a uno o en un ZIP. La conversión la hace tu navegador, en tu dispositivo, así que nada se sube a ningún servidor. Lo único que conviene saber antes de empezar es que los archivos PNG pesan más, a menudo varias veces más en fotografías, y ese es el precio honesto del almacenamiento sin pérdida."
    ],
    "howTo": [
      "Suelta tus imágenes JPG en el recuadro o elígelas desde tu dispositivo.",
      "Comprueba que PNG es el formato de salida seleccionado; en esta página ya lo es.",
      "No hay calidad que elegir: PNG carece de pérdida, así que el control de calidad no se aplica.",
      "Pulsa Convertir y descarga cada PNG o todos juntos en un ZIP.",
      "Conserva el PNG como copia de trabajo para editar, y vuelve a exportar un JPG solo cuando necesites un archivo pequeño para compartir."
    ],
    "howItWorks": {
      "paragraphs": [
        "Un JPG guarda una aproximación comprimida de tu imagen. Cuando tu navegador lo abre, reconstruye los píxeles a partir de esa aproximación, y esos píxeles reconstruidos son justo los que esta herramienta escribe en el PNG. Después, PNG comprime esos píxeles sin pérdida, aprovechando patrones y repeticiones en lugar de aproximaciones, así que el PNG muestra con exactitud lo que mostraba el JPG, ni mejor ni peor. Cualquier suavidad, bloque o artefacto que hubiera en el JPG queda fielmente conservado en el PNG; convertir no es una forma de reparar una imagen dañada o demasiado comprimida.",
        "Lo que sí te da PNG es un archivo maestro estable. Como guardar un PNG nunca descarta información, es el formato adecuado para imágenes que pasarán por varios pasos de edición: recortar, redimensionar, añadir rótulos, colocar una imagen en un collage o recortar un fondo. Además es el formato que admite un canal de transparencia real. Un JPG carece de transparencia, así que un PNG convertido empieza siendo totalmente opaco, pero después puedes borrar partes en un editor y el PNG conservará esas zonas transparentes, algo que un JPG jamás podría hacer.",
        "El contrapeso es el tamaño. En fotografías, PNG es ineficiente: una foto JPG de 500 KB se convierte habitualmente en un PNG de 2 a 4 MB, porque el detalle fotográfico no se repite en los patrones ordenados que aprovecha la compresión sin pérdida. En gráficos, capturas, diagramas e imágenes con zonas planas amplias, PNG es mucho más competitivo y a menudo menor de lo esperado. Por eso el flujo habitual es PNG mientras trabajas y JPG cuando publicas, no PNG para todo."
      ],
      "formula": "Píxeles del JPG (tal como se decodifica) -> codificación PNG sin pérdida -> imagen idéntica, archivo mayor, segura para editar muchas veces"
    },
    "examples": [
      {
        "title": "Una foto que vas a anotar",
        "body": "Necesitas dibujar flechas y añadir rótulos a un JPG para un informe. Conviértelo antes a PNG y cada guardado durante la edición mantendrá la imagen tal cual, en lugar de suavizar un poco más el texto y las líneas cada vez."
      },
      {
        "title": "Un logotipo JPG que necesita fondo transparente",
        "body": "Convierte el JPG a PNG y después quita el fondo con un editor o con la herramienta de quitar fondo. Solo el PNG puede conservar el resultado transparente; guardarlo de nuevo como JPG lo aplanaría sobre blanco."
      },
      {
        "title": "Un JPG tipo captura para documentación",
        "body": "Las imágenes con texto, menús y diagramas se mantienen más nítidas a lo largo de ediciones repetidas en PNG, y por eso los equipos de documentación y soporte lo usan como estándar en todo lo que se revisará."
      },
      {
        "title": "Preparar una imagen para un collage o un diseño",
        "body": "Las herramientas de diseño superponen imágenes y esperan fuentes sin pérdida. Convertir tus JPG a PNG antes de montar un collage evita una nueva ronda de daño por compresión en cada guardado intermedio."
      }
    ],
    "useCases": [
      "Crear una copia de trabajo sin pérdida de un JPG antes de editarlo, anotarlo o recortarlo.",
      "Preparar imágenes JPG para quitarles el fondo, ya que solo PNG conserva la transparencia.",
      "Alimentar herramientas de diseño, collage y maquetación que esperan fuentes PNG.",
      "Archivar gráficos, diagramas y capturas en un formato que nunca se degrada al guardar.",
      "Convertir lotes de JPG a PNG para flujos de documentación y publicación."
    ],
    "tips": [
      "No esperes una mejora de calidad: PNG conserva el JPG tal como es, incluidos sus defectos.",
      "Ten presente el tamaño en fotografías; vuelve a JPG con la página PNG a JPG cuando la imagen terminada se publique o se envíe por correo.",
      "Si necesitas transparencia, convierte primero a PNG y quita el fondo después; un JPG no puede contener píxeles transparentes."
    ],
    "faqs": [
      {
        "q": "¿Convertir JPG a PNG mejora la calidad?",
        "a": "No. El PNG contiene exactamente los píxeles a los que se decodificó el JPG, incluidos los artefactos de compresión que tuviera. Lo que mejora es el futuro: guardar el PNG de nuevo nunca pierde más detalle, mientras que volver a guardar un JPG sí."
      },
      {
        "q": "¿Por qué el PNG pesa tanto más que el JPG?",
        "a": "Porque PNG carece de pérdida y las fotografías son difíciles de comprimir sin pérdida. Una foto de 500 KB en JPG suele ocupar de 2 a 4 MB en PNG. Los gráficos y las capturas de colores planos se comprimen mucho mejor."
      },
      {
        "q": "¿El PNG convertido tendrá fondo transparente?",
        "a": "No. JPG carece de transparencia, así que el PNG empieza totalmente opaco. Una vez en PNG puedes quitar el fondo en un editor y la transparencia se conservará, algo imposible en un JPG."
      },
      {
        "q": "¿Puedo convertir muchos JPG a la vez?",
        "a": "Sí. Añade varios archivos JPG, conviértelos juntos y descarga los PNG uno a uno o todos juntos en un ZIP."
      },
      {
        "q": "¿Mis imágenes se suben a algún sitio?",
        "a": "No. Tu navegador decodifica el JPG y escribe el PNG de forma local. Nada sale de tu dispositivo, sin cuentas ni marcas de agua."
      },
      {
        "q": "¿Cuándo conviene conservar el JPG?",
        "a": "Cuando la imagen está terminada y necesitas que pese poco: para correo, páginas web y compartir, JPG es el mejor formato final. PNG es para copias de trabajo, edición y transparencia."
      }
    ]
  }
};
