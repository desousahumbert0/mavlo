import type { ToolModule } from "../types";
import Tool from "./Tool";

export const tool: ToolModule = {
  config: {
    id: "docx-editor",
    category: "text-tools",
    glyph: "DOC",
    slugs: { en: "word-document-editor", es: "editor-de-documentos-word" },
    texts: {
      en: {
        name: "Word Document Editor",
        title: "Online Word Editor: Edit DOCX Files Free",
        metaDescription:
          "Open a Word .docx file, edit the text with basic formatting, lists, tables, links and images, and save it again as .docx. Runs in your browser; nothing is uploaded.",
        h1: "Word Document Editor (DOCX)",
        tagline: "Open a .docx, make your changes and save it again, without uploading anything.",
      },
      es: {
        "name": "Editor de documentos Word",
        "title": "Editor de Word online: edita archivos DOCX gratis",
        "metaDescription": "Abre un archivo .docx de Word, edita el texto con formato básico, listas, tablas, enlaces e imágenes y guárdalo de nuevo. En tu navegador, sin subir nada.",
        "h1": "Editor de documentos Word (DOCX)",
        "tagline": "Abre un .docx, haz tus cambios y guárdalo de nuevo, sin subir nada."
      },
    },
    keywords: ["docx editor", "word editor", "edit docx", "edit word document online", "open docx", "docx online", "word document", "doc editor", "write document", "text editor", "rich text editor", "docx viewer", "editor de word", "editar word", "editar docx", "abrir docx", "documento word", "procesador de texto", "editor de texto", "word online"],
    related: ["word-counter", "case-converter", "pdf-editor"],
    flags: { new: true, popular: true, recommended: true },
    updated: "2026-12-19",
  },
  content: {
    en: {
      intro: [
        "This is a basic word processor for .docx files that runs in your browser. Open a Word document, change the text, apply simple formatting, add lists, tables, links and images, and save the result as a new .docx file that opens in Word, LibreOffice and Google Docs. You can also start a blank document and write from scratch.",
        "The document is never uploaded. It is opened, edited and saved in your browser's memory, so private letters, contracts and CVs stay on your device. This is a light editor for everyday changes, and it is honest about what it cannot do: complex layouts do not survive the round trip, as explained below.",
      ],
      howTo: [
        "Press “Open .docx” and choose a Word document, or just start typing in the blank page.",
        "Use the toolbar for bold, italic, underline, headings, lists, alignment, links, tables and images. Undo and redo are there too.",
        "Check the word count under the page, and read the notice that appears if parts of the file could not be carried over.",
        "Type a file name and press Download .docx to save your document.",
      ],
      howItWorks: {
        paragraphs: [
          "A .docx file is a ZIP package of XML files. When you open one, the tool uses mammoth, an open-source converter, to turn the content into clean HTML, which you edit in the page as formatted text. When you save, the tool reads the edited text and builds a new .docx file from it with the open-source docx library. The new file is created from your edited text, not by patching the old file.",
          "That design is why the round trip is not perfect. The editor keeps the content and the common formatting: headings, paragraphs, bold, italic, underline, strikethrough, superscript and subscript, bullet and numbered lists, tables, links, images, and text alignment. It does not keep what lies outside that set: fonts, font sizes and colours, page size and margins, columns, headers and footers, page numbers, comments, tracked changes, footnotes, text boxes, shapes, equations and fields such as a table of contents. Saved files use a plain default style (Calibri 11 pt, A4 page).",
          "For that reason, use this editor to change the words of a document or to write a simple new one. For documents whose layout matters, such as a formatted report or a template, keep the original and make those edits in Word or LibreOffice. Only .docx files can be opened; older .doc files must be re-saved as .docx first, and password-protected files cannot be read. Pasted text is cleaned so that only simple formatting is kept.",
        ],
        formula: ".docx → HTML (mammoth) → your edits → .docx (docx library)",
      },
      examples: [
        { title: "Fixing a typo in a letter", body: "Open the letter, correct the text and download it. The paragraphs, bold text and lists stay as they were." },
        { title: "Writing a short document from scratch", body: "Start on the blank page, add a heading, a bulleted list and a table, and save it as a .docx to send to someone who uses Word." },
        { title: "Cleaning up copied text", body: "Paste text from a website. Only simple formatting is kept, so you can tidy it up and save it as a clean document." },
      ],
      useCases: [
        "Making quick text changes to a Word file when you do not have Word installed.",
        "Writing a simple letter, note or list and saving it as .docx.",
        "Turning copied web text into a clean, shareable document.",
        "Opening a .docx on a device where no word processor is available.",
      ],
      tips: [
        "Keep the original file. The editor never changes it, and your download is a separate new file.",
        "Open the saved file in your usual word processor to check the layout before sending it.",
      ],
      faqs: [
        { q: "Is my document uploaded?", a: "No. The file is opened and saved in your browser, and the text never reaches our servers." },
        { q: "Will my formatting stay the same?", a: "Common formatting does: headings, bold, italic, underline, lists, tables, links, images and alignment. Fonts, colours, page layout, headers, footers, comments and tracked changes are not kept." },
        { q: "Can I open .doc files?", a: "No, only .docx. Open an old .doc file in Word or LibreOffice, save it as .docx, and then open it here." },
        { q: "Can I use it for a document with a complex layout?", a: "It is not recommended. Because the saved file is rebuilt from the edited text, complex layouts are simplified. Edit those documents in a full word processor." },
        { q: "Does it work with password-protected files?", a: "No. A protected .docx cannot be read. Remove the password in your word processor first." },
        { q: "Can I edit a Word document online without installing Word?", a: "Yes. This editor runs entirely in your browser, so there is nothing to install and no account to create: open a .docx file, change the text and the basic formatting, and download the result as a new .docx that opens in Word, LibreOffice and Google Docs. The file is never uploaded, so it works on any computer, tablet or phone with a modern browser. It suits quick text changes and simple documents; for files whose layout matters, use a full word processor, because complex formatting is not kept." },
      ],
    },
    es: {
      "intro": [
        "Este es un procesador de textos básico para archivos .docx que funciona en tu navegador. Abre un documento de Word, cambia el texto, aplica formato sencillo, añade listas, tablas, enlaces e imágenes y guarda el resultado como un archivo .docx nuevo que se abre en Word, LibreOffice y Google Docs. También puedes empezar un documento en blanco y escribir desde cero.",
        "El documento nunca se sube. Se abre, se edita y se guarda en la memoria de tu navegador, así que las cartas, contratos y currículums privados se quedan en tu dispositivo. Es un editor ligero para cambios cotidianos y es sincero sobre lo que no puede hacer: los diseños complejos no sobreviven al viaje de ida y vuelta, como se explica más abajo."
      ],
      "howTo": [
        "Pulsa «Abrir .docx» y elige un documento de Word, o empieza a escribir en la página en blanco.",
        "Usa la barra de herramientas para negrita, cursiva, subrayado, títulos, listas, alineación, enlaces, tablas e imágenes. También están deshacer y rehacer.",
        "Mira el recuento de palabras bajo la página y lee el aviso que aparece si alguna parte del archivo no se pudo trasladar.",
        "Escribe un nombre de archivo y pulsa Descargar .docx para guardar tu documento."
      ],
      "howItWorks": {
        "paragraphs": [
          "Un archivo .docx es un paquete ZIP de archivos XML. Al abrir uno, la herramienta usa mammoth, un conversor de código abierto, para convertir el contenido en HTML limpio, que editas en la página como texto con formato. Al guardar, la herramienta lee el texto editado y construye un archivo .docx nuevo con la biblioteca de código abierto docx. El archivo nuevo se crea a partir de tu texto editado, no modificando el antiguo.",
          "Ese diseño es la razón de que el viaje de ida y vuelta no sea perfecto. El editor conserva el contenido y el formato habitual: títulos, párrafos, negrita, cursiva, subrayado, tachado, superíndices y subíndices, listas con viñetas y numeradas, tablas, enlaces, imágenes y la alineación del texto. No conserva lo que queda fuera de ese conjunto: tipos y tamaños de letra, colores, tamaño de página y márgenes, columnas, encabezados y pies de página, números de página, comentarios, control de cambios, notas al pie, cuadros de texto, formas, ecuaciones y campos como un índice. Los archivos guardados usan un estilo predeterminado sencillo (Calibri 11 pt, página A4).",
          "Por eso conviene usar este editor para cambiar las palabras de un documento o para escribir uno nuevo y sencillo. Para documentos en los que importa el diseño, como un informe con formato o una plantilla, conserva el original y haz esos cambios en Word o LibreOffice. Solo se pueden abrir archivos .docx; los .doc antiguos deben guardarse antes como .docx, y no se pueden leer los archivos protegidos con contraseña. El texto pegado se limpia para conservar solo el formato sencillo."
        ],
        "formula": ".docx → HTML (mammoth) → tus cambios → .docx (biblioteca docx)"
      },
      "examples": [
        {
          "title": "Corregir una errata en una carta",
          "body": "Abre la carta, corrige el texto y descárgala. Los párrafos, el texto en negrita y las listas se quedan como estaban."
        },
        {
          "title": "Escribir un documento corto desde cero",
          "body": "Empieza en la página en blanco, añade un título, una lista con viñetas y una tabla, y guárdalo como .docx para enviárselo a alguien que use Word."
        },
        {
          "title": "Limpiar texto copiado",
          "body": "Pega texto de una página web. Solo se conserva el formato sencillo, así que puedes ordenarlo y guardarlo como un documento limpio."
        }
      ],
      "useCases": [
        "Hacer cambios rápidos de texto en un archivo de Word cuando no tienes Word instalado.",
        "Escribir una carta, una nota o una lista sencilla y guardarla como .docx.",
        "Convertir texto copiado de la web en un documento limpio y fácil de compartir.",
        "Abrir un .docx en un dispositivo donde no hay ningún procesador de textos."
      ],
      "tips": [
        "Conserva el archivo original. El editor nunca lo modifica y lo que descargas es un archivo nuevo y aparte.",
        "Abre el archivo guardado en tu procesador de textos habitual para comprobar el diseño antes de enviarlo."
      ],
      "faqs": [
        {
          "q": "¿Mi documento se sube?",
          "a": "No. El archivo se abre y se guarda en tu navegador y el texto nunca llega a nuestros servidores."
        },
        {
          "q": "¿Se mantendrá el formato?",
          "a": "El formato habitual sí: títulos, negrita, cursiva, subrayado, listas, tablas, enlaces, imágenes y alineación. No se conservan tipos de letra, colores, diseño de página, encabezados, pies, comentarios ni control de cambios."
        },
        {
          "q": "¿Puedo abrir archivos .doc?",
          "a": "No, solo .docx. Abre el archivo .doc antiguo en Word o LibreOffice, guárdalo como .docx y ábrelo aquí."
        },
        {
          "q": "¿Sirve para un documento con un diseño complejo?",
          "a": "No se recomienda. Como el archivo guardado se reconstruye a partir del texto editado, los diseños complejos se simplifican. Edita esos documentos en un procesador de textos completo."
        },
        {
          "q": "¿Funciona con archivos protegidos con contraseña?",
          "a": "No. Un .docx protegido no se puede leer. Quita antes la contraseña en tu procesador de textos."
        },
        {
          "q": "¿Puedo editar un documento de Word online sin instalar Word?",
          "a": "Sí. Este editor funciona por completo en tu navegador, así que no hay nada que instalar ni ninguna cuenta que crear: abre un archivo .docx, cambia el texto y el formato básico y descarga el resultado como un .docx nuevo que se abre en Word, LibreOffice y Google Docs. El archivo nunca se sube, así que funciona en cualquier ordenador, tableta o móvil con un navegador moderno. Sirve para cambios rápidos de texto y documentos sencillos; para archivos en los que importa el diseño, usa un procesador de textos completo, porque el formato complejo no se conserva."
        }
      ]
    },
  },
  Tool,
};
