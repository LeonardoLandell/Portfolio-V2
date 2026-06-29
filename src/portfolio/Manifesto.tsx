import { motion } from "motion/react";
import manifestoContent from "../content/Manifesto";

export default function Manifesto() {
  const { quote, aboutMe, philosophy } = manifestoContent;

  return (
    <section
      id="manifesto-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Vertical Index / Large Section Title */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
            <span>03 // STORYTELLING</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-500">
            O Manifesto.
          </h2>
          <p className="text-sm font-mono text-slate-500 max-w-xs leading-relaxed">
            Explorando o nexo entre engenharia estrita, criatividade expandida e
            design centrado no ser humano.
          </p>
        </div>

        {/* Right Column: Narrative Content */}
        <div className="lg:col-span-8 space-y-16">
          {/* Immersive Cinematic Quote */}
          <motion.div
            className="relative border-l border-cyan-400 pl-6 md:pl-10 py-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-editorial text-4xl md:text-5xl italic text-slate-200 leading-tight">
              &ldquo;{quote}&rdquo;
            </p>
            <div className="absolute -left-[3px] top-0 bottom-0 w-[5px] bg-gradient-to-b from-cyan-400 to-violet-600 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Quem Sou */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-xl font-display font-semibold tracking-wider text-cyan-300 border-b border-white/5 pb-2 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                {aboutMe.title}
              </h3>
              <div className="space-y-4 text-slate-400 text-sm leading-relaxed font-light">
                {aboutMe.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </motion.div>

            {/* Como Penso */}
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <h3 className="text-xl font-display font-semibold tracking-wider text-violet-400 border-b border-white/5 pb-2 uppercase flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-violet-400 rounded-full" />
                {philosophy.title}
              </h3>
              <div className="space-y-4 text-slate-400 text-sm leading-relaxed font-light">
                {philosophy.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Core Philosophy Banner */}
          <motion.div
            className="p-8 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-md relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {/* Visual gradient light flare in corner */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-400/10 to-violet-600/10 blur-2xl rounded-full" />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1">
                <p className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                  Parceria & Colaboração
                </p>
                <h4 className="text-2xl font-display font-bold text-white">
                  Pronto para novos desafios globais.
                </h4>
              </div>
              <p className="text-xs font-mono text-slate-400 max-w-sm md:text-right leading-relaxed">
                Operando de forma remota em parceria com agências inovadoras e
                startups unicórnio na Europa, Américas e Ásia.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
