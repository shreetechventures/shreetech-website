import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  ArrowRight,
  Mail,
  MapPin,
  Phone,
  Clock3,
  MessageCircle,
} from "lucide-react";

export default function ContactHero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Background */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-52 -top-52 h-[520px] w-[520px] rounded-full bg-blue-100/60 blur-[140px]" />

        <div className="absolute -right-48 top-20 h-[420px] w-[420px] rounded-full bg-blue-50 blur-[120px]" />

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

      <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">
        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <div>
            <div className="inline-flex items-center rounded-full border border-blue-100 bg-blue-50 px-5 py-2">
              <span className="mr-3 h-2 w-2 rounded-full bg-[#2563EB]" />

              <span className="text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
                CONTACT US
              </span>
            </div>

            <h1 className="mt-8 text-3xl sm:text-5xl font-black leading-tight tracking-tight text-slate-900 lg:text-6xl">
              Let&apos;s Build
              <br />
              <span className="bg-gradient-to-r from-[#2563EB] to-[#0D1B5E] bg-clip-text text-transparent">
                Something Great
              </span>
              <br />
              Together.
            </h1>

            <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600">
              Whether you&apos;re looking for a professional website,
              custom software, AI automation, HRMS or digital
              marketing, we&apos;d love to hear about your business.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact#contact-form"
                className="
                  inline-flex
                  h-14
                  items-center
                  rounded-xl
                  bg-[#0D1B5E]
                  px-8
                  font-semibold
                  text-white
                  transition
                  hover:bg-[#153080]
                "
              >
                <MessageCircle className="mr-3 h-5 w-5" />
                Start Your Project
              </Link>

              <Link
                href="tel:+919185040789"
                className="
                  inline-flex
                  h-14
                  items-center
                  rounded-xl
                  border
                  border-blue-200
                  bg-white
                  px-8
                  font-semibold
                  text-[#2563EB]
                  transition
                  hover:bg-blue-50
                "
              >
                <Phone className="mr-3 h-5 w-5" />
                Call Now
              </Link>
            </div>
          </div>

          {/* Right */}

          <div className="rounded-[32px] border border-slate-200 bg-white p-10 shadow-xl">
            <div className="space-y-8">

              <div className="flex items-start gap-5">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <Phone className="h-6 w-6 text-[#2563EB]" />
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    Call Us
                  </p>

                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="mt-1 block font-medium text-[#2563EB] hover:text-[#0D1B5E]"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <Mail className="h-6 w-6 text-[#2563EB]" />
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    Email Us
                  </p>

                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="mt-1 block break-all font-medium text-[#2563EB] hover:text-[#0D1B5E]"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <MapPin className="h-6 w-6 text-[#2563EB]" />
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    Visit Office
                  </p>

                  <Link
                    href="https://maps.google.com/?q=Kodoli,Satara,Maharashtra"
                    target="_blank"
                    className="mt-1 inline-block font-medium text-[#2563EB] hover:text-[#0D1B5E]"
                  >
                    P 122, New MIDC, Kodoli, Satara
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="rounded-2xl bg-blue-50 p-4">
                  <Clock3 className="h-6 w-6 text-[#2563EB]" />
                </div>

                <div>
                  <p className="font-semibold text-slate-900">
                    Working Hours
                  </p>

                  <p className="mt-1 text-slate-600">
                    {siteConfig.hours.days}
                    <br />
                    {siteConfig.hours.time}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl bg-blue-50 p-6">
              <h2 className="font-bold text-slate-900">
                Free Consultation
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                Let&apos;s discuss your project, understand your
                business goals and recommend the right
                technology solution.
              </p>

              <Link
                href="/contact#contact-form"
                className="
                  mt-6
                  inline-flex
                  h-12
                  items-center
                  rounded-xl
                  bg-white
                  px-6
                  font-semibold
                  text-[#2563EB]
                  shadow-md
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:bg-blue-50
                  hover:shadow-lg
                "
              >
                Schedule a Free Consultation

                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}