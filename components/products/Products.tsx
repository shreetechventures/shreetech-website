import { products } from "@/content/products";
import {
  Container,
  Section,
  SectionHeader,
} from "@/components/shared";

import ProductCard from "./ProductCard";

export default function Products() {
  return (
    <Section
      id="products"
      className="bg-white"
    >
      <Container>
        <SectionHeader
          badge="OUR PRODUCTS"
          title="Smart Products Built For Modern Businesses"
          description="Our in-house products help businesses automate operations, improve customer engagement and accelerate growth."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {products.map((product) => (
            <ProductCard
              key={product.title}
              {...product}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}