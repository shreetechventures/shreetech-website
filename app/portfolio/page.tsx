import {
  PortfolioHero,
  FeaturedProjects,
  ProductShowcase,
  TechnologiesUsed,
  DevelopmentProcess,
  Testimonials,
  PortfolioCTA,
} from "@/components/portfolio";

import Footer from "@/components/footer";

export default function PortfolioPage() {
  return (
    <>
      <PortfolioHero />
      <FeaturedProjects />
      <ProductShowcase />
      <TechnologiesUsed />
      <DevelopmentProcess />
      <Testimonials />
      <PortfolioCTA />
      <Footer />
    </>
  );
}