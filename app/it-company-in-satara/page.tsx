import Link from "next/link";
import {
  ArrowRight,
  Bot,
  Briefcase,
  Code2,
  Globe,
  MapPin,
  Megaphone,
  Phone,
  Smartphone,
} from "lucide-react";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import FaqSchema from "@/components/seo/FaqSchema";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "IT Company in Satara – Software, Web & App Development",
  description:
    "Shree Tech is an IT company in Satara, Maharashtra building websites, mobile apps, CRM, HRMS and custom software for local businesses.",
  path: "/it-company-in-satara",
  keywords: [
    "IT company in Satara",
    "software company in Satara",
    "software development company in Satara",
    "website development Satara",
    "mobile app development Satara",
    "IT services Satara",
  ],
});

const services = [
  {
    icon: Globe,
    title: "Website Development",
    text: "Fast, mobile-friendly business websites that are built to be found on Google and to turn visitors into enquiries.",
  },
  {
    icon: Code2,
    title: "Custom Software",
    text: "Billing, CRM, HR, inventory and workflow software designed around how your business actually works.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    text: "Android and iOS apps for customers, field teams and internal operations.",
  },
  {
    icon: Bot,
    title: "AI & Automation",
    text: "Automate repetitive work such as follow-ups, reports and WhatsApp messaging.",
  },
  {
    icon: Megaphone,
    title: "Digital Marketing & SEO",
    text: "Local SEO, Google Business Profile support and campaigns that bring in nearby customers.",
  },
];

const products = [
  { name: "360CRM", href: "/products/crm", text: "Leads, tasks, campaigns and invoices in one CRM." },
  { name: "Sahyog HRMS", href: "/products/hrms", text: "Attendance, leave and payroll with PF, ESI and TDS." },
  { name: "TheSmartCard", href: "/products/digital-business-card", text: "QR and NFC digital business cards with lead capture." },
  { name: "Smart Review System", href: "/products/review-management", text: "Collect more Google reviews with QR-based review journeys." },
  { name: "ChatLynk", href: "/products/chatlynk", text: "WhatsApp bulk messaging and automation." },
];

const faqs = [
  {
    question: "Where is Shree Tech located?",
    answer: `Shree Tech Softwares Pvt. Ltd. is based in ${siteConfig.addressDetails.street}, Satara, Maharashtra. You can visit us, call ${siteConfig.phoneDisplay} or send an enquiry through the contact page.`,
  },
  {
    question: "What services does an IT company in Satara like Shree Tech offer?",
    answer:
      "We build business websites, custom software, mobile apps and AI automation, and offer digital marketing and SEO. We also run our own products: 360CRM, Sahyog HRMS, TheSmartCard, Smart Review System and ChatLynk.",
  },
  {
    question: "Do you work with businesses outside Satara?",
    answer:
      "Yes. We work with businesses in Satara and nearby towns, in Pune and across Maharashtra. Most projects can be delivered remotely, with meetings in person where it helps.",
  },
  {
    question: "How much does a website or software project cost?",
    answer:
      "It depends on scope. After a short call about your goals we send a clear quotation with features, timeline and price, so there are no surprises. Call us or use the contact form to start.",
  },
  {
    question: "Are you hiring software developers and designers in Satara?",
    answer:
      "We are always interested in good developers, designers and marketers. See current openings on our careers page, or send your CV to the email listed there.",
  },
];

export default function ItCompanyInSataraPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[{ name: "IT Company in Satara", path: "/it-company-in-satara" }]}
      />
      <FaqSchema faqs={faqs} />

      {/* Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[#2563EB]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
            Satara, Maharashtra
          </span>

          <h1 className="mt-6 text-3xl font-black leading-tight text-slate-900 sm:text-5xl">
            IT Company in Satara for{" "}
            <span className="text-[#2563EB]">Software, Websites &amp; Apps</span>
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            {siteConfig.name} is a software development company in Satara. We
            help local businesses and growing companies across Maharashtra
            get online, work faster and win more customers with practical
            technology.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-blue-700"
            >
              Get a Free Consultation
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${siteConfig.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 font-semibold text-slate-900 transition hover:border-blue-200 hover:text-[#2563EB]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-2xl font-black text-slate-900 sm:text-4xl">
            A local IT partner that builds its own products
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-8 text-slate-600">
            <p>
              We are based in Kodoli, Satara, so we understand the way local
              businesses work: small teams, tight budgets and a need for
              software that is simple to use. We build for that reality, not
              for big-city enterprises.
            </p>
            <p>
              Because we run our own live products, such as a CRM, an HRMS and
              a WhatsApp messaging platform, we know what it takes to keep
              software working after launch, not just on delivery day.
            </p>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center text-2xl font-black text-slate-900 sm:text-4xl">
            IT services we offer in Satara
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-[#2563EB]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center">
            <Link href="/services" className="font-semibold text-[#2563EB] underline">
              See all services
            </Link>
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="text-center text-2xl font-black text-slate-900 sm:text-4xl">
            Ready-to-use software from Shree Tech
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.href}
                href={product.href}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-blue-200 hover:shadow-lg"
              >
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-[#2563EB]">
                  {product.name}
                </h3>
                <p className="mt-2 leading-7 text-slate-600">{product.text}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Areas + careers */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
              Who we work with
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              We work with shops, manufacturers, service businesses, schools
              and professionals in Satara and nearby towns, as well as clients
              in Pune and across Maharashtra. See some of our{" "}
              <Link href="/portfolio" className="font-semibold text-[#2563EB] underline">
                client websites and projects
              </Link>
              .
            </p>
          </div>

          <div>
            <h2 className="flex items-center gap-3 text-2xl font-black text-slate-900 sm:text-3xl">
              <Briefcase className="h-7 w-7 text-[#2563EB]" aria-hidden="true" />
              IT jobs in Satara
            </h2>
            <p className="mt-4 leading-8 text-slate-600">
              Looking for an IT job or internship in Satara? We hire
              developers, designers and marketers who want to work on real
              products. Check our{" "}
              <Link href="/careers" className="font-semibold text-[#2563EB] underline">
                careers page
              </Link>{" "}
              for current vacancies.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-center text-2xl font-black text-slate-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <div key={faq.question} className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-lg font-bold text-slate-900">{faq.question}</h3>
                <p className="mt-2 leading-7 text-slate-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
