/**
 * Spanish copy of the home page. This is the approved source text: `en.ts` follows
 * its shape (see `HomeContent`). Values rendered with `set:html` may contain inline
 * markup; everything here is static and trusted.
 */
export const es = {
  meta: {
    title: 'César Moreno · Ingeniero de producto: agentes de IA y webs',
    description:
      'Desarrollo agentes de IA y sitios web. 13 años creando software. Mira cómo los diseño, los pruebo y decido qué automatizar.',
  },
  a11y: {
    skip: 'Saltar a los casos',
    intro: 'Presentación',
    mainNav: 'Principal',
    menuNav: 'Secciones',
    portrait: 'Retrato de César Moreno',
  },
  nav: {
    agents: 'Agentes',
    webs: 'Webs',
    projects: 'Proyectos',
    method: 'Sobre mí',
    contact: 'Contacto',
    menu: 'Menú',
    closeMenu: 'Cerrar menú',
    menuAgents: 'Agentes de IA',
    menuWebs: 'Webs seleccionadas',
    menuProjects: 'Proyectos personales',
    switchShort: 'EN',
    switchLong: 'English',
    switchLabel: 'EN · View this page in English',
  },
  hero: {
    discipline: 'AI Engineering',
    role: 'Ingeniero de producto',
    since: '13 años creando software',
    title: ['Desarrollo', 'agentes de IA', 'y sitios web.'],
    intro:
      'Antes de programar, hablo con quienes van a usar el producto. Cuando integro IA, decido qué puede hacer un agente por su cuenta y cuándo debe pedir confirmación.',
    agentsCta: 'Ver agentes',
    websCta: 'Ver webs',
  },
  agents: {
    tag: 'Agentes de IA',
    heading: '¿Cómo colaboran los agentes de IA?',
    lead:
      'He aprendido cuándo conviene que los agentes trabajen en paralelo y cuándo es mejor que uno revise el trabajo de otro.',
    group: 'Cómo trabajo con agentes de IA',
    tabs: {
      build: 'Desarrollar software',
      development: 'Probar cambios',
      meetings: 'Preparar reuniones',
    },
    build: {
      tag: 'Programación',
      title: 'Varias tareas en paralelo',
      body:
        'Si dos tareas son independientes, las reparto entre agentes. Mientras uno desarrolla una nueva funcionalidad, otro puede corregir un error.',
      proofTag: 'Revisión independiente',
      result: 'Un agente programa y <b>otro revisa el resultado.</b>',
      why:
        'Le pido al segundo agente que compare el cambio con la solicitud original. Si encuentra diferencias, decido qué ajustar.',
    },
    development: {
      tag: 'Pruebas de software',
      title: 'Probar el recorrido completo',
      body:
        'Le pido a un agente que recorra la web como lo haría un visitante. Otro revisa cómo responde el sistema si algo le impide continuar.',
      proofTag: 'Un caso real',
      result:
        'El sistema bloqueó la operación <b>sin avisar a quien debía investigar el fallo.</b>',
      why:
        'Las pruebas habían pasado. Otro agente detectó el fallo al revisar el código. Tras la corrección, comprobé que el sistema seguía bloqueando la operación y ya generaba la alerta.',
      note: {
        label: 'Cómo comprobé la corrección',
        body: [
          'La nueva prueba reproducía el error de permisos. Primero la ejecuté en la versión anterior para comprobar que detectaba el problema.',
          'La prueba falló porque faltaba la alerta. Después del cambio, la misma prueba pasó.',
        ],
      },
    },
    meetings: {
      tag: 'Seguimiento de proyectos',
      title: 'Qué cambió desde la última reunión',
      body:
        'Un agente recupera los acuerdos de la reunión anterior y otro revisa los avances. Comparo ambas cosas para saber qué sigue pendiente.',
      proofTag: 'Lo que llevo a la reunión',
      result: 'Un resumen de los avances y de <b>las decisiones pendientes.</b>',
      why:
        'Si una tarea se detuvo, puedo dedicar la reunión a entender qué falta para retomarla y quién puede ayudar.',
      scribe: 'Ver cómo uso Scribe',
    },
    more: 'Otros usos en ventas y diseño 3D',
    playground: 'Probar la IA en el Playground',
    sales: {
      tag: 'Tienda de regalos',
      title: 'Saber cuánto queda por cobrar',
      body:
        'En una tienda de regalos, los comprobantes llegaban por Telegram. Cuando alguien pagaba en varias partes, había que asociar cada abono con su pedido.',
      proofTag: 'Cómo lo resolví',
      scope:
        'Conecté Telegram con la caja de la tienda. El agente lee el comprobante y propone a qué pedido corresponde. Una vez registrado el pago, la caja actualiza el saldo.',
      insight: 'El agente solo registra el pago <b>cuando la tienda lo confirma.</b>',
    },
    workshop: {
      tag: 'Mi taller de impresión 3D',
      title: 'De una lista de nombres a llaveros personalizados',
      viewsGroup: 'Vistas del llavero',
      body: [
        'Quería diseñar un solo llavero y personalizar todo el pedido sin editar cada pieza a mano.',
        'Una vez que probé el diseño, le pasé al agente la lista de nombres. Generó los 22 modelos para imprimir en 3D.',
      ],
    },
  },
  studio: {
    enlarge: 'Ampliar',
    heading: 'Llaveros 3D',
    zoom: '2× · Ampliar al doble',
    close: 'Cerrar imagen',
    canvas: 'Imagen del modelo',
    group: 'Imágenes del modelo',
    zoomHelp:
      'Desplázate sobre la imagen para ver los detalles. Pulsa 2× para volver al tamaño inicial.',
    views: {
      keychain: {
        label: 'Llavero',
        alt:
          'Birrete negro con el nombre Valentina en relieve blanco y una argolla plateada.',
        caption: 'Render 3D · Nombre de ejemplo.',
        detail: 'Vista del llavero terminado. El nombre y el montaje son ilustrativos.',
      },
      series: {
        label: 'Serie',
        alt:
          'Tres birretes del mismo ancho con los nombres Daniel, Valentina y Maximiliano en distintos tamaños.',
        caption: 'Render 3D · Nombres de ejemplo.',
        detail: 'El diseño se adapta a nombres de distinta longitud.',
      },
      relief: {
        label: 'Relieve',
        alt: 'Acercamiento a las letras blancas que sobresalen de la base negra.',
        caption: 'Render 3D · Detalle del nombre.',
        detail: 'Detalle del nombre en relieve sobre la base.',
      },
    },
  },
  webs: {
    tag: 'Diseño y desarrollo',
    heading: 'Webs seleccionadas',
    open: 'Ver capturas',
    items: {
      ubero: {
        name: 'Ubero',
        status: 'Publicada',
        openLabel: 'Ver capturas de la web de Ubero',
        coverAlt: 'Paisaje de cultivos y logotipo de Ubero.',
        body:
          'Diseñé y desarrollé un catálogo de alimentos para comparar productos y pedir cotizaciones.',
      },
      daless: {
        name: 'D’Aless Med',
        status: 'Publicada',
        openLabel: 'Ver capturas de la web de D’Aless Med',
        coverAlt: 'Un estetoscopio y logotipo de D’Aless Med.',
        body:
          'Desarrollé un catálogo de productos médicos que el equipo de ventas puede actualizar por su cuenta.',
      },
      vinacer: {
        name: 'Vinacer',
        status: 'En desarrollo',
        openLabel: 'Ver capturas de la web de Vinacer, en desarrollo',
        coverAlt: 'Logotipo de Vinacer sobre un fondo rosa.',
        body:
          'Estoy desarrollando una tienda de regalos donde se podrá elegir un nombre distinto para cada pieza.',
      },
    },
  },
  gallery: {
    close: 'Cerrar imágenes',
    section: 'Sección',
    format: 'Formato',
    mobile: 'Móvil',
    desktop: 'Escritorio',
    works: {
      ubero: {
        title: 'Ubero',
        shots: [
          {
            label: 'Portada',
            text: 'Página de inicio de Ubero y acceso a cotizaciones.',
          },
          {
            label: 'Catálogo',
            text: 'Catálogo de alimentos de Ubero.',
          },
        ],
      },
      daless: {
        title: 'D’Aless Med',
        shots: [
          {
            label: 'Portada',
            text: 'Página de inicio de D’Aless Med.',
          },
          {
            label: 'Catálogo',
            text: 'Catálogo de productos médicos.',
          },
        ],
      },
      vinacer: {
        title: 'Vinacer · En desarrollo',
        shots: [
          {
            label: 'Tienda',
            text: 'Tienda de regalos de Vinacer, en desarrollo.',
          },
          {
            label: 'Personalizar',
            text: 'Personalización de un regalo, en desarrollo.',
          },
        ],
      },
    },
  },
  projects: {
    label: 'Proyectos personales',
    scribe: {
      question: 'Seguir la conversación sin perder los acuerdos',
      body: [
        'A veces me comprometo a hacer algo en una reunión y la conversación cambia de tema antes de que pueda anotarlo.',
        'Creé Scribe para consultar lo que se acaba de decir y revisar al final qué tareas me corresponden.',
      ],
      meeting: 'Mi asistente de reuniones',
      stages: 'Momento de la reunión',
      before: {
        label: 'Antes',
        said:
          'Scribe reúne los avances de mis proyectos y los pendientes de la reunión anterior.',
      },
      live: {
        label: 'Durante',
        said:
          'Sin dejar de escuchar, puedo pedirle a un agente que verifique un dato del proyecto.',
      },
      after: {
        label: 'Después',
        said: 'Reviso el resumen de Scribe y confirmo qué compromisos asumí.',
      },
    },
    statusline: {
      question: 'Los límites de Claude Code, a la vista',
      body: [
        'Antes de empezar una tarea larga, quiero saber si estoy cerca del límite de uso de Claude Code.',
        'Creé una barra de código abierto que muestra cuánto he usado y cuándo se renueva mi cuota. Puedo consultarla sin salir de la pantalla donde programo.',
      ],
      cta: 'Ver la barra en Claude Code',
      github: 'Ver en GitHub',
      session: 'Lectura de una sesión ficticia de Claude Code',
      sessionTag: 'Sesión de ejemplo',
      repo: 'tienda',
      branch: 'pagos',
      meta: 'Modelo Opus <span>·</span> 42 min de sesión',
      reads: [['Conversación', '30 %'], ['Cuota de 5 h', '90 %'], ['Cuota semanal', '40 %']],
    },
    statuslineProof: {
      close: 'Cerrar la barra de Claude',
      tag: 'Salida real de la herramienta · Datos ficticios',
      summary: 'La barra de Claude Code en dos tamaños.',
      group: 'Formato de la barra',
      zoom: 'Ampliación por secciones',
      full: {
        label: 'Completa',
        alt:
          'Dos líneas. Opus, tienda, rama pagos, más 24 y menos 6. Contexto al 30 %, 60k, 42 minutos. Uso al 90 % y al 40 % con sus fechas de renovación.',
        caption: 'La vista completa incluye los horarios de renovación.',
      },
      compact: {
        label: 'Compacta',
        alt:
          'Una línea. Opus, tienda, rama pagos, más 24 y menos 6. Contexto al 30 %, 60k, 42 minutos. Cuotas al 90 % y al 40 %.',
        caption: 'La vista compacta cabe en una sola línea.',
      },
    },
  },
  method: {
    tag: 'Sobre mí',
    heading: 'César Moreno',
    lead:
      'Soy ingeniero de sistemas, especializado en ingeniería de producto y AI Engineering.',
    body: [
      'Trabajo en Apprecio como Principal Engineer · AI Systems & Product.',
      'Me gusta volver a hablar con quienes usan lo que desarrollo. Les pregunto qué les resulta más fácil ahora y qué les sigue costando. Esas conversaciones me ayudan a decidir qué mejorar.',
    ],
  },
  contact: {
    tag: 'Contacto',
    heading: 'Sigamos en <span>LinkedIn.</span>',
    body:
      'Si estás pensando en usar IA en tu producto, cuéntame qué tarea quieres simplificar y cómo la haces hoy.',
    linkedin: 'Ver mi LinkedIn',
    webHeading: 'Hablemos de tu web.',
    webBody: '¿Qué te gustaría que alguien pudiera hacer al visitar tu web?',
    webNote: 'Aquí preparas el mensaje. Tú lo envías por LinkedIn.',
    fromScratch: 'Empezar de cero',
    improve: 'Mejorar mi web',
    top: 'Volver al inicio',
  },
  message: {
    heading: 'Hablemos de tu web',
    close: 'Cerrar el mensaje',
    tag: 'Mensaje para LinkedIn',
    note: 'Esta página no guarda ni envía tu mensaje. Cópialo y envíamelo por LinkedIn.',
    copy: 'Copiar mensaje',
    required: 'Escribe una frase antes de continuar.',
    failed:
      '<strong>No se pudo copiar.</strong> Copia el texto seleccionado y abre LinkedIn.',
    openLinkedin: 'Abrir LinkedIn',
    copied: 'Mensaje copiado.',
    copiedBody: 'Todavía no se ha enviado.',
    copiedNote: 'Abre mi perfil de LinkedIn, pega el texto en un mensaje y pulsa Enviar.',
    edit: 'Editar el mensaje',
    modes: {
      new: {
        subject: 'Empezar de cero',
        question: '¿Qué quieres que la gente pueda hacer en tu web?',
        placeholder: 'Describe tu idea en una frase.',
        greeting: 'Hola, César. Quiero crear una web desde cero.',
      },
      change: {
        subject: 'Mejorar mi web',
        question: '¿Qué se complica al usar tu web?',
        placeholder: 'Cuéntame qué te gustaría mejorar.',
        greeting: 'Hola, César. Quiero mejorar mi web.',
      },
    },
  },
};

export type HomeContent = typeof es;
