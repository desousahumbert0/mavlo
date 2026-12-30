import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "generador-de-codigos-qr",
  texts: {
    name: "Generador de códigos QR",
    title: "Generador de códigos QR gratis: enlaces, wifi y más",
    metaDescription: "Crea códigos QR para enlaces, texto, wifi, correo, teléfonos y contactos. Colores y tamaño a tu gusto, descarga en PNG y SVG. Sin registro y sin caducidad.",
    h1: "Generador de códigos QR",
    tagline: "Códigos QR estáticos para enlaces, wifi, contactos y más. Gratis y sin caducidad.",
  },
  keywords: ["qr", "código qr", "código de barras", "wifi qr", "url a qr", "enlace a qr", "vcard", "contacto qr", "escanear", "generador qr", "svg"],
  content: {
    intro: [
      "Un código QR es un código de barras cuadrado que la cámara de un móvil lee en un instante. Este generador crea códigos para enlaces web, texto, redes wifi, mensajes de correo, números de teléfono y tarjetas de contacto. Escribe el contenido, ajusta los colores y el tamaño y descarga el código como imagen PNG o como archivo SVG escalable.",
      "Los códigos que se crean aquí son estáticos: la información está guardada en el propio dibujo. Eso significa que nunca caducan, no tienen límite de escaneos y siguen funcionando aunque esta web desaparezca. Nada de lo que escribes se envía a un servidor, porque el código se dibuja en tu navegador.",
    ],
    howTo: [
      "Elige qué debe contener el código: un enlace o texto, wifi, correo, teléfono o contacto.",
      "Rellena los campos. La vista previa se actualiza al instante.",
      "Elige colores, tamaño y corrección de errores. Mantén módulos oscuros sobre fondo claro para una lectura más fiable.",
      "Descarga en PNG para pantallas y documentos, o en SVG para imprimir a cualquier tamaño, y prueba el código con tu móvil antes de usarlo.",
    ],
    howItWorks: {
      paragraphs: [
        "Un código QR codifica texto como un patrón de cuadrados oscuros y claros, más una corrección de errores integrada que permite al lector recuperar los datos aunque parte del código esté sucia o dañada. Hay cuatro niveles: L recupera cerca del 7 % del código, M cerca del 15 %, Q cerca del 25 % y H cerca del 30 %. Los niveles altos resisten más daño, pero hacen el código más denso.",
        "El generador construye el texto en el formato que reconocen los móviles. Un código wifi contiene el nombre de la red, la contraseña y el tipo de seguridad, así que al escanearlo se ofrece unirse a la red. Un código de correo abre un mensaje con la dirección, el asunto y el cuerpo rellenados. Un código de contacto usa el formato vCard, por lo que el móvil ofrece guardarlo.",
        "Los lectores necesitan contraste y una zona de silencio, el margen en blanco alrededor del código. Lo más seguro es un código oscuro sobre fondo claro con un margen de al menos cuatro módulos. La herramienta avisa si los colores se parecen demasiado. Los códigos invertidos (claro sobre oscuro) fallan en muchas aplicaciones lectoras.",
        "El código que se genera aquí es estático: los propios datos quedan codificados en el patrón de cuadrados, siguiendo el estándar QR, así que el código nunca caduca y no depende de que este sitio siga en línea. Más datos significan un código más denso con cuadrados más pequeños, y por eso las direcciones largas conviene acortarlas antes de imprimir. La corrección de errores va incorporada, así que un código con un logotipo pequeño en el centro o una esquina rozada suele seguir escaneándose.",
      ],
      formula: "texto → bytes → bloques de corrección de errores → matriz de módulos → imagen (PNG o SVG)",
    },
    examples: [
      { title: "Un enlace a tu web en un folleto", body: "Elige «Enlace o texto», pega la dirección y descarga el SVG. Imprímelo con al menos 2 cm (unos ¾ de pulgada) de ancho." },
      { title: "Un código wifi para invitados", body: "Elige «Wi-Fi», escribe el nombre de la red y la contraseña e imprime el código. Las visitas lo escanean y se conectan sin teclear la contraseña." },
      { title: "Una tarjeta de contacto para una tarjeta de visita", body: "Elige «Contacto» y escribe tu nombre, teléfono, correo y web. Al escanear el código se ofrece guardarte como contacto." },
      { title: "Wi-Fi para los clientes de un café", body: "Crea un código con el nombre y la contraseña de la red, imprímelo para las mesas, y los clientes se conectan con un escaneo en lugar de teclear una contraseña larga." },
    ],
    useCases: [
      "Vincular material impreso, envases y carteles con una web, una carta o un formulario.",
      "Compartir el acceso wifi con invitados sin deletrear una contraseña.",
      "Poner datos de contacto o un correo en una tarjeta de visita.",
      "Pasar un enlace largo o un fragmento de texto entre un ordenador y un móvil.",
      "Poner un código en un cartel o un menú que abra una página, un mapa o un formulario de reserva.",
    ],
    tips: [
      "Prueba siempre el código terminado con al menos un móvil, en el tamaño y el lugar donde se usará.",
      "Usa un enlace corto. Cuantos menos caracteres, más sencillo el código y más fácil de escanear a distancia.",
      "Prueba el código impreso desde la distancia a la que la gente lo escaneará de verdad; si la dirección es larga, usa un enlace corto para que el patrón quede grueso y fácil de leer.",
    ],
    faqs: [
      { q: "¿Caducan estos códigos QR?", a: "No. Son estáticos, así que los datos están guardados en el propio código. No hay cuenta, seguimiento ni redirección que pueda dejar de funcionar, y no hay límite de escaneos." },
      { q: "¿Es gratis para uso comercial?", a: "Sí. Puedes usar los códigos que crees para fines personales y comerciales, sin marca de agua." },
      { q: "¿Qué tamaño debo imprimir un código QR?", a: "Como regla, haz el código de al menos 2 × 2 cm. Para escanear a distancia, calcula unos 10 cm de ancho por cada metro de distancia. Descarga el SVG para imprimir nítido a cualquier tamaño." },
      { q: "¿Qué nivel de corrección de errores elijo?", a: "Media es un buen valor por defecto. Elige Cuartil o Alta si el código se imprimirá en superficies rugosas o puede rozarse. Los niveles más altos hacen el código más denso, así que mantén el contenido corto." },
      { q: "¿Se guarda en algún sitio el contenido de mi código QR?", a: "No. El código se dibuja en tu navegador. Lo que escribes no se nos envía, lo que hace la herramienta adecuada para contraseñas wifi y datos de contacto." },
      { q: "¿Puedo poner mi logotipo en el centro del código?", a: "Sí, dentro de unos límites. Los códigos QR toleran que una parte del patrón quede tapada gracias a la corrección de errores. Mantén el logotipo modesto, usa el nivel de corrección más alto y prueba siempre la impresión final con un teléfono real." },
    ],
  },
};
