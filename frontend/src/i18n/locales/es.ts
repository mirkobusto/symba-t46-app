// Español. Términos metodológicos LCA/LCC/S-LCA + siglas ILCD/PEF/CSRD/MFCA
// /CBA/TEA sin traducir (normativos).

import type { Locale } from './en'

const es: Locale = {
  common: {
    serverUnreachable: "no se puede contactar con el servidor; comprueba la conexión y vuelve a intentarlo",
    actions: 'Acciones',
    run: 'Ejecutar',
    reset: 'Reiniciar',
    close: 'Cerrar',
    pageLoading: 'Cargando…',
    add: 'Añadir',
    remove: 'Eliminar',
    cancel: 'Cancelar',
    confirm: 'Continuar',
    save: 'Guardar',
    notSet: '(no establecido)',
    optional: 'opcional',
    skip: '(saltar)',
    required: 'Obligatorio',
    examplesAndContext: 'Ejemplos y contexto',
    methodologicalNote: 'Nota metodológica completa',
    yes: 'sí',
    no: 'no',
  },

  // Funding acknowledgement, worded as on the SYMBA website footer.
  eu: {
    emblemAlt: 'Financiado por la Unión Europea',
    fundingStatement: 'Financiado por la Unión Europea en virtud del Acuerdo de Subvención N. 101135562.',
    disclaimer:
      'Sin embargo, las opiniones expresadas son las del autor o autores únicamente y no reflejan necesariamente las de la Unión Europea. Ni la Unión Europea ni la Agencia Ejecutiva Europea de Investigación pueden ser consideradas responsables.',
  },

  footer: {
    logoAlt: 'Symba Project',
    logoTitle: 'Ir al sitio web del proyecto SYMBA',
    toolLine: 'Sistema de seguimiento e informes · Tarea T4.6',
    followUs: 'Síguenos',
    projectInfo: 'Información del proyecto',
    projectWebsite: 'Sitio web del proyecto',
    publicDeliverables: 'Entregables públicos',
    copyright: 'Copyright © {{year}} Symba Project, todos los derechos reservados.',
    privacy: 'Política de privacidad',
    cookies: 'Almacenamiento del navegador',
    terms: "Condiciones de uso",
  },

  siteHeader: {
    logoAlt: 'Symba Project',
    logoTitle: 'Ir al sitio web del proyecto SYMBA',
    navLabel: 'Sitio web del proyecto SYMBA',
    menuOpen: 'Abrir el menú',
    menuClose: 'Cerrar el menú',
    backToSite: 'Sitio web del proyecto',
    tool: 'Herramienta de evaluación',
    phoneGroup: 'Sitio web del proyecto SYMBA (en inglés)',
    // Labels of the sections of the project website, which is in English.
    nav: {
      about: 'About',
      project: 'Project',
      partners: 'Partners',
      news: 'News & Events',
      download: 'Download',
      contact: 'Contact Us',
    },
  },

  layout: {
    skipToMain: 'Ir al contenido principal',
    brand: 'SYMBA T4.6',
    brandTag: 'Sistema de seguimiento e informes para la simbiosis industrial',
    about: 'Acerca de',
    footer: 'SYMBA T4.6 · Sistema de seguimiento e informes · MVP',
    shortcutsHint: 'Pulsa {{key}} para los atajos',
  },

  share: {
    buttonLabel: "Compartir el enlace público", title: 'Compartir este informe',
    lead: 'Envía uno de estos enlaces a una parte interesada. Mismo caso, presentado de forma distinta para cada público; no hace falta iniciar sesión para abrirlo. Para la etiqueta de un producto, comparte el enlace Usuario final.',
    close: 'Cerrar', done: 'Hecho', copy: 'Copiar', copied: 'Copiado ✓',
    copyFailed: 'No se pudo copiar: copia la dirección a mano.',
    saveFirstTitle: 'Guarda primero el caso',
    saveFirstBody: "Para compartir, el caso tiene que estar guardado en el servidor, y para guardarlo hace falta una cuenta. Inicia sesión, guarda el caso con «{{button}}» y vuelve a abrir esta ventana.",
    audience: { industry: '🏭 Industria', community: '🌳 Comunidad', authority: '🏛 Autoridad local', enduser: '👤 Usuario' },
    publicToggle: 'Hacer que este informe lo pueda leer cualquiera que tenga el enlace',
    preparedByLabel: 'Preparado por (aparece en el informe)',
    contactLabel: 'Contacto para preguntas sobre este caso (opcional)',
    contactHint: "Las empresas también devuelven a esta dirección el Data Collection File rellenado: escribe la persona que realiza el estudio.",
    saveSharing: 'Guardar nombre y contacto',
    notSharedBody: 'El informe no es público: solo tú puedes abrir este caso. Activa el uso compartido para obtener los enlaces.',
    sharedBody: "El informe es público: cualquiera que tenga uno de estos enlaces puede leerlo. Muestra los intercambios con los nombres que les diste y los países de las empresas de tu red; no muestra los nombres de las empresas ni las notas y las cantidades de los flujos.",
    countryPage: "Un caso compartido aparece también en la página pública de cada país donde está una de sus empresas, una vez que has dibujado la red en el Data Collection File con el país de cada empresa.",
    signInButton: 'Inicia sesión para guardar y compartir',
    saveFirstBodySignedIn: "Para compartir, el caso tiene que estar guardado en el servidor. Guárdalo primero con «{{button}}» en la página de resultados y vuelve a abrir esta ventana.",
  },

  reader: {
    thisCaseOnly: "Esta página vale solo para este caso; otro proyecto se plantea a partir de sus propias respuestas.",
    whoIsBehind: "¿Quién está detrás de SYMBA?",
    countries: "Dónde están las plantas: {{countries}}",
    flowsAsNamed: "Los intercambios, con los nombres que les dio quien preparó el caso:",
    whatYouCanDoEndUser: "Este estudio todavía se está preparando. Para saber qué significa para el producto que has comprado, pregunta a quien puso este enlace en él; sobre el estudio, escribe a quien lo preparó: {{contact}}. Los resultados, cuando se carguen, aparecerán en esta misma página, en el mismo enlace.",
    tagline: 'Informe público',
    // plain titles for the public views (decided by Fable, UX round 2026-11-03)
    verdict: {
      A: { title: 'Un intercambio demasiado pequeño para cambiar la economía en su conjunto, evaluado con datos medios', body: 'El intercambio es pequeño frente a la economía en su conjunto: el estudio describe lo que sustituye con datos medios de mercado (el mix eléctrico nacional, el material virgen medio). Esto no dice nada sobre lo grandes que son sus efectos en las plantas o en el territorio: eso es lo que medirá el estudio.' },
      B: { title: 'Una decisión a gran escala, evaluada con los cambios de mercado que provoca', body: 'La decisión es lo bastante grande como para cambiar lo que la economía construye o cierra: el estudio modela esos cambios en lugar de usar datos medios.' },
      C1: { title: 'Una red existente, descrita tal como funciona', body: 'No se toma ninguna decisión: el estudio documenta lo que la red ya aporta, frente a lo que cada empresa haría sin ella.' },
      C2: { title: 'Las cuentas propias de una sola empresa', body: 'El estudio informa de la parte de las cargas de una sola empresa, sin crédito por lo que sus intercambios ahorran en otra parte.' },
    },
    labelLine: '¿Este enlace viene de la etiqueta de un producto? Esta página describe cómo se estudiarán los intercambios entre las empresas. Todavía no dice nada sobre el producto que has comprado.',
    loading: 'Cargando el informe…',
    notFoundTitle: 'Informe no encontrado',
    notFoundBody: "Este informe no está disponible: puede que el enlace esté incompleto o que quien lo compartió haya dejado de compartirlo. Pregunta a quien te lo envió.",
    aboutLink: 'Conocer SYMBA',
    eyebrow: 'Informe compartido · {{name}}',
    summaryTitle: "Cómo se hará la evaluación",
    scoringTitle: "Resultados",
    complianceTitle: 'Señales de cumplimiento',
    whatTitle: "Qué es esta página",
    whatBody: "Cómo debe evaluarse este caso de simbiosis industrial: qué decisiones de método se aplican y qué datos hay que recoger. Todavía no contiene resultados (ni emisiones, ni costes, ni datos sociales) y no es una certificación de ninguna empresa ni producto. Las cifras las calcula aparte quien realiza el estudio.",
    caseTitle: "El caso",
    running: { yes: "Estos intercambios ya tienen lugar.", no: "Estos intercambios están previstos o acaban de empezar." },
    market: "Mercado de referencia: {{market}}",
    updated: "Guardado el {{date}}",
    methodEyebrow: "Cómo se evaluará",
    sectorTag: "Sector: {{sector}}",
    scaleTag: "Interacciones: {{scale}}",
    compliance: {
      review: { name: "Revisión independiente del estudio", panel: "Prevista: un panel de al menos tres expertos independientes revisa el estudio antes de cualquier afirmación pública (ISO 14044).", journal: "Prevista: el estudio pasa la revisión por pares de una revista científica.", none: "No prevista en este estudio. El informe técnico completo sigue disponible si se pide una revisión.", badge: { panel: "panel de tres o más expertos", journal: "revisión por pares de una revista", none: "no prevista en este estudio" } },
      pef: { name: "Huella ambiental de producto UE (PEF)", desc: "El estudio sigue el método europeo de huella, incluida la Circular Footprint Formula.", descC2: "No aplicable: las cuentas de una sola empresa usan asignación, no la Circular Footprint Formula (ILCD C2).", descB: 'Ejecutada como análisis de sensibilidad: la Situación B se modela de forma consecuencial.' },
      public: { name: 'Aseveración comparativa divulgada al público', desc: "Afirmar en público que un producto es mejor o equivalente a otro exige un panel de revisión ISO." },
      dnsh: { name: "Taxonomía UE «no causar un perjuicio significativo» (DNSH)", desc: "Una verificación aparte para la financiación ligada a la taxonomía (art. 17); esta herramienta no la realiza." },
      slcc: { name: 'Planteado para una decisión pública (LCC social)', yes: 'Sí: el cálculo de costes incluye la lectura de la sociedad que necesita una decisión pública (impuestos y subvenciones corregidos, efectos ambientales valorados; D4.2 §2.3).', no: 'No: el cálculo de costes se queda a nivel de empresa y de cadena de valor. Si un organismo público tiene que decidir sobre este caso, pide al analista que plantee el estudio para un objetivo público.', c2: 'No aplicable: las cuentas de una sola empresa se calculan solo a nivel de empresa.', off: 'No evaluado: el estudio no tiene dimensión económica.', undeclared: "No declarado: el estudio no dice si un organismo público tiene que decidir sobre él. Pregunta al analista." },
      notPlanned: "no prevista en este estudio",
      notAssessed: "no evaluada por esta herramienta",
    },
    audience: {
      choose: "¿Quién eres? Elige tu vista: los hechos son los mismos en las cuatro.",
      showingFor: 'Vista para: {{name}}',
      industry: { short: '🏭 Industria', name: 'Industria', title: 'Vista operador', body: 'Vista técnica de la configuración metodológica, para las empresas que hacen funcionar la simbiosis.' },
      community: { short: '🌳 Comunidad', name: 'Comunidad', title: 'Impacto local', body: 'Cómo se estudiarán los efectos sobre la zona y sobre las personas cercanas a las plantas: transporte, aire, agua y suelo locales, lo que se esparce en los campos, si se escucha a los vecinos. Todavía no hay resultados.' },
      authority: { short: '🏛 Autoridad', name: 'Autoridad local', title: 'Vista regulatoria', body: "Cómo se plantea la evaluación: costes, bienes compartidos, escenario de referencia, afirmaciones públicas, horizonte, efectos sociales." },
      enduser: { short: '👤 Usuario', name: 'Usuario final', title: 'Resumen', body: "De qué trata este caso y qué se evaluará. Todavía no hay resultados." },
    },
    note: "Cada pestaña muestra el mismo caso desde un punto de vista distinto; los hechos son los mismos en las cuatro.",
    about: {
      isTitle: "¿Qué es la simbiosis industrial?",
      isBody: "Cuando los restos de una empresa (suero, serrín, calor, agua) se convierten en la materia prima de otra en lugar de tirarse.",
      eyebrow: 'Acerca de SYMBA T4.6', title: 'Informes públicos', lead: 'Alguien compartió un caso contigo.',
      whoTitle: '¿Quién está detrás?', whoBody: "SYMBA es un proyecto de investigación financiado por la Unión Europea (Horizon Europe, acuerdo de subvención 101135562) que desarrolla herramientas abiertas para la simbiosis industrial en la industria de base biológica. Esta herramienta la ha desarrollado ENCO, con CIRCE y CET; no pertenece a ninguna de las empresas cuyos casos describe.",
      whatTitle: '¿Qué es un informe?', whatBody: "Un informe compartido describe cómo debe evaluarse un caso de simbiosis industrial: qué intercambios entre empresas abarca y qué decisiones de método se aplican a su evaluación ambiental, económica y social. Las cuatro pestañas cuentan el mismo caso a cuatro tipos de lector.",
      whereTitle: '¿Dónde saber más?', whereBody: 'Visita el sitio del proyecto',
      enterTool: 'Entrar en la herramienta',
      backToReport: "Volver al informe",
    },
    region: {
      unknownTitle: "Código de país desconocido",
      unknownBody: "«{{code}}» no es un código de país. La dirección termina con el código de dos letras de un país, por ejemplo /r/region/ES.",
      empty: "Ningún caso compartido tiene todavía una empresa en este país.",
      eyebrow: "Página del país · {{code}}",
      title: "{{country}}: casos compartidos",
      lead: "Casos de simbiosis industrial compartidos con al menos una empresa en este país.",
      howTitle: "Qué se cuenta",
      how: "Un caso se cuenta aquí cuando su autor lo ha compartido y ha dibujado su red en el Data Collection File, indicando el país de cada empresa. Un caso no compartido, o sin red dibujada, no aparece: esta página puede mostrar menos casos de los que existen. Un caso con empresas en varios países aparece en la página de cada uno.",
      casesTitle: "Los casos",
      sharedOn: "compartido el {{date}}",
      dashboardLink: "Todos los casos guardados en la herramienta, compartidos o no, de todos los países: el panel de casos",
      total: 'Casos', situations: 'Situaciones ILCD', sectors: 'Sectores',
      bySituationTitle: 'Por situación ILCD', bySectorTitle: 'Por sector', tableKey: 'Valor', tableCount: 'Cantidad',
      errorTitle: "Página del país no disponible",
      errorBody: "No se pudieron cargar los datos de este país.",
    },
    preparedBy: 'Preparado por {{name}}. Respuestas introducidas por el autor del caso, no verificadas por SYMBA.',
    contact: 'Para preguntas sobre este caso: {{contact}}',
    noContact: 'Para preguntas sobre este caso, dirígete a quien te envió el enlace. SYMBA construyó la herramienta; no realiza este estudio.',
    whatYouCanDo: 'Este estudio todavía se está preparando. Si quieres que se escuche a los vecinos (entrevistas, cuestionarios), o si te preocupan el tráfico, los olores o lo que se esparce en los campos, escribe a quien lo preparó: {{contact}}. Los resultados, cuando se carguen, aparecerán en esta misma página, en el mismo enlace.',
    whatYouCanDoTitle: 'Qué puedes hacer',
    dataRequestTitle: 'Si te piden datos',
    dataRequest: 'Quien realiza el estudio envía a cada empresa un libro Excel, el Data Collection File: tus filas son los flujos que tu empresa cede o recibe (cantidades, transporte, costes, instalaciones implicadas). Rellénalo y devuélvelo a {{contact}}. Solo quien realiza el estudio lo crea y lo modifica; no se rellena en esta página.',
    dataRequestNoContact: 'Quien realiza el estudio envía a cada empresa un libro Excel, el Data Collection File: tus filas son los flujos que tu empresa cede o recibe (cantidades, transporte, costes, instalaciones implicadas). Rellénalo y devuélvelo a quien te lo envió. Solo quien realiza el estudio lo crea y lo modifica; no se rellena en esta página.',
  },

  adminShell: {
    navLabel: 'Navegación principal',
    menuOpen: "Menú",
    menuClose: "Cerrar",
    footerGa: 'GA',
    footerProgramme: 'Horizon Europe · M22–M36',
    groups: {
      workspace: 'Espacio de trabajo',
      reports: 'Informes',
      system: 'Sistema',
    },
    nav: {
      home: 'Inicio',
      questionnaire: "Cuestionario",
      cases: 'Mis casos',
      recentResult: 'Último resultado',
      stakeholder: 'Informes por público',
      aggregate: "Panel de casos",
      dcf: 'Data Collection File',
      about: 'Acerca de',
    },
  },

  health: {
    backendLabel: 'Backend',
    checking: 'comprobando',
    ok: 'OK',
    unreachable: 'inaccesible',
    bannerPart1: 'El backend en',
    bannerPart2:
      'no está disponible. El cuestionario funciona pero las ejecuciones de la pipeline fallarán hasta que el backend vuelva a estar online.',
  },

  savedStatus: {
    empty: 'Sin borrador',
    justNow: 'Borrador guardado · ahora',
    secondsAgo: 'Borrador guardado · hace {{n}}s',
    minutesAgo: 'Borrador guardado · hace {{n}}m',
    hoursAgo: 'Borrador guardado · hace {{n}}h',
  },

  home: {
    intro: {
      what: { title: "Qué hace", body: "Te dice cómo debe plantearse la evaluación de un intercambio de simbiosis industrial, según las directrices SYMBA, y qué datos recoger de las empresas implicadas." },
      not: { title: "Qué no hace", body: "No calcula los resultados: ni emisiones, ni costes, ni datos sociales. Los calcula quien realiza el estudio, con los datos que pide la herramienta." },
      who: { title: "Para quién es", body: "Analistas de sostenibilidad y consultores plantean aquí sus estudios; empresas, organismos públicos y asociaciones leen los informes y ven qué datos se les pedirán; los ciudadanos que han recibido un enlace, por ejemplo desde la etiqueta de un producto, leen el informe público." },
    },
    title: "SYMBA: evaluar la simbiosis industrial",
    tagline: "Cómo plantear la evaluación ambiental, económica y social de un intercambio entre empresas, y qué datos recoger.",
    description: "Responde a preguntas sobre tu caso: el residuo, el subproducto, el calor o el agua de una empresa que se convierten en materia prima de otra. Obtienes la configuración metodológica que debe seguir el estudio y un Data Collection File para enviar a los socios.",
    startButton: "Iniciar una nueva evaluación",
    modeLabel: "Cómo quieres responder",
    modeExpert: 'Experto',
    modeGuided: 'Guiado',
    modeHint: {
      expert: 'Cuestionario rápido para analistas de simbiosis industrial y revisores familiarizados con la terminología ILCD / LCSA.',
      guided: 'Modo paso a paso para industriales, representantes comunitarios y responsables políticos. Cada pregunta lleva una explicación en palabras sencillas; la nota metodológica completa queda a un clic.',
    },
    hero: { title: 'Iniciar una nueva evaluación de simbiosis industrial' },
    openCasesLink: 'O abrir un caso guardado',
    presetsTitle: "Ejemplos publicados",
    presetsMeta: "13 casos de artículos científicos revisados por pares",
  },

  // DRAFT: English until the notice has been through legal review and is translated.
  docxReport: {
    title: "Informe del caso",
    titleWithCase: "Informe del caso: {{name}}",
    about: "Qué es este documento: cómo debe evaluarse este caso de simbiosis industrial, qué decisiones metodológicas se aplican y qué debe documentar el estudio. No contiene resultados (ni emisiones, ni costes, ni indicadores sociales) y no es una certificación de ninguna empresa ni de ningún producto: las cifras las calcula quien realiza el estudio. Generado por la herramienta SYMBA a partir de las respuestas que se recogen más adelante.",
    cover: {
      case: "Caso",
      reference: "Referencia del caso",
      preparedBy: "Preparado por",
      contact: "Contacto",
      generatedOn: "Generado el",
      answers: "Respuestas",
      saved: "tal como se guardaron el {{date}}",
      savedNoDate: "tal como se guardaron en la herramienta",
      diverged: "con cambios aún no guardados (último guardado el {{date}})",
      divergedNoDate: "con cambios aún no guardados",
      unsaved: "no guardadas en la herramienta: el borrador abierto en el navegador",
    },
    sections: {
      summary: "Resumen",
      answers: "Las respuestas",
      decisions: "Puntos de decisión",
      obligations: "Qué debe documentar el estudio",
      scenarios: "Escenarios alternativos",
    },
    meaning: "Qué significa esta configuración",
    counts: "Obligaciones por documentar: {{obligations}}. Puntos de decisión por comprobar: {{cdps}}. Se detallan más adelante.",
    nextNone: "A estas respuestas no se aplica ninguna obligación metodológica y no ha surgido ningún punto de decisión crítico. Siguiente paso: recoger los datos (ver el Data Collection File).",
    blocked: "Bloqueado: las respuestas activan los bloqueos indicados abajo; revísalas.",
    whyAlways: "todo estudio de este tipo",
    none: "(ninguno)",
    notSet: "(sin respuesta)",
    notes: "Notas sobre las respuestas",
    decisionsLead: "Puntos en los que los métodos podrían divergir. Para cada uno la herramienta indica cómo se resuelve; quien realiza el estudio comprueba que el estudio lo siga.",
    obligationsLead: "{{count}} obligaciones ({{groups}}), activadas por las respuestas. Cada fila dice qué pide la obligación y qué respuestas la hacen aplicable. El Data Collection File las recoge de nuevo en la hoja del analista, con el responsable y el estado de cada una.",
    col: {
      obligation: "Obligación",
      asks: "Qué pide",
      why: "Por qué se aplica aquí",
    },
    ruleBodyB07: "Los truncamientos de los límites deben declararse abiertamente, para cada dimensión activa, entre los puntos ciegos conocidos del estudio (B-07).",
    cdpCase: {
      cdp01NotB: "Mismo escenario de referencia y mismo factor de calidad Q en el LCA y en el E-LCC: los mismos productos sustituidos en el mismo mercado (IR-07, IR-09; D4.2 §5.1).",
      cdp08NoD: "Ninguna puntuación ponderada o única en la divulgación pública (IR-10); internamente, tres paneles separados (IR-04).",
    },
    scenario: {
      lead: "Cada escenario da a algunas respuestas del caso un valor distinto. Para cada uno: qué cambia en las respuestas y qué cambia como consecuencia. Tampoco para los escenarios la herramienta calcula resultados.",
      answers: "Qué cambia en las respuestas",
      noAnswer: "No cambia ninguna respuesta.",
      effects: "Qué cambia como consecuencia",
      same: "La configuración sigue igual.",
      situation: "Cómo se plantea el estudio",
      flowQ5: "Quién paga a quién por «{{flow}}»",
      change: "{{label}}: {{before}} → {{after}}",
      added: "Obligaciones que añade: {{list}}",
      removed: "Obligaciones que dejan de aplicarse: {{list}}",
      network: "Qué cambia en su red",
      error: "No se pudo ejecutar el escenario: {{error}}",
    },
    appendix: {
      title: "Anexo: detalle técnico para el analista",
      lead: "Para quien realiza el estudio. Los nombres son los identificadores de las tablas metodológicas de la herramienta; la salida completa del motor, clave por clave, está en el archivo del caso (.json) que se descarga desde la página de resultados.",
      quotes: "Pasajes de los entregables citados (en inglés, tal como se publicaron)",
      fields: "Campos del motor a los que se refiere cada obligación",
      nodes: "Nodos activados",
      countsByPrefix: "Recuento por prefijo",
      advanced: "Ajustes avanzados",
    },
    footer: "{{case}} · página {{page}} de {{pages}}",
    footerNoCase: "Informe del caso SYMBA · página {{page}} de {{pages}}",
    q: {
      q0: "Q0 tipo de estudio",
      q1: "Q1 qué analizas",
      q2: "Q2 los intercambios ya tienen lugar",
      q2b: "Q2b red de larga duración",
      q3: "Q3 dimensiones",
      q4: "Q4 uso de los resultados",
      q5: "Q5 quién paga a quién, por flujo",
      q5extra: "Por flujo: vendible a otros / sector Part 2",
      q6a: "Q6a sector",
      q6b: "Q6b madurez tecnológica",
      q7: "Q7 concentración de las interacciones clave",
      q7b: "Q7b mercado de referencia",
      q8a: "Q8a año de operación",
      q8b: "Q8b periodo de análisis (años)",
      q8c: "Q8c vida de los activos (años)",
      q9: "Q9 decisión y escala",
      q9b: "Q9b cribado de mercado documentado",
      q10: "Q10 objetivo público",
      q11: "Q11 qué compara el estudio",
      q12: "Q12 bienes dedicados y compartidos",
    },
  },
  privacy: {
    "title": "Privacy and data storage",
    "draft": "DRAFT for legal review, not yet the privacy notice of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft 2, 2026-11-03.",
    "languageNote": "Borrador en revisión jurídica, todavía sin validez definitiva. Por ahora esta página solo está disponible en inglés.",
    "sections": [
      {
        "id": "controller",
        "title": "1. Who is responsible",
        "paragraphs": [
          "[PLACEHOLDER: the SYMBA partner that operates this subdomain: name, address, contact. To be completed by the owner.]",
          "The project website https://www.symbaproject.eu/ has its own privacy policy, which covers the website. This page covers this tool."
        ],
        "items": []
      },
      {
        "id": "what",
        "title": "2. What this tool does",
        "paragraphs": [
          "It helps practitioners configure the methodology of a life-cycle study of an industrial symbiosis (Horizon Europe project SYMBA, Grant Agreement 101135562, task T4.6) and prepare the data collection file and reports. It does not compute environmental, cost or social results."
        ],
        "items": []
      },
      {
        "id": "data",
        "title": "3. What we keep",
        "paragraphs": [],
        "items": [
          "Your account: email address, a bcrypt hash of your password (never the password itself), your role and the creation date. The email also sits inside the sign-in token (valid 12 hours) that your browser keeps. Registration is open to anyone unless the operator has closed it; only the operator's address becomes administrator.",
          "The cases you save: name, questionnaire answers, flows, optional sites (coordinates, country), the content of the data collection file (actor names, contact roles, costs), scoring data, the owner, and a public link name if you share a report.",
          "Technical logs: the server's access log records the visitor's IP address, the time, the path and the status of each request; it goes to the container log of the host, rotated at 5 files of 10 MB. [PLACEHOLDER: logs of the reverse proxy or TLS terminator in front of the tool.]",
          "In your browser (local storage, not cookies): symba-auth (sign-in), symba-case-draft and symba-dcf-draft (unsaved work), symba-preferences and symba-language. The tool sets no cookies and loads its fonts from its own server, with no request to third parties."
        ]
      },
      {
        "id": "purposes",
        "title": "4. Why, and on what legal basis",
        "paragraphs": [
          "[PLACEHOLDER: purposes and legal basis, to be completed by the controller: operating the tool and its accounts for the SYMBA project (GA 101135562), security of the service.]"
        ],
        "items": []
      },
      {
        "id": "recipients",
        "title": "5. Who can see it",
        "paragraphs": [
          "Hosting provider: [PLACEHOLDER]. A saved case is not public: its report can be read at a link of the form /r/… only after its owner turns sharing on in the Share dialog, and stops being readable when sharing is turned off. While shared, anyone who has the link can read the report: the answers and the names of the flows, without flow notes, quantities, sites or scenarios. The name and the contact written in \"Prepared by\" and \"Contact for this case\" are published on the report by the user's choice; leave them empty to publish neither. Saving a case on the server requires an account; each saved case can be read and changed only by its owner and by the administrator (the first account registered), who can read and change every case: do not enter personal data of third parties."
        ],
        "items": []
      },
      {
        "id": "storage",
        "title": "6. How long, and how to delete",
        "paragraphs": [
          "Nothing is deleted automatically. You can delete your cases and the data collection content of a case from the tool. Deleting your account is not self-service yet: write to [PLACEHOLDER: contact]. Backups: [PLACEHOLDER: frequency and retention]."
        ],
        "items": []
      },
      {
        "id": "rights",
        "title": "7. Your rights",
        "paragraphs": [
          "Under the GDPR (articles 15 to 22) you can ask for access, rectification, erasure, restriction, portability and object to processing: [PLACEHOLDER: contact]. You can complain to the supervisory authority: [PLACEHOLDER: authority]."
        ],
        "items": []
      }
    ]
  },
  about: {
    whoTitle: "Quién la ha hecho",
    whoBody: "La herramienta la ha desarrollado ENCO, con CIRCE y CET, como tarea T4.6 de SYMBA, un proyecto financiado por el programa Horizon Europe de la Unión Europea (acuerdo de subvención 101135562). No pertenece a ninguna de las empresas cuyos casos evalúa.",
    sourcesTitle: "En qué se basa",
    sourcesBody: "Preguntas, reglas y peticiones de datos siguen los entregables metodológicos del paquete de trabajo 4 de SYMBA: D4.1 (análisis del ciclo de vida de la simbiosis industrial, con sus capítulos sectoriales), D4.2 (coste del ciclo de vida) y D4.3 (análisis social del ciclo de vida). Cada fila del resultado cita la sección de la que procede.",
    notTitle: "Qué no hace",
    notBody: "No calcula resultados ambientales, económicos ni sociales (ni kg CO2eq, ni VAN, ni indicadores sociales): dice cómo plantear el estudio y qué datos recoger. Las cifras las calcula quien realiza el estudio, con programas dedicados de LCA y de costes.",
    divergencesTitle: "Dónde se aparta de los entregables, a propósito",
    divergencesLead: "Algunas decisiones son de la herramienta, indicadas aquí para que un revisor las vea:",
    divergences: {
      c2: "Las cuentas de una sola empresa (Situación ILCD C2) solo se valoran a nivel de empresa: una decisión de la herramienta, no una regla de la D4.2.",
      situation: 'Un estudio de una red existente que evalúa una opción para ella (una mejora, una ampliación) se lee como Situación A; uno que solo documenta la red es Situación C1 (lectura T4.6 de la tabla 1 y del §4.3.2 de la D4.1).',
      uncertainty: 'La matriz Pedigree se escribe como obligatoria cuando los resultados van a un panel de revisión, a la alineación con las políticas de la UE o a una publicación (Q4 = C, D o E) y como recomendada en los demás casos, y se activa tanto para el LCA como para el LCC cuando los intercambios aún no se producen (Q2 = B, regla CIR-02); el Monte Carlo se pide para el LCA con sus propias condiciones (Q4 = C, D o E, o tecnología por debajo de TRL 9) y siempre para el cálculo de costes. La D4.1 §13.3.2 y la D4.2 §7.1, §10.3 piden ambos en todo estudio.',
      policy: "La alineación con las políticas de la UE (Q4 = D) introduce los precios CE Delft y la asignación por net tax factor, que la D4.2 vincula al LCC social.",
      assets: 'Q12 cuenta los bienes construidos para los intercambios, hoy o hace años, aunque los use una sola empresa (D4.1 §6.3.3: propios del escenario de simbiosis), donde la D4.2 §4.2 habla de bienes nuevos y compartidos.',
      interdependent: 'Para un flujo interdependiente (Q5 = d) la D4.2 §6.2 indica una clave de asignación en el E-LCC, mientras que la D4.1 §8.3.6 parte de la sustitución; la herramienta pide al E-LCC que siga al LCA (D4.2 §6.3) y señala la diferencia.',
      lccB: 'En la Situación B el LCA es consecuencial y la Circular Footprint Formula de la PEF, cuando se pide (Q4 = D), se ejecuta como análisis de sensibilidad; ningún nodo del cálculo de costes tiene aún una formulación consecuencial, así que el LCC sigue su tipo (la D4.2 §2.2 pide un solo paradigma por estudio).',
    },
    contactTitle: "Contacto",
    contactBody: "Para preguntas sobre la herramienta o el proyecto, escribe desde la página de contacto del sitio de SYMBA:",
    technicalTitle: "Detalles técnicos (para especialistas)",
    title: 'Acerca de',
    p1:
      'SYMBA T4.6 ayuda a quien plantea una evaluación de sostenibilidad del ciclo de vida de una simbiosis industrial: a partir de un cuestionario sobre el caso deduce qué metodología se aplica, qué prácticas hay que documentar y qué datos recoger de los socios de la red. No calcula los resultados: las cifras las calcula fuera de la herramienta quien realiza el estudio, y nadie las calcula automáticamente; esta versión aún no permite cargarlas en un caso.',
    p2:
      'El cuestionario (Q0-Q12; Q9 fija la situación ILCD, Q10 el S-LCC) impulsa la activación de los 186 nodos Phase 1 más 40 reglas cross-method (18 IR + 10 CIR + 5 FU + 7 B). El enforcement L3 en tiempo de reporting (IR-04 + IR-10) más 11 Critical Decision Points hacen aflorar las tensiones cross-method.',
  },

  error: {
    title: 'Algo salió mal',
    backHome: 'Volver al inicio',
    fallback: 'Error inesperado',
  },

  questionnaire: {
    parts: {
      study: 'El estudio',
      exchanges: 'Los intercambios',
      description: 'Descripción del caso',
    },
    scopeNote: "Esta herramienta no calcula las cifras de LCA/LCC/S-LCA. Deriva la configuración metodológica que tu caso requiere y los datos que debes recoger; las cifras las calcula fuera de la herramienta quien realiza el estudio, y esta versión aún no permite cargarlas en el caso.",
    title: 'Cuestionario',
    guidedBannerTitle: 'Modo guiado activo',
    guidedBannerBody:
      "Cada pregunta empieza con una explicación breve, en palabras sencillas. La nota metodológica completa, con la redacción de los entregables del proyecto, queda a un clic debajo de cada pregunta.",
    intro:
      'Preguntas sobre tu caso de simbiosis industrial, en tres partes: el estudio, los intercambios y una descripción del caso. Obligatorias: las dimensiones (Q3), la decisión y su escala (Q9), el sujeto (Q1) y, con la dimensión económica, el objetivo público (Q10); el resto es opcional y afina la configuración.',
    introPlain: "Preguntas sobre tu intercambio entre empresas, en tres partes. Las marcadas con * son obligatorias; las demás hacen el resultado más preciso. Bajo cada pregunta encontrarás una breve explicación en palabras sencillas.",
    lead: "Las preguntas tratan de cómo se plantea el estudio, no de los datos técnicos de las empresas: responde quien coordina el estudio, que puede recoger antes la opinión de sus colegas (por eso puedes imprimir las preguntas). El resultado es la configuración de los estudios que elijas (ambiental LCA, económico LCC, social S-LCA) según las directrices de SYMBA, y un archivo de recogida de datos (Excel o Word) con las preguntas técnicas que hay que pasar a las empresas. La herramienta no calcula los resultados del estudio (impactos, costes, indicadores sociales). Tus respuestas se quedan en este navegador; con una cuenta gratuita puedes guardar el caso desde la página del resultado y retomarlo desde «Mis casos».",
    leadPlain: "Las preguntas tratan de cómo plantear el estudio, no de los datos técnicos de las empresas: responde quien coordina el estudio, que puede consultar antes a sus colegas (por eso puedes imprimir las preguntas). Al final recibes cómo hay que plantear el estudio que elijas (ambiental, económico o social), según las directrices de SYMBA, y un archivo (Excel o Word) con las preguntas técnicas que hay que pasar a las empresas. La herramienta no hace los cálculos: los hace después un analista. Tus respuestas se quedan en este navegador; con una cuenta gratuita puedes guardar el caso y retomarlo cuando quieras.",
    runButton: 'Calcular la configuración',
    runningButton: 'Calculando…',
    resetButton: "Iniciar una nueva evaluación",
    stepper: {
      progress: "Pregunta {{n}} de {{total}} · {{part}}",
      back: "← Atrás",
      next: "Siguiente →",
      showAll: "Mostrar todas las preguntas en una página",
      showSteps: "Una pregunta cada vez",
      navLabel: "Preguntas",
      totalChanges: 'El número de preguntas cambia con tus respuestas.',
    },
    examplesLink: "¿Quieres ver cómo responde un estudio real? Carga un ejemplo publicado",
    printButton: "Imprimir las preguntas",
    printPick: "Elige una respuesta:",
    printPickPerFlow: "Elige una respuesta por flujo:",
    stillRequired: "Falta responder:",
    goToFirstMissing: "ir a la primera",
    flowsMissingQ5: "quién paga a quién, para cada flujo",
    shortcutTip: 'Tip: Ctrl/⌘+Enter para ejecutar',

    q0: {
      title: 'Q0 — ¿Qué tipo de estudio de simbiosis es: análisis, mejora, ampliación, diseño o reestructuración?',
      help: 'Opcional. El tipo de estudio, tal como la D4.1 pide declararlo en el objetivo. Por sí solo no cambia nada.',
      details: 'La D4.1 §4.3.2, siguiendo a Mattila et al. (2012), pide clasificar el objetivo según un marco consolidado. Análisis evalúa una red existente para entender su desempeño; Mejora identifica los puntos críticos de una red existente para optimizarla; Ampliación evalúa los impactos de añadir un nuevo socio o intercambio; Diseño compara opciones tecnológicas y logísticas para una red nueva, planificada; Reestructuración evalúa una reconfiguración importante de una red consolidada. La respuesta va en el informe y en el Data Collection File; cómo se modela el estudio lo siguen decidiendo las preguntas siguientes. El motor solo señala dos contradicciones: un análisis cuyos intercambios todavía no tienen lugar, y un diseño cuyos intercambios ya tienen lugar (Q2).',
      options: {
        unset: { label: 'Sin respuesta' },
        analysis: { label: 'Análisis', description: 'Evaluar una red existente para entender su desempeño.' },
        improvement: { label: 'Mejora', description: 'Encontrar los puntos débiles (hotspots) de una red existente para optimizarla.' },
        expansion: { label: 'Ampliación', description: 'Evaluar los impactos de añadir un nuevo socio o intercambio.' },
        design: { label: 'Diseño', description: 'Comparar opciones tecnológicas y logísticas para una red nueva, planificada.' },
        restructuring: { label: 'Reestructuración', description: 'Evaluar una reconfiguración importante de una red consolidada.' },
      },
      plain:
        'Elige el tipo de estudio: entender cómo funciona una red existente, encontrar dónde puede mejorar, añadir un socio o un intercambio, diseñar una red nueva o replantear una consolidada. La respuesta queda registrada con el estudio; por sí sola no cambia el método.',
    },

    q1: {
      title: 'Q1 — ¿Qué estás analizando? *',
      help:
        'Elige la opción más cercana: cuenta el sujeto del estudio, no quien lo encarga. Describe el sistema y su límite; cómo se modela el estudio lo deciden Q9 y las preguntas siguientes. (Obligatoria.)',
      details:
        'A. Intercambio bilateral (p. ej. calor residual de Planta X a Planta Y, o yeso subproducto de una térmica a una cementera). El sujeto es el FLUJO COMPARTIDO entre dos empresas. ' +
        'B. Parque ecoindustrial o red simbiótica con 3+ actores (p. ej. Kalundborg, clúster NISP, plan director de un parque industrial). El sujeto es la RED como sistema. ' +
        'C. Decisión de política o programa público a escala regional/nacional (p. ej. un programa de ayudas a la simbiosis industrial, un marco regulatorio, una estrategia industrial UE). El sujeto es la DECISIÓN/PROGRAMA, no una planta concreta. ' +
        'D. Empresa única que cuantifica su contribución simbiótica para un informe ESG / CSRD / sostenibilidad (p. ej. "vendimos 12 kt de escoria a cementeras, este es nuestro crédito"). El sujeto es UNA SOLA EMPRESA. ' +
        'E. Seguimiento periódico de una simbiosis ya operativa (actualización anual de los indicadores, vigilancia tras la puesta en marcha). El sujeto es la SERIE TEMPORAL, no un estudio puntual.',
      options: {
        A: { label: 'A. Intercambio específico', description: "Un intercambio simbiótico entre dos empresas, estudiado por sí solo, existente o en proyecto." },
        B: { label: 'B. Parque ecoindustrial / red', description: "Un parque ecoindustrial o una red simbiótica con varios actores, o una empresa que suministra a dos o más socios." },
        C: { label: 'C. Política / programa', description: 'Una decisión de política o programa a escala regional o nacional.' },
        D: { label: 'D. Informe corporativo', description: 'La contribución simbiótica de una sola empresa para su informe de sostenibilidad (ESG, CSRD).' },
        E: { label: 'E. Monitorización', description: 'Monitorización temporal de una simbiosis ya operativa.' },
      },
      plain:
        'Di qué estás examinando: un intercambio, un parque, un programa, una empresa, una simbiosis que sigues en el tiempo. La respuesta describe el sistema y su límite; cómo se modela el estudio lo deciden las preguntas siguientes, empezando por para qué sirve el estudio. Si dudas entre dos opciones, quédate con la que describe aquello cuyos efectos quieres medir. Una empresa que suministra a dos o más socios cuenta como red: elige «Parque ecoindustrial / red».',
    },

    q2: {
      title: 'Q2 — ¿Los intercambios que mide el estudio ya tienen lugar?',
      details:
        'Responde sobre los intercambios simbióticos, no sobre las plantas: una planta puede existir mientras el intercambio que estudias es todavía un proyecto. A. Sí: los intercambios ocurren hoy y sus flujos se pueden medir (p. ej. Kalundborg; el distrito curtidor de Daddi 2017). La referencia es lo que haría hoy cada empresa si se cortaran los vínculos (HNSRS, D4.1 §11.1). Si la red funciona desde hace muchos años, esa referencia es un contrafactual moderno, no la configuración de las empresas de hace décadas (D4.1 §11.2.2): de eso trata la pregunta de seguimiento. B. Todavía no: los intercambios están previstos, diseñados, son hipotéticos o acaban de empezar, aunque sea entre plantas que ya funcionan. La referencia es la situación actual sin ellos, incluidos los intercambios que ya funcionan (CNSRS, D4.1 §11.1). Comparar alternativas (una ampliación, una tecnología nueva) está abierto a todo estudio: añádelas como escenarios abajo (D4.1 §4.3.3). Cuándo opera el sistema se pregunta en Q8.',
      options: {
        A: { label: 'A. Sí, ya tienen lugar', description: 'Los intercambios ocurren hoy: sus flujos se pueden medir.' },
        B: { label: 'B. Todavía no', description: 'Previstos, diseñados o recién iniciados, incluso entre plantas que ya existen. También cuando algunos intercambios funcionan y otros están previstos.' },
      },
      longStanding: {
        label: "¿La red funciona desde hace tanto tiempo que las alternativas que sustituyó (p. ej. las calderas que usaría la calefacción urbana) hoy ya no se construirían?",
        yes: 'Sí: la referencia es un contrafactual moderno, y la configuración anterior a la simbiosis queda excluida (D4.1 §11.2.2)',
        no: 'No, la red es reciente',
        unknown: 'No lo sé: la configuración anterior a la simbiosis sigue admitida si es aún lo que cada empresa haría racionalmente hoy',
      },
      plain:
        'Piensa en los intercambios, no en las plantas. Si los flujos entre las empresas ya ocurren, puedes medirlos. Si todavía son una idea, aunque sea entre plantas que ya funcionan, solo puedes estimarlos. ¿Quieres comparar alternativas, como una ampliación o una tecnología nueva? Se añaden como escenarios en modo experto, al final del cuestionario, sea cual sea tu respuesta aquí. ¿Algunos intercambios ya funcionan y otros están previstos? Responde «Todavía no»: el estudio mide entonces lo que añaden los nuevos, y los que ya funcionan forman parte de la situación con la que compara.',
    },

    q3: {
      title: 'Q3 — ¿Qué dimensiones de sostenibilidad incluir? *',
      help: 'Al menos una es obligatoria. Ambiental y económica son la pareja habitual.',
      details:
        'ENV: análisis de ciclo de vida ambiental (LCA; en español suele decirse ACV): impactos en clima, ecosistemas, uso de recursos. Casi siempre seleccionada. ' +
        'ECO: dimensión económica, evaluada con el coste del ciclo de vida (Life Cycle Costing, LCC, D4.2). La MFCA (Material Flow Cost Accounting, ISO 14051) es una técnica usada dentro del LCC, no una alternativa; esta herramienta no ofrece ACB ni TEA. ' +
        'SOC: análisis social del ciclo de vida (S-LCA). Seleccionarla añade las reglas sociales (categorías de partes interesadas: trabajadores, comunidad local, cadena de valor). ' +
        'La mayoría de los artículos publicados sobre simbiosis industrial tratan solo ENV (p. ej. Sokka, Daddi); algunos acoplan ENV+ECO (Hashimoto, Wiktor); solo unos pocos añaden SOC.',
      warning: 'Selecciona al menos una dimensión para continuar.',
      env: 'Ambiental (LCA)',
      eco: 'Económica (LCC)',
      soc: 'Social (S-LCA)',
      plain:
        "Tres evaluaciones distintas, cada una con su método y sus datos: ambiental, económica (los costes a lo largo de todo el ciclo de vida, no un análisis coste-beneficio) y social. Elige las que piensas entregar. La mayoría de los estudios publicados hacen solo la ambiental, y añadir la económica es el paso siguiente habitual; la social exige mucha más información de las personas implicadas, así que cuenta con ir a recogerla.",
    },

    q4: {
      title: "Q4 — ¿Cómo usarás y comunicarás los resultados?",
      help: 'Selección múltiple. Algunos usos se combinan (p. ej. D + E para un artículo EU PEF).',
      details:
        'A. Uso interno: cuadros de mando de gestión, cribado en I+D, decisiones a nivel de planta. Pocas restricciones metodológicas. ' +
        'B. Comunicación externa SIN afirmaciones comparativas (informes de sostenibilidad, folletos de marketing sin afirmación "mejor que X"). ' +
        'C. AFIRMACIÓN pública de que el sistema es mejor que una alternativa con la misma función, o equivalente a ella (p. ej. "este cemento es más verde que el OPC"), hecho público en cualquier forma: informe, web o artículo científico (aseveración comparativa, ISO 14040 §3.6; D4.1 §15.3.4). Activa la revisión crítica obligatoria ISO 14044 por 3+ expertos independientes y desactiva la ponderación. Usar con cuidado. ' +
        'D. Alineamiento con instrumentos de política de la UE (pasaporte digital de producto del ESPR, reglas de categoría PEFCR). Fuerza la PEF Circular Footprint Formula vía CIR-05. El informe estricto de una sola empresa (CSRD, ESG) se declara en Q9, no aquí: usa la asignación, no la CFF. ' +
        'E. Publicación académica revisada por pares. Requiere transparencia total (fuentes de datos, decisiones de asignación, sensibilidad). A menudo combinada con B o D. Si el artículo afirma que un sistema es mejor que una alternativa competidora o equivalente a ella, marca también C; una comparación que no declara un ganador sigue siendo E (lectura T4.6). ' +
        'Selección múltiple posible: un artículo PEF típico elige D + E.',
      options: {
        A: { label: 'A. Interno', description: 'Uso interno (gestión, I+D, planificación).' },
        B: { label: 'B. Externo (sin comparación con otros productos)', description: 'Comunicación externa sin afirmaciones comparativas.' },
        C: {
          label: 'C. Aseveración comparativa divulgada al público',
          description: 'Afirmación pública de superioridad o equivalencia frente a una alternativa con la misma función, en cualquier forma (artículos incluidos).',
          warn: 'Activa la revisión OBLIGATORIA por panel de 3+ expertos independientes (ISO 14044), no se permite ponderación.',
          warnPlain: 'Antes de hacer públicos los resultados, un panel de al menos tres expertos independientes debe revisar el estudio, y los resultados no se pueden sumar en una puntuación única.',
        },
        D: {
          label: 'D. Alineamiento con política UE',
          description: 'Alineamiento con las reglas de la UE: el reglamento europeo de ecodiseño de productos (ESPR) y el método europeo de la huella ambiental (PEF y sus reglas por categoría, PEFCR).',
          warn: 'Activa la PEF Circular Footprint Formula (CIR-05).',
          warnPlain: 'Entran en juego las reglas europeas de la huella ambiental para contar los materiales reciclados y recuperados.',
        },
        E: { label: 'E. Publicación académica', description: 'Publicación académica revisada por pares (añade C si afirma que un sistema supera o iguala a una alternativa competidora).' },
      },
      plain:
        "Quién leerá el resultado, y qué hará con él, decide cuán estricto debe ser el método. Una nota interna es el caso más ligero. Alinearse con los instrumentos de la UE (pasaporte de producto, PEF) impone la manera europea de contar el material reciclado y recuperado. Afirmar en público que tu producto es mejor que otro es el caso más pesado: exige una revisión independiente por expertos externos. Vale dondequiera que lo digas, también en un artículo científico. Puedes elegir más de una.",
    },

    q5: {
      title: "Q5 — Quién paga a quién en cada flujo",
      help:
        "Añade una fila por cada flujo simbiótico principal e indica quién paga a quién. Obligatorio cuando analizas un intercambio, una red o una sola empresa (Q1 = A, B o D); opcional en otro caso.",
      details:
        "Para cada flujo principal intercambiado entre actores (calor, CO₂, escoria, aguas residuales, hidrógeno…) indica quién paga a quién. La respuesta fija cómo se modela el flujo al principio; su clase jurídica no se decide aquí. " +
        "a. Quien lo cede paga a quien lo recibe para que se lo lleve (una tarifa de admisión: valor de mercado negativo, D4.1 §8.3.2): modelado como residuo, con carga cero desde el punto en que el residuo alcanza por primera vez un valor no negativo, no en la puerta. Pagar no significa inevitable: D4.2 §6.2 exige además la prueba causal de evitabilidad, declarada por flujo en el Data Collection File. " +
        "b. Nadie paga, o aún no está claro: la prueba del valor económico decide entre carga cero y sustitución, con un análisis de sensibilidad (D4.1 §8.3.2). " +
        "c. Quien lo recibe paga a quien lo cede (valor de mercado positivo, D4.1 §8.3.2): modelado como coproducto, sustitución del material virgen desplazado con una razón corregida por calidad. La Circular Footprint Formula del PEF no depende de Q5: viene de Q4=D. Si ningún tercero pagara por el flujo (prueba de Freedom-to-Act, D4.1 §8.3.3), el precio es administrativo y el flujo se modela como residuo. " +
        "d. Las dos plantas dependen la una de la otra: quien lo cede modificó deliberadamente su proceso (calidad, cantidad, postratamiento) para abastecer a quien lo recibe; modelado como coproducto determinante sea cual sea el precio, nunca con carga cero (D4.1 §8.3.6 paso 2). " +
        "e. Solo una cifra total para toda la red: la fuente no da detalle por flujo (típico de trabajos agregados como Sokka 2011). Es una limitación de la fuente, no una decisión de modelado: D4.1 §8.3.1 prohíbe una regla única para toda la red, así que el Data Collection File pide igualmente la clasificación de cada flujo que puedas nombrar. " +
        "Q5 registra quién paga a quién; las pruebas jurídicas y económicas (Freedom-to-Act, End-of-Waste, clase de subproducto, evitabilidad, punto de carga cero) se declaran por flujo en la sección Flow classification del Data Collection File. En estudios de política con Q1=C, Q5 suele ser opcional.",
      plain:
        "Para cada cosa que se mueve entre las empresas (calor, agua, escorias, CO₂), aquí la pregunta es solo quién paga a quién: quien lo cede paga por deshacerse de ello, nadie paga, o quien lo recibe lo paga. Si quien lo cede cambió a propósito su propio proceso para suministrarlo, elige esa opción diga lo que diga el dinero. Pero un secadero construido para vender el flujo a cualquiera no es interdependencia: elige «Quien lo recibe paga a quien lo cede» y declara el secadero entre los bienes dedicados. Si tu fuente da una sola cifra para toda la red, elige la última opción: se te preguntará igualmente por cada flujo que sepas nombrar, porque no se admite una regla única para toda la red. Si un flujo es residuo a efectos legales se decide después, en el archivo de recogida de datos, no aquí.",
    },

    q6a: {
      title: 'Q6a — Sector',
      help: 'El sector principal del caso, como descripción. Las reglas sectoriales de la D4.1 Part 2 siguen el sector de cada flujo intercambiado, declarado en la tabla de flujos.',
      details:
        'El sector describe el caso y abre algunos campos específicos en el Data Collection File; las reglas sectoriales de la D4.1 Part 2 siguen el sector declarado para cada flujo, porque los capítulos siguen lo que se intercambia. Elige la coincidencia más cercana al sector dominante del caso (el actor que aporta más masa/energía/valor). ' +
        'Ejemplos: Pulpa y papel para Sokka 2011 (UPM Kymi); Cemento / construcción para Hashimoto 2010 (Kawasaki); Textil / cuero para Daddi 2017 (clúster de curtidurías); Aguas residuales / lodos / biofactorías para Wiktor 2018; Química / fertilizantes para Leiva 2025 Escombreras; Polímeros de base biológica para Briassoulis. ' +
        'Para casos mixtos usa Multi-sector.',
      options: {
        none: '(ninguno)',
        agriculture_agrifood_biorefineries: 'Agricultura / agroalimentario / biorrefinerías',
        biobased_polymers: 'Polímeros de base biológica',
        plastics_packaging: 'Plásticos y envases',
        pulp_paper: 'Pulpa y papel',
        chemicals_fertilizers: 'Química / fertilizantes',
        cement_construction: 'Cemento / construcción',
        steel_metals: 'Acero y metales',
        energy_utilities: 'Energía / servicios públicos',
        wastewater_sludge_biofactories: 'Aguas residuales / lodos / biofactorías',
        textile_leather: 'Textil / cuero',
        waste_valorization: 'Valorización de residuos',
        food_production: 'Producción alimentaria',
        multi_tenant_urban_building: 'Edificio urbano multi-tenant',
        multi_sector: 'Multi-sector',
        other: "Otro",
        wastewater_biofactories: 'Aguas residuales / lodos / biofactorías (legacy)',
        agri_food: 'Agroalimentario / biorrefinerías (legacy)',
        process_industry: 'Industria de proceso (legacy)',
      },
      plain:
        'El sector principal del caso: la actividad de la empresa que más pesa en masa, energía o valor. Describe el caso; las reglas sectoriales de las guías siguen lo que es cada flujo, que declaras en la tabla de flujos. Si el caso abarca varios sectores, elige Multisector.',
    },

    q6b: {
      title: 'Q6b — Madurez de la tecnología (TRL)',
      details:
        'TRL de la tecnología dominante o crítica en la red simbiótica. Determina la elección de la calidad de los datos del inventario (medidos, de la literatura o estimación de ingeniería) y el presupuesto de incertidumbre aguas abajo. ' +
        'Es el TRL de la tecnología clave en sí, no de su adopción: una tecnología madura que trata el mismo tipo de insumo a la misma escala que en otros lugares, usada por primera vez en esta red o región, sigue siendo TRL 9, y la novedad se ve en la calidad de los datos (lectura T4.6); un proceso maduro aplicado a un insumo nunca tratado a escala es un intercambio de bajo TRL (D4.1 §9.3.5). ' +
        'TRL 9 = pleno funcionamiento comercial (Kalundborg, Sokka). ' +
        'TRL 7-8 = primer piloto de su tipo / unidad precomercial. ' +
        'TRL 5-6 = prototipo validado en laboratorio, demo a escala relevante. ' +
        'TRL <5 = I+D temprana, solo a escala de laboratorio; gran incertidumbre, escenarios recomendados.',
      options: {
        TRL9: 'TRL 9: plenamente operativo',
        'TRL7-8': 'TRL 7-8: piloto / precomercial',
        'TRL5-6': 'TRL 5-6: prototipo',
        'TRL<5': 'TRL <5: investigación y desarrollo en fase temprana',
      },
      plain:
        "Cuán madura es la tecnología clave: en explotación comercial, primera planta piloto, prototipo, o todavía en laboratorio. Cuanto menos madura, más serán tus cifras estimaciones y no medidas, y más tendrá el resultado que cargar con su propia incertidumbre. Juzga la tecnología en sí, no si es nueva aquí: un proceso probado usado por primera vez en tu región sigue siendo maduro, siempre que trate el mismo tipo de material que en otros lugares.",
    },

    q7: {
      title: 'Q7 — ¿Cuán concentradas están las interacciones clave?',
      help: 'Fija cómo se regionaliza la evaluación de impactos. El transporte se modela de forma explícita para cada intercambio, sea cual sea la respuesta; la distancia de equilibrio se pide para cada flujo en el Data Collection File. Socios en regiones o países distintos: «Entre regiones»; «Regional» solo si todos los sitios están en una misma región.',
      envOnly: "Solo con la dimensión ambiental: la primera parte fija cómo se regionaliza la evaluación de impactos; el mercado de referencia de abajo sirve también para la evaluación de costes.",
      details:
        'D4.1 §12.2.3: un factor de caracterización medio global o nacional no capta la relevancia de un sistema cuyas interacciones clave son intensamente locales (p. ej. una sinergia de uso compartido del agua en una región árida). A. Un emplazamiento o plantas contiguas: factores específicos del lugar para escasez de agua, eutrofización y acidificación, y el desajuste de escala señalado donde se aplican factores regionales a nivel de emplazamiento (§12.3.3). B. Dentro de una región: factores regionalizados, p. ej. los factores por país de Seppälä / Posch para un clúster regional (§12.3.3). C. Entre regiones o más allá de las fronteras: factores espacialmente explícitos en el lugar de cada emisión. El transporte nunca depende de esta respuesta: cada enlace es un proceso unitario distinto del primer plano con datos primarios, y se recomienda SIG o cálculo de rutas para cada intercambio (§12.3.1). La segunda parte pregunta el mercado del que vienen los productos sustituidos: los mix de fondo y el escenario de referencia se resuelven sobre él, por regla nacional o subnacional, continental solo para bienes comercializados a escala mundial sin mercado subcontinental (§11.3.1).',
      options: {
        A: { label: 'A. Un emplazamiento', description: 'Un emplazamiento o plantas contiguas: las interacciones son intensamente locales.' },
        B: { label: 'B. Regional', description: 'Varios emplazamientos dentro de una región.' },
        C: { label: 'C. Entre regiones', description: 'Emplazamientos entre regiones o más allá de las fronteras.' },
      },
      market: {
        label: 'Mercado de referencia: ¿de dónde vendrían los productos sustituidos?',
        help: 'Dónde comprarían las empresas, sin los intercambios, lo que los intercambios sustituyen: no el mercado de los productos de la simbiosis. Opcional. Ejemplo: para un subproducto usado como pienso, de dónde vendría la harina de soja que sustituye.',
        region: 'País o región',
        regionPlaceholder: 'p. ej. Italia, Cataluña, UE',
        scope: {
          unset: 'Sin respuesta',
          national: 'Nacional',
          sub_national: 'Subnacional (una región dentro de un país)',
          continental: 'Continental (solo para bienes comercializados en todo el mundo)',
        },
      },
      plain:
        'Cuán cerca ocurren las interacciones clave entre las empresas: en un emplazamiento, dentro de una región, o entre regiones o más allá de las fronteras. Decide a qué escala local se evalúan los impactos ambientales: la contaminación del agua o del aire junto a un emplazamiento no pesa igual que la misma cantidad repartida por un país. El transporte se cuenta en todo caso. Después di de dónde vendrían si no los productos que la simbiosis sustituye: un país, una región o, para bienes comercializados en todo el mundo, un continente. Socios en regiones o países distintos: «Entre regiones»; «Regional» solo si todos los sitios están en una misma región.',
    },
    q8: {
      title: 'Q8 — Horizonte temporal del estudio',
      invalid: "Escribe los años como un número mayor que 0 (como máximo {{max}}); el año de funcionamiento entre 1900 y 2200.",
      invalidShort: "años: un número mayor que 0, como máximo 500",
      help: 'Opcional. Un solo horizonte para el LCA y el LCC.',
      horizonWarning: 'Más de {{threshold}} años: el estudio tendrá que prever cómo cambian la energía y los mercados (fondo futuro para el LCA y el LCC).',
      details: 'Los entregables exigen un solo horizonte temporal para el LCA, el LCC y el S-LCA (D4.2 §11, D4.1 §14). Los escenarios de fondo futuros (SSP/RCP) se añaden a ambos cuando el sistema funciona en un año futuro (D4.1 §9.3.5, §12.3.2), cuando la tecnología clave está por debajo de TRL 7 (Q6b) o cuando el periodo de análisis o la vida útil de los activos principales supera 15 años (D4.2 §9.3, que da la cifra sin fuente; se puede cambiar en los ajustes avanzados). Sin respuesta, el año de funcionamiento es el del estudio. El periodo de análisis es el lapso que cubre el estudio; por norma coincide con la vida útil técnica de los activos principales (D4.2 §9). La vida útil de los activos principales es también el periodo de amortización de sus bienes de capital, el mismo en LCA y LCC (D4.1 §6.3.3, §14.2.2); los activos con otra vida útil van en el archivo de recogida de datos.',
      start: {
        label: '¿En qué año funciona el sistema, o se supone que funciona?',
        options: {
          unset: 'Sin respuesta',
          now: 'Ahora: el año del estudio',
          future: 'Un año futuro',
        },
        yearPlaceholder: 'p. ej. 2030',
      },
      period: {
        label: '¿Durante cuántos años sigue el estudio al sistema (periodo de análisis u horizonte del proyecto)?',
        placeholder: 'p. ej. 25; vacío para la fotografía de un año',
      },
      lifetime: {
        label: 'Vida útil técnica de los activos principales: cuánto duran físicamente las plantas, no el horizonte del proyecto (también su periodo de amortización)',
      },
      placeholder: 'p. ej. 20',
      unit: 'años',
      plain:
        '¿Sobre qué años mira el estudio el sistema? Si describe cómo funcionan las cosas hoy, basta una fotografía del presente. Si trata de una planta que funcionará en un año posterior, o sigue el sistema durante décadas, el resultado depende de cómo cambien la electricidad, los combustibles y los mercados, y la herramienta te pide tomar posición sobre ese futuro: el mismo futuro para la lectura ambiental y para la económica. Si las plantas duran más de 15 años, el estudio debe tener en cuenta cómo cambiarán la energía y los mercados en esos años.',
    },
    q9: {
      title: "Q9 — ¿Qué decisión respalda el estudio y hasta dónde llegan sus consecuencias? *",
      help: 'Obligatoria. Fija la situación de modelado (ILCD A, B, C1 o C2); Q1 solo describe el objeto.',
      details: "La Tabla 1 de D4.1 clasifica el estudio por la decisión que respalda y la escala de sus consecuencias, no por su objeto (D4.1 §4.2.3). Micro (Situación A) es el valor por defecto para decisiones sobre intercambios e instalaciones concretos. Estructural (Situación B) se aplica cuando la decisión cambia la capacidad instalada de un mercado: el ILCD Handbook lo supone cuando la demanda u oferta anual que la decisión añade o retira de un mercado supera la capacidad que ese mercado renueva cada año, contando como máximo el 5 % (p. ej., 10 Mt de plantas con 25 años de vida renuevan 0,4 Mt al año). El diseño de un parque nuevo, una reestructuración regional o un programa requieren este cribado (Mattila et al. 2012); sin él, el estudio sigue siendo A, con B como análisis de sensibilidad. Documentar una red existente, o un informe de empresa que cuenta lo que sus intercambios ahorran en otros lugares, es Situación C1 (sustitución, §7.2.3); el informe de una sola empresa que excluye todo crédito por sus intercambios es C2 (asignación, sin créditos, §7.2.3), con costes solo a nivel de empresa (decisión de diseño de T4.6).",
      examples: {
        micro: "Por ejemplo: quieres saber si compensa dar tu serrín a la planta de pellets vecina, para empezar, mantener o cambiar el intercambio.",
        structural: "Por ejemplo: un programa regional lo bastante grande como para cambiar cuánto produce el mercado de la región; el analista debe documentar la comprobación del mercado. Una comunidad autónoma que cofinancia una planta de biogás para tres empresas no es un caso así: sus efectos se quedan en las plantas (la respuesta cuyos efectos se quedan en las plantas), salvo que el analista demuestre que cambia lo que se construye en el mercado del gas.",
        none: "Por ejemplo: quieres describir lo que una red de intercambios existente aporta hoy, para un informe, sin nada que decidir.",
        corporate_report: "Por ejemplo: el informe de sostenibilidad solo de tu empresa (CSRD, la directiva europea sobre información de sostenibilidad): los beneficios que tus intercambios aportan a otros no se cuentan.",
      },
      // guided mode: the one plain term for the ILCD market screening (Fable, UX round 6, P3-09, P4-17)
      optionsPlain: {
        structural: "Respalda una elección que cambia cuánto produce un mercado o sector, más allá de la capacidad que renueva cada año (la comprobación del mercado debe documentarse)",
      },
      options: {
        micro: 'Explora o respalda una elección, aunque sea hipotética y sin un decisor nombrado, y sus efectos se quedan en las plantas implicadas (Situación A)',
        structural: "Respalda una elección que cambia cuánto produce un mercado o sector, más allá de la capacidad que renueva cada año (Situación B; el cribado debe documentarse)",
        none: "Ninguna elección: documenta lo que aporta una red o un sistema existente, incluido lo que ahorra en otros lugares (Situación C1)",
        corporate_report: "Informe de una sola empresa que excluye todo crédito por lo que sus intercambios evitan en otros lugares, p. ej. contabilidad ESG / CSRD estricta (Situación C2)",
      },
      screening: {
        labelPlain: '¿Está documentada la comprobación del mercado? Es decir: ¿la cantidad anual que la decisión añade o retira del mercado afectado supera la capacidad que ese mercado renueva cada año (como máximo el 5 %)? Sin respuesta, cuenta como no.',
        label: '¿Está documentado que la cantidad anual que la decisión añade o retira del mercado afectado supera la capacidad que ese mercado renueva cada año (como máximo el 5 %)? Sin respuesta, cuenta como no.',
        yes: 'Sí, está documentado (Situación B)',
        no: 'No (Situación A, con la Situación B como análisis de sensibilidad)',
      },
      plain:
        "¿Para qué sirve el estudio? Casi siempre explora o respalda una elección cuyos efectos se quedan en las plantas implicadas, aunque nadie tenga que decidir todavía. Solo cuando el cambio supera lo que el mercado renueva cada año, y puedes demostrarlo, el estudio cambia de tipo; si diseñas un parque nuevo, pide al analista que haga la comprobación del mercado. Si solo describes una red que ya funciona, o el informe de una empresa sin créditos por sus intercambios, dilo: cada caso se modela de forma distinta.",
    },
    q10: {
      title: 'Q10 — ¿El estudio sirve a un objetivo público o a un decisor público? *',
      help: 'Obligatoria cuando la dimensión económica está activa: decide si se añade el S-LCC.',
      details: 'La D4.2 §2.3 añade un LCC social (net tax factor, externalidades monetizadas, tasa de descuento social) cuando el estudio sirve a un objetivo de política pública o de planificación territorial, y el §2.2 vincula la elección del tipo de LCC a la perspectiva de quien decide. Quién decide: el organismo que encarga o usará el estudio. Un socio público dentro de la red (una empresa municipal de calefacción urbana, una depuradora pública) no hace pública por sí solo el objetivo: su coste público del capital entra a nivel de entidad (D4.2 §9.2) dentro de un cálculo de costes a nivel de empresa. Responde sí cuando sea ese organismo público quien decide sobre el caso, o cuando un plan o una política pública vaya a usar el estudio. Un municipio que planifica un ecoparque o un servicio público que dimensiona una conexión de calefacción urbana responden sí. El informe estricto de una sola empresa (Q9: informe corporativo, Situación C2) mantiene el cálculo de costes a nivel de empresa (una decisión de diseño de T4.6), y la herramienta te lo dice.',
      options: {
        yes: 'Sí: un objetivo de política pública u ordenación, o un decisor público (añade el S-LCC)',
        no: 'No: una decisión privada o la cuenta propia de una empresa, aunque haya un organismo público entre los socios',
      },
      plain:
        'Responde que sí si el estudio debe alimentar una decisión pública, o lo encarga un organismo público: un municipio, una región, una empresa de servicios públicos, un regulador, un plan. Se añade entonces una segunda lectura económica desde el punto de vista de la sociedad: los impuestos contados de otra manera, y los efectos que nadie paga en dinero. Para la cuenta propia de una empresa, la lectura económica se queda a nivel de empresa. Cuenta quién encarga o usará el estudio, no que haya un organismo público en la red. Ejemplo: una acería estudia vender calor a la red municipal, responde no; el municipio decide si conectarse, responde sí.',
    },

    q11: {
      title: "Q11 — ¿Qué compara el estudio?",
      help: "Opcional. Fija la base de la unidad funcional; sin respuesta, se aplica la unidad orientada a la función de la D4.1 Part 1.",
      details: "La D4.1 Part 2 pide que la unidad funcional refleje la función principal del sistema (§4.3, §6.3, §8.3): una unidad basada en la entrada (p. ej. tratamiento de 1 tonelada de residuo) cuando el estudio compara vías de gestión de un residuo o el desempeño de una planta o servicio; una unidad basada en la salida (p. ej. 1 kg de producto, 1 MJ de energía) cuando compara productos con alternativas de mercado o respalda una afirmación de sustitución; un sistema de unidades funcionales cuando ambas funciones son coprincipales (Part 1 §5.3.2). La D4.2 §3.1 pide para el LCC una unidad doble (residuo tratado + producto obtenido) cuando la sustitución de producto guía el estudio: los dos entregables difieren; la herramienta sigue la Part 2 para el LCA e indica la diferencia.",
      options: {
        unset: 'No lo sé / no se compara nada (la herramienta usa una unidad basada en el servicio prestado)',
        waste_treatment: "Cómo se gestiona un flujo residual: vías de tratamiento, desempeño de una planta o servicio (unidad basada en la entrada)",
        product_substitution: "Productos frente a alternativas de mercado: qué sustituye el producto recuperado (unidad basada en la salida)",
        co_primary: "Ambas: el servicio de tratamiento y los productos cuentan por igual (sistema de unidades funcionales)",
      },
      plain:
        "¿Sobre qué trata realmente la comparación? Si la pregunta es cómo tratar mejor un flujo residual (quemarlo, digerirlo, compostarlo), el resultado se cuenta por tonelada de flujo residual tratado. Si la pregunta es si el producto recuperado es mejor que el que sustituye, se cuenta por unidad de producto. Si ambas cuentan por igual, se cuentan una al lado de la otra.",
    },
    q12: {
      title: 'Q12 — ¿La simbiosis usa bienes dedicados?',
      help: 'Opcional, se pregunta cuando el LCA o el LCC están activos: conducciones, plantas, almacenes o equipos construidos para los intercambios, hoy o hace años, los use una sola empresa o varias.',
      details: 'La D4.2 §4.2 pregunta si la red requiere nuevos activos dedicados y compartidos: en tal caso, su CAPEX y su OPEX corriente deben incluirse en el desglose de costes y repartirse entre los socios que se benefician de ellos. La D4.1 §6.3.3 incluye los bienes de capital e infraestructuras propios del escenario de simbiosis, amortizados a lo largo de la vida técnica de cada activo (Q8). Con LCA y LCC activos, un sí activa también las reglas que alinean los bienes de capital entre ambos (IR-13, B-06); para parques y programas con la dimensión social, los indicadores S-LCA de inversión compartida (CIR-08). El socio beneficiario puede ser una sola empresa.',
      options: {
        unset: 'Sin respuesta',
        yes: 'Sí: se construyó algo para los intercambios (una conducción, una planta, un secadero, un depósito), aunque lo use una sola empresa',
        no: 'No: los intercambios solo usan bienes que existirían de todos modos',
      },
      plain:
        'Responde sí si se construyó algo, o hay que construirlo, para que los intercambios ocurran: una conducción, una planta de tratamiento, un depósito, un secadero, aunque se construyera hace años. Su coste y su huella entran entonces en el estudio y se imputan a quien se beneficia de ello: todo a una sola empresa si solo ella lo usa, repartidos si lo usan varias.',
    },

    q2dCard: {
      title: 'Escenarios alternativos (opcional)',
      help:
        'Todo estudio puede comparar alternativas con su situación de partida (D4.1 §4.3.3).',
    },

    advancedCard: {
      title: 'Overrides avanzados (modo experto)',
      activeKeys_one: '{{count}} clave activa',
      activeKeys_other: '{{count}} claves activas',
      invalid: "Ajustes avanzados (un valor no es válido)",
    },
    scopeNotePlain: 'La herramienta no hace los cálculos: te dice cómo debe hacerse el estudio y qué datos recoger. Los cálculos los hace después un analista.',
    editing: {
      saved: "Estás modificando el caso guardado «{{name}}».",
      notSaved: "Estas respuestas todavía no están guardadas: obtén la configuración y luego guarda el caso desde la página de resultados.",
    },
  },

  flows: {
    // guided-mode wording of the flows table (UX round 2026-11-03)
    plainHeaders: {
      q5: 'Quién paga a quién',
      sector: 'Sector de lo que se intercambia (opcional)',
      configuration: 'Tipo de reutilización (opcional)',
    },
    q5Note: 'Responde con el acuerdo tal como está hoy: pactado, o previsto si el intercambio aún no existe. Es una hipótesis de partida, no un resultado: si el estudio cambia quién paga a quién, vuelve y cámbialo. Elige «Nadie paga, o aún no está claro» cuando esté realmente sin decidir.',
    emptyHint: 'Sin flujos. Añade al menos uno para caracterizar la Q5 por flujo.',
    headers: { id: 'ID', name: 'Nombre', q5: "Quién paga a quién (Q5)", sellable: '¿Vendible a otros?', sector: 'Sector (Parte 2)', configuration: "Configuración (Parte 2)" },
    q5Unset: "— elige quién paga a quién",
    sellable: { unset: '— sin respuesta', yes: 'Sí', no: 'No' },
    sellableHint: "Si el socio no tomara este flujo, ¿podría quien lo cede venderlo a otro a un precio positivo? Sí apunta a un flujo modelado como coproducto. No, por sí solo, no apunta a un residuo: un único comprador que paga lo que pagaría un comprador independiente (el precio del producto que el flujo sustituye, descontados sus costes adicionales para usarlo) sigue apuntando a un coproducto; un flujo cedido gratis, o un pago que solo reparte costes, apunta a un flujo modelado como residuo (D4.1 §8.3.3). Opcional: el resultado señala cuando no coincide con quién paga a quién.",
    sectorHint: 'Elige el capítulo de la D4.1 Part 2 de lo que se intercambia, no de la empresa: los residuos agrícolas y agroindustriales van a Agroalimentario (§4); los residuos municipales o mezclados, biorresiduos incluidos (fracción orgánica de los RSU, restos de comida domésticos), a Valorización de residuos (§8); los lodos y aguas residuales tratadas, también cuando se reutilizan como agua, a Aguas residuales (§6); un producto o vector energético obtenido de un flujo (biometano, digestato, electricidad), al capítulo de ese flujo. Donde §4 y §8 se solapan en los biorresiduos, decide el origen (lectura T4.6 de la Part 2 §3.3). Opcional: el resultado lista las reglas del capítulo. La D4.1 Part 2 solo tiene capítulos para estos sectores de base biológica: para acero, cemento, calor, papel o química elige «— ninguno de estos» y solo se aplica la Part 1. La madera y los residuos forestales (serrín, corteza, lignina, licor negro) no tienen capítulo en la Part 2: elige «— ninguno de estos».',
    sectorNone: '— ninguno de estos',
    configurationHint: "La configuración típica del flujo dentro de su capítulo de la Part 2 (D4.1 Part 2 §4.1-§8.1): el resultado indica el producto convencional que sustituye. Elige primero el sector. Si ninguna configuración corresponde a tu flujo (por ejemplo, biorresiduos transformados en materiales o bioplásticos, que la Part 2 solo describe para residuos agroindustriales, §4.1), deja «ninguna de estas / sin respuesta»: una vez elegido el sector, las reglas de su capítulo se aplican igualmente.",
    configurationNone: "— ninguna de estas / sin respuesta",
    plainConfigurationHint: "«Tipo de reutilización» es opcional. Si ninguno de los tipos de la lista corresponde a tu intercambio (por ejemplo, biorresiduos transformados en materiales o bioplásticos), deja «ninguna de estas / sin respuesta»: las reglas del sector que elegiste se aplican igualmente.",
    configurations: {
      agrifood_ad_bioenergy_fertiliser: "Residuos orgánicos a bioenergía y fertilizante (digestión/compostaje)",
      agrifood_feed_bioconversion: "Subproductos agroalimentarios a pienso (bioconversión)",
      agrifood_platform_chemicals: "Residuos agrícolas a químicos de base / bioplásticos",
      agrifood_high_value_compounds: "Residuos agroindustriales a compuestos de alto valor",
      agrifood_nutrient_recovery: "Recuperación de nutrientes como enmienda / fertilizante",
      plastics_mechanical_recycling: "Reciclaje mecánico (ciclo abierto o cerrado)",
      plastics_chemical_recycling: "Reciclaje químico (termoquímico/despolimerización)",
      plastics_reusable_packaging: "Envases reutilizables (PSS)",
      plastics_biobased_packaging: "Envases de base biológica / biodegradables",
      plastics_upcycling: "Supraciclaje y descontaminación para ciclos de alto valor",
      wastewater_nutrient_recovery: "Recuperación de nutrientes (P y N) como fertilizantes",
      wastewater_sludge_to_energy: "Aguas residuales/lodos a energía (biogás/cogeneración o upgrading)",
      wastewater_sludge_pyrolysis: "Pirólisis de lodos a biochar y vectores energéticos",
      wastewater_water_reuse: "Regeneración y reutilización del agua",
      wastewater_screening_srf: "Residuos de desbaste a CSR para la industria",
      wastewater_microalgae: "Biorrefinerías de microalgas en aguas residuales",
      textiles_fibre_to_fibre: "Reciclaje fibra a fibra (ciclo cerrado)",
      textiles_downcycling: "Infraciclaje a no tejidos y compuestos (ciclo abierto)",
      textiles_chemical_valorisation: "Valorización química a bioquímicos/monómeros",
      textiles_recycled_carbon_fibre: "Fibra de carbono reciclada para textiles técnicos",
      textiles_pss_reuse: "Sistemas producto-servicio (PSS) y reutilización",
      wv_srf_coprocessing: "RSU/CDR/CSR a energía (coprocesamiento)",
      wv_biowaste_nutrients_energy: "Biorresiduos a nutrientes y energía",
      wv_tailings_construction: "Residuos industriales/relaves a materiales de construcción y metales",
      wv_weee_urban_mining: "RAEE y minería urbana",
      wv_plastic_upcycling: "Supraciclaje de residuos plásticos (mecánico/termoquímico)",
    },
    namePlaceholder: 'ej. Corteza, aserradero → papelera',
    addButton: 'Añadir flujo',
    removeAria: 'Eliminar {{id}}',
    options: {
      a: "a. Quien lo cede paga a quien lo recibe para que se lo lleve",
      b: "b. Nadie paga, o aún no está claro",
      c: "c. Quien lo recibe paga a quien lo cede",
      d: "d. Las dos plantas dependen la una de la otra (una se modificó para abastecer a la otra)",
      e: "e. Solo una cifra total para toda la red",
    },
    plainEmpty: 'Aún no hay intercambios. Añade cada cosa que pasa entre las empresas (suero, serrín, calor, agua…).',
    plainNameHint: 'Quién cede y quién recibe se dibuja después, en el editor de red del Data Collection File; ya puedes escribirlo en el nombre (ej. «Corteza, aserradero → papelera»).',
    plainSectorHint: 'Opcional. Elige un sector solo si lo que se intercambia pertenece a uno de los sectores de base biológica de la lista (agroalimentario, plásticos, aguas residuales, textil, residuos). Para madera, serrín, residuos forestales o papeleros, acero, cemento o calor, deja «— ninguno de estos». El biogás, el biometano o el digestato toman el sector de aquello de lo que están hechos: residuos alimentarios domésticos o municipales → «Valorización de residuos»; residuos agrícolas o de la industria alimentaria → «Agricultura / agroalimentario / biorrefinerías»; lodos de depuradora → «Aguas residuales / lodos / biofactorías». Si no estás seguro, déjalo: lo fijará el analista.',
  },

  scenarios: {
    intro: 'Un escenario cambia algunas respuestas del cuestionario y el motor lo calcula junto al caso: la página de resultados muestra qué cambia en la configuración y en las obligaciones. Quién paga a quién puede cambiar por flujo. Adónde van los flujos (a un vertedero en lugar de a un socio, un socio nuevo, un socio que sale) se dibuja como red propia del escenario en el editor de red del Data Collection File, y la comparación dice qué cambia; distancias y precios quedan en las hipótesis de escenario de cada flujo. A partir de las redes no se calcula ningún resultado.',
    emptyHint: 'Sin escenarios alternativos.',
    headers: { id: 'ID', label: 'Etiqueta' },
    labelPlaceholder: 'ej. Expansión futura / TRL9 ramp-up',
    addButton: 'Añadir escenario',
    removeAria: 'Eliminar {{id}}',
    removeButton: 'Eliminar',
    removeConfirm_zero: '¿Eliminar el escenario «{{name}}»?',
    removeConfirm_one: '¿Eliminar el escenario «{{name}}» y su cambio?',
    removeConfirm_other: '¿Eliminar el escenario «{{name}}» y sus {{count}} cambios?',
    removeConfirmNetwork: 'La red dibujada para él en el Data Collection File se conserva, pero ya no la usa ningún escenario y no se exporta.',
    addChange: "Añadir un cambio",
    pickQuestion: "Pregunta",
    newAnswer: "Nueva respuesta",
    flowQ5Title: 'Quién paga a quién, por flujo',
    removeChange: "Quitar este cambio",
    noChanges: "Ningún cambio: el escenario es igual al caso.",
    jsonToggle: "Editar como JSON (expertos)",
    otherKeys_one: "{{count}} cambio más definido como JSON",
    otherKeys_other: "{{count}} cambios más definidos como JSON",
    changesCount_one: "{{count}} cambio",
    changesCount_other: "{{count}} cambios",
    questions: {
      screening: "¿Está documentado el análisis del mercado?",
      longStanding: "¿La red funciona desde hace tanto tiempo que las alternativas que sustituyó hoy ya no se construirían?",
      startYear: "Año de operación",
      marketRegion: "Mercado de referencia: país o región",
      marketScope: "Mercado de referencia: alcance",
    },
    notAnswered: "sin respuesta",
    noneChosen: "ninguna",
    invalidJson: "Escenarios alternativos: el JSON de {{names}} no se puede leer",
  },

  advanced: {
    intro: "Ajustes del modo experto: los tres que lee el motor. Un ajuste vacío conserva el valor predeterminado.",
    headers: { key: 'Clave', value: 'Valor', hint: 'Pista', custom: 'custom' },
    examplePlaceholder: 'p. ej. {{example}}',
    clearAria: 'Limpiar {{key}}',
    removeAria: 'Eliminar {{key}}',
    hints: {
      slca_framework_override: "Establecer a 'absolute' para probar L1 BLOCK 2 (con Q3.soc=true)",
      asset_lifetime: 'Años (heredado; se usa si la vida útil de Q8 está vacía); un horizonte por encima del umbral (15 por defecto) añade el fondo futuro al LCA y al LCC (lca_mc_21, lcc_hc_23, CIR-01)',
      future_background_threshold_years:
        'Años. El horizonte de estudio a partir del cual el LCA y el LCC requieren fondo futuro (lca_mc_21, lcc_hc_23, CIR-01). Por defecto 15, la cifra que el D4.2 §9.3 da sin fuente; si la cambias, justifícala en la carta metodológica',
    },
    invalid: {
      years: "Años: un número mayor que 0, como máximo 500.",
      absolute: "El único valor que se lee es «absolute».",
    },
    notRead: "El motor no lo lee: elimínalo.",
  },

  narrative: {
    ilcd: {
      'ILCD Situation A': {
        title: 'Apoyo a la decisión con consecuencias limitadas (situación ILCD A)',
        short: 'Apoyo a la decisión a nivel micro: el intercambio es demasiado pequeño para cambiar el sistema de fondo. Modelización atribucional, con sustitución sobre el mix de mercado medio.',
        detail: 'El intercambio afecta a los actores implicados, no a lo que la economía en su conjunto produce ni a cómo lo produce. Por eso se modela con datos medios, de tipo contable, y lo que la simbiosis desplaza se representa por sustitución con el mix medio del mercado: el mix eléctrico nacional para la electricidad, la producción virgen media para un material. La D4.1 advierte expresamente contra recurrir a la modelización consecuencial solo porque se está tomando una decisión.',
      },
      'ILCD Situation B': {
        title: 'Apoyo a la decisión con consecuencias estructurales (situación ILCD B)',
        short: 'Apoyo a la decisión a nivel meso/macro: la decisión provoca un cambio estructural en el sistema de fondo, por tanto modelización consecuencial sobre la tecnología marginal. El D4.1 pide demostrar esa escala antes de elegirla.',
        detail: 'La decisión es lo bastante grande como para mover la capacidad instalada o la producción de una tecnología concreta. La modelización pasa a ser consecuencial, y lo que la simbiosis desplaza es la tecnología marginal, identificada mediante un análisis de mercado en lugar de tomarse como el mix medio. La carga de la prueba es tuya: esta vía hay que demostrarla, no suponerla.',
      },
      'ILCD Situation C1': {
        title: 'Documentar una red existente (situación ILCD C1)',
        short: 'Contabilidad con interacciones: documentar lo que una red existente aporta a la economía en general. Sustitución sobre el mix de mercado medio, como en la Situación A.',
        detail: 'Estás documentando una red que existe en lugar de apoyar una decisión, así que el estudio es descriptivo. Pero como se trata de mostrar lo que la red aporta a la economía en general, la multifuncionalidad se resuelve igualmente por sustitución con el mix medio del mercado, en la práctica la misma regla que la Situación A.',
      },
      'ILCD Situation C2': {
        title: 'Contabilidad estricta de una sola empresa (situación ILCD C2)',
        short: 'Contabilidad estricta para un solo socio aislado: asignación, sin créditos por sustitución.',
        detail: 'Contabilidad estricta de un solo socio por separado, normalmente el informe corporativo. La multifuncionalidad se resuelve por asignación, y no se reclama ningún crédito por lo que la simbiosis desplaza en otra parte: la cifra describe la parte de las cargas de ese socio, no el beneficio que produce la red.',
      },
    },
    lcc: {
      'deactivated': {
        short: 'Sin análisis económico: la dimensión económica está desactivada en Q3.',
        detail: 'En Q3 no está seleccionada la dimensión económica, así que la herramienta no configura ningún cálculo de costes. Si el caso necesita un business case, como suele ocurrir con una simbiosis que deben firmar varias empresas, vuelve a Q3 y activa la dimensión económica.',
      },
      'C+E': {
        short: 'LCC convencional (los flujos de caja reales de la empresa) más LCC ambiental (la cadena de valor, sobre los mismos límites que el LCA).',
        detail: 'Dos vistas en paralelo. El LCC convencional responde si le compensa a cada empresa: flujos de caja reales, impuestos y tasas como costes, subvenciones como reducciones. El LCC ambiental amplía el límite a todos los actores del ciclo de vida y se mantiene coherente con el LCA paralelo, para que ambos se lean lado a lado. Cuidado con el doble cómputo: un impuesto al carbono o al vertedero que ya está en los flujos de caja no debe reaparecer como externalidad monetizada.',
      },
      'C+E+S': {
        short: 'LCC convencional y ambiental más LCC societal: impuestos y subvenciones ajustados con el Net Tax Factor, impactos ambientales monetizados.',
        detail: 'A las vistas de la empresa y de la cadena de valor se suma la del bienestar social. Impuestos y subvenciones son transferencias dentro de la sociedad y no costes reales para ella, así que se excluyen o se convierten en precios sombra mediante el Net Tax Factor, y los impactos ambientales del LCA paralelo se monetizan. Es la configuración que necesita una decisión pública, y por eso la introduce un objetivo público o de política.',
      },
      'C-LCC': {
        short: 'Solo LCC convencional: la perspectiva de la empresa, equivalente a un análisis de coste total de propiedad.',
        detail: 'Solo la perspectiva de la empresa. Cada instrumento de política es un flujo de caja real: impuestos y tasas son costes, las subvenciones reducen el capex o el opex. Es el marco adecuado para el informe corporativo, y no dice nada a propósito sobre los efectos en la cadena de valor o en la sociedad: afirmarlos iría más allá de lo que puede sostener la cuenta de un solo actor.',
      },
      'C+N': {
        short: 'LCC convencional para cada socio, consolidado a nivel de red. Sin LCC ambiental: el caso no tiene un LCA con el que mantener la coherencia.',
        detail: 'Primero los flujos de caja reales de cada empresa, luego las mismas cuentas sumadas en la red, donde los pagos entre socios se anulan. El LCC ambiental queda fuera porque el D4.2 lo construye sobre la frontera de un LCA paralelo, y el caso no evalúa la dimensión ambiental. Activa la dimensión ambiental en Q3 si el estudio necesita la vista de cadena de valor.',
      },
      'C+N+S': {
        short: 'LCC convencional por socio y para la red, más LCC social con el Net Tax Factor. Sin un LCA, los impactos ambientales no se monetizan.',
        detail: 'Las cuentas de empresa y de red como arriba, más la vista de bienestar que necesita una decisión pública: impuestos y subvenciones convertidos con el Net Tax Factor, una tasa de descuento social y una frontera que llega al fin de vida. Falta la monetización de los impactos ambientales, que requiere los resultados de un LCA paralelo: activa la dimensión ambiental en Q3 para añadirla.',
      },
    },
    slca: {
      'active': {
        short: 'S-LCA activa: indicadores sociales por grupo de partes interesadas.',
        detail: 'La dimensión social está activa. Cada grupo de partes interesadas (trabajadores, consumidores, comunidades locales, actores de la cadena de valor) se vincula a los procesos que le afectan y, desde ahí, a las subcategorías de impacto y los indicadores. Ese vínculo vale lo que vale la participación que lo respalda: hablar con los grupos implicados forma parte de la recogida de datos, no es un extra opcional.',
      },
      'deactivated': {
        short: 'S-LCA no activada: la dimensión social está desactivada en Q3.',
        detail: 'En Q3 no está seleccionada la dimensión social, así que no se configura ni un mapa de partes interesadas ni ningún indicador social. Actívala en Q3 si el caso tiene que decir algo sobre trabajadores o comunidades locales, lo que suele ocurrir cuando una simbiosis se presenta a un municipio o a una comunidad.',
      },
    },
  },

  result: {
    // guided mode: notes in plain words (UX round 4)
    engineNotesPlain: {
      flow_freedom_to_act_settles: {
        co_product: "Flujo «{{flow}}»: dijiste que nadie paga (o que aún no está claro), pero que otra persona lo compraría: entonces el estudio no lo modelará como residuo. Está bien así; el analista decide cómo contarlo.",
        waste: "Flujo «{{flow}}»: dijiste que nadie paga y que nadie más lo compraría: el estudio puede modelarlo como residuo, sin carga por tu parte. Lo comprueba el analista.",
      },
      // guided wording of the notes on the answers (UX round 6, P2-11, P3-09, P3-10; decided by Fable)
      flow_sellable_but_waste: "Para «{{flow}}» dijiste que quien lo cede paga para que se lo lleven, pero también que otro lo compraría. Las dos respuestas no concuerdan: un flujo que alguien compraría no es un residuo, y lleva una parte de las cargas de producirlo. Revisa quién paga a quién para este flujo.",
      flow_price_without_market: "Para «{{flow}}» dijiste que quien lo recibe lo paga, pero que nadie más lo compraría. Con un solo comprador decide el precio: si quien lo recibe paga lo que vale el flujo en lugar del producto que sustituye, es un producto; si el pago solo reparte costes, es un residuo. El analista comprueba el precio.",
      flow_interdependent_but_marketable: "Para «{{flow}}» dijiste que las dos plantas dependen la una de la otra (una se modificó para abastecer a la otra), y también que otro lo compraría. Ambas cosas pueden ser ciertas. Si el cambio se hizo para las necesidades de este socio, mantén tu respuesta; si se hizo para vender el flujo a cualquiera (un secador que convierte la pulpa en un pienso que cualquiera puede comprar), quien lo recibe paga un producto con valor, y el equipo cuenta como construido para los intercambios. Esta nota no cambia tus respuestas.",
      design_without_screening: "Este estudio diseña, amplía o reorganiza una red. Pide al analista que haga la comprobación del mercado: si la red es lo bastante grande como para cambiar lo que produce el mercado en su conjunto. Mientras no se demuestre, el estudio trata los efectos como limitados a las plantas implicadas, y hace en paralelo, como control, la lectura a mayor escala.",
      structural_without_screening: "Dijiste que la decisión cambia lo que produce un mercado, pero la comprobación del mercado no está documentada. Mientras no lo esté, el estudio trata los efectos como limitados a las plantas implicadas, y hace en paralelo, como control, la lectura a mayor escala.",
      structural_screening_missing: "Dijiste que la decisión cambia lo que produce un mercado, pero no has dicho si la comprobación del mercado está documentada. Mientras no lo esté, el estudio trata los efectos como limitados a las plantas implicadas, y hace en paralelo, como control, la lectura a mayor escala. Responde a la pregunta siguiente cuando lo esté.",
      case_sector_without_flow: "El sector que diste al caso ({{chapter}}) tiene reglas propias, pero ningún flujo de la tabla lleva ese sector, así que no se enumeran. Asígnalo, en la tabla de flujos, a los flujos que le pertenecen (flujos aún sin sector: {{flows}}). El biogás, el biometano o el digestato toman el sector de aquello de lo que están hechos: residuos alimentarios domésticos o municipales → «Valorización de residuos»; residuos agrícolas o de la industria alimentaria → «Agricultura / agroalimentario / biorrefinerías»; lodos de depuradora → «Aguas residuales / lodos / biofactorías».",
      study_purpose_vs_q2: {
        analysis: "Dijiste que el estudio evalúa cómo funciona una red existente, pero también que los intercambios que mide aún no tienen lugar. Revisa las dos respuestas.",
        design: "Dijiste que el estudio diseña una red nueva, planificada, pero también que los intercambios que mide ya tienen lugar. Revisa las dos respuestas.",
      },
      running_but_future: "Dijiste que los intercambios ya tienen lugar, pero también que el sistema funciona en un año futuro, o que la tecnología clave es todavía un prototipo o está en el laboratorio. Un intercambio que ya funciona se mide hoy: revisa estas respuestas. Mientras tanto, aquello con lo que compara el estudio sigue la primera respuesta, y la electricidad, los combustibles y los materiales futuros siguen las demás.",
      documentation_vs_ex_ante: "Dijiste que el estudio documenta lo que ya ocurre, sin una decisión que respaldar, pero también que los intercambios aún no tienen lugar. Comprueba que es lo que quieres decir.",
    },
    // guided mode: what the result means for a non-analyst (UX round 2026-11-03)
    guided: {
      title: 'Qué significa para ti',
      lead: 'La herramienta ha establecido cómo debe plantearse el estudio de tu caso y qué datos necesita. No calcula si el intercambio compensa o es bueno para el medio ambiente: eso lo hace un analista o un consultor, con los datos que recojas.',
      step1: 'Guarda el caso para encontrarlo de nuevo. Hace falta una cuenta gratuita; sin ella, el caso se queda solo en este navegador.',
      step2: 'Abre el Data Collection File, dibuja las empresas y los intercambios y después descarga el Excel: tu personal rellena las hojas sobre los actores, los flujos, la logística y los costes.',
      step3: 'Entrega el archivo y el informe a quien hará el estudio (un analista, un consultor, una universidad): los puntos técnicos de más abajo son para esa persona.',
      analystTitle: 'Puntos de decisión para el analista ({{count}})',
      obligationsTitle: 'Obligaciones para el analista ({{count}})',
      step1Saved: '✓ Guardado como «{{name}}»: lo encuentras en Mis casos.',
      step1SignedIn: 'Guarda el caso para encontrarlo de nuevo en Mis casos.',
    },
    // a study with no LCA is headed by its costing (decided by Fable, UX round 2026-11-03)
    lccTitle: {
      'C+N': 'LCC convencional por socio, consolidado a nivel de red',
      'C+N+S': 'LCC convencional por socio y red, más LCC social',
      'C-LCC': 'LCC convencional de una sola empresa',
      'C+E': 'LCC convencional y ambiental',
      'C+E+S': 'LCC convencional, ambiental y social',
    },
    lccBadge: {
      'C+E': 'C-LCC + E-LCC',
      'C+E+S': 'C-LCC + E-LCC + S-LCC',
      'C+N': 'C-LCC por socio + red',
      'C+N+S': 'C-LCC por socio + red + S-LCC',
      'C-LCC': 'C-LCC',
    },
    situationBadge: {
      A: 'Situación ILCD A',
      B: 'Situación ILCD B',
      C1: 'Situación ILCD C1',
      C2: 'Situación ILCD C2',
    },
    verdictWhy: "Por qué: respondiste «{{answer}}» (Q9)",
    verdictWhyQ1: "Por qué: Q9 no tiene respuesta, así que la situación se deduce de lo que analizas (Q1)",
    verdictWhyLcc: "Por qué: {{reason}}",
    config: {
      title: 'Tu configuración',
      lead: 'Lo que tus respuestas han decidido, en los términos de los entregables. Abre una fila para leer el texto del motor, en inglés, con la sección de la que procede.',
      nodeText: 'Texto del motor (inglés)',
      labels: {
        environment: "Efectos ambientales",
        review: "Control independiente",
        whatMeasured: "Qué se mide",
        flows: "Tratamiento de cada flujo en el modelo",
        claim: 'Aseveración comparativa',
        purpose: 'Tipo de estudio',
        lcc: 'Costes',
        slca: 'Evaluación social',
        horizon: 'Horizonte del estudio',
        prospective: 'Datos prospectivos',
        reference: 'Escenario de referencia',
        fu: 'Unidad funcional',
        regional: 'Impactos locales',
        sectors: 'Reglas sectoriales',
        shared: 'Bienes dedicados',
        claimPublic: 'Comparaciones',
        multifunctionality: 'Multifuncionalidad',
        flowsLcc: 'Coste de cada flujo',
        fuLcc: 'Equivalente funcional',
        communityRegional: 'Efectos cerca de las plantas',
        transport: 'Transporte',
        fieldSpreading: 'Lo que se esparce en los campos',
        notCovered: 'Lo que no cubre',
      },
      values: {
        endUser: {
          environmentOn: "Sí: el estudio cuenta las emisiones y los recursos que usa todo el intercambio, incluido el transporte.",
          environmentOff: "No: este estudio no evalúa los efectos ambientales.",
          fu_waste_treatment: "El tratamiento del residuo que cede una empresa, no el producto que compras",
          fu_product_substitution: "Los productos que genera el intercambio y los productos a los que sustituyen",
          fu_co_primary: "Ambos: el tratamiento del residuo y los productos que se obtienen de él",
          fu_function: "El servicio que presta el intercambio en su conjunto",
          fuLcc_waste_treatment: "El tratamiento del residuo que cede una empresa, no el producto que compras",
          fuLcc_dual: "Ambos: el residuo tratado y lo que produce el intercambio",
          fuLcc_function: "Los servicios que presta el intercambio en su conjunto",
        },
        community: {
          slcaOn: 'Sí: los efectos sociales se evalúan grupo por grupo: trabajadores, comunidad local, consumidores. Qué grupos se escuchan lo decide quien realiza el estudio (D4.3 §5.1, §6.2).',
          slcaOff: "No: los efectos sociales no se evalúan. Si los vecinos quieren ser escuchados, pide a quien realiza el estudio que los incluya.",
          regional: 'Los efectos locales en el aire, el agua y el suelo (partículas finas, acidificación, exceso de nutrientes, consumo de agua) se evalúan con datos {{where}}, no con medias mundiales (D4.1 §13.3.3).',
          where_A: "del emplazamiento de las plantas",
          where_B: "de la región o del país de las plantas",
          where_C: 'del territorio de cada emisión',
          where_unset: "del país de las plantas",
          transport: 'Cada intercambio se estudia con su transporte: camiones o conducciones, rutas y distancias reales, cargas y retornos en vacío, y la distancia a partir de la cual el camión anula el beneficio (D4.1 §13.3.1).',
          transportLcc: 'El coste de transportar cada intercambio, y la distancia a partir de la cual deja de compensar (D4.2 §4.3).',
          fieldSpreading: 'El estudio cuenta lo que ocurre cuando el digerido, el compost o el fertilizante recuperado se esparcen en los campos: amoníaco al aire, nitratos al agua (D4.1 Part 2 §4.3.3, §6.3.3).',
          notCovered: "Los olores y el ruido no son categorías de impacto de estas directrices (la D4.1 Part 2 §9.3 los incluye entre los efectos que suelen quedar fuera); el aire, el agua y la toxicidad locales sí lo son. Los olores y el ruido se suelen examinar al autorizar las plantas, no en este estudio: para ellos, dirígete a tu ayuntamiento o a la autoridad que concede la autorización. Todo efecto local que el estudio deje fuera debe declararse como punto ciego conocido (D4.1 §12.3.5): puedes pedir a quien preparó el estudio que los nombre.",
        },
        flowCost: {
          a: "tarifa de admisión: quien lo cede paga la tarifa negociada; los costes aguas arriba quedan fuera (coste cero) solo si el residuo es inevitable (D4.2 §6.3)",
          b: "precio de transferencia cero: nadie paga; los costes aguas arriba quedan fuera (coste cero) solo si el residuo es inevitable, si no, el flujo se modela como coproducto",
          c: "precio positivo: quien lo recibe paga el precio negociado, y el flujo se modela como coproducto",
          d: "precio de transferencia negociado: un coproducto determinante, así que el coste cero no se aplica (D4.1 §8.3.6, paso 2)",
          e: "agregado en la fuente: poner precio a cada flujo que se pueda nombrar",
        },
        noChapter: "Ningún capítulo de la D4.1 Part 2 cubre los flujos declarados: solo se aplica la Part 1",
        flowTreatment: {
          waste: "carga cero: modelado como residuo, sin carga para quien lo recibe desde el punto en que el residuo alcanza por primera vez un valor no negativo (D4.1 §8.3.6 paso 4); en el E-LCC, coste cero solo si el residuo es además inevitable (D4.2 §6.3)",
          wasteLca: "carga cero: modelado como residuo, sin carga para quien lo recibe desde el punto en que el residuo alcanza por primera vez un valor no negativo (D4.1 §8.3.6 paso 4)",
          evt: "prueba del valor económico: quién paga a quién no está decidido, así que se presentan las dos lecturas, carga cero y sustitución, con un análisis de sensibilidad (D4.1 §8.3.2)",
          coproduct: "sustitución: modelado como coproducto, sin carga cero; desplaza el producto que reemplaza, corregido con el factor de calidad Q (D4.1 §8.3.6 paso 3)",
          integrated: "un único sistema multifuncional ampliado: modelado como coproducto determinante, nunca con carga cero (D4.1 §8.3.6 paso 2); el E-LCC sigue el mismo reparto y valora el flujo al precio de mercado de lo que sustituye; el C-LCC usa el precio de transferencia negociado",
          integratedLca: "un único sistema multifuncional ampliado: modelado como coproducto determinante, nunca con carga cero (D4.1 §8.3.6 paso 2)",
          allocation: "asignación en lugar de sustitución: sin créditos de sustitución, la contabilidad de una sola empresa (D4.1 §7.2.3); un residuo de entrada conserva su punto de carga cero (§8.3.6 paso 4)",
          aggregated: "agregado en la fuente: clasifica cada flujo que se pueda nombrar, sin una regla para toda la red (D4.1 §8.3.1)",
        },
        claim: 'Aseveración comparativa divulgada al público (superioridad o equivalencia): revisión crítica por un panel de al menos tres expertos independientes, sin ponderación',
        claimNone: 'Ninguna aseveración comparativa divulgada al público',
        claimPolicy: "Ninguna aseveración comparativa divulgada al público; alineación con las políticas de la UE (Q4 = D): se recomienda un panel independiente de al menos tres expertos, una elección de T4.6 (obligatorio solo para una aseveración comparativa pública, D4.1 §15.3.4)",
        claimPublic: { none: 'Este estudio no sirve para decir que un producto es mejor que otro, o equivalente.', claim: 'El estudio respaldará una afirmación pública de que este intercambio es mejor que una alternativa, o equivalente; antes deben revisarlo expertos independientes.', policy: 'El estudio sigue el método de huella ambiental de la UE; no afirma que un producto sea mejor que otro.' },
        scope_continental: 'continental',
        scope_sub_national: 'subnacional',
        scope_national: 'nacional',
        slcaOff: 'No incluida',
        reference_c2: "No se usa para créditos: asignación, sin sustitución (D4.1 §7.2.3); se presenta solo como comparación",
        reference_c2Lcc: "No se usa para créditos en el LCA: asignación, sin sustitución (D4.1 §7.2.3). La evaluación de costes compara igualmente sus costes evitados con lo que la empresa haría sin el intercambio (D4.2 §5.3)",
        reference_c2LccOnly: "Lo que la empresa haría sin el intercambio: la vía de eliminación o la compra que evita (D4.2 §5.3)",
        horizonFuture: 'Datos de fondo futuros: electricidad, combustibles y materiales tal como se esperan en los próximos años (escenarios climático-económicos SSP/RCP)',
        prospectiveScaleUp: 'Datos de laboratorio o piloto llevados a escala industrial, no de forma lineal',
        prospectivePedigree: 'Calidad de cada dato puntuada con los cinco indicadores Pedigree',
        horizonPresent: 'Fondo actual',
        reference_hnsrs: 'Lo que haría hoy cada empresa sin los vínculos (escenario de referencia no simbiótico hipotético, HNSRS)',
        reference_modern: 'Un contrafactual moderno: lo que haría hoy cada empresa sin los vínculos (escenario de referencia no simbiótico hipotético, HNSRS)',
        reference_cnsrs: 'El escenario sin la simbiosis, sobre el horizonte del estudio (escenario de referencia no simbiótico actual, CNSRS)',
        market: 'mercado: {{market}}',
        fu_waste_treatment: "Basada en la entrada: el tratamiento del flujo residual entrante",
        fu_product_substitution: 'Basada en la salida: los productos y lo que sustituyen',
        fu_co_primary: 'Un sistema de unidades funcionales: tratamiento y productos juntos',
        fu_function: 'Orientada a la función, en torno al servicio prestado',
        regional_A: 'Factores de caracterización específicos del lugar para agua, eutrofización y acidificación',
        regional_B: 'Factores de caracterización regionales o por país',
        regional_C: 'Factores por país o región para el territorio de cada emisión',
        regional_unset: 'Factores específicos del lugar donde las interacciones clave son intensamente locales',
        shared: 'Su CAPEX y OPEX en el desglose de costes, imputados a los socios que se benefician de ellos (todo a una sola empresa si solo ella los usa)',
        sharedLca: 'Su producción y su fin de vida se inventarían en el LCA y se amortizan a lo largo de la vida técnica de cada bien (D4.1 §6.3.3)',
        multiSubstitution: 'Sustitución (expansión del sistema) frente al mix medio del mercado, con el factor de calidad Q',
        multiConsequential: 'Consecuencial: sustitución frente a la tecnología marginal',
        multiAllocation: 'Asignación: sin créditos de sustitución',
        multiPefSubstitutionFull: "Circular Footprint Formula de la PEF (Q4 = D): cargas y créditos repartidos con los parámetros A, B, Q y R, la vía intermedia entre asignación y sustitución completa (D4.1 §7.3.3), obligatoria para los estudios alineados con las políticas de la UE (§7.3.2)",
        multiPefConsequential: "; la Circular Footprint Formula de la PEF, que la D4.1 §7.3.2 declara obligatoria para los estudios alineados con las políticas de la UE, se ejecuta como análisis de sensibilidad: una elección de T4.6 para la situación B, donde prevalece el modelo consecuencial (Q4 = D)",
        multiPefAllocation: "; la CFF no se aplica: la contabilidad de una sola empresa asigna y no toma créditos (D4.1 §7.2.3)",
        fuLcc_waste_treatment: "Basado en la entrada: el tratamiento del flujo residual entrante (D4.2 §3.1)",
        fuLcc_dual: "Doble: el flujo residual tratado y el producto generado, cada uno con sus costes evitados e ingresos (D4.2 §3.1)",
        fuLcc_function: 'El conjunto de funciones que presta la red, cada una con sus costes evitados e ingresos (D4.2 §3.1)',
      },
      why: {
        noChapter: "la Part 2 cubre cinco sectores de base biológica y ningún flujo está declarado en uno de ellos",
        flows: "quién paga a quién en cada flujo (Q5)",
        horizonUnanswered: "no se ha indicado año de operación, periodo, vida de los activos ni madurez tecnológica, así que se supone el presente; si las plantas funcionarán más de {{threshold}} años, responde a Q8",
        lccNoPolicyNoLca: "sin objetivo público (Q10): los costes de cada socio, consolidados para la red",
        slcaOff: 'la dimensión social no está seleccionada (Q3)',
        claim: 'los resultados respaldarán una aseveración comparativa divulgada al público, de superioridad o de equivalencia (Q4 = C)',
        horizonFutureGeneric: 'el horizonte del estudio llega al futuro',
        horizonFutureYear: 'el sistema opera en un año futuro',
        label: 'Por qué:',
        lccC2: 'informe estricto de una sola empresa: solo costes a nivel de empresa',
        referenceC2: "informe estricto de una sola empresa: asignación, ningún crédito por lo que la simbiosis sustituye (D4.1 §7.2.3)",
        referenceC2LccOnly: "informe estricto de una sola empresa: los costes evitados de sus propias cuentas, ningún crédito por lo que la simbiosis sustituye (D4.2 §5.3)",
        claimPolicy: "los resultados respaldarán la alineación con las políticas de la UE (Q4 = D)",
        lccNoLca: 'sin dimensión ambiental: no hay E-LCC que alinear',
        lccPolicy: 'has respondido que el estudio sirve a un objetivo público (Q10)',
        lccPolicyInferred: 'deducido de Q1, porque Q10 no tiene respuesta',
        lccNoPolicy: 'sin objetivo público (Q10): perspectivas de empresa y de cadena de valor',
        horizonYear: 'el sistema opera en {{year}}',
        horizonTrl: 'la tecnología clave está por debajo de TRL 7',
        horizonPeriod: 'el estudio sigue el sistema durante {{years}} años, más de {{threshold}}',
        horizonLifetime: 'los activos duran {{years}} años, más de {{threshold}}',
        horizonPresentYear: "explotación en el año actual",
        horizonPresentTrl: "tecnología en TRL 7 o superior (Q6b)",
        horizonPresentPeriod: "un periodo de análisis de {{years}} años, dentro de {{threshold}}",
        horizonPresentLifetime: "bienes que duran {{years}} años, dentro de {{threshold}}",
        horizonPresentMissing: "no se indica periodo de análisis ni vida de los bienes: responde a Q8 si las plantas o los bienes funcionan más de {{threshold}} años",
        referenceNotYet: 'los intercambios todavía no tienen lugar (Q2)',
        referenceRunning: 'los intercambios ya tienen lugar (Q2)',
        referenceLongStanding: 'la red funciona desde hace muchos años (Q2)',
        fuGoal: 'el estudio compara: {{goal}}',
        fuDefault: 'lo que compara el estudio no tiene respuesta (Q11)',
        regionalUnset: 'la concentración de las interacciones no tiene respuesta (Q7)',
        sectors: 'los capítulos siguen el sector declarado en cada flujo',
        shared: 'la simbiosis usa bienes dedicados (Q12)',
        multifunctionality: 'la situación ILCD (Q9)',
        horizonLifetimeOnly: 'los bienes duran {{years}} años, más de {{threshold}}: el fondo se proyecta sobre su amortización aunque el estudio describa el año actual (D4.2 §9.3; el umbral se cambia en los ajustes avanzados)',
        referenceNoLca: 'el cálculo de costes usa el escenario de referencia que usaría un LCA en la Situación ILCD {{situation}} (D4.2 §4.1); la situación no prescribe ningún modelo de costes',
      },
    },
    notes: { title: 'Notas sobre tus respuestas' },
    // guided mode: the configuration rows in plain words (UX round 6, P3-12; decided by Fable)
    configPlain: {
      lcc: {
        'C+E': "Los costes que cada empresa paga y cobra de verdad, y los costes a lo largo de toda la cadena de valor, trazados con el mismo límite que el estudio ambiental.",
        'C+E+S': "Los costes de cada empresa, de la cadena de valor y de la sociedad en su conjunto: impuestos y subvenciones corregidos, porque solo mueven dinero dentro de la sociedad, y los daños ambientales expresados en euros.",
        'C-LCC': "Solo los costes propios de la empresa, durante toda la vida de sus instalaciones.",
        'C+N': "Los costes de cada empresa, sumados después para toda la red; sin costes de la cadena de valor, porque no hay un estudio ambiental sobre el que trazarlos.",
        'C+N+S': "Los costes de cada empresa y de la red, más los costes para la sociedad en su conjunto (impuestos y subvenciones corregidos, porque solo mueven dinero dentro de la sociedad); sin un estudio ambiental, los daños ambientales no se expresan en euros.",
      },
      noChapter: "Ninguna regla de sector se aplica a los flujos declarados: solo las reglas generales",
      slcaOn: "Sí: los efectos sobre los trabajadores, la comunidad local y otros grupos, cada uno evaluado por separado",
      horizonFuture: "La electricidad, los combustibles y los materiales tal como se espera que sean en los próximos años, no como son hoy, según escenarios publicados sobre el clima y la economía",
      horizonPresent: "La electricidad, los combustibles y los materiales tal como son hoy",
      prospectiveScaleUp: "Cifras de laboratorio o de planta piloto, llevadas al tamaño de una planta real (no simplemente multiplicadas)",
      prospectivePedigree: "Cada cifra recibe una nota de calidad en cinco puntos: cómo se obtuvo, cuán completa es, cuán reciente, de qué lugar y de qué tecnología",
      reference_hnsrs: "Lo que haría hoy cada empresa si los intercambios se detuvieran",
      reference_modern: "Lo que haría hoy cada empresa sin los intercambios, con la tecnología de hoy, no con la organización que tenía antes de que naciera la red",
      reference_cnsrs: "Cómo seguirían las cosas sin los nuevos intercambios, durante los mismos años que el estudio (los intercambios que ya funcionan forman parte de ello)",
      reference_c2: "No se usa para créditos: las cifras propias de la empresa, sin crédito por lo que sus intercambios ahorran en otra parte",
      reference_c2Lcc: "No se usa para créditos en el estudio ambiental; los costes se comparan igualmente con lo que la empresa haría sin el intercambio",
      reference_c2LccOnly: "Lo que la empresa haría sin el intercambio: cómo se desharía del residuo, o qué compraría en su lugar",
      multiSubstitution: "Cada producto de la simbiosis recibe el crédito del producto medio que sustituye en el mercado, corregido según su calidad",
      multiConsequential: "Cada producto de la simbiosis recibe el crédito de la producción que desplaza realmente: la que crecería o se reduciría como respuesta",
      multiAllocation: "Las cargas se reparten entre los productos; ningún crédito por lo que se evita en otra parte",
      multiPefConsequential: "; las reglas europeas de la huella ambiental para los materiales reciclados y recuperados también se aplican aparte, para ver cuánto cambian el resultado (una elección de esta herramienta)",
      multiPefSubstitutionFull: "Cargas y créditos repartidos con las reglas europeas de la huella ambiental para los materiales reciclados y recuperados, una vía intermedia entre repartir las cargas y acreditar lo que se sustituye",
      multiPefAllocation: "; las reglas europeas de la huella ambiental para los materiales reciclados y recuperados no se aplican",
      flowTreatment: {
        waste: "un residuo: sus cargas se quedan con quien lo produjo, hasta el punto en que deshacerse de él ya no cuesta dinero; en los costes de la cadena de valor cuenta como gratuito solo si no se podía evitar producirlo",
        wasteLca: "un residuo: sus cargas se quedan con quien lo produjo, hasta el punto en que deshacerse de él ya no cuesta dinero",
        evt: "aún sin decidir: el analista comprueba si se podría vender, y prueba ambas lecturas",
        coproduct: "un producto con valor: comparte las cargas de producirlo, y recibe el crédito del producto que sustituye, corregido según su calidad",
        integrated: "hecho a propósito para el socio: siempre comparte las cargas, y los dos procesos se estudian como uno solo; en los costes, la vista de la cadena de valor lo valora como el producto que sustituye, la vista de la empresa al precio acordado entre los socios",
        integratedLca: "hecho a propósito para el socio: siempre comparte las cargas, y los dos procesos se estudian como uno solo",
        allocation: "las cargas se reparten entre los productos de la empresa, sin crédito; un residuo que recibe llega de todos modos sin cargas",
        aggregated: "la fuente no da detalle: cada flujo que se puede nombrar se clasifica por separado",
      },
      flowCost: {
        a: "un residuo: contado a la tarifa acordada por retirarlo; cuenta como si no costara nada producirlo solo si no se podía evitar producirlo",
        b: "gratuito: sin precio entre los socios; cuenta como si no costara nada producirlo solo si no se podía evitar producirlo, si no es un producto con valor",
        c: "un producto con valor: contado al precio acordado",
        d: "hecho a propósito para el socio: contado al precio acordado; nunca cuenta como si no costara nada producirlo",
        e: "una sola cifra total: el analista pone precio a cada flujo que se puede nombrar",
      },
      fu_waste_treatment: "Por tonelada de residuo tratado",
      fu_product_substitution: "Por unidad de producto recuperado, comparado con el producto que sustituye",
      fu_co_primary: "Por tonelada tratada y por unidad de producto, una junto a otra",
      fu_function: "Por unidad del servicio que presta el intercambio",
      fuLcc_waste_treatment: "Por tonelada de residuo tratado",
      fuLcc_dual: "Por tonelada de residuo tratado y por unidad de producto, una junto a otra, cada una con los costes que evita y los ingresos que aporta",
      fuLcc_function: "Por unidad del servicio que presta la red, cada función con los costes que evita y los ingresos que aporta",
      regional_A: "Agua, acidificación y exceso de nutrientes evaluados con datos del propio emplazamiento",
      regional_B: "Agua, acidificación y exceso de nutrientes evaluados con datos de tu región o de tu país",
      regional_C: "Agua, acidificación y exceso de nutrientes evaluados con datos del territorio de cada emisión",
      regional_unset: "No indicado: donde las interacciones entre las empresas se concentran en un solo lugar, el estudio usa datos de ese lugar; quien realiza el estudio decide cuán locales deben ser los datos",
      shared: "Lo que cuesta construirlos y hacerlos funcionar, a cargo de las empresas que se benefician de ellos (todo a una sola empresa si solo ella los usa)",
      sharedLca: "Lo que hace falta para construirlos y eliminarlos, repartido entre los años que duran",
      claim: "Sí: antes de hacerlo público, un panel de al menos tres expertos independientes debe revisar el estudio, y los resultados no se pueden sumar en una puntuación única",
      claimNone: "Ninguna afirmación pública de que un producto sea mejor que otro, o igual de bueno",
      claimPolicy: "Ninguna afirmación de este tipo; el estudio sigue las reglas europeas de la huella ambiental, así que se recomienda la revisión de un panel de expertos independientes (una elección de esta herramienta, no una regla europea)",
      why: {
        horizonUnanswered: "no se indica año de funcionamiento, duración del estudio, vida de las instalaciones ni madurez de la tecnología, así que se asume el presente; si las instalaciones funcionarán más de {{threshold}} años, responde a la pregunta sobre el horizonte temporal",
        horizonPresentYear: "funcionamiento en el año en curso",
        horizonPresentTrl: "una tecnología que ya ha superado la fase de prototipo",
        horizonPresentPeriod: "una duración del estudio de {{years}} años, dentro de {{threshold}}",
        horizonPresentLifetime: "bienes que duran {{years}} años, dentro de {{threshold}}",
        horizonPresentMissing: "no se indica la duración del estudio ni la vida de los bienes: responde a la pregunta sobre el horizonte temporal si las plantas o los bienes funcionan más de {{threshold}} años",
        horizonLifetimeOnly: "las instalaciones duran {{years}} años, más de {{threshold}}: la electricidad, los combustibles y los materiales se proyectan sobre su vida, aunque el estudio describa el año en curso",
        lccPolicyInferred: "deducido de lo que analizas, porque la pregunta sobre un objetivo público no tiene respuesta",
        lccNoLca: "sin estudio ambiental: no hay costes de la cadena de valor que trazar sobre él",
        lccC2: "las cuentas de una sola empresa: solo sus propios costes",
        referenceNoLca: "los costes se comparan con la situación que usaría un estudio ambiental; el tipo de decisión no prescribe nada más para los costes",
        referenceC2: "las cuentas de una sola empresa: las cargas se reparten, sin crédito por lo que la simbiosis sustituye en otra parte",
        referenceC2LccOnly: "las cuentas de una sola empresa: los costes que evita, sin crédito por lo que la simbiosis sustituye en otra parte",
        noChapter: "las reglas de sector cubren cinco sectores de base biológica, y ningún flujo está declarado en uno de ellos",
        horizonTrl: "la tecnología clave es todavía un prototipo o está en el laboratorio",
        multifunctionality: "el tipo de decisión que respalda el estudio y hasta dónde llegan sus efectos",
        regionalUnset: "no hay respuesta a la pregunta sobre lo cerca que trabajan las empresas",
      },
    },
    engineNotes: {
      study_purpose_vs_q2: {
        analysis: "Finalidad del estudio: el estudio evalúa una red existente, pero Q2 dice que los intercambios que mide todavía no tienen lugar. Comprueba las dos respuestas (D4.1 §4.3.2).",
        design: "Finalidad del estudio: el estudio compara opciones para una red nueva, planificada, pero Q2 dice que los intercambios ya tienen lugar. Comprueba las dos respuestas (D4.1 §4.3.2).",
      },
      q9_unanswered: "Q9 no tiene respuesta, así que la situación ILCD (situación {{situation}}) se deduce de Q1, como en los casos guardados antes de que existiera Q9. Responde a Q9: la Tabla 1 de la D4.1 fija la situación según la decisión y la escala de sus consecuencias, no según el sujeto del estudio.",
      q10_unanswered: {
        yes: "Q10 no tiene respuesta, así que si el estudio sirve a un objetivo público se deduce de Q1: se añade el S-LCC, como en los casos guardados antes de que existiera Q10. Responde a Q10: la D4.2 §2.3 añade el S-LCC para un objetivo de política pública u ordenación o para un decisor público, sea cual sea el sujeto del estudio.",
        no: "Q10 no tiene respuesta, así que si el estudio sirve a un objetivo público se deduce de Q1: no se añade el S-LCC, como en los casos guardados antes de que existiera Q10. Responde a Q10: la D4.2 §2.3 añade el S-LCC para un objetivo de política pública u ordenación o para un decisor público, sea cual sea el sujeto del estudio.",
      },
      structural_without_screening: "Q9 indica efectos estructurales, pero el cribado de mercado no está documentado: el estudio se trata como Situación ILCD A, y la Situación B debe probarse como análisis de sensibilidad (ILCD Handbook 2010, §5.3).",
      structural_screening_missing: 'Q9 dice que los efectos son estructurales, pero no se indica si el cribado de mercado está documentado: el estudio se trata como Situación ILCD A, con la Situación B como análisis de sensibilidad, hasta que el cribado esté documentado (D4.1 §4.3.4; ILCD Handbook 2010, §5.3). Responde a la pregunta de seguimiento de Q9 cuando lo esté.',
      decision_scale_vs_q1: {
        c_micro: "Q1 (prefactibilidad sectorial) suele implicar consecuencias a escala estructural; has respondido consecuencias limitadas, así que el estudio se trata como Situación ILCD A. D4.1 §4.3.4: no elijas el LCA consecuencial solo porque se toma una decisión.",
        e_micro: "Q1=E (seguimiento) no implica decisiones; has respondido que el estudio respalda una decisión de consecuencias limitadas, así que se trata como Situación ILCD A.",
        e_structural: "Q1=E (seguimiento) no implica decisiones; has respondido que el estudio respalda una decisión de consecuencias estructurales, así que se trata como Situación ILCD B.",
      },
      q1_d_not_corporate: "Q1=D describe el reporte de sostenibilidad de una empresa, pero Q9 dice que el estudio no es un informe corporativo; la situación ILCD sigue a Q9. El reporte corporativo estricto (asignación, sin créditos) es la Situación ILCD C2 (D4.1 §7.2.3).",
      documentation_vs_ex_ante: 'La situación ILCD C documenta intercambios que ya tienen lugar, pero Q2 dice que todavía no tienen lugar. Comprueba que la situación es la que pretendes.',
      c2_keeps_c_lcc: "El reporte estricto de una sola empresa (Situación ILCD C2) mantiene el costeo a nivel de empresa (solo C-LCC) diga lo que diga Q10: es una decisión de diseño de T4.6, porque una sola empresa no tiene nivel de red.",
      policy_no_but_q1_c: "Q1=C (prefactibilidad sectorial) suele servir a una política pública; has respondido que no, así que no se añade el costeo social (S-LCC, net tax factor, tasa de descuento social).",
      lcc_without_lca: {
        plain: "Q3 no incluye la dimensión ambiental, así que no hay un LCA paralelo: el costeo es el LCC convencional de cada socio, consolidado a nivel de red (D4.2 §4.1), sin el LCC ambiental, que la D4.2 construye sobre el límite del LCA.",
        policy: "Q3 no incluye la dimensión ambiental, así que no hay un LCA paralelo: el costeo es el LCC convencional de cada socio, consolidado a nivel de red (D4.2 §4.1), sin el LCC ambiental, que la D4.2 construye sobre el límite del LCA. El LCC social mantiene el net tax factor y la tasa de descuento social, pero sin resultados de LCA las externalidades no se pueden monetizar (D4.2 §11.2).",
      },
      c2_allocation_over_pef: "El reporte estricto de una sola empresa (Situación ILCD C2) usa asignación y ningún crédito de sustitución (D4.1 §7.2.3), así que la Circular Footprint Formula de la PEF que pide Q4=D no se aplica: la CFF es un método de producto. Si el estudio es una huella de producto y no un informe corporativo, revisa Q9.",
      slca_alone: "Q3 selecciona solo la dimensión social. La D4.3 §3.1 construye el S-LCA sobre la unidad funcional y los límites de un LCA o un LCC; si no se selecciona ninguno, documenta la unidad de referencia y el límite en la carta metodológica.",
      flow_sellable_but_waste: "Flujo «{{flow}}»: Q5 dice que quien lo cede paga por deshacerse de él (modelado como residuo), pero un tercero pagaría por él. D4.1 §8.3.3 y §8.3.6 paso 1: un flujo con un valor de mercado positivo e independiente es un coproducto, y su carga aguas arriba se reparte (sustitución o asignación), no se corta. Revisa Q5 para este flujo.",
      flow_price_without_market: "Flujo «{{flow}}»: Q5 dice que quien lo recibe paga (modelado como coproducto), pero ningún tercero lo compraría. Con un único comprador decide el precio (D4.1 §8.3.3): el flujo es un coproducto si quien lo recibe paga lo que pagaría un comprador independiente, es decir, el precio del producto que el flujo sustituye descontados sus costes adicionales para usarlo; si el pago solo reparte costes, el flujo se modela como residuo, con carga cero desde donde alcanza por primera vez un valor no negativo (§8.3.6 paso 4). Compara el precio con esa referencia.",
      flow_freedom_to_act_settles: {
        co_product: "Flujo «{{flow}}»: Q5 deja abierto quién paga a quién, y la respuesta Freedom-to-Act (D4.1 §8.3.3) apunta a un coproducto (§8.3.2, carga repartida). La configuración mantiene la prueba del valor económico con análisis de sensibilidad hasta que el estudio lo confirme: no cambies quién paga a quién; registra esta lectura en la clasificación de flujos del Data Collection File (Freedom-to-Act y paso del árbol de decisión), que el estudio documenta.",
        waste: "Flujo «{{flow}}»: Q5 deja abierto quién paga a quién, y la respuesta Freedom-to-Act (D4.1 §8.3.3) apunta a un residuo (carga cero desde el punto en que alcanza por primera vez un valor no negativo, §8.3.6 paso 4). La configuración mantiene la prueba del valor económico con análisis de sensibilidad hasta que el estudio lo confirme: no cambies quién paga a quién; registra esta lectura en la clasificación de flujos del Data Collection File (Freedom-to-Act y paso del árbol de decisión), que el estudio documenta.",
      },
      running_but_future: "Q2 dice que los intercambios ya tienen lugar, pero Q8 sitúa la operación en un año futuro o Q6b pone la tecnología clave por debajo de TRL 7. Un intercambio en curso se mide hoy: revisa Q2, Q8 y Q6b. Mientras tanto, el escenario de referencia y el calendario de la evaluación de costes siguen Q2, y el fondo futuro sigue Q8 y Q6b.",
      design_without_screening: "El estudio diseña, amplía o reestructura una red y se modela como Situación A. D4.1 §4.2.3: estos estudios requieren el cribado de mercado ILCD (Mattila et al. 2012); sin él, el estudio sigue en A, con la Situación B como análisis de sensibilidad. Documenta el cribado o ejecuta B como sensibilidad.",
      flow_part2_chapter: "Flujo «{{flow}}»: se le aplican las reglas sectoriales de la D4.1 Part 2 {{chapter}}; aparecen en Reglas sectoriales.",
      case_sector_without_flow: "El sector del caso pertenece a la D4.1 Part 2 {{chapter}}, pero ningún flujo declara ese capítulo, así que sus reglas sectoriales no se listan. Los capítulos siguen lo que se intercambia: declara el sector de la Part 2 de cada flujo en la tabla de flujos.",
      flow_configuration_unknown: "Flujo «{{flow}}»: la configuración «{{configuration}}» no es una de la D4.1 Part 2.",
      flow_configuration_other_chapter: "Flujo «{{flow}}»: su configuración pertenece a {{chapter}}, no al capítulo declarado {{declared}}; se listan las reglas de ambos capítulos.",
      b_consequential_over_pef: "La situación B pide una modelización consecuencial frente a la tecnología marginal (D4.1 tabla 1), mientras que la alineación con las políticas de la UE (Q4 = D) pide la Circular Footprint Formula de la PEF, un reparto atribucional que la D4.1 §7.3.2 declara obligatorio para los estudios alineados con las políticas de la UE. Elección de T4.6: prevalece el modelo consecuencial y la CFF se ejecuta como análisis de sensibilidad; declara ambos en la carta metodológica (D4.1 §7.3.3; D4.2 §2.2).",
      b_lcc_not_consequential: 'Situación B: el LCA sustituye la tecnología marginal (D4.1 tabla 1), mientras que el LCC ambiental valora los productos desplazados al precio medio de mercado de lo que sustituyen (D4.2 §6.2): esta herramienta no tiene una formulación consecuencial del cálculo de costes. La D4.2 §2.2 pide un solo paradigma, idéntico entre LCA y LCC: declara la diferencia en la carta metodológica como desviación metodológica, y valora los productos desplazados al precio del proveedor marginal en un análisis de sensibilidad.',
      flow_interdependent_but_marketable: 'Flujo «{{flow}}»: Q5 dice que quien lo cede cambió su proceso para este socio, y el flujo también se vendería a otros. Ambas cosas pueden darse en un coproducto determinante (D4.1 §8.3.6, paso 2). Comprueba: si el cambio se hizo para las especificaciones de este socio, mantén d; si se hizo para llegar a cualquier comprador (un secadero que convierte la pulpa en un pienso vendible), el flujo es un coproducto dependiente (Q5 = c, sustitución con el factor de calidad Q) y el equipo es un bien dedicado (Q12). Una nota nunca cambia Q5.',
    },
    sectorChapters: { '§4': "§4 Agroalimentario y biorrefinerías", '§5': "§5 Plásticos y envases", '§6': "§6 Aguas residuales y biofactorías", '§7': "§7 Textil y textiles técnicos", '§8': "§8 Valorización de residuos" },
    sectorRules: {
      title: 'Reglas sectoriales (D4.1 Part 2)',
      lead: "Las reglas que la D4.1 Part 2 da para los sectores que toca tu caso. La herramienta no las aplica por ti: documenta en el estudio cómo se cumplió cada una. Cuando una regla indica una condición, el estudio decide si se cumple: la herramienta enumera la regla, no comprueba la condición.",
      appliesWhen: "Se aplica cuando: {{condition}}",
      activatedBy: 'Se aplican por: {{reasons}}',
      byFlow: 'el flujo «{{name}}»',
      byCaseSector: 'el sector del caso (Q6a)',
      configurationLine: "Flujo «{{flow}}» ({{configuration}}): el producto convencional que sustituye es {{substitutes}}.",
      c2NoCredit: "Situación C2: no se aplica ningún crédito de sustitución (D4.1 §7.2.3); el producto solo describe la configuración.",
      count: '{{count}} reglas',
      strength: { must: 'obligatorio', should: 'recomendado', descriptive: 'práctica' },
    },
    verdict: {
      moreInfo: 'Más sobre esta configuración',
    },
    next: {
      obligations: "{{count}} obligaciones por documentar ({{groups}}), activadas por tus respuestas. Se enumeran abajo por familia; el Data Collection File también las enumera, con lo que activó cada una, junto con las prácticas que el método pide a todo estudio como el tuyo.",
      families: {
        IR: '{{count}} sobre la integración de los métodos',
        CIR: '{{count}} activadas por tus respuestas',
        FU: '{{count}} sobre la unidad funcional',
        B: '{{count}} sobre los límites',
      },
      title: 'Qué hacer ahora',
      lead:
        'Prácticas metodológicas que tus respuestas hacen obligatorias, más las decisiones aún abiertas. Cada una dice por qué afecta a tu caso.',
      countDecisions_one: '{{count}} punto de decisión',
      countDecisions_other: '{{count}} puntos de decisión',
      countObligations_one: '{{count}} obligación',
      countObligations_other: '{{count}} obligaciones',
      familyOther: '{{count}} otras',
      provenance:
        "Los nombres y enunciados de las reglas están traducidos de la tabla inglesa del motor. El código junto a cada elemento (IR-01, CDP-02) es la referencia que no cambia de un idioma a otro, y el nombre en inglés se mantiene al lado.",
      noTensions:
        "Para estas respuestas no ha surgido ningún punto de decisión crítico entre los métodos. Las obligaciones enumeradas abajo se aplican igualmente.",
      allClear:
        'Ninguna obligación metodológica se aplica a estas respuestas y no ha surgido ningún punto de decisión crítico. Siguiente paso: abre el Data Collection File.',
      ctaHint: 'El Data Collection File está calibrado en esta configuración: solo pide lo que tu caso necesita.',
      glossary: 'Tres tipos de elementos, con el mismo nombre en todas partes: las obligaciones son prácticas que tus respuestas activan; las prácticas estándar se piden a todo estudio y figuran en el Data Collection File; los puntos de decisión son tensiones entre los métodos, cada uno con la convención que propone la herramienta.',
    },
    actionKind: {
      block: 'Bloqueante',
      obligation: 'Por documentar',
      decision: 'Por decidir',
      decisionResolved: 'Convención propuesta por la herramienta: confírmala o justifica otra elección',
    },
    severity: {
      HIGH: 'Alta',
      MEDIUM: 'Media',
      LOW: 'Baja',
    },
    action: {
      appliesToCase: "Se aplica a este caso.",
      resolution: "Cómo se resuelve",
      why: 'Por qué te afecta',
      todo: 'Qué documentar',
    },
    technical: {
      title: 'Detalle técnico (resultado del motor)',
      lead: 'Todo lo que la pipeline ha producido, para revisión y trazabilidad.',
    },
    title: 'Tu resultado',
    summary: {
      ilcdSituation: 'Situación ILCD',
      lccType: 'Tipo LCC',
      slca: 'S-LCA',
      activatedNodes: 'Nodos activados',
      l1Blocks: 'BLOCK L1 disparados',
      obligations: 'Obligaciones a documentar',
      l3Cdps: 'CDPs L3 aflorados',
      extended: '(extendido)',
    },
    blocked: {
      title: 'Pipeline bloqueada en L1',
      desc: 'El motor se detuvo en L1. No se ejecutó lógica de activación, L2 ni L3. Resuelve la(s) restricción(es) bloqueante(s) abajo y vuelve a ejecutar:',
    },
    toggleShow: 'Mostrar razonamiento',
    toggleHide: 'Ocultar razonamiento',
    rawJson: 'Respuesta JSON cruda',
    actions: {
      adjust: 'Ajustar respuestas',
      startFresh: "Iniciar una nueva evaluación",
      downloadJson: 'Descargar caso (.json)',
      downloadReport: "Descargar el informe Word (.docx)",
      downloadingReport: 'Generando informe…',
      reportError: 'Generación del informe fallida',
      runScenarios: 'Ejecutar escenarios',
      runningScenarios: 'Ejecutando escenarios…',
    },
    noResult: { title: 'Aún sin resultado', desc: 'Envía un cuestionario para ver aquí el resultado del motor.', cta: 'Abrir cuestionario' },
    error: { title: 'Error de pipeline', back: 'Volver al cuestionario' },
    saveHint: 'Para conservar el caso en el servidor hace falta una cuenta gratuita; sin ella, se queda solo en este navegador.',
    scenariosBox: 'Escenarios alternativos definidos: {{count}}. Compáralos con el caso:',
  },

  scenariosResult: {
    title: 'Comparación de escenarios',
    flowQ5Row: 'Quién paga a quién: {{flow}}',
    networkTitle: 'La red',
    networkSame: 'La misma red que el caso.',
    networkNone: 'Este escenario usa la red del caso: dibuje una propia en el editor de red del Data Collection File para comparar adónde van los flujos.',
    networkActorAdded: 'Actor añadido: {{actor}}',
    networkActorRemoved: 'Actor quitado: {{actor}}',
    networkActorRenamed: '{{before}} ahora se llama {{after}}',
    networkFlowRerouted: '{{flow}}: {{fromBefore}} → {{toBefore}} pasa a {{fromAfter}} → {{toAfter}}',
    networkFlowDropped: '{{flow}} no tiene lugar en este escenario',
    networkFlowOnlyHere: '{{flow}}: {{from}} → {{to}}, solo en este escenario',
    networkValue: '{{flow}}, {{field}}: {{before}} → {{after}}',
    networkField_quantity_measured: 'cantidad medida',
    networkField_quantity_projected: 'cantidad prevista',
    networkField_unit: 'unidad',
    networkField_type: 'tipo',
    empty: 'Todavía no hay comparación de escenarios. En el cuestionario define uno o más escenarios alternativos y luego pulsa «Ejecutar escenarios» en la página de resultados.',
    description: "El caso y {{n}} escenario(s) alternativo(s), cada uno ejecutado por el motor. Las celdas que difieren del caso aparecen resaltadas.",
    backToResult: 'Volver al resultado único',
    columns: {
      scenario: 'Escenario',
      ilcd: 'ILCD',
      lccType: 'Tipo LCC',
      slca: 'S-LCA',
      activated: "Nodos metodológicos",
      blocks: "Bloqueos",
      obligations: 'Obligaciones a documentar',
      cdps: "Puntos de decisión",
    },
    baselineLabel: "El caso",
    diffSuffix: '(diff)',
    overridesPlaceholder: "p. ej. {\"q2\": \"B\"} o {\"q3\": {\"env\": true, \"eco\": true}}",
    overridesParseError: "El JSON de {{id}} no se puede leer. Mientras no se corrija, la configuración no se puede calcular: el escenario se ejecutaría con sus cambios anteriores.",
    overridesNotAllowed: 'Un escenario cambia respuestas del cuestionario (las que aparecen en «Pregunta», quién paga a quién por flujo incluido): los flujos en sí y lo que escribe el motor no se cambian aquí. Para enviar un flujo a otro sitio, dibuje la red propia del escenario en el editor de red del Data Collection File.',
    failed: 'Este escenario no se pudo calcular, así que no hay nada que comparar: {{detail}}',
    whatChanges: "qué cambia respecto al caso",
    noChange: "Estas respuestas no cambian la configuración ni las obligaciones de este caso.",
    addedRules: "Obligaciones añadidas",
    removedRules: "Obligaciones quitadas",
    description_one: 'El caso y {{count}} escenario alternativo, cada uno ejecutado por el motor. Las celdas que difieren del caso están resaltadas.',
    description_other: 'El caso y {{count}} escenarios alternativos, cada uno ejecutado por el motor. Las celdas que difieren del caso están resaltadas.',
    answersTitle: "Respuestas que cambian",
    sameAnswers: "Las mismas respuestas que el caso.",
    configTitle: "Configuración y obligaciones",
    whyTitle: "Por qué",
    noChangeWhy: "Cada fila de la configuración depende de varias respuestas: la página del resultado indica, fila por fila, cuáles la deciden.",
    hints: {
      screening: "Sigue en la Situación A: una decisión con efectos estructurales lleva a la Situación B solo si el análisis del mercado está documentado. Para probar la Situación B, añada a este escenario «{{question}}» con la respuesta «{{yes}}».",
      screeningPlain: "La forma de plantear el estudio no cambia: una decisión que cambia cuánto produce un mercado cuenta como tal solo cuando el control del mercado está documentado. El analista puede añadir esa respuesta al escenario.",
      screeningNotAsked: "«{{question}}» solo cuenta cuando la decisión tiene efectos estructurales, así que aquí esta respuesta no cambia nada.",
      longStandingNotAsked: "«{{question}}» solo cuenta cuando los intercambios ya tienen lugar, y no en el informe de una sola empresa, así que aquí esta respuesta no cambia nada.",
      policyWithoutEco: "«{{question}}» solo cuenta con la dimensión económica (LCC): añádala también a este escenario para ver el efecto.",
      policyOneCompany: "En el informe de una sola empresa los costes se quedan a nivel de empresa sea cual sea la respuesta a «{{question}}» (una decisión de diseño de T4.6).",
      needsLcaOrLcc: "«{{question}}» solo cuenta con la dimensión ambiental o la económica, así que aquí esta respuesta no cambia nada.",
      marketOneCompany: "El informe de una sola empresa no tiene escenario de referencia, así que aquí el mercado de referencia no cambia nada.",
    },
    nodes: {
      lead: "Las prácticas detrás de la configuración, con su texto en inglés como en los entregables:",
      before: "En el caso:",
      added_one: "{{count}} práctica añadida",
      added_other: "{{count}} prácticas añadidas",
      removed_one: "{{count}} práctica quitada",
      removed_other: "{{count}} prácticas quitadas",
      changed_one: "{{count}} práctica redactada de otro modo",
      changed_other: "{{count}} prácticas redactadas de otro modo",
    },
  },

  reasoning: {
    activatedNodes: 'Nodos activados ({{count}})',
    pillarConfigs: 'Configuraciones por pillar',
    noPillarValues: 'No se han escrito valores de pillar.',
    l3Cdps: 'Critical Decision Points L3 ({{count}})',
    noCdps: 'No se han aflorado CDPs.',
    pillarKeys: '{{count}} claves',
    resolution: 'Resolución',
    filterPlaceholder: 'Filtrar por ID de nodo…',
    noMatch: 'Ningún nodo coincide con el filtro.',
    showingFiltered: '{{shown}} de {{total}} mostrados',
  },

  loading: { default: 'Ejecutando pipeline…' },

  shortcuts: {
    title: 'Atajos de teclado',
    closeHint: 'Pulsa {{esc}} o haz clic fuera para cerrar.',
    items: {
      help: 'Mostrar esta ayuda de atajos',
      run: 'Calcular la configuración',
      runContext: 'Cuestionario',
      toggleReasoning: 'Alternar panel de razonamiento',
      toggleReasoningContext: 'Resultado',
      print: 'Imprimir página de resultado',
      printContext: 'Resultado',
      esc: 'Cerrar este diálogo',
    },
  },

  preset: {
    title: "Cargar un ejemplo publicado",
    help: "Carga en el cuestionario las respuestas de un caso publicado, para ver qué deduce la herramienta de un estudio real.",
    loadButton: 'Cargar el ejemplo',
    rationaleToggle: '¿Por qué estas respuestas? (en inglés)',
    loaded: "Ejemplo cargado: {{name}}",
    examples: {
      sokka_2011: { label: "1. Sokka 2011, Kymenlaakso (FI, pasta y papel)", description: "Seis actores industriales, solo LCA ambiental, escenario de mejora RS3." },
      hashimoto_2010: { label: "2. Hashimoto 2010, Kawasaki (JP, cemento)", description: "Red de un parque ecoindustrial, con el escenario actual y escenarios futuros." },
      daddi_2017: { label: "3. Daddi 2017, curtidurías de Santa Croce (IT)", description: "Distrito de 6 municipios con la depuradora, reutilización del agua S3a/S3b." },
      paulu_2022: { label: "4. Paulu 2022, industria checa en conjunto (CZ, política)", description: "Evaluación de una política nacional, PEF de la UE y publicación académica." },
      arce_bastias_2023: { label: "5. Arce Bastias 2023, Mendoza (AR, plásticos)", description: "Red de 3 actores, ex post, tres métodos de asignación comparados." },
      wiktor_2018: { label: "6. Wiktor 2018, VA Syd Malmö (SE, aguas residuales)", description: "13 escenarios (1 de base y 12 alternativas de diseño)." },
      leiva_2025_escombreras: { label: "7a. Leiva 2025 Escombreras, optimización del KNO3 (ES)", description: "Intercambio en un solo emplazamiento entre QSr y sus vecinos, solo dimensión económica." },
      leiva_2025_frovi: { label: "7b. Leiva 2025 Frövi, papelera e invernadero (SE)", description: "Parque ecoindustrial con varios actores y WA3RM como facilitador, CCU con TRL 7-8." },
      danielsson_2018: { label: "8. Danielsson 2018, Kalundborg (DK, 8 miembros)", description: "La red de simbiosis industrial más conocida, informe público (Q4 = B)." },
      kerdlap_2024: { label: "9. Kerdlap 2022, agroalimentación urbana ficticia", description: "Red demostrativa de 5 actores en fase de diseño (doi:10.1007/s11367-022-02024-1)." },
      subramanian_2021: { label: "10. Subramanian 2021, The Plant Chicago (USA)", description: "Edificio con varias empresas inquilinas, LCSA completa (ENV+ECO+SOC)." },
      zhu_2013: { label: "11. Zhu 2013, intercambio genérico entre 2 empresas (NL)", description: "Fase de diseño, 19 escenarios." },
      briassoulis_2023: { label: "12. Briassoulis 2023, marco para los biopolímeros (UE)", description: "Marco de propuestas para todo un sector, LCSA completa y TEA." },
    },
  },

  toast: {
    region: 'Notificaciones',
    dismiss: 'Cerrar la notificación',
    pipelineCompleted: "Configuración lista",
    pipelineError: 'Error del motor: {{detail}}',
    scenariosCompleted: '{{n}} escenarios ejecutados',
    scenariosError: 'No se pudieron calcular los escenarios: {{detail}}',
  },

  language: {
    label: 'Idioma',
    en: 'English',
    it: 'Italiano',
    fr: 'Français',
    de: 'Deutsch',
    es: 'Español',
  },

  auth: {
    sessionExpired: "Tu sesión ha caducado: vuelve a iniciar sesión. El caso se queda en este navegador.",
    title: 'Iniciar sesión',
    subtitle: 'Hace falta una cuenta para guardar casos en el servidor y para compartirlos. Un caso guardado solo lo lee quien tiene su enlace, y solo después de que lo compartas.',
    tabLogin: 'Iniciar sesión',
    tabRegister: 'Crear cuenta',
    emailLabel: 'Email',
    passwordLabel: 'Contraseña',
    passwordHelp: 'Al menos 8 caracteres.',
    privacyLink: "Lee cómo se tratan tus datos",
    acceptTerms: "He leído la <privacy>política de privacidad</privacy> y acepto las <terms>condiciones de uso</terms>.",
    submitLogin: 'Iniciar sesión',
    submitRegister: 'Crear cuenta',
    submitting: 'Enviando…',
    skipLink: 'Continuar sin iniciar sesión',
    signIn: 'Iniciar sesión',
    logout: 'Cerrar sesión',
    errors: {
      registrationClosed: 'El registro está cerrado en esta instancia. Pide una cuenta al administrador.',
      emailTaken: 'Ya existe una cuenta con este email. Intenta iniciar sesión.',
      invalidCredentials: 'Email o contraseña incorrectos.',
      invalidEmail: 'Dirección de correo no válida: revisa la parte después de la @ (p. ej. nombre@empresa.es).',
      invalidInput: 'Revisa el correo y la contraseña (al menos 8 caracteres).',
      termsRequired: "Para crear una cuenta, marca la casilla con la que aceptas las condiciones de uso y la política de privacidad.",
    },
    termsGate: {
      title: "Condiciones de uso y política de privacidad",
      body: "Para seguir usando tu cuenta, lee la <privacy>política de privacidad</privacy> y las <terms>condiciones de uso</terms> y acéptalas. Tus casos guardados no cambian.",
      accept: "Acepto",
      accepting: "Guardando…",
      signOut: "Cerrar sesión",
      failed: "No se ha podido registrar tu aceptación. Inténtalo de nuevo.",
    },
    roles: {
      admin: 'administrador',
      analyst: 'cuenta',
    },
  },

  compliance: {
    status: {
      ok: "sí",
      no: "no declarado",
      pending: "pendiente",
      na: "no aplicable",
    },
  },
  stakeholder: {
    noCaseReader: "No hay ningún caso abierto: mira un caso de ejemplo para ver qué muestran estas vistas.",
    seeExample: "Ver un ejemplo",
    audience: {
      industry: {
        whatYouSee:
          "Lo que esta página te dice hoy: qué metodología seguirá la evaluación y, por tanto, qué datos se te pedirán. La petición en sí es el Data Collection File.",
      },
      community: {
        whatYouSee:
          "Lo que esta página te dice hoy: qué flujos intercambian las empresas y si este estudio examina o no los efectos sociales.",
      },
      authority: {
        whatYouSee:
          "Lo que esta página te dice hoy: cómo está planteada la evaluación, qué señales de conformidad declara el caso y cuán concentradas están las interacciones clave.",
        scope: "Cuán concentradas están las interacciones clave: {{scope}}",
      },
      'end-user': {
        whatYouSee:
          "Lo que esta página te dice hoy: qué materiales devuelve al uso esta simbiosis y si se examinan los efectos ambientales y sociales.",
        productCaveat:
          "Esta evaluación describe el intercambio entre las empresas, no el producto final que compras: la herramienta nunca pregunta cuál es el producto.",
      },
    },
    noVerdict: "No hay ningún caso abierto. Rellena el cuestionario o carga un caso guardado para ver esta vista.",
    notAssessed: {
      environmental: 'Este estudio no evalúa los impactos ambientales: la dimensión ambiental se desactivó al configurar el caso.',
      social: "Este estudio no evalúa impactos sociales: la dimensión social se desactivó al configurar el caso. Pide al analista que la active si los trabajadores o la comunidad local forman parte de la pregunta.",
      economic: "Este estudio no evalúa costes: la dimensión económica se desactivó al configurar el caso.",
    },
    flowsLine_one: "{{count}} flujo intercambiado: {{names}}.",
    flowsLine_other: "{{count}} flujos intercambiados: {{names}}.",
    navLink: 'Informe por público',
    title: 'Informe por público',
    subtitle:
      'El caso visto por cada público. Cambia de pestaña para ver la información adaptada a cada uno a lo largo de la cadena de valor de base biológica.',
    openButton: "Ver las vistas por público",
    backToResult: 'Volver al resultado',
    openDcf: 'Abrir Data Collection File',
    loadingScoring: 'Cargando datos de scoring…',
    tabs: {
      industry: 'Industria',
      community: 'Comunidad',
      authority: 'Autoridad local',
      'end-user': 'Usuario final',
    },
    framing: {
      industry:
        'Vista técnica de la configuración metodológica. Las cifras (emisiones, costes) no se producen aquí: quien realiza el estudio las calcula a partir del Data Collection File; esta versión de la herramienta aún no permite cargarlas en el caso.',
      community:
        'Cómo se estudiarán los efectos sobre la zona y sobre las personas cercanas a las plantas: transporte, aire, agua y suelo locales, lo que se esparce en los campos, si se escucha a los vecinos. Todavía no hay resultados.',
      authority:
        'Cómo se plantea la evaluación: costes, bienes compartidos, escenario de referencia, afirmaciones públicas, horizonte, efectos sociales.',
      'end-user':
        'De qué trata este caso y qué se evaluará. Todavía no hay resultados.',
    },
    verdictTitle: 'Configuración metodológica',
    configTitle: 'Qué está preparado para mirar este estudio',
    labels: {
      ilcd: 'Situación ILCD',
      lcc: 'Tipo LCC',
      slca: 'Activación S-LCA',
    },
    scoringTitle: 'Resultados',
    scoringPendingBody:
      'Esta herramienta no calcula las cifras ambientales, de costes o sociales. Las calcula fuera de la herramienta quien realiza el estudio; esta versión aún no tiene una página para cargarlas en el caso.',
    scoringEmpty: 'No hay indicadores relevantes para este público.',
    indicatorPending: 'pendiente',
    engineDetailsTitle: 'Lo que el analista documentará para ti',
    obligations_one: "{{count}} obligación por documentar",
    obligations_other: "{{count}} obligaciones por documentar",
    cdpFlagsCount_one: '{{count}} punto de decisión que el analista debe resolver',
    cdpFlagsCount_other: '{{count}} puntos de decisión que el analista debe resolver',
    complianceTitle: 'Señales de cumplimiento',
  },

  aggregate: {
    navLink: "Panel de casos",
    title: "Panel de los casos guardados",
    subtitle: "Cómo se reparten los casos guardados en esta herramienta entre situaciones, tipos de cálculo de costes, sectores y concentración de las interacciones. Cuenta todos los casos guardados, compartidos o no, de todos los países; las páginas por país de más abajo cuentan solo los casos compartidos.",
    openButton: "Abrir el panel de casos",
    backToCases: 'Volver a los casos',
    loading: 'Cargando datos agregados…',
    errorTitle: 'Carga de datos agregados fallida',
    errorNoData: 'El servidor no devolvió datos.',
    totalLabel: 'Total de casos guardados',
    noData: '(sin datos)',
    tableKey: 'Valor',
    tableCount: 'Cantidad',
    breakdownTitle: {
      byLccType: 'Por tipo de cálculo de costes',
      bySector: 'Por sector',
      byScope: 'Por concentración de las interacciones',
      byIlcd: 'Por situación ILCD',
    },
    mostCommon: 'El más frecuente',
    mostCommonGiven: "El más frecuente, sin los casos que no lo indican",
    noneTop: "Ningún caso lo indica",
    noneKey: "sin respuesta",
    noCosting: "sin cálculo de costes",
    noLca: "sin evaluación ambiental (solo costes)",
    noSector: "ningún sector indicado",
    noneLine_one: "{{count}} caso no contado arriba: {{label}}.",
    noneLine_other: "{{count}} casos no contados arriba: {{label}}.",
    hint: {
      byIlcd: "Cómo se modela la evaluación ambiental: A, una decisión cuyos efectos se quedan en las plantas; B, una decisión que cambia lo que produce un mercado; C1, documentar una red existente; C2, el informe de una sola empresa sin créditos por sus intercambios.",
      byLccType: "Qué vistas de los costes combina el estudio: el LCC convencional (C-LCC, los flujos de caja de cada empresa), el LCC ambiental (E-LCC, la cadena de valor dentro del límite de la LCA) y el LCC social (S-LCC, los costes para la sociedad).",
      bySector: "El sector del caso y el de cada flujo intercambiado. Un caso cuenta una vez por cada sector que nombra, así que la suma puede superar el número de casos.",
      byScope: "Dónde tienen lugar las interacciones clave entre las empresas: en un emplazamiento, en una región o entre regiones.",
    },
    countries: {
      title: "Páginas por país",
      lead: "Cada país tiene una página pública con los casos compartidos que tienen al menos una empresa allí. Un caso aparece en ella cuando su autor lo ha compartido y ha dibujado su red en el Data Collection File, con el país de cada empresa.",
      empty: "Ningún caso compartido tiene todavía una empresa con país indicado, así que ninguna página por país lista casos.",
      link_one: "{{country}}: {{count}} caso",
      link_other: "{{country}}: {{count}} casos",
    },
  },

  obligations: {
    empty: "Nada que documentar para este caso.",
    lead:
      "{{total}} elementos por documentar en este caso: las {{rules}} obligaciones activadas por tus respuestas (las contadas en la página de resultado) y {{mandates}} prácticas que el método pide a todo estudio como este. Cada uno es un compromiso que documentar en el informe LCSA.",
    because: "Se aplica porque:",
    notApplicable: "Aquí no se aplica, porque ese método está desactivado en Q3: {{fields}}.",
    origin: {
      mandate: 'Exigido por el método',
      rule: 'Exigido entre los métodos',
    },
  },
  dcf: {
    viewer: {
      notActive: "Esta sección no está activa para este caso.",
      nodeId: "Código",
      method: "Método",
      statement: "Enunciado (texto de los entregables, en inglés)",
      seeAbove: "Ver el diagrama de arriba.",
      fieldsCount_one: "({{count}} campo)",
      fieldsCount_other: "({{count}} campos)",
      colField: "Dato",
      colRequired: "Obligatorio",
      colValues: "Valores posibles",
      colWhy: "Por qué se pide",
      always: "siempre",
      whoCompanies: 'Lo rellena el personal de las empresas',
      whoAnalyst: 'Lo decide el analista que realiza el estudio',
      whoBoth: 'Las empresas responden, decide el analista que realiza el estudio',
      forAnalyst: 'para el analista',
    },
    diagram: { whoGives: "¿Quién lo cede?\n({{flow}})", whoReceives: "¿Quién lo recibe?\n({{flow}})" },
    noCase: { title: 'Aún no hay caso', desc: 'El Data Collection File se construye a partir de tu evaluación: responde primero el cuestionario (o abre un caso guardado) y vuelve aquí.', cta: 'Abrir el cuestionario' },
    derivedField: "rellenado por el motor",
    obligationsTitle: "Decisiones metodológicas por documentar",
    navLink: 'Recolección de datos',
    title: 'Data Collection File',
    subtitle:
      'Calibrado sobre la configuración derivada. Descarga el Excel para recoger, con los socios, los datos sobre los intercambios y sobre la referencia de cada actor; el inventario de procesos de cada planta se recoge aparte.',
    loading: 'Componiendo el Data Collection File…',
    errorTitle: 'Generación del Data Collection File fallida',
    errorNoPayload: 'El servidor no devolvió un payload.',
    backToResult: 'Volver al resultado',
    networkTitle: 'Diagrama de red',
    downloadXlsx: 'Descargar Excel (.xlsx)',
    downloadingXlsx: 'Preparando Excel…',
    downloadDocx: 'Descargar documento (.docx)',
    downloadingDocx: 'Preparando documento…',
    downloadError: 'Descarga fallida',
    footerNote:
      'El Data Collection File describe los intercambios, no los procesos: rellena las filas vacías sin conexión (o repártelas entre los socios) y devuelve el archivo al analista que dirige el estudio, que recoge los inventarios de las plantas con el software de LCA y de costes.',
    openButton: 'Abrir Data Collection File',
    tabOverview: 'Resumen',
    tabNetworkBuilder: 'Editor de red',
    socialDeferred: 'El inventario social no se recoge en este archivo: sigue la D4.3 con sus propios instrumentos (cuestionarios, entrevistas por grupo de partes interesadas).',
    guidedIntro: 'Aquí ves las preguntas que el archivo Excel hará a las empresas. No tienes que rellenarlas ahora: descarga el archivo y pásalo a quien deba rellenarlo.',
    unsavedCase: 'La red que dibujas entra en los archivos, pero por ahora solo se conserva en este navegador: guarda el caso (hace falta una cuenta) para conservarla en el servidor.',
    unsavedNetwork: 'La red tiene cambios sin guardar: guarda la red para incluirlos en los archivos.',
    filesNote: 'Excel: el libro que rellenan las empresas (se abre con Excel o LibreOffice, mejor en un ordenador). Word: el documento que lo acompaña y lo explica.',
    saveBeforeDownloadFailed: "No se ha podido guardar la red, así que los archivos no se han creado: contendrían la red anterior. Abre el editor de la red, corrige lo que indica y descarga de nuevo.",
    sending: {
      title: "Antes de enviar los archivos",
      intro: "Lo que escribas aquí va en la portada y en las instrucciones del Excel y del Word, para que las empresas sepan para cuándo y a quién enviar sus datos.",
      returnBy: "Devolver antes del",
      contact: "Quién recibe los archivos rellenados",
      contactPlaceholder: "Nombre y correo electrónico",
      contactHint: "La persona que realiza el estudio: las empresas envían sus datos a esta dirección, costes incluidos.",
      contactFallback: "Si lo dejas vacío, los archivos usan el contacto del informe compartido: {{contact}}. Cámbialo si esa persona no realiza el estudio.",
      version: "Versión",
      noDate: "Sin fecha, los archivos no dan un plazo.",
      noContact: "Sin contacto, los archivos dicen que se devuelvan los datos a quien los envió.",
    },
    savedDiverged: 'Estos archivos siguen la versión guardada del caso. Guarda los cambios desde la página del resultado para descargar archivos iguales a esta página.',
    changes: 'Respecto a la versión guardada: {{removed}} decisiones que documentar ya no se aplican, {{added}} añadidas.',
    changesFieldsGone: 'Campos que ya no se piden: {{fields}}. Los valores introducidos se conservan pero no se exportan.',
    changesFieldsNew: 'Campos que ahora se piden: {{fields}}.',
    changesNone: "Las preguntas a las empresas son las mismas que en la versión guardada; las elecciones metodológicas escritas en los archivos siguen la versión guardada.",
    goSaveChanges: 'Ir al resultado para guardar los cambios',
  },

  flowControls: {
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    fitView: 'Ver toda la red',
    lock: 'Bloquear el diagrama',
    unlock: 'Desbloquear el diagrama',
  },
  networkDiagram: {
    counts: '{{actors}} actores · {{flows}} flujos',
    actors_one: '{{count}} actor',
    actors_other: '{{count}} actores',
    flows_one: '{{count}} flujo',
    flows_other: '{{count}} flujos',
    inactive: 'El diagrama de red no forma parte de la configuración de este caso.',
    placeholder:
      'Solo vista previa: esto es un marcador construido con los flujos declarados en el cuestionario. Dibuja la red real en la pestaña Editor de red y aparecerá aquí, en el Excel y en el informe.',
  },

  networkBuilder: {
    loadExample: 'Cargar ejemplo',
    exampleReplaceConfirm: "El ejemplo sustituye la red del lienzo. La red guardada para este caso se queda en el servidor hasta que pulses «Guardar red»: «{{button}}» la recupera. ¿Continuar?",
    whyAsked: 'Se pide porque:',
    hint: {
      step1: 'Añade un actor por cada participante en la simbiosis: una planta, una empresa de servicios públicos, un ayuntamiento.',
      step2: 'Haz clic en un flujo de la lista bajo el dibujo y arrastra desde el punto de abajo del actor que lo cede al punto de arriba del actor que lo recibe: esa flecha es una fila de la Matriz de flujos. Para mover una flecha ya dibujada, haz clic en ella y cambia el actor de origen o de destino en el panel lateral.',
      step3: 'Selecciona un nodo o una flecha y rellena sus campos en el panel lateral. Solo se muestran los campos que necesita tu configuración.',
      dismiss: 'Entendido',
    },
    empty: {
      title: 'Todavía no has dibujado nada',
      body: 'Añade tu primer actor, o carga un ejemplo con tres actores y dos flujos para ver cómo se monta una red.',
    },
    example: {
      producer: 'Planta productora',
      consumer: 'Planta receptora',
      facilitator: 'Gestor del parque industrial',
      flow: 'Flujo de ejemplo',
    },
    title: 'Editor de red',
    subtitle:
      'Dibuja la red de simbiosis: cada nodo es un actor, cada flecha una fila de la matriz de flujos. Lo que dibujes aquí es lo que llevarán el Excel y el informe.',
    addActor: 'Añadir actor',
    actor: 'Actor',
    noRole: 'rol sin definir',
    save: 'Guardar red',
    saving: 'Guardando…',
    synced: 'Guardada en el servidor',
    unsavedChanges: 'Cambios sin guardar',
    unsavedCase: 'Borrador local: guarda el caso para sincronizarlo',
    saveCaseFirst:
      'Este caso todavía no está guardado en el servidor: la red que dibujas solo se conserva en este navegador y los archivos que descargas la incluyen. Guarda el caso desde la página de resultado (hace falta una cuenta) para conservarla en el servidor.',
    missingRequired_one: '{{count}} campo obligatorio aún vacío',
    missingRequired_other: '{{count}} campos obligatorios aún vacíos',
    whichFlow: '¿Qué flujo es esta flecha?',
    allDrawn: 'Todos los flujos del cuestionario están dibujados. Para añadir uno, añádelo a la tabla de flujos del cuestionario y vuelve a calcular la configuración. Para mover una flecha ya dibujada, haz clic en ella y cambia el actor de origen o de destino en el panel lateral.',
    sameActor: 'Una flecha va de un actor a otro: el origen y el destino deben ser actores distintos.',
    armed: 'Próxima flecha: «{{name}}». Arrastra desde el punto de abajo del actor que lo cede al punto de arriba del actor que lo recibe, o elige los dos actores en el panel.',
    drawnTitle: 'Flujos dibujados',
    strayTitle: 'Fuera del cuestionario',
    strayHint: 'La configuración no cubre estos flujos. Añádelos a la tabla de flujos del cuestionario, o elimínalos.',
    fromQuestionnaire: 'El nombre y «quién paga a quién» se fijan en el cuestionario: cámbialos allí y vuelve a calcular la configuración.',
    notInQuestionnaire: 'Fuera del cuestionario: la configuración no cubre este flujo. Añádelo allí y elimina esta flecha.',
    reverse: 'Invertir el sentido',
    unwire: 'Quitar la flecha del dibujo',
    confirmRemoveFlow: '¿Eliminar «{{name}}» y los valores introducidos?',
    confirmRemoveActor: '¿Eliminar «{{name}}»?',
    confirmRemoveActorFlows_one: '¿Eliminar «{{name}}»? Su flecha vuelve a los flujos por dibujar, con sus valores.',
    confirmRemoveActorFlows_other: '¿Eliminar «{{name}}»? Sus {{count}} flechas vuelven a los flujos por dibujar, con sus valores.',
    panelActor: 'Actor',
    panelFlow: 'Flujo',
    scenarioPick: 'Red de',
    scenarioCase: 'El caso',
    scenarioOrphan: '{{id}} (ya no está en el cuestionario)',
    scenarioReadThrough: 'Este escenario usa la red del caso. Cambie algo (un actor, adónde va un flujo, una cantidad) para darle una red propia: la red del caso queda como está.',
    scenarioOwn: 'Este escenario tiene una red propia: los cambios aquí no tocan la del caso, y los del caso no se trasladan aquí. La clasificación y la sustitución pertenecen al caso. Quién paga a quién por un flujo se cambia en las respuestas del escenario (Quién paga a quién, por flujo).',
    scenarioDrop: 'Volver a la red del caso',
    scenarioDropConfirm: '¿Eliminar la red propia de este escenario? Usará de nuevo la red del caso.',
    arrange: 'Ordenar automáticamente',
    arrangeConfirm: '¿Ordenar el diagrama según la dirección de los flujos? Sustituye las posiciones que eligió a mano.',
    panelClassification: 'Clasificación y sustitución (decide el analista)',
    classificationNote: 'Pruebas jurídicas y económicas de este flujo y, si sustituye un producto, qué sustituye. Las mismas columnas están en el archivo Excel.',
    signInToSave: 'Inicia sesión con la cuenta que guardó este caso para guardar la red.',
    missingGoTo: 'Ir al primer campo obligatorio vacío',
    givesReceives: 'cede {{gives}} · recibe {{receives}}',
    selectHint: 'Selecciona un actor o un flujo para editar sus campos.',
    removeRow: 'Eliminar',
    unwiredTitle: 'Flujos aún no dibujados',
    unwiredHint: 'Estos flujos vienen del cuestionario. Haz clic en uno y conecta el actor que lo cede con el que lo recibe, o haz clic en él y elige los dos actores en el panel (así se hace desde el móvil).',
    roles: {
      partner: 'socio',
      producer: 'productor',
      consumer: 'usuario',
      facilitator: 'facilitador',
      regulator: 'regulador',
      intermediary: 'intermediario',
    },
    exampleReplaceConfirmLocal: "El ejemplo sustituye la red del lienzo. ¿Continuar?",
    discard: "Descartar los cambios sin guardar",
    discardConfirm: "¿Descartar los cambios sin guardar y recuperar la red guardada para este caso?",
    countryInvalid: "Usa el código ISO del país de dos letras, por ejemplo CZ.",
    countryBlocksSave: "Un país no es un código ISO de dos letras ({{actors}}): corrígelo para guardar la red.",
  },

  discard: {
    savedCase: "Los cambios en «{{name}}» todavía sin guardar se perderán; la copia guardada se queda en Mis casos.",
    notSaved: "Aquello en lo que trabajas no está guardado y se perderá: las respuestas, y la red si la dibujaste. Para conservarlo, guarda antes el caso desde la página de resultados.",
    newAssessment: {
      lead: "¿Iniciar una nueva evaluación?",
      button: "Iniciar una nueva evaluación",
    },
    signOut: {
      lead: "Al cerrar sesión se vacían el caso y la red de este navegador, para que la próxima persona no los encuentre.",
      button: "Cerrar sesión",
    },
    loadCase: {
      lead: "Abrir este caso sustituye las respuestas en las que estás trabajando.",
      button: "Abrir el caso",
    },
    loadExample: {
      lead: "Cargar este ejemplo sustituye las respuestas en las que estás trabajando.",
      button: "Cargar el ejemplo",
    },
  },

  notFound: {
    title: "Página no encontrada",
    body: "Esta página no existe: puede que el enlace esté incompleto o caducado.",
    home: "Ir al inicio",
    cases: "Mis casos",
  },

  cases: {
    signInToSave: 'Guardar un caso en el servidor requiere una cuenta. Inicia sesión o regístrate aquí; tu borrador se queda en este navegador. Un caso guardado solo es público si lo compartes.',
    signInToList: "Tus casos guardados aparecen aquí cuando inicias sesión. Los informes compartidos se abren desde el enlace que recibiste.",
    publicLink: "Enlace público",
    navLink: 'Mis casos',
    title: 'Mis casos',
    intro: 'Casos guardados en el servidor. «Abrir» muestra el caso (su resultado, si ya está calculado); «Ajustar respuestas» abre su cuestionario, y «Guardar cambios» en el resultado guarda lo que cambie. Eliminar borra un caso para siempre.',
    empty: "Todavía no hay casos guardados. Guarda uno desde la página de resultados.",
    columns: {
      name: 'Nombre',
      situation: 'Situación ILCD',
      updated: 'Actualizado',
    },
    loadButton: 'Abrir',
    editButton: 'Ajustar respuestas',
    deleteButton: 'Eliminar',
    confirmDelete: "¿Eliminar «{{name}}» de Mis casos? No se puede deshacer.",
    saveButton: 'Guardar caso',
    saveAsButton: 'Guardar como nuevo…',
    saveTitle: 'Guardar caso',
    namePlaceholder: 'Nombre de mi caso',
    saveDialog: 'Guardar el caso actual en el servidor. Elige un nombre para identificarlo después.',
    saving: 'Guardando…',
    saveError: 'No se pudo guardar: {{detail}}',
    saveSuccess: 'Guardado como "{{name}}"',
    loadError: 'No se pudo cargar: {{detail}}',
    deleteError: 'No se pudo eliminar: {{detail}}',
    saveFirstButton: 'Guardar el caso…',
    saveChanges: 'Guardar cambios',
    saveChangesConfirm: '¿Sobrescribir el caso guardado «{{name}}» con esta configuración? La red dibujada se mantiene.',
    saveChangesSuccess: 'Cambios guardados en «{{name}}»',
    saveChangesForbidden: 'Solo puedes actualizar tus propios casos: guárdalo como un caso nuevo.',
    saveAsDialog: 'Guardar como caso nuevo. La red dibujada para «{{name}}» se copia con él. Elige un nombre para el caso nuevo.',
    networkNotCopied: 'El caso está guardado, pero la red no se pudo copiar: abre el Data Collection File y guarda la red.',
    sharedYes: 'Compartido: enlace público activo',
    sharedNo: 'Privado',
    confirmDeleteShared: "El enlace público compartido para este caso dejará de funcionar.",
    confirmDeleteOpen: "Es el caso abierto ahora: sus respuestas se quedan en este navegador como un caso todavía sin guardar.",
    deletedOpen: "El caso «{{name}}» se ha eliminado de Mis casos. Sus respuestas siguen en este navegador: guárdalas de nuevo con «{{button}}» para seguir trabajando en ellas.",
  },

  // Terms of use (TermsPage): a draft for legal review, like `privacy`. TERMS_VERSION in
  // backend/app/auth/terms.py is the date in `updated`; a backend test keeps them equal.
  terms: {
    "title": "Terms of use",
    "draft": "DRAFT for legal review, not yet the terms of use of record. Items in [square brackets] are for the controller of this deployment to complete.",
    "updated": "Version: draft, 2026-12-03.",
    "languageNote": "Borrador en revisión jurídica, todavía sin validez definitiva. Por ahora esta página solo está disponible en inglés.",
    "sections": [
      {
        "id": "controller",
        "title": "1. Who operates the tool",
        "paragraphs": [
          "[PLACEHOLDER: the SYMBA partner that operates this subdomain and answers for it: name, address, contact. It is the same controller as in the privacy notice. To be completed by the owner.]",
          "These terms cover this tool. They do not cover the project website https://www.symbaproject.eu/."
        ],
        "items": []
      },
      {
        "id": "what",
        "title": "2. What the tool is, and what it is not",
        "paragraphs": [
          "The tool helps practitioners configure the methodology of life-cycle studies of industrial symbioses (LCA, LCC and S-LCA) and prepare the data collection file and the reports that go with them. It was made in the Horizon Europe project SYMBA (Grant Agreement 101135562, task T4.6).",
          "It does not compute environmental, cost or social results. It tells you how a study should be set up and which data to collect; the figures come from the people and the software that carry the study out.",
          "What the tool shows (the configuration, the notes, the obligations, the reports) follows the methodology of the SYMBA deliverables and is provided as it is. There is no warranty that it is correct, complete or fit for a particular purpose, and the decisions you take or publish on the basis of it are yours. It is not legal, financial or investment advice.",
          "As in the footer of every page: views and opinions expressed are those of the author(s) only and do not necessarily reflect those of the European Union or of the European Research Executive Agency, which cannot be held responsible for them."
        ],
        "items": []
      },
      {
        "id": "account",
        "title": "3. Your account",
        "paragraphs": [],
        "items": [
          "An account is for one person. Do not share it, and do not create accounts for other people.",
          "Keep your password private. What is done with your account is taken to be done by you; if you think someone else is using it, write to [PLACEHOLDER: contact].",
          "Give an email address that is yours and that you can read, and keep it accurate: it is the only way to reach you.",
          "Registration can be closed or limited by the operator of the deployment."
        ]
      },
      {
        "id": "content",
        "title": "4. What you enter",
        "paragraphs": [
          "You are responsible for what you enter and save: answers, names of flows and of actors, costs, notes, and the files you load."
        ],
        "items": [
          "Do not enter personal data of third parties.",
          "Do not enter information you are not allowed to share. Company data such as costs, quantities and prices may be confidential: enter them only if you may, bearing in mind who can see them (next section).",
          "Do not use the tool to publish content you have no right to publish, to reach other people's accounts or cases, or to overload or disturb the service."
        ]
      },
      {
        "id": "visibility",
        "title": "5. Who can see what you save",
        "paragraphs": [],
        "items": [
          "A case you save is private to you and to the administrator of this deployment, who can read and change every case.",
          "A report becomes public only when you turn sharing on in the Share dialog. From then on anyone who has the link can read it, until you turn sharing off.",
          "If you fill in \"Prepared by\" and \"Contact for this case\", the name and the contact you write are published on the shared report. Leave them empty to publish neither.",
          "Work that you do not save stays in your browser. The privacy notice says what else is kept, where and for how long."
        ]
      },
      {
        "id": "suspension",
        "title": "6. Closing or suspending an account",
        "paragraphs": [
          "The operator can suspend or close an account, and take down a shared report, when the service is misused: to break the law, to harm other people or the service, or against these terms. The operator will try to tell you at the email address of the account, unless that is not possible or not allowed.",
          "[PLACEHOLDER: notice and appeal, availability of the service, and what happens to saved data when the SYMBA project ends. To be completed by the controller.]"
        ],
        "items": []
      },
      {
        "id": "deletion",
        "title": "7. Deleting your account",
        "paragraphs": [
          "You can delete your account at any time from \"My account\". The privacy notice says what is deleted and what is kept."
        ],
        "items": []
      },
      {
        "id": "changes",
        "title": "8. Changes to these terms",
        "paragraphs": [
          "These terms carry a version date. When they change, the version changes: the next time you open the tool you are asked to read the new version and accept it before you go on. If you do not accept, you can sign out or delete your account."
        ],
        "items": []
      },
      {
        "id": "law",
        "title": "9. Applicable law",
        "paragraphs": [
          "[PLACEHOLDER: applicable law and competent courts. To be completed by the controller.]"
        ],
        "items": []
      }
    ]
  },
}

export default es
