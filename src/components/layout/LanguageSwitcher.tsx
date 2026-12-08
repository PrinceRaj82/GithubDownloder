import { useRouter } from "next/router";
import { Languages, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useIsMobile } from "@/hooks/use-mobile";
import { locales, useLocale, useTranslation, type Locale } from "@/i18n";
import en from "@/i18n/locales/en";
import es from "@/i18n/locales/es";
import fr from "@/i18n/locales/fr";
import hi from "@/i18n/locales/hi";
import de from "@/i18n/locales/de";

// Each language is listed in its own name
const languageNames: Record<Locale, string> = {
  en: en.languageName,
  es: es.languageName,
  fr: fr.languageName,
  hi: hi.languageName,
  de: de.languageName,
};

export function LanguageSwitcher() {
  const router = useRouter();
  const current = useLocale();
  const t = useTranslation();
  const isMobile = useIsMobile();

  const changeLanguage = (locale: Locale) => {
    // Remember the choice; Next.js prefers this cookie over Accept-Language
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=31536000; SameSite=Lax`;
    router.push(router.asPath, router.asPath, { locale, scroll: false });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="rounded-full h-9 w-9 bg-card/50 backdrop-blur-sm"
          aria-label={t.nav.changeLanguage}
          title={t.nav.changeLanguage}
        >
          <Languages className="h-4 w-4 text-accent" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align={isMobile ? "center" : "end"}
        className="border-border/40 bg-card"
      >
        {locales.map((locale) => (
          <DropdownMenuItem
            key={locale}
            lang={locale}
            onClick={() => changeLanguage(locale)}
            className={current === locale ? "bg-accent/10 text-accent" : ""}
          >
            <Check
              className={`h-4 w-4 mr-2 ${current === locale ? "opacity-100" : "opacity-0"}`}
            />
            <span>{languageNames[locale]}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
