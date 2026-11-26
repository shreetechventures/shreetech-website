import {
  Search,
  ClipboardList,
  PencilRuler,
  Code2,
  ShieldCheck,
  Rocket,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Discover",
    description:
      "We understand your business, goals, challenges and opportunities before proposing any solution.",
  },
  {
    icon: ClipboardList,
    number: "02",
    title: "Plan",
    description:
      "We prepare the project architecture, timeline, technology stack and implementation roadmap.",
  },
  {
    icon: PencilRuler,
    number: "03",
    title: "Design",
    description:
      "Our team designs intuitive user experiences and modern interfaces focused on usability.",
  },
  {
    icon: Code2,
    number: "04",
    title: "Develop",
    description:
      "We build scalable, secure and high-performance software using modern technologies.",
  },
  {
    icon: ShieldCheck,
    number: "05",
    title: "Test",
    description:
      "Every module is tested for quality, security, responsiveness and real-world performance.",
  },
  {
    icon: Rocket,
    number: "06",
    title: "Launch & Support",
    description:
      "After deployment we continue providing maintenance, improvements and long-term support.",
  },
];

export default function DevelopmentProcess() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute left-[-200px] top-20 h-[450px] w-[450px] rounded-full bg-blue-100/40 blur-[150px]" />

      <div className="absolute right-[-200px] bottom-0 h-[450px] w-[450px] rounded-full bg-sky-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            DEVELOPMENT PROCESS
          </span>

          <h2 className="mt-6 text-3xl sm:text-5xl font-black text-slate-900">

            From Idea

            <span className="text-[#2563EB]"> To Reality</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            We follow a transparent and structured development
            process that ensures quality, timely delivery and
            long-term business success.

          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-24">

          {/* Center Line */}

          <div className="absolute left-1/2 hidden h-full w-1 -translate-x-1/2 rounded-full bg-blue-100 xl:block" />

          <div className="space-y-12">

            {steps.map((step, index) => {

              const Icon = step.icon;

              const reverse = index % 2 === 1;

              return (

                <div
                  key={step.number}
                  className={`grid items-center gap-10 xl:grid-cols-2 ${
                    reverse ? "xl:[&>*:first-child]:order-2" : ""
                  }`}
                >

                  {/* Card */}

                  <div
                    className="
                      rounded-[32px]
                      border
                      border-slate-200
                      bg-white
                      p-8
                      shadow-lg
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:shadow-2xl
                    "
                  >

                    <span className="text-sm font-bold tracking-[0.3em] text-[#2563EB]">
                      STEP {step.number}
                    </span>

                    <h3 className="mt-3 text-3xl font-black text-slate-900">
                      {step.title}
                    </h3>

                    <p className="mt-5 leading-8 text-slate-600">
                      {step.description}
                    </p>

                  </div>

                  {/* Circle */}

                  <div className="flex justify-center">

                    <div className="relative">

                      <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-2xl" />

                      <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] shadow-2xl">

                        <Icon className="h-12 w-12 text-white" />

                      </div>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom Banner */}

        <div className="mt-24 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-center text-white shadow-2xl">

          <Rocket className="mx-auto h-14 w-14" />

          <h3 className="mt-6 text-2xl sm:text-4xl font-black">

            Every Great Product Starts With One Conversation

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">

            Whether you&apos;re building a website,
            HRMS, CRM, AI solution or a custom platform,
            our proven development process ensures
            your project is delivered with quality,
            transparency and long-term support.

          </p>

        </div>

      </div>

    </section>
  );
}