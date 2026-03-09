"use client";

import { projects } from "@/data/projects";
import SectionHeader from "./SectionHeader";

export default function Research() {
  return (
    <section id="research" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          label="Research"
          title="Featured Projects"
          description="Selected research projects spanning deep learning, NLP, computer vision, and more."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project) => (
            <article
              key={project.id}
              className="group relative bg-[#111113] border border-[#2a2a2e] rounded-xl p-6 hover:border-indigo-500/40 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/5 hover:-translate-y-0.5"
            >
              {/* Year badge */}
              <span className="absolute top-4 right-4 text-xs font-mono text-zinc-600">
                {project.year}
              </span>

              <h3 className="text-lg font-semibold mb-3 pr-12 group-hover:text-indigo-400 transition-colors">
                {project.title}
              </h3>

              <p className="text-sm text-zinc-400 mb-4 leading-relaxed line-clamp-3">
                {project.description}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 mb-4">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    className="text-xs text-zinc-500 hover:text-indigo-400 transition-colors flex items-center gap-1"
                  >
                    <svg
                      width="12"
                      height="12"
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
    </section>
  );
}
