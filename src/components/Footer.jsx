'use client';

import React from 'react';
import { Mail, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon, WhatsappIcon } from './Icons';
import { personalInfo } from '../data/portfolioData';

const currentYear = new Date().getFullYear();

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white/95 dark:bg-[#080d1a]/95 border-t border-slate-200/80 dark:border-slate-800/80 py-6 backdrop-blur-xl transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-600 dark:text-slate-400">
          
          <div>
            © {currentYear} {personalInfo.name}. All rights reserved.
          </div>

          <div className="text-center text-slate-700 dark:text-slate-300">
            {personalInfo.role} <span className="text-[#2a9d8f] dark:text-[#10e870]">|</span> {personalInfo.location.current}
          </div>

          <div className="flex items-center gap-2">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#2a9d8f] dark:hover:text-[#10e870] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
            </a>

            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#2a9d8f] dark:hover:text-[#10e870] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
            </a>

            <a
              href={`mailto:${personalInfo.social.email}`}
              aria-label="Direct Email"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#2a9d8f] dark:hover:text-[#10e870] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
            </a>

            <a
              href={personalInfo.social.whatsappDirect}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-[#10e870] transition-colors"
            >
              <WhatsappIcon className="w-3.5 h-3.5 fill-current" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll Back to Top"
              title="Back to Top"
              className="p-2 rounded-lg bg-slate-100 dark:bg-[#0f1729] border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:text-[#2a9d8f] dark:hover:text-[#10e870] transition-colors cursor-pointer"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
}
