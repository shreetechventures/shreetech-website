import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Clock3,
  MapPin,
  Laptop,
} from "lucide-react";

const positions = [
  {
    title: "Frontend Developer",
    department: "Engineering",
    type: "Full Time",
    location: "Satara / Remote",
    experience: "1-3 Years",
    description:
      "Build modern web applications using Next.js, React, TypeScript and Tailwind CSS.",
  },
  {
    title: "Backend Developer",
    department: "Engineering",
    type: "Full Time",
    location: "Satara",
    experience: "1-3 Years",
    description:
      "Develop scalable APIs, databases and cloud services using Node.js, Express and PostgreSQL.",
  },
  {
    title: "UI/UX Designer",
    department: "Design",
    type: "Full Time",
    location: "Satara",
    experience: "1-2 Years",
    description:
      "Design modern, user-friendly interfaces and create engaging digital experiences.",
  },
  {
    title: "Digital Marketing Executive",
    department: "Marketing",
    type: "Full Time",
    location: "Satara",
    experience: "1-2 Years",
    description:
      "Manage SEO, social media campaigns, branding and digital marketing initiatives.",
  },
  {
    title: "Software Intern",
    department: "Internship",
    type: "Internship",
    location: "Satara",
    experience: "Freshers",
    description:
      "Work alongside experienced developers on live products and gain practical industry experience.",
  },
  {
    title: "Business Development Executive",
    department: "Sales",
    type: "Full Time",
    location: "Satara",
    experience: "0-2 Years",
    description:
      "Connect with businesses, understand client requirements and help grow our customer base.",
  },
];

export default function OpenPositions() {
  return (
    <section
      id="open-positions"
      className="relative overflow-hidden bg-slate-50 py-24"
    >
      {/* Background */}

      <div className="absolute -left-56 top-0 h-[500px] w-[500px] rounded-full bg-blue-100/50 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[500px] w-[500px] rounded-full bg-sky-100/50 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.35em] text-[#2563EB]">
            OPEN POSITIONS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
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

              </div>

              <div className="mt-8 border-t border-slate-100 pt-6">

                <Link
                  href="/contact"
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

                </Link>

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