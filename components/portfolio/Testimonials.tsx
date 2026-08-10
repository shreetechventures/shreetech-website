/**
 * NOTE:
 * Replace these sample testimonials with real customer reviews
 * as your client portfolio grows.
 */

import {
  Quote,
  Star,
  Building2,
} from "lucide-react";

const testimonials = [
  {
    name: "Rahul Patil",
    company: "Manufacturing Business",
    rating: 5,
    feedback:
      "Shree Tech understood our requirements perfectly and delivered a modern solution that improved our daily operations significantly.",
  },
  {
    name: "Sneha Kulkarni",
    company: "Healthcare Organization",
    rating: 5,
    feedback:
      "The HRMS platform simplified employee management and attendance tracking. The support team has been responsive throughout.",
  },
  {
    name: "Amit Deshmukh",
    company: "Retail Business",
    rating: 5,
    feedback:
      "The Smart Review System helped us collect more customer feedback and improve our Google Business profile in a short time.",
  },
];

const stats = [
  {
    value: "6+",
    label: "Business Products",
  },
  {
    value: "100%",
    label: "Custom Development",
  },
  {
    value: "24×7",
    label: "Support",
  },
  {
    value: "AI",
    label: "Future Ready",
  },
];

export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute left-[-200px] top-0 h-[450px] w-[450px] rounded-full bg-blue-100/40 blur-[160px]" />

      <div className="absolute right-[-200px] bottom-0 h-[450px] w-[450px] rounded-full bg-sky-100/40 blur-[160px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            CLIENT FEEDBACK
          </span>

          <h2 className="mt-6 text-5xl font-black text-slate-900">

            Trusted By

            <span className="text-[#2563EB]"> Growing Businesses</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            We believe long-term partnerships are built through
            transparency, quality and reliable support.

          </p>

        </div>

        {/* Testimonials */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {testimonials.map((item) => (

            <div
              key={item.name}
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

              <Quote className="h-10 w-10 text-[#2563EB]" />

              <div className="mt-6 flex gap-1">

                {Array.from({ length: item.rating }).map((_, i) => (

                  <Star
                    key={i}
                    className="h-5 w-5 fill-yellow-400 text-yellow-400"
                  />

                ))}

              </div>

              <p className="mt-6 leading-8 text-slate-600">

                "{item.feedback}"

              </p>

              <div className="mt-8 flex items-center gap-4 border-t border-slate-100 pt-6">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50">

                  <Building2 className="h-7 w-7 text-[#2563EB]" />

                </div>

                <div>

                  <h4 className="font-bold text-slate-900">
                    {item.name}
                  </h4>

                  <p className="text-sm text-slate-500">
                    {item.company}
                  </p>

                </div>

              </div>

            </div>

          ))}

        </div>

        {/* Stats */}

        <div className="mt-24 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => (

            <div
              key={stat.label}
              className="rounded-[28px] bg-gradient-to-br from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-8 text-center text-white shadow-xl"
            >

              <h3 className="text-5xl font-black">

                {stat.value}

              </h3>

              <p className="mt-3 text-blue-100">

                {stat.label}

              </p>

            </div>

          ))}

        </div>

        {/* Bottom */}

        <div className="mt-20 rounded-[36px] border border-blue-100 bg-blue-50 p-12 text-center">

          <h3 className="text-4xl font-black text-slate-900">

            Your Success Story Could Be Next

          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

            Whether you&apos;re launching a startup,
            digitizing your business or building
            enterprise software, we&apos;d love to help
            turn your ideas into reality.

          </p>

        </div>

      </div>

    </section>
  );
}