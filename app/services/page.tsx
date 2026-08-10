import {
  ServicesHero,
  ServicesGrid,
  Process,
  Technologies,
  Industries,
  WhyOurServices,
  ServicesCTA,
} from "@/components/services";

import Footer from "@/components/footer";

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesGrid />
      <Process />
      <Technologies />
      <Industries />
      <WhyOurServices />
      <ServicesCTA />
      <Footer />
    </>
  );
}