"use client";

import Link from "next/link";
import { Menu } from "lucide-react";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

import { Button } from "@/components/ui/button";
import { navigation } from "@/config/navigation";

export default function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden">
          <Menu className="h-6 w-6" />
        </Button>
      </SheetTrigger>

      <SheetContent side="right" className="w-[320px]">
        <nav className="mt-10 flex flex-col gap-6">
          {/* {navigation.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="text-lg font-medium transition hover:text-blue-600"
            >
              {item.title}
            </Link>
          ))} */}

          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-lg font-medium transition hover:text-blue-600"
            >
              {item.label}
            </Link>
          ))}

          <Button className="mt-6 w-full">Let&apos;s Discuss Your Goals</Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
