// import { ChevronDown } from "lucide-react";

// export default function HeroScroll() {
//   return (
//     <div className="mt-14 flex items-center gap-3 text-sm text-[#2563EB]">
//       <ChevronDown className="h-5 w-5" />

//       Scroll to discover how we help businesses grow
//     </div>
//   );
// }
import { ChevronDown } from "lucide-react";

export default function HeroScroll() {
  return (
    <div className="mt-16 flex justify-center lg:justify-start">
      <a
        href="#business-goals"
        className="
          group
          inline-flex
          items-center
          gap-4
          rounded-full
          border
          border-slate-200
          bg-white/80
          px-5
          py-3
          backdrop-blur
          shadow-sm
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-blue-200
          hover:shadow-lg
        "
      >
        {/* Mouse */}

        <div className="relative flex h-10 w-7 items-start justify-center rounded-full border-2 border-slate-300">
          <div className="mt-2 h-2 w-2 animate-bounce rounded-full bg-[#2563EB]" />
        </div>

        {/* Text */}

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-slate-400">
            Scroll Down
          </p>

          <p className="text-sm text-slate-600">
            Discover how we help businesses grow
          </p>
        </div>

        {/* Arrow */}

        <ChevronDown
          className="
            h-5
            w-5
            text-[#2563EB]
            transition-transform
            duration-300
            group-hover:translate-y-1
          "
        />
      </a>
    </div>
  );
}