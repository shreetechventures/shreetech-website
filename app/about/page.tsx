import {
  AboutHero,
  OurStory,
  MissionVision,
  CoreValues,
  Timeline,
  WhyChooseUs,
  TeamCTA,
} from "@/components/about";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About Us – Our Story, Mission & Values",
  description:
    "Learn about Shree Tech Softwares Pvt. Ltd., a software company in Satara, Maharashtra building custom software, ERP, CRM, HRMS and AI solutions that help businesses grow.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "About", path: "/about" }]} />
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <Timeline />
      <WhyChooseUs />
      <TeamCTA />
    </>
  );
}
