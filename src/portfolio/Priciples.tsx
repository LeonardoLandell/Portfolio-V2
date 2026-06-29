import { motion } from "motion/react";
import manifestoContent from "../content/Manifesto";
import LucideIcon from "../components/LucidIcon";

export default function Principles() {
  const { principles } = manifestoContent;

  return (
    <section
      id="principles-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      {/* Title block */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
            <span>04 // ESTILO DE TRABALHO</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-500">
            Princípios.
          </h2>
        </div>
        <p className="text-sm font-mono text-slate-500 max-w-sm leading-relaxed md:text-right">
          Garantias de engenharia e foco em produto aplicados de forma
          consistente em cada linha de código escrita.
        </p>
      </div>

      {/* Grid containing Principles */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {principles.map((principle, index) => (
          <motion.div
            key={index}
            className="group relative rounded-2xl border border-white/5 bg-slate-900/30 p-6 flex flex-col justify-between min-h-[300px] overflow-hidden hover:border-white/15 hover:bg-slate-900/50 transition-all duration-500 hover:-translate-y-1"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.6,
              delay: index * 0.1,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {/* Corner dynamic light matching custom gradient of the card */}
            <div
              className={`absolute -right-16 -top-16 w-32 h-32 bg-gradient-to-br ${principle.gradient} opacity-5 group-hover:opacity-15 blur-2xl rounded-full transition-opacity duration-500`}
            />

            {/* Header / Icon */}
            <div>
              <div
                className={`w-12 h-12 rounded-xl bg-gradient-to-br ${principle.gradient} p-0.5 shadow-lg shadow-black/40 mb-6 flex items-center justify-center relative overflow-hidden group-hover:scale-105 transition-transform duration-500`}
              >
                <div className="absolute inset-[1px] bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <LucideIcon
                    name={principle.icon}
                    className="text-white group-hover:text-cyan-400 transition-colors duration-500"
                    size={20}
                  />
                </div>
              </div>

              <p className="text-[10px] font-mono tracking-widest text-slate-500 uppercase mb-1">
                {principle.subtitle}
              </p>
              <h3 className="text-lg font-display font-bold text-white group-hover:text-cyan-300 transition-colors duration-300">
                {principle.title}
              </h3>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-400 leading-relaxed font-light pt-6 border-t border-white/5 mt-6">
              {principle.description}
            </p>

            {/* Bottom highlight bar */}
            <div
              className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${principle.gradient} scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
