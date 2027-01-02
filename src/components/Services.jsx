'use client';

import React from 'react';
import {
  Layout,
  Layers,
  Smartphone,
  Workflow,
  Database,
  ShieldCheck,
  Zap,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { servicesData, whyWorkWithMeData } from '../data/portfolioData';
import AnimatedSection from './AnimatedSection';

const serviceIconMap = {
  Layout,
  Layers,
  Smartphone,
  Workflow,
  Database,
  ShieldCheck,
  Zap,
  Sparkles
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="py-12 sm:py-16 relative overflow-hidden bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <AnimatedSection className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="inline-block text-xs font-mono uppercase tracking-widest text-[#16A34A] dark:text-[#00E676] font-semibold mb-2">
              05 // PROFESSIONAL SERVICES
            </span>
            <h2 id="services-heading" className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              What I <span className="text-[#16A34A] dark:text-[#00E676]">Build &amp; Deliver</span>
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-[#9CA3AF] max-w-md">
            End-to-end web development services tailored for startups, businesses, and international clients.
          </p>
        </AnimatedSection>

        {/* 8 Service Bento Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-6">
          {servicesData.map((service, idx) => {
            const Icon = serviceIconMap[service.icon] || Layout;
            return (
              <AnimatedSection key={service.title} delay={idx * 45} className="flex">
                <div className="w-full group rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] hover:border-[#16A34A]/70 dark:hover:border-[#00E676]/60 p-5 transition-all duration-300 hover:-translate-y-1 shadow-sm dark:shadow-black/30">
                  <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-[#0D120F] border border-emerald-200 dark:border-[#24332A] text-[#16A34A] dark:text-[#00E676] w-fit mb-3.5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 group-hover:text-[#16A34A] dark:group-hover:text-[#00E676] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#9CA3AF] leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>

        {/* Why Work With Me Bento Strip */}
        <AnimatedSection delay={120}>
          <div className="rounded-2xl bg-white/95 dark:bg-[#111814] border border-slate-200 dark:border-[#24332A] p-6 sm:p-7 shadow-sm dark:shadow-black/30">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
              Why Work <span className="text-[#16A34A] dark:text-[#00E676]">With Me</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {whyWorkWithMeData.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 dark:bg-[#0D120F] border border-slate-200 dark:border-[#24332A] text-xs sm:text-sm font-medium text-slate-800 dark:text-white"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] dark:text-[#00E676] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

      </div>
    </section>
  );
}
