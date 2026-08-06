import { ReactNode } from "react";

interface FeatureItemProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export default function FeatureItem({
  icon,
  title,
  description,
}: FeatureItemProps) {
  return (
    <div className="group border-b border-slate-200 py-10 transition-colors last:border-none hover:border-[var(--primary)]">
      <div className="flex gap-6">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[var(--primary)] transition-transform duration-300 group-hover:-translate-y-1">
          {icon}
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">
            {title}
          </h3>

          <p className="max-w-2xl text-lg leading-8 text-slate-600">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}