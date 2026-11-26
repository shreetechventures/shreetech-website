import {
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  Star,
} from "lucide-react";

import { LucideIcon } from "lucide-react";

export interface BusinessGoal {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export const businessGoals: BusinessGoal[] = [
  {
    icon: ArrowUpRight,
    title: "Grow My Business",
    description:
      "Reach more customers, increase sales, and build a stronger online presence through modern digital solutions.",
    href: "/products",
  },
  {
    icon: Star,
    title: "Build Customer Trust",
    description:
      "Collect more reviews, strengthen your reputation, and stand out from your competitors.",
    href: "/products/review-management",
  },
  {
    icon: Bot,
    title: "Save Time With Automation",
    description:
      "Reduce repetitive work with AI, automation, and streamlined business processes.",
    href: "/products/hrms",
  },
  {
    icon: BriefcaseBusiness,
    title: "Build Custom Software",
    description:
      "Develop software tailored specifically to your business and long-term goals.",
    href: "/products/custom-development",
  },
];