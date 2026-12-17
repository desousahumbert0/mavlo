import { siteConfig } from "@/config/site";
import type { ByLocale } from "@/i18n/config";

export type LegalId = "about" | "privacy" | "terms" | "cookies" | "contact";
export type LegalPageContent = {
  title: string;
  metaDescription: string;
  h1: string;
  intro: string;
  sections: { heading: string; paragraphs: string[] }[];
};

const brand = siteConfig.name;
const email = siteConfig.contactEmail;

/**
 * Legal texts. They are a sensible starting point written for a static, privacy-friendly tools site,
 * not legal advice: review them (and the operator/contact details) before launch, and again when you
 * enable advertising or analytics. See README → "Before you launch".
 */
export const legalContent: ByLocale<Record<LegalId, LegalPageContent>> = {
  en: {
    about: {
      title: `About ${brand}`,
      metaDescription: `${brand} offers free online calculators, converters, image and PDF tools that run in your browser, so your files and data stay on your device.`,
      h1: `About ${brand}`,
      intro: `${brand} is a collection of free online tools for everyday tasks: calculating ages and dates, converting units, compressing images, editing and merging PDFs, editing Word documents and more.`,
      sections: [
        {
          heading: "What we believe",
          paragraphs: [
            "A tool should do one job well, load quickly on any phone and ask for nothing in return. There are no accounts, no watermarks and no daily limits.",
            "Whenever it is technically possible, the work happens inside your browser. That is why you can compress a photo or merge a contract without uploading it to someone else's server.",
          ],
        },
        {
          heading: "How the tools are built",
          paragraphs: [
            "Each tool comes with a written explanation of how it works, worked examples and answers to common questions, so you can check the result instead of trusting it blindly. Calculators use exact calendar and unit definitions rather than rough approximations.",
            "If you find a mistake, a missing unit or an idea for a new tool, we would like to hear about it.",
          ],
        },
        {
          heading: "How the site is funded",
          paragraphs: [
            "The site is free to use and is funded by advertising from Google AdSense, which helps cover running costs. Ads are clearly labelled, never sit above the tool, and the privacy and cookie policies explain how they work.",
          ],
        },
        { heading: "Get in touch", paragraphs: [`Write to us at ${email}.`] },
      ],
    },
    privacy: {
      title: "Privacy Policy",
      metaDescription: `How ${brand} handles data: tools run in your browser, files are not uploaded, and we collect as little information as possible.`,
      h1: "Privacy policy",
      intro: `Last updated ${siteConfig.legalUpdated}. This policy explains what information ${brand} handles when you use the website and the tools on it.`,
      sections: [
        {
          heading: "The short version",
          paragraphs: [
            "We do not ask you to create an account. Text, numbers, images, and PDF and Word files you use in a tool are processed by your own browser and are not uploaded to our servers.",
          ],
        },
        {
          heading: "Who is responsible",
          paragraphs: [
            `The data controller for this website is Humberto de Sousa Arias. You can contact him at ${email}.`,
          ],
        },
        {
          heading: "Information processed by the tools",
          paragraphs: [
            "Files and values you enter stay on your device. We cannot see them, store them or recover them. Closing the tab discards them. Some tools load their code on demand from our own servers, which is not the same as sending us your data. The text-recognition tool (Image to Text) also downloads its recognition engine and language data from a public content delivery network (jsDelivr) the first time you use it; your image is not sent there, only the engine files are downloaded.",
          ],
        },
        {
          heading: "Information collected automatically",
          paragraphs: [
            "Like any website, our hosting provider (Vercel) receives technical information when a page is requested: IP address, browser type, requested address and time. This is stored in server logs for security and reliability and is deleted after a short period, normally within 30 days.",
          ],
        },
        {
          heading: "Analytics and advertising",
          paragraphs: [
            "We use Google Analytics and Google AdSense, and those services may set cookies or use similar technologies to measure traffic and show ads. Where the law requires it, we will ask for your consent first and you will be able to change your choice. See the cookie policy for details.",
            "Google explains how it uses data from sites that use its services at policies.google.com/technologies/partner-sites.",
          ],
        },
        {
          heading: "Advertising and consent",
          paragraphs: [
            "If you visit from the European Economic Area or the United Kingdom, Google shows a consent message before advertising cookies are used, and ads are only personalised if you agree. You can change your choice at any time by clearing the site data in your browser so the message is shown again, or by adjusting ad personalisation at adssettings.google.com.",
          ],
        },
        {
          heading: "Your rights",
          paragraphs: [
            "Depending on where you live (for example under the GDPR, the UK GDPR or the CCPA) you may have the right to access, correct or delete personal data we hold about you, to object to processing and to complain to your data protection authority. Because we hold almost no personal data, requests are usually simple: write to us and we will answer.",
          ],
        },
        {
          heading: "Children",
          paragraphs: ["The site is not directed at children under 13 and we do not knowingly collect their personal data."],
        },
        {
          heading: "Changes and contact",
          paragraphs: [`We will update this page when our practices change and show the date at the top. Questions about privacy can be sent to ${email}.`],
        },
      ],
    },
    terms: {
      title: "Terms of Use",
      metaDescription: `The terms that apply when you use ${brand}: acceptable use, accuracy of results, intellectual property and limits of liability.`,
      h1: "Terms of use",
      intro: `Last updated ${siteConfig.legalUpdated}. By using ${brand} you agree to these terms. If you do not agree, please do not use the website.`,
      sections: [
        {
          heading: "Using the site",
          paragraphs: [
            "You may use the tools for personal and commercial purposes. You agree not to misuse the site: for example by attempting to disrupt it, scraping it at a rate that affects other visitors, or using it to process material you have no right to use.",
          ],
        },
        {
          heading: "Accuracy of results",
          paragraphs: [
            "We work to make the tools accurate, but results are provided for information only. Check important results, such as dates for legal deadlines, measurements for construction or amounts for financial decisions, before you rely on them. The tools are not professional legal, financial or medical advice.",
          ],
        },
        {
          heading: "Your content",
          paragraphs: [
            "You keep all rights to the files and text you process. They are handled in your browser and we do not receive or claim any rights over them. You are responsible for having the right to use them.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [`The website, its design, texts and code are owned by the operator of ${brand} or its licensors. You may link to any page. Please do not copy the content of the site to republish it elsewhere.`],
        },
        {
          heading: "No warranty and limitation of liability",
          paragraphs: [
            "The website and tools are provided “as is” and “as available” without warranties of any kind. To the extent permitted by law, we are not liable for any loss or damage arising from the use of, or inability to use, the site. Nothing in these terms limits liability that cannot be limited by law.",
          ],
        },
        {
          heading: "Changes and contact",
          paragraphs: [`We may update these terms; the date above shows the latest version. Questions can be sent to ${email}.`],
        },
      ],
    },
    cookies: {
      title: "Cookie Policy",
      metaDescription: `Which cookies and similar technologies ${brand} uses: functional storage, Google AdSense and Google Analytics, and how you can control them.`,
      h1: "Cookie policy",
      intro: `Last updated ${siteConfig.legalUpdated}. This page explains how ${brand} uses cookies and similar technologies.`,
      sections: [
        {
          heading: "What are cookies?",
          paragraphs: ["Cookies are small text files that a website stores on your device. Similar technologies, such as local storage, work in comparable ways."],
        },
        {
          heading: "Functional storage of our own",
          paragraphs: [
            "The website does not set cookies of its own. It does use your browser's local storage for one functional purpose: remembering your light or dark theme preference (key mavlo-theme). It is not used to track you. The tools keep what you enter only in the memory of the open tab.",
          ],
        },
        {
          heading: "Google AdSense (advertising)",
          paragraphs: [
            "We use Google AdSense to show ads. Google and its partners may use cookies to show and measure ads, which can include personalised ads. In the European Economic Area and the United Kingdom, Google shows a consent message first and these cookies are only used if you accept. Outside those regions they may be used without that message, subject to your browser settings.",
          ],
        },
        {
          heading: "Google Analytics (measurement)",
          paragraphs: [
            "When it is enabled, Google Analytics uses cookies to measure how many people use the site and which pages are popular, so we can improve the tools. It does not receive the files or values you enter in a tool.",
          ],
        },
        {
          heading: "Controlling cookies",
          paragraphs: [
            "You can block or delete cookies in your browser settings. Blocking cookies does not stop the tools from working. Google also lets you manage ad personalisation at adssettings.google.com.",
          ],
        },
        { heading: "Contact", paragraphs: [`Questions about this policy can be sent to ${email}.`] },
      ],
    },
    contact: {
      title: "Contact",
      metaDescription: `Contact ${brand}: report a mistake, suggest a new tool, ask a privacy question or tell us how we can improve.`,
      h1: "Contact us",
      intro: `We read every message. The fastest way to reach us is by email: ${email}.`,
      sections: [
        {
          heading: "What to write to us about",
          paragraphs: [
            "Report a wrong result or a broken tool: tell us which tool, what you entered and what you expected. Suggest a new tool or a missing unit. Ask a privacy or legal question. Or tell us what would make a tool easier to use.",
          ],
        },
        {
          heading: "Who runs the site",
          paragraphs: [`${brand} is run by Humberto de Sousa Arias. For privacy questions he is the data controller; you can reach him at ${email}.`],
        },
        {
          heading: "Good to know",
          paragraphs: [
            "We usually reply within a few working days. Because files are processed in your browser and never uploaded, we cannot recover or open a file for you, and we cannot see what you entered in a tool. Please do not send sensitive documents by email.",
          ],
        },
      ],
    },
  },

  es: {
    about: {
      title: `Acerca de ${brand}`,
      metaDescription: `${brand} ofrece calculadoras, conversores y herramientas de imagen, PDF y texto gratuitas que se ejecutan en tu navegador, para que tus archivos y datos se queden en tu dispositivo.`,
      h1: `Acerca de ${brand}`,
      intro: `${brand} es una colección de herramientas online gratuitas para tareas cotidianas: calcular edades y fechas, convertir unidades, comprimir imágenes, editar y unir PDF, editar documentos de Word y más.`,
      sections: [
        {
          heading: "En qué creemos",
          paragraphs: [
            "Una herramienta debe hacer bien un trabajo, cargar rápido en cualquier móvil y no pedir nada a cambio. No hay cuentas, ni marcas de agua, ni límites diarios.",
            "Siempre que es técnicamente posible, el trabajo se hace dentro de tu navegador. Por eso puedes comprimir una foto o unir un contrato sin subirlo al servidor de otra persona.",
          ],
        },
        {
          heading: "Cómo se hacen las herramientas",
          paragraphs: [
            "Cada herramienta incluye una explicación escrita de cómo funciona, ejemplos resueltos y respuestas a las preguntas habituales, para que puedas comprobar el resultado en lugar de fiarte a ciegas. Las calculadoras usan definiciones exactas de calendario y de unidades en lugar de aproximaciones.",
            "Si encuentras un error, una unidad que falta o una idea para una herramienta nueva, nos gustará saberlo.",
          ],
        },
        {
          heading: "Cómo se financia el sitio",
          paragraphs: [
            "El sitio es gratuito y se financia con publicidad de Google AdSense, que ayuda a cubrir los costes de funcionamiento. Los anuncios están claramente señalados, nunca aparecen encima de la herramienta y las políticas de privacidad y de cookies explican cómo funcionan.",
          ],
        },
        { heading: "Ponte en contacto", paragraphs: [`Escríbenos a ${email}.`] },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      metaDescription: `Cómo trata los datos ${brand}: las herramientas se ejecutan en tu navegador, los archivos no se suben y recogemos la menor información posible.`,
      h1: "Política de privacidad",
      intro: `Última actualización: ${siteConfig.legalUpdated}. Esta política explica qué información trata ${brand} cuando usas el sitio web y las herramientas que contiene.`,
      sections: [
        {
          heading: "La versión corta",
          paragraphs: [
            "No te pedimos que crees una cuenta. El texto, los números, las imágenes y los archivos PDF o Word que usas en una herramienta los procesa tu propio navegador y no se suben a nuestros servidores.",
          ],
        },
        {
          heading: "Responsable del tratamiento",
          paragraphs: [
            `El responsable del tratamiento de este sitio web es Humberto de Sousa Arias. Puedes contactar con él en ${email}.`,
          ],
        },
        {
          heading: "Información que tratan las herramientas",
          paragraphs: [
            "Los archivos y valores que introduces se quedan en tu dispositivo. No podemos verlos, guardarlos ni recuperarlos. Al cerrar la pestaña se descartan. Algunas herramientas cargan su código bajo demanda desde nuestros propios servidores, lo que no equivale a enviarnos tus datos. La herramienta de reconocimiento de texto (Imagen a texto) también descarga su motor y los datos de idioma desde una red de distribución pública (jsDelivr) la primera vez que la usas; tu imagen no se envía allí, solo se descargan los archivos del motor.",
          ],
        },
        {
          heading: "Información que se recoge automáticamente",
          paragraphs: [
            "Como cualquier sitio web, nuestro proveedor de alojamiento (Vercel) recibe información técnica cuando se solicita una página: dirección IP, tipo de navegador, dirección solicitada y hora. Se guarda en registros del servidor por motivos de seguridad y fiabilidad y se elimina tras un periodo corto, normalmente en un plazo máximo de 30 días.",
          ],
        },
        {
          heading: "Analítica y publicidad",
          paragraphs: [
            "Usamos Google Analytics y Google AdSense, y esos servicios pueden instalar cookies o usar tecnologías similares para medir el tráfico y mostrar anuncios. Cuando la ley lo exija, te pediremos antes tu consentimiento y podrás cambiar tu elección. Consulta la política de cookies para más detalles.",
            "Google explica cómo usa los datos de los sitios que utilizan sus servicios en policies.google.com/technologies/partner-sites.",
          ],
        },
        {
          heading: "Publicidad y consentimiento",
          paragraphs: [
            "Si visitas desde el Espacio Económico Europeo o el Reino Unido, Google muestra un mensaje de consentimiento antes de usar cookies publicitarias, y los anuncios solo se personalizan si lo aceptas. Puedes cambiar tu elección en cualquier momento borrando los datos del sitio en tu navegador para que el mensaje vuelva a aparecer, o ajustando la personalización de anuncios en adssettings.google.com.",
          ],
        },
        {
          heading: "Tus derechos",
          paragraphs: [
            "Según dónde vivas (por ejemplo, con el RGPD, el RGPD del Reino Unido o la CCPA) puedes tener derecho a acceder, rectificar o suprimir los datos personales que tengamos sobre ti, a oponerte al tratamiento y a presentar una reclamación ante tu autoridad de protección de datos. Como guardamos casi ningún dato personal, las solicitudes suelen ser sencillas: escríbenos y te responderemos.",
          ],
        },
        {
          heading: "Menores",
          paragraphs: ["El sitio no está dirigido a menores de 14 años y no recogemos a sabiendas sus datos personales."],
        },
        {
          heading: "Cambios y contacto",
          paragraphs: [`Actualizaremos esta página cuando cambien nuestras prácticas y mostraremos la fecha arriba. Las preguntas sobre privacidad pueden enviarse a ${email}.`],
        },
      ],
    },
    terms: {
      title: "Condiciones de uso",
      metaDescription: `Las condiciones que se aplican al usar ${brand}: uso aceptable, exactitud de los resultados, propiedad intelectual y límites de responsabilidad.`,
      h1: "Condiciones de uso",
      intro: `Última actualización: ${siteConfig.legalUpdated}. Al usar ${brand} aceptas estas condiciones. Si no estás de acuerdo, por favor no uses el sitio web.`,
      sections: [
        {
          heading: "Uso del sitio",
          paragraphs: [
            "Puedes usar las herramientas con fines personales y comerciales. Te comprometes a no hacer un mal uso del sitio: por ejemplo, intentando interrumpirlo, extrayendo su contenido a un ritmo que afecte a otros visitantes o usándolo para procesar material que no tienes derecho a usar.",
          ],
        },
        {
          heading: "Exactitud de los resultados",
          paragraphs: [
            "Trabajamos para que las herramientas sean exactas, pero los resultados se ofrecen solo a título informativo. Comprueba los resultados importantes, como fechas de plazos legales, medidas para una obra o importes para decisiones financieras, antes de basarte en ellos. Las herramientas no constituyen asesoramiento profesional jurídico, financiero ni médico.",
          ],
        },
        {
          heading: "Tu contenido",
          paragraphs: [
            "Conservas todos los derechos sobre los archivos y el texto que procesas. Se tratan en tu navegador y no los recibimos ni reclamamos derecho alguno sobre ellos. Eres responsable de tener derecho a usarlos.",
          ],
        },
        {
          heading: "Propiedad intelectual",
          paragraphs: [`El sitio web, su diseño, textos y código pertenecen al responsable de ${brand} o a sus licenciantes. Puedes enlazar a cualquier página. Por favor, no copies el contenido del sitio para republicarlo en otro lugar.`],
        },
        {
          heading: "Sin garantía y limitación de responsabilidad",
          paragraphs: [
            "El sitio web y las herramientas se ofrecen «tal cual» y «según disponibilidad», sin garantías de ningún tipo. En la medida en que la ley lo permita, no somos responsables de ninguna pérdida o daño derivados del uso o de la imposibilidad de usar el sitio. Nada de lo dispuesto en estas condiciones limita una responsabilidad que no pueda limitarse por ley.",
          ],
        },
        {
          heading: "Cambios y contacto",
          paragraphs: [`Podemos actualizar estas condiciones; la fecha de arriba indica la versión más reciente. Las preguntas pueden enviarse a ${email}.`],
        },
      ],
    },
    cookies: {
      title: "Política de cookies",
      metaDescription: `Qué cookies y tecnologías similares usa ${brand}: almacenamiento funcional, Google AdSense y Google Analytics, y cómo puedes controlarlas.`,
      h1: "Política de cookies",
      intro: `Última actualización: ${siteConfig.legalUpdated}. Esta página explica cómo usa ${brand} las cookies y tecnologías similares.`,
      sections: [
        {
          heading: "¿Qué son las cookies?",
          paragraphs: ["Las cookies son pequeños archivos de texto que un sitio web guarda en tu dispositivo. Tecnologías similares, como el almacenamiento local, funcionan de forma parecida."],
        },
        {
          heading: "Almacenamiento funcional propio",
          paragraphs: [
            "El sitio web no instala cookies propias. Sí usa el almacenamiento local de tu navegador con un único fin funcional: recordar tu preferencia de tema claro u oscuro (clave mavlo-theme). No se usa para rastrearte. Las herramientas conservan lo que introduces solo en la memoria de la pestaña abierta.",
          ],
        },
        {
          heading: "Google AdSense (publicidad)",
          paragraphs: [
            "Usamos Google AdSense para mostrar anuncios. Google y sus socios pueden usar cookies para mostrar y medir anuncios, que pueden incluir anuncios personalizados. En el Espacio Económico Europeo y el Reino Unido, Google muestra antes un mensaje de consentimiento y estas cookies solo se usan si lo aceptas. Fuera de esas regiones pueden usarse sin ese mensaje, según la configuración de tu navegador.",
          ],
        },
        {
          heading: "Google Analytics (medición)",
          paragraphs: [
            "Cuando está activado, Google Analytics usa cookies para medir cuánta gente usa el sitio y qué páginas son populares, para poder mejorar las herramientas. No recibe los archivos ni los valores que introduces en una herramienta.",
          ],
        },
        {
          heading: "Cómo controlar las cookies",
          paragraphs: [
            "Puedes bloquear o eliminar las cookies en la configuración de tu navegador. Bloquearlas no impide que las herramientas funcionen. Google también te permite gestionar la personalización de anuncios en adssettings.google.com.",
          ],
        },
        { heading: "Contacto", paragraphs: [`Las preguntas sobre esta política pueden enviarse a ${email}.`] },
      ],
    },
    contact: {
      title: "Contacto",
      metaDescription: `Contacta con ${brand}: informa de un error, sugiere una herramienta nueva, haz una pregunta sobre privacidad o cuéntanos cómo podemos mejorar.`,
      h1: "Contacta con nosotros",
      intro: `Leemos todos los mensajes. La forma más rápida de escribirnos es por correo electrónico: ${email}.`,
      sections: [
        {
          heading: "Sobre qué puedes escribirnos",
          paragraphs: [
            "Informar de un resultado incorrecto o de una herramienta que no funciona: dinos qué herramienta, qué introdujiste y qué esperabas. Sugerir una herramienta nueva o una unidad que falta. Hacer una pregunta legal o de privacidad. O contarnos qué haría una herramienta más fácil de usar.",
          ],
        },
        {
          heading: "Quién está detrás del sitio",
          paragraphs: [`${brand} es un proyecto de Humberto de Sousa Arias. Para cuestiones de privacidad él es el responsable del tratamiento; puedes escribirle a ${email}.`],
        },
        {
          heading: "Conviene saber",
          paragraphs: [
            "Solemos responder en unos días laborables. Como los archivos se procesan en tu navegador y nunca se suben, no podemos recuperar ni abrir un archivo por ti, ni ver lo que has escrito en una herramienta. Por favor, no envíes documentos sensibles por correo.",
          ],
        },
      ],
    },
  },
};
