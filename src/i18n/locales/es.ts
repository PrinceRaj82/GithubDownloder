import type { Messages } from "./en";

const es: Messages = {
  languageName: "Español",

  blog: {
    nav: "Blog",
    indexMetaTitle: "Guías para descargar de GitHub | GitHub Folder Downloader",
    indexMetaDescription:
      "Guías paso a paso para descargar repositorios, archivos y carpetas de GitHub, con o sin Git. Instrucciones claras para principiantes y desarrolladores.",
    indexTitle: "Blog",
    indexSubtitle: "Guías paso a paso para descargar repositorios, archivos y carpetas de GitHub.",
    breadcrumb: "Ruta de navegación",
    toc: "En esta página",
    published: (date) => `Publicado el ${date}`,
    updated: (date) => `Actualizado el ${date}`,
    minRead: (n) => `${n} min de lectura`,
    by: "Por",
    faqTitle: "Preguntas frecuentes",
    related: "Guías relacionadas",
    readMore: "Leer guía",
    allArticles: "Todos los artículos",
    moreGuides: "Más guías",
    linkRepo: "Cómo descargar un repositorio de GitHub",
    linkFileFolder: "Cómo descargar un solo archivo o carpeta de GitHub",
    linkMeaning: "Qué significa GitHub: significado y siglas",
  },

  nav: {
    home: "Inicio",
    about: "Acerca de",
    guide: "Guía",
    github: "GitHub",
    createdBy: "Creado por Rajkumar Prince",
    visitCreator: "Visitar el sitio web del creador",
    toggleTheme: "Cambiar tema",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
    changeLanguage: "Cambiar idioma",
    contact: "Contacto",
  },

  footer: {
    rights: (year) => `© ${year} GitHub Folder Downloader. Todos los derechos reservados.`,
    createdBy: "Creado por",
    legalNav: "Legal",
    privacy: "Política de privacidad",
    terms: "Términos del servicio",
    disclaimer: "Aviso legal",
  },

  home: {
    metaTitle: "GitHub Folder Downloader - Descarga repositorios de GitHub sin Git",
    metaDescription:
      "Descarga repositorios, archivos y carpetas de GitHub sin Git. Gratis, rápido y seguro.",
    heroAria: "Sección principal con el descargador de GitHub",
    heroTitle: "Descarga código de GitHub con facilidad",
    heroSubtitle:
      "Descarga fácilmente cualquier repositorio, carpeta o archivo público de GitHub sin usar Git ni la línea de comandos. Ideal para desarrolladores, estudiantes y entusiastas del código.",
    mainActions: "Acciones principales",
    getStarted: "Comenzar",
    getStartedAria: "Empieza a descargar repositorios de GitHub",
    learnHow: "Cómo funciona",
    learnHowAria: "Descubre cómo funciona GitHub Folder Downloader",
    keyFeatures: "Características principales",
    noAuth: "No requiere autenticación",
    freeOpenSource: "100% gratis y de código abierto",
    recentTitle: "Descargas recientes",
    recentSubtitle:
      "Tu historial de descargas se guarda localmente para un acceso fácil",
    badge: "Simple y potente",
    featuresTitle: "Todo lo que necesitas para explorar repositorios de GitHub",
    featuresSubtitle:
      "GitHub Folder Downloader facilita explorar y descargar código de GitHub sin conocimientos técnicos ni herramientas especiales. Ideal para desarrolladores, estudiantes y cualquiera que trabaje con código.",
    featureList: "Lista de características",
    repoTitle: "Descarga de repositorios",
    repoDesc:
      "Descarga repositorios completos con un solo clic. Ideal para explorar código y aprender.",
    folderTitle: "Descarga de carpetas",
    folderDesc:
      "Descarga carpetas específicas como archivos ZIP. Obtén solo lo que necesitas de proyectos grandes.",
    fileTitle: "Descarga de archivos",
    fileDesc:
      "Descarga archivos individuales directamente en tu dispositivo. No necesitas clonar repositorios completos.",
    historyTitle: "Historial de descargas",
    historyDesc:
      "Lleva un registro de tus descargas recientes. Nunca pierdas de vista los repositorios útiles.",
    faqTitle: "Preguntas frecuentes",
    faqSubtitle:
      "Preguntas comunes sobre el uso de GitHub Folder Downloader para descargar de GitHub",
  },

  faq: [
    {
      question: "¿Puedo descargar un repositorio completo de GitHub?",
      answer:
        "Sí, puedes descargar cualquier repositorio público de GitHub como archivo ZIP. Solo introduce la URL del repositorio en el cuadro de búsqueda y haz clic en el botón de descarga.",
    },
    {
      question: "¿Es posible descargar una carpeta específica de un repositorio?",
      answer:
        "¡Por supuesto! GitHub Folder Downloader te permite navegar por los repositorios y descargar carpetas específicas. Después de buscar un repositorio, puedes explorar su contenido y descargar cualquier carpeta que necesites.",
    },
    {
      question: "¿Puedo descargar archivos individuales?",
      answer:
        "Sí, puedes descargar archivos individuales de cualquier repositorio público de GitHub. Navega hasta el archivo que quieras y usa el botón de descarga para guardarlo en tu dispositivo.",
    },
    {
      question: "¿Necesito una cuenta de GitHub para usar GitHub Folder Downloader?",
      answer:
        "No, GitHub Folder Downloader funciona sin que tengas una cuenta de GitHub ni inicies sesión. Puedes descargar libremente repositorios, carpetas y archivos públicos de forma anónima.",
    },
    {
      question: "¿Hay límites de uso al utilizar GitHub Folder Downloader?",
      answer:
        "GitHub Folder Downloader usa la API de GitHub, que tiene límites de solicitudes para usuarios anónimos. Si encuentras alguna limitación, inténtalo más tarde o considera iniciar sesión con tu cuenta de GitHub para obtener límites más altos.",
    },
    {
      question: "¿Funciona GitHub Folder Downloader con repositorios privados?",
      answer:
        "GitHub Folder Downloader solo puede acceder a repositorios públicos. Los repositorios privados requieren autenticación y permisos específicos que actualmente esta herramienta no admite.",
    },
  ],

  about: {
    metaTitle: "Acerca de | GitHub Folder Downloader",
    metaDescription: "Conoce más sobre GitHub Folder Downloader y nuestra misión.",
    title: "Acerca de GitHub Folder Downloader",
    subtitle:
      "Una herramienta sencilla para descargar repositorios, carpetas y archivos de GitHub sin Git",
    whatTitle: "¿Qué es GitHub Folder Downloader?",
    whatDesc: "Tu solución integral para descargar contenido de GitHub fácilmente",
    whatP1:
      "GitHub Folder Downloader es una herramienta ligera, solo de frontend, diseñada para facilitar a todos la descarga de contenido de GitHub. Ya sea que necesites un repositorio completo, una carpeta específica o un solo archivo, GitHub Folder Downloader simplifica el proceso sin requerir autenticación ni configuraciones complejas.",
    whatP2:
      "Creado con la simplicidad en mente, GitHub Folder Downloader ofrece una interfaz intuitiva que funciona en todos los dispositivos. Solo pega una URL de GitHub, navega por la estructura del repositorio y descarga lo que necesites con un solo clic.",
    quickActions: "Acciones rápidas",
    tryNow: "Pruébalo ahora",
    tryNowAria: "Prueba GitHub Folder Downloader ahora",
    viewGuide: "Ver guía",
    viewGuideAria: "Ver la guía de usuario",
    keyFeatures: "Características principales",
    repoTitle: "Descarga de repositorios",
    repoDesc:
      "Descarga repositorios completos con un solo clic. Ideal para empezar nuevos proyectos o estudiar bases de código.",
    folderTitle: "Descarga de carpetas",
    folderDesc:
      "¿Solo te interesan partes específicas de un proyecto? Navega a cualquier carpeta y descarga solo lo que necesitas, comprimido en un práctico archivo zip.",
    fileTitle: "Descarga de archivos",
    fileDesc:
      "¿Necesitas solo un archivo? GitHub Folder Downloader facilita la descarga de archivos individuales sin tener que clonar todo el repositorio.",
    howTitle: "Cómo funciona",
    howP1:
      "GitHub Folder Downloader usa la API REST de GitHub para obtener la información y el contenido de los repositorios. Funciona completamente en el frontend, en tu navegador, sin necesidad de un servidor backend. Esto lo hace rápido, seguro y fácil de usar.",
    howP2:
      "Para repositorios y carpetas grandes, GitHub Folder Downloader aprovecha la función nativa de descarga zip de GitHub. Para archivos individuales y carpetas pequeñas, obtiene y empaqueta el contenido bajo demanda usando JSZip.",
    howP3:
      "Tus descargas recientes se guardan localmente en tu navegador mediante localStorage, para que puedas acceder a tus repositorios más usados sin tener que buscarlos de nuevo.",
    readGuide: "Leer la guía completa",
    whyTitle: "¿Por qué usar GitHub Folder Downloader?",
    noGitTitle: "No requiere Git",
    noGitDesc: "Descarga repositorios sin instalar Git ni aprender sus comandos",
    selectiveTitle: "Descargas selectivas",
    selectiveDesc: "Descarga solo las partes del repositorio que realmente necesitas",
    noAuthTitle: "Sin autenticación",
    noAuthDesc: "Accede a repositorios públicos sin crear una cuenta de GitHub",
    mobileTitle: "Apto para móviles",
    mobileDesc:
      "Descarga contenido de GitHub desde cualquier dispositivo, incluidos smartphones y tabletas",
    startNow: "Empieza a usar GitHub Folder Downloader ahora",
  },

  guide: {
    metaTitle: "Guía | GitHub Folder Downloader",
    metaDescription:
      "Guía paso a paso para usar GitHub Folder Downloader y descargar código de GitHub.",
    title: "Guía de usuario",
    subtitle: "Aprende a usar GitHub Folder Downloader de forma eficiente",
    gettingStarted: "Primeros pasos",
    step1Title: "Encuentra un repositorio de GitHub",
    step1Desc:
      "Empieza buscando el repositorio, carpeta o archivo de GitHub que quieras descargar. Necesitarás la URL de la barra de direcciones de tu navegador.",
    exampleUrls: "URLs de ejemplo",
    step2Title: "Introduce la URL",
    step2Desc:
      'Pega la URL en el campo de entrada de la página de inicio de GitHub Folder Downloader y haz clic en "Explorar".',
    explore: "Explorar",
    step2Note:
      "GitHub Folder Downloader detectará automáticamente si intentas acceder a un repositorio, carpeta o archivo y te mostrará el contenido adecuado.",
    step3Title: "Navega y descarga",
    step3Desc: "Una vez cargado el contenido del repositorio, puedes:",
    dlRepoTitle: "Descargar el repositorio completo",
    dlRepoDesc:
      'Usa el botón "Descargar repositorio completo" en la parte inferior de la página.',
    navTitle: "Navegar por las carpetas",
    navDesc:
      'Haz clic en los nombres o iconos de las carpetas para entrar en ellas. Usa las migas de pan o el botón "Subir al directorio superior" para volver.',
    dlFolderTitle: "Descargar una carpeta específica",
    dlFolderDesc:
      'Navega a la carpeta y usa el botón "Descargar este directorio". La carpeta se descargará como archivo ZIP.',
    dlFileTitle: "Descargar archivos individuales",
    dlFileDesc:
      "Haz clic en el icono de descarga junto a cualquier archivo para descargarlo directamente.",
    recentTitle: "Descargas recientes",
    recentDesc:
      "GitHub Folder Downloader guarda un registro de tus descargas recientes para que accedas fácilmente a los repositorios que ya descargaste.",
    accessTitle: "Acceder a las descargas recientes",
    accessDesc:
      "Tus descargas recientes se muestran en la página de inicio. Haz clic en cualquier elemento para ir directamente a ese repositorio, carpeta o archivo.",
    manageTitle: "Gestionar tu historial",
    manageDesc:
      "Puedes eliminar elementos individuales del historial o borrarlo por completo con los botones de la sección Descargas recientes.",
    tipsTitle: "Consejos y trucos",
    directTitle: "Acceso directo",
    directDesc:
      "Puedes pegar directamente URLs de carpetas o archivos de GitHub para ir directo a esa ubicación dentro de GitHub Folder Downloader.",
    darkTitle: "Modo oscuro",
    darkDesc:
      "Cambia entre el modo claro y oscuro con el botón de tema de la barra de navegación superior para reducir la fatiga visual.",
    mobileTitle: "Uso en móviles",
    mobileDesc:
      "GitHub Folder Downloader es totalmente adaptable y funciona en dispositivos móviles, para que descargues contenido de GitHub desde cualquier lugar.",
    rateTitle: "Límites de la API",
    rateDesc:
      "La API de GitHub tiene límites para solicitudes no autenticadas. Si encuentras errores, espera unos minutos antes de volver a intentarlo.",
  },

  notFound: {
    metaTitle: "404 - Página no encontrada | GitHub Folder Downloader",
    metaDescription: "La página que buscas no existe.",
    title: "Página no encontrada",
    desc: "Lo sentimos, no pudimos encontrar la página que buscas. Puede que se haya movido o eliminado.",
    home: "Volver al inicio",
    guide: "Ver guía",
  },

  explorer: {
    placeholder: "Introduce una URL de GitHub (p. ej., https://github.com/user/repo)",
    loading: "Cargando...",
    explore: "Explorar",
    backToSearch: "Volver a la búsqueda",
    noDescription: "Sin descripción disponible",
    stars: (n) => `${n} estrellas`,
    forks: (n) => `${n} forks`,
    watchers: (n) => `${n} observadores`,
    lastUpdated: (date) => `Última actualización: ${date}`,
    root: "Raíz",
    upToParent: "Subir al directorio superior",
    emptyDir: "Este directorio está vacío",
    downloadDirectory: "Descargar este directorio",
    downloadRepository: "Descargar repositorio completo",
    loadingFile: "Cargando el contenido del archivo...",
    videoUnsupported: "Tu navegador no admite la etiqueta de video.",
    audioUnsupported: "Tu navegador no admite la etiqueta de audio.",
    binaryFile: (kb) => `Archivo binario (${kb}KB)`,
    binaryNoPreview:
      "Este tipo de archivo no se puede previsualizar como texto. Haz clic en descargar para guardarlo.",
  },

  recent: {
    title: "Descargas recientes",
    empty: "No hay descargas recientes",
    emptyHint: "Tu historial de descargas aparecerá aquí",
    clearAll: "Borrar todo",
  },

  toast: {
    error: "Error",
    downloadError: "Error de descarga",
    navigationError: "Error de navegación",
    fileDownloaded: "Archivo descargado",
    directoryDownloaded: "Directorio descargado",
    downloadComplete: "Descarga completada",
    repoDownloadStarted: "Descarga del repositorio iniciada",
    successfullyDownloaded: (name) => `${name} se descargó correctamente`,
    downloading: (name) => `Descargando ${name}`,
  },

  legal: {
    lastUpdated: (date) => `Última actualización: ${date}`,
    englishOnly: "Este documento se ofrece en inglés. La versión en inglés es la versión oficial y legalmente vinculante.",
    privacyMeta: "Cómo GitHub Folder Downloader trata tus datos, las cookies y la publicidad (incluido Google AdSense).",
    termsMeta: "Los términos y condiciones para usar GitHub Folder Downloader.",
    disclaimerMeta: "Avisos importantes sobre GitHub Folder Downloader, el contenido de GitHub y la publicidad.",
  },

  contact: {
    metaTitle: "Contacto | GitHub Folder Downloader",
    metaDescription: "Ponte en contacto con el equipo de GitHub Folder Downloader para preguntas, comentarios, errores o solicitudes de privacidad.",
    title: "Contáctanos",
    subtitle: "¿Preguntas, comentarios, errores o solicitudes de privacidad? Nos encantaría saber de ti.",
    emailTitle: "Correo electrónico",
    emailDesc: "La forma más rápida de contactarnos. Solemos responder en 2–3 días hábiles.",
    formTitle: "Enviar un mensaje",
    formDesc: "Completa el formulario y se abrirá en tu aplicación de correo, listo para enviar.",
    name: "Tu nombre",
    email: "Tu correo electrónico",
    subject: "Asunto",
    message: "Mensaje",
    send: "Enviar mensaje",
    formNote: "GitHub Folder Downloader no guarda nada de lo que escribas aquí. El mensaje se envía desde tu propia aplicación de correo.",
    websiteTitle: "Sitio web del creador",
    websiteDesc: "También puedes contactar al creador, Rajkumar Prince, a través de su sitio web personal.",
    visitWebsite: "Visitar sitio web",
  },

  errors: {
    unknown: "Se produjo un error desconocido",
    noDownloadUrl: "No hay URL de descarga disponible para este archivo",
    invalidUrl: "URL de GitHub no válida",
    invalidFileUrl: "URL de archivo de GitHub no válida",
    fetchRepo: "No se pudo obtener el repositorio",
    fetchRepoData: "No se pudieron obtener los datos del repositorio",
    fetchContents: "No se pudo obtener el contenido",
    fetchFile: "No se pudo obtener el archivo",
    fetchFileData: "No se pudieron obtener los datos del archivo",
    fetchFileContent: "No se pudo obtener el contenido del archivo",
    fetchFolder: "No se pudo obtener el contenido de la carpeta",
    downloadFile: "No se pudo descargar el archivo",
    downloadFolder: "No se pudo descargar la carpeta",
    downloadDirectory: "No se pudo descargar el directorio",
    downloadRepository: "No se pudo descargar el repositorio",
    downloadItem: "No se pudo descargar el elemento",
    navigateFolder: "No se pudo navegar a la carpeta",
    navigateParent: "No se pudo navegar a la carpeta superior",
    loadFile: "No se pudo cargar el archivo",
    loadImage: "No se pudo cargar la vista previa de la imagen",
    loadVideo: "No se pudo cargar la vista previa del video",
    loadAudio: "No se pudo cargar la vista previa del audio",
  },
};

export default es;
