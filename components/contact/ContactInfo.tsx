import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  ArrowRight,
} from "lucide-react";

interface ContactLine {
  label: string;
  href: string;
}

interface ContactItem {
  icon: typeof Phone;
  title: string;
  value?: string;
  /** Several clickable lines (e.g. two phone numbers). */
  lines?: ContactLine[];
  description: string;
  href?: string;
  showButton?: boolean;
}

const { hours } = siteConfig;

const contactItems: ContactItem[] = [
  {
    icon: Phone,
    title: "Call Us",
    lines: siteConfig.phones.map((phone) => ({
      label: phone.display,
      href: `tel:${phone.tel}`,
    })),
    description: `${hours.daysShort} | ${hours.time}`,
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: siteConfig.emails.map((email) => ({
      label: email,
      href: `mailto:${email}`,
    })),
    description: "We'll reply within 24 hours",
  },
  {
    icon: MapPin,
    title: "Visit Office",
    value: "P 122, New MIDC, Kodoli, Satara",
    description: "Maharashtra - 415004",
    href: "https://maps.google.com/?q=Kodoli,Satara,Maharashtra",
    showButton: true,
  },
  {
    icon: Clock3,
    title: "Business Hours",
    value: hours.days,
    description: hours.time,
  },
];

export default function ContactInfo() {
  return (
    <section className="relative py-24 bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
            Contact Information
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            We&apos;re Always Ready
            <span className="text-[#2563EB]"> To Help</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Reach us through any of the following channels.
            We&apos;d love to discuss your project.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {contactItems.map((item) => {
            const Icon = item.icon;

            const Card = (
              <div
                className="
                  group
                  h-full
                  rounded-3xl
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-xl
                "
              >
                <div
                  className="
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-2xl
                    bg-blue-50
                    transition
                    group-hover:bg-[#2563EB]
                  "
                >
                  <Icon className="h-8 w-8 text-[#2563EB] transition group-hover:text-white" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {item.title}
                </h3>

                {item.lines ? (
                  <div className="mt-4 space-y-1">
                    {item.lines.map((line) => (
                      <a
                        key={line.href}
                        href={line.href}
                        className="block break-words text-lg font-semibold text-[#2563EB] hover:text-[#0D1B5E]"
                      >
                        {line.label}
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="mt-4 break-words text-lg font-semibold text-[#2563EB]">
                    {item.value}
                  </p>
                )}

                <p className="mt-2 leading-7 text-slate-500">
                  {item.description}
                </p>

                {item.showButton && (
                  <div className="mt-8 flex items-center font-semibold text-[#2563EB]">
                    View on Google Maps

                    <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
                  </div>
                )}
              </div>
            );

            if (item.href) {
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="block"
                  target={
                    item.href.startsWith("http")
                      ? "_blank"
                      : undefined
                  }
                  rel={
                    item.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                >
                  {Card}
                </Link>
              );
            }

            return <div key={item.title}>{Card}</div>;
          })}
        </div>
      </div>
    </section>
  );
}