import {
  BadgeCheck,
  Building2,
  Star,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

export interface SuccessStory {
  icon: LucideIcon;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  href: string;
}

export const successStories: SuccessStory[] = [
  {
    icon: Building2,
    industry: "Manufacturing",
    title: "Complete HRMS Implementation",
    challenge:
      "Manual attendance, payroll delays and scattered employee records.",
    solution:
      "Implemented a centralized HRMS with attendance, leave management and payroll.",
    outcome:
      "Reduced HR administration time and improved operational efficiency.",
    technologies: [
      "HRMS",
      "Attendance",
      "Payroll",
      "Reports",
    ],
    href: "/case-studies/hrms",
  },

  {
    icon: Star,
    industry: "Retail",
    title: "Smart Review System",
    challenge:
      "Low Google review count and poor customer engagement.",
    solution:
      "Implemented QR review collection with smart routing.",
    outcome:
      "Improved online reputation and increased customer reviews.",
    technologies: [
      "Google Reviews",
      "QR",
      "Dashboard",
      "Analytics",
    ],
    href: "/case-studies/review-system",
  },

  {
    icon: BadgeCheck,
    industry: "Professional Services",
    title: "Digital Business Card",
    challenge:
      "Traditional visiting cards were difficult to manage and track.",
    solution:
      "Introduced Smart Digital Business Cards with analytics and lead capture.",
    outcome:
      "Faster contact sharing and better lead tracking.",
    technologies: [
      "QR",
      "NFC",
      "Analytics",
      "Lead Capture",
    ],
    href: "/case-studies/smart-card",
  },
];