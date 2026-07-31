import { motion } from "motion/react";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";

interface HeroProps {
  onExplore: () => void;
  onProjects: () => void;
  onEnterOS: () => void;
}

export default function Hero({ onExplore, onProjects, onEnterOS }: HeroProps) {
  return (
    <section
      id="hero-section"
      className="relative min-h-screen flex flex-col justify-between items-center px-4 sm:px-6 md:px-12 py-10 z-10 text-white overflow-hidden"
    >
      {/* Top micro-navigation or status indicator */}
      <div className="w-full max-w-7xl flex justify-between items-center text-xs font-mono tracking-widest text-slate-400">
        <motion.div
          className="flex items-center gap-2 cursor-pointer"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>LEONARDO LANDELL // PORTFOLIO</span>
        </motion.div>

        <motion.button
          onClick={onEnterOS}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 rounded-full border border-cyan-500/20 transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.15)] group"
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Sparkles className="w-3.5 h-3.5 animate-spin-slow group-hover:scale-110 transition-transform" />
          <span>LANDELL OS v1.0</span>
        </motion.button>
      </div>

      {/* Main hero contents */}
      <div className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl relative">
        {/* Ambient background glow behind text */}
        <div className="absolute w-[300px] h-[300px] bg-gradient-to-tr from-cyan-500/10 to-magenta-500/10 blur-3xl rounded-full pointer-events-none" />

        {/* Central Monogram */}
        <motion.div
          className="mb-6 relative group"
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 80 }}
        >
          <div className="text-[70px] sm:text-[100px] md:text-[120px] lg:text-[160px] font-display font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white via-white/80 to-white/20 select-none cursor-default leading-none relative z-10 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            LL
          </div>
          {/* Neon echo stroke on hover */}
          <div className="absolute inset-0 text-[70px] sm:text-[100px] md:text-[120px] lg:text-[160px] font-display font-extrabold tracking-tight text-transparent stroke-2 stroke-cyan-400 select-none pointer-events-none opacity-0 group-hover:opacity-40 blur-[4px] transition-all duration-500 scale-105 leading-none translate-y-1">
            LL
          </div>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-6xl font-display font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 max-w-3xl leading-[1.1] mb-6"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Transformo complexidade em{" "}
          <span className="text-cyan-400">experiências digitais</span>.
        </motion.h1>

        {/* Subheadlines with dots */}
        <motion.div
          className="flex items-center gap-6 text-sm font-mono tracking-[0.3em] uppercase text-slate-400 mb-10"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <span>Produto</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          <span>Design</span>
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
          <span>Engenharia</span>
        </motion.div>

        {/* Action CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <button
            onClick={onExplore}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl font-semibold shadow-[0_4px_25px_rgba(6,182,212,0.3)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.5)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
          >
            Explorar Jornada
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onProjects}
            className="px-8 py-4 bg-slate-900/60 hover:bg-slate-900 border border-white/10 hover:border-white/20 rounded-xl font-semibold backdrop-blur-md transition-all text-slate-300 hover:text-white flex items-center justify-center gap-2 cursor-pointer"
          >
            Ver Projetos
          </button>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 cursor-pointer text-xs font-mono tracking-widest pb-4 select-none"
        onClick={onExplore}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <span>ROLO DE TELA</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  );
}
