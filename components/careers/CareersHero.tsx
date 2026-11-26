import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Sparkles,
  Users,
  Rocket,
  HeartHandshake,
  Laptop,
} from "lucide-react";

const highlights = [
  "Growth Opportunities",
  "Real Product Development",
  "Latest Technologies",
  "Collaborative Culture",
];

export default function CareersHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FBFF] to-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-52 -top-52 h-[650px] w-[650px] rounded-full bg-blue-100/70 blur-[180px]" />

        <div className="absolute right-[-250px] top-20 h-[550px] w-[550px] rounded-full bg-sky-100/70 blur-[180px]" />

        <div
          className="
            absolute
            inset-0
            opacity-[0.04]
            [background-image:radial-gradient(#2563EB_1px,transparent_1px)]
            [background-size:30px_30px]
          "
        />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">

        <div className="grid items-center gap-20 lg:grid-cols-[1.05fr_0.95fr]">

          {/* LEFT */}

          <div>

            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-5 py-2">

              <Sparkles className="mr-3 h-4 w-4 text-[#2563EB]" />

              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
                CAREERS AT SHREE TECH
              </span>

            </div>

            <h1 className="mt-8 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">

              Build Your Career

              <br />

              While Building

              <br />

              <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">

                Amazing Products

              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">

              Join a team passionate about creating modern software,
              AI-powered products and business solutions that make a
              real impact. Grow your career while solving meaningful
              challenges with cutting-edge technology.

            </p>

            {/* CTA */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="#open-positions"
                className="
                  inline-flex
                  h-14
                  items-center
                  rounded-xl
                  bg-[#0D1B5E]
                  px-8
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#17367F]
                "
              >
                View Open Positions

                <ArrowRight className="ml-3 h-5 w-5" />

              </Link>

              <Link
                href="/contact"
                className="
                  inline-flex
                  h-14
                  items-center
                  rounded-xl
                  border
                  border-blue-200
                  bg-white
                  px-8
                  font-semibold
                  text-[#2563EB]
                  transition
                  hover:bg-blue-50
                "
              >
                Contact HR
              </Link>

            </div>

            {/* Highlights */}

            <div className="mt-12 flex flex-wrap gap-3">

              {highlights.map((item) => (

                <span
                  key={item}
                  className="
                    rounded-full
                    border
                    border-blue-100
                    bg-white
                    px-5
                    py-2
                    text-sm
                    font-semibold
                    text-slate-700
                    shadow-sm
                  "
                >
                  {item}
                </span>

              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-blue-100 blur-[150px] opacity-70" />

            <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-2xl">

              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] shadow-xl">

                <Briefcase className="h-14 w-14 text-white" />

              </div>

              <h2 className="mt-8 text-3xl font-black text-slate-900">

                Why Join Shree Tech?

              </h2>

              <p className="mt-5 leading-8 text-slate-600">

                We&apos;re building innovative software products and
                digital solutions that help businesses grow.
                Our team values creativity, learning, ownership
                and collaboration.

              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Rocket className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Career Growth
                    </h3>

                    <p className="text-sm text-slate-500">
                      Learn continuously and grow with exciting projects.
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Laptop className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Modern Technology
                    </h3>

                    <p className="text-sm text-slate-500">
                      Work with AI, Cloud, Next.js and modern development tools.
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <HeartHandshake className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Supportive Team
                    </h3>

                    <p className="text-sm text-slate-500">
                      A collaborative environment where everyone contributes and grows.
                    </p>

                  </div>

                </div>

              </div>

              {/* Bottom */}

              <div className="mt-10 rounded-2xl bg-blue-50 p-6">

                <div className="flex items-center gap-4">

                  <Users className="h-10 w-10 text-[#2563EB]" />

                  <div>

                    <h3 className="font-bold text-slate-900">
                      We Are Growing
                    </h3>

                    <p className="text-sm text-slate-600">
                      Join us and help shape the future of business technology.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}