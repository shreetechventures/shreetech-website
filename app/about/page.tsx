import {
  AboutHero,
  OurStory,
  MissionVision,
  CoreValues,
  Timeline,
  WhyChooseUs,
  TeamCTA,
} from "@/components/about";

import Footer from "@/components/footer";

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <OurStory />
      <MissionVision />
      <CoreValues />
      <Timeline />
      <WhyChooseUs />
      <TeamCTA />
      <Footer />
    </>
  );
}