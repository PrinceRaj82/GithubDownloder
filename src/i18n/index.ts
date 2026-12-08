import { useRouter } from "next/router";
import { siteConfig } from "@/config/site";
import en, { type Messages } from "./locales/en";
import es from "./locales/es";
import fr from "./locales/fr";
import hi from "./locales/hi";
import de from "./locales/de";

export type { Messages };

// Keep in sync with `i18n.locales` in next.config.mjs.
export const locales = ["en", "es", "fr", "hi", "de"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const SITE_URL = siteConfig.url;

const dictionaries: Record<Locale, Messages> = { en, es, fr, hi, de };

// BCP 47 tags used for Intl formatting
export const intlLocales: Record<Locale, string> = {
  en: "en-US",
  es: "es-ES",
  fr: "fr-FR",
  hi: "hi-IN",
  de: "de-DE",
};

// Open Graph locale tags
export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  hi: "hi_IN",
  de: "de_DE",
};

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function useLocale(): Locale {
  const { locale } = useRouter();
  return isLocale(locale) ? locale : defaultLocale;
}

/** Returns the message dictionary for the current route's locale. */
export function useTranslation(): Messages {
  return dictionaries[useLocale()];
}

/** Absolute URL of `path` in the given locale (default locale has no prefix). */
export function localizedUrl(path: string, locale: Locale): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  const clean = path === "/" ? "" : path;
  const url = `${SITE_URL}${prefix}${clean}`;
  // Keep the original canonical form "https://.../" for the English home page
  return url === SITE_URL ? `${SITE_URL}/` : url;
}

/** Absolute canonical URL of `path` for the current locale. */
export function useCanonicalUrl(path: string): string {
  return localizedUrl(path, useLocale());
}
