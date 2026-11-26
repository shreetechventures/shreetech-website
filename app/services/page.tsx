import {
  ServicesHero,
  ServicesGrid,
  Process,
  Technologies,
  Industries,
  WhyOurServices,
  ServicesCTA,
} from "@/components/services";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import ServicesSchema from "@/components/seo/ServicesSchema";

import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Web, Software, Mobile App & AI Services",
  description:
    "Website development, custom software, mobile apps, AI automation and digital marketing from Shree Tech in Satara, Maharashtra. Get a free consultation.",
  path: "/services",
  keywords: [
    "website development company Satara",
    "custom software development India",
    "mobile app development Maharashtra",
    "AI automation services",
    "digital marketing agency Satara",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "Services", path: "/services" }]} />
      <ServicesSchema />
      <ServicesHero />
      <ServicesGrid />
      <Process />
      <Technologies />
      <Industries />
      <WhyOurServices />
      <ServicesCTA />
    </>
  );
}
