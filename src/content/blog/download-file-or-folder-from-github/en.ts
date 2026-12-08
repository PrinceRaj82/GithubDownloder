import type { PostContent } from "../types";

const post: PostContent = {
  title: "How to Download a Single File or Folder from GitHub",
  metaTitle: "How to Download a File or Folder from GitHub",
  description:
    "Download one file or a single folder from GitHub without cloning the whole repository. Download button, raw links, curl, sparse-checkout and a free ZIP tool.",
  excerpt:
    "GitHub has a download button for single files but none for folders. Here is how to get exactly the file or folder you need, with or without Git.",
  quickAnswer: {
    title: "Quick answer",
    text: "For one file, open it on GitHub and click the download icon (`Download raw file`) at the top right of the file view. For a folder, GitHub has no download button: paste the folder's URL into [GitHub Folder Downloader](/) to get it as a ZIP, or use `git sparse-checkout` if you have Git installed.",
  },
  blocks: [
    {
      type: "p",
      text: "GitHub's `Download ZIP` button always gives you the entire repository. Often you need much less: one config file, a script, a dataset, or the `examples` folder of a large project. GitHub has a built-in way to download a single file. For folders it has none, but there are three workarounds that work well.",
    },

    { type: "h2", id: "single-file", text: "Download a single file from GitHub" },
    { type: "h3", text: "Use the download button" },
    {
      type: "ol",
      items: [
        "Open the repository and click through the folders until you reach the file.",
        "Click the file name to open it.",
        "In the toolbar above the file's contents, on the right, click the download icon. Its tooltip says `Download raw file`.",
      ],
    },
    {
      type: "p",
      text: "Your browser saves the file with its original name. This works for any file type: code, images, PDFs, spreadsheets or ZIP archives stored in the repository.",
    },
    {
      type: "note",
      text: "Don't right-click a file name in the file list and choose `Save link as`. That saves GitHub's web page for the file, which is HTML, and it is the usual reason a downloaded file \"won't open\" or looks corrupted.",
    },
    { type: "h3", text: "Use the Raw button" },
    {
      type: "p",
      text: "Next to the download icon is a `Raw` button. It opens the plain file in your browser without GitHub's page around it. For a text file, press `Ctrl+S` (or `Cmd+S` on a Mac) to save it, or right-click `Raw` and choose `Save link as`. The address of that page is also the file's direct link, which is useful for the next method.",
    },

    { type: "h3", text: "Download with a direct link, curl or wget" },
    { type: "p", text: "Every public file on GitHub has a direct address in this format:" },
    { type: "code", code: "https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file" },
    {
      type: "p",
      text: "To turn a normal GitHub file link into a direct link, replace `github.com` with `raw.githubusercontent.com` and remove `/blob`:",
    },
    {
      type: "code",
      code: "https://github.com/octocat/Hello-World/blob/master/README\nhttps://raw.githubusercontent.com/octocat/Hello-World/master/README",
    },
    {
      type: "p",
      text: "That link works in scripts, Dockerfiles and servers. Use `curl` or `wget` to save the file to the current folder:",
    },
    {
      type: "code",
      code: "curl -L -O https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file\nwget https://raw.githubusercontent.com/OWNER/REPO/BRANCH/path/to/file",
    },
    {
      type: "p",
      text: "Put a tag name or a commit SHA in place of the branch to get the file exactly as it was at that point. A tag or commit never changes, so the download is always the same, which a branch can't promise.",
    },

    { type: "h3", text: "Download a file from a release" },
    {
      type: "p",
      text: "Installers, `.exe` and `.apk` files and other builds are usually not stored with the code. They are attached to releases instead: open `Releases` in the repository's right-hand sidebar and click the file under `Assets`. Our guide to [downloading a whole repository](/blog/download-github-repository#branch-tag-release) explains releases in more detail.",
    },
    {
      type: "p",
      text: "GitHub downloads files one at a time. If you need several files from the same folder, download the folder instead, as described below.",
    },

    { type: "h2", id: "folder", text: "Download a folder from GitHub" },
    {
      type: "p",
      text: "GitHub has no download button for folders. The `Code` button you see on a folder page still downloads the whole repository. These three options give you just the folder.",
    },
    { type: "h3", text: "Option 1: GitHub Folder Downloader (no Git needed)" },
    {
      type: "ol",
      items: [
        "Open the folder on GitHub and copy the URL from the address bar. It looks like `https://github.com/OWNER/REPO/tree/BRANCH/path/to/folder`.",
        "Paste it into the box on the [GitHub Folder Downloader home page](/) and press `Explore`.",
        "Click `Download this directory`. You get a ZIP with that folder and all its subfolders, and nothing else.",
      ],
    },
    {
      type: "p",
      text: "From the same view you can open subfolders and download individual files with the icon next to each one. The tool works in any browser, including on a phone, and doesn't need a GitHub account. It reads public repositories through GitHub's API, which limits how many requests anonymous users can make per hour, so a very large folder may need a short wait. The [user guide](/guide) shows every screen.",
    },
    {
      type: "cta",
      title: "Download any GitHub folder as a ZIP",
      text: "Paste a github.com folder link and get only that folder, with its subfolders, in a few seconds.",
      button: "Download a folder now",
    },

    { type: "h3", text: "Option 2: git sparse-checkout" },
    {
      type: "p",
      text: "If you have Git 2.27 or newer, you can clone a repository without the file contents and then check out only the folder you want:",
    },
    {
      type: "code",
      code: "git clone --filter=blob:none --sparse https://github.com/OWNER/REPO.git\ncd REPO\ngit sparse-checkout set path/to/folder",
    },
    {
      type: "p",
      text: "`--filter=blob:none` tells Git to fetch file contents only when they are needed, and `--sparse` starts with just the files in the repository's top level. `git sparse-checkout set` then adds the folder you named. The result is a real Git repository, so `git pull` later updates only that folder. Add more folders with `git sparse-checkout add other/folder`.",
    },

    { type: "h3", text: "Option 3: Download everything and keep the folder" },
    {
      type: "p",
      text: "For a small repository, the simplest route is `Code` and `Download ZIP`, then extract the archive and keep only the folder you need. Our guide on [how to download a GitHub repository](/blog/download-github-repository) covers that step by step.",
    },
    {
      type: "note",
      text: "Older answers online suggest `svn export` with `/trunk/` in the URL. GitHub [removed Subversion support](https://github.blog/changelog/2024-01-08-subversion-has-been-sunset/) on January 8, 2024, so that trick no longer works.",
    },

    { type: "h2", id: "which-method", text: "Which method should you use?" },
    {
      type: "table",
      head: ["What you need", "Best method"],
      rows: [
        ["One file, once", "The `Download raw file` button"],
        ["One file in a script or on a server", "A `raw.githubusercontent.com` link with `curl` or `wget`"],
        ["A program to install", "`Releases`, then the file under `Assets`"],
        ["One folder, without Git", "[GitHub Folder Downloader](/)"],
        ["One folder you will keep updating", "`git sparse-checkout`"],
        ["The whole project", "[Download ZIP or git clone](/blog/download-github-repository)"],
      ],
    },

    { type: "h2", id: "on-mobile", text: "Downloading files and folders on Android or iPhone" },
    {
      type: "p",
      text: "For a single file, open it in your phone's browser and tap the download icon. If the page shows the mobile layout without it, tap `Raw` and save the file from the browser's share or download menu. For a folder, [GitHub Folder Downloader](/) works in mobile browsers too: paste the folder link and the ZIP goes to your Downloads folder or the Files app.",
    },

    { type: "h2", id: "common-problems", text: "Common problems and fixes" },
    {
      type: "ul",
      items: [
        "The downloaded file is a web page: you saved the `github.com/.../blob/...` page. Use the download button or the raw link.",
        "`404: Not Found` on a raw link: check the branch name (`main` and `master` are both common), and remember that paths are case-sensitive. Raw links to private repositories also return 404 unless you send a token.",
        "The file contains only `version https://git-lfs.github.com/spec/v1` and two more lines: it is stored with Git LFS, and you got the pointer. The download button on github.com fetches the real file; with Git, run `git lfs pull` in your clone.",
        "GitHub Folder Downloader reports a rate limit: GitHub's hourly limit for anonymous requests was reached. Wait a while and try again.",
      ],
    },
  ],
  faq: [
    {
      q: "Can I download one file from GitHub without downloading the whole repository?",
      a: "Yes. Open the file on GitHub and click the `Download raw file` icon at the top right, or use its `raw.githubusercontent.com` link with `curl` or `wget`.",
    },
    {
      q: "Does GitHub have a button to download a folder?",
      a: "No. `Download ZIP` always packages the entire repository, even when you are viewing a folder. To get only the folder, use [GitHub Folder Downloader](/) or `git sparse-checkout`.",
    },
    {
      q: "Do I need a GitHub account to download a file or folder?",
      a: "Not from a public repository. The download button, raw links and GitHub Folder Downloader all work without signing in.",
    },
    {
      q: "Can I download a folder from a private repository?",
      a: "GitHub Folder Downloader only reads public repositories. For a private one you have access to, use `git sparse-checkout` while signed in, or download the repository ZIP from github.com and keep the folder you need.",
    },
    {
      q: "How do I download an older version of a file?",
      a: "Open the file, click `History`, pick the commit you want and download the file from that view. Or put the commit SHA in the raw link in place of the branch name.",
    },
    {
      q: "Will a downloaded folder update when the repository changes?",
      a: "No. A ZIP is a snapshot of the folder at the moment you downloaded it. If you want updates, use `git sparse-checkout` and run `git pull`, or download the folder again.",
    },
  ],
};

export default post;
