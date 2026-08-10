import Link from "next/link";
import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";

import { Container } from "@/components/shared";

const services = [
  "Website Development",
  "Custom Software",
  "Mobile Apps",
  "AI Automation",
  "Digital Marketing",
];

const products = [
  "Smart Business Card",
  "Smart Review System",
  "HRMS",
  "AI Poster Generator",
];

const company = [
  { label: "About", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <Container>
        <div className="grid gap-12 py-20 lg:grid-cols-5">

          {/* Company */}

          <div className="lg:col-span-2">

            <h2 className="text-3xl font-bold">
              Shree Tech
            </h2>

            <p className="mt-6 max-w-md leading-8 text-slate-400">
              Building modern software, AI solutions and digital products
              that help businesses grow.
            </p>

            <div className="mt-8 space-y-4">

              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="h-5 w-5 text-blue-400" />
                <span>+91 75880 57425</span>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="h-5 w-5 text-blue-400" />
                <span>sales.it@shreegroup.io</span>
              </div>

              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="h-5 w-5 text-blue-400" />
                <span>Satara, Maharashtra, India</span>
              </div>

            </div>

          </div>

          {/* Services */}

          <div>

            <h3 className="font-bold text-lg">
              Services
            </h3>

            <ul className="mt-6 space-y-3">

              {services.map((service) => (
                <li key={service}>
                  <span className="text-slate-400">
                    {service}
                  </span>
                </li>
              ))}

            </ul>

          </div>

          {/* Products */}

          <div>

            <h3 className="font-bold text-lg">
              Products
            </h3>

            <ul className="mt-6 space-y-3">

              {products.map((product) => (
                <li key={product}>
                  <span className="text-slate-400">
                    {product}
                  </span>
                </li>
              ))}

            </ul>

          </div>

          {/* Company */}

          <div>

            <h3 className="font-bold text-lg">
              Company
            </h3>

            <ul className="mt-6 space-y-3">

              {company.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-400 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}

            </ul>

            <div className="mt-8 flex gap-4">

              <Link
                href="#"
                className="rounded-xl bg-slate-800 p-3 transition hover:bg-blue-600"
              >
                <FaLinkedin   className="h-5 w-5" />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-slate-800 p-3 transition hover:bg-pink-600"
              >
                <FaInstagram   className="h-5 w-5" />
              </Link>

              <Link
                href="#"
                className="rounded-xl bg-slate-800 p-3 transition hover:bg-blue-500"
              >
                <FaFacebook   className="h-5 w-5" />
              </Link>

            </div>

          </div>

        </div>

        <div className="border-t border-slate-800 py-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Shree Tech Pvt. Ltd. All rights reserved.
        </div>

      </Container>
    </footer>
  );
}