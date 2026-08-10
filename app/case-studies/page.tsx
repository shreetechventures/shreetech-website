import type { Metadata } from "next";

import {
  CaseStudiesHero,
  FeaturedCaseStudies,
  DevelopmentJourney,
  Technologies,
  ResultsSection,
  WhyChooseShreeTech,
  CaseStudiesCTA,
} from "@/components/case-studies";

import Footer from "@/components/footer";

export const metadata: Metadata = {
  title: "Case Studies | Shree Tech Pvt. Ltd.",
  description:
    "Explore how Shree Tech Pvt. Ltd. builds innovative software solutions including Smart Digital Business Cards, Smart Review System, HRMS, 360 CRM and AI-powered business applications.",
  alternates: {
    canonical: "/case-studies",
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <CaseStudiesHero />

      <FeaturedCaseStudies />

      <DevelopmentJourney />

      <Technologies />

      <ResultsSection />

      <WhyChooseShreeTech />

      <CaseStudiesCTA />

      <Footer />
    </>
  );
}