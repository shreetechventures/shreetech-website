import Image from "next/image";
import Link from "next/link";
import { Clock3, Mail, MapPin, Phone } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
} from "react-icons/fa";

import { Container } from "@/components/shared";

import { productPages } from "@/content/product-pages";
import { siteConfig } from "@/config/site";

const services = [
  { label: "Website Development", href: "/services" },
  { label: "Custom Software", href: "/services" },
  { label: "Mobile Apps", href: "/services" },
  { label: "AI Automation", href: "/services" },
  { label: "Digital Marketing", href: "/services" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "IT Company in Satara", href: "/it-company-in-satara" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { key: "linkedin", label: "LinkedIn", Icon: FaLinkedin, hover: "hover:bg-blue-600" },
  { key: "instagram", label: "Instagram", Icon: FaInstagram, hover: "hover:bg-pink-600" },
  { key: "facebook", label: "Facebook", Icon: FaFacebook, hover: "hover:bg-blue-500" },
  { key: "youtube", label: "YouTube", Icon: FaYoutube, hover: "hover:bg-red-600" },
] as const;

const linkClass =
  "inline-block py-1.5 text-slate-400 transition-colors hover:text-white focus-visible:text-white";

export default function Footer() {
  const activeSocials = socials.filter((item) => siteConfig.social[item.key]);
  const { trust } = siteConfig;

  return (
    <footer className="bg-slate-950 text-white" aria-label="Site footer">
      <Container>
        <div className="grid gap-12 py-16 sm:py-20 md:grid-cols-2 lg:grid-cols-12">
          {/* Company */}
          <div className="md:col-span-2 lg:col-span-4">
            <Link href="/" aria-label={`${siteConfig.shortName} home`} className="inline-block">
              <span className="inline-flex rounded-2xl bg-white px-4 py-3">
                <Image
                  src="/images/logo.png"
                  alt={siteConfig.name}
                  width={88}
                  height={50}
                  className="h-16 w-auto object-contain"
                />
              </span>
            </Link>

            <p className="mt-6 max-w-sm leading-7 text-slate-400">
              {siteConfig.tagline}. We build modern software, AI solutions and
              digital products that help businesses grow.
            </p>

            <address className="mt-8 space-y-4 not-italic">
              <div className="flex items-start gap-3 text-slate-300">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div className="space-y-1">
                  {siteConfig.phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="block py-1.5 transition-colors hover:text-white"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div className="space-y-1">
                  {siteConfig.emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="block break-all py-1.5 transition-colors hover:text-white"
                    >
                      {email}
                    </a>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-3 text-slate-300">
                <Clock3 className="mt-1 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <span>
                  {siteConfig.hours.daysShort}, {siteConfig.hours.time}
                </span>
              </div>

              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(siteConfig.address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-slate-300 transition-colors hover:text-white"
              >
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </a>
            </address>
          </div>

          {/* Services */}
          <nav aria-label="Services" className="lg:col-span-2 lg:col-start-6">
            <h3 className="text-lg font-bold">Services</h3>
            <ul className="mt-6 space-y-1">
              {services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Products */}
          <nav aria-label="Products" className="lg:col-span-3">
            <h3 className="text-lg font-bold">Products</h3>
            <ul className="mt-6 space-y-1">
              {productPages.map((product) => (
                <li key={product.slug}>
                  <Link href={`/products/${product.slug}`} className={linkClass}>
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company" className="lg:col-span-2">
            <h3 className="text-lg font-bold">Company</h3>
            <ul className="mt-6 space-y-1">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`https://wa.me/${siteConfig.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                className="rounded-xl bg-slate-800 p-3 transition-colors hover:bg-green-600"
              >
                <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
              </a>

              {activeSocials.map(({ key, label, Icon, hover }) => (
                <a
                  key={key}
                  href={siteConfig.social[key]}
                  target="_blank"
                  rel="noopener noreferrer me"
                  aria-label={`${siteConfig.shortName} on ${label}`}
                  className={`rounded-xl bg-slate-800 p-3 transition-colors ${hover}`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              ))}
            </div>
          </nav>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800 pb-24 pt-8 text-center text-sm text-slate-500 md:flex-row md:pb-8 md:text-left">
          <p>
            © {new Date().getFullYear()} {siteConfig.name} All rights reserved.
            {trust.cin && <> CIN: {trust.cin}.</>}
            {trust.gstin && <> GSTIN: {trust.gstin}.</>}
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy-policy" className="inline-block py-2 transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="inline-block py-2 transition-colors hover:text-white">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </Container>
    </footer>
  );
}
