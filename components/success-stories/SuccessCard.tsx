import Link from "next/link";

import { ArrowRight, CheckCircle2, LucideIcon } from "lucide-react";

interface SuccessCardProps {
  icon: LucideIcon;
  industry: string;
  title: string;
  challenge: string;
  solution: string;
  outcome: string;
  technologies: string[];
  href: string;
}

export default function SuccessCard({
  icon: Icon,
  industry,
  title,
  challenge,
  solution,
  outcome,
  technologies,
  href,
}: SuccessCardProps) {
  return (
    <Link
      href={href}
      className="
        group
        flex
        h-full
        flex-col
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
      {/* Header */}

      <div className="flex items-center justify-between">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 transition-all duration-300 group-hover:bg-blue-600">
          <Icon className="h-7 w-7 text-blue-600 transition-colors duration-300 group-hover:text-white" />
        </div>

        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-600">
          {industry}
        </span>
      </div>

      {/* Title */}

      <h3 className="mt-8 text-2xl font-bold text-slate-900">{title}</h3>

      {/* Challenge */}

      <div className="mt-8">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-red-600">
          Challenge
        </h4>

        <p className="mt-2 leading-7 text-slate-600">{challenge}</p>
      </div>

      {/* Solution */}

      <div className="mt-6">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-blue-600">
          Solution
        </h4>

        <p className="mt-2 leading-7 text-slate-600">{solution}</p>
      </div>

      {/* Outcome */}

      <div className="mt-6 rounded-2xl bg-green-50 p-5">
        <h4 className="text-sm font-semibold uppercase tracking-wide text-green-700">
          Outcome
        </h4>

        <p className="mt-2 font-medium leading-7 text-green-800">{outcome}</p>
      </div>

      {/* Technologies */}

      <div className="mt-8 flex flex-wrap gap-2">
        {technologies.map((technology) => (
          <span
            key={technology}
            className="inline-flex items-center rounded-full bg-slate-100 px-3 py-2 text-sm font-medium text-slate-700"
          >
            <CheckCircle2 className="mr-2 h-4 w-4 text-green-600" />
            {technology}
          </span>
        ))}
      </div>

      {/* Footer */}

      <div className="mt-auto pt-8">
        {/* <div className="inline-flex items-center font-semibold text-blue-600">

          View Case Study

          <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />

        </div> */}

        <div className="inline-flex items-center font-semibold text-blue-600">
          Explore Solution
          <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-2" />
        </div>
      </div>
    </Link>
  );
}
