import type { PostContent } from "../types";

const post: PostContent = {
  title: "How to Download a GitHub Repository: ZIP, Git Clone, Desktop and CLI",
  metaTitle: "How to Download a GitHub Repository (5 Easy Ways)",
  description:
    "Download any GitHub repository as a ZIP or with git clone, GitHub Desktop or the gh CLI. Covers branches, releases, private repos and common errors.",
  excerpt:
    "Five ways to download a GitHub repository, from the one-click ZIP to git clone, plus how to get a specific branch, tag or release.",
  quickAnswer: {
    title: "Quick answer",
    text: "Open the repository on github.com, click the green `Code` button and choose `Download ZIP`. Extract the file and you have every file in the project. If you also want the commit history and an easy way to get updates later, run `git clone https://github.com/OWNER/REPO.git` instead.",
  },
  blocks: [
    {
      type: "p",
      text: "A GitHub repository is a project's folder of code and other files, together with the history of every change made to it. Downloading one is free, and for a public repository you don't need a GitHub account. Which method to pick depends on what you plan to do: look at or run the code once, or keep a copy that stays in sync with the original.",
    },
    { type: "h2", id: "which-method", text: "Which method should you use?" },
    {
      type: "table",
      head: ["Method", "Needs Git installed", "Includes history", "Good for"],
      rows: [
        ["Download ZIP", "No", "No", "Getting the files quickly, one time"],
        ["git clone", "Yes", "Yes", "Development work and pulling updates later"],
        ["GitHub Desktop", "No (built in)", "Yes", "Cloning without the command line"],
        ["GitHub CLI (`gh`)", "Yes", "Yes", "Terminal users and private repositories"],
        ["[GitHub Folder Downloader](/)", "No", "No", "Downloading only one folder or file"],
      ],
    },

    { type: "h2", id: "download-zip", text: "Method 1: Download the repository as a ZIP" },
    { type: "p", text: "This works in any browser, including on a phone, and doesn't need Git." },
    {
      type: "ol",
      items: [
        "Open the repository's main page, for example `https://github.com/facebook/react`.",
        "Click the green `Code` button above the file list.",
        "In the `Local` tab, click `Download ZIP`.",
        "Find the file in your Downloads folder and extract it. On Windows, right-click it and choose `Extract All`. On a Mac, double-click it.",
      ],
    },
    {
      type: "p",
      text: "The extracted folder is named after the repository and the branch, such as `react-main`. It holds the files as they are on the default branch right now, without the hidden `.git` folder, so you can't run `git pull` in it. To get a newer version later, download the ZIP again.",
    },
    {
      type: "note",
      text: "A ZIP leaves two things out. Git submodules show up as empty folders, and files stored with Git LFS (large files such as models, videos or datasets) arrive as small text pointer files unless the owner has turned on the setting that includes them. If you need either, clone the repository as described below.",
    },

    { type: "h2", id: "branch-tag-release", text: "Download a specific branch, tag or release" },
    {
      type: "p",
      text: "`Download ZIP` packages whichever branch or tag is selected. Pick a different one from the branch menu at the top left of the file list, then click `Code` and `Download ZIP` again.",
    },
    {
      type: "p",
      text: "You can also type the download link yourself. Replace `OWNER`, `REPO` and the branch, tag or commit name, then paste it into the address bar:",
    },
    {
      type: "code",
      code: "https://github.com/OWNER/REPO/archive/refs/heads/BRANCH.zip\nhttps://github.com/OWNER/REPO/archive/refs/tags/TAG.zip\nhttps://github.com/OWNER/REPO/archive/COMMIT_SHA.zip",
    },
    { type: "p", text: "Change `.zip` to `.tar.gz` if you prefer a tarball." },
    { type: "h3", text: "Releases" },
    {
      type: "p",
      text: "If you want to install a program rather than read its source, look for `Releases` in the right-hand sidebar of the repository. Each release has a list of `Assets`, which often includes ready-made installers or binaries for Windows, macOS and Linux, along with `Source code (zip)` and `Source code (tar.gz)`. [GitHub's documentation](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives) recommends releases when you need a download that won't change, because a branch can move to a new commit at any time.",
    },

    { type: "h2", id: "git-clone", text: "Method 2: Clone the repository with Git" },
    {
      type: "p",
      text: "Cloning copies the files and the full history, and the copy stays connected to GitHub so you can update it with one command. You need Git installed. Run `git --version` to check; if it isn't there, get it from [git-scm.com](https://git-scm.com/downloads).",
    },
    {
      type: "ol",
      items: [
        "On the repository page, click `Code`, open the `HTTPS` tab and copy the URL.",
        "Open a terminal (Command Prompt, PowerShell or Terminal) and go to the folder where you want the project.",
        "Run `git clone` followed by the URL you copied:",
      ],
    },
    { type: "code", code: "git clone https://github.com/OWNER/REPO.git" },
    {
      type: "p",
      text: "Git creates a folder named after the repository. To get the latest changes later, run `git pull` inside it:",
    },
    { type: "code", code: "cd REPO\ngit pull" },
    { type: "h3", text: "Useful clone options" },
    {
      type: "ul",
      items: [
        "`git clone --depth 1 URL` downloads only the latest commit, which is much faster for large projects when you don't need the history.",
        "`git clone --branch NAME URL` checks out a specific branch or tag instead of the default one.",
        "`git clone --recurse-submodules URL` also downloads submodules, which a ZIP leaves empty.",
        "`git clone URL my-folder` saves the project in a folder with the name you choose.",
      ],
    },

    { type: "h2", id: "github-desktop", text: "Method 3: Use GitHub Desktop" },
    {
      type: "p",
      text: "[GitHub Desktop](https://desktop.github.com/) is GitHub's free app for Windows and macOS. It clones repositories without the command line and includes its own copy of Git.",
    },
    {
      type: "ol",
      items: [
        "Install GitHub Desktop and sign in with your GitHub account.",
        "On the repository page, click `Code`, then `Open with GitHub Desktop`. Or, in the app, go to `File` > `Clone repository` and paste the URL.",
        "Choose a local folder and click `Clone`.",
      ],
    },
    { type: "p", text: "To update your copy later, click `Fetch origin`, then `Pull origin`." },

    { type: "h2", id: "github-cli", text: "Method 4: Use the GitHub CLI" },
    {
      type: "p",
      text: "The [GitHub CLI](https://cli.github.com/) (`gh`) suits people who already work in a terminal. After installing it, run `gh auth login` once. From then on you can clone with just the owner and repository name:",
    },
    { type: "code", code: "gh repo clone OWNER/REPO" },
    {
      type: "p",
      text: "Anything after `--` is passed to `git clone`, so a shallow clone looks like this:",
    },
    { type: "code", code: "gh repo clone OWNER/REPO -- --depth=1" },
    {
      type: "p",
      text: "Because `gh` handles sign-in for you, it is also the simplest way to clone private repositories you have access to.",
    },

    { type: "h2", id: "only-a-folder", text: "Method 5: Download only part of a repository" },
    {
      type: "p",
      text: "GitHub's own buttons always give you the whole repository. If you need one folder, say the `examples` directory of a large framework, downloading hundreds of megabytes to keep a few files wastes time and space. [GitHub Folder Downloader](/) handles this case: paste the URL of a repository, folder or file and it downloads just that part as a ZIP, with no Git and no sign-in. The [user guide](/guide) shows each step. For every way to get a single file or folder, including Git commands, see [how to download a file or folder from GitHub](/blog/download-file-or-folder-from-github).",
    },
    {
      type: "cta",
      title: "Download a GitHub folder or repository in your browser",
      text: "Paste any public github.com link, whether it points to a whole repository, a folder or a single file, and get a ZIP in a few seconds.",
      button: "Open GitHub Folder Downloader",
    },

    { type: "h2", id: "on-mobile", text: "Downloading a repository on Android or iPhone" },
    {
      type: "p",
      text: "Open the repository in your phone's browser. If the green `Code` button is missing, open the browser menu and request the desktop site, then tap `Code` and `Download ZIP`. To extract the archive, tap it in the Files app on iPhone, or open it with Files by Google on Android. The GitHub mobile app is built for issues and pull requests and doesn't offer a ZIP download.",
    },

    { type: "h2", id: "private-repositories", text: "Private repositories" },
    {
      type: "p",
      text: "You can download a private repository only if you have access to it. While you are signed in on github.com, `Download ZIP` works the same way as for a public repository. For `git clone` over HTTPS, GitHub no longer accepts your account password. Use a [personal access token](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens), an SSH key, or sign in through GitHub Desktop or `gh auth login`.",
    },

    { type: "h2", id: "common-problems", text: "Common problems and fixes" },
    {
      type: "ul",
      items: [
        "No `Download ZIP` option: you are probably viewing a single file. Go back to the repository's main page, where the `Code` button sits above the file list.",
        "Empty folders after extracting: these are submodules. Clone with `--recurse-submodules` to fill them.",
        "Files containing a few lines that start with `version https://git-lfs.github.com/spec/v1`: these are Git LFS pointers. Install [Git LFS](https://git-lfs.com/), then clone the repository.",
        "`Filename too long` on Windows: extract or clone into a short path such as `C:\\src`, or run `git config --global core.longpaths true` before cloning.",
        "`Repository not found` when cloning: check the URL for typos. For a private repository, it can also mean Git isn't signed in with an account that has access.",
      ],
    },
  ],
  faq: [
    {
      q: "Is downloading from GitHub free?",
      a: "Yes. Downloading public repositories costs nothing, whether you use the ZIP button, Git, GitHub Desktop or the GitHub CLI.",
    },
    {
      q: "Do I need a GitHub account to download a repository?",
      a: "Not for public repositories. `Download ZIP` and `git clone` both work without signing in. You only need an account, with access granted, for private repositories.",
    },
    {
      q: "What is the difference between Download ZIP and git clone?",
      a: "A ZIP is a one-time snapshot of the files on one branch. A clone includes the full commit history and stays linked to GitHub, so `git pull` brings in new changes.",
    },
    {
      q: "Can I download just one folder from a GitHub repository?",
      a: "GitHub's interface doesn't offer this, but you can paste the folder's URL into [GitHub Folder Downloader](/) to get only that folder as a ZIP. If you use Git, `git sparse-checkout` can do the same from the command line.",
    },
    {
      q: "How do I update a repository I downloaded as a ZIP?",
      a: "Download the ZIP again, since it has no link back to GitHub. If you update often, clone the repository instead and run `git pull` whenever you want the latest version.",
    },
    {
      q: "Is it safe to download code from GitHub?",
      a: "Anyone can publish on GitHub, so treat it like any other download. Check who owns the repository, how recently it was updated and what other users report in its issues, and read scripts before you run them. When a project publishes releases, prefer those files.",
    },
  ],
};

export default post;
