import { Factory, Flame, GraduationCap, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface ClientProject {
  slug: string;
  name: string;
  /** Short industry / project-type label shown on the card. */
  category: string;
  location?: string;
  icon: LucideIcon;
  /** Tailwind gradient classes for the card header. */
  color: string;
  website: string;
  websiteLabel: string;
  description: string;
  /** Only things that are visibly part of the live website. */
  highlights: string[];
}

/**
 * Websites and platforms Shree Tech has built for clients.
 * To add a project: append an entry here; the portfolio page and its
 * structured data update automatically.
 */
export const clientProjects: ClientProject[] = [
  {
    slug: "grills-and-screens-solutions",
    name: "Grills & Screens Solutions",
    category: "Home Safety & Installation Website",
    location: "Pune, Maharashtra",
    icon: ShieldCheck,
    color: "from-red-600 to-slate-900",
    website: "https://invisiblegrillspune.online",
    websiteLabel: "invisiblegrillspune.online",
    description:
      "A lead-generation website for a Pune company that installs invisible grills, mosquito mesh and pigeon netting, with service pages, a before-and-after photo comparison, FAQs and a free site visit request form.",
    highlights: [
      "Service Pages",
      "Before & After Slider",
      "Quote Request Form",
      "Click-to-Call & WhatsApp",
    ],
  },
  {
    slug: "shree-martand-pourohitya-kendra",
    name: "Shree Martand Pourohitya Kendra",
    category: "Religious Services Website",
    location: "Satara, Maharashtra",
    icon: Flame,
    color: "from-orange-500 to-amber-700",
    website: "https://rahulkulkarniguruji.in",
    websiteLabel: "rahulkulkarniguruji.in",
    description:
      "A Marathi-first website for a Satara-based pourohitya (priest) service, presenting a full catalogue of rituals with online booking, a photo gallery and a section for customer feedback.",
    highlights: [
      "Marathi & English Content",
      "Ritual Catalogue",
      "Online Booking",
      "Gallery & Feedback",
    ],
  },
  {
    slug: "ujjawal-engineering",
    name: "Ujjawal Engineering",
    category: "Industrial Engineering Website",
    location: "Phaltan, Maharashtra",
    icon: Factory,
    color: "from-sky-700 to-slate-900",
    website: "https://ujjwalengineering.in",
    websiteLabel: "ujjwalengineering.in",
    description:
      "A corporate website for an engine machining and industrial engineering workshop, covering services and capabilities, industries served, project snapshots, careers and an enquiry form.",
    highlights: [
      "Services & Capabilities",
      "Industry-wise Projects",
      "Careers Section",
      "Enquiry Form",
    ],
  },
  {
    slug: "career-academy",
    name: "Career Academy",
    category: "Academy Management Software",
    location: "India",
    icon: GraduationCap,
    color: "from-indigo-600 to-blue-900",
    website: "https://careeracademy.cloud",
    websiteLabel: "careeracademy.cloud",
    description:
      "Digital academy management software designed for police and army training academies, with student assessment, physical test tracking, reports and subscription plans for academies of different sizes.",
    highlights: [
      "Student Assessment",
      "Physical Test Tracking",
      "Weekly & Monthly Reports",
      "Subscription Plans",
    ],
  },
];
