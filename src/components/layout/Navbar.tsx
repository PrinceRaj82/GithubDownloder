
import Link from "next/link";
import { useRouter } from "next/router";
import { ThemeToggle } from "./ThemeToggle";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useTranslation } from "@/i18n";
import { Github, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

interface NavbarProps {
  onSearchStateChange?: (hasSearched: boolean) => void;
}

export function Navbar({ onSearchStateChange }: NavbarProps) {
  const { pathname } = useRouter();
  const t = useTranslation();
  
  return (
    <header className="border-b border-border/30 sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between py-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2">
            <Github className="h-6 w-6 text-accent" />
            <span className="hidden sm:inline-block font-bold text-xl gradient-text">
              GitHub Folder Downloader
            </span>
          </Link>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link
            href="/"
            className={`transition-colors hover:text-accent ${
              pathname === '/' ? 'text-accent font-medium' : 'text-foreground/80'
            }`}
          >
            {t.nav.home}
          </Link>
          <Link
            href="/about"
            className={`transition-colors hover:text-accent ${
              pathname === '/about' ? 'text-accent font-medium' : 'text-foreground/80'
            }`}
          >
            {t.nav.about}
          </Link>
          <Link
            href="/guide"
            className={`transition-colors hover:text-accent ${
              pathname === '/guide' ? 'text-accent font-medium' : 'text-foreground/80'
            }`}
          >
            {t.nav.guide}
          </Link>
          <Link
            href="/contact"
            className={`transition-colors hover:text-accent ${
              pathname === '/contact' ? 'text-accent font-medium' : 'text-foreground/80'
            }`}
          >
            {t.nav.contact}
          </Link>
        </nav>
        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <ThemeToggle />
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <a 
                  href="https://rajkumarprince.me" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-sm text-foreground/80 hover:text-accent transition-colors"
                >
                  <Avatar className="h-8 w-8 border border-border/50">
                    <AvatarFallback className="bg-accent/10 text-accent">RP</AvatarFallback>
                    <AvatarImage src="https://avatars.githubusercontent.com/u/181560321?v=4" alt="Rajkumar Prince" />
                  </Avatar>
                  <span className="hidden md:inline-flex items-center gap-1">
                    <span>{t.nav.createdBy}</span>
                    <ExternalLink className="h-3 w-3" />
                  </span>
                </a>
              </TooltipTrigger>
              <TooltipContent>
                <p>{t.nav.visitCreator}</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
          <Button
            variant="outline"
            size="sm"
            asChild
            className="hidden md:flex border-border/50 hover:bg-accent/20 hover:text-accent"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="gap-1"
            >
              <Github className="h-4 w-4" />
              <span>{t.nav.github}</span>
            </a>
          </Button>
          <Button
            variant="outline"
            size="icon"
            asChild
            className="md:hidden border-border/50"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
