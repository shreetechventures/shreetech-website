import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  badge: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeader({
  badge,
  title,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-[0.25em] text-[var(--primary)]">
        {badge}
      </span>

      <h2 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
        {title}
      </h2>

      <p className="mt-6 text-lg leading-8 text-slate-600 md:text-xl">
        {description}
      </p>
    </div>
  );
}