import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Github, Download, FileIcon, FolderIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useTranslation } from "@/i18n";
import { Seo } from "@/components/Seo";

export default function About() {
  const t = useTranslation();
  return (
    <>
      <Seo title={t.about.metaTitle} description={t.about.metaDescription} path="/about" />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 container py-8" role="main">
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter">
                {t.about.title}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t.about.subtitle}
              </p>
            </header>

            <Card>
              <CardHeader>
                <CardTitle>{t.about.whatTitle}</CardTitle>
                <CardDescription>
                  {t.about.whatDesc}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  {t.about.whatP1}
                </p>

                <p>
                  {t.about.whatP2}
                </p>

                <nav
                  className="flex flex-wrap gap-3 mt-4"
                  aria-label={t.about.quickActions}
                >
                  <Button asChild>
                    <Link
                      href="/"
                      className="gap-2"
                      aria-label={t.about.tryNowAria}
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      {t.about.tryNow}
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link
                      href="/guide"
                      className="gap-2"
                      aria-label={t.about.viewGuideAria}
                    >
                      <FileIcon className="h-4 w-4" aria-hidden="true" />
                      {t.about.viewGuide}
                    </Link>
                  </Button>
                </nav>
              </CardContent>
            </Card>

            <section aria-labelledby="features-grid-heading">
              <h2 id="features-grid-heading" className="sr-only">
                {t.about.keyFeatures}
              </h2>
              <div className="grid gap-6 md:grid-cols-3" role="list">
                <Card>
                  <CardHeader className="space-y-1">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <Github className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">
                      {t.about.repoTitle}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {t.about.repoDesc}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="space-y-1">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <FolderIcon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.about.folderTitle}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {t.about.folderDesc}
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="space-y-1">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <FileIcon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.about.fileTitle}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      {t.about.fileDesc}
                    </p>
                  </CardContent>
                </Card>
              </div>
            </section>

            <section aria-labelledby="how-it-works-heading">
              <Card>
                <CardHeader>
                  <CardTitle id="how-it-works-heading">{t.about.howTitle}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p>
                    {t.about.howP1}
                  </p>

                  <p>
                    {t.about.howP2}
                  </p>

                  <p>
                    {t.about.howP3}
                  </p>

                  <div className="flex justify-center mt-4">
                    <Button asChild variant="outline">
                      <Link href="/guide" className="gap-2">
                        <FileIcon className="h-4 w-4" />
                        {t.about.readGuide}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>

            <section aria-labelledby="why-use-heading">
              <Card>
                <CardHeader>
                  <CardTitle id="why-use-heading">
                    {t.about.whyTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Download className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{t.about.noGitTitle}</h3>
                        <p className="text-sm text-muted-foreground">
                          {t.about.noGitDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Download className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{t.about.selectiveTitle}</h3>
                        <p className="text-sm text-muted-foreground">
                          {t.about.selectiveDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Download className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{t.about.noAuthTitle}</h3>
                        <p className="text-sm text-muted-foreground">
                          {t.about.noAuthDesc}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <Download className="h-3 w-3 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium">{t.about.mobileTitle}</h3>
                        <p className="text-sm text-muted-foreground">
                          {t.about.mobileDesc}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-center mt-6">
                    <Button asChild>
                      <Link href="/" className="gap-2">
                        <Download className="h-4 w-4" />
                        {t.about.startNow}
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
