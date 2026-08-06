import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BaseCardProps {
  children: ReactNode;
  className?: string;
}

export default function BaseCard({
  children,
  className,
}: BaseCardProps) {
  return (
    <div
      className={cn(
        `
        group
        rounded-3xl
        border
        border-slate-200
        bg-white
        p-8
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-[var(--primary)]
        hover:shadow-xl
        `,
        className
      )}
    >
      {children}
    </div>
  );
}