import {
  PortfolioHero,
  FeaturedProjects,
  ClientWebsites,
  ProductShowcase,
  TechnologiesUsed,
  DevelopmentProcess,
  Testimonials,
  PortfolioCTA,
} from "@/components/portfolio";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Portfolio – Software Projects & Products",
  description:
    "Websites, software platforms and digital products built by Shree Tech Softwares, Satara for businesses across Maharashtra and India. Explore our work.",
  path: "/portfolio",
});

export default function PortfolioPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Portfolio", path: "/portfolio" }]} />
      <PortfolioHero />
      <FeaturedProjects />
      <ClientWebsites />
      <ProductShowcase />
      <TechnologiesUsed />
      <DevelopmentProcess />
      <Testimonials />
      <PortfolioCTA />
    </>
  );
}
