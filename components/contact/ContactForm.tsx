"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SendHorizonal, CheckCircle2 } from "lucide-react";

import { siteConfig } from "@/config/site";

const SERVICE_OPTIONS = [
  {
    value: "web-development",
    label: "Website Development",
  },
  {
    value: "custom-software",
    label: "Custom Software",
  },
  {
    value: "mobile-app-development",
    label: "Mobile App Development",
  },
  {
    value: "ai-automation",
    label: "AI Automation",
  },
  {
    value: "digital-marketing",
    label: "Digital Marketing",
  },
  {
    value: "business-consulting",
    label: "Business Consulting",
  },
  {
    value: "hrms",
    label: "HRMS",
  },
];

export default function ContactForm() {
  const searchParams = useSearchParams();

  const defaultService = useMemo(() => {
    const service = searchParams.get("service");

    return (
      SERVICE_OPTIONS.find((item) => item.value === service)?.value ??
      "web-development"
    );
  }, [searchParams]);

  const [selectedService, setSelectedService] = useState(defaultService);

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      company: data.get("company"),
      service: data.get("service"),
      message: data.get("message"),
      website: data.get("website"), // honeypot, must stay empty
    };

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const result = await response.json().catch(() => null);

        throw new Error(
          result?.error ?? "Unable to send your enquiry. Please try again.",
        );
      }

      setSuccess(true);

      form.reset();

      setSelectedService(defaultService);
    } catch (err) {
      setError(
        (err instanceof Error ? err.message : "") ||
          "Unable to send your enquiry. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact-form" className="relative py-24 scroll-mt-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
            Send Us A Message
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Tell Us About
            <span className="text-[#2563EB]"> Your Project</span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Fill in the form below and our team will contact you within 24
            hours.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative mt-16 rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl lg:p-12"
        >
          {/* Honeypot: hidden from people, tempting to bots */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
            <label htmlFor="cf-website">Website</label>
            <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label htmlFor="cf-name" className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name *
              </label>

              <input
                id="cf-name" name="name"
                autoComplete="name"
                required
                placeholder="John Doe"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label htmlFor="cf-email" className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address *
              </label>

              <input
                id="cf-email" name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="john@example.com"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label htmlFor="cf-phone" className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number *
              </label>

              <input
                id="cf-phone" name="phone"
                type="tel"
                autoComplete="tel"
                required
                placeholder="+91 XXXXX XXXXX"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label htmlFor="cf-company" className="mb-2 block text-sm font-semibold text-slate-700">
                Company
              </label>

              <input
                id="cf-company" name="company"
                placeholder="Company Name"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="mt-6">
            <label htmlFor="cf-service" className="mb-2 block text-sm font-semibold text-slate-700">
              Service
            </label>

            <select
              id="cf-service" name="service"
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="h-14 w-full rounded-xl border border-slate-200 bg-white px-5 outline-none transition focus:border-[#2563EB]"
            >
              {SERVICE_OPTIONS.map((service) => (
                <option key={service.value} value={service.value}>
                  {service.label}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6">
            <label htmlFor="cf-message" className="mb-2 block text-sm font-semibold text-slate-700">
              Message *
            </label>

            <textarea
              id="cf-message" name="message"
              required
              rows={6}
              placeholder="Tell us about your project..."
              className="w-full rounded-xl border border-slate-200 p-5 outline-none transition focus:border-[#2563EB]"
            />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <input
              id="cf-consent"
              type="checkbox"
              required
              className="h-4 w-4 accent-[#2563EB]"
            />

            <label htmlFor="cf-consent" className="text-sm text-slate-600">
              I agree to the{" "}
              <Link href="/privacy-policy" className="font-semibold text-[#2563EB] underline">Privacy Policy</Link>{" "}
              and{" "}
              <Link href="/terms-of-service" className="font-semibold text-[#2563EB] underline">Terms of Service</Link>.
            </label>
          </div>

          {error && (
            <div role="alert" className="mt-6 rounded-xl bg-red-50 p-4 text-red-600">
              {error}{" "}
              You can also reach us on{" "}
              <a className="font-semibold underline" href={`tel:${siteConfig.phone}`}>
                {siteConfig.phoneDisplay}
              </a>{" "}
              or{" "}
              <a className="font-semibold underline" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>.
            </div>
          )}

          {success && (
            <div role="status" className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-green-700">
              <CheckCircle2 className="h-5 w-5" />
              Thank you! We&apos;ll contact you shortly.
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-8 inline-flex h-14 items-center rounded-xl bg-[#0D1B5E] px-8 font-semibold text-white transition hover:bg-[#17367F]"
          >
            <SendHorizonal className="mr-3 h-5 w-5" />

            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
