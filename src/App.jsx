import React from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';

export default function App() {
  return (
    <div className="min-h-screen bg-[#ffffff] dark:bg-[#080d1a] text-slate-900 dark:text-slate-100 flex flex-col font-sans selection:bg-[#2a9d8f]/20 selection:text-[#2a9d8f] dark:selection:bg-[#10e870]/25 dark:selection:text-[#10e870] relative overflow-x-hidden transition-colors duration-300">
      {/* Subtle Animated Background */}
      <AnimatedBackground />

      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-grow relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>

      {/* Floating WhatsApp and Scroll to Top Quick Actions */}
      <FloatingActions />

      {/* Footer */}
      <Footer />
    </div>
  );
}
