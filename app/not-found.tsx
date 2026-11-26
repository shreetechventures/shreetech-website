import type { Metadata } from "next";

import Link from "next/link";
import { Home, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white to-blue-50 px-6">
      <div className="max-w-2xl text-center">
        <p className="text-8xl font-black text-[#2563EB]">404</p>

        <h1 className="mt-6 text-2xl sm:text-4xl font-black text-slate-900">
          Page Not Found
        </h1>

        <p className="mt-6 text-lg leading-8 text-slate-600">
          Sorry, the page you're looking for doesn't exist or may have been moved.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="inline-flex h-14 items-center rounded-xl bg-[#0D1B5E] px-8 font-semibold text-white transition hover:bg-[#17367F]"
          >
            <Home className="mr-3 h-5 w-5" />
            Back to Home
          </Link>

          <Link
            href="/contact"
            className="inline-flex h-14 items-center rounded-xl border border-blue-200 bg-white px-8 font-semibold text-[#2563EB] transition hover:bg-blue-50"
          >
            <ArrowLeft className="mr-3 h-5 w-5" />
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}