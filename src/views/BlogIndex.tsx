import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Seo } from "@/components/Seo";
import { localizedUrl, useLocale, useTranslation } from "@/i18n";
import type { PostSummary } from "@/content/blog/types";
import { formatDate } from "@/views/BlogPost";

export default function BlogIndex({ posts }: { posts: PostSummary[] }) {
  const t = useTranslation();
  const locale = useLocale();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: t.blog.indexMetaTitle,
      description: t.blog.indexMetaDescription,
      url: localizedUrl("/blog", locale),
      blogPost: posts.map((p) => ({
        "@type": "BlogPosting",
        headline: p.title,
        url: localizedUrl(`/blog/${p.slug}`, locale),
        datePublished: p.datePublished,
      })),
    },
  ];

  return (
    <>
      <Seo title={t.blog.indexMetaTitle} description={t.blog.indexMetaDescription} path="/blog" jsonLd={jsonLd} />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 container py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter">{t.blog.indexTitle}</h1>
              <p className="text-xl text-muted-foreground">{t.blog.indexSubtitle}</p>
            </header>
            <ul className="grid gap-6 md:grid-cols-2">
              {posts.map((p) => (
                <li key={p.slug} className="flex flex-col rounded-xl border bg-card p-6 space-y-3">
                  <h2 className="text-xl font-semibold leading-snug">
                    <Link href={`/blog/${p.slug}`} className="hover:text-accent">
                      {p.title}
                    </Link>
                  </h2>
                  <p className="flex-1 text-sm leading-6 text-muted-foreground">{p.excerpt}</p>
                  <p className="text-xs text-muted-foreground">
                    <time dateTime={p.datePublished}>{formatDate(p.datePublished, locale)}</time>
                    {" · "}
                    {t.blog.minRead(p.readingMinutes)}
                  </p>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:text-accent"
                    aria-label={`${t.blog.readMore}: ${p.title}`}
                  >
                    {t.blog.readMore}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
