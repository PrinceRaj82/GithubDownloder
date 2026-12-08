import Link from "next/link";
import type { ReactNode } from "react";

const TOKEN = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`/g;

/**
 * Renders a string with the blog's inline markup: [text](href) links and `code`.
 * Internal links (starting with "/") use next/link, which keeps the current locale.
 */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let i = 0;
  for (const m of text.matchAll(TOKEN)) {
    const start = m.index ?? 0;
    if (start > last) out.push(text.slice(last, start));
    if (m[3] !== undefined) {
      out.push(
        <code key={i++} className="rounded bg-muted px-1.5 py-0.5 font-mono text-[0.9em] text-foreground">
          {m[3]}
        </code>
      );
    } else {
      const [, label, href] = m;
      const cls = "text-primary underline underline-offset-4 hover:text-accent";
      out.push(
        href.startsWith("/") || href.startsWith("#") ? (
          <Link key={i++} href={href} className={cls}>
            {label}
          </Link>
        ) : (
          <a key={i++} href={href} className={cls} target="_blank" rel="noopener noreferrer">
            {label}
          </a>
        )
      );
    }
    last = start + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
