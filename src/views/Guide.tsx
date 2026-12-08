
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowRight, Github, FileIcon, FolderIcon, Download } from "lucide-react";
import { useTranslation } from "@/i18n";
import { Seo } from "@/components/Seo";
import Link from "next/link";

export default function Guide() {
  const t = useTranslation();
  return (
    <>
      <Seo title={t.guide.metaTitle} description={t.guide.metaDescription} path="/guide" />
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 container py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold tracking-tighter">{t.guide.title}</h1>
            <p className="text-xl text-muted-foreground">
              {t.guide.subtitle}
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t.guide.gettingStarted}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-xl font-medium flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm">1</span>
                  {t.guide.step1Title}
                </h3>
                <div className="pl-8 space-y-3">
                  <p className="text-muted-foreground">
                    {t.guide.step1Desc}
                  </p>
                  <div className="border rounded-md overflow-hidden">
                    <div className="bg-muted/50 p-2 border-b text-sm font-medium">
                      {t.guide.exampleUrls}
                    </div>
                    <div className="p-3 space-y-2 text-sm">
                      <div className="flex items-center gap-2">
                        <Github className="h-4 w-4" />
                        <span className="font-mono bg-muted/50 px-2 py-1 rounded text-xs">
                          https://github.com/username/repository
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FolderIcon className="h-4 w-4" />
                        <span className="font-mono bg-muted/50 px-2 py-1 rounded text-xs">
                          https://github.com/username/repository/tree/main/folder
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileIcon className="h-4 w-4" />
                        <span className="font-mono bg-muted/50 px-2 py-1 rounded text-xs">
                          https://github.com/username/repository/blob/main/file.txt
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-xl font-medium flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm">2</span>
                  {t.guide.step2Title}
                </h3>
                <div className="pl-8 space-y-3">
                  <p className="text-muted-foreground">
                    {t.guide.step2Desc}
                  </p>
                  <div className="border rounded-md overflow-hidden">
                    <div className="p-3">
                      <div className="border rounded-md flex">
                        <div className="flex-1 p-2 text-sm text-muted-foreground border-r">https://github.com/username/repository</div>
                        <div className="p-2 bg-primary text-primary-foreground font-medium text-sm">{t.guide.explore}</div>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {t.guide.step2Note}
                  </p>
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <h3 className="text-xl font-medium flex items-center gap-2">
                  <span className="h-6 w-6 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm">3</span>
                  {t.guide.step3Title}
                </h3>
                <div className="pl-8 space-y-3">
                  <p className="text-muted-foreground">
                    {t.guide.step3Desc}
                  </p>
                  
                  <div className="space-y-3">
                    <div className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">{t.guide.dlRepoTitle}</p>
                        <p className="text-sm text-muted-foreground">
                          {t.guide.dlRepoDesc}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">{t.guide.navTitle}</p>
                        <p className="text-sm text-muted-foreground">
                          {t.guide.navDesc}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">{t.guide.dlFolderTitle}</p>
                        <p className="text-sm text-muted-foreground">
                          {t.guide.dlFolderDesc}
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <ArrowRight className="h-5 w-5 text-primary mt-0.5" />
                      <div>
                        <p className="font-medium">{t.guide.dlFileTitle}</p>
                        <p className="text-sm text-muted-foreground">
                          {t.guide.dlFileDesc}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t.guide.recentTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                {t.guide.recentDesc}
              </p>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Download className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{t.guide.accessTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.guide.accessDesc}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <Download className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{t.guide.manageTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.guide.manageDesc}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t.guide.tipsTitle}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <ArrowRight className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{t.guide.directTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.guide.directDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <ArrowRight className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{t.guide.darkTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.guide.darkDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <ArrowRight className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{t.guide.mobileTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.guide.mobileDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                    <ArrowRight className="h-3 w-3 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-medium">{t.guide.rateTitle}</h3>
                    <p className="text-sm text-muted-foreground">
                      {t.guide.rateDesc}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{t.blog.moreGuides}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {[
                  { href: "/blog/download-file-or-folder-from-github", label: t.blog.linkFileFolder },
                  { href: "/blog/download-github-repository", label: t.blog.linkRepo },
                  { href: "/blog/github-full-form-and-meaning", label: t.blog.linkMeaning },
                ].map((item) => (
                  <li key={item.href} className="flex items-start gap-2">
                    <ArrowRight className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                    <Link href={item.href} className="text-primary underline-offset-4 hover:underline hover:text-accent">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
    </>





  );
}
