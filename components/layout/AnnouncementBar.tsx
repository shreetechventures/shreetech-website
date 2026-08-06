import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { announcement } from "@/content/announcement";

export default function AnnouncementBar() {
  if (!announcement.enabled) return null;

  return (
    <div className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-center px-4">
        <Link
          href={announcement.button.href}
          className="group flex items-center gap-3 text-sm font-medium text-slate-700 transition-colors hover:text-slate-900"
        >
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
            <Sparkles className="h-3.5 w-3.5" />
            {announcement.badge}
          </span>

          <span className="hidden text-slate-600 md:inline">
            {announcement.title}
          </span>

          <span className="hidden text-slate-400 md:inline">
            •
          </span>

          <span className="hidden text-slate-500 lg:inline">
            {announcement.description}
          </span>

          <span className="flex items-center gap-1 font-semibold text-[var(--secondary)]">
            {announcement.button.text}

            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </div>
  );
}