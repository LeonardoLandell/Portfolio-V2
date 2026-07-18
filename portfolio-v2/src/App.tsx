import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

// Portfolio Sections
import Prelude from "./portfolio/Prelude";
import Hero from "./portfolio/Hero";
import Manifesto from "./portfolio/Manifesto";
import Principles from "./portfolio/Priciples";
import Process from "./portfolio/Process";
import Projects from "./portfolio/Projects";
import Stack from "./portfolio/Stack";
import Lab from "./portfolio/Lab";
import Contact from "./portfolio/Contact";

// Three.js Backgrounds
import ShaderBackground from "./three/ShaderBackground";

// Admin panel / Landell OS
import LandellOS from "./admin/LandellOS";

// Password authentication prompt
import PasswordPrompt from "./components/PasswordPrompt";
import { createClient } from "./lib/supabase/client";

// Icons for navigation
import { Sparkles, ArrowUp } from "lucide-react";

export default function App() {
  const [showPrelude, setShowPrelude] = useState(true);
  const [isOSOpen, setIsOSOpen] = useState(false);
  const [isPasswordPromptOpen, setIsPasswordPromptOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Monitor scrolling to show "back to top" indicator
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 800) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Smooth scroll handler
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handlePreludeComplete = () => {
    setShowPrelude(false);
  };

  const openLandellOS = () => {
    setIsPasswordPromptOpen(false);
    setIsOSOpen(true);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) {
        setShowPrelude(false);
        setIsOSOpen(true);
        window.scrollTo(0, 0);
      }
    });
  }, []);

  // Launch Landell OS editor
  const handleEnterOS = async () => {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();

    if (data.session) {
      openLandellOS();
      return;
    }

    setIsPasswordPromptOpen(true);
  };

  const handleAuthSuccess = async () => {
    const supabase = createClient();
    const { data } = await supabase.auth.getSession();

    if (data.session) {
      openLandellOS();
    }
  };

  const handleAuthClose = () => {
    setIsPasswordPromptOpen(false);
  };

  const handleExitOS = () => {
    setIsOSOpen(false);
  };

  return (
    <div
      id="root-container"
      className="relative w-full min-h-screen bg-[#030712] overflow-x-hidden text-white font-sans selection:bg-cyan-500/30 selection:text-white"
    >
      <AnimatePresence mode="wait">
        {showPrelude ? (
          <Prelude key="prelude" onComplete={handlePreludeComplete} />
        ) : isOSOpen ? (
          // LANDELL OS VIEWPORT
          <motion.div
            key="landell-os"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <LandellOS onExit={handleExitOS} />
          </motion.div>
        ) : (
          // PUBLIC PORTFOLIO VIEWPORT
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Global 3D WebGL Background under Hero & Content */}
            <ShaderBackground />

            {/* Floating Glass Header */}
            <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl h-16 rounded-2xl glass-panel border border-white/5 shadow-[0_10px_50px_rgba(0,0,0,0.5)] z-40 px-6 flex items-center justify-between">
              {/* Logo monogram */}
              <div
                onClick={() => scrollToSection("hero-section")}
                className="font-display font-black text-2xl tracking-tight cursor-pointer bg-gradient-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent hover:scale-105 transition-transform"
              >
                LL
              </div>

              {/* Navigation Menu */}
              <nav className="hidden md:flex items-center gap-6 text-xs font-mono tracking-widest text-slate-400">
                <button
                  onClick={() => scrollToSection("manifesto-section")}
                  className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                >
                  Manifesto
                </button>
                <button
                  onClick={() => scrollToSection("principles-section")}
                  className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                >
                  Princípios
                </button>
                <button
                  onClick={() => scrollToSection("projects-section")}
                  className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                >
                  Projetos
                </button>
                <button
                  onClick={() => scrollToSection("stack-section")}
                  className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                >
                  Habilidades
                </button>
                <button
                  onClick={() => scrollToSection("lab-section")}
                  className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                >
                  O Lab
                </button>
                <button
                  onClick={() => scrollToSection("contact-section")}
                  className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                >
                  Contato
                </button>
              </nav>

              {/* Trigger Landell OS Button */}
              <button
                onClick={handleEnterOS}
                className="flex items-center gap-1.5 px-4 py-2 bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-mono font-bold tracking-widest rounded-xl hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 cursor-pointer group"
                id="header-cta-os"
              >
                <Sparkles
                  size={12}
                  className="group-hover:scale-110 transition-transform"
                />
                <span>LANDELL OS</span>
              </button>
            </header>

            {/* Portfolio Chapters Flow */}
            <main className="relative z-10">
              {/* Chapter 02 - Hero */}
              <Hero
                onExplore={() => scrollToSection("manifesto-section")}
                onProjects={() => scrollToSection("projects-section")}
                onEnterOS={handleEnterOS}
              />

              {/* Content sections with isolated containers for clean backgrounds */}
              <div className="relative bg-[#030712]/95 backdrop-blur-3xl border-t border-white/5">
                {/* Visual shadow separators */}
                <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#030712]/0 to-[#030712] pointer-events-none" />

                {/* Chapter 03 - Manifesto */}
                <Manifesto />

                {/* Chapter 04 - Principles */}
                <Principles />

                {/* Chapter 05 - Process */}
                <Process />

                {/* Chapter 06 - Projects */}
                <Projects />

                {/* Chapter 07 - Stack */}
                <Stack />

                {/* Chapter 08 - Lab */}
                <Lab />

                {/* Chapter 09 - Contact / Footer */}
                <Contact />
              </div>
            </main>

            {/* Floating Back to Top Button */}
            <AnimatePresence>
              {showBackToTop && (
                <motion.button
                  onClick={() => scrollToSection("hero-section")}
                  className="fixed bottom-8 right-8 p-3 rounded-xl bg-slate-900 border border-white/10 hover:border-cyan-400 text-slate-400 hover:text-cyan-400 z-40 transition-all cursor-pointer shadow-2xl hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ArrowUp size={16} />
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* High-tech security gate */}
      <PasswordPrompt
        isOpen={isPasswordPromptOpen}
        onClose={handleAuthClose}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
