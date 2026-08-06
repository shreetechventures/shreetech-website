import { ChevronDown } from "lucide-react";

export default function BusinessGoalsScroll() {
  return (
    <div className="mt-20 flex justify-center">
      <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm text-slate-600 shadow-sm">
        <ChevronDown className="h-4 w-4 text-[var(--primary)] animate-bounce" />

        <span>
          Scroll to discover how we help businesses grow
        </span>
      </div>
    </div>
  );
}