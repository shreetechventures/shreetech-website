import Link from "next/link";
import {
  ArrowRight,
  FolderKanban,
  Rocket,
  Sparkles,
  Code2,
  ShieldCheck,
} from "lucide-react";

const highlights = [
  "Live Products",
  "Real Business Solutions",
  "Modern Technologies",
  "Built for Growth",
];

export default function PortfolioHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FBFF] to-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-blue-100/60 blur-[180px]" />

        <div className="absolute right-[-220px] top-24 h-[520px] w-[520px] rounded-full bg-sky-100/70 blur-[180px]" />

        <div
          className="
            absolute
            inset-0
            opacity-[0.04]
            [background-image:radial-gradient(#2563EB_1px,transparent_1px)]
            [background-size:28px_28px]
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
                OUR PORTFOLIO
              </span>

            </div>

            <h1 className="mt-8 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">

              Real Products.

              <br />

              Real Results.

              <br />

              <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">
                Real Business Impact.
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">

              Explore the products, platforms and business
              solutions developed by Shree Tech.
              Every project reflects our commitment to
              innovation, quality and measurable business growth.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/contact"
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

                Start Your Project

                <ArrowRight className="ml-3 h-5 w-5" />

              </Link>

              <Link
                href="/products"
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
                Explore Products
              </Link>

            </div>

            {/* Tags */}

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

            <div className="absolute inset-0 rounded-full bg-blue-100 blur-[140px] opacity-70" />

            <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-2xl">

              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] shadow-xl">

                <FolderKanban className="h-14 w-14 text-white" />

              </div>

              <h2 className="mt-8 text-3xl font-black text-slate-900">
                Building Digital Success Stories
              </h2>

              <p className="mt-5 leading-8 text-slate-600">

                From digital business cards and HRMS
                platforms to CRM systems and AI-powered
                products, we develop solutions that solve
                real business challenges.

              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Code2 className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Modern Technology
                    </h3>

                    <p className="text-sm text-slate-500">
                      Next.js • Node.js • AI • Cloud
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <ShieldCheck className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Production Ready
                    </h3>

                    <p className="text-sm text-slate-500">
                      Secure, scalable and business-ready
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Rocket className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Continuous Innovation
                    </h3>

                    <p className="text-sm text-slate-500">
                      AI-powered products & future-ready solutions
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