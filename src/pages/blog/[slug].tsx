import type { GetStaticPaths, GetStaticProps } from "next";
import BlogPost, { type BlogPostProps } from "@/views/BlogPost";
import { getPost, getPostSlugs, getPostSummaries, readingMinutes } from "@/content/blog";
import { defaultLocale, isLocale, locales } from "@/i18n";

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: getPostSlugs().flatMap((slug) => locales.map((locale) => ({ params: { slug }, locale }))),
  fallback: false,
});

// Only the active locale's text is sent to the page.
export const getStaticProps: GetStaticProps<BlogPostProps> = async ({ params, locale }) => {
  const lang = isLocale(locale) ? locale : defaultLocale;
  const post = getPost(String(params?.slug), lang);
  if (!post) return { notFound: true };
  return {
    props: {
      post,
      readingMinutes: readingMinutes(post.content),
      related: getPostSummaries(lang, post.related),
    },
  };
};

export default function BlogPostPage(props: BlogPostProps) {
  return <BlogPost {...props} />;
}
