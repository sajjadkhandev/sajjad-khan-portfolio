'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ExternalLink, CheckCircle2, Eye, X, Layers, AlertTriangle, Lightbulb } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GithubIcon } from './Icons';
import { projectsData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [selectedProject, setSelectedProject] = useState(null);
  const gridRef = useRef(null);

  const filterOptions = ['All Projects', 'Full-Stack', 'MERN Stack'];

  const filteredProjects =
    activeFilter === 'All Projects'
      ? projectsData
      : projectsData.filter(
          (p) => p.category === activeFilter || p.stackGroup === activeFilter
        );

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    if (selectedProject) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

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
    <section id="projects" aria-labelledby="projects-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#16A34A] dark:text-[#00E676] font-semibold mb-2">
              04 // PROJECT SHOWCASE
            </span>
            <h2 id="projects-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Featured <span className="text-[#16A34A] dark:text-[#00E676]">Case Studies</span>
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#9CA3AF] mt-1.5">
              Verified live web applications with real screenshots, architecture details, and source links.
            </p>
          </div>

          {/* Project Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {filterOptions.map((filter) => (
              <button
                key={filter}
                type="button"
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all duration-200 cursor-pointer ${
                  activeFilter === filter
                    ? 'bg-[#16A34A] dark:bg-[#00E676] text-white dark:text-[#080C0A] font-bold shadow-sm'
                    : 'bg-white dark:bg-[#111814] text-slate-700 dark:text-[#9CA3AF] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A] dark:hover:border-[#00E676]'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </AnimatedSection>

        {/* Bento Project Gallery */}
        <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div key={project.id} className="project-card-item flex will-change-transform">
              <article className="w-full group rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/70 dark:hover:border-[#00E676]/70 p-5 transition-all duration-300 hover:-translate-y-1.5 shadow-sm dark:shadow-black/35 flex flex-col justify-between">
                
                <div>
                  {/* Project Screenshot */}
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden bg-slate-100 dark:bg-[#080C0A] border border-slate-200 dark:border-[#24332A] mb-4 group/thumb">
                    <img
                      src={project.image}
                      alt={`${project.title} live website screenshot`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover/thumb:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#080C0A]/85 backdrop-blur-md border border-[#00E676]/40 text-[10px] font-mono font-semibold text-[#00E676]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#00E676] animate-pulse" />
                      {project.status}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight group-hover:text-[#16A34A] dark:group-hover:text-[#00E676] transition-colors">
                      {project.title}
                    </h3>
                    <span className="shrink-0 text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0D120F] text-slate-600 dark:text-[#9CA3AF] border border-slate-200 dark:border-[#24332A]">
                      {project.category}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#9CA3AF] leading-relaxed mb-4">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <div className="space-y-1.5 mb-4 p-3 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200/80 dark:border-[#24332A]">
                    {project.highlights.map((highlight, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676] shrink-0 mt-0.5" />
                        <span className="leading-snug">{highlight}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 text-[11px] font-mono rounded-md bg-slate-100 dark:bg-[#0D120F] text-slate-700 dark:text-white border border-slate-200 dark:border-[#24332A]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons: View Project (Case Study), Live Demo, GitHub */}
                <div className="pt-3.5 border-t border-slate-200 dark:border-[#24332A] flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-semibold text-xs text-slate-800 dark:text-white bg-slate-100 dark:bg-[#0D120F] hover:border-[#16A34A] dark:hover:border-[#00E676] border border-slate-200 dark:border-[#24332A] transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                    <span>View Project</span>
                  </button>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl font-bold text-xs text-white dark:text-[#080C0A] bg-[#16A34A] dark:bg-[#00E676] hover:brightness-105 transition-all"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Live Demo</span>
                  </a>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repository for ${project.title}`}
                    className="p-2 rounded-xl text-slate-700 dark:text-white bg-slate-100 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all"
                    title="GitHub Repository"
                  >
                    <GithubIcon className="w-4 h-4" />
                  </a>
                </div>

              </article>
            </div>
          ))}
        </div>

      </div>

      {/* Phase 11: Project Case Study Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close case study modal"
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-white hover:border-[#00E676] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676] text-[11px] font-mono font-semibold mb-3">
              {selectedProject.status} • {selectedProject.category}
            </span>

            <h3 id="case-study-title" className="text-2xl font-extrabold text-slate-900 dark:text-white mb-4">
              {selectedProject.fullTitle}
            </h3>

            <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 dark:border-[#24332A] mb-5 bg-[#080C0A]">
              <img
                src={selectedProject.image}
                alt={`${selectedProject.title} screenshot`}
                className="w-full h-full object-cover object-top"
              />
            </div>

            <div className="space-y-4 text-sm text-slate-700 dark:text-[#9CA3AF]">
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-2 mb-1">
                  <Layers className="w-4 h-4 text-[#16A34A] dark:text-[#00E676]" />
                  Project Overview
                </h4>
                <p className="leading-relaxed">{selectedProject.overview}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A]">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1 text-xs uppercase font-mono">
                    <AlertTriangle className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                    Problem Statement
                  </h4>
                  <p className="text-xs leading-relaxed">{selectedProject.problem}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A]">
                  <h4 className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 mb-1 text-xs uppercase font-mono">
                    <Lightbulb className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                    Proposed Solution
                  </h4>
                  <p className="text-xs leading-relaxed">{selectedProject.solution}</p>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-slate-900 dark:text-white mb-1.5">Main Features &amp; Challenges</h4>
                <ul className="space-y-1.5">
                  {selectedProject.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <p className="text-xs mt-2 text-slate-500 dark:text-[#9CA3AF]">
                  <strong className="text-slate-800 dark:text-white">Challenge solved:</strong> {selectedProject.challenges}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-xs font-mono rounded-lg bg-slate-100 dark:bg-[#0D120F] text-slate-800 dark:text-white border border-slate-200 dark:border-[#24332A]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-200 dark:border-[#24332A] flex flex-wrap gap-3">
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs text-white dark:text-[#080C0A] bg-[#16A34A] dark:bg-[#00E676]"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live Demonstration</span>
              </a>
              <a
                href={selectedProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs text-slate-800 dark:text-white bg-slate-100 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A]"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>GitHub Repository</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
