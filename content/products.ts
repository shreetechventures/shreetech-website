import {
  BadgeCheck,
  Bot,
  Building2,
  Globe,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface Product {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  href: string;
}

export const products: Product[] = [
  {
    icon: BadgeCheck,
    title: "Smart Digital Business Card",
    description:
      "A modern digital business card with QR code, analytics, lead capture and instant contact sharing.",
    features: [
      "QR Code",
      "Save Contact",
      "Lead Capture",
      "Analytics",
    ],
    href: "/products/smart-card",
  },

  {
    icon: Globe,
    title: "Smart Review System",
    description:
      "Collect Google reviews, private feedback and manage your online reputation from one dashboard.",
    features: [
      "Google Reviews",
      "QR Review",
      "Private Feedback",
      "Analytics",
    ],
    href: "/products/review-system",
  },

  {
    icon: Building2,
    title: "HRMS",
    description:
      "Complete Human Resource Management System with attendance, payroll and employee management.",
    features: [
      "Attendance",
      "Payroll",
      "Leave",
      "Reports",
    ],
    href: "/products/hrms",
  },

  {
    icon: Bot,
    title: "AI Poster Generator",
    description:
      "Generate professional social media posters using AI in seconds with your own branding.",
    features: [
      "AI Design",
      "Festival Posters",
      "Brand Kit",
      "Download",
    ],
    href: "/products/ai-poster",
  },
];