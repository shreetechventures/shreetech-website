import {
  CareersHero,
  WhyJoinUs,
  OpenPositions,
  HiringProcess,
  Benefits,
  CareersCTA,
} from "@/components/careers";

import Footer from "@/components/footer";

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <WhyJoinUs />
      <OpenPositions />
      <HiringProcess />
      <Benefits />
      <CareersCTA />
      <Footer />
    </>
  );
}