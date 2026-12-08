
import Link from "next/link";
import { useRouter } from "next/router";
import { Github, ExternalLink } from "lucide-react";
import { useTranslation } from "@/i18n";

export function Footer() {
  const year = new Date().getFullYear();
  const { pathname } = useRouter();
  const t = useTranslation();
  
  return (
    <footer className="border-t border-border/30 py-6 bg-card/30 backdrop-blur-sm">
      <div className="container flex flex-col md:flex-row items-center justify-between gap-4 md:h-16">
        <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4">
          <p className="text-sm text-muted-foreground">
            {t.footer.rights(year)}
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <span>{t.footer.createdBy}</span>
            <a 
              href="https://rajkumarprince.me" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-primary hover:text-accent transition-colors"
            >
              Rajkumar Prince
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-4 text-sm">
          <Link
            href="/"
            className={`transition-colors hover:text-accent ${
              pathname === '/' ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/about"
            className={`transition-colors hover:text-accent ${
              pathname === '/about' ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {t.nav.about}
          </Link>
          <Link
            href="/guide"
            className={`transition-colors hover:text-accent ${
              pathname === '/guide' ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {t.nav.guide}
          </Link>
          <Link
            href="/blog"
            className={`transition-colors hover:text-accent ${
              pathname.startsWith('/blog') ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {t.blog.nav}
          </Link>
          <Link
            href="/contact"
            className={`transition-colors hover:text-accent ${
              pathname === '/contact' ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {t.nav.contact}
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-muted-foreground hover:text-accent transition-colors"
          >
            <Github className="h-4 w-4" />
            <span>{t.nav.github}</span>
          </a>
        </nav>
      </div>
      <nav
        aria-label={t.footer.legalNav}
        className="container mt-4 md:mt-2 flex flex-wrap items-center justify-center md:justify-end gap-x-4 gap-y-2 text-xs"
      >
        {[
          { href: "/privacy-policy", label: t.footer.privacy },
          { href: "/terms", label: t.footer.terms },
          { href: "/disclaimer", label: t.footer.disclaimer },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`transition-colors hover:text-accent ${
              pathname === item.href ? 'text-accent' : 'text-muted-foreground'
            }`}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </footer>
  );
}
