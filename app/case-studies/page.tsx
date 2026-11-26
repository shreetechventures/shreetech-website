import {
  CaseStudiesHero,
  FeaturedCaseStudies,
  DevelopmentJourney,
  Technologies,
  ResultsSection,
  WhyChooseShreeTech,
  CaseStudiesCTA,
} from "@/components/case-studies";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Case Studies – Software Solutions We Build",
  description:
    "How Shree Tech builds smart digital business cards, review systems, HRMS, 360 CRM and AI-powered business applications for growing companies.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Case Studies", path: "/case-studies" }]} />
      <CaseStudiesHero />

      <FeaturedCaseStudies />

      <DevelopmentJourney />

      <Technologies />

      <ResultsSection />

      <WhyChooseShreeTech />

      <CaseStudiesCTA />
    </>
  );
}