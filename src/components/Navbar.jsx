import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, Download } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { GithubIcon, LinkedinIcon } from './Icons';
import { navLinks, personalInfo } from '../data/portfolioData';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isDark, setIsDark] = useState(() => {
    if (typeof document !== 'undefined') {
      return document.documentElement.classList.contains('dark');
    }
    return true;
  });
  const navRef = useRef(null);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const theme = nextDark ? 'dark' : 'light';
    document.documentElement.classList.toggle('dark', nextDark);
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) meta.content = theme;
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((link) => link.href.substring(1));
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const sectionEl = document.getElementById(sections[i]);
        if (sectionEl && scrollPosition >= sectionEl.offsetTop) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    gsap.fromTo(
      navRef.current,
      { y: -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform' }
    );
  }, { scope: navRef });

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setIsOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      ref={navRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#080d1a]/90 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 shadow-md shadow-slate-200/30 dark:shadow-black/40 py-3'
          : 'bg-white/60 dark:bg-[#080d1a]/75 backdrop-blur-md border-b border-transparent dark:border-slate-800/40 py-3.5'
      }`}
    >
      {/* Compositor-only scroll progress bar */}
      <div
        aria-hidden="true"
        className="scroll-progress-bar absolute top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#2a9d8f] via-[#10e870] to-[#1DCD9F] origin-left scale-x-0 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo: SK + Sajjad Khan */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2.5 shrink-0"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 dark:bg-[#0f172a] border border-slate-700 dark:border-[#10e870]/40 text-white font-mono font-extrabold text-sm shadow-sm group-hover:border-[#10e870] transition-colors">
              <span>S</span>
              <span className="text-[#10e870]">K</span>
            </div>
            <span className="font-bold text-lg tracking-tight text-slate-900 dark:text-white">
              {personalInfo.firstName}{' '}
              <span className="text-[#2a9d8f] dark:text-[#10e870]">{personalInfo.lastName}</span>
            </span>
          </a>

          {/* Desktop Navigation Links with active neon green underline */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#2a9d8f] dark:text-white font-semibold'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#2a9d8f] dark:bg-[#10e870]" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: GitHub, LinkedIn, Theme Toggle, Contact Pill */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#2a9d8f] dark:hover:text-[#10e870] hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-[#2a9d8f] dark:hover:text-[#10e870] hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-lg bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-amber-300 hover:border-[#2a9d8f] dark:hover:border-[#10e870] transition-colors cursor-pointer"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#2a9d8f]" />}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-slate-900 dark:text-white bg-white dark:bg-[#0f172a] border border-[#2a9d8f] dark:border-[#10e870]/70 hover:bg-[#2a9d8f] hover:text-white dark:hover:bg-[#10e870] dark:hover:text-slate-950 transition-all duration-200 shadow-xs"
            >
              <span>Let's Talk</span>
              <Download className="w-3.5 h-3.5 opacity-80 hidden" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-amber-300"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#2a9d8f]" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100"
            >
              {isOpen ? <X className="w-5 h-5 text-[#2a9d8f] dark:text-[#10e870]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="md:hidden bg-white/95 dark:bg-[#080d1a]/95 border-b border-slate-200 dark:border-slate-800 shadow-xl backdrop-blur-xl animate-fade-in-up"
        >
          <div className="px-4 pt-2 pb-5 space-y-1.5">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#2a9d8f] dark:text-[#10e870] bg-slate-100 dark:bg-slate-900 font-semibold'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900/60'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-2 flex items-center gap-3 px-2">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex-1 text-center px-4 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-[#10e870]"
              >
                Let's Talk
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
