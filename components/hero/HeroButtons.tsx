import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-10 flex flex-wrap gap-4">

      <Link
        href="/contact"
        className="inline-flex h-14 items-center rounded-xl bg-[#0D1B5E] px-7 text-white transition hover:bg-[#13206b]"
      >
        <MessageCircle className="mr-3 h-5 w-5" />

        Let's Discuss Your Goals
      </Link>

      <Link
        href="/solutions"
        className="inline-flex h-14 items-center rounded-xl border border-[#2563EB] bg-white px-7 font-medium text-[#2563EB] transition hover:bg-blue-50"
      >
        Explore Solutions

        <ArrowRight className="ml-3 h-5 w-5" />
      </Link>

    </div>
  );
}