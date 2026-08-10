"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Can I request a live demo before purchasing?",
    answer:
      "Yes. We offer a free product demonstration so you can explore the features, understand how the product works and determine whether it fits your business requirements.",
  },
  {
    question: "Are your products cloud-based?",
    answer:
      "Yes. Our products are cloud-based and can be securely accessed from anywhere using a web browser or supported mobile devices.",
  },
  {
    question: "Can your products be customized?",
    answer:
      "Absolutely. We can customize workflows, branding, modules and integrations to match your business processes.",
  },
  {
    question: "Do you provide installation and onboarding?",
    answer:
      "Yes. Our team assists with setup, data migration, onboarding sessions and user training to ensure a smooth transition.",
  },
  {
    question: "Do you provide ongoing support?",
    answer:
      "Yes. We provide continuous technical support, maintenance, feature enhancements and regular product updates.",
  },
  {
    question: "Can multiple products work together?",
    answer:
      "Yes. Our vision is to create a connected business ecosystem where our products integrate seamlessly and share data efficiently.",
  },
  {
    question: "Are your products suitable for small businesses?",
    answer:
      "Yes. Our products are designed to support startups, small businesses and enterprises with solutions that scale as your business grows.",
  },
  {
    question: "How do I get started?",
    answer:
      "Simply contact our team for a free consultation. We&apos;ll understand your business needs, recommend the right products and schedule a live demonstration.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative overflow-hidden bg-white py-24">

      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">

        <div className="absolute left-[-180px] top-20 h-[400px] w-[400px] rounded-full bg-blue-50 blur-[140px]" />

        <div className="absolute right-[-180px] bottom-0 h-[400px] w-[400px] rounded-full bg-sky-50 blur-[140px]" />

      </div>

      <div className="relative mx-auto max-w-5xl px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            FREQUENTLY ASKED QUESTIONS
          </span>

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">

            Questions?

            <span className="text-[#2563EB]"> We Have Answers.</span>

          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-600">

            Everything you need to know before choosing
            Shree Tech products for your business.

          </p>

        </div>

        {/* FAQ */}

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => {

            const isOpen = open === index;

            return (

              <div
                key={faq.question}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
              >

                <button
                  onClick={() =>
                    setOpen(isOpen ? null : index)
                  }
                  className="
                    flex
                    w-full
                    items-center
                    justify-between
                    px-8
                    py-6
                    text-left
                    transition
                    hover:bg-slate-50
                  "
                >

                  <h3 className="pr-6 text-lg font-bold text-slate-900">

                    {faq.question}

                  </h3>

                  <ChevronDown
                    className={`h-6 w-6 text-[#2563EB] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />

                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    isOpen
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >

                  <div className="overflow-hidden">

                    <p className="px-8 pb-7 leading-8 text-slate-600">

                      {faq.answer}

                    </p>

                  </div>

                </div>

              </div>

            );

          })}

        </div>

        {/* Bottom */}

        <div className="mt-16 rounded-[32px] bg-gradient-to-r from-[#0D1B5E] via-[#1D4ED8] to-[#2563EB] p-10 text-center text-white shadow-2xl">

          <h3 className="text-3xl font-black">

            Still Have Questions?

          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-blue-100">

            Our product specialists are ready to help you
            choose the right solution for your business.

          </p>

        </div>

      </div>

    </section>
  );
}