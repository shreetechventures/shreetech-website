import {
  ProductsHero,
  ProductsGrid,
  ProductComparison,
  WhyOurProducts,
  ProductRoadmap,
  FAQ,
  ProductsCTA,
} from "@/components/products";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FaqSchema from "@/components/seo/FaqSchema";

import { productFaqs } from "@/content/faqs";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Business Software – CRM, HRMS, WhatsApp & Apps",
  description:
    "Business software by Shree Tech: 360CRM, Sahyog HRMS, TheSmartCard, Smart Review, ChatLynk WhatsApp messaging and custom apps.",
  path: "/products",
  keywords: ["CRM software India", "HRMS software India", "WhatsApp bulk messaging software", "digital business card", "Google review management", "custom mobile app development"],
});

export default function ProductsPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Products", path: "/products" }]} />
      <FaqSchema faqs={productFaqs} />
      <ProductsHero />
      <ProductsGrid variant="all" />
      <ProductComparison />
      <WhyOurProducts />
      <ProductRoadmap />
      <FAQ />
      <ProductsCTA />
    </>
  );
}
