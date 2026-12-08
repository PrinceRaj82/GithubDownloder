import type { PostContent } from "../types";

const post: PostContent = {
  title: "Cómo descargar un solo archivo o carpeta de GitHub",
  metaTitle: "Cómo descargar un archivo o carpeta de GitHub",
  description:
    "Descarga un archivo o una sola carpeta de GitHub sin clonar todo el repositorio. Botón de descarga, enlaces raw, curl, sparse-checkout y una herramienta ZIP gratis.",
  excerpt:
    "GitHub tiene botón de descarga para archivos sueltos pero no para carpetas. Así consigues justo el archivo o la carpeta que necesitas, con o sin Git.",
  quickAnswer: {
    title: "Respuesta rápida",
    text: "Para un archivo, ábrelo en GitHub y pulsa el icono de descarga (`Download raw file`) arriba a la derecha de la vista del archivo. Para una carpeta, GitHub no tiene botón: pega la URL de la carpeta en [GitHub Folder Downloader](/) para bajarla en ZIP, o usa `git sparse-checkout` si tienes Git instalado.",
  },
  blocks: [
    {
      type: "p",
      text: "El botón `Download ZIP` de GitHub siempre te da el repositorio completo. Muchas veces necesitas bastante menos: un archivo de configuración, un script, un dataset o la carpeta `examples` de un proyecto grande. GitHub trae una forma de descargar un archivo suelto. Para carpetas no tiene ninguna, pero hay tres alternativas que funcionan bien.",
    },

    { type: "h2", id: "single-file", text: "Descargar un solo archivo de GitHub" },
    { type: "h3", text: "Usa el botón de descarga" },
    {
      type: "ol",
      items: [
        "Abre el repositorio y entra en las carpetas hasta llegar al archivo.",
        "Haz clic en el nombre del archivo para abrirlo.",
        "En la barra que hay sobre el contenido del archivo, a la derecha, pulsa el icono de descarga. Su texto de ayuda dice `Download raw file`.",
      ],
    },
    {
      type: "p",
      text: "El navegador guarda el archivo con su nombre original. Sirve para cualquier tipo de archivo: código, imágenes, PDF, hojas de cálculo o archivos ZIP guardados en el repositorio.",
    },
    {
      type: "note",
      text: "No hagas clic derecho sobre el nombre del archivo en la lista ni elijas `Guardar enlace como`. Eso guarda la página web de GitHub del archivo, que es HTML, y es el motivo habitual de que un archivo descargado \"no se abra\" o parezca dañado.",
    },
    { type: "h3", text: "Usa el botón Raw" },
    {
      type: "p",
      text: "Junto al icono de descarga hay un botón `Raw`. Abre el archivo tal cual en el navegador, sin la página de GitHub alrededor. Si es un archivo de texto, pulsa `Ctrl+S` (o `Cmd+S` en Mac) para guardarlo, o haz clic derecho en `Raw` y elige `Guardar enlace como`. La dirección de esa página es además el enlace directo al archivo, que te sirve para el siguiente método.",
    },

    { type: "h3", text: "Descargar con un enlace directo, curl o wget" },
    { type: "p", text: "Todo archivo público de GitHub tiene una dirección directa con este formato:" },
    { type: "code", code: "https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file" },
    {
      type: "p",
      text: "Para convertir un enlace normal de GitHub en uno directo, cambia `github.com` por `raw.githubusercontent.com` y quita `/blob`:",
    },
    {
      type: "code",
      code: "https://github.com/octocat/Hello-World/blob/master/README\nhttps://raw.githubusercontent.com/octocat/Hello-World/master/README",
    },
    {
      type: "p",
      text: "Ese enlace funciona en scripts, Dockerfiles y servidores. Usa `curl` o `wget` para guardar el archivo en la carpeta actual:",
    },
    {
      type: "code",
      code: "curl -L -O https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file\nwget https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file",
    },
    {
      type: "p",
      text: "Pon el nombre de una etiqueta o el SHA de un commit en lugar de la rama para obtener el archivo exactamente como estaba en ese momento. Una etiqueta o un commit no cambian, así que la descarga siempre será la misma; una rama no puede garantizarlo.",
    },

    { type: "h3", text: "Descargar un archivo de una release" },
    {
      type: "p",
      text: "Los instaladores, los archivos `.exe` y `.apk` y otras compilaciones normalmente no se guardan con el código, sino que van adjuntos a las releases: abre `Releases` en la barra lateral derecha del repositorio y haz clic en el archivo de `Assets`. Nuestra guía para [descargar un repositorio completo](/blog/download-github-repository#branch-tag-release) explica las releases con más detalle.",
    },
    {
      type: "p",
      text: "GitHub descarga los archivos de uno en uno. Si necesitas varios de la misma carpeta, descarga la carpeta, como se explica a continuación.",
    },

    { type: "h2", id: "folder", text: "Descargar una carpeta de GitHub" },
    {
      type: "p",
      text: "GitHub no tiene botón para descargar carpetas. El botón `Code` que ves en la página de una carpeta sigue descargando todo el repositorio. Estas tres opciones te dan solo la carpeta.",
    },
    { type: "h3", text: "Opción 1: GitHub Folder Downloader (sin Git)" },
    {
      type: "ol",
      items: [
        "Abre la carpeta en GitHub y copia la URL de la barra de direcciones. Tiene esta forma: `https://github.com/OWNER/REPO/tree/BRANCH/path/to/folder`.",
        "Pégala en el cuadro de la [página principal de GitHub Folder Downloader](/) y pulsa `Explore`.",
        "Haz clic en `Download this directory`. Obtienes un ZIP con esa carpeta y todas sus subcarpetas, y nada más.",
      ],
    },
    {
      type: "p",
      text: "Desde la misma vista puedes entrar en subcarpetas y descargar archivos sueltos con el icono que hay junto a cada uno. La herramienta funciona en cualquier navegador, también en el móvil, y no necesita cuenta de GitHub. Lee los repositorios públicos a través de la API de GitHub, que limita cuántas peticiones por hora pueden hacer los usuarios anónimos, así que una carpeta muy grande puede requerir una breve espera. La [guía de uso](/guide) muestra cada pantalla.",
    },
    {
      type: "cta",
      title: "Descarga cualquier carpeta de GitHub en ZIP",
      text: "Pega el enlace de una carpeta de github.com y obtén solo esa carpeta, con sus subcarpetas, en unos segundos.",
      button: "Descargar una carpeta ahora",
    },

    { type: "h3", text: "Opción 2: git sparse-checkout" },
    {
      type: "p",
      text: "Si tienes Git 2.27 o posterior, puedes clonar un repositorio sin el contenido de los archivos y luego extraer solo la carpeta que quieres:",
    },
    {
      type: "code",
      code: "git clone --filter=blob:none --sparse https://github.com/OWNER/REPO.git\ncd REPO\ngit sparse-checkout set path/to/folder",
    },
    {
      type: "p",
      text: "`--filter=blob:none` le dice a Git que descargue el contenido de los archivos solo cuando haga falta, y `--sparse` empieza únicamente con los archivos del nivel superior del repositorio. Después, `git sparse-checkout set` añade la carpeta indicada. El resultado es un repositorio Git de verdad, así que `git pull` actualizará solo esa carpeta. Añade más carpetas con `git sparse-checkout add otra/carpeta`.",
    },

    { type: "h3", text: "Opción 3: descargar todo y quedarte con la carpeta" },
    {
      type: "p",
      text: "Con un repositorio pequeño, lo más sencillo es `Code` y `Download ZIP`, descomprimir y quedarte solo con la carpeta que necesitas. Nuestra guía sobre [cómo descargar un repositorio de GitHub](/blog/download-github-repository) lo explica paso a paso.",
    },
    {
      type: "note",
      text: "Algunas respuestas antiguas en internet sugieren `svn export` con `/trunk/` en la URL. GitHub [eliminó el soporte de Subversion](https://github.blog/changelog/2024-01-08-subversion-has-been-sunset/) el 8 de enero de 2024, así que ese truco ya no funciona.",
    },

    { type: "h2", id: "which-method", text: "¿Qué método te conviene?" },
    {
      type: "table",
      head: ["Lo que necesitas", "Mejor método"],
      rows: [
        ["Un archivo, una vez", "El botón `Download raw file`"],
        ["Un archivo en un script o servidor", "Un enlace `raw.githubusercontent.com` con `curl` o `wget`"],
        ["Un programa para instalar", "`Releases` y el archivo de `Assets`"],
        ["Una carpeta, sin Git", "[GitHub Folder Downloader](/)"],
        ["Una carpeta que vas a actualizar", "`git sparse-checkout`"],
        ["El proyecto completo", "[Download ZIP o git clone](/blog/download-github-repository)"],
      ],
    },

    { type: "h2", id: "on-mobile", text: "Descargar archivos y carpetas en Android o iPhone" },
    {
      type: "p",
      text: "Para un archivo, ábrelo en el navegador del móvil y toca el icono de descarga. Si la página muestra la versión móvil sin él, toca `Raw` y guarda el archivo desde el menú de compartir o descargar del navegador. Para una carpeta, [GitHub Folder Downloader](/) también funciona en navegadores móviles: pega el enlace de la carpeta y el ZIP irá a Descargas o a la app Archivos.",
    },

    { type: "h2", id: "common-problems", text: "Problemas comunes y soluciones" },
    {
      type: "ul",
      items: [
        "El archivo descargado es una página web: guardaste la página `github.com/.../blob/...`. Usa el botón de descarga o el enlace raw.",
        "`404: Not Found` en un enlace raw: revisa el nombre de la rama (`main` y `master` son ambos habituales) y recuerda que las rutas distinguen mayúsculas y minúsculas. Los enlaces raw de repositorios privados también devuelven 404 si no envías un token.",
        "El archivo solo contiene `version https://git-lfs.github.com/spec/v1` y dos líneas más: está guardado con Git LFS y obtuviste el puntero. El botón de descarga de github.com baja el archivo real; con Git, ejecuta `git lfs pull` en tu clon.",
        "GitHub Folder Downloader avisa de un límite de peticiones: se alcanzó el límite por hora de GitHub para peticiones anónimas. Espera un rato y vuelve a intentarlo.",
      ],
    },
  ],
  faq: [
    {
      q: "¿Puedo descargar un archivo de GitHub sin descargar todo el repositorio?",
      a: "Sí. Abre el archivo en GitHub y pulsa el icono `Download raw file` arriba a la derecha, o usa su enlace `raw.githubusercontent.com` con `curl` o `wget`.",
    },
    {
      q: "¿GitHub tiene un botón para descargar una carpeta?",
      a: "No. `Download ZIP` siempre empaqueta el repositorio entero, aunque estés viendo una carpeta. Para obtener solo la carpeta, usa [GitHub Folder Downloader](/) o `git sparse-checkout`.",
    },
    {
      q: "¿Necesito una cuenta de GitHub para descargar un archivo o carpeta?",
      a: "No, si el repositorio es público. El botón de descarga, los enlaces raw y GitHub Folder Downloader funcionan sin iniciar sesión.",
    },
    {
      q: "¿Puedo descargar una carpeta de un repositorio privado?",
      a: "GitHub Folder Downloader solo lee repositorios públicos. Para uno privado al que tengas acceso, usa `git sparse-checkout` con tu sesión iniciada, o descarga el ZIP del repositorio desde github.com y quédate con la carpeta que necesitas.",
    },
    {
      q: "¿Cómo descargo una versión anterior de un archivo?",
      a: "Abre el archivo, pulsa `History`, elige el commit que quieras y descarga el archivo desde esa vista. También puedes poner el SHA del commit en el enlace raw en lugar del nombre de la rama.",
    },
    {
      q: "¿Una carpeta descargada se actualiza cuando cambia el repositorio?",
      a: "No. Un ZIP es una foto de la carpeta en el momento de la descarga. Si quieres actualizaciones, usa `git sparse-checkout` y ejecuta `git pull`, o vuelve a descargar la carpeta.",
    },
  ],
};

export default post;
