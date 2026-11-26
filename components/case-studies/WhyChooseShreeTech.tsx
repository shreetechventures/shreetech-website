import {
  Award,
  BrainCircuit,
  Handshake,
  Layers3,
  ShieldCheck,
  Headphones,
} from "lucide-react";

const reasons = [
  {
    icon: BrainCircuit,
    title: "Business-First Thinking",
    description:
      "We understand your business goals before recommending technology. Every solution is designed to solve real operational challenges.",
  },
  {
    icon: Layers3,
    title: "Custom Built Solutions",
    description:
      "Every application is designed around your business requirements rather than forcing your business to fit generic software.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Scalable",
    description:
      "Modern architecture, secure development practices and scalable infrastructure ensure long-term reliability.",
  },
  {
    icon: Award,
    title: "Quality Development",
    description:
      "We follow structured planning, testing and deployment processes to deliver reliable, high-quality software.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnership",
    description:
      "Our relationship doesn't end after deployment. We continue supporting, improving and expanding your solution.",
  },
  {
    icon: Headphones,
    title: "Dedicated Support",
    description:
      "From implementation to ongoing maintenance, our team is committed to helping your business succeed.",
  },
];

export default function WhyChooseShreeTech() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      <div className="absolute -left-56 top-0 h-[520px] w-[520px] rounded-full bg-blue-100/40 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[520px] w-[520px] rounded-full bg-sky-100/40 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            WHY SHREE TECH
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Why Businesses
            <span className="text-[#2563EB]"> Choose Us</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            We combine business understanding, modern technology and
            long-term partnerships to build software that delivers
            measurable value.

          </p>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {reasons.map((reason) => {

            const Icon = reason.icon;

            return (

              <div
                key={reason.title}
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

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#0D1B5E]">

                  <Icon className="h-8 w-8 text-white" />

                </div>

                <h3 className="mt-8 text-2xl font-bold text-slate-900">

                  {reason.title}

                </h3>

                <p className="mt-4 leading-8 text-slate-600">

                  {reason.description}

                </p>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}