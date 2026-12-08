// Shape of a blog post's localized content. Post text lives in
// src/content/blog/<slug>/<locale>.ts; the registry is src/content/blog/index.ts.
//
// Inline markup allowed inside any text string:
//   [link text](/internal-path)  or  [link text](https://external.site)
//   `inline code`

export type Block =
  | { type: "p"; text: string }
  /** `id` is the anchor used by the table of contents. Keep ids identical across locales. */
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] }
  | { type: "code"; code: string }
  | { type: "note"; text: string }
  | { type: "table"; head: string[]; rows: string[][] }
  /** Call-to-action box pointing at the downloader on the home page. */
  | { type: "cta"; title: string; text: string; button: string };

export interface PostContent {
  /** H1 on the page. */
  title: string;
  /** <title> tag, ideally under 60 characters. */
  metaTitle: string;
  /** Meta description, ideally 140–160 characters. */
  description: string;
  /** Short summary for the blog index and related-post cards. */
  excerpt: string;
  /** Short answer shown at the top of the article. */
  quickAnswer: { title: string; text: string };
  blocks: Block[];
  faq: { q: string; a: string }[];
}

export interface PostMeta {
  slug: string;
  /** YYYY-MM-DD */
  datePublished: string;
  /** YYYY-MM-DD */
  dateModified: string;
  /** Slugs of other posts to link at the end of the article. */
  related: string[];
}

/** Lightweight data for listing a post (index page, related posts). */
export interface PostSummary {
  slug: string;
  title: string;
  excerpt: string;
  datePublished: string;
  readingMinutes: number;
}
