/**
 * Single source of truth for company details.
 * Everything SEO-related (metadata, JSON-LD, sitemap, footer, contact page)
 * reads from here, so update details in ONE place.
 */
export const siteConfig = {
  name: "Shree Tech Softwares Pvt. Ltd.",
  legalName: "Shree Tech Softwares Private Limited",
  shortName: "Shree Tech",

  tagline: "Technology Partner for Growing Businesses",

  description:
    "Shree Tech is a software development company in Satara, Maharashtra providing custom software, ERP, CRM, HRMS, website development, mobile apps, AI automation and digital marketing for businesses across India.",

  url: "https://shreetech.in",
  locale: "en_IN",

  email: "sales.it@shreegroup.io",
  phone: "+919185040789",
  phoneDisplay: "+91 91850 40789",
  whatsapp: "919185040789",

  /** All public phone numbers (first one is the primary number). */
  phones: [
    { display: "+91 91850 40789", tel: "+919185040789" },
  ],

  /** All public email addresses (first one is the primary address). */
  emails: ["sales.it@shreegroup.io", "sumit@shreegroup.io"],

  /** Working hours shown on the website and in structured data. */
  hours: {
    days: "Monday – Saturday",
    daysShort: "Mon – Sat",
    time: "9:00 AM – 6:00 PM",
    opens: "09:00",
    closes: "18:00",
  },

  /** Structured address (used by footer, contact page and JSON-LD). */
  addressDetails: {
    street: "P 122, New MIDC, Kodoli",
    city: "Satara",
    region: "Maharashtra",
    postalCode: "415004",
    country: "IN",
    countryName: "India",
  },
  address: "P 122, New MIDC, Kodoli, Satara, Maharashtra 415004, India",

  /** Office location (from the Google Maps listing). */
  geo: { latitude: 17.666188, longitude: 74.041727 },

  /**
   * Add your REAL profile URLs here. Empty entries are ignored everywhere
   * (footer icons and `sameAs` in structured data only show when filled).
   */
  social: {
    linkedin: "",
    instagram: "https://www.instagram.com/shreetech_satara/",
    facebook: "https://www.facebook.com/p/ShreeTech-Satara-61592630601650/",
    youtube: "",
    x: "",
    googleBusinessProfile: "",
  },

  /**
   * Optional trust details. Leave "" until you have real values.
   * Shown in the footer / schema only when filled.
   */
  trust: {
    foundingYear: "",
    cin: "",
    gstin: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Social profile URLs that are actually filled in. */
export function getSocialLinks(): string[] {
  return Object.values(siteConfig.social).filter(Boolean) as string[];
}
