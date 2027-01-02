'use client';

import React from 'react';
import { UserCheck, GraduationCap, MapPin, Compass, Target, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#16A34A] dark:text-[#00E676] font-semibold mb-2">
              01 // ABOUT ME
            </span>
            <h2 id="about-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Developer <span className="text-[#16A34A] dark:text-[#00E676]">Bento Profile</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-[#9CA3AF] max-w-md">
            Full-Stack MERN Developer &amp; Saylani SMIT Graduate focused on clean architecture and scalable web apps.
          </p>
        </AnimatedSection>

        {/* Multi-Size Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          
          {/* Card 1 (8 cols): Professional Introduction + Avatar */}
          <AnimatedSection delay={60} className="md:col-span-8 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-6 sm:p-7 transition-all duration-300 shadow-sm dark:shadow-black/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 dark:border-[#24332A] shrink-0 bg-slate-100 dark:bg-[#0D120F]">
                    <img
                      src={personalInfo.avatar}
                      alt={personalInfo.name}
                      width={56}
                      height={56}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{personalInfo.name}</span>
                      <UserCheck className="w-4 h-4 text-[#16A34A] dark:text-[#00E676]" />
                    </h3>
                    <p className="text-xs font-mono text-[#16A34A] dark:text-[#00E676] font-semibold">
                      {personalInfo.role} • Saylani SMIT Graduate
                    </p>
                  </div>
                </div>

                <p className="text-slate-700 dark:text-[#9CA3AF] text-base leading-relaxed">
                  {personalInfo.aboutSummary}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-slate-200 dark:border-[#24332A] flex flex-wrap gap-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-xs font-mono text-slate-700 dark:text-white">
                  <GraduationCap className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                  Saylani Mass IT Training (SMIT)
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-xs font-mono text-slate-700 dark:text-white">
                  <Code2 className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                  Computer Science Studies
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Card 2 (4 cols): Location & Roots */}
          <AnimatedSection delay={120} className="md:col-span-4 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-6 transition-all duration-300 shadow-sm dark:shadow-black/30 flex flex-col justify-between">
              <div>
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676] w-fit mb-4">
                  <MapPin className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Location &amp; Roots
                </h3>
                <p className="text-sm text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
                  Currently based in <strong className="text-slate-900 dark:text-white">{personalInfo.location.current}</strong>, originally from <strong className="text-slate-900 dark:text-white">{personalInfo.location.origin}</strong>.
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-200 dark:border-[#24332A] text-xs font-mono text-[#16A34A] dark:text-[#00E676]">
                Open to Remote &amp; Onsite Opportunities
              </div>
            </div>
          </AnimatedSection>

          {/* Card 3 (6 cols): Professional Interests & Learning Goals */}
          <AnimatedSection delay={160} className="md:col-span-6 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-6 transition-all duration-300 shadow-sm dark:shadow-black/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676]">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  Interests &amp; Learning Focus
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {personalInfo.interests.map((interest) => (
                  <div
                    key={interest}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-xs font-medium text-slate-700 dark:text-[#9CA3AF]"
                  >
                    {interest}
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Card 4 (6 cols): Career Objective */}
          <AnimatedSection delay={200} className="md:col-span-6 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-6 transition-all duration-300 shadow-sm dark:shadow-black/30 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676]">
                    <Target className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Career Objective
                  </h3>
                </div>
                <p className="text-sm text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
                  {personalInfo.careerObjective}
                </p>
              </div>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
