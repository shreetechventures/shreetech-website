// "use client";

// import { useState } from "react";
// import { SendHorizonal, CheckCircle2 } from "lucide-react";
// import { supabase } from "@/lib/supabase";

// export default function ContactForm() {
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState(false);
//   const [error, setError] = useState("");

//   async function handleSubmit(
//     e: React.FormEvent<HTMLFormElement>
//   ) {
//     e.preventDefault();

//     setLoading(true);
//     setError("");
//     setSuccess(false);

//     const form = e.currentTarget;
//     const data = new FormData(form);

//     const payload = {
//       type: "contact",
//       name: data.get("name"),
//       email: data.get("email"),
//       phone: data.get("phone"),
//       company: data.get("company"),
//       service: data.get("service"),
//       message: data.get("message"),
//     };

//     const { error } = await supabase
//       .from("form_submissions")
//       .insert(payload);

//     setLoading(false);

//     if (error) {
//       setError(
//         "Unable to send your enquiry. Please try again."
//       );
//       return;
//     }

//     setSuccess(true);
//     form.reset();
//   }

//   return (
//     <section
//       id="contact-form"
//       className="relative py-24 bg-white"
//     >
//       <div className="mx-auto max-w-4xl px-6">

//         <div className="text-center">

//           <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-xs font-bold tracking-[0.3em] text-[#2563EB] uppercase">
//             Send Us A Message
//           </span>

//           <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
//             Tell Us About
//             <span className="text-[#2563EB]">
//               {" "}
//               Your Project
//             </span>
//           </h2>

//           <p className="mt-5 text-lg leading-8 text-slate-600">
//             Fill in the form below and our team will
//             contact you within 24 hours.
//           </p>

//         </div>

//         <form
//           onSubmit={handleSubmit}
//           className="mt-16 rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl lg:p-12"
//         >

//           <div className="grid gap-6 md:grid-cols-2">

//             <div>

//               <label className="mb-2 block text-sm font-semibold text-slate-700">
//                 Full Name *
//               </label>

//               <input
//                 name="name"
//                 required
//                 placeholder="John Doe"
//                 className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
//               />

//             </div>

//             <div>

//               <label className="mb-2 block text-sm font-semibold text-slate-700">
//                 Email Address *
//               </label>

//               <input
//                 name="email"
//                 type="email"
//                 required
//                 placeholder="john@example.com"
//                 className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
//               />

//             </div>

//             <div>

//               <label className="mb-2 block text-sm font-semibold text-slate-700">
//                 Phone Number *
//               </label>

//               <input
//                 name="phone"
//                 required
//                 placeholder="+91 XXXXX XXXXX"
//                 className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
//               />

//             </div>

//             <div>

//               <label className="mb-2 block text-sm font-semibold text-slate-700">
//                 Company
//               </label>

//               <input
//                 name="company"
//                 placeholder="Company Name"
//                 className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
//               />

//             </div>

//           </div>

//           <div className="mt-6">

//             <label className="mb-2 block text-sm font-semibold text-slate-700">
//               Service
//             </label>

//             <select
//               name="service"
//               className="h-14 w-full rounded-xl border border-slate-200 bg-white px-5 outline-none transition focus:border-[#2563EB]"
//             >
//               <option>Website Development</option>
//               <option>Custom Software</option>
//               <option>Mobile App Development</option>
//               <option>AI Automation</option>
//               <option>HRMS</option>
//               <option>Digital Marketing</option>
//             </select>

//           </div>

//           <div className="mt-6">

//             <label className="mb-2 block text-sm font-semibold text-slate-700">
//               Message *
//             </label>

//             <textarea
//               name="message"
//               required
//               rows={6}
//               placeholder="Tell us about your project..."
//               className="w-full rounded-xl border border-slate-200 p-5 outline-none transition focus:border-[#2563EB]"
//             />

//           </div>

//           <div className="mt-8 flex items-center gap-3">

//             <input
//               type="checkbox"
//               required
//               className="h-4 w-4 accent-[#2563EB]"
//             />

//             <p className="text-sm text-slate-600">
//               I agree to the Privacy Policy and Terms
//               of Service.
//             </p>

//           </div>

//           {error && (
//             <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-600">
//               {error}
//             </div>
//           )}

//           {success && (
//             <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-green-700">

//               <CheckCircle2 className="h-5 w-5" />

//               Thank you! We&apos;ll contact you shortly.

//             </div>
//           )}

//           <button
//             disabled={loading}
//             className="mt-8 inline-flex h-14 items-center rounded-xl bg-[#0D1B5E] px-8 font-semibold text-white transition hover:bg-[#17367F]"
//           >

//             <SendHorizonal className="mr-3 h-5 w-5" />

//             {loading
//               ? "Sending..."
//               : "Send Message"}

//           </button>

//         </form>

//       </div>
//     </section>
//   );
// }

"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SendHorizonal, CheckCircle2 } from "lucide-react";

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
      type: "contact",
      name: data.get("name"),
      email: data.get("email"),
      phone: data.get("phone"),
      company: data.get("company"),
      service: data.get("service"),
      message: data.get("message"),
    };

    try {
      console.clear();
      console.log("New Contact Enquiry");
      console.table(payload);

      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSuccess(true);

      form.reset();

      setSelectedService(defaultService);
    } catch (err) {
      console.error(err);

      setError("Unable to send your enquiry. Please try again.");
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

          <h2 className="mt-6 text-4xl font-black text-slate-900 lg:text-5xl">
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
          className="mt-16 rounded-[32px] border border-slate-200 bg-white p-8 shadow-xl lg:p-12"
        >
          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Full Name *
              </label>

              <input
                name="name"
                required
                placeholder="John Doe"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Email Address *
              </label>

              <input
                name="email"
                type="email"
                required
                placeholder="john@example.com"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Phone Number *
              </label>

              <input
                name="phone"
                required
                placeholder="+91 XXXXX XXXXX"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Company
              </label>

              <input
                name="company"
                placeholder="Company Name"
                className="h-14 w-full rounded-xl border border-slate-200 px-5 outline-none transition focus:border-[#2563EB]"
              />
            </div>
          </div>

          <div className="mt-6">
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Service
            </label>

            <select
              name="service"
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
            <label className="mb-2 block text-sm font-semibold text-slate-700">
              Message *
            </label>

            <textarea
              name="message"
              required
              rows={6}
              placeholder="Tell us about your project..."
              className="w-full rounded-xl border border-slate-200 p-5 outline-none transition focus:border-[#2563EB]"
            />
          </div>

          <div className="mt-8 flex items-center gap-3">
            <input
              type="checkbox"
              required
              className="h-4 w-4 accent-[#2563EB]"
            />

            <p className="text-sm text-slate-600">
              I agree to the Privacy Policy and Terms of Service.
            </p>
          </div>

          {error && (
            <div className="mt-6 rounded-xl bg-red-50 p-4 text-red-600">
              {error}
            </div>
          )}

          {success && (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-green-50 p-4 text-green-700">
              <CheckCircle2 className="h-5 w-5" />
              Thank you! We&apos;ll contact you shortly.
            </div>
          )}

          <button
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
