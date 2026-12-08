import { useState, type FormEvent } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Send, Globe, ExternalLink } from "lucide-react";
import { useTranslation } from "@/i18n";
import { Seo } from "@/components/Seo";
import { siteConfig } from "@/config/site";

export default function Contact() {
  const t = useTranslation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  // No backend: open the visitor's email app with the message pre-filled.
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
      `[GitHub Folder Downloader] ${subject}`
    )}&body=${encodeURIComponent(body)}`;
  };

  return (
    <>
      <Seo title={t.contact.metaTitle} description={t.contact.metaDescription} path="/contact" />
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 container py-8" role="main">
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-2">
              <h1 className="text-4xl font-bold tracking-tighter">
                {t.contact.title}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t.contact.subtitle}
              </p>
            </header>

            <div className="grid gap-6 md:grid-cols-2">
              {siteConfig.contactEmail && (
                <Card>
                  <CardHeader className="space-y-1">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{t.contact.emailTitle}</CardTitle>
                    <CardDescription>{t.contact.emailDesc}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <a
                      href={`mailto:${siteConfig.contactEmail}`}
                      className="font-medium text-primary hover:text-accent break-all"
                    >
                      {siteConfig.contactEmail}
                    </a>
                  </CardContent>
                </Card>
              )}

              <Card>
                <CardHeader className="space-y-1">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{t.contact.websiteTitle}</CardTitle>
                  <CardDescription>{t.contact.websiteDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" asChild>
                    <a
                      href={siteConfig.ownerWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gap-2"
                    >
                      {t.contact.visitWebsite}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {siteConfig.contactEmail && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.contact.formTitle}</CardTitle>
                  <CardDescription>{t.contact.formDesc}</CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="contact-name">{t.contact.name}</Label>
                        <Input
                          id="contact-name"
                          required
                          autoComplete="name"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contact-email">{t.contact.email}</Label>
                        <Input
                          id="contact-email"
                          type="email"
                          required
                          autoComplete="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-subject">{t.contact.subject}</Label>
                      <Input
                        id="contact-subject"
                        required
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-message">{t.contact.message}</Label>
                      <Textarea
                        id="contact-message"
                        required
                        rows={6}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                      />
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {t.contact.formNote}
                    </p>
                    <Button type="submit" className="gap-2">
                      <Send className="h-4 w-4" />
                      {t.contact.send}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
}
