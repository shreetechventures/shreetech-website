import Link from "next/link";
import { ArrowRight, LucideIcon, CheckCircle2 } from "lucide-react";

interface ProductCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  href: string;
}

export default function ProductCard({
  icon: Icon,
  title,
  description,
  features,
  href,
}: ProductCardProps) {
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
      {/* Top Gradient */}
      <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-indigo-600 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100" />

      {/* Icon */}
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 transition-all duration-300 group-hover:bg-blue-600 group-hover:scale-110">
        <Icon className="h-8 w-8 text-blue-600 transition-colors duration-300 group-hover:text-white" />
      </div>

      {/* Title */}
      <h3 className="mt-8 text-3xl font-bold tracking-tight text-slate-900">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-4 leading-8 text-slate-600">
        {description}
      </p>

      {/* Features */}
      <div className="mt-8 grid grid-cols-2 gap-3">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex items-center gap-2 rounded-xl bg-slate-50 px-3 py-2"
          >
            <CheckCircle2 className="h-4 w-4 text-green-600" />

            <span className="text-sm font-medium text-slate-700">
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-8 inline-flex items-center font-semibold text-blue-600">
        Explore Product

        <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
      </div>
    </Link>
  );
}