import { Project } from "../types";
import { motion } from "motion/react";
import { X, ArrowRight, ShieldCheck, Cpu, Code, BarChart2 } from "lucide-react";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyModal({
  project,
  onClose,
}: CaseStudyModalProps) {
  if (!project) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: "easeInOut" }}
      className="fixed inset-0 z-100 flex items-center justify-end bg-[#111111]/30 backdrop-blur-md overflow-y-auto p-4 md:p-6"
    >
      {/* Background click to close */}
      <div className="absolute inset-0 cursor-pointer" onClick={onClose} />

      <motion.div
        initial={{ y: 80, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 80, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }} // Elegant custom cubic-bezier
        className="relative w-full max-w-5xl bg-[#F6F4EF] rounded-3xl border border-[#111111]/15 overflow-hidden shadow-2xl flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh]"
        style={{ borderTop: `4px solid ${project.color}` }}
        id="case-study-container"
      >
        {/* Left main content column */}
        <div className="flex-1 overflow-y-auto p-6 md:p-12 scrollbar-thin">
          <div className="flex items-center justify-between mb-8">
            <span className="font-mono text-[10px] tracking-widest text-[#111111]/50 uppercase">
              CAPÍTULO // 0
              {project.id === "curaflow"
                ? 1
                : project.id === "forecast-os"
                  ? 2
                  : project.id === "project-os"
                    ? 3
                    : 4}
            </span>
            <button
              onClick={onClose}
              className="flex items-center gap-1 text-[11px] font-mono text-[#111111] hover:text-[#5B5BFF] transition-colors bg-[#111111]/5 px-3 py-1.5 rounded-full"
              id="close-case-study"
            >
              <X size={12} /> VOLTAR AO PORTFÓLIO
            </button>
          </div>

          <p className="font-mono text-xs uppercase tracking-wider text-[#5B5BFF] mb-2">
            {project.category}
          </p>
          <h2 className="font-serif italic text-4xl md:text-6xl text-[#111111] leading-tight mb-4">
            {project.title}
          </h2>
          <p className="font-sans text-lg md:text-xl text-[#111111]/80 font-light leading-relaxed mb-8 max-w-2xl">
            {project.caseContent.heroText}
          </p>

          <div className="space-y-8 mt-12">
            <section className="border-t border-[#111111]/10 pt-6">
              <h3 className="font-mono text-[10px] tracking-wider text-[#111111]/50 uppercase mb-3 flex items-center gap-1.5">
                <Cpu size={12} className="text-[#FF6B4A]" /> VISÃO GERAL DO
                PRODUTO
              </h3>
              <p className="font-sans text-[#111111]/90 leading-relaxed text-sm md:text-base">
                {project.caseContent.overview}
              </p>
            </section>

            <section className="border-t border-[#111111]/10 pt-6">
              <h3 className="font-mono text-[10px] tracking-wider text-[#111111]/50 uppercase mb-3 flex items-center gap-1.5">
                <Code size={12} className="text-[#5B5BFF]" /> O DESAFIO DE
                ENGENHARIA
              </h3>
              <p className="font-sans text-[#111111]/90 leading-relaxed text-sm md:text-base">
                {project.caseContent.challenge}
              </p>
            </section>

            <section className="border-t border-[#111111]/10 pt-6">
              <h3 className="font-mono text-[10px] tracking-wider text-[#111111]/50 uppercase mb-3 flex items-center gap-1.5">
                <ShieldCheck size={12} className="text-[#00D4FF]" /> A SOLUÇÃO
                STRATEGICA & TÉCNICA
              </h3>
              <p className="font-sans text-[#111111]/90 leading-relaxed text-sm md:text-base">
                {project.caseContent.solution}
              </p>
            </section>
          </div>
        </div>

        {/* Right sidebar specs column */}
        <div className="w-full md:w-[320px] bg-[#FAF9F5] border-t md:border-t-0 md:border-l border-[#111111]/10 p-6 md:p-10 flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="mb-8">
              <h4 className="font-mono text-[9px] tracking-wider text-[#111111]/40 uppercase mb-1">
                DATA / ANO
              </h4>
              <p className="font-serif italic text-2xl text-[#111111]">
                {project.year}
              </p>
            </div>

            <div className="mb-8">
              <h4 className="font-mono text-[9px] tracking-wider text-[#111111]/40 uppercase mb-1">
                PAPEL / ATUAÇÃO
              </h4>
              <p className="font-sans text-xs text-[#111111]/80 leading-relaxed">
                {project.caseContent.role}
              </p>
            </div>

            {project.caseContent.metrics && (
              <div className="mb-8">
                <h4 className="font-mono text-[9px] tracking-wider text-[#111111]/40 uppercase mb-3 flex items-center gap-1">
                  <BarChart2 size={11} className="text-[#FF6B4A]" /> MÉTRICAS DE
                  IMPACTO
                </h4>
                <ul className="space-y-3">
                  {project.caseContent.metrics.map((metric, i) => (
                    <li
                      key={i}
                      className="bg-[#F6F4EF] border border-[#111111]/5 p-3 rounded-xl"
                    >
                      <p className="font-sans text-xs font-semibold text-[#111111]">
                        {metric.split(" ")[0]} {metric.split(" ")[1]}
                      </p>
                      <p className="font-sans text-[10px] text-[#111111]/60 mt-0.5">
                        {metric.split(" ").slice(2).join(" ")}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mb-6">
              <h4 className="font-mono text-[9px] tracking-wider text-[#111111]/40 uppercase mb-2">
                TECNOLOGIAS
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.caseContent.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[9px] px-2 py-1 rounded bg-[#F6F4EF] border border-[#111111]/10 text-[#111111]/80"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#111111]/10 mt-6">
            <a
              href={`https://github.com/leonardolandell/${project.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between w-full bg-[#111111] text-[#FAF9F5] hover:bg-[#5B5BFF] transition-all p-3.5 rounded-xl text-xs font-mono group"
            >
              <span>EXPLORAR REPOSITÓRIO</span>
              <ArrowRight
                size={13}
                className="transform group-hover:translate-x-1 transition-transform"
              />
            </a>
            <p className="text-[9px] font-mono text-[#111111]/40 text-center mt-3">
              PROJETO COMPLETO SOB LICENÇA MIT
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
