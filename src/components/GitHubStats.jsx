'use client';

import React, { useEffect, useState } from 'react';
import { ExternalLink, FolderGit2, Cpu, GraduationCap, Code2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { personalInfo, projectsData, skillCategories, timelineData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

export default function GitHubStats() {
  const [githubProfile, setGithubProfile] = useState(null);

  const totalSkills = skillCategories.reduce((acc, cat) => acc + cat.skills.length, 0);

  useEffect(() => {
    let active = true;
    fetch(`https://api.github.com/users/${personalInfo.social.githubUsername}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.public_repos === 'number') {
          setGithubProfile(data);
        }
      })
      .catch(() => {
        // Fallback gracefully to clean profile link without fake stats
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    {
      label: 'Live Projects',
      value: `${projectsData.length}`,
      icon: FolderGit2
    },
    {
      label: 'Technologies Used',
      value: `${totalSkills}`,
      icon: Cpu
    },
    {
      label: 'Education & Milestones',
      value: `${timelineData.length}`,
      icon: GraduationCap
    }
  ];

  return (
    <section aria-labelledby="github-stats-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* GitHub Developer Profile Bento Card */}
          <AnimatedSection className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-6 sm:p-7 shadow-sm dark:shadow-black/30 flex flex-col justify-between transition-all duration-300">
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676]">
                      <GithubIcon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#16A34A] dark:text-[#00E676] font-semibold block">
                        06 // GITHUB PROFILE
                      </span>
                      <h2 id="github-stats-heading" className="text-xl font-bold text-slate-900 dark:text-white">
                        @{personalInfo.social.githubUsername}
                      </h2>
                    </div>
                  </div>
                  {githubProfile && (
                    <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-xs font-mono font-semibold text-[#16A34A] dark:text-[#00E676]">
                      {githubProfile.public_repos} Public Repos
                    </span>
                  )}
                </div>

                <p className="text-sm text-slate-600 dark:text-[#9CA3AF] leading-relaxed mb-5">
                  Explore my source code, full-stack MERN experiments, frontend components, and open repositories on GitHub.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200 dark:border-[#24332A]">
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-600 dark:text-[#9CA3AF]">
                  <Code2 className="w-3.5 h-3.5 text-[#16A34A] dark:text-[#00E676]" />
                  JavaScript • React • Node.js • MongoDB
                </span>
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white dark:text-[#080C0A] bg-[#16A34A] dark:bg-[#00E676] hover:brightness-105 transition-all"
                >
                  <span>View GitHub Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Verified Portfolio Statistics Bento Cards */}
          <AnimatedSection delay={100} className="lg:col-span-6 flex">
            <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/60 dark:hover:border-[#00E676]/50 p-5 shadow-sm dark:shadow-black/30 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676] w-fit mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                        {stat.value}
                      </div>
                      <div className="text-xs font-mono text-slate-600 dark:text-[#9CA3AF] mt-1">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </AnimatedSection>

        </div>
      </div>
    </section>
  );
}
