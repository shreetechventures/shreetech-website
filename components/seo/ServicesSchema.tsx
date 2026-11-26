import JsonLd from "./JsonLd";

import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

const services = [
  {
    name: "Website Development",
    description:
      "Fast, responsive and SEO-ready business websites and web applications.",
  },
  {
    name: "Custom Software Development",
    description:
      "Tailor-made software, ERP, CRM and HRMS built around your business processes.",
  },
  {
    name: "Mobile App Development",
    description: "Android and iOS applications for businesses and startups.",
  },
  {
    name: "AI Automation",
    description:
      "AI-powered workflows and automation that reduce manual work and improve decisions.",
  },
  {
    name: "Digital Marketing",
    description:
      "SEO, social media and performance marketing to grow your online presence.",
  },
] as const;

/** Service list for the Services page. */
export default function ServicesSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: `${siteConfig.shortName} services`,
        itemListElement: services.map((service, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            url: absoluteUrl("/services"),
            areaServed: { "@type": "Country", name: "India" },
            provider: { "@id": `${siteConfig.url}/#organization` },
          },
        })),
      }}
    />
  );
}
