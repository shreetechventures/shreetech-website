import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Container, Section } from "@/components/shared";

export default function CTA() {
  return (
    <Section
      id="contact-cta"
      className="bg-gradient-to-br from-[#0D1B5E] via-[#1E3A8A] to-[#2563EB]"
    >
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-100">
            READY TO GROW?
          </span>

          <h2 className="mt-8 text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
            Let&apos;s Build Something
            <br />
            Amazing Together.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-blue-100">
            Whether you need a professional website, custom software, AI
            automation or digital marketing, we&apos;re ready to help your business
            move forward.
          </p>

          <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link
              href="/contact"
              className="inline-flex items-center rounded-2xl bg-white px-8 py-4 font-semibold text-[#0D1B5E] transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            >
              Discuss Your Project

              <ArrowRight className="ml-3 h-5 w-5" />
            </Link>

            <Link
              href="/products"
              className="inline-flex items-center rounded-2xl border border-white/30 px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#0D1B5E]"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}