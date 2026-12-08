import type { ReactNode } from "react";
import { Seo } from "@/components/Seo";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Info } from "lucide-react";
import { useLocale, useTranslation, intlLocales } from "@/i18n";
import { siteConfig } from "@/config/site";

interface LegalPageProps {
  title: string;
  description: string;
  /** Route path, e.g. "/privacy-policy" */
  path: string;
  children: ReactNode;
}

/**
 * Shared layout for the legal pages (Privacy Policy, Terms, Disclaimer).
 * The legal text itself is English-only, so every locale's copy points its
 * canonical URL at the English page to avoid duplicate-content issues.
 */
export function LegalPage({ title, description, path, children }: LegalPageProps) {
  const t = useTranslation();
  const locale = useLocale();
  const updated = new Intl.DateTimeFormat(intlLocales[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(new Date(`${siteConfig.legalLastUpdated}T00:00:00Z`));

  return (
    <>
      <Seo
        title={`${title} | ${siteConfig.name}`}
        description={description}
        path={path}
        canonicalLocale="en"
      />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 container py-8" role="main">
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter">{title}</h1>
              <p className="text-muted-foreground">{t.legal.lastUpdated(updated)}</p>
            </header>

            {locale !== "en" && (
              <div className="flex items-start gap-2 rounded-lg border border-accent/30 bg-accent/10 p-4 text-sm">
                <Info className="h-4 w-4 mt-0.5 text-accent flex-shrink-0" />
                <p>{t.legal.englishOnly}</p>
              </div>
            )}

            <Card>
              <CardContent lang="en" className="pt-6 space-y-8 leading-relaxed">
                {children}
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <div className="space-y-3 text-muted-foreground">{children}</div>
    </section>
  );
}

export function LegalList({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 space-y-2">{children}</ul>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary underline underline-offset-4 hover:text-accent"
    >
      {children}
    </a>
  );
}

/** Contact line used across legal pages: email if configured, else the contact page. */
export function ContactLine() {
  return siteConfig.contactEmail ? (
    <>
      by email at{" "}
      <a
        href={`mailto:${siteConfig.contactEmail}`}
        className="text-primary underline underline-offset-4 hover:text-accent"
      >
        {siteConfig.contactEmail}
      </a>{" "}
      or through our{" "}
      <Link href="/contact" className="text-primary underline underline-offset-4 hover:text-accent">
        Contact page
      </Link>
    </>
  ) : (
    <>
      through our{" "}
      <Link href="/contact" className="text-primary underline underline-offset-4 hover:text-accent">
        Contact page
      </Link>
    </>
  );
}
