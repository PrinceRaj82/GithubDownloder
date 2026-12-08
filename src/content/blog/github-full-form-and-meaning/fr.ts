import type { PostContent } from "../types";

const post: PostContent = {
  title: "GitHub : signification du nom, définition et utilité",
  metaTitle: "Que veut dire GitHub ? Signification et définition",
  description:
    "GitHub n'est pas un sigle : le nom associe Git et hub. Découvrez ce que signifie GitHub, sa différence avec Git, à quoi il sert et à qui il appartient.",
  excerpt:
    "GitHub n'est pas un acronyme. Voici ce que veut dire ce nom, d'où vient le mot Git, ce qui distingue GitHub de Git et à quoi il sert.",
  quickAnswer: {
    title: "Réponse rapide",
    text: "GitHub n'a pas de forme développée officielle. Le nom associe Git, un outil de gestion de versions, et hub, qui désigne en anglais un point central de rencontre. GitHub signifie donc \"un hub pour Git\" : un site où l'on stocke du code dans des dépôts Git, où on le partage et où l'on travaille dessus à plusieurs.",
  },
  blocks: [
    {
      type: "p",
      text: "On cherche souvent la forme développée de GitHub comme s'il s'agissait d'un sigle, à la manière de HTML ou CPU. Ce n'en est pas un, et l'histoire du nom explique aussi ce que fait GitHub.",
    },

    { type: "h2", id: "full-form", text: "GitHub a-t-il une forme développée ?" },
    { type: "p", text: "Non. GitHub est un nom de marque formé de deux mots :" },
    {
      type: "table",
      head: ["Partie", "Signification"],
      rows: [
        ["Git", "Un système de gestion de versions gratuit qui enregistre chaque modification d'un ensemble de fichiers. Linus Torvalds l'a créé en 2005 pour gérer le code source du noyau Linux."],
        ["Hub", "Mot anglais pour un lieu central où se rassemblent des personnes ou des choses, comme le hub d'un aéroport."],
      ],
    },
    {
      type: "p",
      text: "Réunis, ils donnent un lieu central pour les projets qui utilisent Git. Des sites de quiz et des listes de préparation aux entretiens proposent des développements comme \"Global Information Tracker Hub\". GitHub ne les a jamais utilisés.",
    },

    { type: "h2", id: "git-name", text: "D'où vient le nom Git" },
    {
      type: "p",
      text: "Git n'est pas non plus un sigle. En argot britannique, un \"git\" est une personne désagréable ou idiote, et Torvalds a plaisanté en disant qu'il donne son propre nom à tous ses projets, à commencer par Linux. Le README d'origine de Git liste des sens fantaisistes selon votre humeur. Quand l'outil marche, c'est un \"global information tracker\" (traqueur global d'informations). Quand il plante, le README propose une expression bien plus grossière. C'est de cette blague que vient le \"global information tracker\" qu'on lit en ligne.",
    },

    { type: "h2", id: "meaning", text: "GitHub, c'est quoi, en termes simples" },
    {
      type: "p",
      text: "GitHub est un site web et un service cloud, sur github.com, où l'on conserve du code et d'autres fichiers dans des dépôts Git en ligne. Un dépôt est le dossier d'un projet accompagné de tout son historique de modifications. Comme il est en ligne, plusieurs personnes peuvent travailler sur le même projet depuis des endroits différents, relire les modifications des autres et voir qui a changé quoi, quand et pourquoi.",
    },
    {
      type: "p",
      text: "On peut le comparer à un Google Drive conçu pour le code : chaque version est conservée, et des outils permettent de discuter et d'approuver les changements avant de les intégrer.",
    },

    { type: "h2", id: "git-vs-github", text: "Git et GitHub : quelle différence ?" },
    {
      type: "table",
      head: ["", "Git", "GitHub"],
      rows: [
        ["Nature", "Un logiciel à installer", "Un site web et un service cloud"],
        ["Où il fonctionne", "Sur votre ordinateur", "En ligne, sur github.com"],
        ["Créé par", "Linus Torvalds en 2005, aujourd'hui projet open source", "GitHub, Inc. en 2008, aujourd'hui propriété de Microsoft"],
        ["Prix", "Gratuit et open source", "Gratuit pour la plupart des usages, offres payantes pour les équipes"],
        ["A besoin de l'autre ?", "Non", "Oui, il repose sur Git"],
      ],
    },
    {
      type: "p",
      text: "On peut utiliser Git sans jamais passer par GitHub. Et GitHub n'est pas le seul hébergeur de dépôts Git : GitLab et Bitbucket font le même travail.",
    },

    { type: "h2", id: "uses", text: "À quoi sert GitHub ?" },
    {
      type: "ul",
      items: [
        "Stocker du code en ligne avec toutes ses versions, pour ne rien perdre si un ordinateur lâche.",
        "Travailler en équipe. Les développeurs proposent des modifications dans des pull requests, que leurs collègues relisent et approuvent avant de les fusionner.",
        "L'open source. Des projets comme Python, React ou VS Code sont développés publiquement sur GitHub, et chacun peut lire le code ou proposer un correctif.",
        "Suivre les bugs et les idées avec Issues, et planifier le travail avec Projects.",
        "Lancer automatiquement tests et déploiements avec GitHub Actions.",
        "Héberger gratuitement des sites simples avec GitHub Pages.",
        "Coder avec des suggestions d'IA grâce à GitHub Copilot.",
        "Montrer son travail. Beaucoup d'employeurs consultent le profil GitHub des candidats.",
        "Télécharger des logiciels et du code. De nombreux programmes open source publient leurs installateurs sur GitHub, et vous pouvez [télécharger un dépôt entier](/blog/download-github-repository) ou [un seul fichier ou dossier](/blog/download-file-or-folder-from-github) sans compte.",
      ],
    },

    { type: "h2", id: "terms", text: "Le vocabulaire de base de GitHub" },
    {
      type: "table",
      head: ["Terme", "Signification"],
      rows: [
        ["Dépôt (repository, repo)", "Le dossier d'un projet avec tout son historique de modifications"],
        ["Commit", "Une modification enregistrée, avec un court message qui la décrit"],
        ["Branche", "Une ligne de travail séparée, pour tester des changements sans toucher à la version principale"],
        ["Fork", "Votre propre copie, sur GitHub, du dépôt de quelqu'un d'autre"],
        ["Cloner", "Copier un dépôt avec Git, historique compris"],
        ["Pull request", "Une demande d'intégration de vos modifications dans un projet"],
        ["Issue", "Un signalement de bug, une tâche ou une idée liée à un dépôt"],
        ["Étoile (star)", "Un favori, et un indicateur approximatif de la popularité d'un projet"],
        ["README", "Le fichier affiché en page d'accueil d'un dépôt, qui présente le projet"],
      ],
    },

    { type: "h2", id: "history", text: "Brève histoire de GitHub" },
    {
      type: "ul",
      items: [
        "2005 : Linus Torvalds publie Git.",
        "2008 : Tom Preston-Werner, Chris Wanstrath et PJ Hyett lancent GitHub en avril. Scott Chacon est souvent cité comme cofondateur.",
        "2018 : en juin, Microsoft annonce le rachat de GitHub pour 7,5 milliards de dollars en actions. L'opération est finalisée le 26 octobre, et GitHub continue de fonctionner comme plateforme indépendante.",
        "2021 : GitHub Copilot, un assistant de programmation par IA, sort en préversion.",
        "2025 : le [rapport Octoverse](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) de GitHub recense plus de 180 millions de développeurs et environ 630 millions de dépôts, avec plus de 36 millions de nouveaux développeurs en un an.",
      ],
    },

    { type: "h2", id: "is-it-free", text: "GitHub est-il gratuit ?" },
    {
      type: "p",
      text: "Pour la plupart des gens, oui. Un compte gratuit permet de créer des dépôts publics et privés en nombre illimité. Les offres payantes ajoutent des fonctions utiles aux entreprises, comme la sécurité avancée et l'administration. Aucun compte n'est nécessaire pour consulter ou télécharger du code public.",
    },

    { type: "h2", id: "get-started", text: "Comment débuter avec GitHub" },
    {
      type: "ol",
      items: [
        "Créez un compte gratuit sur [github.com](https://github.com/signup).",
        "Explorez des dépôts publics. Cherchez un sujet que vous connaissez et lisez le README d'un projet.",
        "Créez votre premier dépôt avec le bouton `New` et cochez l'option pour ajouter un README.",
        "Installez [Git](https://git-scm.com/downloads) ou [GitHub Desktop](https://desktop.github.com/) pour travailler sur vos dépôts depuis votre ordinateur.",
        "Si vous avez seulement besoin du code d'un projet, inutile de faire tout cela. Notre guide [comment télécharger un dépôt GitHub](/blog/download-github-repository) explique la marche à suivre.",
      ],
    },
    {
      type: "cta",
      title: "Besoin d'un seul dossier d'un projet GitHub ?",
      text: "Collez un lien github.com dans GitHub Folder Downloader et téléchargez le dépôt, un dossier ou un seul fichier en ZIP, sans compte.",
      button: "Essayer GitHub Folder Downloader",
    },
  ],
  faq: [
    {
      q: "Quelle est la forme développée de GitHub ?",
      a: "GitHub n'a pas de forme développée officielle. Le nom associe Git, le système de gestion de versions sur lequel il repose, et hub, qui signifie lieu central. Les développements comme \"Global Information Tracker Hub\" ne sont pas utilisés par GitHub.",
    },
    {
      q: "Que signifie Git ?",
      a: "Git n'a pas non plus de sens officiel. Son README plaisante en disant qu'il signifie \"global information tracker\" quand il fonctionne, et Linus Torvalds a dit lui avoir donné son propre nom, puisque \"git\" désigne en argot britannique une personne désagréable.",
    },
    {
      q: "À qui appartient GitHub ?",
      a: "À Microsoft, depuis octobre 2018. Microsoft l'a racheté pour 7,5 milliards de dollars en actions, et GitHub fonctionne toujours comme plateforme indépendante.",
    },
    {
      q: "GitHub est-il un réseau social ?",
      a: "En partie. On y trouve des profils, des abonnés, des étoiles et des discussions, mais sa fonction principale reste de stocker du code et de travailler dessus.",
    },
    {
      q: "Peut-on utiliser GitHub sans savoir coder ?",
      a: "Oui. Des rédacteurs, designers et chercheurs l'utilisent pour versionner documents et données, et tout le monde peut parcourir et [télécharger des projets publics](/blog/download-github-repository) sans compte.",
    },
    {
      q: "GitHub est-il sûr ?",
      a: "La plateforme est gérée par Microsoft et utilisée par des entreprises de toutes tailles. Le code, lui, est publié par n'importe qui : vérifiez qui maintient un projet avant d'exécuter ses logiciels.",
    },
  ],
};

export default post;
