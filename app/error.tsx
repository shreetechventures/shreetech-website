"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl sm:text-5xl font-black text-[#2563EB]">
          Something went wrong
        </h1>

        <p className="mt-6 text-lg text-slate-600">
          We encountered an unexpected error. Please try again or return to the homepage.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <button
            onClick={reset}
            className="rounded-xl bg-[#0D1B5E] px-8 py-3 font-semibold text-white hover:bg-[#17367F]"
          >
            Try Again
          </button>

          <Link
            href="/"
            className="rounded-xl border border-blue-200 px-8 py-3 font-semibold text-[#2563EB] hover:bg-blue-50"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}