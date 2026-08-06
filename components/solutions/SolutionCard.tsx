import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

interface SolutionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export default function SolutionCard({
  icon: Icon,
  title,
  description,
  href,
}: SolutionCardProps) {
  return (
    <Link
      href={href}
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-blue-600
        hover:shadow-2xl
      "
    >
      {/* Background Glow */}
      <div
        className="
          absolute
          -right-12
          -top-12
          h-32
          w-32
          rounded-full
          bg-blue-50
          opacity-0
          transition-all
          duration-300
          group-hover:opacity-100
        "
      />

      {/* Icon */}
      <div
        className="
          relative
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-blue-50
          transition-all
          duration-300
          group-hover:scale-110
          group-hover:bg-blue-600
        "
      >
        <Icon
          className="
            h-8
            w-8
            text-blue-600
            transition-colors
            duration-300
            group-hover:text-white
          "
        />
      </div>

      {/* Title */}
      <h3 className="relative mt-8 text-2xl font-bold text-slate-900">
        {title}
      </h3>

      {/* Description */}
      <p className="relative mt-4 leading-8 text-slate-600">
        {description}
      </p>

      {/* CTA */}
      <div
        className="
          relative
          mt-8
          inline-flex
          items-center
          font-semibold
          text-blue-600
        "
      >
        Learn More

        <ArrowRight
          className="
            ml-2
            h-5
            w-5
            transition-transform
            duration-300
            group-hover:translate-x-2
          "
        />
      </div>
    </Link>
  );
}