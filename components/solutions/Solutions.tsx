import { solutions } from "../../content/solutions";
import {
  Container,
  Section,
  SectionHeader,
} from "../shared";

import SolutionCard from "./SolutionCard";

export default function Solutions() {
  return (
    <Section
      id="solutions"
      className="bg-slate-50"
    >
      <Container>
        <SectionHeader
          badge="OUR SOLUTIONS"
          title="Solutions Designed For Business Growth"
          description="Whether you&apos;re starting a new business or scaling an existing one, we provide practical technology solutions that help you grow."
        />

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {solutions.map((solution) => (
            <SolutionCard
              key={solution.title}
              {...solution}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}