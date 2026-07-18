import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { useTechnologies } from "../hooks/useDatabase";
import type { TechnologyCategory } from "../types";
import LucideIcon from "../components/LucidIcon";

export default function Stack() {
  const { data: techs = [], isLoading, error, refetch } = useTechnologies();
  const [activeTab, setActiveTab] = useState<"all" | TechnologyCategory>("all");

  const categories: Array<{ id: "all" | TechnologyCategory; name: string }> = [
    { id: "all", name: "Tudo" },
    { id: "frontend", name: "Front-End" },
    { id: "backend", name: "Back-End" },
    { id: "product", name: "Produto" },
    { id: "design", name: "Design / UX" },
    { id: "tools", name: "Ferramentas" },
  ];

  const filteredTechs = useMemo(
    () => techs.filter((tech) => activeTab === "all" || tech.category === activeTab),
    [activeTab, techs],
  );

  return (
    <section
      id="stack-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
            <span>07 // STACK TECNOLÓGICA</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-500">
            Habilidades.
          </h2>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-1 bg-slate-900/60 p-1 border border-white/5 rounded-xl font-mono text-[11px]">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3 py-1.5 rounded-lg transition-all ${activeTab === cat.id ? "bg-cyan-500 text-slate-950 font-bold shadow-md" : "text-slate-400 hover:text-white"}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {isLoading && (
        <p className="text-xs font-mono text-slate-500">Carregando habilidades...</p>
      )}

      {error && (
        <button
          onClick={() => refetch()}
          className="text-xs font-mono text-red-300 hover:text-red-200"
        >
          Não foi possível carregar habilidades. Tentar novamente.
        </button>
      )}

      {!isLoading && !error && filteredTechs.length === 0 && (
        <p className="text-xs font-mono text-slate-500">Nenhuma tecnologia cadastrada.</p>
      )}

      {/* Grid containing Stack */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredTechs.map((tech) => (
          <motion.div
            key={tech.id}
            layout
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="p-5 rounded-2xl bg-slate-950/40 border border-white/5 hover:border-white/10 flex flex-col justify-between group hover:bg-slate-900/40 transition-all hover:-translate-y-0.5"
            id={`tech-item-${tech.id}`}
          >
            <div>
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/5 mb-4 flex items-center justify-center text-slate-400 group-hover:text-cyan-400 group-hover:border-cyan-500/20 group-hover:bg-cyan-500/5 transition-all">
                <LucideIcon name={tech.iconName} size={20} />
              </div>

              {/* Title */}
              <h4 className="font-display font-bold text-sm text-white group-hover:text-cyan-300 transition-colors">
                {tech.name}
              </h4>
              <p className="text-[10px] font-mono text-slate-500 uppercase mt-0.5">
                {tech.category}
              </p>
            </div>

            {/* Level Bars */}
            <div className="mt-6 space-y-1">
              <div className="flex justify-between items-center text-[9px] font-mono text-slate-500">
                <span>DOMÍNIO</span>
                <span className="text-cyan-400 font-semibold">
                  {tech.level}/5
                </span>
              </div>
              <div className="h-1 bg-slate-900 rounded-full overflow-hidden flex gap-0.5">
                {[1, 2, 3, 4, 5].map((lvl) => (
                  <div
                    key={lvl}
                    className={`h-full flex-1 rounded-sm transition-all duration-1000 ${
                      lvl <= tech.level
                        ? "bg-gradient-to-r from-cyan-400 to-blue-500"
                        : "bg-slate-800"
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
