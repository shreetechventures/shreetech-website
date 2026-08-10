import {
  ProductsHero,
  ProductsGrid,
  ProductComparison,
  WhyOurProducts,
  ProductRoadmap,
  FAQ,
  ProductsCTA,
} from "@/components/products";

import Footer from "@/components/footer";

export default function ProductsPage() {
  return (
    <>
      <ProductsHero />
      <ProductsGrid />
      <ProductComparison />
      <WhyOurProducts />
      <ProductRoadmap />
      <FAQ />
      <ProductsCTA />
      <Footer />
    </>
  );
}