import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "generador-de-contrasenas",
  texts: {
    name: "Generador de contraseñas",
    title: "Generador de contraseñas: seguras, aleatorias y privadas",
    metaDescription: "Genera contraseñas aleatorias y seguras de 8 a 64 caracteres con mayúsculas, minúsculas, números y símbolos. Mira su fortaleza en bits y cópiala con un clic.",
    h1: "Generador de contraseñas",
    tagline: "Contraseñas aleatorias y seguras, creadas en tu dispositivo y nunca enviadas a ningún sitio.",
  },
  keywords: ["contraseña", "generador", "contraseña aleatoria", "contraseña segura", "clave segura", "generar contraseña", "wifi", "pin", "passphrase"],
  content: {
    intro: [
      "Una contraseña fuerte es larga, aleatoria y distinta en cada cuenta. Este generador crea justo eso: elige una longitud de 8 a 64 caracteres, marca qué tipos de caracteres incluir y pulsa Generar. La contraseña aparece al instante con un medidor de fortaleza, y un clic la copia al portapapeles.",
      "Las contraseñas se crean en tu navegador con el generador de números aleatorios seguro que trae tu dispositivo, la misma fuente que usa el software criptográfico. No se envía nada a nuestros servidores, ni se registra ni se guarda: la contraseña existe solo en tu pantalla hasta que cierras la página.",
    ],
    howTo: [
      "Mueve el control para elegir la longitud. Para la mayoría de cuentas, 16 caracteres o más es una buena opción.",
      "Marca los tipos de caracteres que quieres: minúsculas, mayúsculas, números y símbolos.",
      "Pulsa Generar para una contraseña nueva cuando quieras. Cada pulsación crea una completamente nueva.",
      "Mira el medidor de fortaleza, pulsa Copiar y pega la contraseña en tu gestor de contraseñas o en el formulario de registro.",
    ],
    howItWorks: {
      paragraphs: [
        "La fortaleza se mide en bits de entropía, que indican cuántos intentos necesitaría un atacante. En una contraseña de caracteres aleatorios, la entropía es la longitud multiplicada por el logaritmo en base 2 del número de caracteres entre los que se elige. Añadir un tipo de carácter amplía ese conjunto, y añadir un carácter más aumenta la entropía aún más.",
        "Cada carácter se elige con una selección aleatoria uniforme que evita el sesgo del módulo, y la contraseña incluye siempre al menos un carácter de cada tipo seleccionado. Después se mezclan los caracteres para que los garantizados no estén siempre en la misma posición.",
        "Como guía aproximada, menos de 40 bits es débil, 60 bits resiste ataques casuales y 80 bits o más es muy fuerte incluso frente a hardware dedicado. La seguridad real también depende de no reutilizar contraseñas y de dónde se guardan. Un gestor de contraseñas recuerda por ti las largas y aleatorias.",
        "Las contraseñas se generan con el generador de números aleatorios criptográfico de tu navegador, la misma fuente de aleatoriedad que el navegador usa para su propia seguridad, y no con funciones matemáticas corrientes que podrían predecirse. La longitud importa más que los símbolos exóticos: cada carácter extra multiplica el número de combinaciones, así que una contraseña larga de letras y dígitos supera a una corta llena de símbolos. Nada de lo que generas se transmite ni se guarda; cerrar la pestaña lo borra.",
      ],
      formula: "entropía (bits) = longitud × log2(tamaño del conjunto de caracteres)\nejemplo: 16 caracteres de 87 símbolos ≈ 103 bits",
    },
    examples: [
      { title: "Una contraseña para una cuenta de correo", body: "Usa 20 caracteres con los cuatro tipos activados. La fortaleza ronda los 129 bits, mucho más de lo que se puede adivinar, y un gestor de contraseñas puede recordarla." },
      { title: "Una contraseña que debes teclear a mano", body: "Activa «Evitar caracteres parecidos» para que se excluyan I, l, 1, O, 0 y o, y usa 16 caracteres. Es mucho más fácil de leer y de teclear sin errores." },
      { title: "La clave de una red wifi", body: "Usa 24 caracteres solo con letras y números si algún dispositivo tiene problemas con los símbolos, y compártela con las visitas mediante un código QR." },
      { title: "Una contraseña para el Wi-Fi de casa", body: "Genera una contraseña de 20 caracteres con símbolos, apúntala para el cajón junto al router, y los invitados dejan de necesitar la misma que usas para el correo." },
    ],
    useCases: [
      "Crear una contraseña única para cada cuenta online nueva.",
      "Sustituir contraseñas débiles o repetidas tras una filtración de datos.",
      "Generar una clave wifi, la contraseña de una base de datos o un secreto de API.",
      "Preparar contraseñas para familiares o una cuenta compartida de equipo.",
      "Crear una contraseña única para una cuenta nueva mientras un gestor de contraseñas la guarda por ti.",
    ],
    tips: [
      "Usa una contraseña distinta para cada cuenta y guárdalas en un gestor de contraseñas de confianza.",
      "Activa la verificación en dos pasos allí donde se ofrezca. Te protege incluso si se filtra una contraseña.",
      "Genera una contraseña por cuenta y deja que un gestor las recuerde; una contraseña fuerte reutilizada en dos sitios solo es tan segura como el sitio más débil.",
    ],
    faqs: [
      { q: "¿Son realmente aleatorias y privadas las contraseñas?", a: "Sí. Se generan en tu navegador con el generador aleatorio criptográficamente seguro de tu dispositivo. Esta web nunca envía ni guarda la contraseña." },
      { q: "¿Qué longitud debe tener una contraseña?", a: "Al menos 12 caracteres para cuentas normales y 16 o más para el correo, la banca y todo lo que protege otras cuentas. La longitud aporta más seguridad que los símbolos raros." },
      { q: "¿Qué significan las etiquetas de fortaleza?", a: "Se basan en bits de entropía: por debajo de 28 es muy débil, de 28 a 40 débil, de 40 a 60 aceptable, de 60 a 80 fuerte y 80 o más muy fuerte. Suponen que la contraseña es aleatoria y no se reutiliza." },
      { q: "¿Por qué debo incluir al menos un tipo de carácter?", a: "Una contraseña necesita caracteres con los que construirse. Si desmarcas todo, la herramienta mantiene marcado el último tipo para poder crear siempre una contraseña." },
      { q: "¿Es seguro usar una contraseña generada para cuentas importantes?", a: "Sí, y es lo recomendable, siempre que la guardes de forma segura, por ejemplo en un gestor de contraseñas, y no la reutilices en otro sitio." },
      { q: "¿Qué longitud debe tener una contraseña?", a: "Al menos 16 caracteres para cualquier cosa que importe. Con un generador y un gestor haciendo el trabajo de recordar, la longitud es seguridad gratuita: una contraseña aleatoria de 20 caracteres está muy lejos del alcance de la fuerza bruta, mientras que la mezcla exacta de símbolos importa mucho menos." },
    ],
  },
};
