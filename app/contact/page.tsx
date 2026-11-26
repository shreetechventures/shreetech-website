import { Suspense } from "react";

import {
  ContactHero,
  ContactInfo,
  ContactForm,
  OfficeSection,
  FAQSection,
  ContactCTA,
} from "@/components/contact";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FaqSchema from "@/components/seo/FaqSchema";
import JsonLd from "@/components/seo/JsonLd";

import { contactFaqs } from "@/content/faqs";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Contact Us – Get a Free Consultation",
  description:
    "Talk to Shree Tech about your website, software, app or automation project. Call, WhatsApp, email or visit our office in Kodoli, Satara, Maharashtra.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Contact", path: "/contact" }]} />
      <FaqSchema faqs={contactFaqs} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${siteConfig.shortName}`,
          url: `${siteConfig.url}/contact`,
          about: { "@id": `${siteConfig.url}/#organization` },
        }}
      />

      <ContactHero />
      <ContactInfo />

      <Suspense
        fallback={
          <section className="py-24">
            <div className="mx-auto max-w-7xl px-6 text-center">
              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                Loading contact form...
              </div>
            </div>
          </section>
        }
      >
        <ContactForm />
      </Suspense>

      <OfficeSection />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
