import { useRouter } from "next/router";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { FileX } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "@/i18n";
import { Seo } from "@/components/Seo";

const NotFound = () => {
  const { asPath: pathname } = useRouter();
  const t = useTranslation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      pathname
    );
  }, [pathname]);
  return (
    <>
      <Seo title={t.notFound.metaTitle} description={t.notFound.metaDescription} path="/404" noindex />
      <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center min-h-[70vh]">
        <div className="text-center max-w-md mx-auto animate-fade-in">
          <div className="mb-6 flex justify-center">
            <div className="rounded-full bg-accent/10 p-6 border border-accent/20">
              <FileX className="h-14 w-14 text-accent" />
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            404
          </h1>

          <p className="text-xl text-muted-foreground mb-2">{t.notFound.title}</p>

          <p className="text-muted-foreground mb-8 max-w-xs mx-auto">
            {t.notFound.desc}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild className="w-full sm:w-auto hover-lift" size="lg">
              <Link href="/">{t.notFound.home}</Link>
            </Button>

            <Button
              variant="outline"
              asChild
              className="w-full sm:w-auto hover-lift"
              size="lg"
            >
              <Link href="/guide">{t.notFound.guide}</Link>
            </Button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
