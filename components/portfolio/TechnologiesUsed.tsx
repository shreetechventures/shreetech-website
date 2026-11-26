import {
  Globe,
  Database,
  Server,
  Smartphone,
  BrainCircuit,
  Cloud,
  ShieldCheck,
  Layers3,
} from "lucide-react";

const categories = [
  {
    icon: Globe,
    title: "Frontend",
    color: "from-blue-500 to-blue-700",
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Shadcn UI",
    ],
  },
  {
    icon: Server,
    title: "Backend",
    color: "from-indigo-500 to-blue-700",
    tech: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Socket.io",
    ],
  },
  {
    icon: Database,
    title: "Database",
    color: "from-sky-500 to-blue-700",
    tech: [
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "Redis",
    ],
  },
  {
    icon: BrainCircuit,
    title: "Artificial Intelligence",
    color: "from-violet-500 to-indigo-700",
    tech: [
      "Gemini AI",
      "Prompt Engineering",
      "Automation",
      "AI APIs",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile",
    color: "from-cyan-500 to-blue-700",
    tech: [
      "Android",
      "React Native",
      "QR Code",
      "NFC",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    color: "from-slate-700 to-blue-900",
    tech: [
      "Docker",
      "GitHub",
      "Linux VPS",
      "Cloud Hosting",
    ],
  },
];

export default function TechnologiesUsed() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[150px]" />

      <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            TECHNOLOGY STACK
          </span>

          <h2 className="mt-6 text-3xl sm:text-5xl font-black text-slate-900">

            Modern Technologies

            <span className="text-[#2563EB]"> We Build With</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Every solution is powered by modern,
            scalable and enterprise-ready technologies
            that ensure long-term reliability.

          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {categories.map((category) => {

            const Icon = category.icon;

            return (

              <div
                key={category.title}
                className="
                  group
                  rounded-[32px]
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

                {/* Icon */}

                <div
                  className={`flex h-18 w-18 items-center justify-center rounded-3xl bg-gradient-to-br ${category.color}`}
                >

                  <Icon className="h-9 w-9 text-white" />

                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-black text-slate-900">

                  {category.title}

                </h3>

                {/* Technologies */}

                <div className="mt-8 flex flex-wrap gap-3">

                  {category.tech.map((tech) => (

                    <span
                      key={tech}
                      className="
                        rounded-full
                        border
                        border-slate-200
                        bg-slate-50
                        px-4
                        py-2
                        text-sm
                        font-semibold
                        text-slate-700
                      "
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-white shadow-2xl">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <div>

              <ShieldCheck className="h-14 w-14" />

              <h3 className="mt-6 text-2xl sm:text-4xl font-black">

                Enterprise-Ready Architecture

              </h3>

              <p className="mt-5 text-lg leading-8 text-blue-100">

                Every product is designed with
                performance, scalability, security
                and maintainability as first-class priorities.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <Layers3 className="h-10 w-10" />

                <h4 className="mt-4 font-bold">
                  Scalable
                </h4>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <Database className="h-10 w-10" />

                <h4 className="mt-4 font-bold">
                  Reliable
                </h4>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <Cloud className="h-10 w-10" />

                <h4 className="mt-4 font-bold">
                  Cloud Native
                </h4>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <BrainCircuit className="h-10 w-10" />

                <h4 className="mt-4 font-bold">
                  AI Powered
                </h4>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}