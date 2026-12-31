'use client';

import React from 'react';
import { Rocket, Star, CheckCircle2 } from 'lucide-react';
import { servicesData, whyWorkWithMeData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-10 sm:py-12 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Left Card: What I Can Build (Services) */}
          <AnimatedSection className="lg:col-span-7 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#0f1729]/90 border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-7 backdrop-blur-xl shadow-md shadow-slate-200/40 dark:shadow-black/40 hover:border-[#2a9d8f]/50 dark:hover:border-[#10e870]/40 transition-all duration-300">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#10e870]/10 border border-teal-200 dark:border-[#10e870]/30 text-[#2a9d8f] dark:text-[#10e870]">
                  <Rocket className="w-5 h-5" />
                </div>
                <div>
                  <h2 id="services-heading" className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                    What I Can <span className="text-[#2a9d8f] dark:text-[#10e870]">Build</span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                    Services for Businesses &amp; Startups
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {servicesData.map((service) => (
                  <div
                    key={service.title}
                    className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#080d1a]/80 border border-slate-200/80 dark:border-slate-800/80 hover:border-[#2a9d8f]/50 dark:hover:border-[#10e870]/40 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-[#2a9d8f] dark:text-[#10e870] shrink-0" />
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {service.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pl-6">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Right Card: Why Work With Me */}
          <AnimatedSection delay={100} className="lg:col-span-5 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#0f1729]/90 border border-slate-200/90 dark:border-slate-800/90 p-6 sm:p-7 backdrop-blur-xl shadow-md shadow-slate-200/40 dark:shadow-black/40 hover:border-[#2a9d8f]/50 dark:hover:border-[#10e870]/40 transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#10e870]/10 border border-teal-200 dark:border-[#10e870]/30 text-[#2a9d8f] dark:text-[#10e870]">
                    <Star className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      Why Work <span className="text-[#2a9d8f] dark:text-[#10e870]">With Me</span>
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      Quality, Clarity &amp; Reliability
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {whyWorkWithMeData.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#080d1a]/80 border border-slate-200/80 dark:border-slate-800/80"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2a9d8f] dark:text-[#10e870] shrink-0" />
                      <span className="text-sm font-medium text-slate-800 dark:text-slate-200">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
