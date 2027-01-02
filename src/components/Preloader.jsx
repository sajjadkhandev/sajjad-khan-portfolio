'use client';

import React, { useEffect, useState } from 'react';

/**
 * Lightweight luxury preloader with animated SK monogram.
 * Shows briefly on initial mount only and never blocks or adds artificial delays.
 */
export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fadeDelay = prefersReducedMotion ? 0 : 350;
    const hideDelay = prefersReducedMotion ? 0 : 680;

    const fadeTimer = setTimeout(() => setFading(true), fadeDelay);
    const hideTimer = setTimeout(() => setVisible(false), hideDelay);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#080C0A] transition-opacity duration-300 pointer-events-none ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="flex flex-col items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-[#111814] border border-[#24332A] flex items-center justify-center shadow-[0_0_30px_rgba(0,230,118,0.18)]">
          <span className="font-mono text-2xl font-extrabold tracking-tight text-white">
            S<span className="text-[#00E676]">K</span>
          </span>
        </div>
        <div className="w-32 h-1 rounded-full bg-[#111814] border border-[#24332A] overflow-hidden">
          <div className="h-full bg-gradient-to-r from-[#16A34A] to-[#00E676] animate-[pulse_0.6s_ease-in-out_infinite] w-full origin-left" />
        </div>
      </div>
    </div>
  );
}
