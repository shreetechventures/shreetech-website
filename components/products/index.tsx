import ProductsHero from "./ProductsHero";
import ProductsGrid from "./ProductsGrid";
import WhyOurProducts from "./WhyOurProducts";
import ProductComparison from "./ProductComparison";
import ProductRoadmap from "./ProductRoadmap";
import FAQ from "./FAQ";
import ProductsCTA from "./ProductsCTA";

export {
  ProductsHero,
  ProductsGrid,
  WhyOurProducts,
  ProductComparison,
  ProductRoadmap,
  FAQ,
  ProductsCTA,
};

export default function Products() {
  return (
    <>
      <ProductsHero />
      <ProductsGrid />
      <WhyOurProducts />
      <ProductComparison />
      <ProductRoadmap />
      <FAQ />
      <ProductsCTA />
    </>
  );
}