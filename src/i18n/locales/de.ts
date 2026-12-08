import type { Messages } from "./en";

const de: Messages = {
  languageName: "Deutsch",

  blog: {
    nav: "Blog",
    indexMetaTitle: "Anleitungen zum GitHub-Download | GitHub Folder Downloader",
    indexMetaDescription:
      "Schritt-für-Schritt-Anleitungen zum Herunterladen von GitHub-Repositories, einzelnen Dateien und Ordnern, mit oder ohne Git. Klar erklärt für Einsteiger.",
    indexTitle: "Blog",
    indexSubtitle: "Schritt-für-Schritt-Anleitungen zum Herunterladen von Repositories, Dateien und Ordnern von GitHub.",
    breadcrumb: "Brotkrumennavigation",
    toc: "Auf dieser Seite",
    published: (date) => `Veröffentlicht am ${date}`,
    updated: (date) => `Aktualisiert am ${date}`,
    minRead: (n) => `${n} Min. Lesezeit`,
    by: "Von",
    faqTitle: "Häufige Fragen",
    related: "Verwandte Anleitungen",
    readMore: "Anleitung lesen",
    allArticles: "Alle Artikel",
    moreGuides: "Weitere Anleitungen",
    linkRepo: "GitHub-Repository herunterladen",
    linkFileFolder: "Einzelne Datei oder Ordner von GitHub herunterladen",
    linkMeaning: "Was bedeutet GitHub? Bedeutung und Definition",
  },

  nav: {
    home: "Startseite",
    about: "Über uns",
    guide: "Anleitung",
    github: "GitHub",
    createdBy: "Erstellt von Rajkumar Prince",
    visitCreator: "Website des Erstellers besuchen",
    toggleTheme: "Design wechseln",
    light: "Hell",
    dark: "Dunkel",
    system: "System",
    changeLanguage: "Sprache ändern",
    contact: "Kontakt",
  },

  footer: {
    rights: (year) => `© ${year} GitHub Folder Downloader. Alle Rechte vorbehalten.`,
    createdBy: "Erstellt von",
    legalNav: "Rechtliches",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
    disclaimer: "Haftungsausschluss",
  },

  home: {
    metaTitle: "GitHub Folder Downloader - GitHub-Repos ohne Git herunterladen",
    metaDescription:
      "Lade GitHub-Repositories, Dateien und Ordner ohne Git herunter. Kostenlos, schnell und sicher.",
    heroAria: "Hauptbereich mit dem GitHub-Downloader",
    heroTitle: "GitHub-Code ganz einfach herunterladen",
    heroSubtitle:
      "Lade jedes öffentliche GitHub-Repository, jeden Ordner oder jede Datei ganz einfach herunter – ohne Git oder Kommandozeile. Ideal für Entwickler, Studierende und Code-Begeisterte.",
    mainActions: "Hauptaktionen",
    getStarted: "Loslegen",
    getStartedAria: "Mit dem Herunterladen von GitHub-Repositories beginnen",
    learnHow: "So funktioniert es",
    learnHowAria: "Erfahre, wie GitHub Folder Downloader funktioniert",
    keyFeatures: "Wichtige Funktionen",
    noAuth: "Keine Anmeldung erforderlich",
    freeOpenSource: "100 % kostenlos & Open Source",
    recentTitle: "Letzte Downloads",
    recentSubtitle:
      "Dein Download-Verlauf wird lokal gespeichert, damit du schnell darauf zugreifen kannst",
    badge: "Einfach & leistungsstark",
    featuresTitle: "Alles, was du zum Erkunden von GitHub-Repositories brauchst",
    featuresSubtitle:
      "Mit GitHub Folder Downloader kannst du Code von GitHub ganz einfach durchsuchen und herunterladen – ohne technisches Wissen oder spezielle Tools. Ideal für Entwickler, Studierende und alle, die mit Code arbeiten.",
    featureList: "Funktionsliste",
    repoTitle: "Repository-Downloads",
    repoDesc:
      "Lade komplette Repositories mit einem Klick herunter. Ideal zum Erkunden von Code und zum Lernen.",
    folderTitle: "Ordner-Downloads",
    folderDesc:
      "Lade bestimmte Ordner als ZIP-Archiv herunter. Hol dir aus großen Projekten nur das, was du brauchst.",
    fileTitle: "Datei-Downloads",
    fileDesc:
      "Lade einzelne Dateien direkt auf dein Gerät herunter. Ganze Repositories müssen nicht geklont werden.",
    historyTitle: "Download-Verlauf",
    historyDesc:
      "Behalte deine letzten Downloads im Blick. Verliere nützliche Repositories nie aus den Augen.",
    faqTitle: "Häufig gestellte Fragen",
    faqSubtitle: "Häufige Fragen zur Nutzung von GitHub Folder Downloader für GitHub-Downloads",
  },

  faq: [
    {
      question: "Kann ich ein komplettes GitHub-Repository herunterladen?",
      answer:
        "Ja, du kannst jedes öffentliche GitHub-Repository als ZIP-Datei herunterladen. Gib einfach die Repository-URL in das Suchfeld ein und klicke auf die Download-Schaltfläche.",
    },
    {
      question:
        "Ist es möglich, einen bestimmten Ordner aus einem Repository herunterzuladen?",
      answer:
        "Auf jeden Fall! Mit GitHub Folder Downloader kannst du durch Repositories navigieren und bestimmte Ordner herunterladen. Nachdem du ein Repository gesucht hast, kannst du dessen Inhalt durchsuchen und jeden benötigten Ordner herunterladen.",
    },
    {
      question: "Kann ich einzelne Dateien herunterladen?",
      answer:
        "Ja, du kannst einzelne Dateien aus jedem öffentlichen GitHub-Repository herunterladen. Navigiere zur gewünschten Datei und speichere sie über die Download-Schaltfläche auf deinem Gerät.",
    },
    {
      question: "Brauche ich ein GitHub-Konto, um GitHub Folder Downloader zu nutzen?",
      answer:
        "Nein, GitHub Folder Downloader funktioniert ohne GitHub-Konto und ohne Anmeldung. Du kannst öffentliche Repositories, Ordner und Dateien frei und anonym herunterladen.",
    },
    {
      question: "Gibt es bei GitHub Folder Downloader Nutzungsbeschränkungen?",
      answer:
        "GitHub Folder Downloader nutzt die GitHub-API, die für anonyme Nutzer Anfragelimits hat. Wenn du an ein Limit stößt, versuche es später erneut oder melde dich mit deinem GitHub-Konto an, um höhere Limits zu erhalten.",
    },
    {
      question: "Funktioniert GitHub Folder Downloader mit privaten Repositories?",
      answer:
        "GitHub Folder Downloader kann nur auf öffentliche Repositories zugreifen. Private Repositories erfordern eine Authentifizierung und bestimmte Berechtigungen, die dieses Tool derzeit nicht unterstützt.",
    },
  ],

  about: {
    metaTitle: "Über uns | GitHub Folder Downloader",
    metaDescription: "Erfahre mehr über GitHub Folder Downloader und unsere Mission.",
    title: "Über GitHub Folder Downloader",
    subtitle:
      "Ein einfaches Tool zum Herunterladen von GitHub-Repositories, Ordnern und Dateien ohne Git",
    whatTitle: "Was ist GitHub Folder Downloader?",
    whatDesc: "Deine Komplettlösung zum einfachen Herunterladen von GitHub-Inhalten",
    whatP1:
      "GitHub Folder Downloader ist ein schlankes, reines Frontend-Tool, das das Herunterladen von GitHub-Inhalten für alle einfacher macht. Ob du ein ganzes Repository, einen bestimmten Ordner oder nur eine einzelne Datei brauchst – GitHub Folder Downloader vereinfacht den Vorgang ohne Anmeldung oder komplizierte Einrichtung.",
    whatP2:
      "GitHub Folder Downloader wurde mit Fokus auf Einfachheit entwickelt und bietet eine intuitive Oberfläche, die auf allen Geräten funktioniert. Füge einfach eine GitHub-URL ein, navigiere durch die Repository-Struktur und lade mit einem Klick herunter, was du brauchst.",
    quickActions: "Schnellaktionen",
    tryNow: "Jetzt ausprobieren",
    tryNowAria: "GitHub Folder Downloader jetzt ausprobieren",
    viewGuide: "Anleitung ansehen",
    viewGuideAria: "Benutzeranleitung ansehen",
    keyFeatures: "Wichtige Funktionen",
    repoTitle: "Repository-Downloads",
    repoDesc:
      "Lade ganze Repositories mit einem Klick herunter. Ideal, um mit neuen Projekten zu starten oder Codebasen zu studieren.",
    folderTitle: "Ordner-Downloads",
    folderDesc:
      "Dich interessieren nur bestimmte Teile eines Projekts? Navigiere zu einem beliebigen Ordner und lade nur das herunter, was du brauchst – komprimiert in einer praktischen ZIP-Datei.",
    fileTitle: "Datei-Downloads",
    fileDesc:
      "Du brauchst nur eine einzelne Datei? Mit GitHub Folder Downloader lädst du einzelne Dateien herunter, ohne das gesamte Repository klonen zu müssen.",
    howTitle: "So funktioniert es",
    howP1:
      "GitHub Folder Downloader nutzt die GitHub-REST-API, um Repository-Informationen und -Inhalte abzurufen. Es läuft vollständig im Browser, ohne Backend-Server. Dadurch ist es schnell, sicher und einfach zu bedienen.",
    howP2:
      "Für Repositories und große Ordner nutzt GitHub Folder Downloader die native ZIP-Download-Funktion von GitHub. Einzelne Dateien und kleinere Ordner werden bei Bedarf mit JSZip abgerufen und gepackt.",
    howP3:
      "Deine letzten Downloads werden lokal in deinem Browser per localStorage gespeichert, sodass du häufig genutzte Repositories aufrufen kannst, ohne erneut danach suchen zu müssen.",
    readGuide: "Vollständige Anleitung lesen",
    whyTitle: "Warum GitHub Folder Downloader?",
    noGitTitle: "Kein Git erforderlich",
    noGitDesc:
      "Lade Repositories herunter, ohne Git zu installieren oder Git-Befehle zu lernen",
    selectiveTitle: "Gezielte Downloads",
    selectiveDesc:
      "Lade nur die Teile eines Repositorys herunter, die du wirklich brauchst",
    noAuthTitle: "Keine Anmeldung",
    noAuthDesc: "Greife ohne GitHub-Konto auf öffentliche Repositories zu",
    mobileTitle: "Mobilfreundlich",
    mobileDesc:
      "Lade GitHub-Inhalte von jedem Gerät herunter, auch von Smartphones und Tablets",
    startNow: "Jetzt mit GitHub Folder Downloader starten",
  },

  guide: {
    metaTitle: "Anleitung | GitHub Folder Downloader",
    metaDescription:
      "Schritt-für-Schritt-Anleitung zum Herunterladen von GitHub-Code mit GitHub Folder Downloader.",
    title: "Benutzeranleitung",
    subtitle: "Lerne, GitHub Folder Downloader effizient zu nutzen",
    gettingStarted: "Erste Schritte",
    step1Title: "Finde ein GitHub-Repository",
    step1Desc:
      "Suche zuerst das GitHub-Repository, den Ordner oder die Datei, die du herunterladen möchtest. Du brauchst die URL aus der Adressleiste deines Browsers.",
    exampleUrls: "Beispiel-URLs",
    step2Title: "URL eingeben",
    step2Desc:
      "Füge die URL in das Eingabefeld auf der GitHub Folder Downloader-Startseite ein und klicke auf „Erkunden“.",
    explore: "Erkunden",
    step2Note:
      "GitHub Folder Downloader erkennt automatisch, ob du auf ein Repository, einen Ordner oder eine Datei zugreifen möchtest, und zeigt dir die passenden Inhalte an.",
    step3Title: "Navigieren und herunterladen",
    step3Desc: "Sobald der Repository-Inhalt geladen ist, kannst du:",
    dlRepoTitle: "Das gesamte Repository herunterladen",
    dlRepoDesc:
      "Nutze die Schaltfläche „Gesamtes Repository herunterladen“ unten auf der Seite.",
    navTitle: "Durch Ordner navigieren",
    navDesc:
      "Klicke auf Ordnernamen oder -symbole, um in Verzeichnisse zu wechseln. Mit der Pfadnavigation oder der Schaltfläche „Zum übergeordneten Verzeichnis“ gelangst du zurück.",
    dlFolderTitle: "Einen bestimmten Ordner herunterladen",
    dlFolderDesc:
      "Navigiere zum Ordner und nutze die Schaltfläche „Dieses Verzeichnis herunterladen“. Der Ordner wird als ZIP-Datei heruntergeladen.",
    dlFileTitle: "Einzelne Dateien herunterladen",
    dlFileDesc:
      "Klicke auf das Download-Symbol neben einer Datei, um sie direkt herunterzuladen.",
    recentTitle: "Letzte Downloads",
    recentDesc:
      "GitHub Folder Downloader merkt sich deine letzten Downloads, damit du bereits heruntergeladene Repositories leicht wiederfindest.",
    accessTitle: "Auf letzte Downloads zugreifen",
    accessDesc:
      "Deine letzten Downloads werden auf der Startseite angezeigt. Klicke auf einen Eintrag, um direkt zu diesem Repository, Ordner oder dieser Datei zu gelangen.",
    manageTitle: "Verlauf verwalten",
    manageDesc:
      "Du kannst einzelne Einträge aus dem Verlauf entfernen oder den gesamten Verlauf über die Schaltflächen im Bereich „Letzte Downloads“ löschen.",
    tipsTitle: "Tipps und Tricks",
    directTitle: "Direktzugriff",
    directDesc:
      "Du kannst Ordner- oder Datei-URLs von GitHub direkt einfügen, um sofort zu dieser Stelle in GitHub Folder Downloader zu springen.",
    darkTitle: "Dunkelmodus",
    darkDesc:
      "Wechsle mit der Design-Schaltfläche in der oberen Navigationsleiste zwischen hellem und dunklem Modus, um die Augen zu schonen.",
    mobileTitle: "Mobile Nutzung",
    mobileDesc:
      "GitHub Folder Downloader ist vollständig responsiv und funktioniert auf Mobilgeräten, sodass du GitHub-Inhalte auch unterwegs herunterladen kannst.",
    rateTitle: "API-Ratenlimits",
    rateDesc:
      "Die GitHub-API begrenzt nicht authentifizierte Anfragen. Wenn Fehler auftreten, warte ein paar Minuten und versuche es dann erneut.",
  },

  notFound: {
    metaTitle: "404 - Seite nicht gefunden | GitHub Folder Downloader",
    metaDescription: "Die gesuchte Seite existiert nicht.",
    title: "Seite nicht gefunden",
    desc: "Leider konnten wir die gesuchte Seite nicht finden. Sie wurde möglicherweise verschoben oder gelöscht.",
    home: "Zur Startseite",
    guide: "Anleitung ansehen",
  },

  explorer: {
    placeholder: "GitHub-URL eingeben (z. B. https://github.com/user/repo)",
    loading: "Wird geladen...",
    explore: "Erkunden",
    backToSearch: "Zurück zur Suche",
    noDescription: "Keine Beschreibung verfügbar",
    stars: (n) => `${n} Sterne`,
    forks: (n) => `${n} Forks`,
    watchers: (n) => `${n} Beobachter`,
    lastUpdated: (date) => `Zuletzt aktualisiert: ${date}`,
    root: "Stammverzeichnis",
    upToParent: "Zum übergeordneten Verzeichnis",
    emptyDir: "Dieses Verzeichnis ist leer",
    downloadDirectory: "Dieses Verzeichnis herunterladen",
    downloadRepository: "Gesamtes Repository herunterladen",
    loadingFile: "Dateiinhalt wird geladen...",
    videoUnsupported: "Dein Browser unterstützt das Video-Tag nicht.",
    audioUnsupported: "Dein Browser unterstützt das Audio-Tag nicht.",
    binaryFile: (kb) => `Binärdatei (${kb} KB)`,
    binaryNoPreview:
      "Dieser Dateityp kann nicht als Text angezeigt werden. Klicke auf Herunterladen, um die Datei zu speichern.",
  },

  recent: {
    title: "Letzte Downloads",
    empty: "Keine letzten Downloads",
    emptyHint: "Dein Download-Verlauf wird hier angezeigt",
    clearAll: "Alle löschen",
  },

  toast: {
    error: "Fehler",
    downloadError: "Download-Fehler",
    navigationError: "Navigationsfehler",
    fileDownloaded: "Datei heruntergeladen",
    directoryDownloaded: "Verzeichnis heruntergeladen",
    downloadComplete: "Download abgeschlossen",
    repoDownloadStarted: "Repository-Download gestartet",
    successfullyDownloaded: (name) => `${name} wurde erfolgreich heruntergeladen`,
    downloading: (name) => `${name} wird heruntergeladen`,
  },

  legal: {
    lastUpdated: (date) => `Zuletzt aktualisiert: ${date}`,
    englishOnly: "Dieses Dokument wird auf Englisch bereitgestellt. Die englische Fassung ist die offizielle und rechtlich verbindliche Fassung.",
    privacyMeta: "Wie GitHub Folder Downloader mit deinen Daten, Cookies und Werbung (einschließlich Google AdSense) umgeht.",
    termsMeta: "Die Nutzungsbedingungen von GitHub Folder Downloader.",
    disclaimerMeta: "Wichtige Hinweise zu GitHub Folder Downloader, GitHub-Inhalten und Werbung.",
  },

  contact: {
    metaTitle: "Kontakt | GitHub Folder Downloader",
    metaDescription: "Kontaktiere das GitHub Folder Downloader-Team bei Fragen, Feedback, Fehlermeldungen oder Datenschutzanfragen.",
    title: "Kontakt",
    subtitle: "Fragen, Feedback, Fehler oder Datenschutzanfragen? Wir freuen uns auf deine Nachricht.",
    emailTitle: "E-Mail",
    emailDesc: "Der schnellste Weg zu uns. Wir antworten in der Regel innerhalb von 2–3 Werktagen.",
    formTitle: "Nachricht senden",
    formDesc: "Fülle das Formular aus – es öffnet sich versandbereit in deinem E-Mail-Programm.",
    name: "Dein Name",
    email: "Deine E-Mail",
    subject: "Betreff",
    message: "Nachricht",
    send: "Nachricht senden",
    formNote: "GitHub Folder Downloader speichert nichts von dem, was du hier eingibst. Die Nachricht wird über dein eigenes E-Mail-Programm gesendet.",
    websiteTitle: "Website des Erstellers",
    websiteDesc: "Du kannst den Ersteller, Rajkumar Prince, auch über seine persönliche Website erreichen.",
    visitWebsite: "Website besuchen",
  },

  errors: {
    unknown: "Ein unbekannter Fehler ist aufgetreten",
    noDownloadUrl: "Für diese Datei ist keine Download-URL verfügbar",
    invalidUrl: "Ungültige GitHub-URL",
    invalidFileUrl: "Ungültige GitHub-Datei-URL",
    fetchRepo: "Repository konnte nicht abgerufen werden",
    fetchRepoData: "Repository-Daten konnten nicht abgerufen werden",
    fetchContents: "Inhalte konnten nicht abgerufen werden",
    fetchFile: "Datei konnte nicht abgerufen werden",
    fetchFileData: "Dateidaten konnten nicht abgerufen werden",
    fetchFileContent: "Dateiinhalt konnte nicht abgerufen werden",
    fetchFolder: "Ordnerinhalt konnte nicht abgerufen werden",
    downloadFile: "Datei konnte nicht heruntergeladen werden",
    downloadFolder: "Ordner konnte nicht heruntergeladen werden",
    downloadDirectory: "Verzeichnis konnte nicht heruntergeladen werden",
    downloadRepository: "Repository konnte nicht heruntergeladen werden",
    downloadItem: "Element konnte nicht heruntergeladen werden",
    navigateFolder: "Ordner konnte nicht geöffnet werden",
    navigateParent: "Übergeordneter Ordner konnte nicht geöffnet werden",
    loadFile: "Datei konnte nicht geladen werden",
    loadImage: "Bildvorschau konnte nicht geladen werden",
    loadVideo: "Videovorschau konnte nicht geladen werden",
    loadAudio: "Audiovorschau konnte nicht geladen werden",
  },
};

export default de;
