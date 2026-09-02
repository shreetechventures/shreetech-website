import JsonLd from "./JsonLd";

export default function OrganizationSchema() {
  const organization = {
    "@context": "https://schema.org",

    "@type": "Organization",

    "@id": "https://shreetech.in/#organization",

    name: "Shree Tech Pvt. Ltd.",

    alternateName: "Shree Tech",

    url: "https://shreetech.in",

    logo: {
      "@type": "ImageObject",
      url: "https://shreetech.in/logo.png",
    },

    description:
      "Software development company providing custom software, ERP, CRM, HRMS, website development, mobile applications, AI automation and digital solutions.",

    areaServed: {
      "@type": "Country",
      name: "India",
    },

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
      {
        "@type": "SoftwareApplication",
        name: "Shree HRMS",
        url: "http://hrms.business/",
      },

      {
        "@type": "SoftwareApplication",
        name: "360CRM",
        url: "https://360crm.business/",
      },

      {
        "@type": "SoftwareApplication",
        name: "TheSmartCard",
        url: "https://thesmartcard.in/",
      },
    ],
  };

  return <JsonLd data={organization} />;
}