import LegalPage from "@/components/legal/LegalPage";

import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Terms of Service",
  description:
    "The terms that apply when you use the Shree Tech Softwares Pvt. Ltd. website and enquire about our software and digital services.",
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <LegalPage
      title="Terms of Service"
      path="/terms-of-service"
      updated="23 November 2026"
      intro={`By using this website you agree to these terms. They cover use of the website itself; project work is governed by the written proposal or agreement we sign with you.`}
    >
      <section>
        <h2>Use of the website</h2>
        <p>
          You may browse this site and contact us for lawful purposes. You must not misuse it, try to
          disrupt or gain unauthorised access to it, or submit false or harmful content.
        </p>
      </section>

      <section>
        <h2>Information on this site</h2>
        <p>
          We work to keep the information accurate and current, but descriptions of services and
          products are general and may change. Nothing here is a binding offer; quotations and
          timelines are confirmed in writing.
        </p>
      </section>

      <section>
        <h2>Intellectual property</h2>
        <p>
          The content, branding, logos, design and code of this website belong to {siteConfig.name}
          {" "}or its licensors and may not be copied or reused without permission. Product names
          belong to their respective owners.
        </p>
      </section>

      <section>
        <h2>Enquiries and projects</h2>
        <p>
          Sending an enquiry does not create a contract. Scope, pricing, delivery and support terms
          for any project are set out in the proposal or agreement we both approve.
        </p>
      </section>

      <section>
        <h2>Limitation of liability</h2>
        <p>
          The website is provided &ldquo;as is&rdquo;. To the extent permitted by law, we are not
          liable for losses arising from use of, or inability to use, the website or from links to
          third-party sites.
        </p>
      </section>

      <section>
        <h2>Governing law</h2>
        <p>These terms are governed by the laws of India.</p>
      </section>

      <section>
        <h2>Contact</h2>
        <p>
          Questions about these terms? Email <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>{" "}
          or call <a href={`tel:${siteConfig.phone}`}>{siteConfig.phoneDisplay}</a>.
        </p>
      </section>
    </LegalPage>
  );
}
