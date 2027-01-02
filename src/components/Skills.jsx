'use client';

import React, { useRef } from 'react';
import {
  Layout,
  Server,
  Database,
  Wrench,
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
  Zap,
  ShieldCheck,
  Flame,
  Sparkles,
  Grid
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
  Zap,
  ShieldCheck,
  Flame,
  Sparkles,
  Grid
};

export default function Skills() {
  const gridRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      '.skill-bento-card',
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.55,
        stagger: 0.09,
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
    <section id="skills" aria-labelledby="skills-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#16A34A] dark:text-[#00E676] font-semibold mb-2">
              02 // TECHNICAL SKILLS
            </span>
            <h2 id="skills-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Technology <span className="text-[#16A34A] dark:text-[#00E676]">Bento Grid</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-[#9CA3AF] max-w-md">
            Verified full-stack technologies and development tools I use to build production applications.
          </p>
        </AnimatedSection>

        {/* Interactive Technology Bento Grid (4 Categories) */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {skillCategories.map((category) => {
            const CategoryIcon = iconMap[category.icon] || Layout;
            return (
              <div
                key={category.title}
                className="skill-bento-card group rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/70 dark:hover:border-[#00E676]/60 p-6 transition-all duration-300 hover:-translate-y-1 shadow-sm dark:shadow-black/30 flex flex-col justify-between"
              >
                <div>
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676] w-fit mb-4 group-hover:scale-105 transition-transform">
                    <CategoryIcon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-[#16A34A] dark:group-hover:text-[#00E676] transition-colors">
                    {category.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-[#9CA3AF] leading-relaxed mb-5">
                    {category.description}
                  </p>
                </div>

                {/* Technology Badges (no invented percentages) */}
                <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-200 dark:border-[#24332A]">
                  {category.skills.map((skill) => {
                    const SkillIcon = iconMap[skill.iconName] || Code2;
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-mono bg-slate-50 dark:bg-[#0D120F] text-slate-800 dark:text-white border border-slate-200 dark:border-[#24332A] group-hover:border-[#16A34A]/40 dark:group-hover:border-[#00E676]/35 transition-colors"
                      >
                        <SkillIcon className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                        <span>{skill.name}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
