import {
  CheckCircle2,
  Clock3,
  Sparkles,
  Rocket,
} from "lucide-react";

const roadmap = [
  {
    phase: "Phase 1",
    status: "Live Today",
    color: "bg-green-100 text-green-700",
    icon: CheckCircle2,
    products: [
      "Smart Digital Business Card",
      "Smart Review System",
      "Sahyog HRMS",
      "360CRM",
      "ChatLynk",
    ],
  },
  {
    phase: "Phase 2",
    status: "In Development",
    color: "bg-amber-100 text-amber-700",
    icon: Clock3,
    products: [
      "AI Poster Generator",
      "AI Website Builder",
      "Business Landing Page Builder",
      "Advanced CRM Automation",
    ],
  },
  {
    phase: "Phase 3",
    status: "Future Vision",
    color: "bg-blue-100 text-[#2563EB]",
    icon: Sparkles,
    products: [
      "AI Business Assistant",
      "Business Analytics AI",
      "AI Sales Automation",
      "Complete AI Business Suite",
    ],
  },
];

export default function ProductRoadmap() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute left-[-200px] top-20 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[150px]" />

      <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            PRODUCT ROADMAP
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Building The Future
            <span className="text-[#2563EB]"> Step By Step</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            We continuously innovate and expand our ecosystem so businesses
            always have access to modern technology solutions.
          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-20">

          {/* Desktop Line */}

          <div className="absolute left-0 right-0 top-14 hidden h-1 bg-blue-100 lg:block" />

          <div className="grid gap-10 lg:grid-cols-3">

            {roadmap.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.phase}
                  className="
                    relative
                    rounded-[30px]
                    border
                    border-slate-200
                    bg-white
                    p-8
                    shadow-lg
                    transition-all
                    duration-300
                    hover:-translate-y-2
                    hover:shadow-2xl
                  "
                >

                  {/* Icon */}

                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border-8 border-white bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] shadow-xl">

                    <Icon className="h-10 w-10 text-white" />

                  </div>

                  {/* Phase */}

                  <div className="mt-8 text-center">

                    <span
                      className={`inline-flex rounded-full px-4 py-2 text-xs font-bold uppercase ${item.color}`}
                    >
                      {item.status}
                    </span>

                    <h3 className="mt-5 text-3xl font-black text-slate-900">
                      {item.phase}
                    </h3>

                  </div>

                  {/* Products */}

                  <div className="mt-8 space-y-4">

                    {item.products.map((product) => (

                      <div
                        key={product}
                        className="flex items-center gap-3"
                      >

                        <CheckCircle2 className="h-5 w-5 text-[#2563EB]" />

                        <span className="text-slate-700">
                          {product}
                        </span>

                      </div>

                    ))}

                  </div>

                </div>

              );

            })}

          </div>

        </div>

        {/* Bottom CTA */}

        <div className="mt-20 rounded-[36px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-12 text-center text-white shadow-2xl">

          <Rocket className="mx-auto h-14 w-14" />

          <h3 className="mt-6 text-2xl sm:text-4xl font-black">
            The Journey Has Just Begun
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-blue-100">
            Our vision is to build a complete business ecosystem where
            every product works seamlessly together to help organizations
            grow faster with modern technology and AI.
          </p>

        </div>

      </div>

    </section>
  );
}