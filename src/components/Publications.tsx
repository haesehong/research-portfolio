"use client";

import { publications } from "@/data/projects";
import SectionHeader from "./SectionHeader";

export default function Publications() {
  const grouped = publications.reduce(
    (acc, pub) => {
      if (!acc[pub.year]) acc[pub.year] = [];
      acc[pub.year].push(pub);
      return acc;
    },
    {} as Record<number, typeof publications>
  );

  const years = Object.keys(grouped)
    .map(Number)
    .sort((a, b) => b - a);

  return (
    <section id="publications" className="py-24 px-6 bg-[#0d0d0f]">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          label="Publications"
          title="Papers & Articles"
          description="Peer-reviewed publications at top-tier venues."
        />

        <div className="space-y-10">
          {years.map((year) => (
            <div key={year}>
              <h3 className="text-sm font-mono text-zinc-600 mb-4 sticky top-16 bg-[#0d0d0f] py-2 z-10">
                {year}
              </h3>
              <div className="space-y-4">
                {grouped[year].map((pub) => (
                  <article
                    key={pub.id}
                    className="group border-l-2 border-[#2a2a2e] hover:border-indigo-500 pl-5 py-3 transition-all duration-300"
                  >
                    <h4 className="text-base font-medium mb-1 group-hover:text-indigo-400 transition-colors">
                      {pub.title}
                    </h4>
                    <p className="text-sm text-zinc-500 mb-1">{pub.authors}</p>
                    <p className="text-sm text-indigo-400/70 font-medium mb-2">
                      {pub.venue}
                    </p>
                    {pub.abstract && (
                      <p className="text-xs text-zinc-500 mb-2 leading-relaxed line-clamp-2">
                        {pub.abstract}
                      </p>
                    )}
                    <div className="flex gap-3">
                      {pub.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          className="text-xs text-zinc-600 hover:text-indigo-400 transition-colors flex items-center gap-1"
                        >
                          <svg
                            width="10"
                            height="10"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                          >
                            <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                          </svg>
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
