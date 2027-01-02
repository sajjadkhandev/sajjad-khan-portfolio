import Preloader from '../components/Preloader';
import AnimatedBackground from '../components/AnimatedBackground';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import TechMarquee from '../components/TechMarquee';
import Experience from '../components/Experience';
import Projects from '../components/Projects';
import Services from '../components/Services';
import GitHubStats from '../components/GitHubStats';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import FloatingActions from '../components/FloatingActions';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#ffffff] dark:bg-[#080C0A] text-slate-900 dark:text-[#FFFFFF] flex flex-col font-sans selection:bg-[#16A34A]/20 selection:text-[#16A34A] dark:selection:bg-[#00E676]/25 dark:selection:text-[#00E676] relative overflow-x-hidden transition-colors duration-300">
      <Preloader />
      <AnimatedBackground />
      <Navbar />

      <main className="flex-grow relative z-10">
        <Hero />
        <About />
        <Skills />
        <TechMarquee />
        <Experience />
        <Projects />
        <Services />
        <GitHubStats />
        <Contact />
      </main>

      <FloatingActions />
      <Footer />
    </div>
  );
}
