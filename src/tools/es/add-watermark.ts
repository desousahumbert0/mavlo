import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "anadir-marca-de-agua-a-imagen",
  texts: {
    name: "Añadir marca de agua a imagen",
    title: "Añadir marca de agua a imagen: texto o logo, gratis y privado",
    metaDescription: "Añade una marca de agua de texto o de logo a una o varias fotos. Elige posición, tamaño, opacidad y giro, o repítela por toda la imagen. En tu navegador.",
    h1: "Añadir marca de agua a imagen",
    tagline: "Pon tu texto o tu logo en las fotos, con la posición, el tamaño y la opacidad que elijas.",
  },
  keywords: ["añadir marca de agua", "marca de agua imagen", "marca de agua foto", "poner marca de agua", "marca de agua texto", "marca de agua logo", "proteger fotos", "copyright foto", "marca de agua en lote", "crear marca de agua"],
  content: {
    intro: [
        "Una marca de agua es una marca colocada sobre una foto para mostrar quién la hizo o para disuadir a otros de reutilizarla sin dar crédito. Esta herramienta añade un texto o un logo a una foto o a muchas a la vez. Eliges dónde va, qué tamaño tiene, cuán transparente es y si va inclinada, o puedes repetirla por toda la imagen como un patrón.",
        "La marca de agua se dibuja en tu navegador. Tus fotos no se suben, y cuando añades varias los resultados se empaquetan en un único archivo ZIP.",
      ],
      howTo: [
        "Suelta una o más fotos en el recuadro. La primera aparece en una vista previa en vivo.",
        "Elige Texto y escribe tu marca, o elige Logo y sube una imagen, idealmente un PNG con fondo transparente.",
        "Fija el tamaño, la opacidad, el giro y el margen, y luego elige una de las nueve posiciones o repite la marca por la imagen.",
        "Elige el formato y pulsa Descargar. Con varias fotos recibes un archivo ZIP.",
      ],
      howItWorks: {
        paragraphs: [
        "El texto se dibuja en negrita con el color que elijas. Su tamaño es un porcentaje del lado más corto de cada foto, así que la marca se ve proporcionalmente igual en una imagen pequeña y en una grande. Un logo se escala del mismo modo, según el ancho de la foto. La opacidad deja ver la foto a través de la marca y el giro puede inclinarla, lo que es útil para marcas en diagonal.",
        "La cuadrícula de nueve posiciones coloca la marca en una esquina, en un borde o en el centro, con un margen que puedes ajustar. La opción de repetir llena la imagen con la marca en un patrón alterno, que es mucho más difícil de recortar que una sola marca en una esquina, aunque cubre más de la imagen. Una opacidad baja ayuda a que la foto siga siendo agradable de ver.",
        "Una marca de agua disuade de la reutilización casual, pero no hace imposible copiar una foto. Cualquiera con conocimientos de edición puede quitar u ocultar una marca, sobre todo una en una esquina. JPG da los archivos más pequeños y PNG conserva cada píxel. Las fotos con marca de orientación del móvil se enderezan antes de añadir la marca, y las imágenes muy grandes se rechazan porque los navegadores no pueden dibujarlas.",
          "La marca de agua se dibuja sobre la propia imagen en tu navegador, en la posición, tamaño y opacidad que elijas, y queda grabada en el archivo exportado. Una marca en mosaico o en diagonal repetida por toda la imagen es mucho más difícil de recortar que un logotipo en una esquina, pero también tapa más la foto. Una vez exportada, la marca no se puede quitar limpiamente, así que conserva siempre tu original sin marcar.",
        ],
      },
      examples: [
        { title: "Marcar fotos de un portafolio", body: "Usa tu nombre con un tamaño del 5 % y una opacidad del 50 % en la esquina inferior derecha para una firma discreta." },
        { title: "Proteger vistas previas para un cliente", body: "Repite el texto en diagonal con baja opacidad para que la vista previa no pueda usarse en lugar de la foto final." },
        { title: "Poner marca a fotos de producto", body: "Sube tu logo como PNG transparente y colócalo en la esquina superior izquierda de todas las fotos de producto de una vez." },
        { title: "Pruebas que un cliente puede aprobar pero no usar", body: "Envía a un cliente una serie de retratos con un nombre en diagonal semitransparente por el centro: puede valorar expresiones y color, y encargar copias, sin llevarse una versión gratuita utilizable." },
      ],
      useCases: [
        "Firmar fotografías y obras de arte antes de compartirlas en línea.",
        "Proteger imágenes de vista previa enviadas a clientes.",
        "Añadir el logo de una tienda a fotos de producto en lote.",
        "Sellar documentos o capturas con una etiqueta como BORRADOR.",
        "Marcar las fotos de muestra de un catálogo para que la competencia no pueda llevárselas directamente.",
      ],
      tips: [
        "Usa un PNG transparente para logos y una opacidad media, de un 40 a un 60 por ciento, para que la marca se vea sin distraer.",
        "Para una protección mayor usa la opción de repetir y un ángulo en diagonal.",
        "Entre un 30 y un 40 % de opacidad es el punto ideal para pruebas: se ve con claridad sobre zonas oscuras y claras, pero la imagen de debajo aún se puede juzgar.",
      ],
      faqs: [
        { q: "¿Se suben mis fotos?", a: "No. La marca de agua se añade en tu navegador y tus fotos se quedan en tu dispositivo." },
        { q: "¿Puedo poner marca de agua a muchas fotos a la vez?", a: "Sí, hasta 50 fotos. Se guardan juntas en un único archivo ZIP." },
        { q: "¿Se puede quitar una marca de agua?", a: "Un editor decidido puede quitar o tapar una marca de agua. Repetirla por la imagen y usar algo de transparencia lo dificulta, pero nada es infalible." },
        { q: "¿Por qué se rechazó una foto?", a: "Los navegadores limitan el tamaño de la imagen que pueden dibujar. Las fotos extremadamente grandes se rechazan; reduce antes su tamaño." },
        { q: "¿Conserva las fotos originales?", a: "Sí. Tus archivos no se cambian. Las copias con marca de agua son archivos nuevos con el nombre seguido de -watermarked." },
        { q: "¿Se puede quitar la marca de agua de la imagen exportada?", a: "No limpiamente. Los píxeles marcados se sustituyen en el archivo exportado, así que quitar la marca significa reconstruir lo que había debajo. Esa es justo la función de una marca de agua, y también el motivo de guardar siempre el archivo original sin ella." },
      ],
  },
};
