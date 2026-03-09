"use client";

import { profile } from "@/data/projects";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-6">
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2a2e] bg-[#111113] text-xs text-zinc-400 mb-8 animate-fade-in-up opacity-0">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          Open to collaboration
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-in-up opacity-0 stagger-1">
          {profile.name}
          <span className="text-indigo-400">.</span>
        </h1>

        <p className="text-lg sm:text-xl text-zinc-400 max-w-xl mx-auto mb-4 animate-fade-in-up opacity-0 stagger-2">
          {profile.title}
        </p>

        <p className="text-base text-zinc-500 max-w-lg mx-auto mb-10 animate-fade-in-up opacity-0 stagger-3">
          {profile.tagline}
        </p>

        <div className="flex items-center justify-center gap-4 animate-fade-in-up opacity-0 stagger-4">
          <a
            href="#research"
            className="px-6 py-3 bg-indigo-500 hover:bg-indigo-600 text-white text-sm font-medium rounded-lg transition-all hover:shadow-lg hover:shadow-indigo-500/25"
          >
            View Research
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-[#2a2a2e] hover:border-zinc-600 text-zinc-300 text-sm font-medium rounded-lg transition-all hover:bg-[#111113]"
          >
            Get in Touch
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in opacity-0 stagger-5">
          <div className="w-5 h-8 rounded-full border-2 border-zinc-700 flex justify-center pt-1.5">
            <div className="w-1 h-2 bg-zinc-500 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
