import Link from "next/link";
import { ArrowRight, LucideIcon } from "lucide-react";

interface BusinessGoalCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
}

export default function BusinessGoalCard({
  icon: Icon,
  title,
  description,
  href,
}: BusinessGoalCardProps) {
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
        hover:border-[var(--primary)]
        hover:shadow-2xl
      "
    >
      {/* Icon */}
      <div
        className="
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-2xl
          bg-blue-50
          transition-all
          duration-300
          group-hover:bg-blue-100
          group-hover:scale-110
        "
      >
        <Icon className="h-8 w-8 text-[var(--primary)]" />
      </div>

      {/* Content */}
      <h3 className="mt-8 text-2xl font-bold tracking-tight text-slate-900">
        {title}
      </h3>

      <p className="mt-4 leading-8 text-slate-600">
        {description}
      </p>

      {/* CTA */}
      <div
        className="
          mt-8
          inline-flex
          items-center
          gap-2
          font-semibold
          text-[var(--primary)]
        "
      >
        See How We Help

        <ArrowRight
          className="
            h-4
            w-4
            transition-transform
            duration-300
            group-hover:translate-x-1
          "
        />
      </div>

      {/* Hover Accent */}
      <div
        className="
          absolute
          left-0
          top-0
          h-1
          w-0
          bg-[var(--primary)]
          transition-all
          duration-300
          group-hover:w-full
        "
      />
    </Link>
  );
}