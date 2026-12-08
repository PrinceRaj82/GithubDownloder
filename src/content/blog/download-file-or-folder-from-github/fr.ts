import type { PostContent } from "../types";

const post: PostContent = {
  title: "Comment télécharger un seul fichier ou dossier depuis GitHub",
  metaTitle: "Télécharger un fichier ou un dossier GitHub",
  description:
    "Téléchargez un fichier ou un seul dossier GitHub sans cloner tout le dépôt : bouton de téléchargement, liens raw, curl, sparse-checkout et outil ZIP gratuit.",
  excerpt:
    "GitHub a un bouton de téléchargement pour les fichiers, mais pas pour les dossiers. Voici comment récupérer exactement le fichier ou le dossier voulu, avec ou sans Git.",
  quickAnswer: {
    title: "Réponse rapide",
    text: "Pour un fichier, ouvrez-le sur GitHub et cliquez sur l'icône de téléchargement (`Download raw file`) en haut à droite de l'affichage du fichier. Pour un dossier, GitHub n'a pas de bouton : collez l'URL du dossier dans [GitHub Folder Downloader](/) pour l'obtenir en ZIP, ou utilisez `git sparse-checkout` si Git est installé.",
  },
  blocks: [
    {
      type: "p",
      text: "Le bouton `Download ZIP` de GitHub donne toujours le dépôt entier. Souvent, il vous faut bien moins : un fichier de configuration, un script, un jeu de données ou le dossier `examples` d'un gros projet. GitHub propose un moyen intégré de télécharger un fichier seul. Pour les dossiers, rien, mais trois solutions de contournement marchent bien.",
    },

    { type: "h2", id: "single-file", text: "Télécharger un seul fichier depuis GitHub" },
    { type: "h3", text: "Avec le bouton de téléchargement" },
    {
      type: "ol",
      items: [
        "Ouvrez le dépôt et parcourez les dossiers jusqu'au fichier.",
        "Cliquez sur le nom du fichier pour l'ouvrir.",
        "Dans la barre au-dessus du contenu du fichier, à droite, cliquez sur l'icône de téléchargement. Son info-bulle indique `Download raw file`.",
      ],
    },
    {
      type: "p",
      text: "Le navigateur enregistre le fichier sous son nom d'origine. Cela marche pour tous les types : code, images, PDF, tableurs ou archives ZIP stockées dans le dépôt.",
    },
    {
      type: "note",
      text: "Ne faites pas de clic droit sur le nom du fichier dans la liste pour choisir `Enregistrer le lien sous`. Vous enregistreriez la page web GitHub du fichier, en HTML, ce qui explique la plupart des fichiers téléchargés qui \"ne s'ouvrent pas\" ou semblent corrompus.",
    },
    { type: "h3", text: "Avec le bouton Raw" },
    {
      type: "p",
      text: "À côté de l'icône de téléchargement se trouve un bouton `Raw`. Il affiche le fichier brut dans le navigateur, sans la page GitHub autour. Pour un fichier texte, appuyez sur `Ctrl+S` (ou `Cmd+S` sur Mac), ou faites un clic droit sur `Raw` puis `Enregistrer le lien sous`. L'adresse de cette page est aussi le lien direct du fichier, utile pour la méthode suivante.",
    },

    { type: "h3", text: "Avec un lien direct, curl ou wget" },
    { type: "p", text: "Chaque fichier public sur GitHub a une adresse directe de cette forme :" },
    { type: "code", code: "https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file" },
    {
      type: "p",
      text: "Pour transformer un lien GitHub classique en lien direct, remplacez `github.com` par `raw.githubusercontent.com` et supprimez `/blob` :",
    },
    {
      type: "code",
      code: "https://github.com/octocat/Hello-World/blob/master/README\nhttps://raw.githubusercontent.com/octocat/Hello-World/master/README",
    },
    {
      type: "p",
      text: "Ce lien fonctionne dans les scripts, les Dockerfiles et sur les serveurs. Utilisez `curl` ou `wget` pour enregistrer le fichier dans le dossier courant :",
    },
    {
      type: "code",
      code: "curl -L -O https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file\nwget https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file",
    },
    {
      type: "p",
      text: "Mettez un nom de tag ou le SHA d'un commit à la place de la branche pour obtenir le fichier tel qu'il était à ce moment-là. Un tag ou un commit ne change pas, le téléchargement sera donc toujours identique, ce qu'une branche ne garantit pas.",
    },

    { type: "h3", text: "Télécharger un fichier d'une release" },
    {
      type: "p",
      text: "Les installateurs, fichiers `.exe` et `.apk` et autres builds ne sont généralement pas stockés avec le code. Ils sont attachés aux releases : ouvrez `Releases` dans la colonne de droite du dépôt et cliquez sur le fichier sous `Assets`. Notre guide pour [télécharger un dépôt complet](/blog/download-github-repository#branch-tag-release) détaille les releases.",
    },
    {
      type: "p",
      text: "GitHub télécharge les fichiers un par un. S'il vous en faut plusieurs dans le même dossier, téléchargez plutôt le dossier, comme expliqué ci-dessous.",
    },

    { type: "h2", id: "folder", text: "Télécharger un dossier depuis GitHub" },
    {
      type: "p",
      text: "GitHub n'a pas de bouton pour télécharger un dossier. Le bouton `Code` visible sur la page d'un dossier télécharge toujours le dépôt entier. Ces trois options vous donnent uniquement le dossier.",
    },
    { type: "h3", text: "Option 1 : GitHub Folder Downloader (sans Git)" },
    {
      type: "ol",
      items: [
        "Ouvrez le dossier sur GitHub et copiez l'URL de la barre d'adresse. Elle ressemble à `https://github.com/OWNER/REPO/tree/BRANCH/path/to/folder`.",
        "Collez-la dans le champ de la [page d'accueil de GitHub Folder Downloader](/) et appuyez sur `Explore`.",
        "Cliquez sur `Download this directory`. Vous obtenez un ZIP avec ce dossier et tous ses sous-dossiers, rien de plus.",
      ],
    },
    {
      type: "p",
      text: "Depuis la même vue, vous pouvez ouvrir les sous-dossiers et télécharger des fichiers individuels avec l'icône à côté de chacun. L'outil fonctionne dans tous les navigateurs, y compris sur mobile, sans compte GitHub. Il lit les dépôts publics via l'API GitHub, qui limite le nombre de requêtes par heure pour les utilisateurs anonymes : un très gros dossier peut demander une courte attente. Le [guide d'utilisation](/guide) montre chaque écran.",
    },
    {
      type: "cta",
      title: "Téléchargez n'importe quel dossier GitHub en ZIP",
      text: "Collez le lien d'un dossier github.com et obtenez uniquement ce dossier, avec ses sous-dossiers, en quelques secondes.",
      button: "Télécharger un dossier",
    },

    { type: "h3", text: "Option 2 : git sparse-checkout" },
    {
      type: "p",
      text: "Avec Git 2.27 ou plus récent, vous pouvez cloner un dépôt sans le contenu des fichiers, puis extraire seulement le dossier voulu :",
    },
    {
      type: "code",
      code: "git clone --filter=blob:none --sparse https://github.com/OWNER/REPO.git\ncd REPO\ngit sparse-checkout set path/to/folder",
    },
    {
      type: "p",
      text: "`--filter=blob:none` demande à Git de ne récupérer le contenu des fichiers qu'au besoin, et `--sparse` démarre avec les seuls fichiers à la racine du dépôt. `git sparse-checkout set` ajoute ensuite le dossier indiqué. Le résultat est un vrai dépôt Git : `git pull` mettra à jour uniquement ce dossier. Ajoutez d'autres dossiers avec `git sparse-checkout add autre/dossier`.",
    },

    { type: "h3", text: "Option 3 : tout télécharger et garder le dossier" },
    {
      type: "p",
      text: "Pour un petit dépôt, le plus simple reste `Code` puis `Download ZIP`, d'extraire l'archive et de ne garder que le dossier utile. Notre guide [comment télécharger un dépôt GitHub](/blog/download-github-repository) décrit ces étapes.",
    },
    {
      type: "note",
      text: "D'anciennes réponses en ligne conseillent `svn export` avec `/trunk/` dans l'URL. GitHub a [supprimé la prise en charge de Subversion](https://github.blog/changelog/2024-01-08-subversion-has-been-sunset/) le 8 janvier 2024, cette astuce ne fonctionne donc plus.",
    },

    { type: "h2", id: "which-method", text: "Quelle méthode choisir ?" },
    {
      type: "table",
      head: ["Votre besoin", "Meilleure méthode"],
      rows: [
        ["Un fichier, une fois", "Le bouton `Download raw file`"],
        ["Un fichier dans un script ou sur un serveur", "Un lien `raw.githubusercontent.com` avec `curl` ou `wget`"],
        ["Un programme à installer", "`Releases`, puis le fichier sous `Assets`"],
        ["Un dossier, sans Git", "[GitHub Folder Downloader](/)"],
        ["Un dossier à garder à jour", "`git sparse-checkout`"],
        ["Le projet entier", "[Download ZIP ou git clone](/blog/download-github-repository)"],
      ],
    },

    { type: "h2", id: "on-mobile", text: "Télécharger fichiers et dossiers sur Android ou iPhone" },
    {
      type: "p",
      text: "Pour un fichier, ouvrez-le dans le navigateur du téléphone et touchez l'icône de téléchargement. Si la page s'affiche en version mobile sans cette icône, touchez `Raw` et enregistrez le fichier via le menu de partage ou de téléchargement du navigateur. Pour un dossier, [GitHub Folder Downloader](/) fonctionne aussi sur mobile : collez le lien du dossier et le ZIP arrive dans vos Téléchargements ou dans l'app Fichiers.",
    },

    { type: "h2", id: "common-problems", text: "Problèmes courants et solutions" },
    {
      type: "ul",
      items: [
        "Le fichier téléchargé est une page web : vous avez enregistré la page `github.com/.../blob/...`. Utilisez le bouton de téléchargement ou le lien raw.",
        "`404: Not Found` sur un lien raw : vérifiez le nom de la branche (`main` et `master` sont tous deux courants) et n'oubliez pas que les chemins sont sensibles à la casse. Les liens raw de dépôts privés renvoient aussi 404 sans jeton.",
        "Le fichier contient seulement `version https://git-lfs.github.com/spec/v1` et deux autres lignes : il est stocké avec Git LFS et vous avez obtenu le pointeur. Le bouton de téléchargement de github.com récupère le vrai fichier ; avec Git, lancez `git lfs pull` dans votre clone.",
        "GitHub Folder Downloader signale une limite de requêtes : la limite horaire de GitHub pour les requêtes anonymes est atteinte. Patientez un peu et réessayez.",
      ],
    },
  ],
  faq: [
    {
      q: "Peut-on télécharger un fichier GitHub sans télécharger tout le dépôt ?",
      a: "Oui. Ouvrez le fichier sur GitHub et cliquez sur l'icône `Download raw file` en haut à droite, ou utilisez son lien `raw.githubusercontent.com` avec `curl` ou `wget`.",
    },
    {
      q: "GitHub a-t-il un bouton pour télécharger un dossier ?",
      a: "Non. `Download ZIP` emballe toujours le dépôt entier, même quand vous affichez un dossier. Pour n'obtenir que le dossier, utilisez [GitHub Folder Downloader](/) ou `git sparse-checkout`.",
    },
    {
      q: "Faut-il un compte GitHub pour télécharger un fichier ou un dossier ?",
      a: "Pas pour un dépôt public. Le bouton de téléchargement, les liens raw et GitHub Folder Downloader fonctionnent sans connexion.",
    },
    {
      q: "Peut-on télécharger un dossier d'un dépôt privé ?",
      a: "GitHub Folder Downloader ne lit que les dépôts publics. Pour un dépôt privé auquel vous avez accès, utilisez `git sparse-checkout` en étant connecté, ou téléchargez le ZIP du dépôt sur github.com et gardez le dossier utile.",
    },
    {
      q: "Comment télécharger une ancienne version d'un fichier ?",
      a: "Ouvrez le fichier, cliquez sur `History`, choisissez le commit voulu et téléchargez le fichier depuis cette vue. Vous pouvez aussi mettre le SHA du commit dans le lien raw à la place du nom de branche.",
    },
    {
      q: "Un dossier téléchargé se met-il à jour quand le dépôt change ?",
      a: "Non. Un ZIP est une photo du dossier au moment du téléchargement. Pour suivre les mises à jour, utilisez `git sparse-checkout` et `git pull`, ou retéléchargez le dossier.",
    },
  ],
};

export default post;
