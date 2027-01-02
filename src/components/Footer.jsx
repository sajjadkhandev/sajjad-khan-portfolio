'use client';

import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import { personalInfo, navLinks } from '../data/portfolioData';

const currentYear = new Date().getFullYear();

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-white/95 dark:bg-[#0D120F] border-t border-slate-200 dark:border-[#24332A] py-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-200 dark:border-[#24332A]">
          
          {/* Brand: SK + Sajjad Khan + Title */}
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-slate-900 dark:bg-[#111814] border border-slate-700 dark:border-[#24332A] text-white font-mono font-extrabold text-sm">
              <span>S</span>
              <span className="text-[#00E676]">K</span>
            </div>
            <div>
              <div className="font-bold text-slate-900 dark:text-white text-base">
                {personalInfo.name}
              </div>
              <div className="text-xs font-mono text-[#16A34A] dark:text-[#00E676]">
                {personalInfo.role}
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-xs font-mono text-slate-600 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Social Links & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors"
            >
              <LinkedinIcon className="w-4 h-4" />
            </a>

            <a
              href={`mailto:${personalInfo.social.email}`}
              aria-label="Direct Email"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <a
              href={personalInfo.social.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors"
            >
              <WhatsappIcon className="w-4 h-4 fill-current" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to Top"
              title="Back to Top"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] text-slate-700 dark:text-[#9CA3AF] hover:text-[#16A34A] dark:hover:text-[#00E676] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs font-mono text-slate-500 dark:text-[#9CA3AF]">
          <div>© {currentYear} {personalInfo.name}. All rights reserved.</div>
          <div>Designed &amp; Developed by {personalInfo.name}.</div>
        </div>
      </div>
    </footer>
  );
}
