import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "conversor-de-imagenes",
  texts: {
    name: "Conversor de formato de imagen",
    title: "Conversor de imágenes: JPG, PNG y WebP a cualquier formato",
    metaDescription: "Convierte imágenes entre JPG, PNG y WebP en tu navegador. Conserva la transparencia cuando el formato lo permite y avisa cuando no. Sin subir nada.",
    h1: "Conversor de formato de imagen",
    tagline: "Cambia imágenes entre JPG, PNG y WebP, con avisos claros de lo que cambia.",
  },
  keywords: ["conversor de imágenes", "convertir imagen", "jpg a png", "png a jpg", "webp a jpg", "jpg a webp", "png a webp", "webp a png", "jpeg a png", "formato de imagen", "cambiar formato"],
  presets: [
    { label: "JPG a PNG", query: "to=png", keywords: ["jpeg a png"] },
    { label: "PNG a JPG", query: "to=jpeg", keywords: ["png a jpeg"] },
    { label: "WebP a JPG", query: "to=jpeg", keywords: ["webp a jpeg"] },
    { label: "JPG a WebP", query: "to=webp", keywords: ["jpeg a webp"] },
    { label: "PNG a WebP", query: "to=webp" },
    { label: "WebP a PNG", query: "to=png" },
  ],
  content: {
    intro: [
      "JPG, PNG y WebP sirven para trabajos distintos. JPG es la opción habitual para fotografías, PNG conserva los bordes nítidos y la transparencia, y WebP puede hacer ambas cosas con menos peso. Este conversor cambia imágenes de cualquiera de ellos a cualquier otro, de una en una o en lote, y te dice qué cambiará con cada conversión.",
      "La conversión ocurre en tu navegador, así que tus imágenes no se suben. Cuando conviertes a un formato que no admite transparencia, la herramienta lo avisa, porque un PNG transparente guardado como JPG recibe un fondo blanco.",
    ],
    howTo: [
      "Suelta imágenes JPG, PNG o WebP en el recuadro o elígelas desde tu dispositivo.",
      "Elige el formato que quieres: JPG, PNG o WebP. Para JPG y WebP, ajusta la calidad.",
      "Lee las notas bajo los ajustes. Explican cualquier pérdida de transparencia o de detalle con los formatos elegidos.",
      "Pulsa Convertir y descarga cada archivo o todos en un ZIP.",
    ],
    howItWorks: {
      paragraphs: [
        "Tu navegador decodifica cada imagen a píxeles y luego la escribe de nuevo en el formato nuevo. No se adivina nada: los píxeles que ves son los que se guardan. Las fotos tomadas de lado con el móvil se giran al derecho y el resultado es un archivo nuevo, así que tu original no se toca.",
        "La transparencia es lo principal que puede cambiar. PNG y WebP pueden guardar un fondo transparente, pero JPG no, así que la herramienta rellena de blanco las zonas transparentes al guardar en JPG. Analiza la imagen y avisa solo cuando de verdad hay transparencia. En sentido contrario, de JPG a PNG o WebP, no aparece transparencia nueva.",
        "La calidad es lo otro que conviene saber. JPG siempre tiene pérdida y WebP se guarda con pérdida a la calidad que elijas aquí, así que convertir una imagen ya comprimida, por ejemplo de PNG a JPG o de JPG a WebP, descarta algo más de detalle. Convertir a PNG no tiene pérdida, pero no puede recuperar lo que ya se perdió.",
        "Convertir cambia el contenedor y la compresión, no la imagen en sí: los mismos píxeles se vuelven a codificar como JPG, PNG o WebP. Los formatos intercambian tamaño por funciones: el JPG es el más pequeño para fotos pero no tiene transparencia, el PNG conserva la transparencia y el texto perfectamente nítido a cambio de más tamaño, y el WebP suele ganar a ambos en tamaño manteniendo una opción de transparencia. Convertir un JPG a PNG no puede recuperar la calidad que el JPG ya descartó.",
      ],
      formula: "imagen → píxeles → codificar como JPG, PNG o WebP (con calidad %)",
    },
    examples: [
      { title: "Un logo transparente de PNG a JPG", body: "La herramienta avisa de que las zonas transparentes pasarán a blanco. Si necesitas la transparencia, convierte a WebP o conserva el PNG." },
      { title: "Una captura PNG grande a WebP", body: "WebP con una calidad de 80 a 90 suele dar un archivo mucho menor que el PNG en capturas y fotos, y conserva la transparencia si la hay." },
      { title: "Una imagen WebP que un programa antiguo rechaza", body: "Conviértela a JPG o PNG. Ambos se abren casi en todas partes." },
      { title: "Un logotipo que un formulario exige en JPG", body: "Convierte el logotipo PNG con transparencia a JPG para el formulario, eligiendo un color de fondo para que la zona transparente no se vuelva negra de repente." },
    ],
    useCases: [
      "Hacer utilizables en programas que esperan JPG o PNG las imágenes WebP de una web o de una aplicación de mensajería.",
      "Reducir imágenes para una web pasando las fotos a WebP.",
      "Conservar un fondo transparente pasando un logo aplanado a PNG o WebP.",
      "Preparar imágenes para un formulario o una imprenta que solo aceptan un formato.",
      "Pasar capturas de pantalla de PNG a JPG para que se adjunten rápido a correos y chats.",
    ],
    tips: [
      "Convierte desde el archivo original siempre que puedas. Cada conversión con pérdida en cadena añade un poco más de daño.",
      "Para fotos HEIC del iPhone, usa antes la herramienta HEIC a JPG.",
      "Guarda una copia maestra en un formato sin pérdida como PNG y convierte copias para cada uso; guardar el mismo JPG una y otra vez lo degrada poco a poco.",
    ],
    faqs: [
      { q: "¿Se suben mis imágenes?", a: "No. Tu navegador las decodifica y las vuelve a codificar de forma local y nunca salen de tu dispositivo." },
      { q: "¿Se conserva la transparencia al convertir?", a: "Entre PNG y WebP, sí. JPG no tiene transparencia, así que las zonas transparentes pasan a blanco, y la herramienta avisa cuando tu imagen tiene realmente píxeles transparentes." },
      { q: "¿Perderé calidad?", a: "Convertir a JPG o a WebP con pérdida descarta algo de detalle fino, controlado por el ajuste de calidad. Convertir a PNG no pierde más detalle, pero no puede restaurar lo que ya se había perdido." },
      { q: "¿Por qué mi PNG pesa más que el JPG del que viene?", a: "PNG guarda cada píxel exactamente, lo que va bien para gráficos pero es ineficiente para fotografías. Un JPG de la misma imagen suele pesar mucho menos." },
      { q: "¿Puedo convertir muchas imágenes a la vez?", a: "Sí. Añade varios archivos, conviértelos juntos y descárgalos uno a uno o en un ZIP." },
      { q: "¿Qué formato debería elegir?", a: "Fotos: JPG o WebP para los archivos más pequeños. Todo lo que tenga transparencia o texto y líneas nítidos: PNG, o WebP si el destino lo acepta. Cuando un sitio nombra un formato, usa ese." },
    ],
  },
};
