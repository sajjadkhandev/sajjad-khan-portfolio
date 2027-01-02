'use client';

import React, { useRef } from 'react';
import { GraduationCap, Award } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { timelineData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const containerRef = useRef(null);
  const lineRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 1.1,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 82%',
            once: true
          }
        }
      );
    }
  }, { scope: containerRef });

  return (
    <section ref={containerRef} id="experience" aria-labelledby="experience-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#16A34A] dark:text-[#00E676] font-semibold mb-2">
              03 // EDUCATION &amp; JOURNEY
            </span>
            <h2 id="experience-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Learning &amp; <span className="text-[#16A34A] dark:text-[#00E676]">Experience</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-[#9CA3AF] max-w-md">
            Verified educational milestones, Saylani SMIT graduation, bootcamps, and hands-on development journey.
          </p>
        </AnimatedSection>

        {/* Interactive Vertical Timeline */}
        <div className="relative">
          <div
            ref={lineRef}
            className="absolute left-4 sm:left-6 top-4 bottom-4 w-0.5 bg-gradient-to-b from-[#00E676] via-[#16A34A] to-[#24332A] will-change-transform"
          />

          <div className="space-y-6">
            {timelineData.map((item, idx) => (
              <AnimatedSection key={item.title} delay={idx * 70}>
                <div className="relative pl-12 sm:pl-16">
                  {/* Timeline Node */}
                  <div className="absolute left-4 sm:left-6 top-6 -translate-x-1/2 flex items-center justify-center">
                    <span className="relative flex h-4 w-4">
                      <span className="relative inline-flex rounded-full h-4 w-4 bg-white dark:bg-[#080C0A] border-2 border-[#16A34A] dark:border-[#00E676] shadow-[0_0_10px_rgba(0,230,118,0.4)]" />
                    </span>
                  </div>

                  {/* Timeline Card */}
                  <div className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-5 sm:p-6 transition-all duration-300 shadow-sm dark:shadow-black/30 group">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676] text-[11px] font-mono font-semibold">
                        <Award className="w-3.5 h-3.5" />
                        {item.type}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-[#9CA3AF]">
                        <GraduationCap className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                        {item.organization}
                      </span>
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 group-hover:text-[#16A34A] dark:group-hover:text-[#00E676] transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
