import {
  Code2,
  Database,
  Cloud,
  BrainCircuit,
  Smartphone,
  Globe,
  ShieldCheck,
  GitBranch,
} from "lucide-react";

const categories = [
  {
    title: "Frontend",
    icon: Globe,
    color: "from-[#2563EB] to-[#0D1B5E]",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    icon: Code2,
    color: "from-sky-500 to-blue-700",
    technologies: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT",
      "Socket.IO",
      "Prisma",
    ],
  },
  {
    title: "Database",
    icon: Database,
    color: "from-indigo-500 to-blue-700",
    technologies: [
      "PostgreSQL",
      "Supabase",
      "MongoDB",
      "Redis",
      "SQL",
      "Storage",
    ],
  },
  {
    title: "Artificial Intelligence",
    icon: BrainCircuit,
    color: "from-violet-600 to-indigo-700",
    technologies: [
      "Gemini AI",
      "Prompt Engineering",
      "AI Automation",
      "Image Generation",
      "Content Generation",
      "Analytics",
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: Cloud,
    color: "from-cyan-500 to-blue-600",
    technologies: [
      "Docker",
      "Linux",
      "Nginx",
      "CI/CD",
      "GitHub",
      "Cloud Hosting",
    ],
  },
  {
    title: "Mobile & Security",
    icon: Smartphone,
    color: "from-emerald-500 to-teal-700",
    technologies: [
      "Android",
      "PWA",
      "JWT Security",
      "SSL",
      "Authentication",
      "API Security",
    ],
  },
];

const principles = [
  {
    icon: ShieldCheck,
    title: "Secure Architecture",
    description:
      "Security-first development with authentication, authorization and encrypted communication.",
  },
  {
    icon: GitBranch,
    title: "Scalable Development",
    description:
      "Every solution is built with maintainability and future business growth in mind.",
  },
];

export default function Technologies() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute -left-56 top-0 h-[550px] w-[550px] rounded-full bg-blue-100/40 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[550px] w-[550px] rounded-full bg-sky-100/40 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            TECHNOLOGY STACK
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Built With
            <span className="text-[#2563EB]"> Modern Technologies</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            We use reliable, scalable and industry-standard technologies
            to build secure, high-performance software products that grow
            with your business.

          </p>

        </div>

        {/* Technology Cards */}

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

                <div
                  className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${category.color}`}
                >

                  <Icon className="h-8 w-8 text-white" />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {category.title}
                </h3>

                <div className="mt-6 flex flex-wrap gap-3">

                  {category.technologies.map((tech) => (

                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
                    >
                      {tech}
                    </span>

                  ))}

                </div>

              </div>

            );

          })}

        </div>

        {/* Principles */}

        <div className="mt-24 grid gap-8 lg:grid-cols-2">

          {principles.map((item) => {

            const Icon = item.icon;

            return (

              <div
                key={item.title}
                className="rounded-[32px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-10 text-white shadow-2xl"
              >

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10">

                  <Icon className="h-8 w-8" />

                </div>

                <h3 className="mt-8 text-3xl font-black">

                  {item.title}

                </h3>

                <p className="mt-5 text-lg leading-8 text-blue-100">

                  {item.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}