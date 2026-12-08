import type { PostContent } from "../types";

const post: PostContent = {
  title: "Cómo descargar un repositorio de GitHub: ZIP, git clone, Desktop y CLI",
  metaTitle: "Cómo descargar un repositorio de GitHub (5 formas)",
  description:
    "Descarga cualquier repositorio de GitHub en ZIP o con git clone, GitHub Desktop o la CLI gh. Incluye ramas, releases, repos privados y errores comunes.",
  excerpt:
    "Cinco formas de descargar un repositorio de GitHub, desde el ZIP con un clic hasta git clone, y cómo bajar una rama, etiqueta o release concreta.",
  quickAnswer: {
    title: "Respuesta rápida",
    text: "Abre el repositorio en github.com, pulsa el botón verde `Code` y elige `Download ZIP`. Descomprime el archivo y tendrás todos los archivos del proyecto. Si además quieres el historial de commits y una forma fácil de actualizarlo después, ejecuta `git clone https://github.com/OWNER/REPO.git`.",
  },
  blocks: [
    {
      type: "p",
      text: "Un repositorio de GitHub es la carpeta de un proyecto con su código y otros archivos, junto con el historial de todos los cambios. Descargarlo es gratis y, si es público, no necesitas cuenta de GitHub. El método que conviene depende de lo que vayas a hacer: mirar o ejecutar el código una vez, o mantener una copia sincronizada con el original.",
    },
    { type: "h2", id: "which-method", text: "¿Qué método te conviene?" },
    {
      type: "table",
      head: ["Método", "Requiere Git", "Incluye historial", "Ideal para"],
      rows: [
        ["Download ZIP", "No", "No", "Obtener los archivos rápido, una sola vez"],
        ["git clone", "Sí", "Sí", "Desarrollar y recibir actualizaciones"],
        ["GitHub Desktop", "No (lo incluye)", "Sí", "Clonar sin usar la línea de comandos"],
        ["GitHub CLI (`gh`)", "Sí", "Sí", "Usuarios de terminal y repositorios privados"],
        ["[GitHub Folder Downloader](/)", "No", "No", "Descargar solo una carpeta o un archivo"],
      ],
    },

    { type: "h2", id: "download-zip", text: "Método 1: descargar el repositorio en ZIP" },
    { type: "p", text: "Funciona en cualquier navegador, también en el móvil, y no necesita Git." },
    {
      type: "ol",
      items: [
        "Abre la página principal del repositorio, por ejemplo `https://github.com/facebook/react`.",
        "Pulsa el botón verde `Code`, encima de la lista de archivos.",
        "En la pestaña `Local`, haz clic en `Download ZIP`.",
        "Busca el archivo en tu carpeta de Descargas y descomprímelo. En Windows, clic derecho y `Extraer todo`. En Mac, doble clic.",
      ],
    },
    {
      type: "p",
      text: "La carpeta resultante lleva el nombre del repositorio y de la rama, por ejemplo `react-main`. Contiene los archivos tal como están ahora en la rama principal, sin la carpeta oculta `.git`, así que no puedes ejecutar `git pull` en ella. Para tener una versión más reciente, vuelve a descargar el ZIP.",
    },
    {
      type: "note",
      text: "El ZIP deja fuera dos cosas. Los submódulos de Git aparecen como carpetas vacías, y los archivos guardados con Git LFS (archivos grandes como modelos, vídeos o datasets) llegan como pequeños archivos de texto que solo apuntan al original, salvo que el propietario haya activado la opción que los incluye. Si necesitas alguno de los dos, clona el repositorio como se explica más abajo.",
    },

    { type: "h2", id: "branch-tag-release", text: "Descargar una rama, etiqueta o release concreta" },
    {
      type: "p",
      text: "`Download ZIP` empaqueta la rama o etiqueta que tengas seleccionada. Elige otra en el menú de ramas, arriba a la izquierda de la lista de archivos, y vuelve a pulsar `Code` y `Download ZIP`.",
    },
    {
      type: "p",
      text: "También puedes escribir el enlace de descarga tú mismo. Sustituye `OWNER`, `REPO` y el nombre de la rama, etiqueta o commit, y pégalo en la barra de direcciones:",
    },
    {
      type: "code",
      code: "https://github.com/OWNER/REPO/archive/refs/heads/BRANCH.zip\nhttps://github.com/OWNER/REPO/archive/refs/tags/TAG.zip\nhttps://github.com/OWNER/REPO/archive/COMMIT_SHA.zip",
    },
    { type: "p", text: "Cambia `.zip` por `.tar.gz` si prefieres un tarball." },
    { type: "h3", text: "Releases" },
    {
      type: "p",
      text: "Si quieres instalar un programa en vez de leer su código, busca `Releases` en la barra lateral derecha del repositorio. Cada release tiene una lista de `Assets`, que a menudo incluye instaladores o binarios listos para Windows, macOS y Linux, además de `Source code (zip)` y `Source code (tar.gz)`. La [documentación de GitHub](https://docs.github.com/es/repositories/working-with-files/using-files/downloading-source-code-archives) recomienda las releases cuando necesitas una descarga que no cambie, porque una rama puede apuntar a un commit nuevo en cualquier momento.",
    },

    { type: "h2", id: "git-clone", text: "Método 2: clonar el repositorio con Git" },
    {
      type: "p",
      text: "Clonar copia los archivos y todo el historial, y la copia queda conectada a GitHub para actualizarla con un solo comando. Necesitas Git instalado. Ejecuta `git --version` para comprobarlo; si no lo tienes, descárgalo de [git-scm.com](https://git-scm.com/downloads).",
    },
    {
      type: "ol",
      items: [
        "En la página del repositorio, pulsa `Code`, abre la pestaña `HTTPS` y copia la URL.",
        "Abre una terminal (Símbolo del sistema, PowerShell o Terminal) y ve a la carpeta donde quieres el proyecto.",
        "Ejecuta `git clone` seguido de la URL copiada:",
      ],
    },
    { type: "code", code: "git clone https://github.com/OWNER/REPO.git" },
    {
      type: "p",
      text: "Git crea una carpeta con el nombre del repositorio. Para traer los últimos cambios más adelante, ejecuta `git pull` dentro de ella:",
    },
    { type: "code", code: "cd REPO\ngit pull" },
    { type: "h3", text: "Opciones útiles de git clone" },
    {
      type: "ul",
      items: [
        "`git clone --depth 1 URL` descarga solo el último commit; es mucho más rápido en proyectos grandes si no necesitas el historial.",
        "`git clone --branch NOMBRE URL` usa una rama o etiqueta concreta en lugar de la predeterminada.",
        "`git clone --recurse-submodules URL` descarga también los submódulos, que el ZIP deja vacíos.",
        "`git clone URL mi-carpeta` guarda el proyecto en una carpeta con el nombre que elijas.",
      ],
    },

    { type: "h2", id: "github-desktop", text: "Método 3: usar GitHub Desktop" },
    {
      type: "p",
      text: "[GitHub Desktop](https://desktop.github.com/) es la aplicación gratuita de GitHub para Windows y macOS. Clona repositorios sin línea de comandos y trae su propia copia de Git.",
    },
    {
      type: "ol",
      items: [
        "Instala GitHub Desktop e inicia sesión con tu cuenta de GitHub.",
        "En la página del repositorio, pulsa `Code` y luego `Open with GitHub Desktop`. O, en la aplicación, ve a `File` > `Clone repository` y pega la URL.",
        "Elige una carpeta local y haz clic en `Clone`.",
      ],
    },
    { type: "p", text: "Para actualizar tu copia, pulsa `Fetch origin` y después `Pull origin`." },

    { type: "h2", id: "github-cli", text: "Método 4: usar GitHub CLI" },
    {
      type: "p",
      text: "[GitHub CLI](https://cli.github.com/) (`gh`) es cómodo si ya trabajas en la terminal. Tras instalarlo, ejecuta `gh auth login` una vez. A partir de ahí puedes clonar indicando solo el propietario y el nombre del repositorio:",
    },
    { type: "code", code: "gh repo clone OWNER/REPO" },
    {
      type: "p",
      text: "Todo lo que va después de `--` se pasa a `git clone`, así que un clon superficial queda así:",
    },
    { type: "code", code: "gh repo clone OWNER/REPO -- --depth=1" },
    {
      type: "p",
      text: "Como `gh` gestiona el inicio de sesión, también es la forma más sencilla de clonar repositorios privados a los que tienes acceso.",
    },

    { type: "h2", id: "only-a-folder", text: "Método 5: descargar solo una parte del repositorio" },
    {
      type: "p",
      text: "Los botones de GitHub siempre te dan el repositorio completo. Si solo necesitas una carpeta, por ejemplo el directorio `examples` de un framework grande, bajar cientos de megas para quedarte con unos pocos archivos es perder tiempo y espacio. [GitHub Folder Downloader](/) resuelve este caso: pega la URL de un repositorio, carpeta o archivo y descarga solo esa parte en ZIP, sin Git y sin iniciar sesión. La [guía de uso](/guide) muestra cada paso. Todas las formas de bajar un archivo o una carpeta, incluidos los comandos de Git, están en [cómo descargar un archivo o carpeta de GitHub](/blog/download-file-or-folder-from-github).",
    },
    {
      type: "cta",
      title: "Descarga una carpeta o repositorio de GitHub desde el navegador",
      text: "Pega cualquier enlace público de github.com, ya sea de un repositorio completo, una carpeta o un solo archivo, y obtén un ZIP en segundos.",
      button: "Abrir GitHub Folder Downloader",
    },

    { type: "h2", id: "on-mobile", text: "Descargar un repositorio en Android o iPhone" },
    {
      type: "p",
      text: "Abre el repositorio en el navegador del móvil. Si no ves el botón verde `Code`, abre el menú del navegador y solicita la versión de escritorio; después toca `Code` y `Download ZIP`. Para descomprimirlo, tócalo en la app Archivos del iPhone o ábrelo con Files de Google en Android. La app móvil de GitHub está pensada para issues y pull requests y no ofrece descarga en ZIP.",
    },

    { type: "h2", id: "private-repositories", text: "Repositorios privados" },
    {
      type: "p",
      text: "Solo puedes descargar un repositorio privado si tienes acceso a él. Con la sesión iniciada en github.com, `Download ZIP` funciona igual que con uno público. Para `git clone` por HTTPS, GitHub ya no acepta la contraseña de tu cuenta. Usa un [token de acceso personal](https://docs.github.com/es/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), una clave SSH, o inicia sesión mediante GitHub Desktop o `gh auth login`.",
    },

    { type: "h2", id: "common-problems", text: "Problemas comunes y soluciones" },
    {
      type: "ul",
      items: [
        "No aparece `Download ZIP`: seguramente estás viendo un solo archivo. Vuelve a la página principal del repositorio, donde el botón `Code` está encima de la lista de archivos.",
        "Carpetas vacías al descomprimir: son submódulos. Clona con `--recurse-submodules` para llenarlas.",
        "Archivos con unas pocas líneas que empiezan por `version https://git-lfs.github.com/spec/v1`: son punteros de Git LFS. Instala [Git LFS](https://git-lfs.com/) y clona el repositorio.",
        "`Filename too long` en Windows: descomprime o clona en una ruta corta como `C:\\src`, o ejecuta `git config --global core.longpaths true` antes de clonar.",
        "`Repository not found` al clonar: revisa la URL. Si el repositorio es privado, también puede significar que Git no ha iniciado sesión con una cuenta con acceso.",
      ],
    },
  ],
  faq: [
    {
      q: "¿Descargar de GitHub es gratis?",
      a: "Sí. Descargar repositorios públicos no cuesta nada, ya uses el botón ZIP, Git, GitHub Desktop o GitHub CLI.",
    },
    {
      q: "¿Necesito una cuenta de GitHub para descargar un repositorio?",
      a: "No para los repositorios públicos: `Download ZIP` y `git clone` funcionan sin iniciar sesión. Solo necesitas cuenta, con acceso concedido, para los privados.",
    },
    {
      q: "¿Qué diferencia hay entre Download ZIP y git clone?",
      a: "El ZIP es una instantánea puntual de los archivos de una rama. El clon incluye todo el historial de commits y sigue vinculado a GitHub, así que `git pull` trae los cambios nuevos.",
    },
    {
      q: "¿Puedo descargar solo una carpeta de un repositorio de GitHub?",
      a: "La interfaz de GitHub no lo permite, pero puedes pegar la URL de la carpeta en [GitHub Folder Downloader](/) y obtener solo esa carpeta en ZIP. Si usas Git, `git sparse-checkout` hace lo mismo desde la línea de comandos.",
    },
    {
      q: "¿Cómo actualizo un repositorio que descargué en ZIP?",
      a: "Vuelve a descargar el ZIP, porque no tiene ningún vínculo con GitHub. Si actualizas a menudo, mejor clona el repositorio y ejecuta `git pull` cuando quieras la última versión.",
    },
    {
      q: "¿Es seguro descargar código de GitHub?",
      a: "Cualquiera puede publicar en GitHub, así que trátalo como cualquier otra descarga. Comprueba quién es el propietario, cuándo se actualizó y qué cuentan otros usuarios en sus issues, y lee los scripts antes de ejecutarlos. Si el proyecto publica releases, usa esos archivos.",
    },
  ],
};

export default post;
