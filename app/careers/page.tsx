import {
  CareersHero,
  WhyJoinUs,
  OpenPositions,
  HiringProcess,
  Benefits,
  CareersCTA,
} from "@/components/careers";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "IT Jobs & Vacancies in Satara – Join Our Team",
  description:
    "IT jobs and internships in Satara: explore software development, design and digital marketing roles at Shree Tech and grow with us.",
  path: "/careers",
  keywords: ["IT jobs in Satara", "IT vacancy in Satara", "software developer jobs Satara", "IT internship Satara"],
});

export default function CareersPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Careers", path: "/careers" }]} />
      <CareersHero />
      <WhyJoinUs />
      <OpenPositions />
      <HiringProcess />
      <Benefits />
      <CareersCTA />
    </>
  );
}
