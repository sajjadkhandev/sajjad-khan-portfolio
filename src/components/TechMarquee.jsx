'use client';

import React from 'react';
import { marqueeTechs } from '../data/portfolioData';

export default function TechMarquee() {
  const items = [...marqueeTechs, ...marqueeTechs];

  return (
    <section aria-label="Technologies I work with" className="py-6 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-2xl bg-slate-50/90 dark:bg-[#0D120F]/90 border border-slate-200 dark:border-[#24332A] py-4 overflow-hidden">
          {/* Gradient Edge Fades */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-slate-50 dark:from-[#0D120F] to-transparent z-10"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-slate-50 dark:from-[#0D120F] to-transparent z-10"
          />

          {/* Infinite Scrolling Marquee (Pauses on Hover) */}
          <div className="animate-marquee flex items-center gap-4">
            {items.map((tech, idx) => (
              <span
                key={`${tech}-${idx}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-xs font-mono font-semibold text-slate-800 dark:text-white whitespace-nowrap shadow-2xs"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A] dark:bg-[#00E676]" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
