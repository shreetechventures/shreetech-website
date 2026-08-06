import { businessGoals } from "@/content/business-goals";

import BusinessGoalCard from "./BusinessGoalCard";
import BusinessGoalsHeader from "./BusinessGoalsHeader";
import BusinessGoalsScroll from "./BusinessGoalsScroll";

export default function BusinessGoals() {
  return (
    <section
      id="business-goals"
      className="relative overflow-hidden bg-slate-50 py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <BusinessGoalsHeader />

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {businessGoals.map((goal) => (
            <BusinessGoalCard
              key={goal.title}
              {...goal}
            />
          ))}

        </div>

        <BusinessGoalsScroll />

      </div>
    </section>
  );
}