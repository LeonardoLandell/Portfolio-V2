/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight,
  Clock,
  Sparkles,
  ExternalLink,
  ChevronRight,
  Mail,
  Linkedin,
  Github,
  MessageSquare,
  Activity,
  ArrowUpRight,
  Cpu,
  Bookmark,
  Plus,
  Trash2,
  Upload,
  X,
  Sliders,
  Check,
} from "lucide-react";

import { Project } from "./types";
import {
  projects as defaultProjects,
  manifestoParagraphs,
  contactLinks,
} from "./data";
import ThreeBackground from "./components/ThreeBackground";
import CaseStudyModal from "./components/CaseStudyModal";
import ProjectManagerDrawer from "./components/ProjectManagerDrawer";
import InteractiveDemoModal from "./components/InteractiveDemoModal";
import {
  CuraflowPreview,
  ForecastOSPreview,
  ProjectOSPreview,
  MaisonNoirePreview,
  CustomProjectPreview,
} from "./components/ProjectPreviews";

// 3D-perspective 'slide-and-fade' page transition variants for sections
const pageTransitionVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    rotateX: 12,
    scale: 0.96,
    z: -100, // Z-axis depth transition
    transformPerspective: 1200,
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    scale: 1,
    z: 0,
    transformPerspective: 1200,
    transition: {
      duration: 0.95,
      ease: [0.16, 1, 0.3, 1], // Custom cubic bezier
    },
  },
  exit: {
    opacity: 0,
    y: -80,
    rotateX: -12,
    scale: 0.96,
    z: -100,
    transformPerspective: 1200,
    transition: {
      duration: 0.75,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeTenet, setActiveTenet] = useState<number>(1);
  const [localTime, setLocalTime] = useState<string>("");
  const [networkPing, setNetworkPing] = useState<number>(34);

  // Dynamic projects list state with local storage persistence
  const [projectList, setProjectList] = useState<Project[]>(() => {
    try {
      const saved = localStorage.getItem("leonardo_projects");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (e) {
      console.error("Error loading local projects:", e);
    }
    return defaultProjects;
  });

  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [demoProject, setDemoProject] = useState<Project | null>(null);
  const [demoFeedbackMsg, setDemoFeedbackMsg] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem("leonardo_projects", JSON.stringify(projectList));
  }, [projectList]);

  // Form states for adding new projects quickly
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [newYear, setNewYear] = useState("2026");
  const [newTags, setNewTags] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newColor, setNewColor] = useState("#5B5BFF");
  const [newCoverImage, setNewCoverImage] = useState<string | undefined>(
    undefined,
  );
  const [dragOver, setDragOver] = useState(false);

  // Form states for Case Study (pre-filled automatically with premium presets)
  const [newHeroText, setNewHeroText] = useState("");
  const [newOverview, setNewOverview] = useState("");
  const [newRole, setNewRole] = useState("Lead Product Designer & Engineer");
  const [newChallenge, setNewChallenge] = useState("");
  const [newSolution, setNewSolution] = useState("");

  const handleImageUpload = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor, envie apenas arquivos de imagem.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        setNewCoverImage(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newCategory.trim() || !newDesc.trim()) {
      alert("Por favor, preencha o título, categoria e descrição curta.");
      return;
    }

    const newId = `project-custom-${Date.now()}`;
    const tagsArray = newTags
      ? newTags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : ["Produto", "Interação", "Engenharia"];

    const customProject: Project = {
      id: newId,
      title: newTitle.trim(),
      category: newCategory.trim(),
      description: newDesc.trim(),
      tags: tagsArray,
      year: newYear.trim() || "2026",
      color: newColor,
      accentColor: `${newColor}15`, // Light transparent accent background
      coverImage: newCoverImage,
      caseContent: {
        heroText:
          newHeroText.trim() ||
          `Criando o futuro de ${newTitle} através de inovação contínua e foco no usuário.`,
        overview:
          newOverview.trim() ||
          `O projeto ${newTitle} foi idealizado para repensar como as pessoas e marcas interagem com sistemas de ${newCategory.toLowerCase()}. Oferece uma resposta visual imediata a cada comando.`,
        role: newRole.trim() || "Lead Product Designer & Front-End Engineer",
        challenge:
          newChallenge.trim() ||
          `Nosso principal desafio em ${newTitle} consistia em balancear a enorme complexidade técnica dos dados sob o capô com uma experiência leve, fluida e natural.`,
        solution:
          newSolution.trim() ||
          `Desenvolvemos uma arquitetura modular de alto desempenho com suporte offline integrado, combinando tipografia contemporânea com motion design refinado para um fluxo memorável.`,
        technologies: tagsArray,
        metrics: [
          "Tempo de resposta inferior a 120ms",
          "Experiência imersiva 100% autoral",
          "Satisfação máxima de usabilidade",
        ],
      },
    };

    setProjectList((prev) => [...prev, customProject]);

    // Clear form
    setNewTitle("");
    setNewCategory("");
    setNewYear("2026");
    setNewTags("");
    setNewDesc("");
    setNewColor("#5B5BFF");
    setNewCoverImage(undefined);
    setNewHeroText("");
    setNewOverview("");
    setNewRole("Lead Product Designer & Engineer");
    setNewChallenge("");
    setNewSolution("");

    setIsAdminOpen(false);

    // Scroll to the new project section after a small timeout to let the DOM update
    setTimeout(() => {
      scrollToSection(`project-chapter-${newId}`);
    }, 300);
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm("Deseja realmente remover este projeto do portfólio?")) {
      setProjectList((prev) => prev.filter((p) => p.id !== id));
    }
  };

  const handleResetPortfolio = () => {
    if (
      window.confirm(
        "Deseja realmente redefinir o portfólio para os 4 projetos padrão? Todos os projetos adicionados manualmente serão perdidos.",
      )
    ) {
      setProjectList(defaultProjects);
      localStorage.removeItem("leonardo_projects");
    }
  };

  // Intersection Observers to track scrolled section
  useEffect(() => {
    const sections = ["hero", "manifesto", "projects", "contato"];
    const observers = sections.map((sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(sectionId);
          }
        },
        {
          rootMargin: "-40% 0px -40% 0px", // Trigger when centered in viewport
        },
      );

      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, []);

  // São Paulo Live Clock (America/Sao_Paulo)
  useEffect(() => {
    const updateTime = () => {
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "America/Sao_Paulo",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const formatter = new Intl.DateTimeFormat([], options);
      setLocalTime(formatter.format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Sutilly update connection latency to simulate a live server
  useEffect(() => {
    const interval = setInterval(() => {
      setNetworkPing((p) =>
        Math.max(28, Math.min(45, p + (Math.random() > 0.5 ? 2 : -2))),
      );
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.div
      className="relative min-h-screen text-[#111111]"
      id="portfolio-root"
      style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
    >
      {/* Three.js / WebGL background - adapts dynamically to activeSection */}
      <ThreeBackground activeSection={activeSection} />

      {/* Floating Header */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#F6F4EF]/75 backdrop-blur-md border-b border-[#111111]/5 px-6 md:px-12 py-4 flex items-center justify-between">
        <div
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-3 cursor-pointer group"
          id="header-logo"
        >
          <div className="w-8 h-8 rounded-lg bg-[#111111] text-[#F6F4EF] flex items-center justify-center font-serif italic font-bold text-sm tracking-tighter group-hover:bg-[#5B5BFF] transition-all duration-300 transform group-hover:scale-105">
            LL
          </div>
          <div className="hidden sm:block">
            <h1 className="font-mono text-[9px] font-bold tracking-widest uppercase leading-none text-[#111111]">
              LEONARDO LANDELL
            </h1>
            <p className="font-mono text-[8px] text-[#111111]/40 leading-none mt-1">
              CREATIVE SOFTWARE ENGINEER
            </p>
          </div>
        </div>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: "hero", label: "START" },
            { id: "manifesto", label: "MANIFESTO" },
            { id: "projects", label: "PROJETOS" },
            { id: "contato", label: "CONVERSAR" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`font-mono text-[10px] tracking-wider transition-all relative py-1 hover:text-[#5B5BFF] ${
                activeSection === item.id
                  ? "text-[#5B5BFF] font-semibold"
                  : "text-[#111111]/60"
              }`}
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#5B5BFF]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* Live Metrics Header Widget */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAdminOpen(true)}
            className="flex items-center gap-1.5 bg-[#111111]/5 hover:bg-[#5B5BFF] hover:text-[#FAF9F5] border border-[#111111]/10 px-3 py-1.5 rounded-full text-[9px] font-mono tracking-wider font-semibold transition-all shadow-xs group cursor-pointer"
            id="btn-admin-panel"
          >
            <Sliders
              size={11}
              className="text-[#5B5BFF] group-hover:text-white transition-colors"
            />
            <span>PAINEL</span>
          </button>

          <div className="flex items-center gap-2 bg-[#111111]/5 px-3 py-1.5 rounded-full border border-[#111111]/5">
            <Clock size={11} className="text-[#5B5BFF] animate-pulse" />
            <span className="font-mono text-[9px] text-[#111111]/80 font-medium">
              SÃO PAULO — {localTime || "13:02:08"} (GMT-3)
            </span>
          </div>

          <button
            onClick={() => scrollToSection("contato")}
            className="bg-[#111111] hover:bg-[#5B5BFF] text-[#FAF9F5] transition-all font-mono text-[9px] font-bold tracking-wider px-4 py-2 rounded-full hidden sm:block shadow-xs"
            id="cta-conversar"
          >
            CONTATO
          </button>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 1. HERO SECTION                                                           */}
      {/* ========================================================================= */}
      <motion.section
        id="hero"
        variants={pageTransitionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
        className="relative min-h-screen w-full flex flex-col justify-between pt-24 px-6 md:px-12 pb-12 overflow-hidden origin-center"
      >
        <div className="flex-1 flex flex-col justify-center max-w-5xl mx-auto w-full relative z-10">
          {/* Subtle Creative Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center gap-2 mb-6 self-start bg-white/65 backdrop-blur-xs px-3 py-1.5 rounded-full border border-[#111111]/10"
          >
            <Sparkles size={11} className="text-[#FF6B4A]" />
            <span className="font-mono text-[9px] font-semibold text-[#111111]/80 tracking-widest uppercase">
              REVOLUCIONANDO PRODUTOS ATRAVÉS DE INTERAÇÃO & CÓDIGO
            </span>
          </motion.div>

          {/* Core Visual Headline */}
          <motion.h2
            initial={{ opacity: 0, filter: "blur(8px)", y: 30 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif italic text-4xl sm:text-6xl md:text-8xl text-[#111111] leading-[1.05] tracking-tight"
          >
            Engenharia, design e produto <br />
            <span className="text-stroke text-stroke-hover transition-colors duration-300">
              em uma única
            </span>{" "}
            <span className="text-[#5B5BFF] italic">linguagem.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-sans text-base sm:text-lg md:text-xl text-[#111111]/70 mt-6 max-w-2xl font-light leading-relaxed"
          >
            Sou{" "}
            <span className="text-[#111111] font-medium">Leonardo Landell</span>
            . Desenvolvedor Criativo e Diretor de UX/UI. Construo ecossistemas
            digitais robustos e visualmente impactantes que unem tecnologia,
            estratégia e direção de arte impecável.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 mt-10"
            id="hero-ctas"
          >
            <button
              onClick={() => scrollToSection("projects")}
              className="bg-[#111111] hover:bg-[#5B5BFF] text-[#F6F4EF] hover:scale-[1.02] active:scale-[0.98] transition-all font-mono text-[10px] font-bold tracking-wider px-8 py-4 rounded-xl flex items-center gap-2 group shadow-md"
              id="cta-ver-projetos"
            >
              VER PROJETOS
              <ArrowRight
                size={12}
                className="transform group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button
              onClick={() => scrollToSection("manifesto")}
              className="bg-transparent border border-[#111111]/25 hover:border-[#111111] hover:bg-[#111111]/5 transition-all font-mono text-[10px] font-bold tracking-wider px-8 py-4 rounded-xl text-[#111111]"
              id="cta-manifesto"
            >
              O MANIFESTO
            </button>
          </motion.div>
        </div>

        {/* Hero Bottom indicators */}
        <div className="max-w-5xl mx-auto w-full flex items-center justify-between border-t border-[#111111]/10 pt-6 relative z-10">
          <div className="flex gap-8 text-[9px] font-mono text-[#111111]/50">
            <div>
              <p className="font-semibold text-[#111111]/70 uppercase">
                DISCIPLINES
              </p>
              <p className="mt-0.5">Frontend + Creative Tech + HCI</p>
            </div>
            <div>
              <p className="font-semibold text-[#111111]/70 uppercase">
                LOCATION
              </p>
              <p className="mt-0.5">São Paulo, Brazil // Worldwide</p>
            </div>
          </div>

          <div
            onClick={() => scrollToSection("manifesto")}
            className="flex flex-col items-center gap-1 cursor-pointer group select-none"
          >
            <span className="font-mono text-[8px] tracking-widest text-[#111111]/40 uppercase group-hover:text-[#5B5BFF] transition-colors">
              SCROLL TO DISCOVER
            </span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{
                repeat: Infinity,
                duration: 1.8,
                ease: "easeInOut",
              }}
              className="w-1 h-3 rounded-full bg-[#111111]/30 group-hover:bg-[#5B5BFF]"
            />
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 2. MANIFESTO SECTION                                                      */}
      {/* ========================================================================= */}
      <motion.section
        id="manifesto"
        variants={pageTransitionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
        className="min-h-screen w-full flex flex-col justify-center py-24 md:py-32 px-6 md:px-12 bg-transparent origin-center"
      >
        <div className="max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 items-start">
          {/* Left Column - Heading & General philosophy */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2">
              <Bookmark size={12} className="text-[#FF6B4A]" />
              <span className="font-mono text-[9px] font-semibold text-[#FF6B4A] tracking-widest uppercase">
                PROPÓSITO & FILOSOFIA
              </span>
            </div>
            <h2 className="font-serif italic text-5xl md:text-7xl text-[#111111] leading-none">
              O Manifesto
            </h2>
            <p className="font-sans text-base text-[#111111]/80 leading-relaxed font-light">
              Especialistas tradicionais criam silos. Designers refinados não
              sabem compilar código. Engenheiros sêniores ignoram
              micro-espacamento e equilíbrio tipográfico.
            </p>
            <p className="font-sans text-base text-[#111111]/80 leading-relaxed font-medium">
              Eu me recuso a aceitar essa divisão. O meu objetivo é unificar
              esses mundos em uma única manifestação visual e técnica impecável.
            </p>
            <div className="p-5 bg-white/40 backdrop-blur-xs border border-[#111111]/5 rounded-2xl">
              <p className="font-mono text-[9px] text-[#111111]/50 uppercase">
                Mantra Operacional:
              </p>
              <p className="font-serif italic text-lg text-[#111111] mt-1">
                "Transformo sistemas complexos e arquiteturas robustas em fluxos
                digitais que transpiram sofisticação e alma."
              </p>
            </div>
          </div>

          {/* Right Column - Accordion Tenets Grid */}
          <div className="md:col-span-7 space-y-4">
            {manifestoParagraphs.map((tenet) => {
              const isOpen = activeTenet === tenet.id;
              return (
                <div
                  key={tenet.id}
                  onClick={() => setActiveTenet(tenet.id)}
                  className={`p-6 rounded-2xl border transition-all duration-300 cursor-pointer select-none ${
                    isOpen
                      ? "bg-white/80 border-[#111111]/15 shadow-sm scale-101"
                      : "bg-[#FAF9F5]/40 border-[#111111]/5 hover:bg-[#FAF9F5]/60 hover:border-[#111111]/10"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-[9px] px-2.5 py-0.5 rounded-full bg-[#111111]/5 text-[#111111]/60">
                        0{tenet.id}
                      </span>
                      <span className="font-mono text-[9px] tracking-wider text-[#FF6B4A] font-semibold uppercase">
                        {tenet.tag}
                      </span>
                    </div>
                    <ChevronRight
                      size={14}
                      className={`text-[#111111]/40 transform transition-transform duration-300 ${
                        isOpen ? "rotate-90 text-[#5B5BFF]" : ""
                      }`}
                    />
                  </div>

                  <h3 className="font-serif italic text-xl md:text-2xl text-[#111111] mt-3">
                    {tenet.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: "auto", opacity: 1, marginTop: 12 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="font-sans text-xs md:text-sm text-[#111111]/70 leading-relaxed pt-2 border-t border-[#111111]/5">
                          {tenet.text}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 3. PROJETOS SECTION (CHAPTERS)                                             */}
      {/* ========================================================================= */}
      <motion.section
        id="projects"
        variants={pageTransitionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
        className="min-h-screen w-full py-24 md:py-32 px-6 md:px-12 bg-transparent border-t border-[#111111]/5 origin-center"
      >
        <div className="max-w-5xl mx-auto w-full mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#00D4FF]" />
              <span className="font-mono text-[9px] font-semibold text-[#00D4FF] tracking-widest uppercase">
                PORTFÓLIO DE PRODUTOS SELECIONADOS
              </span>
            </div>
            <h2 className="font-serif italic text-5xl md:text-7xl text-[#111111] leading-none">
              Trabalhos
            </h2>
          </div>
          <p className="font-sans text-sm text-[#111111]/50 max-w-xs leading-normal">
            Uma seleção de aplicações autorais onde fui responsável por todo o
            ciclo: da arquitetura à direção artística final.
          </p>
        </div>

        {/* Projects list - Render chapters */}
        <div className="max-w-5xl mx-auto w-full space-y-32">
          {projectList.map((project, index) => {
            return (
              <div
                key={project.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center"
                id={`project-chapter-${project.id}`}
              >
                {/* Left Side: Editorial Content */}
                <div className="md:col-span-5 space-y-6">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-semibold text-[#111111]/40">
                      CAPÍTULO // 0{index + 1}
                    </span>
                    <span className="w-6 h-[1px] bg-[#111111]/20" />
                    <span className="font-mono text-xs text-[#111111]/50">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-serif italic text-3xl md:text-5xl text-[#111111] tracking-tight">
                    {project.title}
                  </h3>

                  <p className="font-sans text-sm md:text-base text-[#111111]/70 leading-relaxed font-light">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9px] px-2.5 py-1 rounded bg-[#FAF9F5] border border-[#111111]/10 text-[#111111]/60 font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-[#111111]/10">
                    <button
                      onClick={() => setSelectedProject(project)}
                      className="px-4 py-2.5 bg-[#111111] hover:bg-[#5B5BFF] text-[#FAF9F5] rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 group cursor-pointer"
                      id={`btn-case-${project.id}`}
                    >
                      <span>VER CASE ESTUDO</span>
                      <ArrowRight
                        size={11}
                        className="transform group-hover:translate-x-1 transition-transform"
                      />
                    </button>

                    <button
                      onClick={() => {
                        if (
                          project.demoUrl &&
                          project.demoUrl.startsWith("http")
                        ) {
                          window.open(project.demoUrl, "_blank");
                        } else {
                          setDemoProject(project);
                        }
                      }}
                      className="px-4 py-2.5 bg-[#FAF9F5] hover:bg-[#5B5BFF]/15 text-[#5B5BFF] border border-[#5B5BFF]/35 rounded-xl text-xs font-mono font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                      id={`btn-demo-${project.id}`}
                    >
                      <span>DEMO</span>
                      <Sparkles size={11} className="text-[#5B5BFF]" />
                    </button>

                    <a
                      href={
                        project.demoUrl && project.demoUrl.startsWith("http")
                          ? project.demoUrl
                          : `https://github.com/leonardolandell/${project.id}`
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2.5 bg-transparent hover:bg-[#111111]/5 text-[#111111] border border-[#111111]/15 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5"
                    >
                      CÓDIGO <ExternalLink size={11} />
                    </a>
                  </div>
                </div>

                {/* Right Side: High-Fidelity Custom Previews */}
                <div className="md:col-span-7">
                  {project.id === "curaflow" && <CuraflowPreview />}
                  {project.id === "forecast-os" && <ForecastOSPreview />}
                  {project.id === "project-os" && <ProjectOSPreview />}
                  {project.id === "maison-noire" && <MaisonNoirePreview />}
                  {project.id !== "curaflow" &&
                    project.id !== "forecast-os" &&
                    project.id !== "project-os" &&
                    project.id !== "maison-noire" && (
                      <CustomProjectPreview
                        title={project.title}
                        category={project.category}
                        coverImage={project.coverImage}
                        color={project.color}
                      />
                    )}
                </div>
              </div>
            );
          })}
        </div>
      </motion.section>

      {/* ========================================================================= */}
      {/* 4. CONTATO SECTION                                                        */}
      {/* ========================================================================= */}
      <motion.section
        id="contato"
        variants={pageTransitionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.12 }}
        className="min-h-screen w-full py-24 md:py-36 px-6 md:px-12 bg-transparent flex flex-col justify-between border-t border-[#111111]/10 origin-center"
      >
        <div className="max-w-5xl mx-auto w-full flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF6B4A] animate-pulse" />
            <span className="font-mono text-[9px] font-semibold text-[#FF6B4A] tracking-widest uppercase">
              CRIANDO JUNTOS PRODUTOS MEMORÁVEIS
            </span>
          </div>

          <h2 className="font-serif italic text-5xl sm:text-7xl md:text-8xl text-[#111111] leading-none mb-12">
            Vamos conversar.
          </h2>

          {/* Clean minimal connections grid */}
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-4"
            id="contacts-grid"
          >
            {contactLinks.map((link) => {
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/60 hover:bg-[#5B5BFF] hover:text-[#FAF9F5] border border-[#111111]/10 rounded-2xl p-6 transition-all duration-300 group flex flex-col justify-between h-40 shadow-xs"
                >
                  <div className="flex justify-between items-start">
                    <div className="w-10 h-10 rounded-xl bg-[#111111]/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                      {link.iconName === "Mail" && <Mail size={16} />}
                      {link.iconName === "Linkedin" && <Linkedin size={16} />}
                      {link.iconName === "Github" && <Github size={16} />}
                      {link.iconName === "MessageSquare" && (
                        <MessageSquare size={16} />
                      )}
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="text-[#111111]/40 group-hover:text-white transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                    />
                  </div>

                  <div className="mt-6">
                    <p className="font-mono text-[10px] text-[#111111]/40 group-hover:text-white/60 uppercase">
                      CONECTAR VIA
                    </p>
                    <p className="font-serif italic text-xl mt-1">
                      {link.name}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        {/* Elegant Simple Footer */}
        <div className="max-w-5xl mx-auto w-full border-t border-[#111111]/10 pt-8 mt-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 rounded-md bg-[#111111] text-[#F6F4EF] flex items-center justify-center font-serif italic text-[11px] font-bold">
              LL
            </div>
            <span className="font-mono text-[9px] text-[#111111]/40 uppercase tracking-wider">
              LEONARDO LANDELL // © 2026 // ALL RIGHTS RESERVED
            </span>
          </div>

          <div className="flex items-center gap-6 text-[9px] font-mono text-[#111111]/40">
            <span className="flex items-center gap-1.5 text-emerald-600 font-medium bg-emerald-600/10 px-2.5 py-1 rounded-full border border-emerald-600/10">
              <Activity size={9} className="animate-pulse" /> LIVE LATENCY:{" "}
              {networkPing}ms
            </span>
            <span className="hidden sm:inline">MADE WITH PORT-VITE REACT</span>
          </div>
        </div>
      </motion.section>

      {/* Case Study Detail Modal / Drawer Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <CaseStudyModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>

      {/* Internal Administration Control Drawer */}
      <ProjectManagerDrawer
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
        projectList={projectList}
        onAddProject={(newProj) => {
          setProjectList((prev) => [...prev, newProj]);
          setTimeout(() => {
            scrollToSection(`project-chapter-${newProj.id}`);
          }, 400);
        }}
        onDeleteProject={handleDeleteProject}
        onResetPortfolio={handleResetPortfolio}
      />

      {/* High-Fidelity Interactive Sandbox Simulations Modal */}
      <InteractiveDemoModal
        project={demoProject}
        onClose={() => setDemoProject(null)}
      />

      {/* Editorial Aesthetic Visual Accents */}
      <div className="absolute top-0 right-0 h-full w-[1px] bg-[#111111] opacity-[0.03] pointer-events-none hidden lg:block"></div>
      <div className="fixed top-[200px] right-4 md:right-8 vertical-text text-[9px] uppercase tracking-[0.5em] opacity-30 select-none pointer-events-none hidden sm:block">
        Software Engineering & Product Design Excellence
      </div>
    </motion.div>
  );
}
