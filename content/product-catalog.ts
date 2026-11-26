import {
  Briefcase,
  CreditCard,
  MessageCircle,
  Smartphone,
  Star,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface CatalogProduct {
  /** Matches a slug in content/product-pages.ts (detail page lives at /products/<slug>). */
  slug: string;
  icon: LucideIcon;
  title: string;
  status: "Live" | "Coming Soon";
  /** Short label shown on the card for services that are not software products. */
  kind?: "Service";
  website?: string;
  websiteLabel?: string;
  description: string;
  features: string[];
  /** Cards shown in the home page products section. */
  onHome: boolean;
}

/** Single list used by the products grid (home page shows only `onHome` items). */
export const productCatalog: CatalogProduct[] = [
  {
    slug: "digital-business-card",
    icon: CreditCard,
    title: "Smart Digital Business Card",
    status: "Live",
    website: "https://thesmartcard.in",
    websiteLabel: "thesmartcard.in",
    description:
      "Professional NFC & QR-powered digital business cards with lead capture and analytics.",
    features: ["Digital Profile", "QR Code", "Lead Capture", "Analytics"],
    onHome: true,
  },
  {
    slug: "review-management",
    icon: Star,
    title: "Smart Review System",
    status: "Live",
    website: "https://thesmartcard.in",
    websiteLabel: "thesmartcard.in",
    description:
      "Collect Google reviews, manage customer feedback and improve your online reputation using smart QR technology.",
    features: ["Google Reviews", "Private Feedback", "QR Reviews", "Analytics"],
    onHome: true,
  },
  {
    slug: "hrms",
    icon: Users,
    title: "Sahyog HRMS",
    status: "Live",
    website: "https://hrms.business",
    websiteLabel: "hrms.business",
    description:
      "HR, attendance and payroll software for Indian companies, with PF, ESI, PT and TDS built in and payslips on every employee's phone.",
    features: ["Biometric, GPS & Face Attendance", "PF, ESI, PT & TDS Payroll", "Leave Management", "Mobile App & Payslips"],
    onHome: true,
  },
  {
    slug: "crm",
    icon: Briefcase,
    title: "360CRM",
    status: "Live",
    website: "https://360crm.business",
    websiteLabel: "360crm.business",
    description:
      "All-in-one CRM and business suite: leads, tasks, attendance, email, SMS and WhatsApp campaigns, invoices and live dashboards.",
    features: ["Lead Management", "Email, SMS & WhatsApp Campaigns", "Attendance & Tasks", "Invoices & Reports"],
    onHome: true,
  },
  {
    slug: "chatlynk",
    icon: MessageCircle,
    title: "ChatLynk",
    status: "Live",
    website: "https://chatlynk.in",
    websiteLabel: "chatlynk.in",
    description:
      "WhatsApp bulk sender and automation platform with ₹0 per-message cost: campaigns, auto-responder, chatbot and contact management.",
    features: ["Bulk Campaigns", "Auto-Responder & Chatbot", "Contacts & Tags", "Send Pacing"],
    onHome: false,
  },
  {
    slug: "custom-development",
    icon: Smartphone,
    title: "Custom Mobile App & Software Development",
    status: "Live",
    kind: "Service",
    description:
      "Tailor-made Android & iOS apps, web platforms and business software built around your workflows and supported after launch.",
    features: ["Mobile Apps", "Web Platforms", "ERP / CRM / HRMS", "Integrations"],
    onHome: false,
  },
];
