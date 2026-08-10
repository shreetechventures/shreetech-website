import Link from "next/link";

import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

import { Button } from "@/components/ui/button";
import { navigation } from "@/config/navigation";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex">
          {/* {navigation.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))} */}

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition-colors hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/contact?source=mobile-menu&intent=consultation"
            className="mt-6"
          >
            <Button className="w-full">Let&apos;s Discuss Your Goals</Button>
          </Link>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
