import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { productCatalog } from "@/content/product-catalog";

interface ProductsGridProps {
  /**
   * "home": the compact set used on the landing page (4 columns on wide screens).
   * "all": every product and service (used on the Products page, 3 columns).
   */
  variant?: "home" | "all";
}

export default function ProductsGrid({ variant = "home" }: ProductsGridProps) {
  const products =
    variant === "all"
      ? productCatalog
      : productCatalog.filter((product) => product.onHome);

  return (
    <section className="relative overflow-hidden bg-white py-24">

      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-blue-50 blur-[150px]" />

      <div className="absolute right-0 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-50 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            OUR PRODUCTS
          </span>

          <h2 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900 lg:text-5xl">
            Products That Help
            <span className="text-[#2563EB]"> Businesses Grow</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Explore our growing ecosystem of software products designed to
            simplify operations, improve customer engagement and accelerate
            digital transformation.
          </p>

        </div>

        {/* Grid */}

        <div
          className={`mt-20 grid gap-8 md:grid-cols-2 ${
            variant === "all" ? "lg:grid-cols-3" : "xl:grid-cols-4"
          }`}
        >

          {products.map((product) => {

            const Icon = product.icon;
            const isLive = product.status === "Live";

            return (

              <div
                key={product.slug}
                className="
                  group
                  relative
                  flex
                  flex-col
                  rounded-[30px]
                  border
                  border-slate-200
                  bg-white
                  p-8
                  shadow-sm
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:border-blue-200
                  hover:shadow-2xl
                "
              >

                {/* Top */}

                <div className="flex items-start justify-between">

                  <div
                    className="
                      flex
                      h-16
                      w-16
                      items-center
                      justify-center
                      rounded-2xl
                      bg-blue-50
                      transition-all
                      duration-300
                      group-hover:bg-[#2563EB]
                    "
                  >

                    <Icon
                      className="
                        h-8
                        w-8
                        text-[#2563EB]
                        transition-all
                        duration-300
                        group-hover:text-white
                      "
                    />

                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      product.kind
                        ? "bg-blue-100 text-[#2563EB]"
                        : isLive
                          ? "bg-green-100 text-green-700"
                          : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {product.kind ?? product.status}
                  </span>

                </div>

                {/* Title */}

                <h3 className="mt-8 text-2xl font-bold text-slate-900">
                  {variant === "all" ? (
                    <Link
                      href={`/products/${product.slug}`}
                      className="after:absolute after:inset-0 focus-visible:outline-offset-4"
                    >
                      {product.title}
                    </Link>
                  ) : (
                    product.title
                  )}
                </h3>

                {/* Description */}

                <p className="mt-5 leading-7 text-slate-600">
                  {product.description}
                </p>

                {/* Features */}

                <div className="mt-8 space-y-3">

                  {product.features.map((feature) => (

                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >

                      <div className="h-2 w-2 rounded-full bg-[#2563EB]" />

                      <span className="text-sm font-medium text-slate-700">
                        {feature}
                      </span>

                    </div>

                  ))}

                </div>

                {/* CTA */}

                <div className="relative z-10 mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-3 pt-8">

                  <Link
                    href={
                      variant === "all"
                        ? `/products/${product.slug}`
                        : isLive
                          ? "/contact"
                          : "#"
                    }
                    className="inline-flex items-center font-semibold text-[#2563EB]"
                  >
                    {variant === "all" ? "Learn More" : "Request Demo"}
                    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                  </Link>

                  {product.website && (
                    <a
                      href={product.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-medium text-slate-500 transition-colors hover:text-[#2563EB]"
                    >
                      {product.websiteLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  )}

                </div>

              </div>

            );

          })}

        </div>

      </div>

    </section>
  );
}