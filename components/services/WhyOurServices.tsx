import {
  BadgeCheck,
  BrainCircuit,
  Clock3,
  Headset,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const reasons = [
  {
    icon: BadgeCheck,
    title: "Business-Driven Solutions",
    description:
      "We understand your business objectives first, then build technology that supports measurable growth.",
  },
  {
    icon: BrainCircuit,
    title: "Innovation & AI",
    description:
      "We leverage AI, automation and modern development practices to deliver future-ready solutions.",
  },
  {
    icon: Clock3,
    title: "On-Time Delivery",
    description:
      "Structured planning and agile development ensure projects are delivered efficiently without compromising quality.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Scalable",
    description:
      "Our applications are designed with security, performance and scalability at their core.",
  },
  {
    icon: Headset,
    title: "Long-Term Support",
    description:
      "From deployment to maintenance, our team continues supporting your business long after launch.",
  },
  {
    icon: TrendingUp,
    title: "Growth Partnership",
    description:
      "We don't just complete projects—we become your long-term technology partner focused on business success.",
  },
];

export default function WhyOurServices() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-20 h-[420px] w-[420px] rounded-full bg-blue-50 blur-[150px]" />

        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-50 blur-[150px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            WHY CHOOSE SHREE TECH
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Technology That Creates
            <span className="text-[#2563EB]"> Business Value</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We combine business understanding, technical expertise and
            long-term support to deliver solutions that make a measurable
            difference.
          </p>

        </div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {reasons.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="
                  group
                  rounded-[30px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-2xl
                "
              >

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    transition-all
                    duration-300
                    group-hover:bg-[#2563EB]
                  "
                >

                  <Icon
                    className="
                      h-8
                      w-8
                      text-[#2563EB]
                      transition-all
                      duration-300
                      group-hover:text-white"
                    />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {item.title}                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {item.description}
                </p>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-white shadow-2xl">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <div>

              <h3 className="text-2xl sm:text-4xl font-black">

                Your Success Is Our Priority

              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">

                Every website, software application,
                AI solution and marketing strategy
                we build is focused on helping your
                business grow faster and operate smarter.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h4 className="text-4xl font-black">
                  100%
                </h4>

                <p className="mt-2 text-blue-100">
                  Client Focus
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h4 className="text-4xl font-black">
                  Modern
                </h4>

                <p className="mt-2 text-blue-100">
                  Technology Stack
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h4 className="text-4xl font-black">
                  Secure
                </h4>

                <p className="mt-2 text-blue-100">
                  Development
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h4 className="text-4xl font-black">
                  Long-Term
                </h4>

                <p className="mt-2 text-blue-100">
                  Partnership
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}