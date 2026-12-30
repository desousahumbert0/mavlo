import type { Dictionary } from "../dictionary";

const es: Dictionary = {
  nav: {
    allTools: "Todas las herramientas",
    skip: "Saltar al contenido",
    home: "Inicio",
    language: "Idioma",
    theme: "Cambiar entre modo claro y oscuro",
    menu: "Abrir menú de herramientas",
    closeMenu: "Cerrar menú",
    menuTitle: "Herramientas por categoría",
  },
  search: {
    label: "Buscar herramientas",
    placeholder: "Busca herramientas, p. ej. “convertir kg” o “editor pdf”",
    noResults: "Ninguna herramienta coincide con esa búsqueda. Prueba con otra palabra.",
    tool: "Herramienta",
    shortcut: "Atajo",
  },
  home: {
    title: "{brand}: herramientas online gratis para PDF, Word y más",
    description:
      "Herramientas online rápidas y gratuitas que funcionan en tu navegador: editor de PDF y de Word, calculadoras, conversores, compresor de imágenes, códigos QR y más. Sin registro y sin subir archivos.",
    h1: "Herramientas online gratuitas que funcionan en tu navegador",
    subtitle:
      "Editores de PDF y Word, calculadoras, conversores y herramientas de imagen. Todo se ejecuta en tu dispositivo, así que tus archivos siguen siendo privados y los resultados aparecen al instante.",
    categories: "Explora por categoría",
    popular: "Herramientas populares",
    newTools: "Herramientas nuevas",
    new: "Novedades",
    recommended: "Recomendadas",
    quick: "Lo más usado",
    showcaseTitle: "Las herramientas, en acción",
    showcaseText:
      "Herramientas reales del catálogo, funcionando en directo y listas para abrir. Todo funciona en tu navegador: sin subidas, sin registro, y el resultado se produce en tu propio dispositivo, así que ni un documento confidencial sale de tus manos.",
    showcaseOpen: "Abrir herramienta",
    featuresTitle: "Por qué usar las herramientas online gratuitas de Mavlo",
    aboutTitle: "¿Qué es Mavlo?",
    aboutText:
      "Mavlo es una colección de herramientas online gratuitas para los pequeños trabajos de cada día: editar un PDF antes de enviarlo, reducir una foto para un formulario, calcular un porcentaje, convertir una talla de calzado o convertir un clip de vídeo en un GIF. Existe porque esos trabajos suelen significar o instalar un programa que usarás una sola vez, o subir tus archivos a un sitio web en el que no tienes motivos para confiar. Cada herramienta aquí se ejecuta por completo en tu navegador, usando la potencia de tu propio teléfono u ordenador, así que tus archivos nunca se suben a un servidor, y no hay nada que instalar ni ninguna cuenta que crear. El catálogo está organizado como la gente busca ayuda: calculadoras para los números de cada día, conversores para unidades y tallas, y herramientas dedicadas para imágenes, PDF, texto, audio y vídeo. Cada página de herramienta explica en lenguaje claro qué hace y cómo funciona, muestra ejemplos prácticos y responde a las preguntas que la gente hace de verdad, incluidos los límites honestos de lo que la herramienta no puede hacer. Y como el trabajo se hace en tu dispositivo, los resultados suelen ser instantáneos, y las herramientas siguen funcionando sin conexión una vez cargada la página.",
    browse: "Encuentra la herramienta que necesitas",
    browseHint: "Todas las herramientas, agrupadas por categoría.",
    viewAll: "Ver todas",
    badges: ["100 % gratis", "Sin registro", "Tus archivos no salen de tu dispositivo"],
    ctaTitle: "¿Buscas algo concreto?",
    ctaText: "Mira todas las herramientas en una sola lista, agrupadas por categoría, o usa el buscador para saltar directamente a la que necesitas.",
    ctaButton: "Ver todas las herramientas",
    features: [
      {
        title: "Privado por diseño",
        text: "Los archivos y el texto se procesan dentro de tu navegador, en tu propio dispositivo. No se sube nada a ningún servidor, no se guarda nada, y al cerrar la pestaña no queda rastro. Por eso las herramientas son seguras para contratos, nóminas, escaneos de documentos de identidad y fotos familiares.",
      },
      {
        title: "Rápido en cualquier móvil",
        text: "Cada herramienta carga solo el código que necesita, así que las páginas siguen siendo ligeras incluso en dispositivos y conexiones lentos. No hay cola de subida ni espera a que un servidor termine: en la mayoría de trabajos el resultado está listo tan rápido como tu propio dispositivo puede trabajar.",
      },
      {
        title: "Gratis y sin cuentas",
        text: "Abre una herramienta y úsala. Sin registro, sin marcas de agua en tus resultados, sin límites diarios y sin un plan de pago que reserve las funciones útiles. Todo el catálogo funciona igual para todo el mundo.",
      },
    ],
  },
  toolsPage: {
    title: "Todas las herramientas online: PDF, Word y más",
    description:
      "Explora todas las herramientas gratuitas, agrupadas por categoría. Todas funcionan en tu navegador y ninguna necesita cuenta.",
    h1: "Todas las herramientas",
    intro: "Todas las herramientas son gratuitas, funcionan en tu navegador y no requieren cuenta. Los archivos y el texto se procesan en tu dispositivo y nunca se suben, los resultados son instantáneos, y cada página de herramienta explica cómo funciona, con ejemplos prácticos y respuestas a las preguntas más frecuentes.",
  },
  tool: {
    privacyBadge: "Funciona en tu navegador. Tus archivos nunca salen de tu dispositivo.",
    badges: ["Funciona en tu navegador", "Gratis y sin registro", "No se sube nada"],
    howToUse: "Cómo usar {tool}",
    howItWorks: "Cómo funciona {tool}",
    examples: "Ejemplos prácticos",
    useCases: "Cuándo usar {tool}",
    tips: "Consejos para {tool}",
    faq: "Preguntas frecuentes sobre {tool}",
    related: "Herramientas relacionadas",
    moreIn: "Más en {category}",
    newBadge: "Nuevo",
    ad: "Publicidad",
  },
  category: {
    toolsCount: "{n} herramientas",
    toolsCountOne: "1 herramienta",
    tools: "Herramientas de esta categoría",
    faq: "Preguntas frecuentes sobre {category}",
  },
  footer: {
    tagline: "Herramientas online gratuitas que funcionan en tu navegador.",
    tools: "Herramientas",
    company: "Empresa",
    about: "Acerca de",
    privacy: "Política de privacidad",
    terms: "Condiciones de uso",
    cookies: "Política de cookies",
    contact: "Contacto",
    contactLabel: "Contacto",
    rights: "Todos los derechos reservados.",
  },
  notFound: {
    title: "Página no encontrada",
    text: "La página que buscas no existe o se ha movido.",
    home: "Ir a la página de inicio",
    tools: "Ver todas las herramientas",
  },
  breadcrumbs: { label: "Ruta de navegación" },
  lang: {
    label: "Idioma",
    menu: "Elegir idioma",
    notTranslated: "Esta página aún no está disponible en {language}. Se abre la página de inicio.",
  },
};

export default es;
