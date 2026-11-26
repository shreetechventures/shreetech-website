import {
  BadgeCheck,
  BrainCircuit,
  Headset,
  Layers3,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const reasons = [
  {
    icon: Layers3,
    title: "One Connected Ecosystem",
    description:
      "Our products work together to create a complete digital business ecosystem instead of isolated software.",
  },
  {
    icon: BrainCircuit,
    title: "Built With AI In Mind",
    description:
      "Every product is designed to support AI-powered automation and future intelligent workflows.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Grade Security",
    description:
      "Security, privacy and reliability are built into every product from day one.",
  },
  {
    icon: TrendingUp,
    title: "Designed For Growth",
    description:
      "Whether you're a startup or an enterprise, our products scale as your business grows.",
  },
  {
    icon: Headset,
    title: "Local Support",
    description:
      "Receive quick assistance from our experienced team whenever you need guidance or technical support.",
  },
  {
    icon: BadgeCheck,
    title: "Made For Indian Businesses",
    description:
      "Our products are developed around the real challenges faced by Indian businesses and professionals.",
  },
];

export default function WhyOurProducts() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[150px]" />

        <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[150px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            WHY OUR PRODUCTS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            More Than Software.

            <span className="text-[#2563EB]"> A Growth Platform.</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Every product is built to solve real business
            problems, simplify operations and help
            organizations grow faster with technology.

          </p>

        </div>

        {/* Cards */}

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
                      group-hover:text-white
                    "
                  />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 leading-8 text-slate-600">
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

                Built Today.

                <br />

                Ready For Tomorrow.

              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">

                Our product roadmap continuously evolves
                with AI, automation, analytics and modern
                cloud technologies to keep your business
                ahead of the competition.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h3 className="text-2xl sm:text-4xl font-black">
                  Cloud
                </h3>

                <p className="mt-2 text-blue-100">
                  SaaS Platform
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h3 className="text-2xl sm:text-4xl font-black">
                  AI
                </h3>

                <p className="mt-2 text-blue-100">
                  Future Ready
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h3 className="text-2xl sm:text-4xl font-black">
                  Secure
                </h3>

                <p className="mt-2 text-blue-100">
                  Enterprise Grade
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 text-center backdrop-blur">

                <h3 className="text-2xl sm:text-4xl font-black">
                  24×7
                </h3>

                <p className="mt-2 text-blue-100">
                  Customer Support
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}