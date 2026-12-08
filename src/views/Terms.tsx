import Link from "next/link";
import {
  LegalPage,
  LegalSection,
  LegalList,
  ExternalLink,
  ContactLine,
} from "@/components/LegalPage";
import { useTranslation } from "@/i18n";
import { siteConfig } from "@/config/site";

const linkClass = "text-primary underline underline-offset-4 hover:text-accent";

export default function Terms() {
  const t = useTranslation();

  return (
    <LegalPage title={t.footer.terms} description={t.legal.termsMeta} path="/terms">
      <LegalSection title="1. Acceptance of Terms">
        <p>
          These Terms of Service (&quot;Terms&quot;) govern your use of{" "}
          {siteConfig.name} at{" "}
          <ExternalLink href={siteConfig.url}>{siteConfig.url}</ExternalLink>{" "}
          (the &quot;Service&quot;), operated by {siteConfig.ownerName}. By
          accessing or using the Service, you agree to these Terms and to our{" "}
          <Link href="/privacy-policy" className={linkClass}>
            Privacy Policy
          </Link>
          . If you do not agree, please do not use the Service.
        </p>
      </LegalSection>

      <LegalSection title="2. Description of the Service">
        <p>
          {siteConfig.name} is a free, browser-based tool that lets you browse
          and download publicly available repositories, folders, and files
          from GitHub without using Git. The Service uses the public GitHub
          REST API and GitHub&apos;s download endpoints. Features may change,
          be limited, or be discontinued at any time without notice.
        </p>
      </LegalSection>

      <LegalSection title="3. Eligibility">
        <p>
          You must be at least 13 years old (or the minimum age required in
          your country) to use the Service. If you use the Service on behalf
          of an organization, you confirm you have authority to accept these
          Terms for it.
        </p>
      </LegalSection>

      <LegalSection title="4. Acceptable Use">
        <p>You agree not to:</p>
        <LegalList>
          <li>Use the Service for any unlawful purpose or in violation of any applicable law.</li>
          <li>
            Download, copy, or redistribute content in a way that infringes
            copyright, trademarks, software licenses, or other rights.
          </li>
          <li>
            Use the Service in a way that violates{" "}
            <ExternalLink href="https://docs.github.com/en/site-policy/github-terms/github-terms-of-service">
              GitHub&apos;s Terms of Service
            </ExternalLink>{" "}
            or attempts to bypass GitHub&apos;s rate limits or access controls.
          </li>
          <li>
            Use bots, scrapers, or automated means to overload the Service,
            or attempt to disrupt, hack, or reverse-engineer it.
          </li>
          <li>
            Click on ads artificially, encourage others to click on ads, or
            otherwise generate invalid ad traffic.
          </li>
          <li>Use the Service to distribute malware or harmful content.</li>
        </LegalList>
      </LegalSection>

      <LegalSection title="5. Third-Party Content and Licenses">
        <p>
          All repositories, files, and other content you access through the
          Service belong to their respective owners and are hosted by GitHub.{" "}
          {siteConfig.name} does not host, own, review, or endorse that
          content. You are solely responsible for complying with the license
          and terms attached to any content you download, and for checking
          downloaded files for safety before running them.
        </p>
      </LegalSection>

      <LegalSection title="6. Trademarks and Affiliation">
        <p>
          GitHub and the GitHub logo are trademarks of GitHub, Inc.{" "}
          {siteConfig.name} is an independent project and is not affiliated
          with, endorsed by, or sponsored by GitHub, Inc. or Microsoft
          Corporation.
        </p>
      </LegalSection>

      <LegalSection title="7. Advertising">
        <p>
          The Service is supported by advertising, including ads served by
          Google AdSense. Ads are provided by third parties; we do not
          control and are not responsible for the content of ads or the
          products, services, or websites they promote. Your dealings with
          advertisers are solely between you and the advertiser.
        </p>
      </LegalSection>

      <LegalSection title="8. Intellectual Property">
        <p>
          The {siteConfig.name} name, logo, website design, and original text
          are owned by {siteConfig.ownerName}. You may not copy or reuse them
          without permission, except as allowed by law.
        </p>
      </LegalSection>

      <LegalSection title="9. Disclaimer of Warranties">
        <p>
          The Service is provided &quot;as is&quot; and &quot;as
          available&quot;, without warranties of any kind, express or implied,
          including warranties of merchantability, fitness for a particular
          purpose, and non-infringement. We do not guarantee that the Service
          will be uninterrupted, error-free, or that downloaded content will
          be complete, accurate, or safe.
        </p>
      </LegalSection>

      <LegalSection title="10. Limitation of Liability">
        <p>
          To the maximum extent permitted by law, {siteConfig.ownerName} and{" "}
          {siteConfig.name} will not be liable for any indirect, incidental,
          special, consequential, or punitive damages, or for any loss of
          data, profits, or revenue, arising from your use of, or inability
          to use, the Service or any content obtained through it.
        </p>
      </LegalSection>

      <LegalSection title="11. Indemnification">
        <p>
          You agree to indemnify and hold harmless {siteConfig.ownerName}{" "}
          from any claims, damages, or expenses arising from your use of the
          Service, your violation of these Terms, or your violation of any
          third-party rights, including software licenses.
        </p>
      </LegalSection>

      <LegalSection title="12. Changes and Termination">
        <p>
          We may modify these Terms at any time by updating this page; the
          &quot;Last updated&quot; date shows the latest revision. We may
          suspend or restrict access to the Service at any time. Continued
          use after changes means you accept the updated Terms.
        </p>
      </LegalSection>

      <LegalSection title="13. Governing Law">
        <p>
          These Terms are governed by the laws of {siteConfig.jurisdiction},
          without regard to its conflict-of-law rules. Any disputes will be
          subject to the exclusive jurisdiction of the competent courts of{" "}
          {siteConfig.jurisdiction}, unless mandatory consumer law in your
          country provides otherwise.
        </p>
      </LegalSection>

      <LegalSection title="14. Contact">
        <p>
          Questions about these Terms? Contact us <ContactLine />.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
