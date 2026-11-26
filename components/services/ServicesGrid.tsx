import Link from "next/link";
import {
  ArrowRight,
  Globe,
  Code2,
  Smartphone,
  BrainCircuit,
  Megaphone,
  Cloud,
  Users,
  Palette,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    description:
      "Modern, responsive and SEO-friendly business websites that convert visitors into customers.",
    features: [
      "Corporate Websites",
      "Business Portals",
      "Landing Pages",
    ],
  },
  {
    icon: Code2,
    title: "Custom Software",
    description:
      "Powerful web applications and enterprise software tailored to your business processes.",
    features: [
      "ERP Systems",
      "CRM Solutions",
      "Business Automation",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Native and cross-platform mobile applications with exceptional user experience.",
    features: [
      "Android",
      "iOS",
      "Cross Platform",
    ],
  },
  {
    icon: BrainCircuit,
    title: "AI Automation",
    description:
      "Automate repetitive work and improve productivity using modern AI technologies.",
    features: [
      "AI Assistants",
      "Chatbots",
      "Workflow Automation",
    ],
  },
  {
    icon: Megaphone,
    title: "Digital Marketing",
    description:
      "Grow your online presence through SEO, social media and digital advertising.",
    features: [
      "SEO",
      "Google Ads",
      "Social Media",
    ],
  },
  {
    icon: Cloud,
    title: "Cloud & DevOps",
    description:
      "Reliable deployment, cloud infrastructure and scalable hosting solutions.",
    features: [
      "AWS",
      "Azure",
      "CI/CD",
    ],
  },
  {
    icon: Users,
    title: "HRMS & CRM",
    description:
      "Manage employees, customers and operations through integrated business platforms.",
    features: [
      "HRMS",
      "CRM",
      "Attendance",
    ],
  },
  {
    icon: Palette,
    title: "UI / UX Design",
    description:
      "Beautiful user experiences designed around your customers and business goals.",
    features: [
      "Wireframes",
      "UI Design",
      "UX Research",
    ],
  },
];

export default function ServicesGrid() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            WHAT WE OFFER
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Complete Technology
            <span className="text-[#2563EB]"> Services</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            From idea to deployment, we provide end-to-end technology
            solutions that help businesses innovate, automate and grow.
          </p>

        </div>

        {/* Grid */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {services.map((service) => {

            const Icon = service.icon;

            return (

              <div
                key={service.title}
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

                {/* Icon */}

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

                {/* Title */}

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {service.title}
                </h3>

                {/* Description */}

                <p className="mt-5 leading-7 text-slate-600">
                  {service.description}
                </p>

                {/* Features */}

                <div className="mt-8 space-y-3">

                  {service.features.map((feature) => (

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
                    href="/contact"
                    className="
                      inline-flex
                      items-center
                      font-semibold
                      text-[#2563EB]
                    "
                  >

                    Learn More

                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />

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