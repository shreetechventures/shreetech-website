import {
  GraduationCap,
  Lightbulb,
  Rocket,
  Users,
  ShieldCheck,
  Laptop,
} from "lucide-react";

const reasons = [
  {
    icon: GraduationCap,
    title: "Continuous Learning",
    description:
      "Work with modern technologies, AI, cloud platforms and real-world software projects that accelerate your professional growth.",
  },
  {
    icon: Rocket,
    title: "Build Real Products",
    description:
      "Contribute to live business products including HRMS, CRM, Smart Digital Business Cards and AI-powered solutions.",
  },
  {
    icon: Lightbulb,
    title: "Innovation First",
    description:
      "We encourage new ideas, creative thinking and solving business problems through technology.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    description:
      "Work alongside passionate developers, designers and business professionals who believe in teamwork.",
  },
  {
    icon: Laptop,
    title: "Latest Technologies",
    description:
      "Gain hands-on experience with Next.js, React, Node.js, PostgreSQL, Supabase, AI and modern cloud infrastructure.",
  },
  {
    icon: ShieldCheck,
    title: "Long-Term Career Growth",
    description:
      "We invest in our people by providing mentorship, challenging projects and opportunities to take ownership.",
  },
];

export default function WhyJoinUs() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute -left-52 top-10 h-[500px] w-[500px] rounded-full bg-blue-100/40 blur-[180px]" />

      <div className="absolute -right-52 bottom-0 h-[500px] w-[500px] rounded-full bg-sky-100/40 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            WHY JOIN US
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Grow With A Team That
            <span className="text-[#2563EB]"> Builds The Future</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            At Shree Tech, you&apos;ll do more than complete tasks.
            You&apos;ll solve real business challenges, build innovative
            products and develop skills that shape your career.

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

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-white shadow-2xl">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <div>

              <h3 className="text-2xl sm:text-4xl font-black">

                More Than A Job

              </h3>

              <p className="mt-6 text-lg leading-8 text-blue-100">

                We believe great careers are built through learning,
                ownership, innovation and meaningful work.
                Every team member has the opportunity to make a real impact.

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
                  Growth
                </h4>

                <p className="mt-2 text-blue-100">
                  Career Opportunities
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

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}