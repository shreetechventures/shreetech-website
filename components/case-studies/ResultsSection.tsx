import {
  TrendingUp,
  Clock3,
  Users,
  ShieldCheck,
  Workflow,
  BrainCircuit,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const results = [
  {
    icon: TrendingUp,
    title: "Business Growth",
    description:
      "Digital platforms that help businesses improve customer engagement, generate leads and accelerate growth.",
  },
  {
    icon: Workflow,
    title: "Process Automation",
    description:
      "Automating repetitive tasks to improve efficiency, reduce manual effort and increase productivity.",
  },
  {
    icon: Clock3,
    title: "Time Saving",
    description:
      "Centralized systems reduce administrative work and allow teams to focus on business priorities.",
  },
  {
    icon: Users,
    title: "Better Customer Experience",
    description:
      "Modern interfaces and streamlined workflows create faster and more engaging customer interactions.",
  },
  {
    icon: BrainCircuit,
    title: "AI-Powered Solutions",
    description:
      "Artificial Intelligence helps businesses generate content, automate workflows and improve decision-making.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description:
      "Every solution is designed with scalability, security and long-term business sustainability in mind.",
  },
];

const highlights = [
  "Modern Cloud Architecture",
  "Scalable Business Solutions",
  "AI Driven Automation",
  "Enterprise Security",
];

export default function ResultsSection() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute -left-56 top-0 h-[600px] w-[600px] rounded-full bg-blue-100/40 blur-[200px]" />

      <div className="absolute -right-56 bottom-0 h-[600px] w-[600px] rounded-full bg-sky-100/40 blur-[200px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            BUSINESS RESULTS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Technology That
            <span className="text-[#2563EB]"> Creates Impact</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Our goal isn&apos;t just delivering software.
            We build technology that helps businesses improve
            operations, enhance customer experiences and prepare
            for long-term growth.

          </p>

        </div>

        {/* Results */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {results.map((item) => {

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
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-2xl
                "
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0D1B5E]">

                  <Icon className="h-8 w-8 text-white" />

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

        <div className="mt-24 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-white shadow-2xl">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <div>

              <h3 className="text-2xl sm:text-4xl font-black">

                Every Project Is Built For Long-Term Success

              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">

                We combine modern technology, business understanding
                and scalable architecture to deliver solutions that
                continue creating value long after deployment.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-5">

              {highlights.map((item) => (

                <div
                  key={item}
                  className="rounded-2xl bg-white/10 p-5 backdrop-blur"
                >

                  <div className="flex items-start gap-3">

                    <CheckCircle2 className="mt-1 h-5 w-5 text-green-300" />

                    <span className="font-semibold text-white">

                      {item}

                    </span>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Final Statement */}

        <div className="mt-20 text-center">

          <ArrowUpRight className="mx-auto h-12 w-12 text-[#2563EB]" />

          <h3 className="mt-6 text-3xl font-black text-slate-900">

            Turning Business Challenges Into Digital Opportunities

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

            Every solution we build is focused on helping organizations
            work smarter, grow faster and embrace digital transformation
            with confidence.

          </p>

        </div>

      </div>

    </section>
  );
}