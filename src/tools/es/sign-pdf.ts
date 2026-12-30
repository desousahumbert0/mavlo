import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "firmar-pdf",
  texts: {
    name: "Firmar PDF",
    title: "Firmar PDF online: dibuja o sube tu firma",
    metaDescription: "Firma un PDF dibujando tu firma o subiendo una imagen de ella. Colócala en cualquier página, cambia su tamaño y descarga el archivo firmado. Gratis y privado.",
    h1: "Firmar PDF",
    tagline: "Dibuja o sube tu firma, colócala en la página y descarga el PDF firmado.",
  },
  keywords: ["firmar pdf", "firmar pdf online", "añadir firma a pdf", "dibujar firma", "firma electronica pdf", "poner firma en pdf", "rellenar y firmar pdf", "firmar pdf gratis", "subir firma", "insertar firma pdf"],
  content: {
    intro: [
        "Firmar un documento solía significar imprimirlo, firmarlo a mano y escanearlo de nuevo. Con esta herramienta puedes hacerlo en pantalla: dibuja tu firma con el dedo, un lápiz óptico o el ratón, o sube una foto de una firma en papel, arrástrala al lugar correcto de cualquier página de tu PDF y descarga el archivo firmado. Es una forma rápida de firmar un contrato, un formulario, una autorización o un albarán.",
        "Todo ocurre en tu navegador. El PDF y tu firma no se suben nunca, y no se guarda nada al cerrar la página.",
      ],
      howTo: [
        "Suelta tu PDF en el recuadro. Aparece la primera página.",
        "Crea tu firma: dibújala en el panel y pulsa Usar esta firma, o sube una imagen de ella y ajusta cuánto papel se elimina.",
        "Ve a la página correcta, pulsa Añadir firma a esta página, arrástrala a su sitio y usa el control de tamaño.",
        "Pulsa Descargar PDF firmado. Puedes colocar varias firmas, en una página o en todas.",
      ],
      howItWorks: {
        paragraphs: [
        "Tu firma dibujada se guarda como una imagen PNG transparente, recortada a sus bordes, de modo que solo la tinta se coloca sobre el documento. Si subes una foto, la herramienta vuelve transparentes los píxeles claros del papel y conserva la tinta oscura; el control ajusta cuánta fuerza se aplica, y puedes cambiar el color de la tinta a negro, azul o rojo. Fotografía la firma sobre papel blanco liso y con buena luz para el resultado más limpio.",
        "La firma se añade al PDF como una imagen en la posición y el tamaño que elegiste, medidos sobre la página tal como se muestra, de modo que las páginas giradas se tratan correctamente. El resto del documento, incluidos textos, imágenes y campos de formulario, se mantiene como estaba. El archivo original no se modifica: descargas uno nuevo.",
        "Es una firma visual. Coloca una imagen de tu escritura en la página, lo que se acepta en muchos documentos cotidianos, pero no es una firma con certificado digital. No demuestra criptográficamente quién firmó ni que el archivo no se cambiara después. Para contratos que exigen una firma electrónica cualificada, usa un servicio de firma certificado.",
          "La firma que dibujas o escribes se coloca en la página como una imagen y se aplana dentro del PDF, así que lo que ves es exactamente lo que verá el siguiente lector en cualquier visor. Es una firma visual, el equivalente electrónico de firmar un papel impreso, no una firma digital criptográfica con certificado: muestra quién firmó y dónde, pero por sí sola no demuestra que el documento no se alterara después.",
        ],
      },
      examples: [
        { title: "Firmar un contrato de alquiler", body: "Abre el PDF, dibuja tu firma, ve a la última página y arrastra la firma sobre la línea de firma." },
        { title: "Rubricar todas las páginas", body: "Crea una firma pequeña, pulsa Añadir a todas las páginas y reduce su tamaño para que quede en el margen de cada página." },
        { title: "Usar una firma escaneada", body: "Sube una foto de tu firma sobre papel blanco, sube el control de eliminación de papel hasta que desaparezca el fondo y colócala." },
        { title: "Firmar un contrato de alquiler desde el móvil", body: "Abre el contrato, dibuja tu firma una vez, colócala en la línea de firma de la última página, añade la fecha como texto y devuelve el PDF firmado en minutos." },
      ],
      useCases: [
        "Firmar contratos, formularios y autorizaciones sin imprimir.",
        "Añadir una firma de aprobación a una factura o un albarán.",
        "Rubricar todas las páginas de un documento.",
        "Reutilizar rápidamente la misma firma en varios archivos.",
        "Poner las iniciales en cada página de un acuerdo y firmar la última antes de devolverlo por correo.",
      ],
      tips: [
        "Dibuja la firma algo más grande de lo necesario y redúcela con el control; se mantiene nítida.",
        "Comprueba el archivo final abriéndolo en un visor de PDF antes de enviarlo.",
        "Firma con la vista ampliada y dibuja despacio: el trazo se suaviza, y una firma dibujada a un tamaño cómodo se reduce con más limpieza que una dibujada diminuta.",
      ],
      faqs: [
        { q: "¿Se sube mi PDF o mi firma?", a: "No. Ambos se quedan en tu navegador y no se envía nada a ningún servidor." },
        { q: "¿Es una firma legalmente válida?", a: "Es una imagen de tu firma manuscrita. Muchos documentos cotidianos la aceptan, pero no es una firma con certificado digital. Para documentos que exigen una firma electrónica cualificada, usa un servicio certificado." },
        { q: "¿Puedo firmar varias páginas?", a: "Sí. Añade una firma en cualquier página, o usa Añadir a todas las páginas, y luego mueve o cambia el tamaño de cada una." },
        { q: "¿Funciona con un PDF protegido con contraseña?", a: "No. Quita primero la contraseña y luego firma el archivo." },
        { q: "¿Cambia el resto de mi PDF?", a: "No. El contenido se queda como estaba y la firma se añade encima. Descargas un archivo nuevo y tu original no se toca." },
        { q: "¿Esta firma tiene validez legal?", a: "En muchos sitios una firma visual como esta se acepta para acuerdos cotidianos y tiene la misma intención que firmar un papel. No es una firma electrónica cualificada con certificado. Para documentos de mucho valor o regulados, comprueba qué exige la otra parte o la normativa de tu país." },
      ],
  },
};
