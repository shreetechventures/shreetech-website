import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
  Rocket,
  CheckCircle2,
} from "lucide-react";

const benefits = [
  "Free Business Consultation",
  "Custom Technology Roadmap",
  "Product Demonstration",
];

export default function PortfolioCTA() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB]" />

      {/* Decorative Glow */}

      <div className="absolute -left-52 top-0 h-[520px] w-[520px] rounded-full bg-white/10 blur-[180px]" />

      <div className="absolute -right-52 bottom-0 h-[520px] w-[520px] rounded-full bg-blue-300/20 blur-[180px]" />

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
              LET&apos;S BUILD SOMETHING AMAZING
            </span>

          </div>

          {/* Heading */}

          <h2 className="mt-8 text-3xl sm:text-5xl font-black leading-tight text-white lg:text-6xl">

            Ready To Become

            <br />

            Our Next Success Story?

          </h2>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-blue-100">

            Whether you&apos;re planning a website,
            HRMS, CRM, AI solution or a completely
            custom software platform, our team is ready
            to help bring your vision to life.

          </p>

          {/* Benefits */}

          <div className="mt-12 flex flex-wrap justify-center gap-6">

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

              <MessageCircle className="mr-3 h-5 w-5" />

              Start Your Project

              <ArrowRight className="ml-3 h-5 w-5" />

            </Link>

            <Link
              href="tel:+919185040789"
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

              <Phone className="mr-3 h-5 w-5" />

              Talk To Our Team

            </Link>

          </div>

          {/* Bottom Card */}

          <div className="mx-auto mt-20 max-w-4xl rounded-[36px] border border-white/10 bg-white/10 p-10 backdrop-blur">

            <Rocket className="mx-auto h-12 w-12 text-yellow-300" />

            <h3 className="mt-6 text-3xl font-black text-white">

              From Idea To Successful Product

            </h3>

            <p className="mt-5 text-lg leading-8 text-blue-100">

              We don&apos;t simply develop software.
              We partner with businesses to design,
              build and scale digital solutions that
              deliver measurable business value.

            </p>

          </div>

        </div>

      </div>

    </section>
  );
}