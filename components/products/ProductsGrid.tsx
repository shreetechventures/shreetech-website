import Link from "next/link";
import {
  ArrowRight,
  CreditCard,
  Star,
  Users,
  Briefcase,
} from "lucide-react";

const products = [
  {
    icon: CreditCard,
    title: "Smart Digital Business Card",
    status: "Live",
    website: "https://thesmartcard.in",
    websiteLabel: "thesmartcard.in",
    description:
      "Professional NFC & QR-powered digital business cards with lead capture, analytics and mini websites.",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "Cloud"],
    features: [
      "Digital Profile",
      "QR Code",
      "Lead Capture",
      "Mini Website",
    ],
  },

  {
    icon: Star,
    title: "Smart Review System",
    status: "Live",
    website: "https://thesmartcard.in",
    websiteLabel: "thesmartcard.in",
    description:
      "Collect Google reviews, manage customer feedback and improve your online reputation using smart QR technology.",
    technologies: ["Next.js", "AI", "Google Reviews", "Analytics"],
    features: [
      "Google Reviews",
      "Private Feedback",
      "QR Reviews",
      "Analytics",
    ],
  },

  {
    icon: Users,
    title: "HRMS",
    status: "Live",
    website: "https://hrms.business",
    websiteLabel: "hrms.business",
    description:
      "Complete Human Resource Management platform including attendance, payroll, leave, employee records and reporting.",
    technologies: ["Next.js", "Supabase", "PostgreSQL", "Cloud"],
    features: [
      "Attendance",
      "Payroll",
      "Leave",
      "Employee Portal",
    ],
  },

  {
    icon: Briefcase,
    title: "360 CRM",
    status: "Live",
    website: "https://360crm.business",
    websiteLabel: "360crm.business",
    description:
      "Modern CRM platform with lead management, WhatsApp automation, campaigns and AI-powered workflows.",
    technologies: ["React", "Node.js", "Supabase", "AI"],
    features: [
      "Lead Management",
      "Automation",
      "Campaigns",
      "WhatsApp",
    ],
  },
];

export default function ProductsGrid() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-50 blur-[150px]" />

      <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-50 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            OUR PRODUCTS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
            Products That Help
            <span className="text-[#2563EB]"> Businesses Grow</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore our growing ecosystem of software products designed to
            simplify operations, improve customer engagement and accelerate
            digital transformation.
          </p>

        </div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {products.map((product) => {

            const Icon = product.icon;
            const isLive = product.status === "Live";

            return (

              <div
                key={product.title}
                className="
                  group
                  flex
                  flex-col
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

                {/* Top */}

                <div className="flex items-start justify-between">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-blue-50
                      transition-all
                      duration-300
                      group-hover:bg-[#2563EB]
                    "
                  >

                    <Icon
                      className="
                        h-8
                        w-8
                        text-[#2563EB]
                        transition-all
                        duration-300
                        group-hover:text-white
                      "
                    />

                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      isLive
                        ? "bg-green-100 text-green-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {product.status}
                  </span>

                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {product.title}
                </h3>

                {/* Description */}

                <p className="mt-5 leading-7 text-slate-600">
                  {product.description}
                </p>

                {/* Features */}

                <div className="mt-8 space-y-3">

                  {product.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >

                      <div className="h-2 w-2 rounded-full bg-[#2563EB]" />

                      <span className="text-sm font-medium text-slate-700">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>

                {/* CTA */}

                <div className="mt-auto pt-8">

                  <Link
                    href={isLive ? "/contact" : "#"}
                    className={`
                      inline-flex items-center font-semibold
                      ${
                        isLive
                          ? "text-[#2563EB]"
                          : "cursor-default text-slate-400"
                      }
                    `}
                  >
                    {isLive ? "Request Demo" : "Coming Soon"}

                    {isLive && (
                      <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    )}

                  </Link>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}