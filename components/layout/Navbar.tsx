import Link from "next/link";

import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import { DesktopNavLinks } from "./NavLinks";

import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl supports-[backdrop-filter]:bg-white/70">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-20 sm:px-5 lg:px-8">
        <Logo />

        <DesktopNavLinks />

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            asChild
            className="hidden h-10 rounded-full px-5 sm:inline-flex"
          >
            <Link href="/contact?source=header&intent=consultation">
              Let&apos;s Discuss Your Goals
            </Link>
          </Button>

          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
