import React, { useRef } from 'react';
import { ArrowRight, Code2, Handshake, Mail } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const containerRef = useRef(null);

  const handleSmoothScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.querySelector(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.fromTo(
      '.hero-stagger',
      { y: 24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, stagger: 0.08, clearProps: 'all' }
    ).fromTo(
      '.hero-portrait',
      { scale: 0.94, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.75, clearProps: 'all' },
      '-=0.45'
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative pt-24 sm:pt-28 pb-10 sm:pb-12 overflow-hidden bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Intro, CTA & Social Links */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Top Status Pill */}
            <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 mb-5 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10e870] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2a9d8f] dark:bg-[#10e870]"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Big Name Headline */}
            <h1
              id="hero-heading"
              className="hero-stagger text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05] text-slate-900 dark:text-white mb-2"
            >
              {personalInfo.firstName}{' '}
              <span className="text-[#2a9d8f] dark:text-[#10e870]">{personalInfo.lastName}</span>
            </h1>

            {/* Role Subtitle */}
            <h2 className="hero-stagger text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4">
              Full-Stack <span className="text-[#2a9d8f] dark:text-[#10e870]">MERN</span> Developer
            </h2>

            {/* Short Introduction */}
            <p className="hero-stagger text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mb-7">
              I'm a passionate <span className="text-[#2a9d8f] dark:text-[#10e870] font-semibold">Full-Stack MERN Developer</span> from Karachi, Pakistan. I build modern, responsive and scalable web applications.
            </p>

            {/* Primary & Secondary CTA Buttons */}
            <div className="hero-stagger relative z-20 flex flex-wrap items-center gap-3.5 mb-7 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, '#projects')}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-bold text-sm text-white dark:text-slate-950 bg-[#2a9d8f] dark:bg-[#10e870] hover:brightness-105 shadow-md shadow-[#2a9d8f]/20 dark:shadow-[#10e870]/20 transition-all duration-200 hover:scale-[1.02] active:scale-95 w-full sm:w-auto cursor-pointer"
              >
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full font-semibold text-sm text-slate-800 dark:text-white bg-white dark:bg-[#0f1729] hover:bg-slate-50 dark:hover:bg-slate-800/80 border border-slate-300 dark:border-slate-700 hover:border-[#2a9d8f] dark:hover:border-[#10e870]/70 transition-all duration-200 hover:scale-[1.02] active:scale-95 w-full sm:w-auto cursor-pointer"
              >
                <span>Let's Work Together</span>
                <Handshake className="w-4 h-4 text-[#2a9d8f] dark:text-[#10e870]" />
              </a>
            </div>

            {/* Social Icon Row */}
            <div className="hero-stagger flex items-center gap-3">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="p-2.5 rounded-full bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#2a9d8f] dark:hover:text-[#10e870] hover:border-[#2a9d8f] dark:hover:border-[#10e870]/60 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="p-2.5 rounded-full bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#2a9d8f] dark:hover:text-[#10e870] hover:border-[#2a9d8f] dark:hover:border-[#10e870]/60 transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${personalInfo.social.email}`}
                aria-label="Send Email"
                title="Email Sajjad"
                className="p-2.5 rounded-full bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#2a9d8f] dark:hover:text-[#10e870] hover:border-[#2a9d8f] dark:hover:border-[#10e870]/60 transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href="#skills"
                onClick={(e) => handleSmoothScroll(e, '#skills')}
                aria-label="View Technical Skills"
                title="Skills & Tech Stack"
                className="p-2.5 rounded-full bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:text-[#2a9d8f] dark:hover:text-[#10e870] hover:border-[#2a9d8f] dark:hover:border-[#10e870]/60 transition-all"
              >
                <Code2 className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Original Photo with Neon Green Accent Glow */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative">
            <div className="hero-portrait relative flex items-center gap-5">
              {/* Subtle Radial Glow Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-0 -m-4 rounded-full bg-radial from-[#2a9d8f]/20 dark:from-[#10e870]/20 via-[#1DCD9F]/05 to-transparent blur-2xl pointer-events-none"
              />

              {/* Portrait Frame */}
              <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full p-1.5 bg-gradient-to-br from-[#2a9d8f]/60 dark:from-[#10e870]/60 via-slate-300/40 dark:via-slate-700/40 to-transparent shadow-2xl shadow-slate-300/40 dark:shadow-black/60">
                <div className="w-full h-full rounded-full overflow-hidden bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800">
                  <img
                    src={personalInfo.avatar}
                    alt="Sajjad Khan — Full-Stack MERN Developer"
                    width={320}
                    height={320}
                    className="w-full h-full object-cover object-[center_14%]"
                  />
                </div>
              </div>

              {/* Stylized Motto Accent matching reference */}
              <div aria-hidden="true" className="hidden xl:flex flex-col font-mono text-lg font-bold leading-snug select-none">
                <span className="text-slate-700 dark:text-slate-200 -rotate-6">Code</span>
                <span className="text-slate-800 dark:text-white pl-2 -rotate-3">Build</span>
                <span className="text-[#2a9d8f] dark:text-[#10e870] pl-1 -rotate-6 underline decoration-[#10e870]/60 underline-offset-4">Grow</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
