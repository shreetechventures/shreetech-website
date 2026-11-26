import type { ReactNode } from "react";

import Link from "next/link";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

interface LegalPageProps {
  title: string;
  intro: string;
  updated: string;
  path: string;
  children: ReactNode;
}

/** Shared, readable layout for policy pages. */
export default function LegalPage({
  title,
  intro,
  updated,
  path,
  children,
}: LegalPageProps) {
  return (
    <>
      <BreadcrumbSchema items={[{ name: title, path }]} />

      <section className="bg-gradient-to-b from-[#F8FBFF] to-white py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
            <Link href="/" className="hover:text-[#2563EB]">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-slate-700">{title}</span>
          </nav>

          <h1 className="mt-6 text-3xl font-black tracking-tight text-slate-900 sm:text-5xl">
            {title}
          </h1>

          <p className="mt-4 text-sm font-medium text-slate-500">
            Last updated: {updated}
          </p>

          <p className="mt-6 text-lg leading-8 text-slate-600">{intro}</p>

          <div className="mt-12 space-y-10 text-slate-600 [&_a]:font-semibold [&_a]:text-[#2563EB] [&_a]:underline [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_li]:leading-7 [&_p]:leading-8 [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
