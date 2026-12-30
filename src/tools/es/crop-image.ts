import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "recortar-imagen",
  texts: {
    name: "Recortar imagen",
    title: "Recortar imagen online: recorte gratis con proporciones y giro",
    metaDescription: "Recorta una foto a 1:1, 4:5, 16:9 o forma libre, y gírala o voltéala. Arrastra el recuadro, ve el tamaño exacto y descarga en PNG, JPG o WebP. Sin subir nada.",
    h1: "Recortar imagen",
    tagline: "Recorta una foto con una proporción o forma libre, gírala y descárgala en tu navegador.",
  },
  keywords: ["recortar imagen", "recortar foto", "recortar imagen online", "recorte cuadrado", "recortar para instagram", "proporcion 1:1", "proporcion 16:9", "girar imagen", "voltear imagen", "cortar foto"],
  content: {
    intro: [
        "Recortar elimina las partes de una imagen que no necesitas para que el sujeto destaque o la imagen se ajuste a una forma requerida. Esta herramienta te permite elegir una proporción como 1:1 para una foto de perfil, 4:5 para una publicación en redes o 16:9 para una miniatura de vídeo, o recortar libremente. Arrastra el recuadro sobre la parte que quieres conservar, gira o voltea la imagen si está al revés y descarga el resultado.",
        "La imagen se recorta en tu navegador con un lienzo de dibujo. El archivo no se sube a ningún servidor y tu original no cambia: descargas un archivo nuevo.",
      ],
      howTo: [
        "Suelta una foto en el recuadro. Aparece con el recuadro de recorte ya ajustado a la proporción elegida.",
        "Elige una proporción (Libre, 1:1, 4:5, 16:9 y más) o déjalo libre, y gira o voltea la imagen si hace falta.",
        "Arrastra el recuadro para moverlo, arrastra una esquina para cambiar el tamaño o usa las flechas del teclado para ajustes finos. Abajo ves el tamaño en píxeles.",
        "Elige PNG, JPG o WebP, pulsa Recortar imagen y descarga la imagen nueva.",
      ],
      howItWorks: {
        paragraphs: [
        "Cuando eliges una proporción, el recuadro mantiene esa relación entre ancho y alto al cambiar su tamaño y siempre se queda dentro de la imagen. El recorte se corta de la imagen a resolución completa, no de la vista previa, así que conservas todos los píxeles del recuadro. Una foto de 4000 por 3000 recortada con un recuadro 1:1 de 3000 píxeles da una imagen de 3000 por 3000.",
        "Girar da vueltas a la imagen en pasos de 90 grados y voltear la refleja de izquierda a derecha. Ambas cosas ocurren antes del recorte, así que lo que ves es lo que obtienes. Las fotos con marca de orientación de la cámara del móvil se enderezan automáticamente al abrirlas.",
        "PNG conserva cada píxel exactamente y admite transparencia, lo que va bien para gráficos y capturas. JPG da archivos más pequeños para fotografías, con un control de calidad, y rellena de blanco cualquier zona transparente. WebP es aún más pequeño en navegadores modernos. Las imágenes muy grandes se rechazan porque los navegadores no pueden crear lienzos por encima de cierto tamaño, y la herramienta lo dice en lugar de fallar en silencio.",
          "Recortar descarta los píxeles que quedan fuera del encuadre que elijas y guarda lo que queda como una imagen nueva; nada se estira ni se inventa. Fijar la proporción, como 1:1 para una foto de perfil o 16:9 para una miniatura de vídeo, bloquea las proporciones del marco mientras arrastras, así que el resultado encaja exactamente en su destino. Recortar no puede añadir detalle: un recorte pequeño de una foto grande se verá más suave cuando se muestre en grande.",
        ],
        formula: "proporción = ancho ÷ alto\n1:1 → 1, 4:5 → 0,8, 16:9 → 1,778",
      },
      examples: [
        { title: "Una foto de perfil", body: "Elige 1:1, centra el recuadro en la cara y descarga una imagen cuadrada lista para cualquier cuenta." },
        { title: "Una publicación vertical de Instagram", body: "Elige 4:5 y arrastra el recuadro sobre la parte de la foto que quieres mostrar; el resultado conserva la resolución completa." },
        { title: "Una miniatura de YouTube", body: "Elige 16:9, recorta la zona clave del fotograma y guarda como JPG al 90 % de calidad para un archivo pequeño." },
        { title: "Una foto de perfil cuadrada desde una foto de grupo", body: "Bloquea la proporción 1:1, arrastra el marco alrededor de una cara en una foto de grupo y exporta un avatar cuadrado y limpio, sin los hombros de nadie más." },
      ],
      useCases: [
        "Hacer versiones cuadradas o verticales de una foto para redes sociales.",
        "Quitar bordes molestos de una captura de pantalla o de un escaneo.",
        "Preparar una miniatura o un banner con una forma fija.",
        "Enderezar una foto girada y recortarla de una sola vez.",
        "Reducir una captura de pantalla a la única ventana o mensaje de error que necesitas enviar a soporte.",
      ],
      tips: [
        "Recorta primero y cambia el tamaño después: recortar conserva todo el detalle y reducir el tamaño aligera el archivo.",
        "Usa las flechas del teclado, con Mayús para pasos mayores, para colocar el recuadro con exactitud.",
        "Recorta con generosidad la primera vez y afina en una segunda pasada; siempre puedes recortar más el resultado, pero no recuperar píxeles ya cortados.",
      ],
      faqs: [
        { q: "¿Se sube mi imagen?", a: "No. El recorte se hace en tu navegador y la imagen nunca sale de tu dispositivo." },
        { q: "¿Recortar reduce la calidad?", a: "PNG conserva los píxeles exactamente. JPG y WebP vuelven a comprimir la imagen, así que elige una calidad alta si necesitas conservar el detalle." },
        { q: "¿Puedo recortar a un tamaño exacto en píxeles?", a: "El recuadro muestra su tamaño en píxeles. Para obtener un tamaño exacto, recorta con la proporción que necesitas y luego usa el Redimensionador de imágenes para fijar las dimensiones finales." },
        { q: "¿Por qué se rechazó mi imagen?", a: "Los navegadores limitan el tamaño de la superficie de dibujo que pueden crear. Las imágenes extremadamente grandes, de más de unos 100 megapíxeles, se rechazan. Reduce primero el tamaño." },
        { q: "¿Puedo recortar un círculo?", a: "Esta herramienta hace recortes rectangulares. Las fotos de perfil circulares las hace el sitio que las muestra, así que un recorte cuadrado es la entrada correcta." },
        { q: "¿Recortar reduce la calidad de la imagen?", a: "Los píxeles dentro del marco se conservan sin cambios, así que la zona recortada no pierde calidad. Lo que cambia es el tamaño al que puede mostrarse: una región pequeña ampliada a pantalla completa se verá suave, porque hay menos píxeles para repartir." },
      ],
  },
};
