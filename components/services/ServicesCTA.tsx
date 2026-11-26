import Link from "next/link";
import {
  ArrowRight,
  MessageCircle,
  Phone,
  Sparkles,
} from "lucide-react";

export default function ServicesCTA() {
  return (
    <section className="relative overflow-hidden py-24">

      {/* Background */}

      <div className="absolute inset-0 bg-gradient-to-br from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB]" />

      {/* Decorative Glow */}

      <div className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-white/10 blur-[160px]" />

      <div className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-300/20 blur-[180px]" />

      {/* Grid Pattern */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.05]
          [background-image:radial-gradient(#ffffff_1px,transparent_1px)]
          [background-size:26px_26px]
        "
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mx-auto max-w-4xl text-center">

          {/* Badge */}

          <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-6 py-3">

            <Sparkles className="mr-3 h-5 w-5 text-yellow-300" />

            <span className="text-xs font-bold uppercase tracking-[0.35em] text-white">
              READY TO GROW?
            </span>

          </div>

          {/* Heading */}

          <h2 className="mt-8 text-3xl sm:text-5xl font-black leading-tight text-white lg:text-6xl">

            Let&apos;s Build Your

            <br />

            Next Digital Success.

          </h2>

          {/* Description */}

          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-blue-100">

            Whether you need a professional website,
            enterprise software, AI automation,
            HRMS, CRM or digital marketing,
            we&apos;re ready to turn your vision into reality.

          </p>

          {/* Buttons */}

          <div className="mt-12 flex flex-wrap justify-center gap-5">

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
                shadow-xl
                transition
                hover:-translate-y-1
              "
            >
              <MessageCircle className="mr-3 h-5 w-5" />

              Get Free Consultation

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

              Call Now
            </Link>

          </div>

          {/* Bottom Features */}

          <div className="mt-16 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">

              <h3 className="text-3xl font-black text-white">
                Free
              </h3>

              <p className="mt-3 text-blue-100">
                Business Consultation
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">

              <h3 className="text-3xl font-black text-white">
                Custom
              </h3>

              <p className="mt-3 text-blue-100">
                Tailored Technology Solutions
              </p>

            </div>

            <div className="rounded-2xl border border-white/10 bg-white/10 p-6 backdrop-blur">

              <h3 className="text-3xl font-black text-white">
                Ongoing
              </h3>

              <p className="mt-3 text-blue-100">
                Support & Partnership
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}