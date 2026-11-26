// import {
//   BadgeCheck,
//   Building2,
//   Star,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";







// import type { LucideIcon } from "lucide-react";








import {
  BadgeCheck,
  Building2,
  Star,
  Boxes,
  UsersRound,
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
      "Implemented Sahyog HRMS with centralized employee management, attendance, leave, payroll and reporting.",

    outcome:
      "Reduced HR administration effort and improved workforce visibility.",

    technologies: [
      "HRMS",
      "Attendance",
      "Leave",
      "Payroll",
      "Reports",
    ],

    href: "/products/hrms",
  },

  {
    icon: UsersRound,

    industry: "Sales & Business",

    title: "360CRM Implementation",

    challenge:
      "Customer information, leads and sales follow-ups were difficult to manage across disconnected records.",

    solution:
      "Implemented 360CRM to centralize leads, customers, sales activities and follow-ups.",

    outcome:
      "Improved lead visibility, sales follow-ups and customer relationship management.",

    technologies: [
      "CRM",
      "Lead Management",
      "Sales Pipeline",
      "Follow-Ups",
      "Analytics",
    ],

    href: "/products/crm",
  },

  {
    icon: Boxes,

    industry: "Business Operations",

    title: "ERP Business Automation",

    challenge:
      "Disconnected business processes and manual workflows reduced operational visibility.",

    solution:
      "Implemented centralized ERP workflows to connect business processes, reporting and operational information.",

    outcome:
      "Improved operational control, workflow efficiency and management visibility.",

    technologies: [
      "ERP",
      "Automation",
      "Operations",
      "Reports",
      "Analytics",
    ],

    href: "/products/erp",
  },

  {
    icon: Star,

    industry: "Retail",

    title: "Smart Review System",

    challenge:
      "Low Google review participation and difficulty encouraging customers to provide feedback.",

    solution:
      "Implemented QR-based review journeys with centralized analytics and engagement tracking.",

    outcome:
      "Made customer review collection easier and improved online reputation engagement.",

    technologies: [
      "Google Reviews",
      "QR",
      "Dashboard",
      "Analytics",
    ],

    href: "/products/review-management",
  },

  {
    icon: BadgeCheck,

    industry: "Professional Services",

    title: "Digital Business Card",

    challenge:
      "Traditional visiting cards were difficult to update, measure and convert into trackable business leads.",

    solution:
      "Introduced TheSmartCard with QR/NFC sharing, digital profiles, analytics and lead capture.",

    outcome:
      "Enabled faster contact sharing, measurable engagement and better lead capture.",

    technologies: [
      "QR",
      "NFC",
      "Analytics",
      "Lead Capture",
    ],

    href: "/products/digital-business-card",
  },
];