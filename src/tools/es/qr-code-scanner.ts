import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "lector-de-codigos-qr",
  texts: {
    name: "Lector de códigos QR",
    title: "Escanear código QR desde una imagen: lector de QR online",
    metaDescription: "Sube una foto o una captura y lee el código QR que contiene. Mira el enlace, los datos wifi o el texto antes de decidir qué hacer. No se sube ni se abre nada.",
    h1: "Escanear código QR desde una imagen",
    tagline: "Lee códigos QR desde una imagen y mira qué contienen antes de abrir nada.",
  },
  keywords: ["lector qr", "escáner qr", "escanear qr", "leer código qr", "qr desde imagen", "qr desde captura", "decodificar qr", "lector de códigos de barras"],
  content: {
    intro: [
      "Un código QR puede esconder una dirección web, una contraseña wifi, una tarjeta de contacto o simplemente texto, y la cámara del móvil suele abrirlo enseguida. Este lector trabaja a partir de una imagen: sube una foto o una captura que contenga un código QR y te muestra qué contiene, sin abrir nada.",
      "Esa pausa es útil. A veces se usan códigos QR para llevar a la gente a webs falsas, así que ver primero la dirección completa y decidir tú si la visitas es más seguro. La imagen se lee dentro de tu navegador y nunca se sube.",
    ],
    howTo: [
      "Suelta una imagen en el recuadro o elige un archivo. Sirve una foto, una captura o una imagen guardada.",
      "Espera un momento mientras se lee la imagen. Aparece la vista previa y la herramienta busca códigos QR.",
      "Lee lo que contiene el código. Los enlaces, datos wifi, correos, teléfonos y tarjetas de contacto se etiquetan y se separan en sus partes.",
      "Copia el texto. Si es un enlace web, el botón «Abrir enlace» lo visita solo cuando lo pulsas.",
    ],
    howItWorks: {
      paragraphs: [
        "La herramienta pide primero al detector de códigos de barras integrado en tu navegador que busque códigos QR, lo que es rápido y maneja varios códigos en una imagen. No todos los navegadores tienen ese detector, así que cuando falta o no encuentra nada, se busca en la imagen con un pequeño decodificador por software que se ejecuta en tu navegador.",
        "El resultado es solo texto. La herramienta reconoce formatos comunes: direcciones web, datos wifi en formato WIFI:, enlaces mailto: y tel:, mensajes de texto, tarjetas de contacto (vCard) y ubicaciones geográficas. Cualquier otra cosa se muestra como texto sin más. No se abre nada automáticamente y solo se ofrecen enlaces web que empiezan por http o https.",
        "La lectura depende de la calidad de la imagen. Un código borroso, diminuto, cortado, curvo, con reflejos o mal iluminado puede no encontrarse, y un decodificador puede fallar con un código que la cámara de un móvil sí leería. Si no se encuentra, prueba con una imagen más nítida o más grande, recorta más cerca del código o hazle una foto de frente.",
        "El escáner lee códigos QR desde una imagen o tu cámara por completo en tu navegador: la imagen se analiza en tu dispositivo y el contenido del código se muestra como texto, así que un enlace sospechoso se puede leer antes de abrirlo. Esa vista previa es la forma segura de tratar los códigos que aparecen en sitios públicos, porque una pegatina puede esconder una dirección de pago o de suplantación bajo una etiqueta de aspecto genuino. Nada de lo que escaneas se envía a ningún sitio ni se guarda.",
      ],
    },
    examples: [
      { title: "Un código QR en una captura de pantalla", body: "Haz una captura del código, súbela aquí y lee la dirección a la que apunta antes de decidir si la visitas." },
      { title: "Un código QR wifi en un router", body: "Fotografíalo, sube la imagen y se muestran el nombre de la red y la contraseña, para que los teclees en un dispositivo que no puede escanear." },
      { title: "Un código en un folleto", body: "Sube una foto de frente del folleto. Si el enlace parece raro o la dirección está acortada, puedes decidir no abrirlo." },
      { title: "Comprobar un código en un parquímetro", body: "Escanea el código primero con esta herramienta y lee la dirección que contiene: si no es la página real de pago del ayuntamiento, no introduzcas los datos de la tarjeta." },
    ],
    useCases: [
      "Comprobar adónde lleva un código QR antes de visitarlo.",
      "Leer códigos de capturas, PDF e imágenes guardadas en un ordenador sin cámara de móvil.",
      "Recuperar una contraseña wifi de una imagen QR guardada.",
      "Copiar el texto de un código que no puedes escanear con una cámara.",
      "Recuperar el texto, el enlace o los datos de Wi-Fi de un código QR impreso en una foto o una captura de pantalla.",
    ],
    tips: [
      "Trata con cuidado los códigos de origen desconocido. Mira la dirección completa y el nombre de dominio antes de abrir un enlace.",
      "Para tener más opciones de que la lectura salga bien, usa una imagen nítida y bien iluminada en la que el código ocupe buena parte de la imagen.",
      "Si un código no se escanea, endereza la imagen, recorta más cerca del código y asegúrate de que no esté reflejado como un espejo, como les pasa a los códigos fotografiados a través de un cristal.",
    ],
    faqs: [
      { q: "¿Se sube mi imagen?", a: "No. La imagen se lee dentro de tu navegador y nunca sale de tu dispositivo." },
      { q: "¿Por qué no encontró mi código QR?", a: "Puede que la imagen esté demasiado borrosa, pequeña, oscura, inclinada o parcialmente tapada. Prueba con una imagen más clara, recorta más cerca del código o hazle una foto de frente y con buena luz." },
      { q: "¿Abre enlaces por sí sola?", a: "No. Solo muestra el contenido. Puedes pulsar «Abrir enlace» en las direcciones web, y los enlaces de otros tipos nunca se abren desde aquí." },
      { q: "¿También lee códigos de barras?", a: "No. Esta herramienta solo lee códigos QR." },
      { q: "¿Puede leer más de un código QR en una imagen?", a: "Si tu navegador tiene el detector de códigos de barras integrado, puede listar varios códigos. Si no, el decodificador de respaldo lee el primero que encuentre." },
      { q: "¿Es seguro escanear aquí un código QR desconocido?", a: "Sí, en el sentido de que escanear solo lee el contenido y te lo muestra como texto; nada se abre automáticamente. Lo que hagas con un enlace después es tu decisión, así que lee la dirección con cuidado antes de visitarla." },
    ],
  },
};
