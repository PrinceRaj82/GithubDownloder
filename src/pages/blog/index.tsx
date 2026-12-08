import type { GetStaticProps } from "next";
import BlogIndex from "@/views/BlogIndex";
import { getPostSummaries } from "@/content/blog";
import type { PostSummary } from "@/content/blog/types";
import { defaultLocale, isLocale } from "@/i18n";

interface Props {
  posts: PostSummary[];
}

export const getStaticProps: GetStaticProps<Props> = async ({ locale }) => ({
  props: { posts: getPostSummaries(isLocale(locale) ? locale : defaultLocale) },
});

export default function BlogIndexPage({ posts }: Props) {
  return <BlogIndex posts={posts} />;
}
