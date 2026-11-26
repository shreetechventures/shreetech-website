import {
  Search,
  ClipboardCheck,
  Palette,
  Code2,
  ShieldCheck,
  Rocket,
  LifeBuoy,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discovery",
    icon: Search,
    description:
      "We begin by understanding your business, goals, users and operational challenges before writing a single line of code.",
  },
  {
    number: "02",
    title: "Planning",
    icon: ClipboardCheck,
    description:
      "Project requirements are converted into a structured roadmap with timelines, milestones and technical architecture.",
  },
  {
    number: "03",
    title: "UI / UX Design",
    icon: Palette,
    description:
      "Modern interfaces are designed with usability, accessibility and business conversion in mind.",
  },
  {
    number: "04",
    title: "Development",
    icon: Code2,
    description:
      "Our engineering team builds scalable applications using modern frameworks, clean architecture and secure coding practices.",
  },
  {
    number: "05",
    title: "Testing",
    icon: ShieldCheck,
    description:
      "Every feature is tested for functionality, security, responsiveness and performance before release.",
  },
  {
    number: "06",
    title: "Deployment",
    icon: Rocket,
    description:
      "Applications are deployed to secure cloud infrastructure with monitoring, backups and production optimization.",
  },
  {
    number: "07",
    title: "Support & Growth",
    icon: LifeBuoy,
    description:
      "After launch, we continue improving the product through updates, maintenance and ongoing enhancements.",
  },
];

export default function DevelopmentJourney() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      <div className="absolute -left-60 top-0 h-[600px] w-[600px] rounded-full bg-blue-100/40 blur-[200px]" />
      <div className="absolute -right-60 bottom-0 h-[600px] w-[600px] rounded-full bg-sky-100/40 blur-[200px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            DEVELOPMENT PROCESS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            From
            <span className="text-[#2563EB]"> Idea To Deployment</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every successful product follows a structured development
            process focused on quality, scalability and long-term
            business value.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-20">

          <div className="absolute left-8 top-0 hidden h-full w-1 rounded-full bg-blue-100 lg:block" />

          <div className="space-y-10">

            {steps.map((step) => {

              const Icon = step.icon;

              return (

                <div
                  key={step.number}
                  className="relative flex flex-col gap-6 rounded-[32px] border border-slate-200 bg-white p-8 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:flex-row lg:items-center"
                >

                  {/* Step */}

                  <div className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] text-white shadow-xl">

                    <Icon className="h-8 w-8" />

                  </div>

                  {/* Number */}

                  <div className="min-w-[90px]">

                    <span className="text-sm font-bold uppercase tracking-[0.3em] text-[#2563EB]">
                      Step {step.number}
                    </span>

                  </div>

                  {/* Content */}

                  <div className="flex-1">

                    <h3 className="text-2xl font-black text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-3 leading-8 text-slate-600">
                      {step.description}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-center text-white shadow-2xl">

          <h3 className="text-2xl sm:text-4xl font-black">

            Built With Quality At Every Step

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">

            From understanding business requirements to post-launch
            support, every phase is carefully executed to ensure
            reliability, performance and long-term success.

          </p>

        </div>

      </div>

    </section>
  );
}