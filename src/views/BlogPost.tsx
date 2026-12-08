import Link from "next/link";
import { ArrowRight, ChevronRight, Download, Info } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/Seo";
import { Button } from "@/components/ui/button";
import { RichText } from "@/components/blog/RichText";
import { intlLocales, localizedUrl, useLocale, useTranslation, type Locale } from "@/i18n";
import { siteConfig } from "@/config/site";
import { plainText } from "@/content/blog";
import type { Block, PostContent, PostMeta, PostSummary } from "@/content/blog/types";

export interface BlogPostProps {
  post: PostMeta & { content: PostContent };
  readingMinutes: number;
  related: PostSummary[];
}

export function formatDate(date: string, locale: Locale) {
  return new Intl.DateTimeFormat(intlLocales[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 id={block.id} className="scroll-mt-24 pt-4 text-2xl md:text-3xl font-bold tracking-tight">
          {block.text}
        </h2>
      );
    case "h3":
      return <h3 className="pt-2 text-xl font-semibold">{block.text}</h3>;
    case "p":
      return (
        <p className="leading-7 text-foreground/90">
          <RichText text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const Tag = block.type;
      return (
        <Tag className={`${block.type === "ol" ? "list-decimal" : "list-disc"} space-y-2 pl-6 leading-7 text-foreground/90`}>
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case "code":
      return (
        <pre className="overflow-x-auto rounded-lg border bg-muted/60 p-4 text-sm leading-6">
          <code className="font-mono">{block.code}</code>
        </pre>
      );
    case "note":
      return (
        <div className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent/10 p-4 text-sm leading-6">
          <Info className="mt-0.5 h-4 w-4 flex-shrink-0 text-accent" aria-hidden="true" />
          <p>
            <RichText text={block.text} />
          </p>
        </div>
      );
    case "table":
      return (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted/60">
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} scope="col" className="px-4 py-3 font-semibold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, r) => (
                <tr key={r} className="border-t">
                  {row.map((cell, c) => (
                    <td key={c} className="px-4 py-3 align-top text-foreground/90">
                      <RichText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case "cta":
      return (
        <div className="rounded-xl border border-primary/30 bg-primary/5 p-6 space-y-3">
          <p className="text-lg font-semibold">{block.title}</p>
          <p className="text-sm leading-6 text-foreground/90">
            <RichText text={block.text} />
          </p>
          <Button asChild>
            <Link href="/">
              <Download className="mr-2 h-4 w-4" aria-hidden="true" />
              {block.button}
            </Link>
          </Button>
        </div>
      );
  }
}

export default function BlogPost({ post, readingMinutes, related }: BlogPostProps) {
  const t = useTranslation();
  const locale = useLocale();
  const { content } = post;
  const path = `/blog/${post.slug}`;
  const url = localizedUrl(path, locale);
  const toc = content.blocks.filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2");

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: content.title,
      description: content.description,
      inLanguage: intlLocales[locale],
      datePublished: post.datePublished,
      dateModified: post.dateModified,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      image: `${siteConfig.url}${siteConfig.ogImage}`,
      author: { "@type": "Person", name: siteConfig.ownerName, url: siteConfig.ownerWebsite },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        logo: { "@type": "ImageObject", url: `${siteConfig.url}/logo.png` },
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.nav.home, item: localizedUrl("/", locale) },
        { "@type": "ListItem", position: 2, name: t.blog.nav, item: localizedUrl("/blog", locale) },
        { "@type": "ListItem", position: 3, name: content.title, item: url },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: content.faq.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: plainText(f.a) },
      })),
    },
  ];

  return (
    <>
      <Seo
        title={content.metaTitle}
        description={content.description}
        path={path}
        jsonLd={jsonLd}
        ogType="article"
        publishedTime={post.datePublished}
        modifiedTime={post.dateModified}
      />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 container py-8">
          <article className="max-w-3xl mx-auto space-y-6">
            <nav aria-label={t.blog.breadcrumb}>
              <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
                <li className="flex items-center gap-1">
                  <Link href="/" className="hover:text-accent">{t.nav.home}</Link>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </li>
                <li className="flex items-center gap-1">
                  <Link href="/blog" className="hover:text-accent">{t.blog.nav}</Link>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </li>
                <li aria-current="page" className="text-foreground/80 line-clamp-1">{content.title}</li>
              </ol>
            </nav>

            <header className="space-y-3">
              <h1 className="text-3xl md:text-4xl font-bold tracking-tighter">{content.title}</h1>
              <p className="flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span>
                  {t.blog.by}{" "}
                  <a href={siteConfig.ownerWebsite} target="_blank" rel="noopener noreferrer author" className="hover:text-accent">
                    {siteConfig.ownerName}
                  </a>
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={post.dateModified}>
                  {post.dateModified !== post.datePublished
                    ? t.blog.updated(formatDate(post.dateModified, locale))
                    : t.blog.published(formatDate(post.datePublished, locale))}
                </time>
                <span aria-hidden="true">·</span>
                <span>{t.blog.minRead(readingMinutes)}</span>
              </p>
            </header>

            <section className="rounded-xl border bg-card p-5 space-y-2">
              <h2 className="font-semibold">{content.quickAnswer.title}</h2>
              <p className="text-sm leading-6 text-foreground/90">
                <RichText text={content.quickAnswer.text} />
              </p>
            </section>

            {toc.length > 1 && (
              <nav aria-labelledby="toc-heading" className="rounded-xl border p-5">
                <h2 id="toc-heading" className="mb-3 font-semibold">{t.blog.toc}</h2>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm">
                  {toc.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-primary hover:text-accent hover:underline">
                        {h.text}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="#faq" className="text-primary hover:text-accent hover:underline">{t.blog.faqTitle}</a>
                  </li>
                </ol>
              </nav>
            )}

            <div className="space-y-5">
              {content.blocks.map((block, i) => (
                <BlockView key={i} block={block} />
              ))}
            </div>

            <section aria-labelledby="faq" className="space-y-4 pt-4">
              <h2 id="faq" className="scroll-mt-24 text-2xl md:text-3xl font-bold tracking-tight">
                {t.blog.faqTitle}
              </h2>
              <div className="divide-y rounded-xl border">
                {content.faq.map((f, i) => (
                  <details key={i} className="group p-4" open={i === 0}>
                    <summary className="cursor-pointer list-none font-medium flex items-start justify-between gap-4">
                      <h3 className="text-base">{f.q}</h3>
                      <ChevronRight className="mt-1 h-4 w-4 flex-shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" />
                    </summary>
                    <p className="mt-3 text-sm leading-6 text-foreground/90">
                      <RichText text={f.a} />
                    </p>
                  </details>
                ))}
              </div>
            </section>

            {related.length > 0 && (
              <section aria-labelledby="related-heading" className="space-y-4 pt-4">
                <h2 id="related-heading" className="text-2xl font-bold tracking-tight">{t.blog.related}</h2>
                <ul className="grid gap-4 sm:grid-cols-2">
                  {related.map((r) => (
                    <li key={r.slug} className="rounded-xl border p-5 space-y-2">
                      <Link href={`/blog/${r.slug}`} className="font-semibold hover:text-accent">
                        {r.title}
                      </Link>
                      <p className="text-sm text-muted-foreground line-clamp-3">{r.excerpt}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <p className="pt-2">
              <Link href="/blog" className="inline-flex items-center gap-1 text-sm text-primary hover:text-accent">
                {t.blog.allArticles}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </p>
          </article>
        </main>
        <Footer />
      </div>
    </>
  );
}
