import Link from "next/link";

import { siteConfig } from "@/config/site";

export default function Logo() {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} Home`}
      className="group inline-flex items-center gap-3"
    >
      {/* Logo Mark */}
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--primary)] transition-transform duration-300 group-hover:scale-105">
        <span className="text-lg font-bold text-white">S</span>
      </div>

      {/* Brand */}
      <div className="flex flex-col">
        <span className="font-[family-name:var(--font-manrope)] text-lg font-extrabold leading-none tracking-tight text-[var(--foreground)]">
          SHREE TECH
        </span>

        <span className="text-xs font-medium tracking-wide text-[var(--muted-foreground)] uppercase">
          Technology Partner
        </span>
      </div>
    </Link>
  );
}