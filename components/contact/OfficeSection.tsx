import Link from "next/link";
import { siteConfig } from "@/config/site";
import {
  Building2,
  MapPin,
  ArrowRight,
  Clock3,
} from "lucide-react";

const offices = [
  {
    title: "Head Office",
    city: "Kodoli, Satara",
    address:
      "Shree Tech Softwares Pvt. Ltd.\nP 122, New MIDC, Kodoli,\nSatara, Maharashtra - 415004",
    timing: `${siteConfig.hours.daysShort} | ${siteConfig.hours.time}`,
    map: "https://maps.google.com",
    primary: true,
  },
//   {
//     title: "Development Center",
//     city: "Pune",
//     address:
//       "Pune, Maharashtra\nBy Appointment Only",
//     timing: "Meeting by Appointment",
//     map: "https://maps.google.com",
//     primary: false,
//   },
];

export default function OfficeSection() {
  return (
    <section className="bg-white py-24">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="inline-flex rounded-full bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.3em] text-[#2563EB]">
            OUR OFFICES
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Visit
            <span className="text-[#2563EB]"> Shree Tech</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            Meet our team and discuss your project in person.
          </p>

        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-[1fr_1.3fr]">

          {/* Office Cards */}

          <div className="space-y-8">

            {offices.map((office) => (

              <div
                key={office.title}
                className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >

                <div className="flex items-center gap-4">

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${
                      office.primary
                        ? "bg-[#2563EB]"
                        : "bg-blue-50"
                    }`}
                  >

                    <Building2
                      className={`h-8 w-8 ${
                        office.primary
                          ? "text-white"
                          : "text-[#2563EB]"
                      }`}
                    />

                  </div>

                  <div>

                    <h3 className="text-xl font-bold text-slate-900">
                      {office.title}
                    </h3>

                    <p className="text-[#2563EB] font-medium">
                      {office.city}
                    </p>

                  </div>

                </div>

                <div className="mt-8 space-y-5">

                  <div className="flex gap-4">

                    <MapPin className="mt-1 h-5 w-5 text-[#2563EB]" />

                    <p className="whitespace-pre-line leading-7 text-slate-600">
                      {office.address}
                    </p>

                  </div>

                  <div className="flex gap-4">

                    <Clock3 className="mt-1 h-5 w-5 text-[#2563EB]" />

                    <p className="leading-7 text-slate-600">
                      {office.timing}
                    </p>

                  </div>

                </div>

                <Link
                  href={office.map}
                  target="_blank"
                  className="mt-8 inline-flex items-center font-semibold text-[#2563EB]"
                >
                  View on Google Maps

                  <ArrowRight className="ml-2 h-4 w-4" />

                </Link>

              </div>

            ))}

          </div>

          {/* Map */}

          <div className="overflow-hidden rounded-[32px] border border-slate-200 shadow-xl">

            <iframe
              title="Shree Tech Location"
              src="https://maps.google.com/maps?q=Satara&t=&z=13&ie=UTF8&iwloc=&output=embed"
              className="h-[700px] w-full border-0"
              loading="lazy"
            />

          </div>

        </div>

      </div>

    </section>
  );
}