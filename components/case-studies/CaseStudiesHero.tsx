import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  Rocket,
  CheckCircle2,
  Sparkles,
  BarChart3,
  Building2,
} from "lucide-react";

const stats = [
  {
    icon: Building2,
    value: "4+",
    label: "Business Platforms",
  },
  {
    icon: BriefcaseBusiness,
    value: "100%",
    label: "Custom Solutions",
  },
  {
    icon: Rocket,
    value: "Modern",
    label: "Technology Stack",
  },
];

export default function CaseStudiesHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FBFF] to-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-56 -top-56 h-[650px] w-[650px] rounded-full bg-blue-100/70 blur-[180px]" />

        <div className="absolute -right-56 top-20 h-[650px] w-[650px] rounded-full bg-sky-100/70 blur-[180px]" />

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

          {/* Left */}

          <div>

            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-5 py-2">

              <Sparkles className="mr-3 h-4 w-4 text-[#2563EB]" />

              <span className="text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
                CASE STUDIES
              </span>

            </div>

            <h1 className="mt-8 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">

              Real Business

              <br />

              Challenges.

              <br />

              <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">

                Real Technology

              </span>

              <br />

              Solutions.

            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">

              Discover how Shree Tech transforms business
              challenges into scalable digital solutions.
              Explore our flagship products, technologies,
              implementation approach and the value they
              deliver to organizations.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="#featured-case-studies"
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
                Explore Case Studies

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
                Discuss Your Project
              </Link>

            </div>

            {/* Trust */}

            <div className="mt-10 flex items-center gap-4">

              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50">

                <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />

              </div>

              <p className="text-sm leading-7 text-slate-600">

                Every solution is designed with business objectives,
                scalability and long-term success in mind.

              </p>

            </div>

          </div>

          {/* Right */}

          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-blue-100 blur-[150px]" />

            <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-2xl">

              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E]">

                <BarChart3 className="h-12 w-12 text-white" />

              </div>

              <h2 className="mt-8 text-3xl font-black text-slate-900">

                Proven Business Solutions

              </h2>

              <p className="mt-5 leading-8 text-slate-600">

                From digital business platforms to enterprise
                software, our case studies showcase how
                technology creates measurable business value.

              </p>

              {/* Stats */}

              <div className="mt-10 space-y-5">

                {stats.map((stat) => {

                  const Icon = stat.icon;

                  return (

                    <div
                      key={stat.label}
                      className="flex items-center justify-between rounded-2xl border border-slate-200 p-5"
                    >

                      <div className="flex items-center gap-4">

                        <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                          <Icon className="h-7 w-7 text-[#2563EB]" />

                        </div>

                        <div>

                          <h3 className="font-bold text-slate-900">

                            {stat.label}

                          </h3>

                        </div>

                      </div>

                      <span className="text-3xl font-black text-[#2563EB]">

                        {stat.value}

                      </span>

                    </div>

                  );

                })}

              </div>

              {/* Bottom Card */}

              <div className="mt-10 rounded-2xl bg-blue-50 p-6">

                <h3 className="text-lg font-bold text-slate-900">

                  Our Focus

                </h3>

                <p className="mt-3 leading-7 text-slate-600">

                  Delivering scalable, secure and user-friendly
                  digital products that help businesses improve
                  productivity, customer engagement and growth.

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}