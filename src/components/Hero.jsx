'use client';

import React, { useRef } from 'react';
import { ArrowRight, Mail, Printer, Briefcase } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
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

  const handlePrintCV = () => {
    window.print();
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

    // Subtle pulsing emerald glow behind portrait
    gsap.to('.orbit-glow-pulse', {
      scale: 1.07,
      opacity: 0.8,
      duration: 2.4,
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
      className="relative pt-24 sm:pt-28 pb-10 sm:pb-14 overflow-hidden bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Left Column: Cinematic Intro & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Availability Pill */}
            <div className="hero-stagger inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-xs font-mono text-slate-700 dark:text-[#9CA3AF] mb-5">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E676] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#16A34A] dark:bg-[#00E676]"></span>
              </span>
              <span>{personalInfo.status}</span>
            </div>

            {/* Main Heading */}
            <h1
              id="hero-heading"
              className="hero-stagger text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight leading-[1.06] text-slate-900 dark:text-white mb-3"
            >
              Hi, I&apos;m{' '}
              <span className="text-[#16A34A] dark:text-[#00E676]">
                {personalInfo.name}.
              </span>
            </h1>

            {/* Professional Title */}
            <h2 className="hero-stagger text-xl sm:text-2xl lg:text-3xl font-bold tracking-tight text-slate-800 dark:text-slate-100 mb-4">
              Full-Stack <span className="text-[#16A34A] dark:text-[#00E676]">MERN</span> Developer.
            </h2>

            {/* Description */}
            <p className="hero-stagger text-base sm:text-lg text-slate-600 dark:text-[#9CA3AF] max-w-xl leading-relaxed mb-7 border-l-2 border-[#16A34A] dark:border-[#00E676] pl-4">
              {personalInfo.tagline}
            </p>

            {/* CTA Buttons: Explore My Work, Download CV, Hire Me */}
            <div className="hero-stagger relative z-20 flex flex-wrap items-center gap-3 mb-7 w-full sm:w-auto">
              <a
                href="#projects"
                onClick={(e) => handleSmoothScroll(e, '#projects')}
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-white dark:text-[#080C0A] bg-[#16A34A] dark:bg-[#00E676] hover:brightness-105 shadow-md shadow-[#16A34A]/20 dark:shadow-[#00E676]/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                type="button"
                onClick={handlePrintCV}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-800 dark:text-white bg-white dark:bg-[#111814] hover:bg-slate-50 dark:hover:bg-[#16201a] border border-slate-300 dark:border-[#24332A] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto cursor-pointer"
              >
                <Printer className="w-4 h-4 text-[#16A34A] dark:text-[#00E676]" />
                <span>Download CV</span>
              </button>

              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, '#contact')}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm text-slate-800 dark:text-white bg-white dark:bg-[#0D120F] hover:bg-slate-50 dark:hover:bg-[#111814] border border-slate-300 dark:border-[#24332A] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all duration-200 hover:-translate-y-0.5 active:scale-95 w-full sm:w-auto cursor-pointer"
              >
                <Briefcase className="w-4 h-4 text-[#16A34A] dark:text-[#00E676]" />
                <span>Hire Me</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="hero-stagger flex items-center gap-3">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all"
              >
                <GithubIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.social.whatsappDirect}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                title="WhatsApp"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all"
              >
                <WhatsappIcon className="w-4 h-4 fill-current" />
              </a>

              <a
                href={`mailto:${personalInfo.social.email}`}
                aria-label="Send Email"
                title="Email Sajjad"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] hover:border-[#16A34A] dark:hover:border-[#00E676] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Original Borderless Portrait with 3D Emerald Orbit */}
          <div className="lg:col-span-5 flex items-center justify-center lg:justify-end relative">
            <div className="hero-portrait relative flex items-center justify-center w-[320px] sm:w-[400px] lg:w-[460px] h-[380px] sm:h-[450px] lg:h-[510px]">
              
              {/* Cinematic Emerald Green Ambient Lighting Behind Portrait */}
              <div
                aria-hidden="true"
                className="orbit-glow-pulse absolute inset-8 z-0 rounded-full bg-radial from-[#00E676]/18 via-[#16A34A]/05 to-transparent blur-3xl opacity-60 pointer-events-none"
              />

              {/* Subtle Moving Green Particles */}
              <span aria-hidden="true" className="hero-ambient-particle absolute top-14 left-8 z-0 w-2 h-2 rounded-full bg-[#00E676]/70 shadow-[0_0_10px_#00E676] pointer-events-none" />
              <span aria-hidden="true" className="hero-ambient-particle absolute bottom-20 left-4 z-20 w-1.5 h-1.5 rounded-full bg-[#00E676]/80 shadow-[0_0_8px_#00E676] pointer-events-none" />
              <span aria-hidden="true" className="hero-ambient-particle absolute top-28 right-6 z-0 w-2 h-2 rounded-full bg-[#00E676]/75 shadow-[0_0_12px_#00E676] pointer-events-none" />
              <span aria-hidden="true" className="hero-ambient-particle absolute bottom-14 right-10 z-20 w-1.5 h-1.5 rounded-full bg-[#16A34A]/80 shadow-[0_0_10px_#00E676] pointer-events-none" />

              {/* LAYER 1 (z-0): Back Half of 3D Rotating Circular Orbit Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none -rotate-12 [clip-path:inset(0_0_50%_0)] [perspective:900px]"
              >
                <div
                  className="w-[310px] sm:w-[385px] lg:w-[445px] h-[310px] sm:h-[385px] lg:h-[445px] flex items-center justify-center"
                  style={{ transform: 'rotateX(74deg)', transformStyle: 'preserve-3d' }}
                >
                  <div className="orbit-spin relative w-full h-full rounded-full border-2 border-[#00E676]/35 shadow-[0_0_20px_rgba(0,230,118,0.35)]">
                    <div className="absolute -inset-[2px] rounded-full border-t-[3px] border-r-[3px] border-[#00E676] border-b-transparent border-l-transparent drop-shadow-[0_0_12px_rgba(0,230,118,0.9)]" />
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#00E676] shadow-[0_0_12px_3px_rgba(0,230,118,0.9)]" />
                    <span className="absolute bottom-6 left-10 w-2 h-2 rounded-full bg-[#16A34A] shadow-[0_0_10px_2px_rgba(0,230,118,0.8)]" />
                    <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-300 shadow-[0_0_10px_2px_rgba(0,230,118,0.85)]" />
                  </div>
                </div>
              </div>

              {/* LAYER 2 (z-10): Original Borderless Portrait (Unchanged Face/Clothes/Background) */}
              <div className="hero-portrait-float relative z-10 flex items-center justify-center pointer-events-none">
                <img
                  src={personalInfo.avatar}
                  alt="Sajjad Khan — Full-Stack MERN Developer"
                  width={420}
                  height={500}
                  className="w-[300px] sm:w-[360px] lg:w-[420px] h-[370px] sm:h-[440px] lg:h-[500px] object-cover object-top [mask-image:radial-gradient(ellipse_68%_72%_at_50%_46%,black_58%,transparent_98%)]"
                />
              </div>

              {/* LAYER 3 (z-20): Front Half of 3D Rotating Circular Orbit Ring */}
              <div
                aria-hidden="true"
                className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none -rotate-12 [clip-path:inset(50%_0_0_0)] [perspective:900px]"
              >
                <div
                  className="w-[310px] sm:w-[385px] lg:w-[445px] h-[310px] sm:h-[385px] lg:h-[445px] flex items-center justify-center"
                  style={{ transform: 'rotateX(74deg)', transformStyle: 'preserve-3d' }}
                >
                  <div className="orbit-spin relative w-full h-full rounded-full border-2 border-[#00E676]/45 shadow-[0_0_24px_rgba(0,230,118,0.45)]">
                    <div className="absolute -inset-[2px] rounded-full border-t-[3px] border-r-[3px] border-[#00E676] border-b-transparent border-l-transparent drop-shadow-[0_0_14px_rgba(0,230,118,0.9)]" />
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#00E676] shadow-[0_0_12px_3px_rgba(0,230,118,0.9)]" />
                    <span className="absolute bottom-6 left-10 w-2 h-2 rounded-full bg-[#16A34A] shadow-[0_0_10px_2px_rgba(0,230,118,0.8)]" />
                    <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-emerald-300 shadow-[0_0_10px_2px_rgba(0,230,118,0.85)]" />
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
