// import {
//   BriefcaseBusiness,
//   Cpu,
//   Handshake,
//   Headset,
//   Rocket,
//   ShieldCheck,
// } from "lucide-react";

// export const whyShreeTech = [
//   {
//     icon: BriefcaseBusiness,
//     title: "Business First",
//     description:
//       "We understand your business before recommending technology.",
//   },
//   {
//     icon: Cpu,
//     title: "Modern Technology",
//     description:
//       "Scalable, secure and future-ready digital solutions.",
//   },
//   {
//     icon: Handshake,
//     title: "Long-Term Partnership",
//     description:
//       "We believe in building lasting relationships with every client.",
//   },
//   {
//     icon: ShieldCheck,
//     title: "Transparent Process",
//     description:
//       "Clear communication, predictable timelines and complete visibility.",
//   },
//   {
//     icon: Headset,
//     title: "Dedicated Support",
//     description:
//       "Our team is always available to support your business growth.",
//   },
//   {
//     icon: Rocket,
//     title: "Future Ready",
//     description:
//       "Technology designed to scale as your business grows.",
//   },
// ];


import {
  ArrowRight,
  BriefcaseBusiness,
  Cpu,
 Handshake,
  Headset,
  Rocket,
  ShieldCheck,
} from "lucide-react";

import { LucideIcon } from "lucide-react";

export interface WhyFeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const whyFeatures: WhyFeatureItem[] = [
  {
    icon: BriefcaseBusiness,
    title: "Business First",
    description:
      "We understand your business goals before recommending any technology solution.",
  },
  {
    icon: Cpu,
    title: "Modern Technology",
    description:
      "We build scalable, secure and future-ready solutions using modern technologies.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "We don&apos;t disappear after launch. We continue supporting your business as it grows.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Process",
    description:
      "Clear communication, realistic timelines and complete project visibility.",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
    description:
      "Quick support whenever you need assistance or improvements.",
  },
  {
    icon: Rocket,
    title: "Growth Focused",
    description:
      "Every solution is designed to increase efficiency, revenue and customer satisfaction.",
  },
];

export const whyCTA = {
  title: "Let&apos;s Build Something Great Together",
  description:
    "Partner with a technology company that genuinely cares about your business growth.",
  button: {
    label: "Discuss Your Goals",
    href: "/contact",
    icon: ArrowRight,
  },
};