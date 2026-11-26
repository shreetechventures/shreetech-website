import { ArrowUpRight, Globe, MapPin } from "lucide-react";

import JsonLd from "@/components/seo/JsonLd";

import { clientProjects } from "@/content/client-projects";
import { siteConfig } from "@/config/site";

export default function ClientWebsites() {
  return (
    <section
      id="client-websites"
      className="relative overflow-hidden bg-slate-50 py-16 sm:py-24"
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Websites and platforms built by Shree Tech",
          itemListElement: clientProjects.map((project, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "WebSite",
              name: project.name,
              url: project.website,
              description: project.description,
              creator: { "@id": `${siteConfig.url}/#organization` },
            },
          })),
        }}
      />

      <div className="absolute -left-44 top-10 h-[420px] w-[420px] rounded-full bg-blue-100/40 blur-[150px]" />
      <div className="absolute -right-44 bottom-0 h-[420px] w-[420px] rounded-full bg-sky-100/40 blur-[150px]" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-xs font-bold uppercase tracking-[0.32em] text-[#2563EB]">
            CLIENT WORK
          </span>

          <h2 className="mt-6 text-2xl font-black text-slate-900 sm:text-4xl lg:text-5xl">
            Websites & Platforms
            <span className="text-[#2563EB]"> We&apos;ve Delivered</span>
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Live websites and software we have designed and developed for
            businesses across Maharashtra. Visit them and see the work for
            yourself.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-14 grid gap-8 sm:mt-20 lg:grid-cols-2">
          {clientProjects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.slug}
                className="group flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-blue-200 hover:shadow-2xl sm:rounded-[32px]"
              >
                {/* Header */}
                <div
                  className={`relative bg-gradient-to-br ${project.color} p-6 sm:p-8`}
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

                  <div className="relative flex items-start justify-between gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                      <Icon className="h-7 w-7 text-white" aria-hidden="true" />
                    </div>

                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                      Live
                    </span>
                  </div>

                  {/* Browser address bar */}
                  <div className="relative mt-8 flex items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 shadow-sm">
                    <Globe
                      className="h-4 w-4 shrink-0 text-slate-400"
                      aria-hidden="true"
                    />
                    <span className="truncate text-sm font-medium text-slate-600">
                      {project.websiteLabel}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#2563EB]">
                    {project.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-slate-900">
                    {project.name}
                  </h3>

                  {project.location && (
                    <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-500">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                      {project.location}
                    </p>
                  )}

                  <p className="mt-5 leading-7 text-slate-600">
                    {project.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-[#2563EB]"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-8">
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-semibold text-[#2563EB]"
                    >
                      Visit {project.websiteLabel}
                      <ArrowUpRight
                        className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
