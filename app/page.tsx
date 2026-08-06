import Hero from "@/components/hero/Hero";
import BusinessGoals from "@/components/business-goals";
import WhyShreeTech from "@/components/why-shree-tech";
import Solutions from "@/components/solutions";
import Products from "@/components/products";

export default function HomePage() {
  return (
    <>
      <Hero />
            <BusinessGoals />
                  <WhyShreeTech />
                  
      <Solutions />
      <Products />


    </>
  );
}