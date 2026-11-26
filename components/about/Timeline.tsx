import {
  Search,
  ClipboardList,
  PenTool,
  Code2,
  Rocket,
  TrendingUp,
} from "lucide-react";

const timeline = [
  {
    icon: Search,
    title: "Discover",
    description:
      "Understanding your business, goals and challenges.",
  },
  {
    icon: ClipboardList,
    title: "Strategy",
    description:
      "Planning the right technology roadmap for success.",
  },
  {
    icon: PenTool,
    title: "Design",
    description:
      "Creating intuitive UI/UX and scalable architecture.",
  },
  {
    icon: Code2,
    title: "Develop",
    description:
      "Building secure, reliable and high-performance solutions.",
  },
  {
    icon: Rocket,
    title: "Launch",
    description:
      "Deploying smoothly with testing and quality assurance.",
  },
  {
    icon: TrendingUp,
    title: "Grow",
    description:
      "Continuous support, optimization and future improvements.",
  },
];

export default function Timeline() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-100/40 blur-[150px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            OUR PROCESS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            A Better Way To
            <span className="text-[#2563EB]"> Build Technology</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Every successful project follows a structured approach that keeps
            your business goals at the center of everything we do.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-20">

          {/* Desktop Line */}

          <div className="absolute left-0 right-0 top-12 hidden h-[2px] bg-blue-100 lg:block" />

          <div className="grid gap-10 lg:grid-cols-6">

            {timeline.map((step, index) => {

              const Icon = step.icon;

              return (

                <div
                  key={step.title}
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
                      border-4
                      border-white
                      bg-gradient-to-br
                      from-[#2563EB]
                      to-[#0D1B5E]
                      shadow-xl
                    "
                  >

                    <Icon className="h-10 w-10 text-white" />

                  </div>

                  {/* Step */}

                  <div className="mt-6">

                    <span className="text-sm font-black text-[#2563EB]">
                      STEP {index + 1}
                    </span>

                    <h3 className="mt-2 text-xl font-bold text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      {step.description}
                    </p>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
}