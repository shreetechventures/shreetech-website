// import { LucideIcon } from "lucide-react";



//         <Icon className="mb-3 h-7 w-7 text-[#2563EB]" />

//         <p className="px-2 text-center text-sm font-semibold leading-5 text-slate-800">
//           {title}
//         </p>

//       </div>

//     </div>
//   );
// }

// import type { LucideIcon } from "lucide-react";






import type { LucideIcon } from "lucide-react";

interface HeroNodeProps {
  title: string;
  icon: LucideIcon;
  top: string;
  left: string;
}

export default function HeroNode({
  title,
  icon: Icon,
  top,
  left,
}: HeroNodeProps) {
  return (
    <div
      className="absolute -translate-x-1/2 -translate-y-1/2"
      style={{ top, left }}
    >
      <div
        className="
          group
          relative
          flex
          h-[132px]
          w-[132px]
          flex-col
          items-center
          justify-center
          rounded-full
          border
          border-white/70
          bg-white/90
          backdrop-blur-xl
          shadow-[0_20px_60px_rgba(15,23,42,.08)]
          transition-all
          duration-500
          hover:-translate-y-2
          hover:shadow-[0_30px_80px_rgba(37,99,235,.18)]
        "
      >
        {/* Glow */}

        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

        {/* Icon */}

        <div
          className="
            flex
            h-16
            w-16
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-blue-50
            to-sky-100
            transition-all
            duration-500
            group-hover:scale-110
            group-hover:from-[#2563EB]
            group-hover:to-[#0D1B5E]
          "
        >
          <Icon className="h-7 w-7 text-[#2563EB] transition-all duration-500 group-hover:text-white" />
        </div>

        {/* Title */}

        <h3
          className="
            mt-3
            px-3
            text-center
            text-[15px]
            font-bold
            leading-5
            text-slate-800
          "
        >
          {title}
        </h3>

        {/* Bottom Accent */}

        <div className="mt-3 h-1 w-10 rounded-full bg-blue-100 transition-all duration-500 group-hover:w-14 group-hover:bg-[#2563EB]" />
      </div>
    </div>
  );
}