'use client';

import React, { useRef } from 'react';
import {
  Layout,
  Server,
  Database,
  Wrench,
  Settings,
  Atom,
  Code2,
  Palette,
  FileCode,
  Layers,
  Cpu,
  Network,
  Workflow,
  GitBranch,
  GitPullRequest,
  Send,
  Zap
} from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { skillCategories } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

const iconMap = {
  Layout,
  Server,
  Database,
  Terminal: Wrench,
  Atom,
  Code2,
  Palette,
  FileCode,
  Layers,
  Cpu,
  Network,
  Workflow,
  GitBranch,
  GitPullRequest,
  Send,
  Zap
};

export default function Skills() {
  const gridRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      '.skill-card',
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'all',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 88%',
          once: true
        }
      }
    );
  }, { scope: gridRef });

  return (
    <section id="skills" aria-labelledby="skills-heading" className="py-10 sm:py-12 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-7">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#10e870]/10 border border-teal-200 dark:border-[#10e870]/30 text-[#2a9d8f] dark:text-[#10e870]">
              <Settings className="w-5 h-5" />
            </div>
            <h2 id="skills-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Technical <span className="text-[#2a9d8f] dark:text-[#10e870]">Skills</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400">
            Frontend, Backend, Database &amp; Development Tools
          </p>
        </AnimatedSection>

        {/* 4 Skill Category Cards matching reference image */}
        <div ref={gridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category) => {
            const CategoryIcon = iconMap[category.icon] || Layout;
            return (
              <div
                key={category.title}
                className="skill-card group rounded-2xl bg-white/95 dark:bg-[#0f1729]/90 border border-slate-200/90 dark:border-slate-800/90 p-5 sm:p-6 backdrop-blur-xl hover:border-[#2a9d8f]/60 dark:hover:border-[#10e870]/50 hover:-translate-y-1 transition-all duration-300 shadow-md shadow-slate-200/40 dark:shadow-black/40 flex flex-col justify-between"
              >
                <div>
                  <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#10e870]/10 border border-teal-200 dark:border-[#10e870]/30 text-[#2a9d8f] dark:text-[#10e870] w-fit mb-4 group-hover:scale-105 transition-transform">
                    <CategoryIcon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-[#2a9d8f] dark:group-hover:text-[#10e870] transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                    {category.description}
                  </p>
                </div>

                {/* Skill Chips */}
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-200/80 dark:border-slate-800/80">
                  {category.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-slate-100 dark:bg-[#080d1a] text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 group-hover:border-[#2a9d8f]/40 dark:group-hover:border-[#10e870]/30 transition-colors"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
