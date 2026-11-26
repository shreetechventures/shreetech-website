import Link from "next/link";
import { ArrowRight, MessageCircle, Rocket } from "lucide-react";

export default function CaseStudiesCTA() {
  return (
    <section className="relative overflow-hidden py-24">

      <div className="absolute inset-0 bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB]" />

      <div className="relative mx-auto max-w-5xl px-6 text-center text-white">

        <Rocket className="mx-auto h-14 w-14" />

        <h2 className="mt-8 text-3xl sm:text-5xl font-black">

          Ready To Build
          <br />
          Your Next Digital Product?

        </h2>

        <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-blue-100">

          Whether you&apos;re planning a custom software solution,
          AI-powered automation, HRMS, CRM or a modern web platform,
          we&apos;re ready to help turn your ideas into reality.

        </p>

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
              font-semibold
              text-[#0D1B5E]
              transition
              hover:-translate-y-1
            "
          >
            <MessageCircle className="mr-3 h-5 w-5" />

            Start Your Project

            <ArrowRight className="ml-3 h-5 w-5" />

          </Link>

          <Link
            href="/portfolio"
            className="
              inline-flex
              h-16
              items-center
              rounded-2xl
              border
              border-white/20
              bg-white/10
              px-10
              font-semibold
              text-white
              backdrop-blur
              transition
              hover:bg-white/20
            "
          >
            View Our Products
          </Link>

        </div>

      </div>

    </section>
  );
}