'use client';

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

    // Gentle vertical float on portrait only (never rotated)
    gsap.to('.hero-portrait-float', {
      y: -8,
      duration: 2.8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Synchronized 6s 360-degree 3D orbital rotation for back & front ring layers
    gsap.to('.orbit-spin', {
      rotation: 360,
      duration: 6,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%'
    });

    // Subtle pulsing neon glow on ambient aura
    gsap.to('.orbit-glow-pulse', {
      scale: 1.08,
      opacity: 0.85,
      duration: 2.2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });

    // Subtle floating green particles
    gsap.to('.hero-ambient-particle', {
      y: -12,
      opacity: 0.9,
      duration: 2.4,
      stagger: 0.4,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    });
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

            {/* Short Introduction with Neon Green Left Accent Bar */}
            <p className="hero-stagger text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed mb-7 border-l-2 border-[#2a9d8f] dark:border-[#10e870] pl-4">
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

          {/* Right Column: Natural Borderless Portrait with 3D Neon Green Orbit */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative">
            <div className="hero-portrait relative flex items-center justify-center w-[330px] sm:w-[410px] lg:w-[470px] h-[380px] sm:h-[450px] lg:h-[510px]">
              
              {/* Pulsing Neon Green Ambient Aura behind portrait (z-0) */}
              <div
                aria-hidden="true"
                className="orbit-glow-pulse absolute inset-8 z-0 rounded-full bg-radial from-[#10e870]/20 via-[#1DCD9F]/06 to-transparent blur-3xl opacity-60 pointer-events-none"
              />

              {/* Subtle Moving Green Particles around Portrait */}
              <span aria-hidden="true" className="hero-ambient-particle absolute top-14 left-8 z-0 w-2 h-2 rounded-full bg-[#10e870]/70 shadow-[0_0_10px_#10e870] pointer-events-none" />
              <span aria-hidden="true" className="hero-ambient-particle absolute bottom-20 left-4 z-20 w-1.5 h-1.5 rounded-full bg-[#1DCD9F]/80 shadow-[0_0_8px_#1DCD9F] pointer-events-none" />
              <span aria-hidden="true" className="hero-ambient-particle absolute top-28 right-6 z-0 w-2 h-2 rounded-full bg-[#10e870]/75 shadow-[0_0_12px_#10e870] pointer-events-none" />
              <span aria-hidden="true" className="hero-ambient-particle absolute bottom-14 right-10 z-20 w-1.5 h-1.5 rounded-full bg-[#10e870]/80 shadow-[0_0_10px_#10e870] pointer-events-none" />

              {/* LAYER 1 (z-0): Back Half of 3D Tilted Elliptical Orbit Ring (Passes Behind Body) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none -rotate-12 [clip-path:inset(0_0_50%_0)] [perspective:900px]"
              >
                <div
                  className="w-[320px] sm:w-[390px] lg:w-[450px] h-[320px] sm:h-[390px] lg:h-[450px] flex items-center justify-center"
                  style={{ transform: 'rotateX(74deg)', transformStyle: 'preserve-3d' }}
                >
                  <div className="orbit-spin relative w-full h-full rounded-full border-2 border-[#10e870]/35 shadow-[0_0_24px_rgba(16,232,112,0.4)]">
                    {/* Bright Neon Energy Arc */}
                    <div className="absolute -inset-[2px] rounded-full border-t-[3px] border-r-[3px] border-[#10e870] border-b-transparent border-l-transparent drop-shadow-[0_0_14px_rgba(16,232,112,0.95)]" />
                    {/* Orbiting Neon Particles */}
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#10e870] shadow-[0_0_14px_4px_rgba(16,232,112,0.95)]" />
                    <span className="absolute bottom-6 left-10 w-2 h-2 rounded-full bg-[#1DCD9F] shadow-[0_0_10px_3px_rgba(29,205,159,0.9)]" />
                    <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_12px_3px_rgba(16,232,112,0.9)]" />
                  </div>
                </div>
              </div>

              {/* LAYER 2 (z-10): Original Borderless Portrait with Gentle Vertical Float (Never Rotated) */}
              <div className="hero-portrait-float relative z-10 flex items-center justify-center pointer-events-none">
                <img
                  src={personalInfo.avatar}
                  alt="Sajjad Khan — Full-Stack MERN Developer"
                  width={420}
                  height={500}
                  className="w-[300px] sm:w-[360px] lg:w-[420px] h-[370px] sm:h-[440px] lg:h-[500px] object-cover object-top [mask-image:radial-gradient(ellipse_68%_72%_at_50%_46%,black_58%,transparent_98%)]"
                />
              </div>

              {/* LAYER 3 (z-20): Front Half of 3D Tilted Elliptical Orbit Ring (Passes In Front of Body) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none -rotate-12 [clip-path:inset(50%_0_0_0)] [perspective:900px]"
              >
                <div
                  className="w-[320px] sm:w-[390px] lg:w-[450px] h-[320px] sm:h-[390px] lg:h-[450px] flex items-center justify-center"
                  style={{ transform: 'rotateX(74deg)', transformStyle: 'preserve-3d' }}
                >
                  <div className="orbit-spin relative w-full h-full rounded-full border-2 border-[#10e870]/45 shadow-[0_0_28px_rgba(16,232,112,0.5)]">
                    {/* Bright Neon Energy Arc */}
                    <div className="absolute -inset-[2px] rounded-full border-t-[3px] border-r-[3px] border-[#10e870] border-b-transparent border-l-transparent drop-shadow-[0_0_16px_rgba(16,232,112,0.95)]" />
                    {/* Orbiting Neon Particles */}
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#10e870] shadow-[0_0_14px_4px_rgba(16,232,112,0.95)]" />
                    <span className="absolute bottom-6 left-10 w-2 h-2 rounded-full bg-[#1DCD9F] shadow-[0_0_10px_3px_rgba(29,205,159,0.9)]" />
                    <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_12px_3px_rgba(16,232,112,0.9)]" />
                  </div>
                </div>
              </div>

              {/* Stylized Motto Accent on Top Right */}
              <div aria-hidden="true" className="hidden sm:flex flex-col font-mono text-base lg:text-lg font-bold leading-snug select-none absolute top-4 right-0 lg:-right-2 z-20">
                <span className="text-slate-700 dark:text-slate-200 -rotate-6">Code</span>
                <span className="text-slate-800 dark:text-white pl-2 -rotate-3">Build</span>
                <span className="text-[#2a9d8f] dark:text-[#10e870] pl-1 -rotate-6 underline decoration-[#10e870]/70 underline-offset-4">Grow</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
