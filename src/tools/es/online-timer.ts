import type { ToolEs } from "./types";

export const es: ToolEs = {
  slug: "temporizador-online",
  texts: {
    name: "Temporizador y cronómetro online",
    title: "Temporizador y cronómetro online: cuenta atrás con alarma",
    metaDescription: "Pon un temporizador con alarma o usa el cronómetro con vueltas. Tiempos rápidos, pantalla grande, funciona en móviles y es preciso. Gratis, sin registro.",
    h1: "Temporizador y cronómetro online",
    tagline: "Una cuenta atrás con alarma y un cronómetro con vueltas, en una sola página.",
  },
  keywords: ["temporizador online", "cuenta atras", "temporizador", "cronometro", "temporizador con alarma", "poner un temporizador", "temporizador de estudio", "temporizador de cocina", "temporizador pomodoro", "cronometro online", "vueltas cronometro"],
  content: {
    intro: [
        "Un temporizador cuenta hacia atrás desde un tiempo que fijas y te avisa cuando termina. Un cronómetro cuenta hacia delante para que midas algo y registres vueltas. Esta página tiene ambos: una cuenta atrás con alarma para cocinar, estudiar, entrenar, reuniones o descansos, y un cronómetro con tiempos de vuelta para carreras, tareas y experimentos.",
        "Todo funciona en tu dispositivo sin registro, sin anuncios en la herramienta y sin nada que instalar. La alarma la genera tu navegador, así que no se descarga ningún archivo de sonido.",
      ],
      howTo: [
        "Elige Cuenta atrás o Cronómetro en la parte superior.",
        "Para el temporizador, escribe horas, minutos y segundos, o pulsa un tiempo rápido como 5 min o 25 min, y luego pulsa Iniciar.",
        "Pausa o reanuda cuando lo necesites. Cuando se acaba el tiempo suena la alarma hasta que pulses Detener la alarma.",
        "Para el cronómetro, pulsa Iniciar, usa Vuelta para registrar un tiempo parcial y Reiniciar para borrar todo.",
      ],
      howItWorks: {
        paragraphs: [
        "La cuenta atrás no depende de contar segundos uno a uno, lo que puede desviarse cuando una pestaña está ocupada u oculta. Al iniciarla guarda el momento exacto en que terminará y, varias veces por segundo, calcula cuánto tiempo queda comparando ese momento con el reloj de tu dispositivo. Así se mantiene precisa incluso si tu navegador ralentiza la página en segundo plano. El tiempo restante también aparece en el título de la pestaña, para que puedas verlo desde otra pestaña.",
        "Cuando el tiempo llega a cero, la página reproduce un pitido repetido de tres notas generado con la API Web Audio y, en los móviles que lo permiten, vibra. El sonido se repite hasta que lo detengas. Los navegadores solo permiten sonido después de que hayas interactuado con la página, y por eso la herramienta activa el audio cuando pulsas Iniciar. También hay un botón Probar el sonido para comprobar antes el volumen.",
        "El cronómetro muestra centésimas de segundo y guarda los tiempos de vuelta con la diferencia respecto a la vuelta anterior. Los móviles pueden silenciar sonidos o pausar páginas web cuando la pantalla está bloqueada, así que para algo importante mantén la pantalla encendida o usa como respaldo la aplicación de reloj de tu móvil. La herramienta es tan precisa como el reloj de tu dispositivo y no es un instrumento científico de precisión.",
          "El temporizador cuenta contra el reloj de tu dispositivo en lugar de contar refrescos de pantalla, así que se mantiene exacto aunque la pestaña se ralentice o el teléfono esté ocupado. Cuando la pestaña queda en segundo plano, los navegadores limitan sus actualizaciones y la pantalla puede refrescar tarde, pero la hora de fin se sigue calculando desde el reloj y la alarma suena cuando llega el momento, siempre que la pestaña siga abierta.",
        ],
      },
      examples: [
        { title: "Una sesión de estudio Pomodoro", body: "Pulsa 25 min, inicia, trabaja hasta que suene la alarma y luego pulsa 5 min para el descanso." },
        { title: "Cocer pasta", body: "Escribe 9 minutos e inicia; el tiempo restante también aparece en la pestaña del navegador para que puedas hacer otras cosas." },
        { title: "Medir las vueltas de una carrera", body: "Cambia al cronómetro, pulsa Iniciar, pulsa Vuelta en cada vuelta y lee los tiempos parciales y totales." },
        { title: "Un entrenamiento de planchas y descansos", body: "Fija 45 segundos para el intervalo de trabajo, mira los dígitos grandes desde el otro lado de la habitación y reinicia con un toque en cada ronda." },
      ],
      useCases: [
        "Medir el tiempo al cocinar, hornear y preparar té.",
        "Sesiones de estudio y descansos, incluido el método Pomodoro.",
        "Intervalos de entrenamiento y periodos de descanso.",
        "Cronometrar presentaciones, reuniones y discursos.",
        "Cronometrar el ensayo de una presentación para comprobar que una charla de diez minutos cabe de verdad en diez minutos.",
      ],
      tips: [
        "Pulsa Probar el sonido una vez para asegurarte de que el volumen está alto antes de fiarte de la alarma.",
        "Mantén la pestaña abierta y la pantalla encendida en los temporizadores largos del móvil.",
        "Mantén la pestaña visible en los últimos segundos si el pitido exacto importa; una pantalla dormida puede retrasar el sonido hasta que el dispositivo despierte.",
      ],
      faqs: [
        { q: "¿Sigue funcionando el temporizador si cambio de pestaña?", a: "Sí. Compara la hora de fin con el reloj de tu dispositivo, así que se mantiene preciso. La alarma sonará igualmente, aunque algunos móviles limitan el sonido con la pantalla apagada." },
        { q: "¿Por qué no oí la alarma?", a: "Los navegadores necesitan que interactúes antes con la página y los móviles pueden estar en silencio. Pulsa Probar el sonido para comprobarlo y mantén la página abierta." },
        { q: "¿Cuál es el tiempo máximo que puedo poner?", a: "99 horas, 59 minutos y 59 segundos." },
        { q: "¿Es preciso el cronómetro?", a: "Es tan preciso como el reloj de tu dispositivo y muestra centésimas de segundo. Sirve para el uso cotidiano, no para mediciones científicas." },
        { q: "¿Se guarda o se envía algo?", a: "No. El temporizador funciona por completo en tu navegador y no se guarda ni se sube nada." },
        { q: "¿El temporizador sigue corriendo si cambio de aplicación o bloqueo el teléfono?", a: "La cuenta atrás se basa en el reloj, así que la hora objetivo no se desvía. Pero un teléfono bloqueado o una pestaña cerrada pueden impedir que la alarma suene en el momento exacto. Mantén la página abierta y la pantalla despierta para cualquier cosa crítica." },
      ],
  },
};
