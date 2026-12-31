'use client';

import React, { useState, useRef } from 'react';
import { ExternalLink, FolderGit2, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const gridRef = useRef(null);

  const categories = ['All', ...new Set(projectsData.map((p) => p.category))];

  const filteredProjects =
    activeFilter === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === activeFilter);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      '.project-card-item',
      { opacity: 0, y: 22 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'all'
      }
    );
  }, { scope: gridRef, dependencies: [activeFilter] });

  return (
    <section id="projects" aria-labelledby="projects-heading" className="py-10 sm:py-12 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-teal-50 dark:bg-[#10e870]/10 border border-teal-200 dark:border-[#10e870]/30 text-[#2a9d8f] dark:text-[#10e870]">
                <FolderGit2 className="w-5 h-5" />
              </div>
              <h2 id="projects-heading" className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Featured <span className="text-[#2a9d8f] dark:text-[#10e870]">Projects</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400">
              3 live full-stack web applications built for real-world bookings, event management, and service marketplaces.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeFilter === category}
                onClick={() => setActiveFilter(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
                  activeFilter === category
                    ? 'bg-[#2a9d8f] dark:bg-[#10e870] text-white dark:text-slate-950 font-bold shadow-sm'
                    : 'bg-white dark:bg-[#0f1729] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#2a9d8f]/60 dark:hover:border-[#10e870]/50'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Exactly 3 Projects Grid */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card-item flex will-change-transform">
              <article className="w-full group rounded-2xl bg-white/95 dark:bg-[#0f1729]/90 border border-slate-200/90 dark:border-slate-800/90 p-5 backdrop-blur-xl transition-all duration-300 hover:border-[#2a9d8f]/70 dark:hover:border-[#10e870]/60 hover:-translate-y-1.5 shadow-md shadow-slate-200/40 dark:shadow-black/40 flex flex-col justify-between">
                
                <div>
                  {/* Live Screenshot Thumbnail */}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open live preview of ${project.title}`}
                    className="block relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 dark:bg-[#080d1a] border border-slate-200 dark:border-slate-800/90 mb-4 group/thumb"
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} live website preview`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover/thumb:scale-105 transition-transform duration-500"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300 flex items-end p-3"
                    >
                      <span className="text-[11px] font-mono text-[#10e870] font-semibold">
                        Open Live Site →
                      </span>
                    </div>
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-slate-950/80 backdrop-blur-md border border-[#10e870]/40 text-[10px] font-mono font-semibold text-[#10e870]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#10e870] animate-pulse" />
                      Live
                    </span>
                  </a>

                  {/* Title & Category */}
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-[#2a9d8f] dark:group-hover:text-[#10e870] transition-colors">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#080d1a] text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      {project.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Key Features */}
                  <div className="space-y-1.5 mb-4 p-3 rounded-xl bg-slate-50 dark:bg-[#080d1a]/80 border border-slate-200/80 dark:border-slate-800/80">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#2a9d8f] dark:text-[#10e870] shrink-0 mt-0.5" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-slate-100 dark:bg-[#080d1a] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons: Live Demo & GitHub */}
                <div className="pt-3.5 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2.5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full font-bold text-xs text-white dark:text-slate-950 bg-[#2a9d8f] dark:bg-[#10e870] hover:brightness-105 shadow-sm transition-all duration-200 active:scale-95"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full font-semibold text-xs text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-[#080d1a] hover:bg-slate-200 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-[#2a9d8f] dark:hover:border-[#10e870]/60 transition-all duration-200 active:scale-95"
                  >
                    <GithubIcon className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>

              </article>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
