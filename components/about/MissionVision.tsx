import {
  Rocket,
  Eye,
  Target,
  ShieldCheck,
} from "lucide-react";

const cards = [
  {
    icon: Rocket,
    title: "Our Mission",
    description:
      "To empower businesses with innovative technology solutions that simplify operations, accelerate growth and create lasting value through software, AI and digital transformation.",
    color: "from-[#2563EB] to-[#0D1B5E]",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "To become India's most trusted technology partner, helping businesses of every size embrace digital innovation with confidence.",
    color: "from-[#0D1B5E] to-[#2563EB]",
  },
];

const highlights = [
  {
    icon: Target,
    title: "Goal Driven",
    description:
      "Every project begins with understanding your business objectives.",
  },
  {
    icon: ShieldCheck,
    title: "Trusted Partnership",
    description:
      "We build long-term relationships by delivering dependable solutions and continuous support.",
  },
];

export default function MissionVision() {
  return (
    <section className="relative bg-slate-50 py-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
            OUR PURPOSE
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Mission &
            <span className="text-[#2563EB]"> Vision</span>
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            We believe technology should help businesses move faster,
            work smarter and create meaningful impact.
          </p>

        </div>

        {/* Mission + Vision */}

        <div className="mt-16 grid gap-8 lg:grid-cols-2">

          {cards.map((card) => {
            const Icon = card.icon;

            return (

              <div
                key={card.title}
                className="
                  overflow-hidden
                  rounded-[32px]
                  bg-white
                  shadow-xl
                "
              >

                <div
                  className={`bg-gradient-to-r ${card.color} p-8 text-white`}
                >

                  <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/15">

                    <Icon className="h-10 w-10" />

                  </div>

                  <h3 className="mt-8 text-3xl font-black">
                    {card.title}
                  </h3>

                </div>

                <div className="p-8">

                  <p className="leading-8 text-slate-600">
                    {card.description}
                  </p>

                </div>

              </div>

            );
          })}

        </div>

        {/* Highlights */}

        <div className="mt-16 grid gap-8 md:grid-cols-2">

          {highlights.map((item) => {
            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="
                  flex
                  gap-6
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition
                  hover:-translate-y-2
                  hover:shadow-xl
                "
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">

                  <Icon className="h-8 w-8 text-[#2563EB]" />

                </div>

                <div>

                  <h3 className="text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.description}
                  </p>

                </div>

              </div>

            );
          })}

        </div>

      </div>

    </section>
  );
}