// import {
//   BadgeCheck,
//   Building2,
//   Star,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";

// export interface SuccessStory {
//   icon: LucideIcon;
//   industry: string;
//   title: string;
//   challenge: string;
//   solution: string;
//   outcome: string;
//   technologies: string[];
//   // href: string;
// }

// export const successStories: SuccessStory[] = [
//   {
//     icon: Building2,
//     industry: "Manufacturing",
//     title: "Complete HRMS Implementation",
//     challenge:
//       "Manual attendance, payroll delays and scattered employee records.",
//     solution:
//       "Implemented a centralized HRMS with attendance, leave management and payroll.",
//     outcome:
//       "Reduced HR administration time and improved operational efficiency.",
//     technologies: [
//       "HRMS",
//       "Attendance",
//       "Payroll",
//       "Reports",
//     ],
//     // href: "/case-studies/hrms",
//   },

//   {
//     icon: Star,
//     industry: "Retail",
//     title: "Smart Review System",
//     challenge:
//       "Low Google review count and poor customer engagement.",
//     solution:
//       "Implemented QR review collection with smart routing.",
//     outcome:
//       "Improved online reputation and increased customer reviews.",
//     technologies: [
//       "Google Reviews",
//       "QR",
//       "Dashboard",
//       "Analytics",
//     ],
//     // href: "/case-studies/review-system",
//   },

//   {
//     icon: BadgeCheck,
//     industry: "Professional Services",
//     title: "Digital Business Card",
//     challenge:
//       "Traditional visiting cards were difficult to manage and track.",
//     solution:
//       "Introduced Smart Digital Business Cards with analytics and lead capture.",
//     outcome:
//       "Faster contact sharing and better lead tracking.",
//     technologies: [
//       "QR",
//       "NFC",
//       "Analytics",
//       "Lead Capture",
//     ],
//     // href: "/case-studies/smart-card",
//   },
// ];


// import {
//   BadgeCheck,
//   Building2,
//   Star,
//   Boxes,
//   UsersRound,
// } from "lucide-react";

// import type { LucideIcon } from "lucide-react";

// export interface SuccessStory {
//   icon: LucideIcon;
//   industry: string;
//   title: string;
//   challenge: string;
//   solution: string;
//   outcome: string;
//   technologies: string[];
//   href: string;
// }

// export const successStories: SuccessStory[] = [
//   {
//     icon: Building2,
//     industry: "Manufacturing",
//     title: "Complete HRMS Implementation",
//     challenge:
//       "Manual attendance, payroll delays and scattered employee records.",
//     solution:
//       "Implemented Shree HRMS, a centralized enterprise HRMS platform with attendance, leave management, payroll and reporting.",
//     outcome:
//       "Reduced HR administration time, improved workforce visibility and streamlined HR operations.",
//     technologies: [
//       "HRMS",
//       "Attendance",
//       "Leave Management",
//       "Payroll",
//       "Reports",
//     ],
//     href: "http://hrms.business/",
//   },

//   {
//     icon: Boxes,
//     industry: "Business Operations",
//     title: "Enterprise ERP Implementation",
//     challenge:
//       "Disconnected business processes, manual data entry and limited visibility across operations.",
//     solution:
//       "Implemented an integrated ERP solution to centralize business operations, streamline workflows and improve real-time visibility.",
//     outcome:
//       "Improved operational control, reduced manual processes and enabled better data-driven decision making.",
//     technologies: [
//       "ERP",
//       "Business Operations",
//       "Workflow Automation",
//       "Reports",
//       "Analytics",
//     ],
//     href: "/contact?service=erp",
//   },

//   {
//     icon: UsersRound,
//     industry: "Sales & Business",
//     title: "360CRM Implementation",
//     challenge:
//       "Scattered customer information, missed follow-ups and difficulty tracking sales opportunities.",
//     solution:
//       "Implemented 360CRM to centralize customer data, manage leads, track sales activities and streamline follow-ups.",
//     outcome:
//       "Improved lead management, sales visibility and customer relationship management.",
//     technologies: [
//       "CRM",
//       "Lead Management",
//       "Sales Pipeline",
//       "Follow-ups",
//       "Analytics",
//     ],
//     href: "https://360crm.business/",
//   },

//   {
//     icon: Star,
//     industry: "Retail",
//     title: "Smart Review System",
//     challenge:
//       "Low Google review count and poor customer engagement.",
//     solution:
//       "Implemented QR-based review collection with smart routing to make it easier for customers to share feedback.",
//     outcome:
//       "Improved online reputation and increased customer reviews.",
//     technologies: [
//       "Google Reviews",
//       "QR",
//       "Dashboard",
//       "Analytics",
//     ],
//     href: "https://thesmartcard.in/",
//   },

//   {
//     icon: BadgeCheck,
//     industry: "Professional Services",
//     title: "Digital Business Card",
//     challenge:
//       "Traditional visiting cards were difficult to manage, update and track.",
//     solution:
//       "Introduced TheSmartCard digital business cards with QR/NFC sharing, analytics, lead capture and review capabilities.",
//     outcome:
//       "Faster contact sharing, better lead tracking and a more measurable digital networking experience.",
//     technologies: [
//       "QR",
//       "NFC",
//       "Analytics",
//       "Lead Capture",
//       "Digital Reviews",
//     ],
//     href: "https://thesmartcard.in/",
//   },
// ];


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
      "Implemented Shree HRMS with centralized employee management, attendance, leave, payroll and reporting.",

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