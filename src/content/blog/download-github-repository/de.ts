import type { PostContent } from "../types";

const post: PostContent = {
  title: "GitHub-Repository herunterladen: ZIP, git clone, Desktop und CLI",
  metaTitle: "GitHub-Repository herunterladen: 5 einfache Wege",
  description:
    "So laden Sie ein GitHub-Repository als ZIP oder mit git clone, GitHub Desktop oder der gh-CLI herunter. Mit Branches, Releases, privaten Repos und Fehlern.",
  excerpt:
    "Fünf Wege, ein GitHub-Repository herunterzuladen, vom ZIP mit einem Klick bis git clone, und wie Sie einen bestimmten Branch, Tag oder Release holen.",
  quickAnswer: {
    title: "Kurze Antwort",
    text: "Öffnen Sie das Repository auf github.com, klicken Sie auf den grünen Button `Code` und wählen Sie `Download ZIP`. Entpacken Sie die Datei, dann haben Sie alle Dateien des Projekts. Wenn Sie auch die Commit-Historie und später einfache Updates wollen, führen Sie stattdessen `git clone https://github.com/OWNER/REPO.git` aus.",
  },
  blocks: [
    {
      type: "p",
      text: "Ein GitHub-Repository ist der Ordner eines Projekts mit Code und anderen Dateien, zusammen mit der Historie aller Änderungen. Das Herunterladen ist kostenlos, und für öffentliche Repositories brauchen Sie kein GitHub-Konto. Welche Methode passt, hängt davon ab, ob Sie den Code nur einmal ansehen oder ausführen wollen oder eine Kopie brauchen, die mit dem Original synchron bleibt.",
    },
    { type: "h2", id: "which-method", text: "Welche Methode passt zu Ihnen?" },
    {
      type: "table",
      head: ["Methode", "Git nötig", "Mit Historie", "Geeignet für"],
      rows: [
        ["Download ZIP", "Nein", "Nein", "Dateien schnell und einmalig holen"],
        ["git clone", "Ja", "Ja", "Entwicklung und spätere Updates"],
        ["GitHub Desktop", "Nein (integriert)", "Ja", "Klonen ohne Kommandozeile"],
        ["GitHub CLI (`gh`)", "Ja", "Ja", "Terminal-Nutzer und private Repositories"],
        ["[GitHub Folder Downloader](/)", "Nein", "Nein", "Nur einen Ordner oder eine Datei herunterladen"],
      ],
    },

    { type: "h2", id: "download-zip", text: "Methode 1: Repository als ZIP herunterladen" },
    { type: "p", text: "Das funktioniert in jedem Browser, auch auf dem Smartphone, und ohne Git." },
    {
      type: "ol",
      items: [
        "Öffnen Sie die Hauptseite des Repositorys, zum Beispiel `https://github.com/facebook/react`.",
        "Klicken Sie über der Dateiliste auf den grünen Button `Code`.",
        "Klicken Sie im Tab `Local` auf `Download ZIP`.",
        "Suchen Sie die Datei im Download-Ordner und entpacken Sie sie. Unter Windows: Rechtsklick und `Alle extrahieren`. Auf dem Mac: Doppelklick.",
      ],
    },
    {
      type: "p",
      text: "Der entpackte Ordner ist nach Repository und Branch benannt, etwa `react-main`. Er enthält die Dateien im aktuellen Stand des Standard-Branches, aber ohne den versteckten Ordner `.git`, deshalb funktioniert `git pull` darin nicht. Für eine neuere Version laden Sie das ZIP erneut herunter.",
    },
    {
      type: "note",
      text: "Zwei Dinge fehlen im ZIP. Git-Submodule erscheinen als leere Ordner, und mit Git LFS gespeicherte Dateien (große Dateien wie Modelle, Videos oder Datensätze) kommen als kleine Textdateien an, die nur auf das Original verweisen, außer der Eigentümer hat die Einstellung aktiviert, die sie mit einpackt. Wenn Sie eins davon brauchen, klonen Sie das Repository wie unten beschrieben.",
    },

    { type: "h2", id: "branch-tag-release", text: "Einen bestimmten Branch, Tag oder Release herunterladen" },
    {
      type: "p",
      text: "`Download ZIP` packt den gerade ausgewählten Branch oder Tag. Wählen Sie im Branch-Menü oben links über der Dateiliste einen anderen aus und klicken Sie erneut auf `Code` und `Download ZIP`.",
    },
    {
      type: "p",
      text: "Sie können den Download-Link auch selbst zusammensetzen. Ersetzen Sie `OWNER`, `REPO` und den Namen von Branch, Tag oder Commit und fügen Sie den Link in die Adressleiste ein:",
    },
    {
      type: "code",
      code: "https://github.com/OWNER/REPO/archive/refs/heads/BRANCH.zip\nhttps://github.com/OWNER/REPO/archive/refs/tags/TAG.zip\nhttps://github.com/OWNER/REPO/archive/COMMIT_SHA.zip",
    },
    { type: "p", text: "Ersetzen Sie `.zip` durch `.tar.gz`, wenn Sie ein Tarball bevorzugen." },
    { type: "h3", text: "Releases" },
    {
      type: "p",
      text: "Wenn Sie ein Programm installieren statt den Quellcode lesen wollen, suchen Sie in der rechten Seitenleiste des Repositorys nach `Releases`. Jeder Release hat eine Liste von `Assets`, oft mit fertigen Installern oder Binärdateien für Windows, macOS und Linux, dazu `Source code (zip)` und `Source code (tar.gz)`. Die [GitHub-Dokumentation](https://docs.github.com/de/repositories/working-with-files/using-files/downloading-source-code-archives) empfiehlt Releases, wenn sich der Download nicht ändern soll, denn ein Branch kann jederzeit auf einen neuen Commit zeigen.",
    },

    { type: "h2", id: "git-clone", text: "Methode 2: Repository mit Git klonen" },
    {
      type: "p",
      text: "Beim Klonen werden die Dateien samt vollständiger Historie kopiert, und die Kopie bleibt mit GitHub verbunden, sodass ein Befehl für Updates reicht. Dafür muss Git installiert sein. Prüfen Sie das mit `git --version`; falls es fehlt, laden Sie es von [git-scm.com](https://git-scm.com/downloads).",
    },
    {
      type: "ol",
      items: [
        "Klicken Sie auf der Repository-Seite auf `Code`, öffnen Sie den Tab `HTTPS` und kopieren Sie die URL.",
        "Öffnen Sie ein Terminal (Eingabeaufforderung, PowerShell oder Terminal) und wechseln Sie in den Ordner, in dem das Projekt liegen soll.",
        "Führen Sie `git clone` mit der kopierten URL aus:",
      ],
    },
    { type: "code", code: "git clone https://github.com/OWNER/REPO.git" },
    {
      type: "p",
      text: "Git legt einen Ordner mit dem Namen des Repositorys an. Um später die neuesten Änderungen zu holen, führen Sie darin `git pull` aus:",
    },
    { type: "code", code: "cd REPO\ngit pull" },
    { type: "h3", text: "Nützliche Optionen für git clone" },
    {
      type: "ul",
      items: [
        "`git clone --depth 1 URL` lädt nur den letzten Commit. Bei großen Projekten ist das deutlich schneller, wenn Sie die Historie nicht brauchen.",
        "`git clone --branch NAME URL` holt einen bestimmten Branch oder Tag statt des Standard-Branches.",
        "`git clone --recurse-submodules URL` lädt auch die Submodule, die im ZIP leer bleiben.",
        "`git clone URL mein-ordner` speichert das Projekt in einem Ordner mit selbst gewähltem Namen.",
      ],
    },

    { type: "h2", id: "github-desktop", text: "Methode 3: GitHub Desktop verwenden" },
    {
      type: "p",
      text: "[GitHub Desktop](https://desktop.github.com/) ist die kostenlose App von GitHub für Windows und macOS. Sie klont Repositories ohne Kommandozeile und bringt eine eigene Git-Version mit.",
    },
    {
      type: "ol",
      items: [
        "Installieren Sie GitHub Desktop und melden Sie sich mit Ihrem GitHub-Konto an.",
        "Klicken Sie auf der Repository-Seite auf `Code` und dann auf `Open with GitHub Desktop`. Alternativ in der App `File` > `Clone repository` wählen und die URL einfügen.",
        "Wählen Sie einen lokalen Ordner und klicken Sie auf `Clone`.",
      ],
    },
    { type: "p", text: "Zum Aktualisieren klicken Sie auf `Fetch origin` und danach auf `Pull origin`." },

    { type: "h2", id: "github-cli", text: "Methode 4: GitHub CLI verwenden" },
    {
      type: "p",
      text: "Die [GitHub CLI](https://cli.github.com/) (`gh`) eignet sich für alle, die ohnehin im Terminal arbeiten. Führen Sie nach der Installation einmal `gh auth login` aus. Danach genügen Eigentümer und Repository-Name zum Klonen:",
    },
    { type: "code", code: "gh repo clone OWNER/REPO" },
    {
      type: "p",
      text: "Alles nach `--` wird an `git clone` weitergereicht, ein flacher Klon sieht also so aus:",
    },
    { type: "code", code: "gh repo clone OWNER/REPO -- --depth=1" },
    {
      type: "p",
      text: "Da `gh` die Anmeldung übernimmt, ist es auch der einfachste Weg, private Repositories zu klonen, auf die Sie Zugriff haben.",
    },

    { type: "h2", id: "only-a-folder", text: "Methode 5: Nur einen Teil des Repositorys herunterladen" },
    {
      type: "p",
      text: "Die Buttons von GitHub liefern immer das ganze Repository. Wenn Sie nur einen Ordner brauchen, etwa das Verzeichnis `examples` eines großen Frameworks, kostet es Zeit und Speicherplatz, Hunderte Megabyte für ein paar Dateien zu laden. Genau dafür gibt es den [GitHub Folder Downloader](/): Fügen Sie die URL eines Repositorys, Ordners oder einer Datei ein, und nur dieser Teil wird als ZIP heruntergeladen, ohne Git und ohne Anmeldung. Die [Anleitung](/guide) zeigt jeden Schritt. Alle Wege zu einer einzelnen Datei oder einem Ordner, einschließlich Git-Befehlen, finden Sie unter [Datei oder Ordner von GitHub herunterladen](/blog/download-file-or-folder-from-github).",
    },
    {
      type: "cta",
      title: "GitHub-Ordner oder Repository direkt im Browser herunterladen",
      text: "Fügen Sie einen beliebigen öffentlichen github.com-Link ein, ob für ein ganzes Repository, einen Ordner oder eine einzelne Datei, und erhalten Sie in Sekunden ein ZIP.",
      button: "GitHub Folder Downloader öffnen",
    },

    { type: "h2", id: "on-mobile", text: "Repository auf Android oder iPhone herunterladen" },
    {
      type: "p",
      text: "Öffnen Sie das Repository im Browser des Smartphones. Fehlt der grüne Button `Code`, rufen Sie im Browser-Menü die Desktop-Version auf und tippen dann auf `Code` und `Download ZIP`. Zum Entpacken tippen Sie das Archiv in der Dateien-App auf dem iPhone an oder öffnen es auf Android mit Files von Google. Die GitHub-App ist für Issues und Pull Requests gedacht und bietet keinen ZIP-Download.",
    },

    { type: "h2", id: "private-repositories", text: "Private Repositories" },
    {
      type: "p",
      text: "Ein privates Repository können Sie nur herunterladen, wenn Sie Zugriff darauf haben. Angemeldet auf github.com funktioniert `Download ZIP` genauso wie bei einem öffentlichen Repository. Für `git clone` über HTTPS akzeptiert GitHub kein Kontopasswort mehr. Verwenden Sie ein [persönliches Zugriffstoken](https://docs.github.com/de/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), einen SSH-Schlüssel oder melden Sie sich über GitHub Desktop oder `gh auth login` an.",
    },

    { type: "h2", id: "common-problems", text: "Häufige Probleme und Lösungen" },
    {
      type: "ul",
      items: [
        "Keine Option `Download ZIP`: Sie sehen wahrscheinlich eine einzelne Datei an. Gehen Sie zur Hauptseite des Repositorys zurück, dort steht der Button `Code` über der Dateiliste.",
        "Leere Ordner nach dem Entpacken: Das sind Submodule. Klonen Sie mit `--recurse-submodules`, um sie zu füllen.",
        "Dateien mit wenigen Zeilen, die mit `version https://git-lfs.github.com/spec/v1` beginnen: Das sind Git-LFS-Verweise. Installieren Sie [Git LFS](https://git-lfs.com/) und klonen Sie das Repository.",
        "`Filename too long` unter Windows: Entpacken oder klonen Sie in einen kurzen Pfad wie `C:\\src`, oder führen Sie vor dem Klonen `git config --global core.longpaths true` aus.",
        "`Repository not found` beim Klonen: Prüfen Sie die URL auf Tippfehler. Bei privaten Repositories kann es auch bedeuten, dass Git nicht mit einem Konto mit Zugriff angemeldet ist.",
      ],
    },
  ],
  faq: [
    {
      q: "Ist das Herunterladen von GitHub kostenlos?",
      a: "Ja. Öffentliche Repositories kosten nichts, egal ob Sie den ZIP-Button, Git, GitHub Desktop oder die GitHub CLI verwenden.",
    },
    {
      q: "Brauche ich ein GitHub-Konto, um ein Repository herunterzuladen?",
      a: "Für öffentliche Repositories nicht: `Download ZIP` und `git clone` funktionieren ohne Anmeldung. Ein Konto mit Zugriffsrechten brauchen Sie nur für private Repositories.",
    },
    {
      q: "Was ist der Unterschied zwischen Download ZIP und git clone?",
      a: "Ein ZIP ist eine einmalige Momentaufnahme der Dateien eines Branches. Ein Klon enthält die vollständige Commit-Historie und bleibt mit GitHub verbunden, sodass `git pull` neue Änderungen holt.",
    },
    {
      q: "Kann ich nur einen Ordner aus einem GitHub-Repository herunterladen?",
      a: "Die GitHub-Oberfläche bietet das nicht an, aber Sie können die URL des Ordners in den [GitHub Folder Downloader](/) einfügen und nur diesen Ordner als ZIP erhalten. Mit Git erledigt `git sparse-checkout` dasselbe auf der Kommandozeile.",
    },
    {
      q: "Wie aktualisiere ich ein als ZIP heruntergeladenes Repository?",
      a: "Laden Sie das ZIP erneut herunter, denn es hat keine Verbindung zu GitHub. Wenn Sie oft aktualisieren, klonen Sie das Repository besser und führen `git pull` aus, sobald Sie die neueste Version wollen.",
    },
    {
      q: "Ist es sicher, Code von GitHub herunterzuladen?",
      a: "Auf GitHub kann jeder veröffentlichen, behandeln Sie es also wie jeden anderen Download. Prüfen Sie, wem das Repository gehört, wann es zuletzt aktualisiert wurde und was andere Nutzer in den Issues berichten, und lesen Sie Skripte, bevor Sie sie ausführen. Wenn das Projekt Releases veröffentlicht, nehmen Sie diese Dateien.",
    },
  ],
};

export default post;
