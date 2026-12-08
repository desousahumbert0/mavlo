import type { Locale } from "@/i18n/config";

export type Labels = {
  dropEmpty: string;
  dropOpen: string;
  dropHint: string;
  choose: string;
  opening: string;
  errNotPdf: string;
  errTooBig: string;
  errTooManyPages: string;
  errPassword: string;
  errUnreadable: string;
  errNotImage: string;
  errLastPage: string;
  errInvalidResult: string;
  errSaveFailed: string;
  errSaveChars: string;
  errSaveOther: string;
  confirmDelete: string;
  toolGroup: string;
  modeSelect: string;
  modeText: string;
  modeHighlight: string;
  modeCover: string;
  modeImage: string;
  size: string;
  textColour: string;
  highlightColour: string;
  boxColour: string;
  zoomOut: string;
  zoomIn: string;
  download: string;
  saving: string;
  hintText: string;
  hintHighlight: string;
  hintCover: string;
  hintImageReady: string;
  hintImageNeeded: string;
  hintSelect: string;
  itemsAdded: (n: number) => string;
  nothingSelected: string;
  selected: string;
  kinds: Record<"text" | "image" | "highlight" | "cover", string>;
  smaller: string;
  larger: string;
  deleteItem: string;
  badChars: string;
  done: string;
  pagesCount: (n: number) => string;
  formTitle: string;
  formHint: string;
  readOnly: string;
  none: string;
  pageOf: string;
  pageAria: string;
  rotate: string;
  rotateAria: string;
  rotateBlocked: string;
  rotateTitle: string;
  moveUp: string;
  moveDown: string;
  del: string;
  delAria: string;
  textAria: string;
  imageAlt: string;
};

const en: Labels = {
  dropEmpty: "Drop a PDF here",
  dropOpen: "Open a different PDF",
  dropHint: "Edited on your device. Nothing is uploaded.",
  choose: "Choose PDF",
  opening: "Opening the document…",
  errNotPdf: "Please choose a PDF file.",
  errTooBig: "This file is {size}. Files up to {max} can be opened here.",
  errTooManyPages: "This document has {n} pages. Up to {max} pages can be edited at a time.",
  errPassword: "This PDF is password-protected. Remove the password first, then try again.",
  errUnreadable: "This file could not be read. It may be damaged or not a real PDF.",
  errNotImage: "Please choose a PNG or JPG image.",
  errLastPage: "A PDF needs at least one page.",
  errInvalidResult: "The edited file did not pass the validity check, so it is not offered. Your original is unchanged.",
  errSaveFailed: "The PDF could not be saved.",
  errSaveChars: "Some characters cannot be written with this font.",
  errSaveOther: "It may use a feature this editor cannot handle.",
  confirmDelete: "This page has items you added. Delete the page and those items?",
  toolGroup: "Tool",
  modeSelect: "Select",
  modeText: "Text",
  modeHighlight: "Highlight",
  modeCover: "Cover",
  modeImage: "Image",
  size: "Size",
  textColour: "Text colour",
  highlightColour: "Highlight colour",
  boxColour: "Box colour",
  zoomOut: "Zoom out",
  zoomIn: "Zoom in",
  download: "Download PDF",
  saving: "Saving…",
  hintText: "Click on the page and type. Click away to finish.",
  hintHighlight: "Drag over the area to highlight.",
  hintCover: "Drag to draw a box. It only covers the page; the text underneath stays in the file.",
  hintImageReady: "Click on the page to place the image.",
  hintImageNeeded: "Choose a PNG or JPG image first.",
  hintSelect: "Click an item to select it, drag to move it, press Delete to remove it.",
  itemsAdded: (n) => `${n} ${n === 1 ? "item" : "items"} added`,
  nothingSelected: "Nothing selected",
  selected: "Selected: {kind}",
  kinds: { text: "text", image: "image", highlight: "highlight", cover: "cover box" },
  smaller: "Smaller",
  larger: "Larger",
  deleteItem: "Delete item",
  badChars: "These characters cannot be written with the built-in font: {chars}. Replace them, or the PDF cannot be saved.",
  done: "Downloaded {name} · {pages} · {size} · checked as a valid PDF.",
  pagesCount: (n) => `${n} ${n === 1 ? "page" : "pages"}`,
  formTitle: "Form fields ({n})",
  formHint: "Values are saved into the fields when you download. Filled values appear in the downloaded file, not in the preview below.",
  readOnly: " (read only)",
  none: "(none)",
  pageOf: "Page {i} of {n}",
  pageAria: "Page {i}",
  rotate: "⟳ Rotate",
  rotateAria: "Rotate page {i}",
  rotateBlocked: "Remove the items on this page before rotating it",
  rotateTitle: "Rotate 90° clockwise",
  moveUp: "Move page {i} up",
  moveDown: "Move page {i} down",
  del: "Delete",
  delAria: "Delete page {i}",
  textAria: "Text to add",
  imageAlt: "Added image",
};

const es: Labels = {
  dropEmpty: "Suelta un PDF aquí",
  dropOpen: "Abrir otro PDF",
  dropHint: "Se edita en tu dispositivo. No se sube nada.",
  choose: "Elegir PDF",
  opening: "Abriendo el documento…",
  errNotPdf: "Elige un archivo PDF.",
  errTooBig: "Este archivo pesa {size}. Aquí se pueden abrir archivos de hasta {max}.",
  errTooManyPages: "Este documento tiene {n} páginas. Se pueden editar hasta {max} páginas a la vez.",
  errPassword: "Este PDF está protegido con contraseña. Quita primero la contraseña y vuelve a intentarlo.",
  errUnreadable: "No se pudo leer este archivo. Puede estar dañado o no ser un PDF de verdad.",
  errNotImage: "Elige una imagen PNG o JPG.",
  errLastPage: "Un PDF necesita al menos una página.",
  errInvalidResult: "El archivo editado no superó la comprobación de validez, así que no se ofrece. Tu original no ha cambiado.",
  errSaveFailed: "No se pudo guardar el PDF.",
  errSaveChars: "Algunos caracteres no se pueden escribir con esta fuente.",
  errSaveOther: "Puede usar una función que este editor no admite.",
  confirmDelete: "Esta página tiene elementos que añadiste. ¿Borrar la página y esos elementos?",
  toolGroup: "Herramienta",
  modeSelect: "Seleccionar",
  modeText: "Texto",
  modeHighlight: "Resaltar",
  modeCover: "Tapar",
  modeImage: "Imagen",
  size: "Tamaño",
  textColour: "Color del texto",
  highlightColour: "Color del resaltado",
  boxColour: "Color de la caja",
  zoomOut: "Alejar",
  zoomIn: "Acercar",
  download: "Descargar PDF",
  saving: "Guardando…",
  hintText: "Haz clic en la página y escribe. Haz clic fuera para terminar.",
  hintHighlight: "Arrastra sobre la zona que quieres resaltar.",
  hintCover: "Arrastra para dibujar una caja. Solo tapa la página: el texto de debajo sigue en el archivo.",
  hintImageReady: "Haz clic en la página para colocar la imagen.",
  hintImageNeeded: "Elige primero una imagen PNG o JPG.",
  hintSelect: "Haz clic en un elemento para seleccionarlo, arrástralo para moverlo y pulsa Supr para quitarlo.",
  itemsAdded: (n) => `${n} ${n === 1 ? "elemento añadido" : "elementos añadidos"}`,
  nothingSelected: "Nada seleccionado",
  selected: "Seleccionado: {kind}",
  kinds: { text: "texto", image: "imagen", highlight: "resaltado", cover: "caja que tapa" },
  smaller: "Más pequeña",
  larger: "Más grande",
  deleteItem: "Borrar elemento",
  badChars: "Estos caracteres no se pueden escribir con la fuente integrada: {chars}. Sustitúyelos o no se podrá guardar el PDF.",
  done: "Descargado {name} · {pages} · {size} · comprobado como PDF válido.",
  pagesCount: (n) => `${n} ${n === 1 ? "página" : "páginas"}`,
  formTitle: "Campos del formulario ({n})",
  formHint: "Los valores se guardan en los campos al descargar. Los datos rellenados aparecen en el archivo descargado, no en la vista previa de abajo.",
  readOnly: " (solo lectura)",
  none: "(ninguno)",
  pageOf: "Página {i} de {n}",
  pageAria: "Página {i}",
  rotate: "⟳ Girar",
  rotateAria: "Girar la página {i}",
  rotateBlocked: "Quita los elementos de esta página antes de girarla",
  rotateTitle: "Girar 90° a la derecha",
  moveUp: "Subir la página {i}",
  moveDown: "Bajar la página {i}",
  del: "Borrar",
  delAria: "Borrar la página {i}",
  textAria: "Texto que añadir",
  imageAlt: "Imagen añadida",
};

export const labelsFor = (locale: Locale): Labels => (locale === "es" ? es : en);
