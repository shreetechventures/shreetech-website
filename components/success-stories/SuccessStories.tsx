import { successStories } from "@/content/success-stories";
import {
  Container,
  Section,
  SectionHeader,
} from "@/components/shared";

import SuccessCard from "./SuccessCard";

export default function SuccessStories() {
  return (
    <Section
      id="success-stories"
      className="bg-slate-50"
    >
      <Container>
        <SectionHeader
          badge="SUCCESS STORIES"
          title="Helping Businesses Grow Through Technology"
          description="Every project is focused on solving real business challenges with practical technology solutions."
        />

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {successStories.map((story) => (
            <SuccessCard
              key={story.title}
              {...story}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}