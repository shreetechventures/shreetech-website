import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import {
  ArrowRight,
  Briefcase,
  Clock3,
  MapPin,
  Laptop,
  CheckCircle2,
  Users,
} from "lucide-react";

const APPLY_EMAIL = "sumit@shreegroup.io";

const positions = [
  {
    title: "Digital Marketing Intern (Paid)",
    department: "Marketing",
    type: "Internship · Paid",
    location: "Satara",
    experience: "Freshers welcome",
    openings: 1,
    description:
      "Help run SEO, social media and Google Business Profile work for Shree Tech and our clients, and learn digital marketing on real campaigns.",
    requirements: [
      "Good written communication",
      "Interest in social media, SEO and content",
      "Willing to learn and take ownership",
    ],
  },
  {
    title: "Digital Marketing Intern (Unpaid)",
    department: "Marketing",
    type: "Internship · Unpaid (learning-based)",
    location: "Satara",
    experience: "Students & freshers",
    openings: 1,
    description:
      "A learning-focused internship where you work alongside our marketing team on live campaigns and build a portfolio you can show employers.",
    requirements: [
      "Good written communication",
      "Interest in social media, SEO and content",
      "Can commit regular hours",
    ],
  },
  {
    title: "Software Development Intern (Paid)",
    department: "Engineering",
    type: "Internship · Paid",
    location: "Satara",
    experience: "Freshers welcome",
    openings: 1,
    description:
      "Work with our developers on live products and client projects using modern web technologies and gain practical industry experience.",
    requirements: [
      "Basics of web development or programming",
      "Strong problem-solving and learning attitude",
      "Projects or GitHub work is a plus",
    ],
  },
  {
    title: "Software Development Intern (Unpaid)",
    department: "Engineering",
    type: "Internship · Unpaid (learning-based)",
    location: "Satara",
    experience: "Students & freshers",
    openings: 1,
    description:
      "A learning-focused internship where you build real features alongside experienced developers and gain hands-on project experience.",
    requirements: [
      "Basics of web development or programming",
      "Eager to learn and receive feedback",
      "Can commit regular hours",
    ],
  },
  {
    title: "IT Sales Intern (3 Months)",
    department: "Sales",
    type: "3-Month Internship · Full-time role on performance",
    location: "Satara",
    experience: "Freshers & experienced",
    openings: 4,
    description:
      "Connect with businesses, present our software and services, and help grow our customer base. If your performance meets expectations after 3 months, you move into a full-time role.",
    requirements: [
      "Fluent communication in English, Hindi and Marathi",
      "Confident, presentable and persuasive",
      "Target-driven with a customer-first attitude",
    ],
  },
];

const jobPostingsJsonLd = positions.map((job) => ({
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: job.title,
  description: `${job.description} Requirements: ${job.requirements.join("; ")}.`,
  datePosted: "2026-11-24",
  employmentType: "INTERN",
  hiringOrganization: {
    "@type": "Organization",
    name: "Shree Tech Softwares Pvt. Ltd.",
    sameAs: "https://shreetech.in",
    logo: "https://shreetech.in/logo.png",
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Satara",
      addressRegion: "Maharashtra",
      postalCode: "415004",
      addressCountry: "IN",
    },
  },
}));

export default function OpenPositions() {
  return (
    <section
      id="open-positions"
      className="relative overflow-hidden bg-slate-50 py-24"
    >
      <JsonLd data={jobPostingsJsonLd} />

      {/* Background */}

      <div className="absolute -left-56 top-0 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[500px] w-[500px] rounded-full bg-sky-100/50 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            OPEN POSITIONS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Find Your
            <span className="text-[#2563EB]"> Next Opportunity</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Join our growing team and work on innovative products,
            modern technologies and real business solutions.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-2">

          {positions.map((job) => (

            <div
              key={job.title}
              className="
                rounded-[30px]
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

              <div className="flex items-center justify-between">

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-[#2563EB]">
                  {job.department}
                </span>

                <Briefcase className="h-6 w-6 text-[#2563EB]" />

              </div>

              <h3 className="mt-6 text-2xl font-bold text-slate-900">
                {job.title}
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                {job.description}
              </p>

              <ul className="mt-6 space-y-2">
                {job.requirements.map((req) => (
                  <li key={req} className="flex items-start gap-3 text-slate-600">
                    <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#2563EB]" aria-hidden="true" />
                    {req}
                  </li>
                ))}
              </ul>

              <div className="mt-8 space-y-3">

                <div className="flex items-center gap-3 text-slate-600">
                  <Clock3 className="h-5 w-5 text-[#2563EB]" />
                  {job.type}
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <MapPin className="h-5 w-5 text-[#2563EB]" />
                  {job.location}
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <Laptop className="h-5 w-5 text-[#2563EB]" />
                  {job.experience}
                </div>

                <div className="flex items-center gap-3 text-slate-600">
                  <Users className="h-5 w-5 text-[#2563EB]" />
                  {job.openings} {job.openings === 1 ? "opening" : "openings"}
                </div>

              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">

                <a
                  href={`mailto:${APPLY_EMAIL}?subject=${encodeURIComponent("Application: " + job.title)}`}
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
                  Apply Now

                  <ArrowRight className="ml-2 h-5 w-5" />

                </a>

              </div>

            </div>

          ))}

        </div>

        {/* Bottom Note */}

        <div className="mt-20 rounded-[32px] border border-dashed border-blue-200 bg-white p-10 text-center">

          <h3 className="text-3xl font-black text-slate-900">
            Don&apos;t See A Suitable Role?
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-600">
            We&apos;re always looking for passionate and talented people.
            Send us your resume and we&apos;ll reach out when a suitable
            opportunity becomes available.
          </p>

          <Link
            href="/contact"
            className="
              mt-8
              inline-flex
              items-center
              rounded-xl
              border
              border-[#2563EB]
              px-6
              py-3
              font-semibold
              text-[#2563EB]
              transition
              hover:bg-blue-50
            "
          >
            Submit Your Resume

            <ArrowRight className="ml-2 h-5 w-5" />

          </Link>

        </div>

      </div>

    </section>
  );
}