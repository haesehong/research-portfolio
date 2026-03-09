"use client";

import { profile } from "@/data/projects";

export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <span className="text-xs font-mono text-indigo-400 tracking-widest uppercase mb-3 block">
          About
        </span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">
          About Me
        </h2>

        <div className="grid md:grid-cols-[1fr_280px] gap-12 items-start">
          <div>
            {profile.bio.split("\n\n").map((p, i) => (
              <p key={i} className="text-zinc-400 leading-relaxed mb-4">
                {p}
              </p>
            ))}

            {/* Research areas */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-zinc-300 mb-3">
                Research Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "Deep Learning",
                  "Natural Language Processing",
                  "Computer Vision",
                  "Multimodal Learning",
                  "Efficient Transformers",
                  "Privacy-Preserving ML",
                  "Code Generation",
                  "Formal Verification",
                ].map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 text-xs rounded-full bg-[#111113] border border-[#2a2a2e] text-zinc-400"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Side card */}
          <div className="bg-[#111113] border border-[#2a2a2e] rounded-xl p-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-2xl font-bold text-white">
              H
            </div>
            <div>
              <h3 className="font-semibold text-lg">{profile.name}</h3>
              <p className="text-sm text-zinc-400">{profile.title}</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-zinc-400">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="7" width="20" height="14" rx="2" />
                  <path d="M16 7V5a4 4 0 00-8 0v2" />
                </svg>
                AI / ML Research
              </div>
              <div className="flex items-center gap-2 text-zinc-400">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Seoul, Korea 🇰🇷
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
