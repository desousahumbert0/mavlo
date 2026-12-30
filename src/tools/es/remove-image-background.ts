import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "quitar-fondo-de-imagen",
  texts: {
    name: "Quitar fondo de imagen",
    title: "Quitar fondo de imagen en fotos de personas: PNG gratis",
    metaDescription: "Quita el fondo de una foto de una persona y descarga un PNG transparente. Funciona en tu navegador con MediaPipe, así que tu foto no se sube. Gratis.",
    h1: "Quitar fondo de imagen",
    tagline: "Recorta a una persona de una foto y guarda un PNG transparente, en tu navegador.",
  },
  keywords: ["quitar fondo", "quitar fondo de imagen", "eliminar fondo", "fondo transparente", "remove bg", "recortar persona", "png transparente", "borrar fondo", "fondo foto perfil", "recorte de foto"],
  content: {
    intro: [
        "Un fondo transparente te permite colocar a una persona sobre un color nuevo, un diseño o una imagen distinta. Esta herramienta quita el fondo de una foto de una persona: encuentra a la persona en la imagen, vuelve transparente todo lo demás y te deja descargar el resultado como PNG. También puedes rellenar el fondo de blanco o del color que quieras, y ajustar lo suave que es el borde.",
        "El recorte se hace en tu navegador con MediaPipe Selfie Segmentation, un modelo de código abierto de Google con licencia Apache 2.0. Los archivos del modelo se sirven desde esta web, tu foto no se sube nunca y ningún tercero la recibe.",
      ],
      howTo: [
        "Suelta una foto de una persona en el recuadro. Un retrato o un selfie funciona mejor.",
        "Espera unos segundos. La primera vez se cargan el motor y el modelo; después es rápido.",
        "Mira la vista previa sobre el fondo ajedrezado. Ajusta la suavidad del borde y elige un fondo transparente, blanco o de color.",
        "Pulsa Descargar PNG para guardar la imagen.",
      ],
      howItWorks: {
        paragraphs: [
        "El modelo mira la imagen y, para cada píxel, estima cuán probable es que pertenezca a una persona. Eso da una máscara suave. Después la herramienta afina la máscara con una curva suave: los píxeles claramente dentro de la persona se quedan totalmente visibles, los claramente fuera se vuelven transparentes y una banda fina intermedia se mezcla. El control de suavidad fija el ancho de esa banda: un valor bajo da un borde nítido y uno alto da un borde difuminado que va bien con el pelo.",
        "Es un modelo para personas, entrenado con fotos de personas, normalmente de cara a la cámara y delante del fondo. No es un quitafondos general: no recortará un producto, una mascota ni un coche, y la herramienta te avisa cuando encuentra casi nada de persona en la imagen. Las escenas con mucha gente, las poses inusuales, los mechones de pelo muy finos, las gafas con reflejos y un fondo parecido a la ropa pueden dejar bordes toscos, así que revisa siempre la vista previa.",
        "El resultado se guarda como PNG, que admite transparencia. Las fotos grandes se reducen para que el lado más largo sea como máximo de 3000 píxeles, lo que mantiene el trabajo rápido y protege la memoria de tu navegador. Para un archivo más pequeño, puedes comprimir el PNG después o convertirlo con el Conversor de imágenes.",
          "La herramienta ejecuta un modelo de aprendizaje automático en tu navegador que clasifica cada píxel como sujeto o fondo, y corta por ese contorno. Funciona mejor con fotos de personas o productos con un perfil claro sobre un fondo contrastado. El pelo, el cristal, el humo y los objetos pegados al cuerpo son los casos difíciles para cualquier quitafondos, porque sus bordes están de verdad mezclados con el fondo en los píxeles originales.",
        ],
      },
      examples: [
        { title: "Una foto de perfil", body: "Quita el fondo de un selfie y rellénalo con un color liso de tu marca para un avatar limpio." },
        { title: "Una foto tipo carné", body: "Elige fondo blanco para un aspecto liso y uniforme; revisa los bordes alrededor del pelo antes de usarla." },
        { title: "Un recorte para un diseño", body: "Descarga el PNG transparente y coloca a la persona sobre un cartel, una diapositiva o una miniatura." },
        { title: "Un retrato limpio para la página de la empresa", body: "Quita el fondo de la foto de un empleado y coloca el recorte sobre el color de la marca en una herramienta de diseño, sin sesión de estudio y sin subir fotos de empleados al servidor de un desconocido." },
      ],
      useCases: [
        "Hacer fotos de perfil y avatares con fondo liso o de color.",
        "Preparar el recorte de una persona para una miniatura, un cartel o una presentación.",
        "Sustituir un fondo desordenado en un retrato.",
        "Crear un PNG transparente para usarlo en una herramienta de diseño.",
        "Recortar un producto de una foto de escritorio desordenada para colocarlo sobre un fondo blanco y limpio de tienda.",
      ],
      tips: [
        "Usa una foto bien iluminada en la que la persona destaque del fondo; da el borde más limpio.",
        "Sube la suavidad del borde para el pelo y bájala para los bordes nítidos de la ropa.",
        "Una foto contra una pared lisa y con luz uniforme da el borde más limpio; los fondos recargados y el contraluz son donde aparecen los flecos.",
      ],
      faqs: [
        { q: "¿Se sube mi foto?", a: "No. El recorte se hace en tu navegador. Los archivos del modelo vienen de esta web y tu imagen se queda en tu dispositivo." },
        { q: "¿Funciona con objetos, productos o mascotas?", a: "No. El modelo está hecho para encontrar personas. Con objetos quitará la mayor parte de la imagen. Usa una foto de una persona." },
        { q: "¿Por qué los bordes del pelo salen toscos?", a: "El pelo fino es difícil para cualquier herramienta automática. Aumenta la suavidad del borde y usa una foto con buena luz y un fondo liso." },
        { q: "¿Qué formatos de archivo puedo usar?", a: "Fotos JPG, PNG y WebP. El resultado es un PNG." },
        { q: "¿Es gratis para uso comercial?", a: "La herramienta es gratuita. El modelo tiene licencia Apache 2.0. Eres responsable de tener los derechos de las fotos que editas." },
        { q: "¿Por qué desapareció parte de mi pelo o de mi ropa?", a: "Los detalles finos o semitransparentes, como el pelo suelto, el encaje o el cristal, se mezclan con el fondo a nivel de píxel, y el modelo tiene que adivinar. Un fondo más liso y una luz suave y uniforme hacen que el contorno sea mucho más fácil de encontrar." },
      ],
  },
};
