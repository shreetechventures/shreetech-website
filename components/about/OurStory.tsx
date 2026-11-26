import {
  ArrowRight,
  Lightbulb,
  BriefcaseBusiness,
  Handshake,
} from "lucide-react";
import Link from "next/link";

const principles = [
  {
    number: "01",
    icon: BriefcaseBusiness,
    title: "Business First",
    description:
      "Every recommendation starts with understanding your business goals, challenges and opportunities.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Build What Matters",
    description:
      "We don't build unnecessary features. Every solution is designed to create measurable business value.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "Our relationship doesn't end after launch. We continue supporting your growth journey.",
  },
];

export default function OurStory() {
  return (
    <section className="relative bg-white py-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid gap-20 lg:grid-cols-[1fr_1fr]">

          {/* Left */}

          <div>

            <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
              WHY SHREE TECH
            </span>

            <h2 className="mt-6 text-2xl sm:text-4xl font-black leading-tight text-slate-900 lg:text-5xl">

              We Start With

              <span className="block text-[#2563EB]">
                The Why.
              </span>

            </h2>

            <p className="mt-8 text-lg leading-8 text-slate-600">

              Too many technology projects begin with tools instead of
              understanding the business.

            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Before writing a single line of code, we take time to
              understand your vision, your challenges and your long-term
              business objectives.

            </p>

            <p className="mt-6 text-lg leading-8 text-slate-600">

              Then we design technology that is practical,
              scalable and focused on delivering measurable
              business results—not unnecessary complexity.

            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex items-center font-semibold text-[#2563EB]"
            >
              Let&apos;s discuss your business

              <ArrowRight className="ml-3 h-5 w-5" />

            </Link>

          </div>

          {/* Right */}

          <div className="space-y-6">

            {principles.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.number}
                  className="
                    group
                    rounded-3xl
                    border
                    border-slate-200
                    bg-white
                    p-8
                    shadow-sm
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:border-blue-200
                    hover:shadow-xl
                  "
                >

                  <div className="flex items-start gap-6">

                    <div>

                      <div className="text-sm font-black text-[#2563EB]">
                        {item.number}
                      </div>

                      <div
                        className="
                          mt-4
                          flex
                          h-16
                          w-16
                          items-center
                          justify-center
                          rounded-2xl
                          bg-blue-50
                          transition
                          group-hover:bg-[#2563EB]
                        "
                      >

                        <Icon
                          className="
                            h-7
                            w-7
                            text-[#2563EB]
                            transition
                            group-hover:text-white
                          "
                        />

                      </div>

                    </div>

                    <div>

                      <h3 className="text-2xl font-bold text-slate-900">
                        {item.title}
                      </h3>

                      <p className="mt-4 leading-8 text-slate-600">
                        {item.description}
                      </p>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
}