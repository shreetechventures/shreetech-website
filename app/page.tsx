import type { Metadata } from "next";
import Link from "next/link";

import Hero from "@/components/hero";
import BusinessGoals from "@/components/business-goals";
import WhyShreeTech from "@/components/why-shree-tech";
import Solutions from "@/components/solutions";
import { ProductsGrid } from "@/components/products";
import SuccessStories from "@/components/success-stories";
import CTA from "@/components/cta";
import GoogleReviews from "@/components/reviews/GoogleReviews";

import { seo } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { ogImage } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: seo.defaultTitle },
  description: seo.description,
  alternates: { canonical: siteConfig.url },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: seo.defaultTitle,
    description: seo.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.defaultTitle,
    description: seo.description,
    images: [ogImage.url],
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <BusinessGoals />
      <WhyShreeTech />
      <Solutions />
      <ProductsGrid />
      <SuccessStories />
      <GoogleReviews />
      <section className="bg-white py-16 sm:py-20" aria-labelledby="local-intro">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 id="local-intro" className="text-2xl font-black text-slate-900 sm:text-4xl">
            Your Software Company in Satara
          </h2>
          <p className="mt-5 text-lg leading-8 text-slate-600">
            Shree Tech Softwares Pvt. Ltd. is an IT company in Satara, Maharashtra. We build
            websites, mobile apps, CRM, HRMS and custom software for local
            businesses and growing companies across Maharashtra.
          </p>
          <p className="mt-5 text-slate-600">
            <Link href="/it-company-in-satara" className="font-semibold text-[#2563EB] underline">
              Learn about our IT services in Satara
            </Link>
            {" · "}
            <Link href="/careers" className="font-semibold text-[#2563EB] underline">
              IT jobs in Satara
            </Link>
          </p>
        </div>
      </section>
      <CTA />
    </>
  );
}
