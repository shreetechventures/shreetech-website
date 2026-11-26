import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const process = [
  {
    step: "01",
    title: "Discover",
    icon: Search,
    description:
      "We understand your business, goals, challenges and project requirements.",
  },
  {
    step: "02",
    title: "Plan",
    icon: ClipboardList,
    description:
      "We create a roadmap with timelines, technology choices and milestones.",
  },
  {
    step: "03",
    title: "Design",
    icon: PenTool,
    description:
      "Our team designs intuitive interfaces and scalable solution architecture.",
  },
  {
    step: "04",
    title: "Develop",
    icon: Code2,
    description:
      "Using modern technologies, we build secure and high-performance solutions.",
  },
  {
    step: "05",
    title: "Test",
    icon: ShieldCheck,
    description:
      "Every feature is thoroughly tested to ensure quality, performance and security.",
  },
  {
    step: "06",
    title: "Launch",
    icon: Rocket,
    description:
      "We deploy your solution and continue supporting your long-term growth.",
  },
];

export default function Process() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-[160px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            OUR PROCESS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            From Idea To
            <span className="text-[#2563EB]"> Successful Launch</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every project follows a structured process that keeps your
            business objectives at the center of every decision.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-20">

          {/* Desktop Connection Line */}

          <div className="absolute left-0 right-0 top-12 hidden h-[2px] bg-blue-100 lg:block" />

          <div className="grid gap-12 lg:grid-cols-6">

            {process.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.step}
                  className="relative text-center"
                >

                  {/* Circle */}

                  <div
                    className="
                      relative
                      z-10
                      mx-auto
                      flex
                      h-24
                      w-24
                      items-center
                      justify-center
                      rounded-full
                      border-[6px]
                      border-white
                      bg-gradient-to-br
                      from-[#2563EB]
                      to-[#0D1B5E]
                      shadow-xl
                      transition-all
                      duration-300
                      hover:scale-105
                    "
                  >

                    <Icon className="h-10 w-10 text-white" />

                  </div>

                  {/* Step */}

                  <div className="mt-6">

                    <span className="text-sm font-black text-[#2563EB]">
                      STEP {item.step}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {item.description}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom Note */}

        <div className="mt-20 rounded-3xl border border-blue-100 bg-white p-8 shadow-sm">

          <div className="flex flex-col items-center text-center lg:flex-row lg:text-left">

            <div
              className="
                flex
                h-16
                w-16
                items-center
                justify-center
                rounded-2xl
                bg-blue-50
              "
            >

              <Rocket className="h-8 w-8 text-[#2563EB]" />

            </div>

            <div className="mt-6 lg:ml-6 lg:mt-0">

              <h3 className="text-2xl font-bold text-slate-900">
                Every Project Is Built For Long-Term Success
              </h3>

              <p className="mt-3 max-w-3xl leading-8 text-slate-600">
                Our work doesn&apos;t stop after deployment. We provide continuous
                improvements, support, maintenance and strategic guidance to
                help your business keep growing.
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}