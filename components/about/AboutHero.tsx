import { ArrowRight, HeartHandshake, Lightbulb, Target } from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Lightbulb,
    title: "Innovation",
  },
  {
    icon: HeartHandshake,
    title: "Partnership",
  },
  {
    icon: Target,
    title: "Results",
  },
];

export default function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-[#F8FBFF] to-white">
      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-48 -top-48 h-[520px] w-[520px] rounded-full bg-blue-100/60 blur-[150px]" />

        <div className="absolute -right-48 top-10 h-[420px] w-[420px] rounded-full bg-sky-100/70 blur-[140px]" />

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
        <div className="grid items-center gap-20 lg:grid-cols-[1.1fr_0.9fr]">
          {/* LEFT */}

          <div>
            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-5 py-2">
              <span className="mr-3 h-2 w-2 rounded-full bg-[#2563EB]" />

              <span className="text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
                OUR STORY
              </span>
            </div>

            <h1 className="mt-8 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">
              Technology Should
              <br />
              Make Business
              <br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">
                Feel Simpler.
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">
              Shree Tech was founded with one belief: businesses shouldn&apos;t
              struggle with technology.
              <br />
              <br />
              We exist to bridge the gap between ambitious business goals and
              practical digital solutions through modern software, automation
              and innovation.
            </p>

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
                Let&apos;s Talk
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
                Our Services
              </Link>
            </div>
          </div>

          {/* RIGHT */}

          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-blue-100 blur-[120px] opacity-60" />

            <div className="relative rounded-[36px] border border-slate-200 bg-white p-10 shadow-2xl">
              <div className="text-center">
                <div
                  className="
                    mx-auto
                    flex
                    h-28
                    w-28
                    items-center
                    justify-center
                    rounded-full
                    bg-gradient-to-br
                    from-[#2563EB]
                    to-[#0D1B5E]
                    text-4xl
                    font-black
                    text-white
                  "
                >
                  ST
                </div>

                <h2 className="mt-6 text-3xl font-black text-slate-900">
                  Building Technology
                </h2>

                <p className="mt-3 text-slate-600 leading-7">
                  Helping businesses grow through innovation, strategy and
                  dependable software solutions.
                </p>
              </div>

              <div className="mt-10 space-y-5">
                {values.map((value) => {
                  const Icon = value.icon;

                  return (
                    <div
                      key={value.title}
                      className="
                        flex
                        items-center
                        gap-5
                        rounded-2xl
                        border
                        border-slate-200
                        p-5
                        transition
                        hover:border-blue-200
                        hover:bg-blue-50
                      "
                    >
                      <div
                        className="
                          flex
                          h-14
                          w-14
                          items-center
                          justify-center
                          rounded-xl
                          bg-blue-50
                        "
                      >
                        <Icon className="h-7 w-7 text-[#2563EB]" />
                      </div>

                      <div>
                        <h3 className="font-bold text-slate-900">
                          {value.title}
                        </h3>

                        <p className="text-sm text-slate-500">
                          Driving every project we deliver.
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
