import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import manifestoContent from "../content/Manifesto";
import { ChevronRight } from "lucide-react";

export default function Process() {
  const { processes } = manifestoContent;
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section
      id="process-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
            <span>05 // FLUXO DE EXECUÇÃO</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-500">
            Meu Processo.
          </h2>
        </div>
        <p className="text-sm font-mono text-slate-500 max-w-sm leading-relaxed md:text-right">
          Metodologia empírica focada em reduzir tempo de entrega de produtos
          sem comprometer qualidade de engenharia.
        </p>
      </div>

      {/* Interactive Process Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        {/* Left Side: Step Selector List (L-shape timeline on mobile, sidebar on desktop) */}
        <div className="lg:col-span-5 space-y-3">
          {processes.map((proc, index) => {
            const isActive = activeStep === index;
            return (
              <div
                key={index}
                onClick={() => setActiveStep(index)}
                className={`p-5 rounded-2xl border text-left cursor-pointer transition-all duration-300 flex items-center justify-between group ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500/10 to-transparent border-cyan-400/40 text-white shadow-[0_0_20px_rgba(6,182,212,0.05)]"
                    : "bg-transparent border-white/5 hover:border-white/10 hover:bg-white/5 text-slate-400 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono text-sm font-bold ${isActive ? "text-cyan-400" : "text-slate-500"}`}
                  >
                    {proc.step}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-base transition-colors">
                      {proc.name}
                    </h3>
                  </div>
                </div>

                <ChevronRight
                  className={`w-4 h-4 transition-transform duration-300 ${
                    isActive
                      ? "text-cyan-400 translate-x-1"
                      : "text-slate-600 group-hover:text-slate-400"
                  }`}
                />
              </div>
            );
          })}
        </div>

        {/* Right Side: Step Display (Cinematic Display Panel with animations) */}
        <div className="lg:col-span-7 flex">
          <div className="w-full rounded-3xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-8 md:p-12 flex flex-col justify-between relative overflow-hidden">
            {/* Ambient shader glow */}
            <div className="absolute -right-32 -bottom-32 w-64 h-64 bg-gradient-to-tr from-cyan-500/10 to-violet-500/10 blur-3xl rounded-full pointer-events-none" />

            {/* Dynamic Step indicator behind */}
            <div className="absolute top-4 right-10 text-[140px] font-display font-black text-white/[0.02] select-none leading-none">
              {processes[activeStep].step}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 relative z-10"
              >
                <span className="inline-block px-3 py-1 bg-cyan-400/10 border border-cyan-400/20 rounded-full text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  FASE DE PRODUTO
                </span>

                <h3 className="text-3xl md:text-4xl font-display font-bold text-white">
                  {processes[activeStep].name}
                </h3>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-light max-w-xl">
                  {processes[activeStep].desc}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-10 border-t border-white/5 pt-6 flex justify-between items-center text-xs font-mono text-slate-500">
              <span>LEONARDO LANDELL // ENGENHARIA DE PRODUTO</span>
              <span>
                PASSO {activeStep + 1} DE {processes.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
