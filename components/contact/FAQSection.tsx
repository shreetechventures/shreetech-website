"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { contactFaqs } from "@/content/faqs";

const faqs = contactFaqs;

export default function FAQSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="bg-slate-50 py-24">

      <div className="mx-auto max-w-5xl px-6">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
            Frequently Asked Questions
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Got
            <span className="text-[#2563EB]"> Questions?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Here are some of the most common questions our clients ask before
            starting a project.
          </p>

        </div>

        {/* FAQ */}

        <div className="mt-16 space-y-5">

          {faqs.map((faq, index) => {

            const active = open === index;

            return (
              <div
                key={faq.question}
                className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300"
              >

                <button
                  onClick={() =>
                    setOpen(active ? -1 : index)
                  }
                  className="flex w-full items-center justify-between p-7 text-left"
                >

                  <span className="text-lg font-bold text-slate-900">
                    {faq.question}
                  </span>

                  <ChevronDown
                    className={`h-6 w-6 text-[#2563EB] transition-transform duration-300 ${
                      active ? "rotate-180" : ""
                    }`}
                  />

                </button>

                <div
                  className={`grid transition-all duration-300 ${
                    active
                      ? "grid-rows-[1fr]"
                      : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">

                    <p className="px-7 pb-7 leading-8 text-slate-600">
                      {faq.answer}
                    </p>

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