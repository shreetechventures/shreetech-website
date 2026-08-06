import { LucideIcon } from "lucide-react";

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
      style={{
        top,
        left,
      }}
    >
      <div
  className="
    group
    flex
    h-36
    w-36
    flex-col
    items-center
    justify-center
    rounded-full
    border
    border-slate-200
    bg-white
    shadow-lg
    transition-all
    duration-300
    hover:-translate-y-2
    hover:border-blue-400
    hover:shadow-2xl
  "
>

        <Icon className="mb-3 h-7 w-7 text-[#2563EB]" />

        <p className="px-2 text-center text-sm font-semibold leading-5 text-slate-800">
          {title}
        </p>

      </div>

    </div>
  );
}