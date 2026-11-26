import JsonLd from "./JsonLd";

import { getSocialLinks, siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";

/**
 * Site-wide structured data: the business (Organization + local business)
 * and the WebSite. Rendered once in the root layout.
 * Only facts that exist in config/site.ts are emitted.
 */
export default function OrganizationSchema() {
  const { addressDetails: a, trust } = siteConfig;
  const sameAs = getSocialLinks();

  const organization: Record<string, unknown> = {
    "@type": ["Organization", "ProfessionalService"],
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    legalName: siteConfig.legalName,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/logo.png"),
    },
    image: absoluteUrl("/og-image.png"),
    description: siteConfig.description,
    email: siteConfig.emails,
    telephone: siteConfig.phones.map((phone) => phone.tel),
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: siteConfig.hours.opens,
      closes: siteConfig.hours.closes,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    contactPoint: siteConfig.phones.map((phone, index) => ({
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: phone.tel,
      email: siteConfig.emails[index] ?? siteConfig.email,
      areaServed: "IN",
      availableLanguage: ["en", "hi", "mr"],
      hoursAvailable: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: siteConfig.hours.opens,
        closes: siteConfig.hours.closes,
      },
    })),
    areaServed: { "@type": "Country", name: a.countryName },
    knowsAbout: [
      "Software Development",
      "Custom Software Development",
      "ERP Software",
      "CRM Software",
      "HRMS Software",
      "Website Development",
      "Mobile Application Development",
      "AI Automation",
      "Digital Marketing",
    ],
    owns: [
      { "@type": "SoftwareApplication", name: "Sahyog HRMS", url: "https://hrms.business/" },
      { "@type": "SoftwareApplication", name: "ChatLynk", url: "https://chatlynk.in/" },
      { "@type": "SoftwareApplication", name: "360CRM", url: "https://360crm.business/" },
      { "@type": "SoftwareApplication", name: "TheSmartCard", url: "https://thesmartcard.in/" },
    ],
  };

  if (sameAs.length) organization.sameAs = sameAs;
  if (trust.foundingYear) organization.foundingDate = trust.foundingYear;
  if (trust.gstin) organization.taxID = trust.gstin;

  const website = {
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.tagline,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };

  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [organization, website],
      }}
    />
  );
}
