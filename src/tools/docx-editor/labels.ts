import type { Locale } from "@/i18n/config";

export type Labels = {
  dropTitle: string;
  dropHint: string;
  dropButton: string;
  opening: string;
  errNotDocx: string;
  errTooBig: string;
  errOldDoc: string;
  errNotDocxFile: string;
  errUnreadable: string;
  errOpen: string;
  errLink: string;
  errImageType: string;
  errImageBig: string;
  errSave: string;
  confirmNew: string;
  opened: string;
  saved: string;
  simplified: string;
  toolbar: string;
  paragraphStyle: string;
  normal: string;
  h1: string;
  h2: string;
  h3: string;
  bold: string;
  italic: string;
  underline: string;
  strike: string;
  bullets: string;
  bulletsShort: string;
  numbers: string;
  numbersShort: string;
  outdent: string;
  indent: string;
  alignLeft: string;
  alignCentre: string;
  alignRight: string;
  justify: string;
  insertLink: string;
  removeLink: string;
  insertTable: string;
  insertImage: string;
  clearFormat: string;
  undo: string;
  redo: string;
  linkAddress: string;
  applyLink: string;
  rows: string;
  columns: string;
  documentLabel: string;
  words: (n: number) => string;
  characters: string;
  fileName: string;
  newDoc: string;
  download: string;
  saving: string;
};

const en: Labels = {
  dropTitle: "Open a Word document (.docx)",
  dropHint: "Or skip this and write on the blank page below. Nothing is uploaded.",
  dropButton: "Open .docx",
  opening: "Opening the document…",
  errNotDocx: "Please choose a Word document with the .docx extension.",
  errTooBig: "This file is {size}. Files up to {max} can be opened here.",
  errOldDoc: "Old .doc files cannot be opened. Open the file in Word or LibreOffice, save it as .docx, and try again.",
  errNotDocxFile: "This does not look like a .docx file. A .docx is a ZIP package, and this file is not one.",
  errUnreadable: "This .docx file could not be read. It may be damaged or password-protected.",
  errOpen: "This file could not be opened.",
  errLink: "Enter a link that starts with https://, http://, mailto: or tel:",
  errImageType: "Please choose a PNG, JPG, GIF or WebP image.",
  errImageBig: "This image is {size}. Images up to {max} can be added.",
  errSave: "The document could not be saved as .docx. Try removing images or unusual content and save again.",
  confirmNew: "Start a new document? Unsaved changes in this one will be lost.",
  opened: "Opened {name} ({size}). Complex formatting such as fonts, colours, headers and footers is not carried over.",
  saved: "Saved {name}.docx ({size}). Open it in your word processor to check the layout.",
  simplified: "Some content was simplified ({n})",
  toolbar: "Formatting",
  paragraphStyle: "Paragraph style",
  normal: "Normal text",
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  bold: "Bold",
  italic: "Italic",
  underline: "Underline",
  strike: "Strikethrough",
  bullets: "Bulleted list",
  bulletsShort: "• List",
  numbers: "Numbered list",
  numbersShort: "1. List",
  outdent: "Decrease indent",
  indent: "Increase indent",
  alignLeft: "Align left",
  alignCentre: "Align centre",
  alignRight: "Align right",
  justify: "Justify",
  insertLink: "Insert link",
  removeLink: "Remove link",
  insertTable: "Insert table",
  insertImage: "Insert image",
  clearFormat: "Clear formatting",
  undo: "Undo",
  redo: "Redo",
  linkAddress: "Link address",
  applyLink: "Apply link",
  rows: "Rows",
  columns: "Columns",
  documentLabel: "Document",
  words: (n) => `${n} ${n === 1 ? "word" : "words"}`,
  characters: "characters",
  fileName: "File name",
  newDoc: "New document",
  download: "Download .docx",
  saving: "Saving…",
};

const es: Labels = {
  dropTitle: "Abrir un documento de Word (.docx)",
  dropHint: "O sáltate este paso y escribe en la página en blanco de abajo. No se sube nada.",
  dropButton: "Abrir .docx",
  opening: "Abriendo el documento…",
  errNotDocx: "Elige un documento de Word con la extensión .docx.",
  errTooBig: "Este archivo pesa {size}. Aquí se pueden abrir archivos de hasta {max}.",
  errOldDoc: "No se pueden abrir archivos .doc antiguos. Ábrelo en Word o LibreOffice, guárdalo como .docx y vuelve a intentarlo.",
  errNotDocxFile: "Esto no parece un archivo .docx. Un .docx es un paquete ZIP y este archivo no lo es.",
  errUnreadable: "No se pudo leer este archivo .docx. Puede estar dañado o protegido con contraseña.",
  errOpen: "No se pudo abrir este archivo.",
  errLink: "Escribe un enlace que empiece por https://, http://, mailto: o tel:",
  errImageType: "Elige una imagen PNG, JPG, GIF o WebP.",
  errImageBig: "Esta imagen pesa {size}. Se pueden añadir imágenes de hasta {max}.",
  errSave: "No se pudo guardar el documento como .docx. Prueba a quitar imágenes o contenido poco habitual y guarda de nuevo.",
  confirmNew: "¿Empezar un documento nuevo? Se perderán los cambios sin guardar de este.",
  opened: "Abierto {name} ({size}). El formato complejo, como tipos de letra, colores, encabezados y pies de página, no se conserva.",
  saved: "Guardado {name}.docx ({size}). Ábrelo en tu procesador de textos para comprobar el diseño.",
  simplified: "Parte del contenido se simplificó ({n})",
  toolbar: "Formato",
  paragraphStyle: "Estilo de párrafo",
  normal: "Texto normal",
  h1: "Título 1",
  h2: "Título 2",
  h3: "Título 3",
  bold: "Negrita",
  italic: "Cursiva",
  underline: "Subrayado",
  strike: "Tachado",
  bullets: "Lista con viñetas",
  bulletsShort: "• Lista",
  numbers: "Lista numerada",
  numbersShort: "1. Lista",
  outdent: "Reducir sangría",
  indent: "Aumentar sangría",
  alignLeft: "Alinear a la izquierda",
  alignCentre: "Centrar",
  alignRight: "Alinear a la derecha",
  justify: "Justificar",
  insertLink: "Insertar enlace",
  removeLink: "Quitar enlace",
  insertTable: "Insertar tabla",
  insertImage: "Insertar imagen",
  clearFormat: "Borrar formato",
  undo: "Deshacer",
  redo: "Rehacer",
  linkAddress: "Dirección del enlace",
  applyLink: "Aplicar enlace",
  rows: "Filas",
  columns: "Columnas",
  documentLabel: "Documento",
  words: (n) => `${n} ${n === 1 ? "palabra" : "palabras"}`,
  characters: "caracteres",
  fileName: "Nombre del archivo",
  newDoc: "Documento nuevo",
  download: "Descargar .docx",
  saving: "Guardando…",
};

export const labelsFor = (locale: Locale): Labels => (locale === "es" ? es : en);
