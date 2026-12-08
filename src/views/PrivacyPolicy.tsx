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

export default function PrivacyPolicy() {
  const t = useTranslation();

  return (
    <LegalPage
      title={t.footer.privacy}
      description={t.legal.privacyMeta}
      path="/privacy-policy"
    >
      <LegalSection title="1. Introduction">
        <p>
          This Privacy Policy explains how {siteConfig.name} (&quot;we&quot;,
          &quot;us&quot;, or &quot;our&quot;), available at{" "}
          <ExternalLink href={siteConfig.url}>{siteConfig.url}</ExternalLink>,
          handles information when you use our website (the
          &quot;Service&quot;). {siteConfig.name} is operated by{" "}
          {siteConfig.ownerName}. By using the Service, you agree to the
          practices described in this policy.
        </p>
      </LegalSection>

      <LegalSection title="2. Information We Collect">
        <p>
          {siteConfig.name} does not require an account and does not ask you
          for your name, email address, or any other personal details to use
          the Service.
        </p>
        <p>We and our partners may process the following information:</p>
        <LegalList>
          <li>
            <strong>GitHub URLs you enter.</strong> The URL you paste is used
            in your browser to request public data from GitHub. We do not send
            these URLs to our own servers or store them on our side.
          </li>
          <li>
            <strong>Data stored in your browser.</strong> Your recent download
            history, theme preference (light/dark/system), and language
            preference are saved locally on your device using localStorage and
            a cookie (see Section 4). This data never leaves your device
            through us, and you can delete it at any time.
          </li>
          <li>
            <strong>Technical and log data.</strong> Like most websites, our
            hosting provider automatically receives standard request
            information such as your IP address, browser type, device
            information, referring page, and the date and time of your visit.
            This is used to deliver the website, keep it secure, and diagnose
            problems.
          </li>
          <li>
            <strong>Advertising data.</strong> Our advertising partners,
            including Google, may collect information through cookies and
            similar technologies, as described in Section 5.
          </li>
          <li>
            <strong>Information you send us.</strong> If you contact us by
            email, we receive your email address and the contents of your
            message, which we use only to respond to you.
          </li>
        </LegalList>
      </LegalSection>

      <LegalSection title="3. GitHub and Other Third-Party Services">
        <p>
          {siteConfig.name} runs in your browser and communicates directly
          with GitHub (for example <code>api.github.com</code>,{" "}
          <code>github.com</code>, and <code>raw.githubusercontent.com</code>)
          to fetch repository information and files. When this happens,
          GitHub receives your IP address and standard request data and
          handles it under the{" "}
          <ExternalLink href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">
            GitHub General Privacy Statement
          </ExternalLink>
          . The Navbar also loads the creator&apos;s profile picture from
          GitHub&apos;s avatar service.
        </p>
        <p>
          We only access publicly available repositories and never ask for
          your GitHub credentials.
        </p>
      </LegalSection>

      <LegalSection title="4. Cookies and Local Storage">
        <p>
          Cookies are small text files stored on your device. We and our
          partners use the following:
        </p>
        <LegalList>
          <li>
            <strong>Essential / preference storage (first party):</strong>{" "}
            <code>NEXT_LOCALE</code> (cookie, remembers your chosen language
            for up to one year), <code>repo-explorer-theme</code> (localStorage,
            remembers your theme), and <code>recent-downloads</code>
            (localStorage, your recent download history).
          </li>
          <li>
            <strong>Advertising cookies (third party):</strong> set by Google
            and its advertising partners to serve, personalize, limit the
            frequency of, and measure ads (see Section 5).
          </li>
        </LegalList>
        <p>
          You can block or delete cookies and site data in your browser
          settings. Blocking essential storage may reset your preferences and
          download history; blocking advertising cookies will not prevent the
          Service from working.
        </p>
      </LegalSection>

      <LegalSection title="5. Advertising and Google AdSense">
        <p>
          We use Google AdSense to display advertisements, which helps keep{" "}
          {siteConfig.name} free. In connection with this:
        </p>
        <LegalList>
          <li>
            Third-party vendors, including Google, use cookies to serve ads
            based on your prior visits to this website or other websites.
          </li>
          <li>
            Google&apos;s use of advertising cookies enables it and its
            partners to serve ads to you based on your visits to this site
            and/or other sites on the Internet.
          </li>
          <li>
            You may opt out of personalized advertising by visiting{" "}
            <ExternalLink href="https://adssettings.google.com">
              Google Ads Settings
            </ExternalLink>
            . Alternatively, you can opt out of some third-party vendors&apos;
            use of cookies for personalized advertising by visiting{" "}
            <ExternalLink href="https://www.aboutads.info/choices/">
              www.aboutads.info
            </ExternalLink>{" "}
            (US) or{" "}
            <ExternalLink href="https://www.youronlinechoices.eu/">
              www.youronlinechoices.eu
            </ExternalLink>{" "}
            (EU).
          </li>
          <li>
            If you opt out of personalized advertising, you may still see
            non-personalized ads, which are based on general factors such as
            the content of the page you are viewing and your approximate
            location.
          </li>
          <li>
            Other third-party vendors or ad networks may also serve ads on
            this site. You can learn more about how Google uses information
            from sites that use its services at{" "}
            <ExternalLink href="https://policies.google.com/technologies/partner-sites">
              How Google uses information from sites or apps that use our
              services
            </ExternalLink>
            , and about Google&apos;s advertising at{" "}
            <ExternalLink href="https://policies.google.com/technologies/ads">
              Google Advertising Policies
            </ExternalLink>
            .
          </li>
        </LegalList>
        <p>
          Visitors in the European Economic Area, the United Kingdom, and
          Switzerland are asked for consent through a Google-certified consent
          management platform before personalized ads or advertising cookies
          are used. You can change or withdraw your consent at any time using
          the privacy settings link provided in that consent message.
        </p>
      </LegalSection>

      <LegalSection title="6. How We Use Information">
        <LegalList>
          <li>To provide, operate, and maintain the Service.</li>
          <li>To remember your preferences and recent downloads on your device.</li>
          <li>To display advertising that keeps the Service free.</li>
          <li>To keep the Service secure and prevent abuse.</li>
          <li>To respond to your questions and requests.</li>
          <li>To comply with legal obligations.</li>
        </LegalList>
        <p>We do not sell your personal information for money.</p>
      </LegalSection>

      <LegalSection title="7. Legal Bases for Processing (EEA/UK Users)">
        <p>
          Where the GDPR or UK GDPR applies, we rely on: your consent (for
          advertising cookies and personalized ads); our legitimate interests
          (to operate, secure, and improve the Service); and, where relevant,
          compliance with legal obligations.
        </p>
      </LegalSection>

      <LegalSection title="8. Your Privacy Rights">
        <p>Depending on where you live, you may have the right to:</p>
        <LegalList>
          <li>Access, correct, or delete personal information about you.</li>
          <li>Object to or restrict certain processing.</li>
          <li>Withdraw consent at any time, without affecting earlier processing.</li>
          <li>Data portability.</li>
          <li>Lodge a complaint with your local data protection authority.</li>
        </LegalList>
        <p>
          <strong>California residents (CCPA/CPRA):</strong> you have the
          right to know what personal information is collected, to request
          deletion, to correct inaccurate information, and to opt out of the
          &quot;sale&quot; or &quot;sharing&quot; of personal information
          (including for cross-context behavioral advertising). We do not
          sell personal information for money; you can opt out of
          personalized advertising using the options in Section 5. We will
          not discriminate against you for exercising these rights.
        </p>
        <p>
          <strong>India (DPDP Act, 2023):</strong> you may request access to,
          correction, or erasure of your personal data and nominate another
          person to exercise your rights.
        </p>
        <p>
          Because we do not store your browsing data on our servers, most of
          it can be removed by clearing your browser&apos;s cookies and site
          data. For any other request, contact us <ContactLine />.
        </p>
      </LegalSection>

      <LegalSection title="9. Data Retention and Security">
        <p>
          Data stored in your browser stays there until you clear it. Server
          logs kept by our hosting provider are retained only as long as
          needed for security and operations. Emails you send us are kept
          only as long as needed to handle your request. We use HTTPS and
          reasonable safeguards, but no method of transmission or storage is
          100% secure.
        </p>
      </LegalSection>

      <LegalSection title="10. International Data Transfers">
        <p>
          Our hosting provider, GitHub, and Google may process data in
          countries other than your own, including the United States. These
          providers use appropriate safeguards, such as Standard Contractual
          Clauses, where required by law.
        </p>
      </LegalSection>

      <LegalSection title="11. Children's Privacy">
        <p>
          The Service is not directed to children under 13 (or under 16 in
          the EEA), and we do not knowingly collect personal information from
          them. If you believe a child has provided us with personal
          information, please contact us and we will delete it.
        </p>
      </LegalSection>

      <LegalSection title="12. Links to Other Websites">
        <p>
          The Service links to GitHub and other external websites, and ads may
          link to advertisers&apos; websites. We are not responsible for the
          privacy practices of those sites and encourage you to read their
          privacy policies.
        </p>
      </LegalSection>

      <LegalSection title="13. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. The &quot;Last
          updated&quot; date at the top of this page shows when it was last
          revised. Continued use of the Service after changes means you accept
          the updated policy.
        </p>
      </LegalSection>

      <LegalSection title="14. Contact Us">
        <p>
          If you have questions about this Privacy Policy or want to exercise
          your rights, contact us <ContactLine />. See also our{" "}
          <Link href="/terms" className="text-primary underline underline-offset-4 hover:text-accent">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/disclaimer" className="text-primary underline underline-offset-4 hover:text-accent">
            Disclaimer
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
