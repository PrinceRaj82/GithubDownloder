import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "@/contexts/ThemeContext";
import "@/index.css";
import { useState } from "react";
import type { AppProps } from "next/app";
import Head from "next/head";
import { useRouter } from "next/router";
import { locales, localizedUrl, ogLocales, useLocale } from "@/i18n";

export default function App({ Component, pageProps }: AppProps) {
  // Create a new QueryClient instance inside the component
  const [queryClient] = useState(() => new QueryClient());
  const locale = useLocale();
  // Path without locale prefix, query string or hash (e.g. "/about")
  const router = useRouter();
  const path = router.asPath.split(/[?#]/)[0];
  // No hreflang on the 404 page, or on legal pages (English-only text whose
  // canonical always points at the English URL)
  const skipAlternates =
    router.pathname === "/404" ||
    ["/privacy-policy", "/terms", "/disclaimer"].includes(router.pathname);

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Fallbacks; pages override these via <Seo> (same keys) */}
        <title key="title">
          GitHub Folder Downloader – Download Any GitHub Folder as ZIP
        </title>
        <meta
          key="description"
          name="description"
          content="Download a single folder, file or full repository from GitHub as a ZIP – no Git, no signup. Free and fast."
        />
        <meta property="og:locale" content={ogLocales[locale]} key="og:locale" />
        {/* hreflang alternates so search engines can find every translation */}
        {!skipAlternates && locales.map((l) => (
          <link
            key={`alternate-${l}`}
            rel="alternate"
            hrefLang={l}
            href={localizedUrl(path, l)}
          />
        ))}
        {!skipAlternates && (
          <link
            key="alternate-x-default"
            rel="alternate"
            hrefLang="x-default"
            href={localizedUrl(path, "en")}
          />
        )}
      </Head>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <Component {...pageProps} />
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </>
  );
}
