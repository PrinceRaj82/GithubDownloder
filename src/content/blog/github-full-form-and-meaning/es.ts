import type { PostContent } from "../types";

const post: PostContent = {
  title: "GitHub: significado y siglas. Qué es GitHub y para qué sirve",
  metaTitle: "¿Qué significa GitHub? Significado y siglas",
  description:
    "GitHub no tiene siglas oficiales: el nombre une Git y hub. Descubre qué significa GitHub, en qué se diferencia de Git, para qué sirve y de quién es.",
  excerpt:
    "GitHub no es un acrónimo. Te explicamos qué significa el nombre, de dónde viene la palabra Git, en qué se diferencia GitHub de Git y para qué se usa.",
  quickAnswer: {
    title: "Respuesta rápida",
    text: "GitHub no tiene un significado oficial como siglas. El nombre une Git, una herramienta de control de versiones, y hub, que en inglés significa centro o punto de encuentro. GitHub quiere decir \"un centro para Git\": un sitio web donde la gente guarda código en repositorios Git, lo comparte y trabaja en él en equipo.",
  },
  blocks: [
    {
      type: "p",
      text: "Mucha gente busca el significado de las siglas de GitHub como si fuera un acrónimo, igual que HTML o CPU. No lo es, y la historia real del nombre explica también qué hace GitHub.",
    },

    { type: "h2", id: "full-form", text: "¿GitHub tiene siglas o forma completa?" },
    { type: "p", text: "No. GitHub es una marca formada por dos palabras:" },
    {
      type: "table",
      head: ["Parte", "Significado"],
      rows: [
        ["Git", "Un sistema de control de versiones gratuito que registra cada cambio hecho en un conjunto de archivos. Linus Torvalds lo creó en 2005 para gestionar el código del núcleo Linux."],
        ["Hub", "Palabra inglesa para un lugar central donde se reúnen personas o cosas, como el hub de un aeropuerto."],
      ],
    },
    {
      type: "p",
      text: "Juntas, GitHub es un lugar central para proyectos que usan Git. Algunas webs de preguntas y listas para entrevistas dan desarrollos como \"Global Information Tracker Hub\". GitHub nunca los ha usado.",
    },

    { type: "h2", id: "git-name", text: "De dónde viene el nombre Git" },
    {
      type: "p",
      text: "Git tampoco es un acrónimo. En el argot británico, un \"git\" es una persona desagradable o tonta, y Torvalds bromeó con que pone a todos sus proyectos su propio nombre, empezando por Linux. El README original de Git enumera significados en broma según tu estado de ánimo. Si la herramienta te funciona, es un \"global information tracker\" (rastreador global de información). Si falla, el README propone una frase bastante más grosera. De esa broma sale el \"global information tracker\" que se ve por internet.",
    },

    { type: "h2", id: "meaning", text: "Qué es GitHub, en palabras sencillas" },
    {
      type: "p",
      text: "GitHub es un sitio web y servicio en la nube, en github.com, donde la gente guarda código y otros archivos en repositorios Git en línea. Un repositorio es la carpeta de un proyecto junto con todo su historial de cambios. Como está en internet, muchas personas pueden trabajar en el mismo proyecto desde lugares distintos, revisar los cambios de los demás y ver quién cambió qué, cuándo y por qué.",
    },
    {
      type: "p",
      text: "Una comparación útil es un Google Drive pensado para código: guarda cada versión y tiene herramientas para comentar y aprobar los cambios antes de incorporarlos.",
    },

    { type: "h2", id: "git-vs-github", text: "Git y GitHub: ¿en qué se diferencian?" },
    {
      type: "table",
      head: ["", "Git", "GitHub"],
      rows: [
        ["Qué es", "Un programa que instalas", "Un sitio web y servicio en la nube"],
        ["Dónde funciona", "En tu ordenador", "En internet, en github.com"],
        ["Creado por", "Linus Torvalds en 2005; hoy es un proyecto de código abierto", "GitHub, Inc. en 2008; hoy pertenece a Microsoft"],
        ["Precio", "Gratis y de código abierto", "Gratis para la mayoría, con planes de pago para equipos"],
        ["¿Necesita al otro?", "No", "Sí, está construido sobre Git"],
      ],
    },
    {
      type: "p",
      text: "Puedes usar Git sin tocar nunca GitHub. Y GitHub no es el único sitio donde alojar repositorios Git: GitLab y Bitbucket hacen lo mismo.",
    },

    { type: "h2", id: "uses", text: "¿Para qué sirve GitHub?" },
    {
      type: "ul",
      items: [
        "Guardar código en línea con todas sus versiones, para no perder nada si se estropea el portátil.",
        "Trabajar en equipo. Los desarrolladores proponen cambios en pull requests, y sus compañeros los revisan y aprueban antes de fusionarlos.",
        "Código abierto. Proyectos como Python, React o VS Code se desarrollan en público en GitHub, y cualquiera puede leer el código o proponer una corrección.",
        "Seguir errores e ideas con Issues y planificar el trabajo con Projects.",
        "Ejecutar pruebas y despliegues automáticos con GitHub Actions.",
        "Alojar webs sencillas gratis con GitHub Pages.",
        "Programar con sugerencias de IA mediante GitHub Copilot.",
        "Mostrar tu trabajo. Muchas empresas miran el perfil de GitHub de los candidatos.",
        "Descargar programas y código. Muchos programas de código abierto publican sus instaladores en GitHub, y puedes [descargar un repositorio completo](/blog/download-github-repository) o [un solo archivo o carpeta](/blog/download-file-or-folder-from-github) sin cuenta.",
      ],
    },

    { type: "h2", id: "terms", text: "Vocabulario básico de GitHub" },
    {
      type: "table",
      head: ["Término", "Significado"],
      rows: [
        ["Repositorio (repo)", "La carpeta de un proyecto con todo su historial de cambios"],
        ["Commit", "Un cambio guardado, con un mensaje breve que lo describe"],
        ["Rama (branch)", "Una línea de trabajo aparte, para probar cambios sin tocar la versión principal"],
        ["Fork", "Tu propia copia en GitHub del repositorio de otra persona"],
        ["Clonar", "Copiar un repositorio con Git, incluido su historial"],
        ["Pull request", "Una petición para incorporar tus cambios a un proyecto"],
        ["Issue", "Un informe de error, tarea o idea asociada a un repositorio"],
        ["Estrella (star)", "Un marcador, y una señal aproximada de lo popular que es un proyecto"],
        ["README", "El archivo que aparece en la portada de un repositorio y explica el proyecto"],
      ],
    },

    { type: "h2", id: "history", text: "Breve historia de GitHub" },
    {
      type: "ul",
      items: [
        "2005: Linus Torvalds publica Git.",
        "2008: Tom Preston-Werner, Chris Wanstrath y PJ Hyett lanzan GitHub en abril. A menudo se cita también a Scott Chacon como cofundador.",
        "2018: en junio, Microsoft anuncia que comprará GitHub por 7.500 millones de dólares en acciones. La compra se cierra el 26 de octubre y GitHub sigue funcionando como plataforma propia.",
        "2021: se lanza en versión preliminar GitHub Copilot, un asistente de programación con IA.",
        "2025: el [informe Octoverse](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) de GitHub cuenta más de 180 millones de desarrolladores y unos 630 millones de repositorios, con más de 36 millones de desarrolladores nuevos en un solo año.",
      ],
    },

    { type: "h2", id: "is-it-free", text: "¿GitHub es gratis?" },
    {
      type: "p",
      text: "Para la mayoría, sí. Una cuenta gratuita permite crear repositorios públicos y privados ilimitados. Los planes de pago añaden funciones que necesitan las empresas, como seguridad avanzada y administración. Para ver o descargar código público no necesitas cuenta.",
    },

    { type: "h2", id: "get-started", text: "Cómo empezar con GitHub" },
    {
      type: "ol",
      items: [
        "Crea una cuenta gratuita en [github.com](https://github.com/signup).",
        "Explora repositorios públicos. Busca un tema que conozcas y lee el README de algún proyecto.",
        "Crea tu primer repositorio con el botón `New` y marca la opción de añadir un README.",
        "Instala [Git](https://git-scm.com/downloads) o [GitHub Desktop](https://desktop.github.com/) para trabajar con repositorios en tu ordenador.",
        "Si solo necesitas el código de un proyecto, puedes saltarte todo esto. Nuestra guía sobre [cómo descargar un repositorio de GitHub](/blog/download-github-repository) explica cómo.",
      ],
    },
    {
      type: "cta",
      title: "¿Solo necesitas una carpeta de un proyecto de GitHub?",
      text: "Pega un enlace de github.com en GitHub Folder Downloader y descarga el repositorio, una carpeta o un solo archivo en ZIP, sin cuenta.",
      button: "Probar GitHub Folder Downloader",
    },
  ],
  faq: [
    {
      q: "¿Cuál es el significado de las siglas de GitHub?",
      a: "GitHub no tiene siglas oficiales. El nombre une Git, el sistema de control de versiones en el que se basa, y hub, que significa lugar central. Desarrollos como \"Global Information Tracker Hub\" no los usa GitHub.",
    },
    {
      q: "¿Qué significa Git?",
      a: "Git tampoco tiene un significado oficial. Su README bromea con que significa \"global information tracker\" cuando funciona, y Linus Torvalds ha dicho que le puso su propio nombre, porque \"git\" es argot británico para una persona desagradable.",
    },
    {
      q: "¿De quién es GitHub?",
      a: "De Microsoft, desde octubre de 2018. Lo compró por 7.500 millones de dólares en acciones, y GitHub sigue funcionando como plataforma propia.",
    },
    {
      q: "¿GitHub es una red social?",
      a: "En parte. Tiene perfiles, seguidores, estrellas y debates, pero su función principal es guardar código y trabajar en él.",
    },
    {
      q: "¿Puedo usar GitHub si no programo?",
      a: "Sí. Escritores, diseñadores e investigadores lo usan para guardar versiones de documentos y datos, y cualquiera puede ver y [descargar proyectos públicos](/blog/download-github-repository) sin cuenta.",
    },
    {
      q: "¿Es seguro usar GitHub?",
      a: "La plataforma la gestiona Microsoft y la usan empresas de todos los tamaños. Pero el código lo publica cualquiera, así que comprueba quién mantiene un proyecto antes de ejecutar sus programas.",
    },
  ],
};

export default post;
