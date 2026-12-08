import type { Messages } from "./en";

const fr: Messages = {
  languageName: "Français",

  blog: {
    nav: "Blog",
    indexMetaTitle: "Guides de téléchargement GitHub | GitHub Folder Downloader",
    indexMetaDescription:
      "Guides pas à pas pour télécharger des dépôts, des fichiers et des dossiers GitHub, avec ou sans Git. Des instructions claires pour débutants et développeurs.",
    indexTitle: "Blog",
    indexSubtitle: "Guides pas à pas pour télécharger des dépôts, fichiers et dossiers depuis GitHub.",
    breadcrumb: "Fil d'Ariane",
    toc: "Sur cette page",
    published: (date) => `Publié le ${date}`,
    updated: (date) => `Mis à jour le ${date}`,
    minRead: (n) => `${n} min de lecture`,
    by: "Par",
    faqTitle: "Questions fréquentes",
    related: "Guides associés",
    readMore: "Lire le guide",
    allArticles: "Tous les articles",
    moreGuides: "Plus de guides",
    linkRepo: "Comment télécharger un dépôt GitHub",
    linkFileFolder: "Comment télécharger un seul fichier ou dossier depuis GitHub",
    linkMeaning: "Que veut dire GitHub ? Signification et définition",
  },

  nav: {
    home: "Accueil",
    about: "À propos",
    guide: "Guide",
    github: "GitHub",
    createdBy: "Créé par Rajkumar Prince",
    visitCreator: "Visiter le site du créateur",
    toggleTheme: "Changer de thème",
    light: "Clair",
    dark: "Sombre",
    system: "Système",
    changeLanguage: "Changer de langue",
    contact: "Contact",
  },

  footer: {
    rights: (year) => `© ${year} GitHub Folder Downloader. Tous droits réservés.`,
    createdBy: "Créé par",
    legalNav: "Mentions légales",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
    disclaimer: "Avertissement",
  },

  home: {
    metaTitle: "GitHub Folder Downloader - Téléchargez des dépôts GitHub sans Git",
    metaDescription:
      "Téléchargez des dépôts, fichiers et dossiers GitHub sans Git. Gratuit, rapide et sécurisé.",
    heroAria: "Section principale avec le téléchargeur GitHub",
    heroTitle: "Téléchargez du code GitHub en toute simplicité",
    heroSubtitle:
      "Téléchargez facilement n'importe quel dépôt, dossier ou fichier GitHub public sans utiliser Git ni la ligne de commande. Idéal pour les développeurs, les étudiants et les passionnés de code.",
    mainActions: "Actions principales",
    getStarted: "Commencer",
    getStartedAria: "Commencez à télécharger des dépôts GitHub",
    learnHow: "Comment ça marche",
    learnHowAria: "Découvrez comment fonctionne GitHub Folder Downloader",
    keyFeatures: "Fonctionnalités clés",
    noAuth: "Aucune authentification requise",
    freeOpenSource: "100 % gratuit et open source",
    recentTitle: "Téléchargements récents",
    recentSubtitle:
      "Votre historique de téléchargements est enregistré localement pour un accès facile",
    badge: "Simple et puissant",
    featuresTitle: "Tout ce qu'il faut pour explorer les dépôts GitHub",
    featuresSubtitle:
      "GitHub Folder Downloader permet de parcourir et de télécharger facilement du code depuis GitHub, sans connaissances techniques ni outils particuliers. Idéal pour les développeurs, les étudiants et toute personne qui travaille avec du code.",
    featureList: "Liste des fonctionnalités",
    repoTitle: "Téléchargement de dépôts",
    repoDesc:
      "Téléchargez des dépôts complets en un seul clic. Idéal pour explorer du code et apprendre.",
    folderTitle: "Téléchargement de dossiers",
    folderDesc:
      "Téléchargez des dossiers précis sous forme d'archives ZIP. Récupérez uniquement ce dont vous avez besoin dans les gros projets.",
    fileTitle: "Téléchargement de fichiers",
    fileDesc:
      "Téléchargez des fichiers individuels directement sur votre appareil. Inutile de cloner des dépôts entiers.",
    historyTitle: "Historique des téléchargements",
    historyDesc:
      "Gardez une trace de vos téléchargements récents. Ne perdez plus jamais de vue les dépôts utiles.",
    faqTitle: "Questions fréquentes",
    faqSubtitle:
      "Questions courantes sur l'utilisation de GitHub Folder Downloader pour télécharger depuis GitHub",
  },

  faq: [
    {
      question: "Puis-je télécharger un dépôt GitHub complet ?",
      answer:
        "Oui, vous pouvez télécharger n'importe quel dépôt GitHub public sous forme de fichier ZIP. Saisissez simplement l'URL du dépôt dans le champ de recherche et cliquez sur le bouton de téléchargement.",
    },
    {
      question: "Est-il possible de télécharger un dossier précis d'un dépôt ?",
      answer:
        "Absolument ! GitHub Folder Downloader vous permet de naviguer dans les dépôts et de télécharger des dossiers précis. Après avoir recherché un dépôt, vous pouvez parcourir son contenu et télécharger n'importe quel dossier.",
    },
    {
      question: "Puis-je télécharger des fichiers individuels ?",
      answer:
        "Oui, vous pouvez télécharger des fichiers individuels depuis n'importe quel dépôt GitHub public. Accédez au fichier souhaité et utilisez le bouton de téléchargement pour l'enregistrer sur votre appareil.",
    },
    {
      question: "Ai-je besoin d'un compte GitHub pour utiliser GitHub Folder Downloader ?",
      answer:
        "Non, GitHub Folder Downloader fonctionne sans compte GitHub et sans connexion. Vous pouvez télécharger librement et anonymement des dépôts, dossiers et fichiers publics.",
    },
    {
      question: "Y a-t-il des limites d'utilisation avec GitHub Folder Downloader ?",
      answer:
        "GitHub Folder Downloader utilise l'API GitHub, qui impose des limites de requêtes aux utilisateurs anonymes. Si vous rencontrez une limite, réessayez plus tard ou connectez-vous avec votre compte GitHub pour bénéficier de limites plus élevées.",
    },
    {
      question: "GitHub Folder Downloader fonctionne-t-il avec les dépôts privés ?",
      answer:
        "GitHub Folder Downloader ne peut accéder qu'aux dépôts publics. Les dépôts privés nécessitent une authentification et des autorisations spécifiques qui ne sont pas prises en charge actuellement.",
    },
  ],

  about: {
    metaTitle: "À propos | GitHub Folder Downloader",
    metaDescription: "En savoir plus sur GitHub Folder Downloader et notre mission.",
    title: "À propos de GitHub Folder Downloader",
    subtitle:
      "Un outil simple pour télécharger des dépôts, dossiers et fichiers GitHub sans Git",
    whatTitle: "Qu'est-ce que GitHub Folder Downloader ?",
    whatDesc: "Votre solution tout-en-un pour télécharger facilement du contenu GitHub",
    whatP1:
      "GitHub Folder Downloader est un outil léger, entièrement côté client, conçu pour faciliter le téléchargement de contenu GitHub pour tous. Que vous ayez besoin d'un dépôt entier, d'un dossier précis ou d'un seul fichier, GitHub Folder Downloader simplifie le processus sans authentification ni configuration complexe.",
    whatP2:
      "Pensé pour la simplicité, GitHub Folder Downloader offre une interface intuitive qui fonctionne sur tous les appareils. Collez une URL GitHub, parcourez la structure du dépôt et téléchargez ce dont vous avez besoin en un seul clic.",
    quickActions: "Actions rapides",
    tryNow: "Essayer maintenant",
    tryNowAria: "Essayez GitHub Folder Downloader maintenant",
    viewGuide: "Voir le guide",
    viewGuideAria: "Voir le guide d'utilisation",
    keyFeatures: "Fonctionnalités clés",
    repoTitle: "Téléchargement de dépôts",
    repoDesc:
      "Téléchargez des dépôts entiers en un seul clic. Idéal pour démarrer de nouveaux projets ou étudier des bases de code.",
    folderTitle: "Téléchargement de dossiers",
    folderDesc:
      "Seules certaines parties d'un projet vous intéressent ? Accédez à n'importe quel dossier et téléchargez uniquement ce dont vous avez besoin, compressé dans un fichier zip pratique.",
    fileTitle: "Téléchargement de fichiers",
    fileDesc:
      "Besoin d'un seul fichier ? GitHub Folder Downloader permet de télécharger facilement des fichiers individuels sans cloner tout le dépôt.",
    howTitle: "Comment ça marche",
    howP1:
      "GitHub Folder Downloader utilise l'API REST de GitHub pour récupérer les informations et le contenu des dépôts. Il fonctionne entièrement dans votre navigateur, sans serveur backend. Il est donc rapide, sûr et facile à utiliser.",
    howP2:
      "Pour les dépôts et les gros dossiers, GitHub Folder Downloader s'appuie sur la fonction de téléchargement zip native de GitHub. Pour les fichiers individuels et les petits dossiers, il récupère et empaquette le contenu à la demande avec JSZip.",
    howP3:
      "Vos téléchargements récents sont stockés localement dans votre navigateur via localStorage, ce qui vous permet d'accéder à vos dépôts favoris sans avoir à les rechercher à nouveau.",
    readGuide: "Lire le guide complet",
    whyTitle: "Pourquoi utiliser GitHub Folder Downloader ?",
    noGitTitle: "Git non requis",
    noGitDesc:
      "Téléchargez des dépôts sans installer Git ni apprendre ses commandes",
    selectiveTitle: "Téléchargements sélectifs",
    selectiveDesc:
      "Téléchargez uniquement les parties du dépôt dont vous avez réellement besoin",
    noAuthTitle: "Sans authentification",
    noAuthDesc: "Accédez aux dépôts publics sans créer de compte GitHub",
    mobileTitle: "Adapté aux mobiles",
    mobileDesc:
      "Téléchargez du contenu GitHub depuis n'importe quel appareil, y compris smartphones et tablettes",
    startNow: "Commencer à utiliser GitHub Folder Downloader",
  },

  guide: {
    metaTitle: "Guide | GitHub Folder Downloader",
    metaDescription:
      "Guide étape par étape pour utiliser GitHub Folder Downloader et télécharger du code GitHub.",
    title: "Guide d'utilisation",
    subtitle: "Apprenez à utiliser GitHub Folder Downloader efficacement",
    gettingStarted: "Premiers pas",
    step1Title: "Trouvez un dépôt GitHub",
    step1Desc:
      "Commencez par trouver le dépôt, dossier ou fichier GitHub que vous souhaitez télécharger. Vous aurez besoin de l'URL figurant dans la barre d'adresse de votre navigateur.",
    exampleUrls: "Exemples d'URL",
    step2Title: "Saisissez l'URL",
    step2Desc:
      "Collez l'URL dans le champ de saisie de la page d'accueil de GitHub Folder Downloader et cliquez sur « Explorer ».",
    explore: "Explorer",
    step2Note:
      "GitHub Folder Downloader détecte automatiquement s'il s'agit d'un dépôt, d'un dossier ou d'un fichier et affiche le contenu approprié.",
    step3Title: "Naviguez et téléchargez",
    step3Desc: "Une fois le contenu du dépôt chargé, vous pouvez :",
    dlRepoTitle: "Télécharger le dépôt entier",
    dlRepoDesc:
      "Utilisez le bouton « Télécharger le dépôt entier » en bas de la page.",
    navTitle: "Parcourir les dossiers",
    navDesc:
      "Cliquez sur le nom ou l'icône d'un dossier pour y accéder. Utilisez le fil d'Ariane ou le bouton « Remonter au dossier parent » pour revenir en arrière.",
    dlFolderTitle: "Télécharger un dossier précis",
    dlFolderDesc:
      "Accédez au dossier et utilisez le bouton « Télécharger ce dossier ». Le dossier sera téléchargé sous forme de fichier ZIP.",
    dlFileTitle: "Télécharger des fichiers individuels",
    dlFileDesc:
      "Cliquez sur l'icône de téléchargement à côté d'un fichier pour le télécharger directement.",
    recentTitle: "Téléchargements récents",
    recentDesc:
      "GitHub Folder Downloader garde une trace de vos téléchargements récents pour vous permettre d'accéder facilement aux dépôts déjà téléchargés.",
    accessTitle: "Accéder aux téléchargements récents",
    accessDesc:
      "Vos téléchargements récents s'affichent sur la page d'accueil. Cliquez sur un élément pour accéder directement à ce dépôt, dossier ou fichier.",
    manageTitle: "Gérer votre historique",
    manageDesc:
      "Vous pouvez supprimer des éléments de l'historique un par un ou l'effacer entièrement à l'aide des boutons de la section Téléchargements récents.",
    tipsTitle: "Trucs et astuces",
    directTitle: "Accès direct",
    directDesc:
      "Vous pouvez coller directement des URL de dossiers ou de fichiers GitHub pour accéder immédiatement à cet emplacement dans GitHub Folder Downloader.",
    darkTitle: "Mode sombre",
    darkDesc:
      "Basculez entre les modes clair et sombre avec le bouton de thème de la barre de navigation pour réduire la fatigue visuelle.",
    mobileTitle: "Utilisation sur mobile",
    mobileDesc:
      "GitHub Folder Downloader est entièrement responsive et fonctionne sur mobile, pour télécharger du contenu GitHub où que vous soyez.",
    rateTitle: "Limites de l'API",
    rateDesc:
      "L'API GitHub limite les requêtes non authentifiées. En cas d'erreur, patientez quelques minutes avant de réessayer.",
  },

  notFound: {
    metaTitle: "404 - Page introuvable | GitHub Folder Downloader",
    metaDescription: "La page que vous recherchez n'existe pas.",
    title: "Page introuvable",
    desc: "Désolé, nous n'avons pas trouvé la page que vous recherchez. Elle a peut-être été déplacée ou supprimée.",
    home: "Retour à l'accueil",
    guide: "Voir le guide",
  },

  explorer: {
    placeholder: "Saisissez une URL GitHub (ex. : https://github.com/user/repo)",
    loading: "Chargement...",
    explore: "Explorer",
    backToSearch: "Retour à la recherche",
    noDescription: "Aucune description disponible",
    stars: (n) => `${n} étoiles`,
    forks: (n) => `${n} forks`,
    watchers: (n) => `${n} observateurs`,
    lastUpdated: (date) => `Dernière mise à jour : ${date}`,
    root: "Racine",
    upToParent: "Remonter au dossier parent",
    emptyDir: "Ce dossier est vide",
    downloadDirectory: "Télécharger ce dossier",
    downloadRepository: "Télécharger le dépôt entier",
    loadingFile: "Chargement du contenu du fichier...",
    videoUnsupported: "Votre navigateur ne prend pas en charge la balise vidéo.",
    audioUnsupported: "Votre navigateur ne prend pas en charge la balise audio.",
    binaryFile: (kb) => `Fichier binaire (${kb} Ko)`,
    binaryNoPreview:
      "Ce type de fichier ne peut pas être prévisualisé en texte. Cliquez sur télécharger pour l'enregistrer.",
  },

  recent: {
    title: "Téléchargements récents",
    empty: "Aucun téléchargement récent",
    emptyHint: "Votre historique de téléchargements apparaîtra ici",
    clearAll: "Tout effacer",
  },

  toast: {
    error: "Erreur",
    downloadError: "Erreur de téléchargement",
    navigationError: "Erreur de navigation",
    fileDownloaded: "Fichier téléchargé",
    directoryDownloaded: "Dossier téléchargé",
    downloadComplete: "Téléchargement terminé",
    repoDownloadStarted: "Téléchargement du dépôt lancé",
    successfullyDownloaded: (name) => `${name} a été téléchargé avec succès`,
    downloading: (name) => `Téléchargement de ${name}`,
  },

  legal: {
    lastUpdated: (date) => `Dernière mise à jour : ${date}`,
    englishOnly: "Ce document est fourni en anglais. La version anglaise est la version officielle et juridiquement contraignante.",
    privacyMeta: "Comment GitHub Folder Downloader traite vos données, les cookies et la publicité (y compris Google AdSense).",
    termsMeta: "Les conditions générales d'utilisation de GitHub Folder Downloader.",
    disclaimerMeta: "Avertissements importants concernant GitHub Folder Downloader, le contenu GitHub et la publicité.",
  },

  contact: {
    metaTitle: "Contact | GitHub Folder Downloader",
    metaDescription: "Contactez l'équipe GitHub Folder Downloader pour vos questions, retours, signalements de bugs ou demandes liées à la confidentialité.",
    title: "Nous contacter",
    subtitle: "Questions, retours, bugs ou demandes de confidentialité ? Nous serions ravis de vous lire.",
    emailTitle: "E-mail",
    emailDesc: "Le moyen le plus rapide de nous joindre. Nous répondons généralement sous 2 à 3 jours ouvrés.",
    formTitle: "Envoyer un message",
    formDesc: "Remplissez le formulaire : il s'ouvrira dans votre messagerie, prêt à être envoyé.",
    name: "Votre nom",
    email: "Votre e-mail",
    subject: "Objet",
    message: "Message",
    send: "Envoyer le message",
    formNote: "GitHub Folder Downloader n'enregistre rien de ce que vous saisissez ici. Le message est envoyé depuis votre propre messagerie.",
    websiteTitle: "Site du créateur",
    websiteDesc: "Vous pouvez aussi contacter le créateur, Rajkumar Prince, via son site personnel.",
    visitWebsite: "Visiter le site",
  },

  errors: {
    unknown: "Une erreur inconnue s'est produite",
    noDownloadUrl: "Aucune URL de téléchargement disponible pour ce fichier",
    invalidUrl: "URL GitHub invalide",
    invalidFileUrl: "URL de fichier GitHub invalide",
    fetchRepo: "Impossible de récupérer le dépôt",
    fetchRepoData: "Impossible de récupérer les données du dépôt",
    fetchContents: "Impossible de récupérer le contenu",
    fetchFile: "Impossible de récupérer le fichier",
    fetchFileData: "Impossible de récupérer les données du fichier",
    fetchFileContent: "Impossible de récupérer le contenu du fichier",
    fetchFolder: "Impossible de récupérer le contenu du dossier",
    downloadFile: "Échec du téléchargement du fichier",
    downloadFolder: "Échec du téléchargement du dossier",
    downloadDirectory: "Échec du téléchargement du répertoire",
    downloadRepository: "Échec du téléchargement du dépôt",
    downloadItem: "Échec du téléchargement de l'élément",
    navigateFolder: "Impossible d'accéder au dossier",
    navigateParent: "Impossible d'accéder au dossier parent",
    loadFile: "Impossible de charger le fichier",
    loadImage: "Impossible de charger l'aperçu de l'image",
    loadVideo: "Impossible de charger l'aperçu de la vidéo",
    loadAudio: "Impossible de charger l'aperçu audio",
  },
};

export default fr;
