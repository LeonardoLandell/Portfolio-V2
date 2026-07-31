"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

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
const ShaderBackground = dynamic(() => import("./three/ShaderBackground"), {
  ssr: false,
  loading: () => null,
});

// Admin panel / Landell OS
const LandellOS = dynamic(() => import("./admin/LandellOS"), {
  ssr: false,
  loading: () => null,
});

// Password authentication prompt
const PasswordPrompt = dynamic(() => import("./components/PasswordPrompt"), {
  ssr: false,
  loading: () => null,
});

import { createClient } from "./lib/supabase/client";

// Icons for navigation
import { Sparkles, ArrowUp, Menu, X } from "lucide-react";

const navItems = [
  { id: "manifesto-section", label: "Manifesto" },
  { id: "principles-section", label: "Princípios" },
  { id: "projects-section", label: "Projetos" },
  { id: "stack-section", label: "Habilidades" },
  { id: "lab-section", label: "O Lab" },
  { id: "contact-section", label: "Contato" },
];

export default function App() {
  const [showPrelude, setShowPrelude] = useState(true);
  const [isOSOpen, setIsOSOpen] = useState(false);
  const [isPasswordPromptOpen, setIsPasswordPromptOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBackground, setShowBackground] = useState(false);

  const supabase = createClient();

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sizeQuery = window.matchMedia("(max-width: 768px)");

    const updateBackground = () => {
      setShowBackground(!motionQuery.matches && !sizeQuery.matches);
    };

    updateBackground();
    motionQuery.addEventListener("change", updateBackground);
    sizeQuery.addEventListener("change", updateBackground);

    return () => {
      motionQuery.removeEventListener("change", updateBackground);
      sizeQuery.removeEventListener("change", updateBackground);
    };
  }, []);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          setShowBackToTop(window.scrollY > 800);
          ticking = false;
        });
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) {
        setShowPrelude(false);
        setIsOSOpen(true);
        window.scrollTo(0, 0);
      }
    });

    return () => {
      active = false;
    };
  }, [supabase]);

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
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleEnterOS = async () => {
    const { data } = await supabase.auth.getSession();

    if (data.session) {
      openLandellOS();
      return;
    }

    setIsPasswordPromptOpen(true);
  };

  const handleAuthSuccess = async () => {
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
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {showBackground && <ShaderBackground />}

            <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl h-16 rounded-2xl glass-panel border border-white/5 shadow-[0_10px_50px_rgba(0,0,0,0.5)] z-40 px-4 sm:px-6 flex items-center justify-between gap-3 md:gap-0">
              <div
                onClick={() => scrollToSection("hero-section")}
                className="font-display font-black text-2xl tracking-tight cursor-pointer bg-gradient-to-r from-cyan-400 to-magenta-500 bg-clip-text text-transparent hover:scale-105 transition-transform"
              >
                LL
              </div>

              <nav className="hidden md:flex items-center gap-6 text-xs font-mono tracking-widest text-slate-400">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="hover:text-cyan-400 transition-colors cursor-pointer uppercase"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleEnterOS}
                  className="hidden md:flex items-center gap-1.5 px-4 py-2 bg-cyan-400/10 border border-cyan-400/20 text-cyan-300 text-xs font-mono font-bold tracking-widest rounded-xl hover:bg-cyan-400 hover:text-slate-950 hover:border-cyan-400 shadow-lg hover:shadow-cyan-400/25 transition-all duration-300 cursor-pointer group"
                  id="header-cta-os"
                >
                  <Sparkles
                    size={12}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span>LANDELL OS</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsMobileMenuOpen((current) => !current)}
                  className="inline-flex items-center justify-center rounded-full border border-white/10 bg-slate-950/70 p-2 text-slate-300 transition hover:bg-slate-900 hover:text-white md:hidden"
                  aria-label={isMobileMenuOpen ? "Fechar menu" : "Abrir menu"}
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
                </button>
              </div>
            </header>

            <AnimatePresence>
              {isMobileMenuOpen && (
                <motion.div
                  className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-xl px-6 pt-28 pb-8 md:hidden"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <nav className="flex flex-col gap-4 text-base font-medium text-slate-100">
                    {navItems.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => {
                          scrollToSection(item.id);
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full text-left uppercase tracking-[0.3em] text-slate-200 transition-colors hover:text-cyan-300"
                      >
                        {item.label}
                      </button>
                    ))}

                    <button
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        handleEnterOS();
                      }}
                      className="mt-4 rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-left text-sm font-semibold uppercase tracking-[0.3em] text-cyan-200 transition hover:bg-cyan-400/20 hover:text-cyan-100"
                    >
                      LANDELL OS
                    </button>
                  </nav>
                </motion.div>
              )}
            </AnimatePresence>

            <main className="relative z-10">
              <Hero
                onExplore={() => scrollToSection("manifesto-section")}
                onProjects={() => scrollToSection("projects-section")}
                onEnterOS={handleEnterOS}
              />

              <div className="relative bg-[#030712]/95 backdrop-blur-3xl border-t border-white/5">
                <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-[#030712]/0 to-[#030712] pointer-events-none" />
                <Manifesto />
                <Principles />
                <Process />
                <Projects />
                <Stack />
                <Lab />
                <Contact />
              </div>
            </main>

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

      <PasswordPrompt
        isOpen={isPasswordPromptOpen}
        onClose={handleAuthClose}
        onSuccess={handleAuthSuccess}
      />
    </div>
  );
}
