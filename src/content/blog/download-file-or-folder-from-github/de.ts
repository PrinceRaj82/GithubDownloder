import type { PostContent } from "../types";

const post: PostContent = {
  title: "Einzelne Datei oder Ordner von GitHub herunterladen",
  metaTitle: "Datei oder Ordner von GitHub herunterladen",
  description:
    "Laden Sie eine Datei oder einen einzelnen Ordner von GitHub herunter, ohne das ganze Repository zu klonen: Download-Button, Raw-Links, curl, sparse-checkout und ZIP-Tool.",
  excerpt:
    "GitHub hat einen Download-Button für einzelne Dateien, aber keinen für Ordner. So holen Sie genau die Datei oder den Ordner, den Sie brauchen, mit oder ohne Git.",
  quickAnswer: {
    title: "Kurze Antwort",
    text: "Für eine Datei öffnen Sie sie auf GitHub und klicken oben rechts in der Dateiansicht auf das Download-Symbol (`Download raw file`). Für einen Ordner hat GitHub keinen Button: Fügen Sie die URL des Ordners in den [GitHub Folder Downloader](/) ein und erhalten Sie ihn als ZIP, oder verwenden Sie `git sparse-checkout`, wenn Git installiert ist.",
  },
  blocks: [
    {
      type: "p",
      text: "Der Button `Download ZIP` von GitHub liefert immer das ganze Repository. Oft brauchen Sie viel weniger: eine Konfigurationsdatei, ein Skript, einen Datensatz oder den Ordner `examples` eines großen Projekts. Für einzelne Dateien hat GitHub eine eingebaute Lösung. Für Ordner gibt es keine, aber drei Umwege funktionieren gut.",
    },

    { type: "h2", id: "single-file", text: "Eine einzelne Datei von GitHub herunterladen" },
    { type: "h3", text: "Mit dem Download-Button" },
    {
      type: "ol",
      items: [
        "Öffnen Sie das Repository und klicken Sie sich durch die Ordner bis zur Datei.",
        "Klicken Sie auf den Dateinamen, um die Datei zu öffnen.",
        "Klicken Sie in der Leiste über dem Dateiinhalt rechts auf das Download-Symbol. Sein Tooltip lautet `Download raw file`.",
      ],
    },
    {
      type: "p",
      text: "Der Browser speichert die Datei unter ihrem ursprünglichen Namen. Das klappt mit jedem Dateityp: Code, Bilder, PDFs, Tabellen oder ZIP-Archive, die im Repository liegen.",
    },
    {
      type: "note",
      text: "Klicken Sie in der Dateiliste nicht mit der rechten Maustaste auf den Dateinamen und wählen `Link speichern unter`. Damit speichern Sie die GitHub-Webseite der Datei als HTML, und das ist der häufigste Grund, warum sich eine heruntergeladene Datei \"nicht öffnen lässt\" oder beschädigt wirkt.",
    },
    { type: "h3", text: "Mit dem Raw-Button" },
    {
      type: "p",
      text: "Neben dem Download-Symbol gibt es den Button `Raw`. Er zeigt die reine Datei im Browser, ohne die GitHub-Seite drumherum. Bei Textdateien speichern Sie mit `Strg+S` (auf dem Mac `Cmd+S`), oder Sie klicken mit der rechten Maustaste auf `Raw` und wählen `Link speichern unter`. Die Adresse dieser Seite ist zugleich der direkte Link zur Datei, den Sie für die nächste Methode brauchen.",
    },

    { type: "h3", text: "Mit direktem Link, curl oder wget herunterladen" },
    { type: "p", text: "Jede öffentliche Datei auf GitHub hat eine direkte Adresse in diesem Format:" },
    { type: "code", code: "https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file" },
    {
      type: "p",
      text: "Um einen normalen GitHub-Dateilink in einen direkten Link umzuwandeln, ersetzen Sie `github.com` durch `raw.githubusercontent.com` und entfernen `/blob`:",
    },
    {
      type: "code",
      code: "https://github.com/octocat/Hello-World/blob/master/README\nhttps://raw.githubusercontent.com/octocat/Hello-World/master/README",
    },
    {
      type: "p",
      text: "Dieser Link funktioniert in Skripten, Dockerfiles und auf Servern. Mit `curl` oder `wget` speichern Sie die Datei im aktuellen Ordner:",
    },
    {
      type: "code",
      code: "curl -L -O https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file\nwget https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file",
    },
    {
      type: "p",
      text: "Setzen Sie statt des Branches einen Tag-Namen oder einen Commit-SHA ein, um die Datei genau so zu bekommen, wie sie zu diesem Zeitpunkt war. Ein Tag oder Commit ändert sich nicht, der Download bleibt also immer gleich, was ein Branch nicht garantieren kann.",
    },

    { type: "h3", text: "Eine Datei aus einem Release herunterladen" },
    {
      type: "p",
      text: "Installer, `.exe`- und `.apk`-Dateien und andere Builds liegen meist nicht beim Code. Sie hängen an Releases: Öffnen Sie `Releases` in der rechten Seitenleiste des Repositorys und klicken Sie unter `Assets` auf die Datei. Unsere Anleitung zum [Herunterladen eines ganzen Repositorys](/blog/download-github-repository#branch-tag-release) erklärt Releases genauer.",
    },
    {
      type: "p",
      text: "GitHub lädt Dateien einzeln herunter. Brauchen Sie mehrere Dateien aus demselben Ordner, laden Sie besser den Ordner herunter, wie unten beschrieben.",
    },

    { type: "h2", id: "folder", text: "Einen Ordner von GitHub herunterladen" },
    {
      type: "p",
      text: "GitHub hat keinen Download-Button für Ordner. Der Button `Code` auf einer Ordnerseite lädt trotzdem das ganze Repository herunter. Mit diesen drei Optionen bekommen Sie nur den Ordner.",
    },
    { type: "h3", text: "Option 1: GitHub Folder Downloader (ohne Git)" },
    {
      type: "ol",
      items: [
        "Öffnen Sie den Ordner auf GitHub und kopieren Sie die URL aus der Adressleiste. Sie sieht so aus: `https://github.com/OWNER/REPO/tree/BRANCH/path/to/folder`.",
        "Fügen Sie sie auf der [Startseite des GitHub Folder Downloader](/) in das Feld ein und drücken Sie `Explore`.",
        "Klicken Sie auf `Download this directory`. Sie erhalten ein ZIP mit diesem Ordner und allen Unterordnern, sonst nichts.",
      ],
    },
    {
      type: "p",
      text: "In derselben Ansicht können Sie Unterordner öffnen und einzelne Dateien über das Symbol daneben herunterladen. Das Tool läuft in jedem Browser, auch auf dem Smartphone, und braucht kein GitHub-Konto. Es liest öffentliche Repositories über die GitHub-API, die anonymen Nutzern nur eine bestimmte Zahl an Anfragen pro Stunde erlaubt. Bei sehr großen Ordnern kann deshalb eine kurze Wartezeit nötig sein. Die [Anleitung](/guide) zeigt jeden Bildschirm.",
    },
    {
      type: "cta",
      title: "Jeden GitHub-Ordner als ZIP herunterladen",
      text: "Fügen Sie den Link zu einem github.com-Ordner ein und erhalten Sie in Sekunden nur diesen Ordner samt Unterordnern.",
      button: "Jetzt Ordner herunterladen",
    },

    { type: "h3", text: "Option 2: git sparse-checkout" },
    {
      type: "p",
      text: "Mit Git 2.27 oder neuer können Sie ein Repository ohne Dateiinhalte klonen und dann nur den gewünschten Ordner auschecken:",
    },
    {
      type: "code",
      code: "git clone --filter=blob:none --sparse https://github.com/OWNER/REPO.git\ncd REPO\ngit sparse-checkout set path/to/folder",
    },
    {
      type: "p",
      text: "`--filter=blob:none` sorgt dafür, dass Git Dateiinhalte erst bei Bedarf lädt, und `--sparse` beginnt nur mit den Dateien auf der obersten Ebene des Repositorys. `git sparse-checkout set` fügt dann den angegebenen Ordner hinzu. Das Ergebnis ist ein echtes Git-Repository, `git pull` aktualisiert später also nur diesen Ordner. Weitere Ordner fügen Sie mit `git sparse-checkout add anderer/ordner` hinzu.",
    },

    { type: "h3", text: "Option 3: Alles herunterladen und den Ordner behalten" },
    {
      type: "p",
      text: "Bei kleinen Repositories ist der einfachste Weg `Code` und `Download ZIP`, dann das Archiv entpacken und nur den benötigten Ordner behalten. Unsere Anleitung [GitHub-Repository herunterladen](/blog/download-github-repository) zeigt das Schritt für Schritt.",
    },
    {
      type: "note",
      text: "Ältere Antworten im Netz empfehlen `svn export` mit `/trunk/` in der URL. GitHub hat die [Subversion-Unterstützung](https://github.blog/changelog/2024-01-08-subversion-has-been-sunset/) am 8. Januar 2024 abgeschaltet, dieser Trick funktioniert also nicht mehr.",
    },

    { type: "h2", id: "which-method", text: "Welche Methode passt zu Ihnen?" },
    {
      type: "table",
      head: ["Was Sie brauchen", "Beste Methode"],
      rows: [
        ["Eine Datei, einmalig", "Der Button `Download raw file`"],
        ["Eine Datei in einem Skript oder auf einem Server", "Ein `raw.githubusercontent.com`-Link mit `curl` oder `wget`"],
        ["Ein Programm zum Installieren", "`Releases`, dann die Datei unter `Assets`"],
        ["Ein Ordner, ohne Git", "[GitHub Folder Downloader](/)"],
        ["Ein Ordner, den Sie aktuell halten wollen", "`git sparse-checkout`"],
        ["Das ganze Projekt", "[Download ZIP oder git clone](/blog/download-github-repository)"],
      ],
    },

    { type: "h2", id: "on-mobile", text: "Dateien und Ordner auf Android oder iPhone herunterladen" },
    {
      type: "p",
      text: "Öffnen Sie eine einzelne Datei im Browser des Smartphones und tippen Sie auf das Download-Symbol. Fehlt es in der mobilen Ansicht, tippen Sie auf `Raw` und speichern die Datei über das Teilen- oder Download-Menü des Browsers. Für Ordner funktioniert der [GitHub Folder Downloader](/) auch im mobilen Browser: Ordnerlink einfügen, und das ZIP landet in Ihren Downloads oder in der Dateien-App.",
    },

    { type: "h2", id: "common-problems", text: "Häufige Probleme und Lösungen" },
    {
      type: "ul",
      items: [
        "Die heruntergeladene Datei ist eine Webseite: Sie haben die Seite `github.com/.../blob/...` gespeichert. Verwenden Sie den Download-Button oder den Raw-Link.",
        "`404: Not Found` bei einem Raw-Link: Prüfen Sie den Branch-Namen (`main` und `master` sind beide üblich) und beachten Sie, dass Pfade zwischen Groß- und Kleinschreibung unterscheiden. Raw-Links zu privaten Repositories liefern ohne Token ebenfalls 404.",
        "Die Datei enthält nur `version https://git-lfs.github.com/spec/v1` und zwei weitere Zeilen: Sie liegt in Git LFS, und Sie haben den Verweis erhalten. Der Download-Button auf github.com liefert die echte Datei; mit Git führen Sie in Ihrem Klon `git lfs pull` aus.",
        "Der GitHub Folder Downloader meldet ein Ratenlimit: GitHubs stündliches Limit für anonyme Anfragen ist erreicht. Warten Sie eine Weile und versuchen Sie es erneut.",
      ],
    },
  ],
  faq: [
    {
      q: "Kann ich eine Datei von GitHub herunterladen, ohne das ganze Repository zu laden?",
      a: "Ja. Öffnen Sie die Datei auf GitHub und klicken Sie oben rechts auf das Symbol `Download raw file`, oder verwenden Sie ihren `raw.githubusercontent.com`-Link mit `curl` oder `wget`.",
    },
    {
      q: "Hat GitHub einen Button zum Herunterladen eines Ordners?",
      a: "Nein. `Download ZIP` packt immer das ganze Repository, auch wenn Sie gerade einen Ordner ansehen. Für nur den Ordner verwenden Sie den [GitHub Folder Downloader](/) oder `git sparse-checkout`.",
    },
    {
      q: "Brauche ich ein GitHub-Konto, um eine Datei oder einen Ordner herunterzuladen?",
      a: "Bei öffentlichen Repositories nicht. Download-Button, Raw-Links und der GitHub Folder Downloader funktionieren ohne Anmeldung.",
    },
    {
      q: "Kann ich einen Ordner aus einem privaten Repository herunterladen?",
      a: "Der GitHub Folder Downloader liest nur öffentliche Repositories. Bei einem privaten Repository, auf das Sie Zugriff haben, verwenden Sie angemeldet `git sparse-checkout`, oder Sie laden das ZIP des Repositorys von github.com und behalten den benötigten Ordner.",
    },
    {
      q: "Wie lade ich eine ältere Version einer Datei herunter?",
      a: "Öffnen Sie die Datei, klicken Sie auf `History`, wählen Sie den gewünschten Commit und laden Sie die Datei aus dieser Ansicht herunter. Alternativ setzen Sie den Commit-SHA anstelle des Branch-Namens in den Raw-Link ein.",
    },
    {
      q: "Wird ein heruntergeladener Ordner aktualisiert, wenn sich das Repository ändert?",
      a: "Nein. Ein ZIP ist eine Momentaufnahme des Ordners zum Zeitpunkt des Downloads. Für Updates verwenden Sie `git sparse-checkout` und `git pull`, oder Sie laden den Ordner erneut herunter.",
    },
  ],
};

export default post;
