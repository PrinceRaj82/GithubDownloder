// English is the source of truth: every other locale must match this shape
// (enforced by the `Messages` type), so a missing translation fails type-checking.
const en = {
  languageName: "English",

  blog: {
    nav: "Blog",
    indexMetaTitle: "GitHub Download Guides & Tips | GitHub Folder Downloader",
    indexMetaDescription:
      "Step-by-step guides for downloading GitHub repositories, single files and folders, with or without Git. Clear instructions for beginners and developers.",
    indexTitle: "Blog",
    indexSubtitle: "Step-by-step guides for downloading repositories, files and folders from GitHub.",
    breadcrumb: "Breadcrumb",
    toc: "On this page",
    published: (date: string) => `Published ${date}`,
    updated: (date: string) => `Updated ${date}`,
    minRead: (n: number) => `${n} min read`,
    by: "By",
    faqTitle: "Frequently asked questions",
    related: "Related guides",
    readMore: "Read guide",
    allArticles: "All articles",
    moreGuides: "More guides",
    linkRepo: "How to download a GitHub repository",
    linkFileFolder: "How to download a single file or folder from GitHub",
    linkMeaning: "GitHub full form and meaning",
  },

  nav: {
    home: "Home",
    about: "About",
    guide: "Guide",
    github: "GitHub",
    createdBy: "Created by Rajkumar Prince",
    visitCreator: "Visit Creator's Website",
    toggleTheme: "Toggle theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    changeLanguage: "Change language",
    contact: "Contact",
  },

  footer: {
    rights: (year: number) => `© ${year} GitHub Folder Downloader. All rights reserved.`,
    createdBy: "Created by",
    legalNav: "Legal",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    disclaimer: "Disclaimer",
  },

  home: {
    metaTitle: "GitHub Folder Downloader – Download Any GitHub Folder as ZIP",
    metaDescription:
      "Download a single folder, file or full repository from GitHub as a ZIP – no Git, no signup. Paste a GitHub URL and download in seconds. Free and fast.",
    heroAria: "Hero section with GitHub downloader",
    heroTitle: "Download Any GitHub Folder, File or Repository",
    heroSubtitle:
      "Easily download any public GitHub repository, folder, or file without using Git or command line tools. Perfect for developers, students, and code enthusiasts.",
    mainActions: "Main actions",
    getStarted: "Get Started",
    getStartedAria: "Start downloading GitHub repositories",
    learnHow: "Learn How It Works",
    learnHowAria: "Learn how GitHub Folder Downloader works",
    keyFeatures: "Key features",
    noAuth: "No authentication required",
    freeOpenSource: "100% free & open source",
    recentTitle: "Recent Downloads",
    recentSubtitle: "Your download history is saved locally for easy access",
    badge: "Simple & Powerful",
    featuresTitle: "Everything you need to explore GitHub repositories",
    featuresSubtitle:
      "GitHub Folder Downloader makes it easy to browse and download code from GitHub without any technical knowledge or special tools. Perfect for developers, students, and anyone working with code.",
    featureList: "Feature list",
    repoTitle: "Repository Downloads",
    repoDesc:
      "Download complete repositories with a single click. Perfect for code exploration and learning.",
    folderTitle: "Folder Downloads",
    folderDesc:
      "Download specific folders as ZIP archives. Get only what you need from large projects.",
    fileTitle: "File Downloads",
    fileDesc:
      "Download individual files directly to your device. No need to clone entire repositories.",
    historyTitle: "Download History",
    historyDesc:
      "Track your recent downloads for easy access. Never lose track of useful repositories.",
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Common questions about using GitHub Folder Downloader for GitHub downloads",
  },

  faq: [
    {
      question: "Can I download a complete GitHub repository?",
      answer:
        "Yes, you can download any public GitHub repository as a ZIP file. Simply enter the repository URL in the search box and click the download button.",
    },
    {
      question: "Is it possible to download a specific folder from a repository?",
      answer:
        "Absolutely! GitHub Folder Downloader allows you to navigate through repositories and download specific folders. After searching for a repository, you can browse its contents and download any folder you need.",
    },
    {
      question: "Can I download individual files?",
      answer:
        "Yes, you can download individual files from any public GitHub repository. Navigate to the file you want and use the download button to save it to your device.",
    },
    {
      question: "Do I need a GitHub account to use GitHub Folder Downloader?",
      answer:
        "No, GitHub Folder Downloader works without requiring you to have a GitHub account or to be logged in. You can freely download public repositories, folders, and files anonymously.",
    },
    {
      question: "Are there any rate limits when using GitHub Folder Downloader?",
      answer:
        "GitHub Folder Downloader uses the GitHub API which has rate limits for anonymous users. If you encounter any limitations, try again later or consider signing in with your GitHub account for higher limits.",
    },
    {
      question: "Does GitHub Folder Downloader work with private repositories?",
      answer:
        "GitHub Folder Downloader can only access public repositories. Private repositories require authentication and specific permissions that are not currently supported by this tool.",
    },
  ],

  about: {
    metaTitle: "About GitHub Folder Downloader",
    metaDescription: "GitHub Folder Downloader is a free, browser-based tool for downloading folders, files and repositories from public GitHub repos without Git. Learn how it works.",
    title: "About GitHub Folder Downloader",
    subtitle:
      "A simple tool for downloading GitHub repositories, folders, and files without Git",
    whatTitle: "What is GitHub Folder Downloader?",
    whatDesc: "Your one-stop solution for easily downloading GitHub content",
    whatP1:
      "GitHub Folder Downloader is a lightweight, frontend-only tool designed to make downloading GitHub content easier for everyone. Whether you need to grab an entire repository, a specific folder, or just a single file, GitHub Folder Downloader simplifies the process without requiring any authentication or complex setup.",
    whatP2:
      "Built with simplicity in mind, GitHub Folder Downloader provides an intuitive interface that works across all devices. Just paste a GitHub URL, navigate through the repository structure, and download what you need with a single click.",
    quickActions: "Quick actions",
    tryNow: "Try It Now",
    tryNowAria: "Try GitHub Folder Downloader now",
    viewGuide: "View Guide",
    viewGuideAria: "View user guide",
    keyFeatures: "Key Features",
    repoTitle: "Repository Downloads",
    repoDesc:
      "Download entire repositories with a single click. Perfect for getting started with new projects or studying codebases.",
    folderTitle: "Folder Downloads",
    folderDesc:
      "Only interested in specific parts of a project? Navigate to any folder and download just what you need, compressed into a convenient zip file.",
    fileTitle: "File Downloads",
    fileDesc:
      "Need just a single file? GitHub Folder Downloader makes it easy to download individual files without having to clone the entire repository.",
    howTitle: "How It Works",
    howP1:
      "GitHub Folder Downloader uses the GitHub REST API to fetch repository information and content. It's entirely frontend-based, running in your browser without requiring a backend server. This makes it fast, secure, and easy to use.",
    howP2:
      "For repositories and large folders, GitHub Folder Downloader leverages GitHub's native zip download functionality. For individual files and smaller folders, it fetches and packages content on-demand using JSZip.",
    howP3:
      "Your recent downloads are stored locally in your browser using localStorage, making it easy to access your frequently used repositories without having to search for them again.",
    readGuide: "Read the Full Guide",
    whyTitle: "Why Use GitHub Folder Downloader?",
    noGitTitle: "No Git Required",
    noGitDesc:
      "Download repositories without installing Git or learning Git commands",
    selectiveTitle: "Selective Downloads",
    selectiveDesc: "Only download the parts of a repository you actually need",
    noAuthTitle: "No Authentication",
    noAuthDesc: "Access public repositories without creating a GitHub account",
    mobileTitle: "Mobile Friendly",
    mobileDesc:
      "Download GitHub content from any device, including smartphones and tablets",
    startNow: "Start Using GitHub Folder Downloader Now",
  },

  guide: {
    metaTitle: "How to Use GitHub Folder Downloader: Step-by-Step Guide",
    metaDescription:
      "Step-by-step guide to GitHub Folder Downloader: paste a GitHub link, browse the repository and download a folder, file or whole repo as a ZIP.",
    title: "User Guide",
    subtitle: "Learn how to use GitHub Folder Downloader efficiently",
    gettingStarted: "Getting Started",
    step1Title: "Find a GitHub Repository",
    step1Desc:
      "Start by finding the GitHub repository, folder, or file you want to download. You'll need the URL from your browser's address bar.",
    exampleUrls: "Example URLs",
    step2Title: "Enter the URL",
    step2Desc:
      'Paste the URL into the input field on the GitHub Folder Downloader homepage and click "Explore".',
    explore: "Explore",
    step2Note:
      "GitHub Folder Downloader will automatically detect if you're trying to access a repository, folder, or file and show you the appropriate content.",
    step3Title: "Navigate and Download",
    step3Desc: "Once the repository content is loaded, you can:",
    dlRepoTitle: "Download the entire repository",
    dlRepoDesc:
      'Use the "Download entire repository" button at the bottom of the page.',
    navTitle: "Navigate through folders",
    navDesc:
      'Click on folder names or icons to navigate into directories. Use the breadcrumbs or "Up to parent directory" button to navigate back.',
    dlFolderTitle: "Download a specific folder",
    dlFolderDesc:
      'Navigate to the folder and use the "Download this directory" button. The folder will be downloaded as a ZIP file.',
    dlFileTitle: "Download individual files",
    dlFileDesc:
      "Click the download icon next to any file to download it directly.",
    recentTitle: "Recent Downloads",
    recentDesc:
      "GitHub Folder Downloader keeps track of your recent downloads to make it easy to access repositories you've previously downloaded.",
    accessTitle: "Accessing Recent Downloads",
    accessDesc:
      "Your recent downloads are displayed on the homepage. Click on any item to go directly to that repository, folder, or file.",
    manageTitle: "Managing Your History",
    manageDesc:
      "You can remove individual items from your history or clear the entire history using the buttons provided in the Recent Downloads section.",
    tipsTitle: "Tips and Tricks",
    directTitle: "Direct Access",
    directDesc:
      "You can directly paste folder or file URLs from GitHub to jump straight to that location within GitHub Folder Downloader.",
    darkTitle: "Dark Mode",
    darkDesc:
      "Toggle between light and dark mode using the theme button in the top navigation bar to reduce eye strain.",
    mobileTitle: "Mobile Usage",
    mobileDesc:
      "GitHub Folder Downloader is fully responsive and works on mobile devices, making it easy to download GitHub content on the go.",
    rateTitle: "API Rate Limits",
    rateDesc:
      "GitHub's API has rate limits for unauthenticated requests. If you encounter errors, wait a few minutes before trying again.",
  },

  notFound: {
    metaTitle: "404 - Page Not Found | GitHub Folder Downloader",
    metaDescription: "The page you’re looking for doesn’t exist.",
    title: "Page not found",
    desc: "Sorry, we couldn't find the page you're looking for. It might have been moved or deleted.",
    home: "Return to Home",
    guide: "View Guide",
  },

  explorer: {
    placeholder: "Enter GitHub URL (e.g., https://github.com/user/repo)",
    loading: "Loading...",
    explore: "Explore",
    backToSearch: "Back to search",
    noDescription: "No description available",
    stars: (n: number) => `${n} stars`,
    forks: (n: number) => `${n} forks`,
    watchers: (n: number) => `${n} watchers`,
    lastUpdated: (date: string) => `Last updated: ${date}`,
    root: "Root",
    upToParent: "Up to parent directory",
    emptyDir: "This directory is empty",
    downloadDirectory: "Download this directory",
    downloadRepository: "Download entire repository",
    loadingFile: "Loading file content...",
    videoUnsupported: "Your browser does not support the video tag.",
    audioUnsupported: "Your browser does not support the audio tag.",
    binaryFile: (kb: number) => `Binary file (${kb}KB)`,
    binaryNoPreview:
      "This file type cannot be previewed as text. Click download to save the file.",
  },

  recent: {
    title: "Recent Downloads",
    empty: "No recent downloads",
    emptyHint: "Your download history will appear here",
    clearAll: "Clear All",
  },

  toast: {
    error: "Error",
    downloadError: "Download Error",
    navigationError: "Navigation Error",
    fileDownloaded: "File Downloaded",
    directoryDownloaded: "Directory Downloaded",
    downloadComplete: "Download Complete",
    repoDownloadStarted: "Repository Download Started",
    successfullyDownloaded: (name: string) => `Successfully downloaded ${name}`,
    downloading: (name: string) => `Downloading ${name}`,
  },

  legal: {
    lastUpdated: (date: string) => `Last updated: ${date}`,
    englishOnly: "This document is provided in English. The English version is the official and legally binding version.",
    privacyMeta: "How GitHub Folder Downloader handles your data, cookies, and advertising (including Google AdSense).",
    termsMeta: "The terms and conditions for using GitHub Folder Downloader.",
    disclaimerMeta: "Important disclaimers about GitHub Folder Downloader, GitHub content, and advertising.",
  },

  contact: {
    metaTitle: "Contact Us | GitHub Folder Downloader",
    metaDescription: "Get in touch with the GitHub Folder Downloader team for questions, feedback, bug reports, or privacy requests.",
    title: "Contact Us",
    subtitle: "Questions, feedback, bug reports or privacy requests? We would love to hear from you.",
    emailTitle: "Email",
    emailDesc: "The fastest way to reach us. We usually reply within 2–3 business days.",
    formTitle: "Send a message",
    formDesc: "Fill in the form and it will open in your email app, ready to send.",
    name: "Your name",
    email: "Your email",
    subject: "Subject",
    message: "Message",
    send: "Send message",
    formNote: "GitHub Folder Downloader does not store anything you type here. The message is sent from your own email app.",
    websiteTitle: "Creator's website",
    websiteDesc: "You can also reach the creator, Rajkumar Prince, through his personal website.",
    visitWebsite: "Visit website",
  },

  errors: {
    unknown: "An unknown error occurred",
    noDownloadUrl: "No download URL available for this file",
    invalidUrl: "Invalid GitHub URL",
    invalidFileUrl: "Invalid GitHub file URL",
    fetchRepo: "Failed to fetch repository",
    fetchRepoData: "Failed to fetch repository data",
    fetchContents: "Failed to fetch contents",
    fetchFile: "Failed to fetch file",
    fetchFileData: "Failed to fetch file data",
    fetchFileContent: "Failed to fetch file content",
    fetchFolder: "Failed to fetch folder contents",
    downloadFile: "Failed to download file",
    downloadFolder: "Failed to download folder",
    downloadDirectory: "Failed to download directory",
    downloadRepository: "Failed to download repository",
    downloadItem: "Failed to download item",
    navigateFolder: "Failed to navigate to folder",
    navigateParent: "Failed to navigate to parent folder",
    loadFile: "Failed to load file",
    loadImage: "Failed to load image preview",
    loadVideo: "Failed to load video preview",
    loadAudio: "Failed to load audio preview",
  },
};

export type Messages = typeof en;
export default en;
