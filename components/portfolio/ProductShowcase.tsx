import {
  CreditCard,
  Star,
  Users,
  Briefcase,
  MessageCircle,
  ImageIcon,
  ArrowRight,
} from "lucide-react";

const showcase = [
  {
    icon: CreditCard,
    title: "Smart Digital Business Card",
    subtitle: "Digital Networking Platform",
    description:
      "Replace paper business cards with an intelligent digital profile featuring NFC, QR sharing, lead capture and analytics.",
    color: "from-[#2563EB] to-[#0D1B5E]",
  },
  {
    icon: Star,
    title: "Smart Review System",
    subtitle: "Online Reputation Platform",
    description:
      "Generate more Google reviews through QR technology while collecting private customer feedback for continuous improvement.",
    color: "from-[#1D4ED8] to-[#2563EB]",
  },
  {
    icon: Users,
    title: "Sahyog HRMS",
    subtitle: "Human Resource Management",
    description:
      "Biometric, GPS and face attendance, payroll with PF, ESI, PT and TDS, leave management and payslips on the employee app.",
    color: "from-[#0284C7] to-[#2563EB]",
  },
  {
    icon: Briefcase,
    title: "360CRM",
    subtitle: "Sales & Customer Platform",
    description:
      "Manage leads, tasks, attendance, email, SMS and WhatsApp campaigns, invoices and live dashboards from one platform.",
    color: "from-[#0D1B5E] to-[#2563EB]",
  },
  {
    icon: MessageCircle,
    title: "ChatLynk",
    subtitle: "WhatsApp Bulk Messaging",
    description:
      "Send WhatsApp campaigns to thousands of contacts with send pacing, auto-responders and contact management, at ₹0 per message.",
    color: "from-[#2563EB] to-[#3B82F6]",
  },
  {
    icon: ImageIcon,
    title: "AI Poster Generator",
    subtitle: "Coming Soon",
    description:
      "Generate professional marketing creatives and social media designs instantly using Artificial Intelligence.",
    color: "from-violet-600 to-indigo-700",
  },
];

export default function ProductShowcase() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-24">

      <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[150px]" />

      <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            PRODUCT SHOWCASE
          </span>

          <h2 className="mt-6 text-3xl sm:text-5xl font-black text-slate-900">

            Technology That

            <span className="text-[#2563EB]"> Powers Growth</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Every solution is carefully designed to solve
            real-world business challenges while remaining
            scalable, secure and easy to use.

          </p>

        </div>

        {/* Timeline */}

        <div className="relative mt-24">

          <div className="absolute left-8 top-0 hidden h-full w-1 rounded-full bg-blue-100 lg:block" />

          <div className="space-y-16">

            {showcase.map((item, index) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.title}
                  className={`grid items-center gap-12 lg:grid-cols-[120px_1fr] ${
                    index % 2 === 1
                      ? "lg:grid-cols-[1fr_120px]"
                      : ""
                  }`}
                >

                  {/* Timeline Icon */}

                  <div
                    className={`flex justify-center ${
                      index % 2 === 1 ? "lg:order-2" : ""
                    }`}
                  >

                    <div
                      className={`flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br ${item.color} shadow-xl`}
                    >
                      <Icon className="h-10 w-10 text-white" />
                    </div>

                  </div>

                  {/* Card */}

                  <div
                    className={`rounded-[32px] border border-slate-200 bg-white p-10 shadow-lg ${
                      index % 2 === 1 ? "lg:order-1" : ""
                    }`}
                  >

                    <p className="text-sm font-bold uppercase tracking-[0.3em] text-[#2563EB]">
                      {item.subtitle}
                    </p>

                    <h3 className="mt-3 text-2xl sm:text-4xl font-black text-slate-900">
                      {item.title}
                    </h3>

                    <p className="mt-6 max-w-3xl leading-8 text-slate-600">
                      {item.description}
                    </p>

                    {/* Preview */}

                    <div className="mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100">

                      <div
                        className={`h-[260px] bg-gradient-to-br ${item.color} flex items-center justify-center`}
                      >

                        <Icon className="h-24 w-24 text-white opacity-90" />

                      </div>

                    </div>

                    <button className="mt-8 inline-flex items-center font-semibold text-[#2563EB]">

                      Explore Product

                      <ArrowRight className="ml-2 h-5 w-5" />

                    </button>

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