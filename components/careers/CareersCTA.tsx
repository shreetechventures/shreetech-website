import Link from "next/link";
import {
  ArrowRight,
  Mail,
  Briefcase,
  Sparkles,
  Send,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const benefits = [
  "Work on Real Products",
  "Career Growth Opportunities",
  "Modern Technology Stack",
];

export default function CareersCTA() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB]" />

      {/* Glow */}

      <div className="absolute -left-56 top-0 h-[600px] w-[600px] rounded-full bg-white/10 blur-[180px]" />

      <div className="absolute -right-56 bottom-0 h-[600px] w-[600px] rounded-full bg-blue-300/20 blur-[180px]" />

      {/* Pattern */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:radial-gradient(#ffffff_1px,transparent_1px)]
          [background-size:28px_28px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mx-auto max-w-5xl text-center">

          {/* Badge */}

          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3 backdrop-blur">

            <Sparkles className="mr-3 h-5 w-5 text-yellow-300" />

            <span className="text-xs font-bold uppercase tracking-[0.35em] text-white">
              JOIN OUR TEAM
            </span>

          </div>

          {/* Heading */}

          <h2 className="mt-8 text-3xl sm:text-5xl font-black leading-tight text-white lg:text-6xl">

            Build The Future

            <br />

            With Shree Tech

          </h2>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-blue-100">

            If you&apos;re passionate about technology,
            innovation and solving real business challenges,
            we&apos;d love to hear from you.

            Let&apos;s build something meaningful together.

          </p>

          {/* Benefits */}

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            {benefits.map((item) => (

              <div
                key={item}
                className="flex items-center gap-3 rounded-full bg-white/10 px-6 py-3 backdrop-blur"
              >

                <CheckCircle2 className="h-5 w-5 text-green-300" />

                <span className="font-medium text-white">
                  {item}
                </span>

              </div>

            ))}

          </div>

          {/* Buttons */}

          <div className="mt-14 flex flex-wrap justify-center gap-5">

            <Link
              href="/contact"
              className="
                inline-flex
                h-16
                items-center
                rounded-2xl
                bg-white
                px-10
                text-base
                font-semibold
                text-[#0D1B5E]
                shadow-2xl
                transition
                hover:-translate-y-1
              "
            >

              <Briefcase className="mr-3 h-5 w-5" />

              Apply Now

              <ArrowRight className="ml-3 h-5 w-5" />

            </Link>

            <a
              href="mailto:sumit@shreegroup.io"
              className="
                inline-flex
                h-16
                items-center
                rounded-2xl
                border
                border-white/20
                bg-white/10
                px-10
                text-base
                font-semibold
                text-white
                backdrop-blur
                transition
                hover:bg-white/20
              "
            >

              <Mail className="mr-3 h-5 w-5" />

              sumit@shreegroup.io

            </a>

          </div>

          {/* Bottom Card */}

          <div className="mx-auto mt-20 max-w-4xl rounded-[36px] border border-white/10 bg-white/10 p-10 backdrop-blur">

            <Rocket className="mx-auto h-12 w-12 text-yellow-300" />

            <h3 className="mt-6 text-3xl font-black text-white">

              Don&apos;t See The Right Role?

            </h3>

            <p className="mt-5 text-lg leading-8 text-blue-100">

              Send us your resume anyway.

              We&apos;re always looking for talented developers,
              designers, marketers and business professionals
              who want to build innovative technology products.

            </p>

            <a
              href="mailto:sumit@shreegroup.io"
              className="
                mt-8
                inline-flex
                items-center
                rounded-xl
                bg-white
                px-8
                py-4
                font-semibold
                text-[#0D1B5E]
                transition
                hover:bg-blue-50
              "
            >

              <Send className="mr-3 h-5 w-5" />

              Send Your Resume

            </a>

          </div>

        </div>

      </div>

    </section>
  );
}