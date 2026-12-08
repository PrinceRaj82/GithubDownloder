import type { PostContent } from "../types";

const post: PostContent = {
  title: "GitHub: Bedeutung des Namens, Definition und wofür man es nutzt",
  metaTitle: "Was bedeutet GitHub? Bedeutung und Definition",
  description:
    "GitHub ist keine Abkürzung: Der Name verbindet Git und Hub. Erfahren Sie, was GitHub bedeutet, wie es sich von Git unterscheidet und wofür man es nutzt.",
  excerpt:
    "GitHub ist kein Akronym. Was der Name bedeutet, woher das Wort Git kommt, wie sich GitHub von Git unterscheidet und wofür Menschen es nutzen.",
  quickAnswer: {
    title: "Kurze Antwort",
    text: "GitHub hat keine offizielle Langform. Der Name verbindet Git, ein Werkzeug zur Versionsverwaltung, und Hub, also einen zentralen Treffpunkt. GitHub bedeutet \"ein Hub für Git\": eine Website, auf der Menschen Code in Git-Repositories speichern, teilen und gemeinsam daran arbeiten.",
  },
  blocks: [
    {
      type: "p",
      text: "Viele suchen nach der Langform von GitHub, als wäre es ein Akronym wie HTML oder CPU. Das ist es nicht, und die Geschichte hinter dem Namen erklärt auch, was GitHub macht.",
    },

    { type: "h2", id: "full-form", text: "Hat GitHub eine Langform?" },
    { type: "p", text: "Nein. GitHub ist ein Markenname aus zwei Wörtern:" },
    {
      type: "table",
      head: ["Teil", "Bedeutung"],
      rows: [
        ["Git", "Ein kostenloses Versionsverwaltungssystem, das jede Änderung an einer Reihe von Dateien festhält. Linus Torvalds hat es 2005 entwickelt, um den Quellcode des Linux-Kernels zu verwalten."],
        ["Hub", "Englisch für einen zentralen Ort, an dem Menschen oder Dinge zusammenkommen, etwa ein Drehkreuz am Flughafen."],
      ],
    },
    {
      type: "p",
      text: "Zusammen ergibt das einen zentralen Ort für Projekte, die Git verwenden. Quizseiten und Listen zur Vorbereitung auf Vorstellungsgespräche nennen manchmal Langformen wie \"Global Information Tracker Hub\". GitHub hat sie nie verwendet.",
    },

    { type: "h2", id: "git-name", text: "Woher der Name Git kommt" },
    {
      type: "p",
      text: "Auch Git ist kein Akronym. Im britischen Slang ist ein \"git\" eine unangenehme oder dumme Person, und Torvalds scherzte, er benenne alle seine Projekte nach sich selbst, angefangen mit Linux. Die ursprüngliche README von Git listet je nach Laune scherzhafte Bedeutungen auf. Wenn das Werkzeug funktioniert, ist es ein \"global information tracker\". Wenn es streikt, schlägt die README einen deutlich derberen Ausdruck vor. Aus diesem Witz stammt die Langform \"global information tracker\", die man im Netz liest.",
    },

    { type: "h2", id: "meaning", text: "Was GitHub ist, einfach erklärt" },
    {
      type: "p",
      text: "GitHub ist eine Website und ein Cloud-Dienst unter github.com, auf dem Menschen Code und andere Dateien online in Git-Repositories speichern. Ein Repository ist der Ordner eines Projekts samt vollständiger Änderungshistorie. Weil es online liegt, können viele Menschen von verschiedenen Orten aus am selben Projekt arbeiten, die Änderungen der anderen prüfen und sehen, wer was wann und warum geändert hat.",
    },
    {
      type: "p",
      text: "Ein brauchbarer Vergleich ist ein Google Drive speziell für Code: Jede Version bleibt erhalten, und es gibt Werkzeuge, um Änderungen zu besprechen und freizugeben, bevor sie übernommen werden.",
    },

    { type: "h2", id: "git-vs-github", text: "Git und GitHub: Was ist der Unterschied?" },
    {
      type: "table",
      head: ["", "Git", "GitHub"],
      rows: [
        ["Was es ist", "Software, die Sie installieren", "Eine Website und ein Cloud-Dienst"],
        ["Wo es läuft", "Auf Ihrem Computer", "Online, auf github.com"],
        ["Entwickelt von", "Linus Torvalds 2005, heute ein Open-Source-Projekt", "GitHub, Inc. 2008, heute im Besitz von Microsoft"],
        ["Kosten", "Kostenlos und Open Source", "Für die meisten Zwecke kostenlos, Bezahlpläne für Teams"],
        ["Braucht das andere?", "Nein", "Ja, es basiert auf Git"],
      ],
    },
    {
      type: "p",
      text: "Sie können Git nutzen, ohne GitHub je zu verwenden. Und GitHub ist nicht der einzige Ort für Git-Repositories: GitLab und Bitbucket erfüllen denselben Zweck.",
    },

    { type: "h2", id: "uses", text: "Wofür wird GitHub genutzt?" },
    {
      type: "ul",
      items: [
        "Code online speichern, mit allen Versionen, damit nichts verloren geht, wenn ein Laptop kaputtgeht.",
        "Teamarbeit. Entwickler schlagen Änderungen in Pull Requests vor, die Kollegen prüfen und freigeben, bevor sie zusammengeführt werden.",
        "Open Source. Projekte wie Python, React oder VS Code werden öffentlich auf GitHub entwickelt, und jeder kann den Code lesen oder eine Korrektur vorschlagen.",
        "Fehler und Ideen mit Issues verfolgen und Arbeit mit Projects planen.",
        "Tests und Deployments automatisch mit GitHub Actions ausführen.",
        "Einfache Websites kostenlos mit GitHub Pages hosten.",
        "Mit KI-Vorschlägen von GitHub Copilot programmieren.",
        "Die eigene Arbeit zeigen. Viele Arbeitgeber schauen sich das GitHub-Profil von Bewerbern an.",
        "Software und Code herunterladen. Viele Open-Source-Programme veröffentlichen ihre Installer auf GitHub, und Sie können ohne Konto [ein ganzes Repository](/blog/download-github-repository) oder [eine einzelne Datei bzw. einen Ordner](/blog/download-file-or-folder-from-github) herunterladen.",
      ],
    },

    { type: "h2", id: "terms", text: "Wichtige GitHub-Begriffe erklärt" },
    {
      type: "table",
      head: ["Begriff", "Bedeutung"],
      rows: [
        ["Repository (Repo)", "Ein Projektordner mit vollständiger Änderungshistorie"],
        ["Commit", "Eine gespeicherte Änderung mit einer kurzen Beschreibung"],
        ["Branch", "Ein separater Arbeitsstrang, um Änderungen zu testen, ohne die Hauptversion anzufassen"],
        ["Fork", "Ihre eigene Kopie des Repositorys einer anderen Person auf GitHub"],
        ["Klonen", "Ein Repository mit Git herunterladen, samt Historie"],
        ["Pull Request", "Eine Anfrage, Ihre Änderungen in ein Projekt zu übernehmen"],
        ["Issue", "Ein Fehlerbericht, eine Aufgabe oder Idee zu einem Repository"],
        ["Star", "Ein Lesezeichen und ein grober Hinweis darauf, wie beliebt ein Projekt ist"],
        ["README", "Die Datei auf der Startseite eines Repositorys, die das Projekt erklärt"],
      ],
    },

    { type: "h2", id: "history", text: "Kurze Geschichte von GitHub" },
    {
      type: "ul",
      items: [
        "2005: Linus Torvalds veröffentlicht Git.",
        "2008: Tom Preston-Werner, Chris Wanstrath und PJ Hyett starten GitHub im April. Scott Chacon wird oft ebenfalls als Mitgründer genannt.",
        "2018: Im Juni kündigt Microsoft an, GitHub für 7,5 Milliarden Dollar in Aktien zu kaufen. Die Übernahme wird am 26. Oktober abgeschlossen, und GitHub läuft als eigenständige Plattform weiter.",
        "2021: GitHub Copilot, ein KI-Programmierassistent, startet als Vorschau.",
        "2025: GitHubs [Octoverse-Bericht](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) zählt mehr als 180 Millionen Entwickler und rund 630 Millionen Repositories, mit über 36 Millionen neuen Entwicklern in einem Jahr.",
      ],
    },

    { type: "h2", id: "is-it-free", text: "Ist GitHub kostenlos?" },
    {
      type: "p",
      text: "Für die meisten ja. Mit einem kostenlosen Konto können Sie unbegrenzt öffentliche und private Repositories anlegen. Bezahlpläne fügen Funktionen hinzu, die Unternehmen brauchen, etwa erweiterte Sicherheit und Verwaltung. Um öffentlichen Code anzusehen oder herunterzuladen, brauchen Sie kein Konto.",
    },

    { type: "h2", id: "get-started", text: "So starten Sie mit GitHub" },
    {
      type: "ol",
      items: [
        "Legen Sie auf [github.com](https://github.com/signup) ein kostenloses Konto an.",
        "Stöbern Sie in öffentlichen Repositories. Suchen Sie nach einem Thema, das Sie kennen, und lesen Sie die README eines Projekts.",
        "Erstellen Sie mit dem Button `New` Ihr erstes Repository und aktivieren Sie die Option, eine README hinzuzufügen.",
        "Installieren Sie [Git](https://git-scm.com/downloads) oder [GitHub Desktop](https://desktop.github.com/), um auf Ihrem Computer mit Repositories zu arbeiten.",
        "Wenn Sie nur den Code eines Projekts brauchen, können Sie all das überspringen. Unsere Anleitung [GitHub-Repository herunterladen](/blog/download-github-repository) zeigt, wie es geht.",
      ],
    },
    {
      type: "cta",
      title: "Sie brauchen nur einen Ordner aus einem GitHub-Projekt?",
      text: "Fügen Sie einen github.com-Link in den GitHub Folder Downloader ein und laden Sie das Repository, einen Ordner oder eine einzelne Datei als ZIP herunter, ohne Konto.",
      button: "GitHub Folder Downloader testen",
    },
  ],
  faq: [
    {
      q: "Wofür steht GitHub?",
      a: "GitHub hat keine offizielle Langform. Der Name verbindet Git, das Versionsverwaltungssystem, auf dem es basiert, und Hub, also einen zentralen Ort. Langformen wie \"Global Information Tracker Hub\" verwendet GitHub nicht.",
    },
    {
      q: "Wofür steht Git?",
      a: "Auch Git hat keine offizielle Langform. Die README scherzt, dass es \"global information tracker\" bedeutet, wenn es funktioniert, und Linus Torvalds sagte, er habe es nach sich selbst benannt, da \"git\" im britischen Slang eine unangenehme Person bezeichnet.",
    },
    {
      q: "Wem gehört GitHub?",
      a: "Seit Oktober 2018 Microsoft. Microsoft kaufte GitHub für 7,5 Milliarden Dollar in Aktien, und GitHub läuft weiterhin als eigenständige Plattform.",
    },
    {
      q: "Ist GitHub ein soziales Netzwerk?",
      a: "Teilweise. Es gibt Profile, Follower, Stars und Diskussionen, aber im Kern geht es darum, Code zu speichern und daran zu arbeiten.",
    },
    {
      q: "Kann ich GitHub nutzen, ohne zu programmieren?",
      a: "Ja. Autoren, Designer und Forschende nutzen es, um Versionen von Dokumenten und Daten zu verwalten, und jeder kann ohne Konto [öffentliche Projekte herunterladen](/blog/download-github-repository).",
    },
    {
      q: "Ist GitHub sicher?",
      a: "Die Plattform wird von Microsoft betrieben und von Unternehmen jeder Größe genutzt. Den Code darauf kann aber jeder veröffentlichen, prüfen Sie also, wer ein Projekt pflegt, bevor Sie dessen Software ausführen.",
    },
  ],
};

export default post;
