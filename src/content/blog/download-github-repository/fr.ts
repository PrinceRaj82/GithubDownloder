import type { PostContent } from "../types";

const post: PostContent = {
  title: "Comment télécharger un dépôt GitHub : ZIP, git clone, Desktop et CLI",
  metaTitle: "Comment télécharger un dépôt GitHub (5 méthodes)",
  description:
    "Téléchargez un dépôt GitHub en ZIP ou avec git clone, GitHub Desktop ou la CLI gh. Branches, releases, dépôts privés et erreurs courantes expliqués.",
  excerpt:
    "Cinq façons de télécharger un dépôt GitHub, du ZIP en un clic à git clone, et comment récupérer une branche, un tag ou une release précise.",
  quickAnswer: {
    title: "Réponse rapide",
    text: "Ouvrez le dépôt sur github.com, cliquez sur le bouton vert `Code` puis sur `Download ZIP`. Décompressez le fichier : vous avez tous les fichiers du projet. Si vous voulez aussi l'historique des commits et un moyen simple de le mettre à jour, lancez plutôt `git clone https://github.com/OWNER/REPO.git`.",
  },
  blocks: [
    {
      type: "p",
      text: "Un dépôt (repository) GitHub est le dossier d'un projet, avec son code et ses autres fichiers, accompagné de l'historique de toutes les modifications. Le télécharger est gratuit et, s'il est public, aucun compte GitHub n'est nécessaire. La bonne méthode dépend de votre besoin : consulter ou lancer le code une fois, ou garder une copie synchronisée avec l'original.",
    },
    { type: "h2", id: "which-method", text: "Quelle méthode choisir ?" },
    {
      type: "table",
      head: ["Méthode", "Git requis", "Historique inclus", "Idéal pour"],
      rows: [
        ["Download ZIP", "Non", "Non", "Récupérer les fichiers vite, une seule fois"],
        ["git clone", "Oui", "Oui", "Développer et recevoir les mises à jour"],
        ["GitHub Desktop", "Non (intégré)", "Oui", "Cloner sans ligne de commande"],
        ["GitHub CLI (`gh`)", "Oui", "Oui", "Utilisateurs du terminal et dépôts privés"],
        ["[GitHub Folder Downloader](/)", "Non", "Non", "Télécharger un seul dossier ou fichier"],
      ],
    },

    { type: "h2", id: "download-zip", text: "Méthode 1 : télécharger le dépôt en ZIP" },
    { type: "p", text: "Cela fonctionne dans n'importe quel navigateur, y compris sur mobile, et sans Git." },
    {
      type: "ol",
      items: [
        "Ouvrez la page principale du dépôt, par exemple `https://github.com/facebook/react`.",
        "Cliquez sur le bouton vert `Code`, au-dessus de la liste des fichiers.",
        "Dans l'onglet `Local`, cliquez sur `Download ZIP`.",
        "Retrouvez le fichier dans votre dossier Téléchargements et décompressez-le. Sous Windows, clic droit puis `Extraire tout`. Sur Mac, double-cliquez dessus.",
      ],
    },
    {
      type: "p",
      text: "Le dossier obtenu porte le nom du dépôt et de la branche, par exemple `react-main`. Il contient les fichiers tels qu'ils sont actuellement sur la branche par défaut, sans le dossier caché `.git` : impossible donc d'y lancer `git pull`. Pour une version plus récente, retéléchargez le ZIP.",
    },
    {
      type: "note",
      text: "Le ZIP laisse deux choses de côté. Les sous-modules Git apparaissent comme des dossiers vides, et les fichiers stockés avec Git LFS (gros fichiers comme des modèles, vidéos ou jeux de données) arrivent sous forme de petits fichiers texte qui pointent vers l'original, sauf si le propriétaire a activé l'option qui les inclut. Si vous en avez besoin, clonez le dépôt comme expliqué plus bas.",
    },

    { type: "h2", id: "branch-tag-release", text: "Télécharger une branche, un tag ou une release" },
    {
      type: "p",
      text: "`Download ZIP` emballe la branche ou le tag sélectionné. Choisissez-en un autre dans le menu des branches, en haut à gauche de la liste des fichiers, puis cliquez de nouveau sur `Code` et `Download ZIP`.",
    },
    {
      type: "p",
      text: "Vous pouvez aussi écrire le lien de téléchargement vous-même. Remplacez `OWNER`, `REPO` et le nom de la branche, du tag ou du commit, puis collez-le dans la barre d'adresse :",
    },
    {
      type: "code",
      code: "https://github.com/OWNER/REPO/archive/refs/heads/BRANCH.zip\nhttps://github.com/OWNER/REPO/archive/refs/tags/TAG.zip\nhttps://github.com/OWNER/REPO/archive/COMMIT_SHA.zip",
    },
    { type: "p", text: "Remplacez `.zip` par `.tar.gz` si vous préférez une archive tar." },
    { type: "h3", text: "Releases" },
    {
      type: "p",
      text: "Si vous voulez installer un programme plutôt que lire son code, cherchez `Releases` dans la colonne de droite du dépôt. Chaque release propose une liste d'`Assets`, souvent avec des installateurs ou binaires prêts à l'emploi pour Windows, macOS et Linux, ainsi que `Source code (zip)` et `Source code (tar.gz)`. La [documentation de GitHub](https://docs.github.com/fr/repositories/working-with-files/using-files/downloading-source-code-archives) recommande les releases quand il vous faut un téléchargement stable, car une branche peut pointer vers un nouveau commit à tout moment.",
    },

    { type: "h2", id: "git-clone", text: "Méthode 2 : cloner le dépôt avec Git" },
    {
      type: "p",
      text: "Cloner copie les fichiers et tout l'historique, et la copie reste reliée à GitHub pour la mettre à jour en une commande. Git doit être installé. Lancez `git --version` pour vérifier ; sinon, téléchargez-le sur [git-scm.com](https://git-scm.com/downloads).",
    },
    {
      type: "ol",
      items: [
        "Sur la page du dépôt, cliquez sur `Code`, ouvrez l'onglet `HTTPS` et copiez l'URL.",
        "Ouvrez un terminal (Invite de commandes, PowerShell ou Terminal) et placez-vous dans le dossier où vous voulez le projet.",
        "Lancez `git clone` suivi de l'URL copiée :",
      ],
    },
    { type: "code", code: "git clone https://github.com/OWNER/REPO.git" },
    {
      type: "p",
      text: "Git crée un dossier au nom du dépôt. Pour récupérer les dernières modifications plus tard, lancez `git pull` à l'intérieur :",
    },
    { type: "code", code: "cd REPO\ngit pull" },
    { type: "h3", text: "Options utiles de git clone" },
    {
      type: "ul",
      items: [
        "`git clone --depth 1 URL` ne télécharge que le dernier commit, ce qui va beaucoup plus vite sur un gros projet si l'historique ne vous sert pas.",
        "`git clone --branch NOM URL` récupère une branche ou un tag précis au lieu de la branche par défaut.",
        "`git clone --recurse-submodules URL` télécharge aussi les sous-modules, que le ZIP laisse vides.",
        "`git clone URL mon-dossier` enregistre le projet dans un dossier au nom de votre choix.",
      ],
    },

    { type: "h2", id: "github-desktop", text: "Méthode 3 : utiliser GitHub Desktop" },
    {
      type: "p",
      text: "[GitHub Desktop](https://desktop.github.com/) est l'application gratuite de GitHub pour Windows et macOS. Elle clone les dépôts sans ligne de commande et embarque sa propre copie de Git.",
    },
    {
      type: "ol",
      items: [
        "Installez GitHub Desktop et connectez-vous avec votre compte GitHub.",
        "Sur la page du dépôt, cliquez sur `Code` puis `Open with GitHub Desktop`. Ou, dans l'application, allez dans `File` > `Clone repository` et collez l'URL.",
        "Choisissez un dossier local et cliquez sur `Clone`.",
      ],
    },
    { type: "p", text: "Pour mettre à jour votre copie, cliquez sur `Fetch origin`, puis sur `Pull origin`." },

    { type: "h2", id: "github-cli", text: "Méthode 4 : utiliser GitHub CLI" },
    {
      type: "p",
      text: "[GitHub CLI](https://cli.github.com/) (`gh`) convient à ceux qui travaillent déjà dans un terminal. Après l'installation, lancez `gh auth login` une fois. Ensuite, il suffit du propriétaire et du nom du dépôt pour cloner :",
    },
    { type: "code", code: "gh repo clone OWNER/REPO" },
    {
      type: "p",
      text: "Tout ce qui suit `--` est transmis à `git clone` ; un clone superficiel s'écrit donc ainsi :",
    },
    { type: "code", code: "gh repo clone OWNER/REPO -- --depth=1" },
    {
      type: "p",
      text: "Comme `gh` gère la connexion pour vous, c'est aussi la façon la plus simple de cloner les dépôts privés auxquels vous avez accès.",
    },

    { type: "h2", id: "only-a-folder", text: "Méthode 5 : télécharger seulement une partie du dépôt" },
    {
      type: "p",
      text: "Les boutons de GitHub donnent toujours le dépôt entier. Si vous n'avez besoin que d'un dossier, par exemple le répertoire `examples` d'un gros framework, télécharger des centaines de mégaoctets pour garder quelques fichiers fait perdre du temps et de la place. [GitHub Folder Downloader](/) répond à ce cas : collez l'URL d'un dépôt, d'un dossier ou d'un fichier et seule cette partie est téléchargée en ZIP, sans Git ni connexion. Le [guide d'utilisation](/guide) détaille chaque étape. Toutes les façons de récupérer un fichier ou un dossier, commandes Git comprises, sont dans [comment télécharger un fichier ou un dossier GitHub](/blog/download-file-or-folder-from-github).",
    },
    {
      type: "cta",
      title: "Téléchargez un dossier ou un dépôt GitHub depuis votre navigateur",
      text: "Collez n'importe quel lien public github.com, qu'il pointe vers un dépôt entier, un dossier ou un seul fichier, et obtenez un ZIP en quelques secondes.",
      button: "Ouvrir GitHub Folder Downloader",
    },

    { type: "h2", id: "on-mobile", text: "Télécharger un dépôt sur Android ou iPhone" },
    {
      type: "p",
      text: "Ouvrez le dépôt dans le navigateur du téléphone. Si le bouton vert `Code` n'apparaît pas, ouvrez le menu du navigateur et demandez la version ordinateur, puis touchez `Code` et `Download ZIP`. Pour décompresser l'archive, touchez-la dans l'app Fichiers sur iPhone, ou ouvrez-la avec Files de Google sur Android. L'application mobile GitHub sert aux issues et aux pull requests et ne propose pas de téléchargement ZIP.",
    },

    { type: "h2", id: "private-repositories", text: "Dépôts privés" },
    {
      type: "p",
      text: "Vous ne pouvez télécharger un dépôt privé que si vous y avez accès. Une fois connecté sur github.com, `Download ZIP` fonctionne comme pour un dépôt public. Pour `git clone` en HTTPS, GitHub n'accepte plus le mot de passe du compte. Utilisez un [jeton d'accès personnel](https://docs.github.com/fr/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), une clé SSH, ou connectez-vous via GitHub Desktop ou `gh auth login`.",
    },

    { type: "h2", id: "common-problems", text: "Problèmes courants et solutions" },
    {
      type: "ul",
      items: [
        "Pas d'option `Download ZIP` : vous regardez sans doute un seul fichier. Revenez à la page principale du dépôt, où le bouton `Code` se trouve au-dessus de la liste des fichiers.",
        "Dossiers vides après extraction : ce sont des sous-modules. Clonez avec `--recurse-submodules` pour les remplir.",
        "Fichiers de quelques lignes commençant par `version https://git-lfs.github.com/spec/v1` : ce sont des pointeurs Git LFS. Installez [Git LFS](https://git-lfs.com/), puis clonez le dépôt.",
        "`Filename too long` sous Windows : décompressez ou clonez dans un chemin court comme `C:\\src`, ou lancez `git config --global core.longpaths true` avant de cloner.",
        "`Repository not found` au clonage : vérifiez l'URL. Pour un dépôt privé, cela peut aussi vouloir dire que Git n'est pas connecté avec un compte qui y a accès.",
      ],
    },
  ],
  faq: [
    {
      q: "Télécharger depuis GitHub est-il gratuit ?",
      a: "Oui. Télécharger des dépôts publics ne coûte rien, que vous utilisiez le bouton ZIP, Git, GitHub Desktop ou GitHub CLI.",
    },
    {
      q: "Faut-il un compte GitHub pour télécharger un dépôt ?",
      a: "Pas pour les dépôts publics : `Download ZIP` et `git clone` fonctionnent sans connexion. Un compte, avec un accès accordé, n'est nécessaire que pour les dépôts privés.",
    },
    {
      q: "Quelle différence entre Download ZIP et git clone ?",
      a: "Le ZIP est un instantané ponctuel des fichiers d'une branche. Le clone contient tout l'historique des commits et reste lié à GitHub, donc `git pull` récupère les nouveautés.",
    },
    {
      q: "Peut-on télécharger un seul dossier d'un dépôt GitHub ?",
      a: "L'interface de GitHub ne le propose pas, mais vous pouvez coller l'URL du dossier dans [GitHub Folder Downloader](/) pour obtenir uniquement ce dossier en ZIP. Avec Git, `git sparse-checkout` fait la même chose en ligne de commande.",
    },
    {
      q: "Comment mettre à jour un dépôt téléchargé en ZIP ?",
      a: "Retéléchargez le ZIP, car il n'a aucun lien avec GitHub. Si vous mettez à jour souvent, clonez plutôt le dépôt et lancez `git pull` quand vous voulez la dernière version.",
    },
    {
      q: "Est-ce sûr de télécharger du code sur GitHub ?",
      a: "Tout le monde peut publier sur GitHub, donc traitez-le comme n'importe quel téléchargement. Vérifiez le propriétaire du dépôt, la date de sa dernière mise à jour et ce que signalent les autres utilisateurs dans ses issues, et lisez les scripts avant de les lancer. Si le projet publie des releases, privilégiez ces fichiers.",
    },
  ],
};

export default post;
