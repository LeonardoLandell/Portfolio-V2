import { Clock } from "lucide-react";
import { motion } from "motion/react";

import { useExperiments } from "../hooks/useDatabase";
import type { ExperimentType } from "../types";
import { getLabStatus, getLabTags } from "../utils/labMetadata";

const categoryLabels: Record<ExperimentType, string> = {
  shader: "Produto Digital",
  threejs: "Plataforma",
  motion: "Sistema Operacional",
  canvas: "Aplicativo",
};

export default function Lab() {
  const { data: labProjects = [], isLoading, error, refetch } = useExperiments();

  return (
    <section
      id="lab-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
            <span>08 // LAB</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-500">
            Lab.
          </h2>
        </div>
        <p className="text-sm font-mono text-slate-500 max-w-sm leading-relaxed md:text-right">
          Próximos produtos digitais em desenvolvimento antes de entrarem
          oficialmente no portfólio.
        </p>
      </div>

      {isLoading && (
        <p className="text-xs font-mono text-slate-500">
          Carregando projetos do Lab...
        </p>
      )}

      {error && (
        <button
          onClick={() => refetch()}
          className="text-xs font-mono text-red-300 hover:text-red-200"
        >
          Não foi possível carregar o Lab. Tentar novamente.
        </button>
      )}

      {!isLoading && !error && labProjects.length === 0 && (
        <p className="text-xs font-mono text-slate-500">
          Nenhum projeto do Lab cadastrado.
        </p>
      )}

      {labProjects.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {labProjects.map((project, index) => {
            const tags = getLabTags(project);
            const status = getLabStatus(project);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.08 }}
                className="group overflow-hidden rounded-3xl border border-white/10 bg-slate-950/40 hover:border-cyan-400/20 transition-colors"
              >
                <div
                  role="img"
                  aria-label={project.title}
                  className="aspect-[16/9] bg-slate-900 bg-cover bg-center"
                  style={{ backgroundImage: `url("${project.thumbnail}")` }}
                />
                <div className="p-6 md:p-8 space-y-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                          {categoryLabels[project.type]}
                        </p>
                        <span className="text-[9px] font-mono text-amber-300 uppercase tracking-widest px-2 py-0.5 rounded border border-amber-400/20 bg-amber-400/5">
                          {status}
                        </span>
                      </div>
                      <h3 className="text-2xl font-display font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {project.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono text-slate-600">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <p className="text-sm text-slate-400 leading-relaxed font-light">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((technology) => (
                      <span
                        key={technology}
                        className="text-[9px] font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-white/5"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[9px] font-mono text-slate-500 bg-slate-950 px-2 py-1 rounded border border-white/5"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-3 pt-4 border-t border-white/5">
                    <button
                      type="button"
                      disabled
                      title="Este projeto ainda está em desenvolvimento e será publicado em breve."
                      aria-label={`${project.title} estará disponível futuramente`}
                      className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 cursor-not-allowed"
                    >
                      Em Desenvolvimento <Clock size={13} />
                    </button>
                    <span className="text-xs font-mono text-slate-600">
                      Disponível futuramente.
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
