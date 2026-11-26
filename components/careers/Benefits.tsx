import {
  BookOpen,
  Laptop,
  BrainCircuit,
  Users,
  Trophy,
  Clock3,
  ArrowUpRight,
  HeartHandshake,
} from "lucide-react";

const benefits = [
  {
    icon: BookOpen,
    title: "Continuous Learning",
    description:
      "Learn modern technologies, software architecture, AI and business product development through real projects.",
  },
  {
    icon: Laptop,
    title: "Latest Technologies",
    description:
      "Work with Next.js, React, Node.js, PostgreSQL, Supabase, AI and modern cloud infrastructure.",
  },
  {
    icon: BrainCircuit,
    title: "Innovation Culture",
    description:
      "We encourage new ideas, experimentation and solving real business challenges with technology.",
  },
  {
    icon: Users,
    title: "Collaborative Team",
    description:
      "Work alongside passionate developers, designers and business professionals in a supportive environment.",
  },
  {
    icon: Trophy,
    title: "Real Product Experience",
    description:
      "Build products like HRMS, CRM, Smart Digital Business Cards and AI-powered business solutions.",
  },
  {
    icon: ArrowUpRight,
    title: "Career Growth",
    description:
      "Take ownership, build leadership skills and grow with a company that's continuously expanding.",
  },
  {
    icon: Clock3,
    title: "Work-Life Balance",
    description:
      "We value productivity, planning and maintaining a healthy balance between work and personal life.",
  },
  {
    icon: HeartHandshake,
    title: "Supportive Environment",
    description:
      "Everyone is encouraged to learn, ask questions and help each other succeed.",
  },
];

export default function Benefits() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute -left-56 top-10 h-[520px] w-[520px] rounded-full bg-blue-100/40 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[520px] w-[520px] rounded-full bg-sky-100/40 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            EMPLOYEE BENEFITS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Why You&apos;ll Love

            <span className="text-[#2563EB]"> Working Here</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            We&apos;re building more than software.
            We&apos;re building an environment where talented people
            can learn, innovate and create products that make
            a real difference.

          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {benefits.map((benefit) => {

            const Icon = benefit.icon;

            return (

              <div
                key={benefit.title}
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

                <h3 className="mt-8 text-xl font-bold text-slate-900">

                  {benefit.title}

                </h3>

                <p className="mt-4 leading-7 text-slate-600">

                  {benefit.description}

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

                Grow Together With Us

              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">

                Whether you&apos;re starting your career or looking
                for your next challenge, Shree Tech provides
                opportunities to learn, innovate and build
                products used by real businesses.

              </p>

            </div>

            <div className="grid grid-cols-2 gap-6">

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <h4 className="text-3xl font-black">
                  AI
                </h4>

                <p className="mt-2 text-blue-100">
                  Modern Technologies
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <h4 className="text-3xl font-black">
                  Live
                </h4>

                <p className="mt-2 text-blue-100">
                  Business Products
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <h4 className="text-3xl font-black">
                  Team
                </h4>

                <p className="mt-2 text-blue-100">
                  Collaborative Culture
                </p>

              </div>

              <div className="rounded-2xl bg-white/10 p-6 backdrop-blur">

                <h4 className="text-3xl font-black">
                  Growth
                </h4>

                <p className="mt-2 text-blue-100">
                  Career Development
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}