import {
  ArrowRight,
  ExternalLink,
  CreditCard,
  Star,
  Users,
  Briefcase,
  ImageIcon,
} from "lucide-react";

const projects = [
  {
    title: "Smart Digital Business Card",
    status: "Live",
    icon: CreditCard,
    color: "from-[#2563EB] to-[#0D1B5E]",

    website: "https://thesmartcard.in",
    websiteLabel: "thesmartcard.in",

    description:
      "A complete digital networking platform featuring NFC business cards, QR sharing, lead capture and business analytics.",

    technologies: [
      "Next.js",
      "Node.js",
      "PostgreSQL",
      "Tailwind CSS",
    ],

    features: [
      "Digital Profile",
      "QR Sharing",
      "NFC Cards",
      "Lead Capture",
    ],
  },

  {
    title: "Smart Review System",
    status: "Live",
    icon: Star,
    color: "from-[#2563EB] to-[#0D1B5E]",

    website: "https://thesmartcard.in",
    websiteLabel: "thesmartcard.in",

    description:
      "Grow your online reputation by collecting Google reviews, managing private feedback and launching QR-powered review campaigns.",

    technologies: [
      "Next.js",
      "Google Reviews",
      "AI",
      "Analytics",
    ],

    features: [
      "QR Reviews",
      "Google Reviews",
      "Private Feedback",
      "Analytics",
    ],
  },

  {
  title: "AI Poster Generator",
  status: "Live",
  icon: ImageIcon,
  color: "from-violet-600 to-indigo-700",

  website: "https://thesmartcard.in",
  websiteLabel: "thesmartcard.in",

  description:
    "Create professional social media posters, marketing creatives and branded designs instantly using Artificial Intelligence.",

  technologies: [
    "Gemini AI",
    "Next.js",
    "Image Generation",
    "Branding",
  ],

  features: [
    "AI Posters",
    "Brand Templates",
    "Social Media",
    "Instant Generation",
  ],
},

  {
    title: "Sahyog HRMS",
    status: "Live",
    icon: Users,
    color: "from-[#0EA5E9] to-[#2563EB]",

    website: "https://hrms.business",
    websiteLabel: "hrms.business",

    description:
      "Modern Human Resource Management Software for attendance, payroll, employee management, leave tracking and reporting.",

    technologies: [
      "Next.js",
      "Supabase",
      "PostgreSQL",
      "Cloud",
    ],

    features: [
      "Attendance",
      "Payroll",
      "Leave",
      "Employee Portal",
    ],
  },

  {
    title: "360 CRM",
    status: "Live",
    icon: Briefcase,
    color: "from-[#1D4ED8] to-[#0D1B5E]",

    website: "https://360crm.business",
    websiteLabel: "360crm.business",

    description:
      "Complete Customer Relationship Management platform with lead management, sales pipeline, WhatsApp automation and AI workflows.",

    technologies: [
      "React",
      "Node.js",
      "Supabase",
      "AI",
    ],

    features: [
      "Lead Management",
      "Automation",
      "Campaigns",
      "WhatsApp",
    ],
  },
];

export default function FeaturedProjects() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute left-[-180px] top-20 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[140px]" />

      <div className="absolute right-[-180px] bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            OUR PRODUCTS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Business Platforms
            <span className="text-[#2563EB]"> We&apos;ve Built</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            These flagship products are designed to help businesses
            streamline operations, improve customer engagement and
            accelerate digital growth.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-2">

          {projects.map((project) => {

            const Icon = project.icon;

            return (

              <div
                key={project.title}
                className="
                  group
                  overflow-hidden
                  rounded-[32px]
                  border
                  border-slate-200
                  bg-white
                  shadow-lg
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-2xl
                "
              >

                {/* Header */}

                <div
                  className={`relative bg-gradient-to-r ${project.color} p-10 text-white`}
                >

                  <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(#fff_1px,transparent_1px)] [background-size:22px_22px]" />

                  <div className="relative flex items-center justify-between">

                    <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur">

                      <Icon className="h-10 w-10" />

                    </div>

                    <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold uppercase backdrop-blur">

                      {project.status}

                    </span>

                  </div>

                  <h3 className="relative mt-8 text-3xl font-black">

                    {project.title}

                  </h3>

                </div>

                {/* Content */}

                <div className="p-8">

                  <p className="leading-8 text-slate-600">
                    {project.description}
                  </p>

                  {/* Technologies */}

                  <div className="mt-8 flex flex-wrap gap-3">

                    {project.technologies.map((tech) => (

                      <span
                        key={tech}
                        className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700"
                      >
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* Features */}

                  <div className="mt-8 grid grid-cols-2 gap-3">

                    {project.features.map((feature) => (

                      <div
                        key={feature}
                        className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-center text-sm font-semibold text-slate-700"
                      >
                        {feature}
                      </div>

                    ))}

                  </div>

                  {/* Website */}

                  <div className="mt-8 rounded-2xl bg-slate-50 p-5">

                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-500">
                      Official Website
                    </p>

                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center text-lg font-bold text-[#2563EB] hover:underline"
                    >
                      {project.websiteLabel}

                      <ExternalLink className="ml-2 h-4 w-4" />

                    </a>

                  </div>

                  {/* Footer */}

                  <div className="mt-8 border-t border-slate-100 pt-6">

                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        inline-flex
                        items-center
                        rounded-xl
                        bg-[#2563EB]
                        px-6
                        py-3
                        font-semibold
                        text-white
                        transition
                        hover:bg-[#1D4ED8]
                      "
                    >
                      Visit Website

                      <ArrowRight className="ml-2 h-5 w-5" />

                    </a>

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