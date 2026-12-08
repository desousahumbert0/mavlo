import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "pdf-editor",
    category: "pdf-tools",
    glyph: "✎",
    slugs: { en: "pdf-editor", es: "editor-de-pdf" },
    texts: {
      en: {
        name: "PDF Editor",
        title: "PDF Editor: Add Text, Fill Forms, Rotate & Reorder Pages",
        metaDescription:
          "View a PDF and add text, highlights and images, fill form fields, rotate, reorder and delete pages. Works in your browser and nothing is uploaded.",
        h1: "PDF Editor and Viewer",
        tagline: "Fill, annotate and rearrange a PDF on your own device. Nothing is uploaded.",
      },
      es: {
        "name": "Editor de PDF",
        "title": "Editor de PDF: añade texto, rellena formularios y gira páginas",
        "metaDescription": "Visualiza un PDF y añade texto, resaltados e imágenes, rellena formularios y gira, ordena o borra páginas. Funciona en tu navegador y no se sube nada.",
        "h1": "Editor y visor de PDF",
        "tagline": "Rellena, anota y reorganiza un PDF en tu propio dispositivo. No se sube nada."
      },
    },
    keywords: ["pdf editor", "edit pdf", "fill pdf", "pdf form filler", "sign pdf", "add text to pdf", "annotate pdf", "highlight pdf", "rotate pdf", "delete pdf pages", "reorder pdf pages", "pdf viewer", "write on pdf", "editor de pdf", "editar pdf", "rellenar pdf", "firmar pdf", "anotar pdf", "resaltar pdf", "girar pdf", "borrar páginas pdf", "ordenar páginas pdf", "visor de pdf", "escribir en un pdf"],
    related: ["merge-pdf", "jpg-to-pdf", "docx-editor"],
    flags: { new: true, popular: true, recommended: true },
    updated: "2026-10-31",
  },
  content: {
    en: {
      intro: [
        "This is a basic PDF editor and viewer that runs entirely in your browser. Open a PDF and you can read it, type text anywhere on a page, highlight passages, cover parts of a page with a box, place an image such as a scanned signature, fill in form fields, and rotate, reorder or delete pages. Then you download the changed copy.",
        "Your document is never uploaded. It is opened, edited and saved in your browser's memory, which makes the tool suitable for contracts, applications and other private papers. It is a light editor for common jobs, not a replacement for a full desktop program, and the limits are described honestly below.",
      ],
      howTo: [
        "Drop a PDF onto the box. The pages appear below the toolbar.",
        "Pick a tool: Text, Highlight, Cover or Image. Click or drag on a page to place it. Use Select to move or delete what you added.",
        "To fill a form, open the Form fields panel and type the values. To change the page set-up, use the buttons above each page to rotate, move or delete it.",
        "Press Download PDF. The tool checks that the result is a valid PDF before offering it.",
      ],
      howItWorks: {
        paragraphs: [
          "The pages are drawn on screen by pdf.js, the open-source PDF engine used by Firefox. What you add is kept as a list of objects placed over the page, measured in points from the top-left corner of the page as you see it. When you download, the editor uses pdf-lib to write those objects into a copy of the original file in the right places, including on pages that are rotated.",
          "This is an editor for adding, not for rewriting. It does not let you change the text that is already in the PDF, because PDF files store text as positioned fragments, not as flowing paragraphs. To correct existing text, cover it with a box and type over it, or change the original document and export it again.",
          "Be careful with the Cover tool: it places a box on top of the page, and the text underneath is still in the file, so it can be selected and copied. It is not a way to remove confidential information. Added text uses the built-in Helvetica font, which covers Western European languages; characters from other alphabets, such as Greek, Cyrillic, Arabic or Chinese, cannot be written and the tool tells you which ones. Form fields keep their original look, and filled values are saved so that they can still be edited later. Password-protected PDFs cannot be opened. Very large documents use a lot of memory in the browser.",
        ],
        formula: "added object position = points from the top-left of the page as displayed",
      },
      examples: [
        { title: "Filling in a printed form", body: "Choose Text, click on each line of the form and type. If the PDF has real form fields, use the Form fields panel instead and the values go into the fields." },
        { title: "Signing a contract", body: "Place a photo or scan of your signature with the Image tool, move it to the signature line and download the signed copy." },
        { title: "Tidying a scan", body: "Rotate pages that came out sideways, delete blank pages and move a page to its right place, then download the result." },
      ],
      useCases: [
        "Filling in forms and applications without printing them.",
        "Adding a signature image, a date or a short note to a document.",
        "Highlighting the important parts of a document before sharing it.",
        "Fixing the page order, orientation or length of a scanned PDF.",
      ],
      tips: [
        "Keep the original file. The editor never changes it, and you can start again at any time by opening it again.",
        "Zoom in before placing small items so that they land exactly where you want them.",
      ],
      faqs: [
        { q: "Is my PDF uploaded to a server?", a: "No. The file is opened and changed in your browser and never leaves your device." },
        { q: "Can I edit the text that is already in the PDF?", a: "No. This tool adds text, highlights, boxes and images and rearranges pages. Existing text cannot be rewritten. To change it, edit the source document and export a new PDF." },
        { q: "Does the Cover tool remove information permanently?", a: "No. It draws a box on top of the content, and the original text is still inside the file. Do not use it to hide confidential information." },
        { q: "Why can I not type some characters?", a: "Added text uses the Helvetica font, which supports Western European alphabets. Other alphabets, and emoji, cannot be written, and the tool lists the characters it cannot use." },
        { q: "Does it work with forms that have fields?", a: "Yes. If the PDF contains form fields, they appear in the Form fields panel and the values you enter are saved into the fields. Fields in some very old or unusual PDFs may not be recognised." },
      ],
    },
    es: {
      "intro": [
        "Este es un editor y visor de PDF básico que funciona por completo en tu navegador. Abre un PDF y podrás leerlo, escribir texto en cualquier parte de una página, resaltar pasajes, tapar zonas con una caja, colocar una imagen como una firma escaneada, rellenar campos de formulario y girar, reordenar o borrar páginas. Después descargas la copia modificada.",
        "Tu documento nunca se sube. Se abre, se edita y se guarda en la memoria de tu navegador, así que es adecuado para contratos, solicitudes y otros papeles privados. Es un editor ligero para tareas habituales, no un sustituto de un programa de escritorio completo, y sus límites se explican con claridad más abajo."
      ],
      "howTo": [
        "Suelta un PDF en el recuadro. Las páginas aparecen debajo de la barra de herramientas.",
        "Elige una herramienta: Texto, Resaltar, Tapar o Imagen. Haz clic o arrastra sobre una página para colocarla. Usa Seleccionar para mover o borrar lo que añadiste.",
        "Para rellenar un formulario, abre el panel de campos del formulario y escribe los valores. Para cambiar la estructura, usa los botones de encima de cada página para girarla, moverla o borrarla.",
        "Pulsa Descargar PDF. La herramienta comprueba que el resultado sea un PDF válido antes de ofrecértelo."
      ],
      "howItWorks": {
        "paragraphs": [
          "Las páginas se dibujan en pantalla con pdf.js, el motor de PDF de código abierto que usa Firefox. Lo que añades se guarda como una lista de objetos colocados sobre la página, medidos en puntos desde la esquina superior izquierda de la página tal como la ves. Al descargar, el editor usa pdf-lib para escribir esos objetos en una copia del archivo original en los lugares correctos, también en páginas giradas.",
          "Es un editor para añadir, no para reescribir. No permite cambiar el texto que ya está en el PDF, porque los PDF guardan el texto como fragmentos posicionados y no como párrafos que fluyen. Para corregir texto existente, tápalo con una caja y escribe encima, o cambia el documento original y expórtalo de nuevo.",
          "Ten cuidado con la herramienta Tapar: coloca una caja encima de la página, pero el texto de debajo sigue en el archivo y se puede seleccionar y copiar. No sirve para eliminar información confidencial. El texto añadido usa la fuente Helvetica integrada, que cubre los idiomas de Europa occidental; no se pueden escribir caracteres de otros alfabetos, como griego, cirílico, árabe o chino, y la herramienta te indica cuáles. Los campos de formulario conservan su aspecto original y los valores rellenados se guardan para poder editarlos después. No se pueden abrir PDF con contraseña. Los documentos muy grandes consumen mucha memoria del navegador."
        ],
        "formula": "posición del objeto añadido = puntos desde la esquina superior izquierda de la página mostrada"
      },
      "examples": [
        {
          "title": "Rellenar un formulario impreso",
          "body": "Elige Texto, haz clic en cada línea del formulario y escribe. Si el PDF tiene campos de formulario reales, usa en su lugar el panel de campos y los valores irán a los campos."
        },
        {
          "title": "Firmar un contrato",
          "body": "Coloca una foto o un escaneo de tu firma con la herramienta Imagen, muévela a la línea de la firma y descarga la copia firmada."
        },
        {
          "title": "Ordenar un escaneo",
          "body": "Gira las páginas que salieron de lado, borra las páginas en blanco y mueve una página a su sitio. Luego descarga el resultado."
        }
      ],
      "useCases": [
        "Rellenar formularios y solicitudes sin imprimirlos.",
        "Añadir una imagen de firma, una fecha o una nota breve a un documento.",
        "Resaltar las partes importantes de un documento antes de compartirlo.",
        "Corregir el orden, la orientación o la longitud de un PDF escaneado."
      ],
      "tips": [
        "Conserva el archivo original. El editor nunca lo modifica y puedes empezar de nuevo en cualquier momento abriéndolo otra vez.",
        "Acerca el zoom antes de colocar elementos pequeños para que queden exactamente donde quieres."
      ],
      "faqs": [
        {
          "q": "¿Mi PDF se sube a un servidor?",
          "a": "No. El archivo se abre y se modifica en tu navegador y nunca sale de tu dispositivo."
        },
        {
          "q": "¿Puedo editar el texto que ya está en el PDF?",
          "a": "No. Esta herramienta añade texto, resaltados, cajas e imágenes y reorganiza páginas. El texto existente no se puede reescribir. Para cambiarlo, edita el documento de origen y exporta un PDF nuevo."
        },
        {
          "q": "¿La herramienta Tapar elimina la información de forma permanente?",
          "a": "No. Dibuja una caja encima del contenido y el texto original sigue dentro del archivo. No la uses para ocultar información confidencial."
        },
        {
          "q": "¿Por qué no puedo escribir algunos caracteres?",
          "a": "El texto añadido usa la fuente Helvetica, que admite los alfabetos de Europa occidental. No se pueden escribir otros alfabetos ni emojis, y la herramienta enumera los caracteres que no puede usar."
        },
        {
          "q": "¿Funciona con formularios que tienen campos?",
          "a": "Sí. Si el PDF contiene campos de formulario, aparecen en el panel de campos y los valores que escribas se guardan en ellos. Los campos de algunos PDF muy antiguos o poco habituales pueden no reconocerse."
        }
      ]
    },
  },
  Tool,
};
