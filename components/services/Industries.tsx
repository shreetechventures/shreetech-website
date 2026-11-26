import {
  Building2,
  GraduationCap,
  Factory,
  ShoppingBag,
  Hospital,
  Landmark,
  Hotel,
  Store,
} from "lucide-react";

const industries = [
  {
    icon: Building2,
    title: "Corporate & Startups",
    description:
      "Scalable technology solutions that help businesses launch, operate and grow efficiently.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "ERP systems, learning platforms, student management and educational websites.",
  },
  {
    icon: Factory,
    title: "Manufacturing",
    description:
      "Production management, inventory systems and workflow automation.",
  },
  {
    icon: ShoppingBag,
    title: "Retail & E-Commerce",
    description:
      "Online stores, POS integrations, CRM and customer engagement solutions.",
  },
  {
    icon: Hospital,
    title: "Healthcare",
    description:
      "Hospital management systems, appointment booking and patient portals.",
  },
  {
    icon: Landmark,
    title: "Finance",
    description:
      "Secure software solutions with automation, reporting and compliance-focused design.",
  },
  {
    icon: Hotel,
    title: "Hospitality",
    description:
      "Hotel, restaurant and travel management systems that improve customer experience.",
  },
  {
    icon: Store,
    title: "Small Businesses",
    description:
      "Affordable websites, business software and digital marketing solutions for growing companies.",
  },
];

export default function Industries() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-200px] top-20 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[150px]" />

        <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[150px]" />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            INDUSTRIES WE SERVE
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Technology For
            <span className="text-[#2563EB]"> Every Industry</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Every industry has unique challenges.
            We build customized software and digital solutions
            tailored to your business domain.

          </p>

        </div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {industries.map((industry) => {

            const Icon = industry.icon;

            return (

              <div
                key={industry.title}
                className="
                  group
                  rounded-[30px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-2xl
                "
              >

                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    transition
                    duration-300
                    group-hover:bg-[#2563EB]
                  "
                >

                  <Icon
                    className="
                      h-8
                      w-8
                      text-[#2563EB]
                      transition
                      duration-300
                      group-hover:text-white
                    "
                  />

                </div>

                <h3 className="mt-8 text-xl font-bold text-slate-900">
                  {industry.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {industry.description}
                </p>

              </div>

            );

          })}

        </div>

        {/* Bottom Section */}

        <div className="mt-20 rounded-[32px] border border-blue-100 bg-white p-10 shadow-lg">

          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">

            <div>

              <h3 className="text-3xl font-black text-slate-900">

                Don&apos;t See Your Industry?

              </h3>

              <p className="mt-5 text-lg leading-8 text-slate-600">

                Every business is different.
                We believe great technology starts
                with understanding your unique challenges,
                not fitting you into a predefined template.

              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-[#2563EB] to-[#0D1B5E] p-8 text-white">

              <h4 className="text-2xl font-bold">

                Custom Solutions For Every Business

              </h4>

              <p className="mt-4 leading-8 text-blue-100">

                Let&apos;s discuss your business goals and build
                technology that perfectly fits your organization.

              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}