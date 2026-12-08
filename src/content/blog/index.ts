// Blog post registry. To add a post:
//   1. create src/content/blog/<slug>/{en,es,fr,hi,de}.ts exporting a PostContent
//   2. add it to `posts` below
// The sitemap script picks up new post folders automatically.
import type { Locale } from "@/i18n";
import type { Block, PostContent, PostMeta, PostSummary } from "./types";

import repoEn from "./download-github-repository/en";
import repoEs from "./download-github-repository/es";
import repoFr from "./download-github-repository/fr";
import repoHi from "./download-github-repository/hi";
import repoDe from "./download-github-repository/de";
import fileEn from "./download-file-or-folder-from-github/en";
import fileEs from "./download-file-or-folder-from-github/es";
import fileFr from "./download-file-or-folder-from-github/fr";
import fileHi from "./download-file-or-folder-from-github/hi";
import fileDe from "./download-file-or-folder-from-github/de";
import meaningEn from "./github-full-form-and-meaning/en";
import meaningEs from "./github-full-form-and-meaning/es";
import meaningFr from "./github-full-form-and-meaning/fr";
import meaningHi from "./github-full-form-and-meaning/hi";
import meaningDe from "./github-full-form-and-meaning/de";

interface Post extends PostMeta {
  content: Record<Locale, PostContent>;
}

const posts: Post[] = [
  {
    slug: "download-github-repository",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    related: ["download-file-or-folder-from-github", "github-full-form-and-meaning"],
    content: { en: repoEn, es: repoEs, fr: repoFr, hi: repoHi, de: repoDe },
  },
  {
    slug: "download-file-or-folder-from-github",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    related: ["download-github-repository", "github-full-form-and-meaning"],
    content: { en: fileEn, es: fileEs, fr: fileFr, hi: fileHi, de: fileDe },
  },
  {
    slug: "github-full-form-and-meaning",
    datePublished: "2026-12-08",
    dateModified: "2026-12-08",
    related: ["download-github-repository", "download-file-or-folder-from-github"],
    content: { en: meaningEn, es: meaningEs, fr: meaningFr, hi: meaningHi, de: meaningDe },
  },
];

export function getPostSlugs(): string[] {
  return posts.map((p) => p.slug);
}

export function getPost(slug: string, locale: Locale): (PostMeta & { content: PostContent }) | null {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;
  const { content, ...meta } = post;
  return { ...meta, content: content[locale] };
}

/** Removes the inline link/code markup, leaving readable text. */
export function plainText(text: string): string {
  return text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/`([^`]+)`/g, "$1");
}

function blockText(block: Block): string {
  switch (block.type) {
    case "ul":
    case "ol":
      return block.items.join(" ");
    case "table":
      return [...block.head, ...block.rows.flat()].join(" ");
    case "cta":
      return `${block.title} ${block.text}`;
    default:
      return "code" in block ? block.code : block.text;
  }
}

export function readingMinutes(content: PostContent): number {
  const text = [
    content.quickAnswer.text,
    ...content.blocks.map(blockText),
    ...content.faq.map((f) => `${f.q} ${f.a}`),
  ].join(" ");
  const words = plainText(text).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function getPostSummaries(locale: Locale, slugs?: string[]): PostSummary[] {
  const list = slugs ? posts.filter((p) => slugs.includes(p.slug)) : posts;
  return list
    .map((p) => ({
      slug: p.slug,
      title: p.content[locale].title,
      excerpt: p.content[locale].excerpt,
      datePublished: p.datePublished,
      readingMinutes: readingMinutes(p.content[locale]),
    }))
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));
}
