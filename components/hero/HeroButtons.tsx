// import Link from "next/link";
// import { ArrowRight, MessageCircle } from "lucide-react";

// export default function HeroButtons() {
//   return (
//     <div className="mt-10 flex flex-wrap gap-4">

//       <Link
//         href="/contact"
//         className="inline-flex h-14 items-center rounded-xl bg-[#0D1B5E] px-7 text-white transition hover:bg-[#13206b]"
//       >
//         <MessageCircle className="mr-3 h-5 w-5" />

//         Let&apos;s Discuss Your Goals
//       </Link>

//       <Link
//         href="/solutions"
//         className="inline-flex h-14 items-center rounded-xl border border-[#2563EB] bg-white px-7 font-medium text-[#2563EB] transition hover:bg-blue-50"
//       >
//         Explore Solutions

//         <ArrowRight className="ml-3 h-5 w-5" />
//       </Link>

//     </div>
//   );
// }



import Link from "next/link";
import { ArrowRight, MessageCircle, PlayCircle } from "lucide-react";

export default function HeroButtons() {
  return (
    <div className="mt-12 flex flex-col gap-5 sm:flex-row sm:items-center">

      {/* Primary CTA */}

      <Link
        href="/contact"
        className="
          group
          inline-flex
          h-16
          items-center
          justify-center
          rounded-2xl
          bg-gradient-to-r
          from-[#0D1B5E]
          to-[#2563EB]
          px-9
          text-base
          font-semibold
          text-white
          shadow-lg
          shadow-blue-500/20
          transition-all
          duration-300
          hover:-translate-y-1
          hover:shadow-2xl
          hover:shadow-blue-500/30
        "
      >
        <MessageCircle className="mr-3 h-5 w-5" />

        Let&apos;s Discuss Your Goals

        <ArrowRight
          className="
            ml-3
            h-5
            w-5
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </Link>

      {/* Secondary CTA */}

      <Link
        href="/services"
        className="
          group
          inline-flex
          h-16
          items-center
          justify-center
          rounded-2xl
          border
          border-blue-200
          bg-white/80
          backdrop-blur
          px-9
          text-base
          font-semibold
          text-[#2563EB]
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-[#2563EB]
          hover:bg-blue-50
          hover:shadow-lg
        "
      >
        <PlayCircle className="mr-3 h-5 w-5" />

        Explore Services

        <ArrowRight
          className="
            ml-3
            h-5
            w-5
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </Link>

      {/* Trust Badge */}

      <div className="flex items-center gap-3 text-sm text-slate-500 sm:ml-2">
        <span className="flex h-3 w-3 rounded-full bg-green-500" />

        <span>
          Free Consultation • No Commitment
        </span>
      </div>

    </div>
  );
}