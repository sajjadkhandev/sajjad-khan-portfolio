import React, { useRef, useState } from 'react';
import { ArrowRight, Mail, Database, Cpu, Atom } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const containerRef = useRef(null);
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  const badge3Ref = useRef(null);
  const statsRef = useRef(null);

  const [counter1, setCounter1] = useState(0);
  const [counter2, setCounter2] = useState(0);
  const [counter3, setCounter3] = useState(0);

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

    // Master Entrance Timeline
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    tl.from('.hero-headline', {
      y: 35,
      opacity: 0,
      duration: 0.8
    })
      .from('.hero-subtitle', {
        y: 25,
        opacity: 0,
        duration: 0.7
      }, '-=0.5')
      .from('.hero-tagline', {
        y: 20,
        opacity: 0,
        duration: 0.7
      }, '-=0.5')
      .fromTo('.hero-cta', 
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, clearProps: 'all' }, 
        '-=0.4'
      )
      .fromTo('.hero-stat-card', 
        { y: 25, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, clearProps: 'all' },
        '-=0.3'
      );

    // Number counters tween
    const counterObj = { val1: 0, val2: 0, val3: 0 };
    gsap.to(counterObj, {
      val1: 1,
      val2: 3,
      val3: 100,
      duration: 1.8,
      ease: 'power2.out',
      delay: 0.5,
      onUpdate: () => {
        setCounter1(Math.floor(counterObj.val1));
        setCounter2(Math.floor(counterObj.val2));
        setCounter3(Math.floor(counterObj.val3));
      }
    });

    // Desktop Badges Entrance (continuous float handled via CSS on inner card so mouse parallax never conflicts)
    if (badge1Ref.current) {
      gsap.from(badge1Ref.current, {
        x: -50,
        opacity: 0,
        duration: 1,
        delay: 0.3,
        ease: 'power3.out'
      });
    }

    if (badge2Ref.current) {
      gsap.from(badge2Ref.current, {
        x: 50,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out'
      });
    }

    if (badge3Ref.current) {
      gsap.from(badge3Ref.current, {
        y: 40,
        opacity: 0,
        duration: 1,
        delay: 0.5,
        ease: 'power3.out'
      });
    }

    // Subtle Mouse Parallax on Floating Badges
    const handleMouseMove = (e) => {
      const { innerWidth, innerHeight } = window;
      const xPercent = (e.clientX / innerWidth - 0.5) * 2;
      const yPercent = (e.clientY / innerHeight - 0.5) * 2;

      if (badge1Ref.current) {
        gsap.to(badge1Ref.current, {
          x: xPercent * 18,
          y: yPercent * 12,
          duration: 1.2,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      }
      if (badge2Ref.current) {
        gsap.to(badge2Ref.current, {
          x: -xPercent * 18,
          y: -yPercent * 12,
          duration: 1.2,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      }
      if (badge3Ref.current) {
        gsap.to(badge3Ref.current, {
          x: xPercent * 12,
          y: yPercent * 8,
          duration: 1.2,
          ease: 'power1.out',
          overwrite: 'auto'
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      id="home"
      aria-labelledby="hero-heading"
      className="relative pt-28 sm:pt-32 pb-8 sm:pb-10 flex items-center justify-center overflow-hidden bg-transparent"
    >
      {/* Decorative Floating Tech Badges (Desktop) */}
      <div 
        ref={badge1Ref}
        aria-hidden="true"
        className="hidden xl:block absolute left-8 lg:left-16 top-1/3 pointer-events-none z-10 will-change-transform"
      >
        <div className="animate-float-1 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-black/40 backdrop-blur-xl">
          <div className="p-1.5 rounded-lg bg-teal-50 dark:bg-[#1DCD9F]/10 text-[#2a9d8f] dark:text-[#1DCD9F]">
            <Atom className="w-5 h-5 text-[#2a9d8f] dark:text-[#1DCD9F] animate-spin" style={{ animationDuration: '10s' }} />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">React.js</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">Dynamic Frontend</div>
          </div>
        </div>
      </div>

      <div 
        ref={badge2Ref}
        aria-hidden="true"
        className="hidden xl:block absolute right-8 lg:right-16 top-1/3 pointer-events-none z-10 will-change-transform"
      >
        <div className="animate-float-2 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-black/40 backdrop-blur-xl">
          <div className="p-1.5 rounded-lg bg-teal-50 dark:bg-[#1DCD9F]/10 text-[#2a9d8f] dark:text-[#1DCD9F]">
            <Database className="w-5 h-5 text-[#2a9d8f] dark:text-[#1DCD9F]" />
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">MongoDB</div>
            <div className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">NoSQL & Aggregations</div>
          </div>
        </div>
      </div>

      <div 
        ref={badge3Ref}
        aria-hidden="true"
        className="hidden xl:block absolute right-24 bottom-10 pointer-events-none z-10 will-change-transform"
      >
        <div className="animate-float-1 flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-white/90 dark:bg-slate-900/85 border border-slate-200/90 dark:border-slate-800 shadow-lg shadow-slate-200/50 dark:shadow-black/40 backdrop-blur-xl">
          <div className="p-1.5 rounded-lg bg-teal-50 dark:bg-[#1DCD9F]/10 text-[#2a9d8f] dark:text-[#1DCD9F]">
            <Cpu className="w-4 h-4 text-[#2a9d8f] dark:text-[#1DCD9F]" />
          </div>
          <div className="text-xs font-bold text-slate-900 dark:text-white font-mono">Node & Express</div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 flex flex-col items-center text-center">
        
        {/* Headline with High-Impact Typography */}
        <h1 id="hero-heading" className="hero-headline text-4xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-[1.1] mb-2 text-center">
          Hi, I'm{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2a9d8f] via-teal-600 to-[#1bb48c] dark:from-[#1DCD9F] dark:via-emerald-400 dark:to-cyan-400 animate-gradient">
            {personalInfo.name}
          </span>
        </h1>

        {/* Subtitle with Flowing Gradient Text Effect */}
        <div className="hero-subtitle relative mb-3">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-800 dark:text-slate-200 text-center">
            {personalInfo.role}
          </h2>
        </div>

        {/* Tagline */}
        <p className="hero-tagline text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl sm:max-w-3xl mx-auto leading-relaxed mb-6 font-normal text-center">
          {personalInfo.tagline}
        </p>

        {/* Dual Call-to-Action Buttons */}
        <div className="relative z-20 flex flex-wrap items-center justify-center gap-3.5 w-full sm:w-auto">
          <a
            href="#projects"
            onClick={(e) => handleSmoothScroll(e, '#projects')}
            className="hero-cta group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-extrabold text-xs text-white bg-gradient-to-r from-[#2a9d8f] to-[#1DCD9F] hover:brightness-105 shadow-lg shadow-[#2a9d8f]/30 hover:shadow-xl hover:shadow-[#1DCD9F]/35 transition-all duration-300 hover:scale-105 active:scale-95 w-full sm:w-auto overflow-hidden cursor-pointer"
          >
            <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none animate-shine" />
            <span className="relative z-10">Explore My Work</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform relative z-10" />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleSmoothScroll(e, '#contact')}
            className="hero-cta inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-xs text-slate-800 dark:text-slate-100 hover:text-[#2a9d8f] dark:hover:text-[#1DCD9F] bg-white dark:bg-slate-900/80 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200/90 dark:border-slate-700/80 hover:border-[#2a9d8f]/60 dark:hover:border-[#1DCD9F]/60 transition-all duration-300 shadow-sm backdrop-blur-md hover:scale-105 active:scale-95 w-full sm:w-auto cursor-pointer"
          >
            <Mail className="w-4 h-4 text-[#2a9d8f] dark:text-[#1DCD9F]" />
            <span>Get In Touch</span>
          </a>
        </div>

        {/* Live Credibility Stats Bar with GSAP animated counter */}
        <div ref={statsRef} className="mt-8 sm:mt-10 pt-5 sm:pt-6 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-2 sm:grid-cols-4 gap-3.5 sm:gap-4 w-full max-w-3xl">
          <div className="hero-stat-card flex flex-col items-center p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/90 backdrop-blur-xl hover:border-[#2a9d8f]/60 dark:hover:border-[#1DCD9F]/60 hover:-translate-y-1 transition-all shadow-sm dark:shadow-black/30 group">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-[#2a9d8f] dark:group-hover:text-[#1DCD9F] transition-colors">
              {counter1}<span className="text-[#2a9d8f] dark:text-[#1DCD9F]">+</span>
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Year Experience</span>
          </div>

          <div className="hero-stat-card flex flex-col items-center p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/90 backdrop-blur-xl hover:border-[#2a9d8f]/60 dark:hover:border-[#1DCD9F]/60 hover:-translate-y-1 transition-all shadow-sm dark:shadow-black/30 group">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-[#2a9d8f] dark:group-hover:text-[#1DCD9F] transition-colors">
              {counter2}<span className="text-[#2a9d8f] dark:text-[#1DCD9F]">+</span>
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">MERN Projects</span>
          </div>

          <div className="hero-stat-card flex flex-col items-center p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/90 backdrop-blur-xl hover:border-[#2a9d8f]/60 dark:hover:border-[#1DCD9F]/60 hover:-translate-y-1 transition-all shadow-sm dark:shadow-black/30 group">
            <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight group-hover:text-[#2a9d8f] dark:group-hover:text-[#1DCD9F] transition-colors">
              {counter3}<span className="text-[#2a9d8f] dark:text-[#1DCD9F]">%</span>
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Responsive Code</span>
          </div>

          <div className="hero-stat-card flex flex-col items-center p-3.5 rounded-2xl bg-white/90 dark:bg-slate-900/75 border border-slate-200/90 dark:border-slate-800/90 backdrop-blur-xl hover:border-[#2a9d8f]/60 dark:hover:border-[#1DCD9F]/60 hover:-translate-y-1 transition-all shadow-sm dark:shadow-black/30 group">
            <span className="text-2xl sm:text-3xl font-extrabold text-[#2a9d8f] dark:text-[#1DCD9F] tracking-tight group-hover:text-teal-600 dark:group-hover:text-cyan-400 transition-colors">
              MERN
            </span>
            <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 uppercase tracking-wider mt-1">Stack Focus</span>
          </div>
        </div>

      </div>
    </section>
  );
}
