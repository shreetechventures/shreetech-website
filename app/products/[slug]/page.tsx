import type { Metadata } from "next";

import Link from "next/link";

import {
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";

import { notFound } from "next/navigation";

import JsonLd from "@/components/seo/JsonLd";
import { ogImage } from "@/lib/seo";

import {
  getProductPage,
  productPages,
} from "@/content/product-pages";

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return productPages.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  const product = getProductPage(slug);

  if (!product) {
    return {};
  }

  const url = `https://shreetech.in/products/${product.slug}`;

  return {
    title: product.metaTitle,

    description: product.metaDescription,

    alternates: {
      canonical: url,
    },

    openGraph: {
      type: "website",
      url,
      title: product.metaTitle,
      description: product.metaDescription,
      siteName: "Shree Tech Softwares Pvt. Ltd.",
      images: [ogImage],
    },

    twitter: {
      card: "summary_large_image",
      title: product.metaTitle,
      description: product.metaDescription,
      images: [ogImage.url],
    },
  };
}

export default async function ProductPage({
  params,
}: ProductPageProps) {
  const { slug } = await params;

  const product = getProductPage(slug);

  if (!product) {
    notFound();
  }

  const pageUrl =
    `https://shreetech.in/products/${product.slug}`;

  const productSchema = {
    "@context": "https://schema.org",
    ...(product.kind === "service"
      ? {
          "@type": "Service",
          serviceType: product.name,
          areaServed: { "@type": "Country", name: "India" },
        }
      : {
          "@type": "SoftwareApplication",
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
        }),

    name: product.name,

    description: product.metaDescription,

    url: pageUrl,

    provider: {
      "@type": "Organization",
      name: "Shree Tech Softwares Pvt. Ltd.",
      url: "https://shreetech.in",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",

    "@type": "BreadcrumbList",

    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://shreetech.in",
      },

      {
        "@type": "ListItem",
        position: 2,
        name: "Products",
        item: "https://shreetech.in/products",
      },

      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",

    "@type": "FAQPage",

    mainEntity: product.faq.map((item) => ({
      "@type": "Question",

      name: item.question,

      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd
        data={[
          productSchema,
          breadcrumbSchema,
          faqSchema,
        ]}
      />

      <div>
        {/* HERO */}

        <section className="bg-gradient-to-b from-blue-50 to-white py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="mb-8 text-sm text-slate-500"
            >
              <Link
                href="/"
                className="hover:text-blue-600"
              >
                Home
              </Link>

              <span className="mx-2">/</span>

              <Link
                href="/products"
                className="hover:text-blue-600"
              >
                Products
              </Link>

              <span className="mx-2">/</span>

              <span className="text-slate-800">
                {product.name}
              </span>
            </nav>

            <div className="max-w-4xl">
              <p className="mb-4 font-semibold uppercase tracking-wider text-blue-600">
                {product.eyebrow}
              </p>

              <h1 className="text-4xl font-bold tracking-tight text-slate-950 md:text-6xl">
                {product.title}
              </h1>

              <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600 md:text-xl">
                {product.description}
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                {product.externalUrl ? (
                  <a
                    href={product.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    Explore {product.name}

                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                ) : (
                  <Link
                    href={`/contact?service=${product.slug}`}
                    className="inline-flex items-center rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
                  >
                    Discuss Your Requirements

                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                )}

                <Link
                  href={`/contact?service=${product.slug}`}
                  className="inline-flex items-center rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-800 transition hover:border-blue-600 hover:text-blue-600"
                >
                  Contact Shree Tech
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES */}

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="max-w-3xl">
              <p className="font-semibold text-blue-600">
                Capabilities
              </p>

              <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
                Everything your business needs in one platform
              </h2>
            </div>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {product.features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <CheckCircle2 className="h-6 w-6 text-blue-600" />

                  <h3 className="mt-4 font-semibold text-slate-900">
                    {feature}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BENEFITS */}

        <section className="bg-slate-50 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
            <div>
              <p className="font-semibold text-blue-600">
                Business Benefits
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl">
                Designed to improve business efficiency
              </h2>

              <p className="mt-5 leading-7 text-slate-600">
                Shree Tech builds practical business
                software designed around real operational
                workflows instead of forcing businesses
                to rely on disconnected tools and manual
                processes.
              </p>
            </div>

            <div className="space-y-4">
              {product.benefits.map((benefit) => (
                <div
                  key={benefit}
                  className="flex items-start rounded-xl bg-white p-5 shadow-sm"
                >
                  <CheckCircle2 className="mr-3 mt-0.5 h-5 w-5 shrink-0 text-green-600" />

                  <span className="font-medium text-slate-800">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INDUSTRIES */}

        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-bold text-slate-950">
              Who can use {product.name}?
            </h2>

            <p className="mt-4 max-w-3xl text-slate-600">
              {product.name} can support businesses
              across multiple industries that need better
              control, visibility and digital workflows.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {product.industries.map((industry) => (
                <span
                  key={industry}
                  className="rounded-full bg-blue-50 px-5 py-2 font-medium text-blue-700"
                >
                  {industry}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}

        <section className="bg-slate-50 py-20">
          <div className="mx-auto max-w-4xl px-6">
            <div className="text-center">
              <p className="font-semibold text-blue-600">
                FAQ
              </p>

              <h2 className="mt-2 text-3xl font-bold text-slate-950 md:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-12 space-y-5">
              {product.faq.map((item) => (
                <article
                  key={item.question}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <h3 className="text-lg font-semibold text-slate-900">
                    {item.question}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-600">
                    {item.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}

        <section className="py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="rounded-3xl bg-slate-950 px-8 py-12 text-center md:px-14">
              <h2 className="text-3xl font-bold text-white md:text-4xl">
                Looking for {product.name} for your
                business?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-300">
                Talk to Shree Tech about your business
                requirements and find the right digital
                solution for your organization.
              </p>

              <Link
                href={`/contact?service=${product.slug}`}
                className="mt-8 inline-flex items-center rounded-xl bg-blue-600 px-7 py-3 font-semibold text-white hover:bg-blue-500"
              >
                Talk to Shree Tech

                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}