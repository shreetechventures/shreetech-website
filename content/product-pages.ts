export interface ProductPage {
  slug: string;
  name: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  description: string;
  metaDescription: string;
  externalUrl?: string;

  features: string[];
  benefits: string[];

  industries: string[];

  faq: {
    question: string;
    answer: string;
  }[];
}

export const productPages: ProductPage[] = [
  {
    slug: "hrms",

    name: "Shree HRMS",

    eyebrow: "Human Resource Management Software",

    title:
      "HRMS Software for Attendance, Leave, Payroll & Employee Management",

    metaTitle:
      "HRMS Software for Businesses in India",

    description:
      "Shree HRMS is an enterprise HR management platform designed to simplify employee management, attendance, leave, payroll and workforce reporting from one centralized system.",

    metaDescription:
      "Shree HRMS helps businesses manage employees, attendance, leave, payroll and HR reporting from one centralized HRMS platform.",

    externalUrl: "http://hrms.business/",

    features: [
      "Employee Management",
      "Attendance Management",
      "Leave Management",
      "Payroll Management",
      "HR Reports",
      "Employee Records",
      "Role-Based Access",
      "Workforce Analytics",
    ],

    benefits: [
      "Reduce manual HR administration",
      "Centralize employee information",
      "Simplify attendance and leave tracking",
      "Improve payroll accuracy",
      "Access real-time HR reports",
      "Improve workforce visibility",
    ],

    industries: [
      "Manufacturing",
      "Retail",
      "Professional Services",
      "Construction",
      "Startups",
      "SMEs",
    ],

    faq: [
      {
        question: "What is HRMS software?",
        answer:
          "HRMS software is a centralized system used to manage employee information, attendance, leave, payroll and other human resource operations.",
      },
      {
        question: "Can Shree HRMS manage employee attendance?",
        answer:
          "Yes. Shree HRMS helps businesses manage employee attendance and maintain centralized attendance records.",
      },
      {
        question: "Does Shree HRMS support leave management?",
        answer:
          "Yes. Employees and HR teams can manage leave requests and maintain leave records through the HRMS platform.",
      },
      {
        question: "Is HRMS suitable for small and medium businesses?",
        answer:
          "Yes. A centralized HRMS can help SMEs reduce manual HR work and improve visibility as their workforce grows.",
      },
    ],
  },

  {
    slug: "crm",

    name: "360CRM",

    eyebrow: "Customer Relationship Management",

    title:
      "CRM Software for Leads, Follow-Ups, Sales Pipeline & Customer Management",

    metaTitle:
      "CRM Software & Lead Management System in India",

    description:
      "360CRM helps businesses organize leads, customer interactions, follow-ups and sales opportunities through one centralized CRM platform.",

    metaDescription:
      "360CRM helps businesses manage leads, follow-ups, customers and sales pipelines from one centralized CRM platform.",

    externalUrl: "https://360crm.business/",

    features: [
      "Lead Management",
      "Customer Management",
      "Sales Pipeline",
      "Follow-Up Management",
      "Lead Status Tracking",
      "Sales Activity Tracking",
      "Reports",
      "Analytics",
    ],

    benefits: [
      "Reduce missed sales follow-ups",
      "Centralize customer information",
      "Improve lead visibility",
      "Track opportunities across the sales pipeline",
      "Improve sales team accountability",
      "Make better sales decisions using reports",
    ],

    industries: [
      "Real Estate",
      "Professional Services",
      "Retail",
      "Manufacturing",
      "Education",
      "Startups",
      "SMEs",
    ],

    faq: [
      {
        question: "What is CRM software?",
        answer:
          "CRM software helps businesses organize leads, customers, conversations, sales activities and follow-ups in one centralized system.",
      },
      {
        question: "Can 360CRM track leads?",
        answer:
          "Yes. 360CRM can be used to organize leads and track their progress through your sales process.",
      },
      {
        question: "Can CRM help reduce missed follow-ups?",
        answer:
          "Yes. Centralizing lead information and follow-up activity makes it easier for sales teams to manage pending opportunities.",
      },
      {
        question: "Is 360CRM suitable for SMEs?",
        answer:
          "Yes. 360CRM is designed to help growing businesses organize customer and sales activities without relying on scattered spreadsheets or manual records.",
      },
    ],
  },

  {
    slug: "digital-business-card",

    name: "TheSmartCard",

    eyebrow: "Smart Digital Business Card",

    title:
      "Digital Business Cards with QR, NFC, Leads, Reviews & Analytics",

    metaTitle:
      "Digital Business Card with QR, NFC & Analytics",

    description:
      "TheSmartCard enables professionals and businesses to share contact information digitally using QR and NFC while supporting lead capture, customer reviews and engagement analytics.",

    metaDescription:
      "Create a smart digital business card with QR, NFC, lead capture, customer reviews and analytics using TheSmartCard.",

    externalUrl: "https://thesmartcard.in/",

    features: [
      "Digital Business Card",
      "QR Sharing",
      "NFC Sharing",
      "Lead Capture",
      "Google Review Collection",
      "Contact Sharing",
      "Analytics",
      "Smart Profile",
    ],

    benefits: [
      "Replace traditional printed visiting cards",
      "Update information without printing new cards",
      "Share contact information instantly",
      "Capture business leads",
      "Encourage customer reviews",
      "Measure engagement",
    ],

    industries: [
      "Business Owners",
      "Sales Professionals",
      "Consultants",
      "Real Estate",
      "Healthcare Professionals",
      "Networking Professionals",
    ],

    faq: [
      {
        question: "What is a digital business card?",
        answer:
          "A digital business card is an online profile that allows people to share contact and business information digitally instead of relying only on printed visiting cards.",
      },
      {
        question: "How does a QR business card work?",
        answer:
          "People can scan the QR code using their phone and instantly open the digital business card containing your contact and business information.",
      },
      {
        question: "Does TheSmartCard support NFC?",
        answer:
          "TheSmartCard can be used with NFC-based sharing to make opening a digital business profile quick and convenient.",
      },
      {
        question: "Can TheSmartCard collect leads?",
        answer:
          "Yes. The platform includes lead capture capabilities that help convert networking interactions into measurable business opportunities.",
      },
    ],
  },

  {
    slug: "review-management",

    name: "Smart Review System",

    eyebrow: "Online Reputation Management",

    title:
      "Smart Google Review Collection System for Businesses",

    metaTitle:
      "Google Review Management & QR Review System",

    description:
      "Help customers easily reach your Google review page using QR-based review journeys while monitoring engagement through a centralized platform.",

    metaDescription:
      "Improve customer review collection with QR-based Google review journeys, analytics and smart reputation management.",

    externalUrl: "https://thesmartcard.in/",

    features: [
      "QR Review Collection",
      "Google Review Integration",
      "Customer Engagement",
      "Smart Routing",
      "Analytics",
      "Dashboard",
    ],

    benefits: [
      "Make review collection easier",
      "Improve customer engagement",
      "Increase visibility of your Google review link",
      "Measure review campaign engagement",
      "Centralize reputation management activities",
    ],

    industries: [
      "Restaurants",
      "Retail",
      "Hotels",
      "Clinics",
      "Salons",
      "Professional Services",
    ],

    faq: [
      {
        question: "How does QR review collection work?",
        answer:
          "Customers scan a QR code and are guided toward the business review experience, making the review process quicker and easier.",
      },
      {
        question: "Can businesses use the system for Google reviews?",
        answer:
          "Yes. The system can help businesses direct customers toward their Google review presence.",
      },
    ],
  },

  {
    slug: "erp",

    name: "Shree ERP",

    eyebrow: "Enterprise Resource Planning",

    title:
      "ERP Software for Centralized Business Operations & Workflow Management",

    metaTitle:
      "ERP Software Development & Implementation",

    description:
      "Shree Tech develops ERP solutions that connect business processes, workflows, reporting and operational information within a centralized software platform.",

    metaDescription:
      "ERP software development and implementation for businesses looking to centralize operations, workflows, reporting and business information.",

    features: [
      "Business Process Management",
      "Workflow Automation",
      "Centralized Data",
      "Reports",
      "Operational Dashboards",
      "Role-Based Access",
      "Custom Modules",
      "Business Analytics",
    ],

    benefits: [
      "Reduce disconnected business processes",
      "Improve operational visibility",
      "Reduce duplicate data entry",
      "Centralize business information",
      "Automate repetitive workflows",
      "Improve management reporting",
    ],

    industries: [
      "Manufacturing",
      "Distribution",
      "Retail",
      "Construction",
      "Professional Services",
      "SMEs",
    ],

    faq: [
      {
        question: "What is ERP software?",
        answer:
          "ERP software connects multiple business operations and data within one centralized platform to improve workflow visibility and operational control.",
      },
      {
        question: "Does Shree Tech develop custom ERP solutions?",
        answer:
          "Yes. Shree Tech develops business software and ERP solutions based on operational requirements and business workflows.",
      },
    ],
  },
];

export function getProductPage(slug: string) {
  return productPages.find((product) => product.slug === slug);
}