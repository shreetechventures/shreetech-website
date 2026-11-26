import {
  MonitorSmartphone,
  Database,
  Cloud,
  BrainCircuit,
} from "lucide-react";

const technologies = [
  {
    icon: MonitorSmartphone,
    title: "Frontend",
    color: "from-blue-500 to-blue-700",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    icon: Database,
    title: "Backend",
    color: "from-indigo-500 to-indigo-700",
    items: [
      "Node.js",
      "Express.js",
      "Java",
      "Python",
      "PHP",
      "REST APIs",
    ],
  },
  {
    icon: Database,
    title: "Database",
    color: "from-cyan-500 to-cyan-700",
    items: [
      "PostgreSQL",
      "MongoDB",
      "MySQL",
      "Supabase",
      "Firebase",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    color: "from-sky-500 to-blue-700",
    items: [
      "AWS",
      "Docker",
      "GitHub",
      "CI/CD",
      "Linux",
      "NGINX",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI & Automation",
    color: "from-violet-500 to-indigo-700",
    items: [
      "OpenAI",
      "Gemini",
      "AI Agents",
      "Chatbots",
      "Automation",
      "Prompt Engineering",
    ],
  },
];

export default function Technologies() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-50 blur-[140px]" />

        <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-50 blur-[140px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            TECHNOLOGY STACK
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Modern Technologies
            <span className="text-[#2563EB]"> We Use</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We build scalable, secure and future-ready applications using
            industry-leading technologies trusted by businesses worldwide.
          </p>

        </div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {technologies.map((tech) => {

            const Icon = tech.icon;

            return (

              <div
                key={tech.title}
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

                {/* Header */}

                <div
                  className={`
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-gradient-to-br
                    ${tech.color}
                    shadow-lg
                  `}
                >

                  <Icon className="h-8 w-8 text-white" />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {tech.title}
                </h3>

                {/* Technologies */}

                <div className="mt-8 flex flex-wrap gap-3">

                  {tech.items.map((item) => (

                    <span
                      key={item}
                      className="
                        rounded-full
                        border
                        border-blue-100
                        bg-blue-50
                        px-4
                        py-2
                        text-sm
                        font-medium
                        text-slate-700
                        transition
                        group-hover:border-blue-200
                      "
                    >
                      {item}
                    </span>

                  ))}

                </div>

              </div>

            );

          })}

        </div>

        {/* Bottom Banner */}

        <div className="mt-20 rounded-[32px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-10 text-center text-white shadow-2xl">

          <h3 className="text-3xl font-black">
            Future-Ready Technology Solutions
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            We continuously adopt the latest technologies and best practices
            to ensure your software remains secure, scalable and ready for the future.
          </p>

        </div>

      </div>

    </section>
  );
}