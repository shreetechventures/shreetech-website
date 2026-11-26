"use client";

import Link from "next/link";
import { Menu, Phone } from "lucide-react";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

import { MobileNavLinks } from "./NavLinks";

import { siteConfig } from "@/config/site";

export default function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-11 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-[min(88vw,340px)] overflow-y-auto">
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <SheetDescription className="sr-only">
          Browse the Shree Tech website
        </SheetDescription>

        <MobileNavLinks />

        <div className="mt-6 space-y-3 px-4 pb-6">
          <SheetClose asChild>
            <Button asChild className="h-12 w-full rounded-full">
              <Link href="/contact?source=mobile-menu&intent=consultation">
                Let&apos;s Discuss Your Goals
              </Link>
            </Button>
          </SheetClose>

          <Button
            asChild
            variant="outline"
            className="h-12 w-full rounded-full"
          >
            <a href={`tel:${siteConfig.phone}`}>
              <Phone className="h-4 w-4" aria-hidden="true" />
              {siteConfig.phoneDisplay}
            </a>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
