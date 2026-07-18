import { ExternalLink, GitBranch } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";

import { useProjects } from "../hooks/useDatabase";

export default function Projects() {
  const { data: projects = [], isLoading, error, refetch } = useProjects();
  const visibleProjects = useMemo(
    () => projects.filter((project) => project.status === "active"),
    [projects],
  );

  return (
    <section
      id="projects-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
            <span>06 // PROJETOS & CASES</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-500">
            Projetos.
          </h2>
        </div>
        <p className="text-sm font-mono text-slate-500 max-w-sm leading-relaxed md:text-right">
          Produtos digitais construídos entre engenharia, estratégia e design
          de interação.
        </p>
      </div>

      {isLoading && (
        <p className="text-xs font-mono text-slate-500">Carregando projetos...</p>
      )}

      {error && (
        <button
          onClick={() => refetch()}
          className="text-xs font-mono text-red-300 hover:text-red-200"
        >
          Não foi possível carregar projetos. Tentar novamente.
        </button>
      )}

      {!isLoading && !error && visibleProjects.length === 0 && (
        <p className="text-xs font-mono text-slate-500">Nenhum projeto cadastrado.</p>
      )}

      {visibleProjects.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleProjects.map((project, index) => (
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
                    <p className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest mb-2">
                      {project.isCaseStudy ? "Estudo de caso" : "Projeto"}
                    </p>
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
                  {project.stack.map((technology) => (
                    <span
                      key={technology}
                      className="text-[9px] font-mono text-slate-400 bg-slate-900 px-2 py-1 rounded border border-white/5"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {(project.links.live || project.links.github) && (
                  <div className="flex gap-3 pt-4 border-t border-white/5">
                    {project.links.live && (
                      <a
                        href={project.links.live}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300"
                      >
                        Ver projeto <ExternalLink size={13} />
                      </a>
                    )}
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-white"
                      >
                        Código <GitBranch size={13} />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
