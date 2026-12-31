'use client';

import React from 'react';
import { UserCheck, ArrowRight, GraduationCap, MapPin, Code2 } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function About() {
  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" aria-labelledby="about-heading" className="py-10 sm:py-12 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="rounded-2xl bg-white/95 dark:bg-[#0f1729]/90 border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-8 backdrop-blur-xl shadow-md shadow-slate-200/40 dark:shadow-black/40 hover:border-[#2a9d8f]/50 dark:hover:border-[#10e870]/40 transition-all duration-300">
            
            {/* Section Title */}
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#10e870]/10 border border-teal-200 dark:border-[#10e870]/30 text-[#2a9d8f] dark:text-[#10e870]">
                <UserCheck className="w-5 h-5" />
              </div>
              <h2 id="about-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                About <span className="text-[#2a9d8f] dark:text-[#10e870]">Me</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-4">
                <p className="text-slate-700 dark:text-slate-300 text-base sm:text-lg leading-relaxed">
                  {personalInfo.aboutSummary}
                </p>

                {/* Key Background Badges */}
                <div className="flex flex-wrap gap-2.5 pt-1">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200">
                    <GraduationCap className="w-3.5 h-3.5 text-[#2a9d8f] dark:text-[#10e870]" />
                    Saylani Mass IT Training (SMIT)
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200">
                    <Code2 className="w-3.5 h-3.5 text-[#2a9d8f] dark:text-[#10e870]" />
                    Computer Science Student
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-700 dark:text-slate-200">
                    <MapPin className="w-3.5 h-3.5 text-[#2a9d8f] dark:text-[#10e870]" />
                    {personalInfo.location.display}
                  </span>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <a
                  href="#contact"
                  onClick={(e) => handleSmoothScroll(e, '#contact')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-[#2a9d8f] dark:text-[#10e870] bg-teal-50/70 dark:bg-[#10e870]/10 border border-[#2a9d8f]/40 dark:border-[#10e870]/50 hover:bg-[#2a9d8f] hover:text-white dark:hover:bg-[#10e870] dark:hover:text-slate-950 transition-all duration-200 cursor-pointer"
                >
                  <span>Get In Touch</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
