import LegalPage from "@/components/legal/LegalPage";

import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description:
    "How Shree Tech Softwares Pvt. Ltd. collects, uses and protects the personal information you share through our website and contact form.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy-policy"
      updated="23 November 2026"
      intro={`${siteConfig.name} ("we", "us") respects your privacy. This policy explains what information we collect through ${siteConfig.url.replace("https://", "")}, why we collect it and the choices you have.`}
    >
      <section>
        <h2>Information we collect</h2>
        <p>We collect only what you choose to send us, mainly through the contact form:</p>
        <ul>
          <li>Name, email address and phone number</li>
          <li>Company name (optional) and the service you are interested in</li>
          <li>The message you write to us</li>
        </ul>
        <p>
          Like most websites, our hosting provider may also keep standard server logs (such as IP
          address, browser type and pages requested) for security and reliability.
        </p>
      </section>

      <section>
        <h2>How we use your information</h2>
        <ul>
          <li>To reply to your enquiry and prepare proposals or quotations</li>
          <li>To provide, support and improve our services</li>
          <li>To protect the site from spam and abuse</li>
        </ul>
        <p>We do not sell your personal information.</p>
      </section>

      <section>
        <h2>Who can see it</h2>
        <p>
          Your enquiry is delivered to our team by email. We use trusted service providers (for
          example email delivery and website hosting) who process data only to provide those
          services. We may also disclose information when required by law.
        </p>
      </section>

      <section>
        <h2>Third-party content</h2>
        <p>
          Our contact page embeds Google Maps. Google may set cookies or collect usage data when
          that map loads, under its own privacy policy.
        </p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>
          We keep enquiry details for as long as needed to respond and to maintain our business
          records, then delete or anonymise them.
        </p>
      </section>

      <section>
        <h2>Your rights</h2>
        <p>
          You may ask us to access, correct or delete the personal information we hold about you, or
          withdraw your consent, in line with applicable Indian law including the Digital Personal
          Data Protection Act, 2023. Write to us at{" "}
          <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>.
        </p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          {siteConfig.name}, {siteConfig.address}.<br />
          Email: <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> · Phone:{" "}
          <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>
        </p>
      </section>

      <p className="text-sm">
        We may update this policy from time to time; the date above shows the latest version.
      </p>
    </LegalPage>
  );
}
