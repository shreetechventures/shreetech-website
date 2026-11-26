"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { SheetClose } from "@/components/ui/sheet";
import { navigation } from "@/config/navigation";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** Desktop navigation with an active-page indicator. */
export function DesktopNavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
      {navigation.map((item) => {
        const active = isActive(pathname, item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
              active
                ? "bg-blue-50 text-[#2563EB]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#2563EB]"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}

/** Mobile navigation links; each one closes the sheet when tapped. */
export function MobileNavLinks() {
  const pathname = usePathname();

  return (
    <nav aria-label="Mobile" className="mt-8 flex flex-col gap-1">
      {navigation.map((item) => {
        const active = isActive(pathname, item.href);

        return (
          <SheetClose asChild key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`rounded-xl px-4 py-3 text-lg font-medium transition-colors ${
                active
                  ? "bg-blue-50 text-[#2563EB]"
                  : "text-slate-800 hover:bg-slate-50 hover:text-[#2563EB]"
              }`}
            >
              {item.label}
            </Link>
          </SheetClose>
        );
      })}
    </nav>
  );
}
