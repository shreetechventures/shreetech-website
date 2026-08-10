import Hero from "@/components/hero";
import BusinessGoals from "@/components/business-goals";
import WhyShreeTech from "@/components/why-shree-tech";
import Solutions from "@/components/solutions";
import { ProductsGrid } from "@/components/products";
import SuccessStories from "@/components/success-stories";
import CTA from "@/components/cta";
import Footer from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BusinessGoals />
      <WhyShreeTech />
      <Solutions />
      <ProductsGrid />
      <SuccessStories />
      <CTA />
      <Footer />
    </>
  );
}