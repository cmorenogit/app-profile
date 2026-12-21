/**
 * Spanish copy of the home page. This is the approved source text: `en.ts` follows
 * its shape (see `HomeContent`). Values rendered with `set:html` may contain inline
 * markup; everything here is static and trusted.
 */
export const es = {
  meta: {
    title: 'César Moreno · Agentes, webs y producto',
    description:
      'Diseño y programo webs y aplicaciones. Creo agentes de IA y los integro con los sistemas de tu empresa. Ingeniero de producto, 13 años creando software.',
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
    method: 'Cómo trabajo',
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
    title: ['Me interesa', 'lo que pasa', 'después del clic.'],
    intro:
      'Diseño y programo webs y aplicaciones. Creo agentes de IA y los integro con los sistemas de tu empresa. En una tienda conecté Telegram con la caja. Mi agente cruza pagos y pedidos para que ventas sepa qué cobros revisar.',
    agentsCta: 'Ver agentes',
    websCta: 'Ver webs',
  },
  agents: {
    tag: 'Agentes de IA',
    heading: 'El trabajo que delego a mis agentes',
    lead: 'Así conecté la caja de una tienda con Telegram, automaticé el modelado de un pedido y organicé la revisión de código con agentes de IA.',
    group: 'Casos de automatización',
    tabs: { sales: 'Ventas', workshop: 'Taller 3D', development: 'Desarrollo' },
    sales: {
      tag: 'Ventas y cobros · Tienda de regalos',
      title: '¿Cuánto se cobró y qué queda por revisar?',
      body: 'Integré un agente de IA con Telegram y la caja de una tienda. Lee el comprobante, busca duplicados y propone a qué pedido aplicar el pago. Solo cuando el equipo confirma, el agente lo registra y la caja actualiza el saldo.',
      cta: 'Ver el proceso de cobro',
      proofTag: '22 pedidos de noviembre de 2026',
      scope:
        'Comparamos el importe cobrado de los mismos pedidos en dos fechas. La diferencia no mide el efecto del agente.',
      caption:
        'Estado de los mismos 22 pedidos en dos fechas y porcentaje del importe neto cobrado',
      columns: ['Estado', '30 nov', '20 dic'],
      rows: [
        ['Pago completo', '13', '17'],
        ['Con adelanto', '4', '2'],
        ['Sin pago registrado', '5', '3'],
      ],
      total: ['Importe neto cobrado', '69 %', '89 %'],
      insight:
        '<b>5 pedidos por revisar.</b> Al 20 de diciembre, 3 seguían sin pago registrado y 2 tenían un adelanto.',
      bridgeTag: 'Simulación independiente · Ventas',
      bridge: '¿Cuántas ventas más justificarían retomar cotizaciones?',
      bridgeCta: 'Probar con cifras de ejemplo',
    },
    workshop: {
      tag: 'Modelado 3D · Producción por lote',
      title: '22 llaveros a medida a partir de una lista',
      viewsGroup: 'Vistas del llavero',
      result: '27 min 54 s menos',
      estimate:
        'Estimación para las mismas 44 piezas al pasar de 7 a 3 placas de impresión. Ambas opciones usan unos 127 g de material.',
      body: [
        'Un nombre aparecía dos veces. Para entregar ambos llaveros, le pedí a mi agente un modelo por fila. Ajustó las letras al birrete y usó su contorno para dibujar el hueco en la base.',
        'Probé el encaje y aprobé <span class="studio-measure">0,15 mm</span> de holgura por lado. El agente generó 22 bases y 22 nombres en relieve.',
      ],
      cta: 'Ver el encaje y los tiempos',
      bridge: 'Así se personaliza un pedido en la web.',
      bridgeCta: 'Ver el diseño de Vinacer',
    },
    development: {
      tag: 'Desarrollo · Una tarea real',
      title: 'De una tarea en Linear a código probado',
      body: 'Elijo una tarea en Linear. Mis agentes leen el hilo y proponen un plan. Cuando lo apruebo, uno programa el cambio y ejecuta las pruebas. Otro revisa el código. Esta vez encontró un fallo que las pruebas no cubrían.',
      cta: 'Ver qué encontró la revisión',
      proofTag: 'Nueva prueba · Antes y después',
      result: 'Faltaba avisar al equipo cuando un error de permisos detenía la operación.',
      why: 'Tras la revisión, añadimos una prueba que reproduce el fallo y comprueba si se genera la alerta.',
      group: 'Comparar la prueba antes y después de la corrección',
      before: {
        label: 'Antes de corregir',
        signal: '<b>11 de 12</b> pruebas pasaron',
        body: 'La operación se bloqueó. Faltó alertar al equipo para que pudiera investigar.',
      },
      after: {
        label: 'Tras corregir',
        signal: '<b>12 de 12</b> pruebas pasaron',
        body: 'La operación siguió bloqueada y la prueba confirmó que se generó la alerta.',
      },
      bridge: 'También consulto a mis agentes en reuniones.',
      bridgeCta: 'Conocer Scribe',
    },
  },
  studio: {
    enlarge: 'Ampliar',
    heading: 'Llaveros 3D',
    fitHeading: 'El encaje',
    zoom: '2× · Ampliar al doble',
    close: 'Cerrar imagen',
    canvas: 'Imagen del modelo',
    group: 'Imágenes del modelo',
    zoomHelp:
      'Desplázate sobre la imagen para ver los detalles. Pulsa 2× para volver al tamaño inicial.',
    views: {
      keychain: {
        label: 'Llavero',
        alt: 'Birrete negro con el nombre Valentina en relieve blanco y una argolla plateada.',
        caption: 'Render 3D · Nombre de ejemplo.',
        detail:
          'El agente dibujó el hueco a partir de las letras. La argolla ilustra el montaje.',
      },
      series: {
        label: 'Serie',
        alt: 'Tres birretes del mismo ancho con los nombres Daniel, Valentina y Maximiliano en distintos tamaños.',
        caption: 'Render 3D · Nombres de ejemplo.',
        detail:
          'El agente adapta cada nombre al ancho del birrete. Las tres bases miden 70\u00a0mm.',
      },
      relief: {
        label: 'Relieve',
        alt: 'Acercamiento a las letras blancas que sobresalen de la base negra.',
        caption: 'Render 3D · Relieve de 1,2\u00a0mm.',
        detail:
          'Un milímetro de cada letra entra en la base. Los 1,2\u00a0mm restantes forman el relieve.',
      },
      base: {
        label: 'Base',
        alt: 'Base negra del birrete con un hueco que sigue el contorno del nombre Valentina.',
        caption: '',
        detail: 'La base mide 3 mm de alto. El hueco tiene 1 mm de profundidad.',
      },
      lift: {
        label: 'Separadas',
        alt: 'El nombre Valentina en una pieza blanca, suspendida sobre el hueco de la base.',
        caption: '',
        detail:
          'El nombre se imprime en una sola pieza. Aquí lo separé para mostrar el hueco.',
      },
      fit: {
        label: 'Encajadas',
        alt: 'Letras blancas encajadas en el birrete negro. El nombre sobresale de la base.',
        caption: '',
        detail: 'Las letras miden 2,2 mm de alto. Al encajar, sobresalen 1,2 mm.',
      },
    },
  },
  cases: {
    close: 'Cerrar caso',
    sales: {
      heading: 'Ventas y cobros',
      tag: 'Telegram · Registro de ventas y cobros',
      summary: 'Un comprobante puede corresponder al adelanto de un pedido que ya existe.',
      body: 'Creé un agente que consulta la caja desde Telegram. Así el equipo puede distinguir una nueva venta del pago de una venta anterior.',
      evidence: [
        [
          'Lee y contrasta',
          'El agente extrae el importe y el número de operación del comprobante. Busca si ya se registró y compara el pago con los pedidos abiertos.',
        ],
        [
          'La persona confirma',
          'Si el importe difiere del mensaje, el agente pide aclararlo. Muestra el movimiento que propone y espera la confirmación para registrarlo.',
        ],
        [
          'La caja calcula lo pendiente',
          'El equipo puede consultar el saldo de cada pedido y separar los adelantos de las ventas sin un pago registrado.',
        ],
      ],
      balanceTag: 'Los mismos 22 pedidos de noviembre de 2026',
      balanceGroup: 'Consultar un corte de la caja',
      november: {
        label: '30 de noviembre',
        summary: '69 % del importe neto cobrado',
        body: '13 pedidos saldados. De los 9 pendientes, 4 tenían un adelanto y 5 seguían sin pago registrado.',
      },
      december: {
        label: '20 de diciembre',
        summary: '89 % del importe neto cobrado',
        body: '17 pedidos saldados. De los 5 pendientes, 2 tenían un adelanto y 3 seguían sin pago registrado.',
      },
      after:
        'Antes de contactar al cliente, ventas puede comprobar si falta registrar un pago o si queda un saldo por cobrar.',
      note: 'Cifras redondeadas de registros históricos. Se excluyen anulaciones y se consideran los ajustes. La diferencia entre fechas no permite atribuir cobros adicionales al agente.',
    },
    workshop: {
      heading: 'Taller 3D',
      tag: 'Del modelo a la impresión',
      summary: 'Primero probé un llavero.',
      body: 'Dejé 0,15 mm de holgura por lado para que las letras entraran en la base. Una vez que comprobé el encaje, el agente generó las 22 bases y los 22 nombres en relieve.',
      fitTag: 'Modelo 3D · Nombre de ejemplo',
      fitGroup: 'Ver cómo encajan las letras',
      compare:
        'Después comparé dos maneras de distribuir las mismas piezas en las placas de impresión.',
      caption: 'Estimaciones para las 44 piezas <span class="time-format">(h:min:s)</span>',
      columns: ['Placas', 'Impresión', 'Material'],
      rows: [
        ['7', '5:30:40', '126,99 g'],
        ['3', '5:02:46', '126,93 g'],
      ],
      result: '27 min 54 s menos de impresión estimada.',
      layout:
        'En la distribución compacta caben 11 bases en cada una de las dos primeras placas y los 22 nombres en la tercera. Si se despegan las letras en esa placa, hay que revisar más piezas a la vez.',
      note: 'El programa estima solo el tiempo de impresión. Las pruebas de ajuste, el montaje y las reposiciones se cuentan aparte. Dos nombres salieron mal y requerían otra impresión.',
    },
    development: {
      heading: 'Desarrollo con agentes',
      tag: 'Del encargo a la prueba · Caso anónimo',
      summary:
        'El sistema detenía la operación, pero dejaba al equipo sin el aviso que necesitaba para investigar.',
      evidence: [
        [
          '01 · Selecciono una tarea en Linear',
          'Mis agentes leen el pedido y la conversación, localizan el código afectado y proponen qué cambiar y cómo probarlo. Reviso ese plan antes de darles paso.',
        ],
        [
          '02 · Un agente programa y prueba',
          'En este cambio pasaron dos grupos completos: 162 pruebas de servicio y 1.048 ejecutadas con Vitest. Todavía faltaba la revisión independiente.',
        ],
        [
          '03 · Otro agente revisa el código',
          'Descubrió que un error de permisos podía detener el proceso sin aviso. Antes de seguir, reprodujimos el error en una prueba nueva y comprobamos si el sistema generaba la alerta.',
        ],
        [
          '04 · Compruebo la corrección',
          'De las 12 pruebas del grupo específico, una falló antes del arreglo. Después pasaron las 12. La operación seguía bloqueada y el sistema generaba la alerta esperada.',
        ],
      ],
      note: 'Los resultados pertenecen a ejecuciones distintas. La decisión de publicar sigue en manos del equipo.',
    },
  },
  calculator: {
    heading: 'Seguimiento de cotizaciones',
    close: 'Cerrar cálculo',
    tag: 'Propuesta · Cifras hipotéticas',
    summary: '¿Cuántas ventas adicionales cubrirían el costo del seguimiento?',
    body: 'El agente cruzaría las cotizaciones del sistema de ventas (CRM) con los pedidos y el inventario. Descartaría las compras ya cerradas y comprobaría si podemos entregar a tiempo. Con esa lista, el vendedor decidiría a quién llamar.',
    instructions:
      'El margen es lo que queda de una venta tras pagar sus costos variables. En el costo mensual incluye la herramienta y el tiempo del equipo. Usa enteros en una misma moneda. Ningún dato se envía.',
    margin: 'Margen por venta',
    cost: 'Costo mensual',
    extra: 'Ventas adicionales al mes',
    reset: 'Restablecer el ejemplo',
    measure: 'Cómo comprobaría las ventas adicionales',
    measureBody: [
      'Dividiría al azar a los clientes con cotizaciones elegibles en dos grupos comparables. Uno mantendría el seguimiento habitual y el otro usaría además las sugerencias del agente.',
      'Durante el mismo plazo compararía pedidos pagados por cliente y margen, descontando devoluciones y el costo del seguimiento. Revisaría también contactos repetidos y bajas. Solo contaría la diferencia atribuible al cambio.',
    ],
    messages: {
      invalid: 'Revisa los valores del ejemplo.',
      invalidField: 'Usa un número entero de 0 a {max} en «{field}».',
      noCost: 'El costo mensual es cero.',
      noMargin: 'Sin margen, las ventas no cubren el costo.',
      one: '1 venta adicional cubre el costo.',
      many: '{n} ventas adicionales cubren el costo.',
      sum: 'En este ejemplo: {extra} × {margin} − {cost} = {net}. {balance}',
      surplus: 'Quedarían {n} a favor.',
      shortfall: 'Faltarían {n} para cubrir el costo.',
      even: 'Punto de equilibrio.',
    },
  },
  webs: {
    tag: 'Diseño y desarrollo',
    heading: 'Webs seleccionadas',
    lead: 'Cómo conecté lo que ve el comprador con el trabajo de cada negocio.',
    open: 'Ver capturas de la web',
    items: {
      ubero: {
        name: 'Ubero',
        status: 'Publicada',
        openLabel: 'Ver capturas de la web de Ubero',
        coverAlt: 'Paisaje de cultivos y logotipo de Ubero.',
        body: 'Organicé el catálogo para que el comprador compare el cacao en grano, en polvo y en manteca. Creé un editor para que Ubero actualice la oferta por su cuenta.',
        cta: 'Comparar los filtros',
      },
      daless: {
        name: 'D’Aless Med',
        status: 'Publicada',
        openLabel: 'Ver capturas de la web de D’Aless Med',
        coverAlt: 'Un estetoscopio y logotipo de D’Aless Med.',
        body: 'Migré 104 productos a un panel que maneja el equipo comercial. Al publicar un cambio, la web dirige cada enlace antiguo a la ficha del producto o al catálogo si ventas la ocultó.',
        cta: 'Ver qué pasa con un enlace antiguo',
      },
      vinacer: {
        name: 'Vinacer',
        status: 'En desarrollo',
        openLabel: 'Ver capturas de la web de Vinacer, en desarrollo',
        coverAlt: 'Una mujer sostiene dos cajas de regalo junto al logotipo de Vinacer.',
        body: 'Un nombre equivocado puede obligar al taller a rehacer un regalo. Diseño la tienda para que puedas revisar cada pieza: Marco en el soporte y Martín en el llavero.',
        cta: 'Ver los nombres por pieza',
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
        proof: 'Comparar los filtros',
        shots: [
          {
            label: 'Portada',
            text: 'Quien ya sabe qué necesita puede pedir una cotización. Quien quiere comparar alimentos puede ir al catálogo.',
          },
          {
            label: 'Catálogo',
            text: 'Al elegir cacao, el comprador ve juntas las tres opciones: grano, polvo y manteca.',
          },
        ],
      },
      daless: {
        title: 'D’Aless Med',
        proof: 'Ver la migración del catálogo',
        shots: [
          {
            label: 'Portada',
            text: 'La portada permite entrar al catálogo o iniciar una consulta. El equipo puede actualizarla desde el panel.',
          },
          {
            label: 'Catálogo',
            text: '67 productos publicados. La primera página muestra 12 y permite cargar los siguientes.',
          },
          {
            label: 'Filtros',
            text: 'De 67 productos, 16 son importados. Al elegir también «Equipos médicos», quedan 6 para comparar.',
          },
        ],
      },
      vinacer: {
        title: 'Vinacer · En desarrollo',
        proof: 'Ver uno o dos nombres',
        shots: [
          {
            label: 'Tienda',
            text: 'El Pack Escritorio incluye un soporte para el celular y un llavero. Quien lo compra elige qué nombre lleva cada pieza.',
          },
          {
            label: 'Personalizar',
            text: 'La casilla permite compartir el nombre «Marco». El resumen muestra cómo quedará cada pieza antes de agregarla al pedido.',
          },
        ],
      },
    },
  },
  webDetail: {
    close: 'Cerrar el detalle del proyecto',
    ubero: {
      tag: 'Catálogo · Publicada',
      summary: '¿Qué cambia al elegir otro alimento?',
      body: 'El comprador puede comparar las opciones de una misma familia sin recorrer el catálogo completo.',
      group: 'Comparar filtros del catálogo',
      cocoa: {
        label: 'Cacao',
        caption: 'Cacao en grano, cacao en polvo y manteca de cacao.',
        alt: 'Captura de Ubero con el filtro de cacao marcado y las tres presentaciones juntas.',
      },
      coffee: {
        label: 'Café',
        caption: 'Café sin tostar.',
        alt: 'Captura de Ubero con el filtro de café marcado y un solo producto.',
      },
      note: 'Capturas del catálogo público. El editor que construí para mantener la oferta al día es de uso interno.',
    },
    daless: {
      tag: 'D’Aless Med · 104 productos migrados',
      summary: 'Ventas decide qué publicar. La web actualiza los enlaces.',
      body: [
        'Migré el catálogo de WooCommerce a Sanity. Conecté el panel comercial con la publicación de la web para que el equipo pueda retirar o recuperar un producto sin pedir un cambio de código.',
        'El destino de cada enlace depende del estado del producto:',
      ],
      group: 'Producto en el panel',
      visible: {
        label: '67 visibles',
        summary: 'Enlace anterior → ficha vigente',
        body: 'La persona llega al producto que guardó, aunque haya cambiado su dirección. Desde la ficha puede pedir una cotización.',
      },
      hidden: {
        label: '37 ocultos',
        summary: 'Enlace anterior → catálogo',
        body: 'Si ventas oculta la ficha, el enlace lleva al catálogo para buscar una alternativa. Al volver a publicarla, ese enlace dirige de nuevo a la ficha.',
      },
      filters:
        'Con los filtros, el comprador puede pasar de 67 productos a 16 importados y luego a 6 equipos médicos importados.',
      cta: 'Ampliar el catálogo filtrado',
      note: 'Probé los 104 enlaces con y sin barra final antes del cambio de dominio. En el sitio publicado revisé una muestra de enlaces, el catálogo y los filtros. Queda por medir cuántas consultas se convierten en ventas.',
    },
    vinacer: {
      tag: 'Personalización · En desarrollo',
      summary: '¿Un nombre para los dos regalos?',
      body: 'En el diseño, puedes escribir el nombre una sola vez para todo el regalo. Si cada pieza es para alguien distinto, desmarcas la casilla y eliges otro nombre para el llavero.',
      group: 'Comparar los nombres del pedido',
      one: {
        label: 'Un nombre',
        alt: 'Casilla marcada para poner Marco en el soporte y en el llavero.',
        caption: 'Soporte: Marco · Llavero: Marco',
      },
      two: {
        label: 'Dos nombres',
        alt: 'Casilla desmarcada. El primer campo contiene Marco y el segundo, Martín.',
        caption: 'Soporte: Marco · Llavero: Martín',
      },
    },
  },
  projects: {
    label: 'Proyectos personales',
    scribe: {
      question: '¿Podemos activar los pagos?',
      body: [
        'Creé Scribe para preparar mis reuniones y consultar a mis agentes de IA sin dejar de escuchar.',
        'Mientras Hex transcribe en vivo en mi Mac, les pido que averigüen qué pasó cuando un cliente volvió a intentar pagar tras un corte de conexión.',
        'Reviso las fuentes antes de responder y, al terminar, confirmo mis compromisos.',
      ],
      cta: 'Ver qué consulté',
      meeting: 'Reunión ficticia',
      stages: 'Momento de la reunión',
      before: {
        label: 'Antes',
        voice: 'Mi agente · Antes de entrar',
        said: 'La compra normal pasó la prueba. Falta saber qué ocurre si se corta la conexión al pagar.',
        mine: 'Lo que quiero aclarar',
        reply: '¿Podemos activar los pagos sin arriesgarnos a duplicar un pedido?',
        outcome:
          '<b>Mi criterio:</b> una compra debe generar un solo pedido, incluso al reintentar.',
      },
      live: {
        label: 'En vivo',
        voice: 'Equipo · 10:15',
        said: '«César, ¿ya podemos activar los pagos en la tienda?»',
        mine: 'Consulto a dos agentes',
        reply:
          'Uno encuentra la prueba de las 10:12. Otro revisa el registro de la tienda: <em>un cobro y dos pedidos.</em>',
        outcome:
          '<b>Respondo:</b> «Todavía no. Podríamos enviar dos pedidos por una sola compra».',
      },
      after: {
        label: 'Después',
        voice: 'Acuerdo de la reunión',
        said: 'Dejamos los pagos desactivados hasta corregir el pedido duplicado.',
        mine: 'Mi compromiso',
        reply: '«Voy a corregirlo y a repetir la prueba con la conexión interrumpida».',
        outcome:
          '<b>Confirmo la nota.</b> Me toca demostrar que un reintento genera un solo pedido.',
      },
    },
    scribeProof: {
      heading: 'Scribe · En vivo',
      close: 'Cerrar la consulta de Scribe',
      tag: 'Reunión ficticia · 10:15',
      summary: '«¿Qué pasó cuando se cortó la conexión al pagar?»',
      body: 'Mientras el equipo conversa, puedo consultar a otros agentes de IA. Esta es la información que revisaría antes de responder.',
      evidence: [
        [
          'Un agente busca la última prueba',
          '10:12 · Al reintentar, la compra C-87 generó un cobro y dos pedidos listos para enviar.',
        ],
        [
          'Otro revisa el registro de la tienda',
          'Encuentra un solo cobro, P-87, y dos instrucciones para preparar el envío: E-202 antes del corte y E-203 después del reintento.',
        ],
        [
          'Mi decisión',
          'Espero para activar los pagos. Primero corrijo el fallo y compruebo que repetir la operación genera un solo pedido.',
        ],
      ],
      log: 'Ver el registro de la compra C-87',
      entries: [
        ['10:11:05', 'Cobro aceptado · P-87'],
        ['10:11:06', 'Preparar envío · E-202'],
        ['10:11:07', 'Se corta la conexión'],
        ['10:12:01', 'Se reintenta el pago · P-87'],
        ['10:12:02', 'Preparar envío · E-203'],
      ],
      logNote:
        'El registro muestra dos instrucciones. La prueba confirma que quedaron dos pedidos listos para enviar. El equipo aún puede evitar que salgan.',
      note: 'Scribe separa el audio del equipo y mi micrófono. Hex transcribe en mi Mac. Yo consulto a los agentes. Los datos de esta reunión son ficticios.',
      cta: 'Ver el acuerdo de la reunión',
    },
    statusline: {
      question: '¿En qué versión estoy trabajando?',
      body: [
        'Creé una barra para Claude Code que me muestra el proyecto y la rama, la versión que estoy editando. También veo cuántas líneas de código agregué y quité.',
        'Mientras programo puedo ver qué modelo de IA uso, cuánto he consumido de cada cuota y cuándo se renueva.',
      ],
      cta: 'Ver la barra original',
      github: 'Ver en GitHub',
      session: 'Lectura de una sesión ficticia de Claude Code',
      sessionTag: 'Sesión de ejemplo',
      repo: 'tienda',
      branch: 'pagos',
      meta: 'Modelo Opus <span>·</span> 42 min de sesión',
      reads: [
        ['Contexto', '30 %'],
        ['Cuota de 5 h', '90 %'],
        ['Cuota semanal', '40 %'],
      ],
      key: 'La conversación y los archivos ocupan el 30\u00a0% del contexto. Ya usé el 90\u00a0% de la cuota de 5\u00a0h. Se renueva a las 17:00.',
      consequence:
        '<b>Voy a mejorar el buscador.</b> Sigo en la rama de pagos. Antes de editar, cambio de rama para mantener separados los dos trabajos.',
    },
    statuslineProof: {
      close: 'Cerrar la barra de Claude',
      tag: 'Salida real de la herramienta · Datos ficticios',
      summary: 'Así se ve al pie de Claude Code.',
      group: 'Formato de la barra',
      zoom: 'Ampliación por secciones',
      full: {
        label: 'Completa',
        alt: 'Dos líneas. Opus, tienda, rama pagos, más 24 y menos 6. Contexto al 30 %, 60k, 42 minutos. Uso al 90 % y al 40 % con sus fechas de renovación.',
        caption:
          'Dos líneas. La cuota de cinco horas se renueva a las 17:00. La semanal, el 23 de diciembre a las 09:00.',
      },
      compact: {
        label: 'Compacta',
        alt: 'Una línea. Opus, tienda, rama pagos, más 24 y menos 6. Contexto al 30 %, 60k, 42 minutos. Cuotas al 90 % y al 40 %.',
        caption:
          'Una línea. Conserva los porcentajes y omite las barras y los horarios de renovación.',
      },
      evidence: [
        [
          'Opus · tienda · pagos · +24 / −6',
          'Opus es el modelo, tienda es el proyecto y pagos es mi rama, la versión en la que trabajo. En esta sesión se agregaron 24 líneas de código y se quitaron 6.',
        ],
        [
          'Contexto 30\u00a0% · 60k · 42 min',
          'La conversación y los archivos ocupan el 30\u00a0% del espacio que Claude puede leer a la vez. «60k» indica que recibió 60\u00a0000 unidades de texto, llamadas tokens. La sesión lleva 42 minutos.',
        ],
        [
          'Cuotas de uso · 90\u00a0% y 40\u00a0%',
          'Ya consumí el 90\u00a0% de mi límite de cinco horas y el 40\u00a0% del semanal. Cada cuota tiene su propio horario de renovación.',
        ],
      ],
      note: 'También personalicé el panel de agentes para ver qué modelo usa cada uno, cuánto lleva trabajando y si terminó o falló.',
    },
  },
  method: {
    tag: 'Sobre mí · Cómo trabajo',
    heading: '¿Qué tendría que cambiar para que valga la pena?',
    lead: 'Soy ingeniero de sistemas. Me especializo en ingeniería de producto y AI Engineering.',
    body: [
      'Antes de programar, sigo un caso real con el equipo. En ventas puede ser una cotización: dónde se detuvo, si terminó en pedido y cuánto margen dejó.',
      'Decidimos si conviene cambiar el proceso, crear una web o desarrollar un agente de IA. Diseño la solución y programo las integraciones. Para escribir y probar el código también uso agentes de desarrollo. Reviso los cambios y los llevo a producción.',
      'Después comparo los resultados con el punto de partida y vuelvo al equipo para decidir qué ajustar.',
    ],
    exampleTag: 'Una hipótesis de ventas',
    example:
      'Si retomamos cotizaciones pendientes, ¿el margen de las ventas adicionales cubre el costo del seguimiento?',
    exampleCta: 'Probar el cálculo',
  },
  contact: {
    tag: 'Contacto',
    heading: 'Sigamos en <span>LinkedIn.</span>',
    body: 'Ahí comparto lo que aprendo sobre producto e IA. También puedes escribirme para contarme tu proyecto.',
    linkedin: 'Ver mi LinkedIn',
    webHeading: 'Hablemos de tu web.',
    webBody:
      'Cuéntame qué te gustaría que alguien pudiera hacer al entrar. Con una frase basta.',
    webNote: 'Lo escribes aquí y lo envías por LinkedIn.',
    fromScratch: 'Empezar de cero',
    improve: 'Mejorar mi web',
    top: 'Volver al inicio',
  },
  message: {
    heading: 'Hablemos de tu web',
    close: 'Cerrar el mensaje',
    tag: 'Mensaje para LinkedIn',
    note: 'Esta página no guarda ni envía lo que escribas. Lo copias y me lo mandas tú por LinkedIn.',
    copy: 'Copiar mensaje',
    required: 'Escribe una frase antes de continuar.',
    failed:
      '<strong>No se pudo copiar.</strong> Tu mensaje está seleccionado: cópialo a mano y abre LinkedIn.',
    openLinkedin: 'Abrir LinkedIn',
    copied: 'Mensaje copiado.',
    copiedBody: 'Abre LinkedIn y pégalo en un mensaje.',
    copiedNote: 'Todavía no se ha enviado nada. Lo recibo cuando lo mandes por LinkedIn.',
    edit: 'Editar el mensaje',
    modes: {
      new: {
        subject: 'Empezar de cero',
        question: '¿Qué quieres que alguien pueda hacer en tu web?',
        placeholder: 'Quiero que mis alumnos elijan una clase y vean si queda lugar.',
        greeting: 'Hola, César. Quiero crear una web desde cero.',
      },
      change: {
        subject: 'Mejorar mi web',
        question: '¿Qué se complica hoy en tu web?',
        placeholder:
          'Los clientes llegan a productos retirados desde enlaces antiguos. Quiero que encuentren una alternativa y puedan consultarnos.',
        greeting: 'Hola, César. Quiero mejorar mi web.',
      },
    },
  },
};

export type HomeContent = typeof es;
