// Central site settings. Values that differ per deployment come from
// environment variables (see .env.example); NEXT_PUBLIC_* values are inlined
// at build time, so rebuild after changing them.

/** AdSense publisher ID, e.g. "ca-pub-1234567890123456". Empty = ads disabled. */
const adsenseClient = (process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "").trim();

/** Production origin, no trailing slash. Used for canonical/hreflang/OG URLs. */
const url = (process.env.NEXT_PUBLIC_SITE_URL || "https://githubfolderdownloader.cv")
  .trim()
  .replace(/\/+$/, "");

export const siteConfig = {
  name: "GitHub Folder Downloader",
  url,
  /** Default social-share image (1200x630), path relative to `url`. */
  ogImage: "/og-image.png",
  /** Person/entity responsible for the site (shown in the legal pages). */
  ownerName: "Rajkumar Prince",
  ownerWebsite: "https://rajkumarprince.me",
  /** Public contact address shown on the Contact and legal pages. */
  contactEmail: (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim(),
  /** Governing-law jurisdiction used in the Terms of Service. */
  jurisdiction: "India",
  /** "Last updated" date shown on the legal pages (YYYY-MM-DD). */
  legalLastUpdated: "2026-12-08",
  adsenseClient,
  /** Google Search Console HTML-tag verification code (content="..." value). */
  googleSiteVerification: (process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "").trim(),
  /** Bing Webmaster Tools verification code (msvalidate.01). */
  bingSiteVerification: (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION || "").trim(),
};
