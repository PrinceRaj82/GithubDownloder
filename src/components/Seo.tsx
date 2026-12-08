import Head from "next/head";
import { siteConfig } from "@/config/site";
import { localizedUrl, useLocale, type Locale } from "@/i18n";

interface SeoProps {
  title: string;
  description: string;
  /** Route path without locale prefix, e.g. "/about". */
  path: string;
  /** Force the canonical to this locale (e.g. "en" for English-only pages). */
  canonicalLocale?: Locale;
  /** Keep the page out of search results (404 etc.). */
  noindex?: boolean;
  /** Extra JSON-LD objects for this page. */
  jsonLd?: object[];
  /** Open Graph type; "article" adds the article:* times below. */
  ogType?: "website" | "article";
  /** YYYY-MM-DD, used when ogType is "article". */
  publishedTime?: string;
  modifiedTime?: string;
}

/**
 * Per-page SEO tags: title, description, canonical, Open Graph and Twitter.
 * `key` props let next/head replace the defaults set in _app.tsx.
 */
export function Seo({
  title,
  description,
  path,
  canonicalLocale,
  noindex,
  jsonLd,
  ogType = "website",
  publishedTime,
  modifiedTime,
}: SeoProps) {
  const locale = useLocale();
  const url = localizedUrl(path, canonicalLocale ?? locale);
  const image = `${siteConfig.url}${siteConfig.ogImage}`;

  return (
    <Head>
      <title key="title">{title}</title>
      <meta key="description" name="description" content={description} />
      {noindex ? (
        <meta key="robots" name="robots" content="noindex, follow" />
      ) : (
        <link key="canonical" rel="canonical" href={url} />
      )}

      <meta key="og:type" property="og:type" content={ogType} />
      {ogType === "article" && publishedTime && (
        <meta key="article:published_time" property="article:published_time" content={publishedTime} />
      )}
      {ogType === "article" && modifiedTime && (
        <meta key="article:modified_time" property="article:modified_time" content={modifiedTime} />
      )}
      <meta key="og:site_name" property="og:site_name" content={siteConfig.name} />
      <meta key="og:title" property="og:title" content={title} />
      <meta key="og:description" property="og:description" content={description} />
      {!noindex && <meta key="og:url" property="og:url" content={url} />}
      <meta key="og:image" property="og:image" content={image} />
      <meta key="og:image:width" property="og:image:width" content="1200" />
      <meta key="og:image:height" property="og:image:height" content="630" />
      <meta key="og:image:alt" property="og:image:alt" content={siteConfig.name} />

      <meta key="twitter:card" name="twitter:card" content="summary_large_image" />
      <meta key="twitter:title" name="twitter:title" content={title} />
      <meta key="twitter:description" name="twitter:description" content={description} />
      <meta key="twitter:image" name="twitter:image" content={image} />

      {jsonLd?.map((data, i) => (
        <script
          key={`jsonld-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}
    </Head>
  );
}
