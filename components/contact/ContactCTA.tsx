import Link from "next/link";
import {
  ArrowRight,
  Phone,
  Mail,
} from "lucide-react";

export default function ContactCTA() {
  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-100/40 blur-[180px]" />

        <div
          className="
            absolute
            inset-0
            opacity-[0.04]
            [background-image:radial-gradient(#2563EB_1px,transparent_1px)]
            [background-size:28px_28px]
          "
        />

      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div
          className="
            overflow-hidden
            rounded-[36px]
            bg-gradient-to-r
            from-[#0D1B5E]
            via-[#1D4ED8]
            to-[#2563EB]
            px-10
            py-16
            text-center
            text-white
            shadow-[0_40px_120px_rgba(37,99,235,.30)]

            lg:px-20
            lg:py-20
          "
        >

          {/* Badge */}

          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em]">
            Ready To Start?
          </span>

          {/* Heading */}

          <h2 className="mx-auto mt-8 max-w-4xl text-2xl sm:text-4xl font-black leading-tight lg:text-6xl">
            Let&apos;s Build Something
            <br />
            Amazing Together
          </h2>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-blue-100">
            Whether you need a website, custom software,
            AI automation, HRMS, mobile application or
            digital marketing, our team is ready to help
            transform your ideas into reality.
          </p>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap items-center justify-center gap-5">

            <Link
              href="tel:+919185040789"
              className="
                inline-flex
                h-14
                items-center
                rounded-xl
                bg-white
                px-8
                font-semibold
                text-[#0D1B5E]
                transition
                hover:scale-[1.03]
              "
            >
              <Phone className="mr-3 h-5 w-5" />

              Call Now

            </Link>

            <Link
              href="mailto:sales.it@shreegroup.io"
              className="
                inline-flex
                h-14
                items-center
                rounded-xl
                border
                border-white/30
                bg-white/10
                px-8
                font-semibold
                text-white
                transition
                hover:bg-white/20
              "
            >
              <Mail className="mr-3 h-5 w-5" />

              Email Us

            </Link>

          </div>

          {/* Bottom */}

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-blue-100">

            <span>
              ✓ Free Consultation
            </span>

            <span>
              ✓ Transparent Pricing
            </span>

            <span>
              ✓ Long-Term Support
            </span>

            <span>
              ✓ Trusted Technology Partner
            </span>

          </div>

          {/* Bottom Link */}

          <Link
            href="/services"
            className="mt-12 inline-flex items-center font-semibold text-white"
          >
            Explore Our Services

            <ArrowRight className="ml-2 h-5 w-5" />

          </Link>

        </div>

      </div>

    </section>
  );
}