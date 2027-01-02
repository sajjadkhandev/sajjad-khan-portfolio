'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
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
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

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
      { y: -20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform' }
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
        scrolled ? 'pt-2.5 px-3 sm:px-6' : 'pt-3.5 px-3 sm:px-6'
      }`}
    >
      {/* Floating Premium Glassmorphism Navbar Container */}
      <div
        className={`max-w-7xl mx-auto rounded-2xl transition-all duration-300 ${
          scrolled
            ? 'bg-white/90 dark:bg-[#0D120F]/90 backdrop-blur-xl border border-slate-200/90 dark:border-[#24332A] shadow-lg shadow-slate-200/30 dark:shadow-black/50 px-4 sm:px-5 py-2.5'
            : 'bg-white/75 dark:bg-[#0D120F]/75 backdrop-blur-md border border-slate-200/60 dark:border-[#24332A]/70 px-4 sm:px-5 py-3'
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          {/* Custom SK Logo */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="group flex items-center gap-2.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] rounded-xl"
          >
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 dark:bg-[#111814] border border-slate-700 dark:border-[#24332A] group-hover:border-[#00E676] text-white font-mono font-extrabold text-sm transition-colors">
              <span>S</span>
              <span className="text-[#00E676]">K</span>
            </div>
            <span className="font-bold text-base sm:text-lg tracking-tight text-slate-900 dark:text-white">
              {personalInfo.firstName}{' '}
              <span className="text-[#16A34A] dark:text-[#00E676]">{personalInfo.lastName}</span>
            </span>
          </a>

          {/* Desktop Navigation Items */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`relative px-3 py-1.5 rounded-xl text-xs xl:text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676] ${
                    isActive
                      ? 'text-[#16A34A] dark:text-[#00E676] bg-emerald-50 dark:bg-[#00E676]/10 font-semibold'
                      : 'text-slate-600 dark:text-[#9CA3AF] hover:text-slate-900 dark:hover:text-white hover:bg-slate-100/70 dark:hover:bg-[#111814]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Socials, Theme Toggle, Hire Me */}
          <div className="hidden md:flex items-center gap-2">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-xl text-slate-600 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] hover:bg-slate-100 dark:hover:bg-[#111814] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-xl text-slate-600 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] hover:bg-slate-100 dark:hover:bg-[#111814] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-amber-300 hover:border-[#16A34A] dark:hover:border-[#00E676] transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#16A34A]" />}
            </button>

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white dark:text-[#080C0A] bg-[#16A34A] dark:bg-[#00E676] hover:brightness-105 transition-all duration-200 shadow-sm dark:shadow-[0_0_20px_rgba(0,230,118,0.2)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00E676]"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-amber-300"
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-[#16A34A]" />}
            </button>
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              className="p-2 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-800 dark:text-white"
            >
              {isOpen ? <X className="w-5 h-5 text-[#00E676]" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Animated Mobile Menu */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="lg:hidden mt-3 pt-3 border-t border-slate-200 dark:border-[#24332A] space-y-1 animate-fade-in-up"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#16A34A] dark:text-[#00E676] bg-emerald-50 dark:bg-[#00E676]/10 font-semibold'
                      : 'text-slate-700 dark:text-[#9CA3AF] hover:bg-slate-100 dark:hover:bg-[#111814]'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
            <div className="pt-2 flex items-center gap-2.5">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-white"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-white"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex-1 text-center px-4 py-2.5 rounded-xl text-xs font-bold text-white dark:text-[#080C0A] bg-[#16A34A] dark:bg-[#00E676]"
              >
                Hire Me
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
