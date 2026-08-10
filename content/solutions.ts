// import {
//   Monitor,
//   Code2,
//   BrainCircuit,
//   Megaphone,
//   Smartphone,
//   Cloud,
// } from "lucide-react";

// export const solutions = [
//   {
//     icon: Monitor,
//     title: "Website Development",
//     description:
//       "Modern websites that represent your business and generate leads.",
//     href: "/solutions/web-development",
//   },
//   {
//     icon: Code2,
//     title: "Custom Software",
//     description:
//       "Tailor-made software that simplifies business operations.",
//     href: "/solutions/software-development",
//   },
//   {
//     icon: BrainCircuit,
//     title: "AI Automation",
//     description:
//       "Automate repetitive work and improve productivity using AI.",
//     href: "/solutions/ai-automation",
//   },
//   {
//     icon: Megaphone,
//     title: "Digital Marketing",
//     description:
//       "Grow your brand with SEO, Google Ads and social media.",
//     href: "/solutions/digital-marketing",
//   },
//   {
//     icon: Smartphone,
//     title: "Mobile App Development",
//     description:
//       "Native and cross-platform mobile applications.",
//     href: "/solutions/mobile-app-development",
//   },
//   {
//     icon: Cloud,
//     title: "Cloud & DevOps",
//     description:
//       "Reliable cloud infrastructure and deployment automation.",
//     href: "/solutions/cloud-devops",
//   },
// ];


import {
  BrainCircuit,
  Code2,
  Globe,
  Megaphone,
  MonitorSmartphone,
  Smartphone,
} from "lucide-react";

import { LucideIcon } from "lucide-react";

export interface Solution {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export const solutions: Solution[] = [
  {
    icon: MonitorSmartphone,
    title: "Website Development",
    description:
      "Professional websites designed to build trust, generate leads and grow your business.",
    href: "/contact?service=web-development",
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Business software tailored specifically to your workflow and long-term goals.",
    href: "/contact?service=custom-software",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Native and cross-platform mobile applications for Android and iOS.",
    href: "/contact?service=mobile-app-development",
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    description:
      "Automate repetitive work using AI-powered business solutions.",
    href: "/contact?service=ai-automation",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "SEO, Google Ads and social media strategies that generate real business growth.",
    href: "/contact?service=digital-marketing",
  },
  {
    icon: Globe,
    title: "Business Consulting",
    description:
      "Helping businesses choose the right technology and digital strategy.",
    href: "/contact?service=business-consulting",
  },
];