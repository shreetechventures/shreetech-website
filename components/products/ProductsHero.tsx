import Link from "next/link";
import {
  ArrowRight,
  Package2,
  Sparkles,
  ShieldCheck,
  Rocket,
  Cpu,
} from "lucide-react";

const highlights = [
  "Business Products",
  "Cloud Based",
  "AI Ready",
  "Made In India",
];

export default function ProductsHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FBFF] to-white">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute -left-48 -top-48 h-[600px] w-[600px] rounded-full bg-blue-100/60 blur-[180px]" />

        <div className="absolute right-[-220px] top-20 h-[520px] w-[520px] rounded-full bg-sky-100/70 blur-[180px]" />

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
                SHREE TECH PRODUCTS
              </span>

            </div>

            <h1 className="mt-8 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">

              Products Built

              <br />

              For Modern

              <br />

              <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">
                Businesses.
              </span>

            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">

              Discover business products developed by Shree Tech to
              simplify operations, improve productivity and accelerate
              digital growth. Every product is designed with scalability,
              security and business value in mind.

            </p>

            {/* CTA */}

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
                Request Demo

                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>

              <Link
                href="/services"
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
                Explore Services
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

            <div className="absolute inset-0 rounded-full bg-blue-100 blur-[130px] opacity-70" />

            <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-2xl">

              <div className="flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] shadow-xl">

                <Package2 className="h-14 w-14 text-white" />

              </div>

              <h2 className="mt-8 text-3xl font-black text-slate-900">
                Business Solutions Platform
              </h2>

              <p className="mt-5 leading-8 text-slate-600">

                Our products help businesses manage
                employees, customers, online presence,
                reviews and growth through one
                modern technology ecosystem.

              </p>

              <div className="mt-10 space-y-5">

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <ShieldCheck className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Enterprise Security
                    </h3>

                    <p className="text-sm text-slate-500">
                      Reliable & secure architecture
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Rocket className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      Ready To Scale
                    </h3>

                    <p className="text-sm text-slate-500">
                      Built for startups & enterprises
                    </p>

                  </div>

                </div>

                <div className="flex items-center gap-5 rounded-2xl border border-slate-200 p-5">

                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50">

                    <Cpu className="h-7 w-7 text-[#2563EB]" />

                  </div>

                  <div>

                    <h3 className="font-bold text-slate-900">
                      AI Ready
                    </h3>

                    <p className="text-sm text-slate-500">
                      Future-proof intelligent platform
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