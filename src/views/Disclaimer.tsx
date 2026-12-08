import Link from "next/link";
import { LegalPage, LegalSection, ContactLine } from "@/components/LegalPage";
import { useTranslation } from "@/i18n";
import { siteConfig } from "@/config/site";

const linkClass = "text-primary underline underline-offset-4 hover:text-accent";

export default function Disclaimer() {
  const t = useTranslation();

  return (
    <LegalPage
      title={t.footer.disclaimer}
      description={t.legal.disclaimerMeta}
      path="/disclaimer"
    >
      <LegalSection title="General Information">
        <p>
          The information and tools provided by {siteConfig.name} at{" "}
          {siteConfig.url} are offered in good faith for general use only. We
          make no representation or warranty of any kind, express or implied,
          regarding the accuracy, reliability, availability, or completeness
          of the Service or any content obtained through it. Your use of the
          Service is solely at your own risk.
        </p>
      </LegalSection>

      <LegalSection title="No Affiliation with GitHub">
        <p>
          {siteConfig.name} is an independent tool and is not affiliated
          with, endorsed by, or sponsored by GitHub, Inc. or Microsoft
          Corporation. &quot;GitHub&quot; and related marks are trademarks of
          GitHub, Inc. and are used here only to describe the Service.
        </p>
      </LegalSection>

      <LegalSection title="Third-Party Content">
        <p>
          All repositories, folders, and files available through the Service
          are created and owned by third parties and hosted on GitHub. We do
          not host, review, verify, or control this content and are not
          responsible for it. Content may be subject to its own license
          (for example MIT, GPL, or proprietary terms); it is your
          responsibility to read and comply with those licenses.
        </p>
      </LegalSection>

      <LegalSection title="Download Safety">
        <p>
          Downloaded code and files may contain bugs, vulnerabilities, or
          malicious software. Always review and scan files before opening or
          running them. We are not liable for any damage to your device, data
          loss, or other harm resulting from content you download.
        </p>
      </LegalSection>

      <LegalSection title="Availability and Rate Limits">
        <p>
          The Service depends on GitHub&apos;s public API, which has rate
          limits and may change or become unavailable at any time. We cannot
          guarantee that the Service will always work or that every download
          will succeed.
        </p>
      </LegalSection>

      <LegalSection title="Advertising Disclaimer">
        <p>
          This website displays advertisements served by Google AdSense and
          other third-party advertising partners. The appearance of an ad does
          not mean we endorse or recommend the advertiser or its products. We
          are not responsible for the content of ads or for any transaction
          between you and an advertiser. To learn how ads use your data, see
          our{" "}
          <Link href="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>
          .
        </p>
      </LegalSection>

      <LegalSection title="External Links">
        <p>
          The Service contains links to external websites that are not
          provided or maintained by us. We do not guarantee the accuracy,
          relevance, or completeness of any information on those websites.
        </p>
      </LegalSection>

      <LegalSection title="No Professional Advice">
        <p>
          Nothing on this website constitutes legal, licensing, security, or
          other professional advice. If you are unsure whether you may use a
          piece of code, consult its license or a qualified professional.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          If you have questions about this Disclaimer, or believe content
          accessible through the Service infringes your rights, contact us{" "}
          <ContactLine />. Copyright complaints about content hosted on GitHub
          should also be sent to GitHub through its DMCA process.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
