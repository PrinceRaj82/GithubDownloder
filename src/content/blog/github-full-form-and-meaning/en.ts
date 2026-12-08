import type { PostContent } from "../types";

const post: PostContent = {
  title: "GitHub Full Form and Meaning: What GitHub Is and What It's Used For",
  metaTitle: "GitHub Full Form and Meaning, Explained Simply",
  description:
    "GitHub has no official full form: the name joins Git and hub. Learn what GitHub means, how it differs from Git, what it is used for and who owns it.",
  excerpt:
    "GitHub isn't an acronym. Here is what the name means, where the word Git comes from, how GitHub differs from Git and what people use it for.",
  quickAnswer: {
    title: "Quick answer",
    text: "GitHub has no official full form. The name combines Git, a version control tool, and hub, a central place where people meet. GitHub means \"a hub for Git\": a website where people store code in Git repositories, share it and work on it together.",
  },
  blocks: [
    {
      type: "p",
      text: "People often look up GitHub's full form as if it were an acronym, like HTML or CPU. It isn't one, and the real story behind the name also explains what GitHub does.",
    },

    { type: "h2", id: "full-form", text: "Does GitHub have a full form?" },
    { type: "p", text: "No. GitHub is a brand name made from two words:" },
    {
      type: "table",
      head: ["Part", "Meaning"],
      rows: [
        ["Git", "A free version control system that records every change made to a set of files. Linus Torvalds created it in 2005 to manage the source code of the Linux kernel."],
        ["Hub", "A central place where people or things come together, like an airport hub."],
      ],
    },
    {
      type: "p",
      text: "Put together, GitHub is a central place for projects that use Git. Quiz sites and interview prep lists sometimes give expansions such as \"Global Information Tracker Hub\". GitHub has never used them.",
    },

    { type: "h2", id: "git-name", text: "Where the name Git comes from" },
    {
      type: "p",
      text: "Git isn't an acronym either. In British slang, a \"git\" is an unpleasant or foolish person, and Torvalds joked that he names all his projects after himself, Linux being the first. Git's original README lists mock meanings for the word depending on your mood. When the tool works for you, it is a \"global information tracker\". When it breaks, the README suggests a much ruder phrase. That joke is where the \"global information tracker\" full form you see online comes from.",
    },

    { type: "h2", id: "meaning", text: "What GitHub means in simple words" },
    {
      type: "p",
      text: "GitHub is a website and cloud service, at github.com, where people keep code and other files in Git repositories online. A repository is a project folder together with its complete change history. Because the repository lives online, many people can work on the same project from different places, review each other's changes and see who changed what, when and why.",
    },
    {
      type: "p",
      text: "A useful comparison is Google Drive built for code: every version is saved, and there are tools for discussing and approving changes before they go in.",
    },

    { type: "h2", id: "git-vs-github", text: "Git vs GitHub: what's the difference?" },
    {
      type: "table",
      head: ["", "Git", "GitHub"],
      rows: [
        ["What it is", "Software you install", "A website and cloud service"],
        ["Where it runs", "On your computer", "Online, at github.com"],
        ["Made by", "Linus Torvalds in 2005, now an open source project", "GitHub, Inc. in 2008, now owned by Microsoft"],
        ["Cost", "Free and open source", "Free for most use, with paid plans for teams"],
        ["Needs the other?", "No", "Yes, it is built around Git"],
      ],
    },
    {
      type: "p",
      text: "You can use Git without ever touching GitHub. GitHub also isn't the only place to host Git repositories: GitLab and Bitbucket do the same job.",
    },

    { type: "h2", id: "uses", text: "What is GitHub used for?" },
    {
      type: "ul",
      items: [
        "Storing code online with every version saved, so nothing is lost when a laptop dies.",
        "Teamwork. Developers propose changes in pull requests, and teammates review and approve them before they are merged.",
        "Open source. Projects such as Python, React and VS Code are developed in public on GitHub, and anyone can read the code or suggest a fix.",
        "Tracking bugs and ideas with Issues, and planning work with Projects.",
        "Running tests and deployments automatically with GitHub Actions.",
        "Hosting simple websites for free with GitHub Pages.",
        "Writing code with AI suggestions through GitHub Copilot.",
        "Showing your work. Many employers look at a candidate's GitHub profile.",
        "Downloading software and code. Many open source programs publish their installers on GitHub, and you can [download a whole repository](/blog/download-github-repository) or [a single file or folder](/blog/download-file-or-folder-from-github) without an account.",
      ],
    },

    { type: "h2", id: "terms", text: "Common GitHub words explained" },
    {
      type: "table",
      head: ["Word", "Meaning"],
      rows: [
        ["Repository (repo)", "A project folder with its full change history"],
        ["Commit", "A saved change, with a short message describing it"],
        ["Branch", "A separate line of work, so you can try changes without touching the main version"],
        ["Fork", "Your own copy of someone else's repository on GitHub"],
        ["Clone", "A copy of a repository downloaded with Git, including its history"],
        ["Pull request", "A request to merge your changes into a project"],
        ["Issue", "A bug report, task or idea attached to a repository"],
        ["Star", "A bookmark, and a rough sign of how popular a project is"],
        ["README", "The file shown on a repository's front page that explains the project"],
      ],
    },

    { type: "h2", id: "history", text: "A short history of GitHub" },
    {
      type: "ul",
      items: [
        "2005: Linus Torvalds releases Git.",
        "2008: Tom Preston-Werner, Chris Wanstrath and PJ Hyett launch GitHub in April. Scott Chacon is often listed as a co-founder too.",
        "2018: Microsoft announces in June that it will buy GitHub for $7.5 billion in stock. The deal closes on October 26, and GitHub keeps running as its own platform.",
        "2021: GitHub Copilot, an AI coding assistant, launches as a preview.",
        "2025: GitHub's [Octoverse report](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/) counts more than 180 million developers and about 630 million repositories, with more than 36 million developers joining in a single year.",
      ],
    },

    { type: "h2", id: "is-it-free", text: "Is GitHub free?" },
    {
      type: "p",
      text: "For most people, yes. A free account can create unlimited public and private repositories. Paid plans add features that companies need, such as advanced security and administration. You don't need any account to view or download public code.",
    },

    { type: "h2", id: "get-started", text: "How to get started with GitHub" },
    {
      type: "ol",
      items: [
        "Create a free account at [github.com](https://github.com/signup).",
        "Explore public repositories. Search for a topic you know and read a project's README.",
        "Create your first repository with the `New` button and tick the option to add a README.",
        "Install [Git](https://git-scm.com/downloads) or [GitHub Desktop](https://desktop.github.com/) to work with repositories on your computer.",
        "If you only need code from a project, you can skip all of this. Our guide on [how to download a GitHub repository](/blog/download-github-repository) shows how.",
      ],
    },
    {
      type: "cta",
      title: "Need just one folder from a GitHub project?",
      text: "Paste a github.com link into GitHub Folder Downloader and download the repository, a folder or a single file as a ZIP, without an account.",
      button: "Try GitHub Folder Downloader",
    },
  ],
  faq: [
    {
      q: "What is the full form of GitHub?",
      a: "GitHub has no official full form. The name joins Git, the version control system it is built on, and hub, meaning a central place. Expansions such as \"Global Information Tracker Hub\" are not used by GitHub.",
    },
    {
      q: "What is the full form of Git?",
      a: "Git has no official full form either. Its README jokes that it stands for \"global information tracker\" when it works, and Linus Torvalds has said he named it after himself, since \"git\" is British slang for an unpleasant person.",
    },
    {
      q: "Who owns GitHub?",
      a: "Microsoft, since October 2018. It bought GitHub for $7.5 billion in stock, and GitHub still runs as its own platform.",
    },
    {
      q: "Is GitHub a social network?",
      a: "Partly. It has profiles, followers, stars and discussions, but its main purpose is storing and working on code.",
    },
    {
      q: "Can I use GitHub if I don't code?",
      a: "Yes. Writers, designers and researchers use it to keep versions of documents and data, and anyone can browse and [download public projects](/blog/download-github-repository) without an account.",
    },
    {
      q: "Is GitHub safe to use?",
      a: "The platform itself is run by Microsoft and widely used by companies of every size. The code on it is published by anyone, though, so check who maintains a project before you run its software.",
    },
  ],
};

export default post;
