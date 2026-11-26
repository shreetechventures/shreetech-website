import Link from "next/link";
import {
  ArrowRight,
  ExternalLink,
  CreditCard,
  Star,
  ImageIcon,
  Users,
  BriefcaseBusiness,
} from "lucide-react";

const caseStudies = [
  {
    title: "Smart Digital Business Card",
    icon: CreditCard,
    website: "https://thesmartcard.in",
    challenge:
      "Traditional paper business cards were difficult to update, easy to lose and impossible to track.",

    solution:
      "Built a complete digital networking platform with NFC, QR sharing, analytics and lead capture.",

    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Tailwind",
    ],

    color: "from-[#2563EB] to-[#0D1B5E]",
  },

  {
    title: "Smart Review System",
    icon: Star,
    website: "https://thesmartcard.in",
    challenge:
      "Businesses struggled to collect Google reviews consistently while handling negative feedback privately.",

    solution:
      "Developed an intelligent review platform with QR technology, Google review routing and private feedback management.",

    technologies: [
      "Next.js",
      "Google Reviews",
      "AI",
      "Analytics",
    ],

    color: "from-[#2563EB] to-[#1D4ED8]",
  },

  {
    title: "AI Poster Generator",
    icon: ImageIcon,
    website: "https://thesmartcard.in",
    challenge:
      "Creating professional marketing creatives consumed time, effort and design resources.",

    solution:
      "Integrated AI-powered poster generation with branded templates for instant social media marketing content.",

    technologies: [
      "Gemini AI",
      "Next.js",
      "Image Generation",
      "Canvas",
    ],

    color: "from-violet-600 to-indigo-700",
  },

  {
    title: "Sahyog HRMS",
    icon: Users,
    website: "https://hrms.business",
    challenge:
      "Organizations needed a centralized platform to manage attendance, payroll, leave and employees.",

    solution:
      "Built a cloud-based HRMS that automates HR operations and improves workforce management.",

    technologies: [
      "Next.js",
      "Supabase",
      "Node.js",
      "PostgreSQL",
    ],

    color: "from-sky-500 to-blue-700",
  },

  {
    title: "360 CRM",
    icon: BriefcaseBusiness,
    website: "https://360crm.business",
    challenge:
      "Sales teams required one platform to manage leads, customer communication and follow-ups.",

    solution:
      "Created an AI-enabled CRM with lead management, WhatsApp automation, campaigns and analytics.",

    technologies: [
      "React",
      "Node.js",
      "Supabase",
      "AI",
    ],

    color: "from-[#1D4ED8] to-[#0D1B5E]",
  },
];

export default function FeaturedCaseStudies() {
  return (
    <section
      id="featured-case-studies"
      className="relative overflow-hidden bg-white py-24"
    >
      <div className="absolute -left-56 top-20 h-[520px] w-[520px] rounded-full bg-blue-100/40 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[520px] w-[520px] rounded-full bg-sky-100/40 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            FEATURED CASE STUDIES
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">

            Solving Real Business
            <span className="text-[#2563EB]"> Challenges</span>

          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">

            Every successful product begins by understanding
            a business problem and designing the right
            technology solution.

          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 space-y-10">

          {caseStudies.map((study) => {

            const Icon = study.icon;

            return (

              <div
                key={study.title}
                className="overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-xl"
              >

                {/* Header */}

                <div
                  className={`bg-gradient-to-r ${study.color} p-8 text-white`}
                >

                  <div className="flex items-center gap-6">

                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur">

                      <Icon className="h-10 w-10" />

                    </div>

                    <div>

                      <h3 className="text-3xl font-black">

                        {study.title}

                      </h3>

                      <a
                        href={study.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex items-center text-blue-100 hover:text-white"
                      >

                        {study.website}

                        <ExternalLink className="ml-2 h-4 w-4" />

                      </a>

                    </div>

                  </div>

                </div>

                {/* Body */}

                <div className="grid gap-10 p-10 lg:grid-cols-2">

                  <div>

                    <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-[#2563EB]">

                      Business Challenge

                    </h4>

                    <p className="mt-4 leading-8 text-slate-600">

                      {study.challenge}

                    </p>

                  </div>

                  <div>

                    <h4 className="text-sm font-bold uppercase tracking-[0.3em] text-[#2563EB]">

                      Our Solution

                    </h4>

                    <p className="mt-4 leading-8 text-slate-600">

                      {study.solution}

                    </p>

                  </div>

                </div>

                {/* Footer */}

                <div className="border-t border-slate-100 bg-slate-50 p-8">

                  <div className="flex flex-wrap gap-3">

                    {study.technologies.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  <div className="mt-8 flex flex-wrap gap-4">

                    <a
                      href={study.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-xl bg-[#2563EB] px-6 py-3 font-semibold text-white transition hover:bg-[#1D4ED8]"
                    >
                      Visit Website

                      <ExternalLink className="ml-2 h-5 w-5" />

                    </a>

                    <Link
                      href="/contact"
                      className="inline-flex items-center rounded-xl border border-blue-200 bg-white px-6 py-3 font-semibold text-[#2563EB] transition hover:bg-blue-50"
                    >
                      Discuss Similar Project

                      <ArrowRight className="ml-2 h-5 w-5" />

                    </Link>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}