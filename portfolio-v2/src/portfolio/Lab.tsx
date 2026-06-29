import { useExperiments } from "../hooks/useDatabase";
import { Terminal, Compass } from "lucide-react";

export default function Lab() {
  const experiments = useExperiments();

  return (
    <section
      id="lab-section"
      className="relative py-28 md:py-36 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white"
    >
      {/* Background Subtle Lines for Editorial Feel */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      {/* Title block */}
      <div className="space-y-4 mb-20 max-w-4xl">
        <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
          <span>08 // ENSAIO EDITORIAL & LABORATÓRIO</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-display font-extrabold tracking-tight leading-none text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-100 to-slate-400">
          O Lab.
        </h2>
        <p className="text-lg md:text-xl text-slate-400 font-light leading-relaxed font-sans max-w-2xl pt-2">
          Investigações de design sensorial, simulação matemática de fluidos,
          interações à prova de latência e a filosofia por trás de cada linha e
          pixel.
        </p>
      </div>

      {/* Chapter 1: Editorial Essay */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-28 border-b border-white/5 pb-24">
        {/* Left Column: Grande Tópico Editorial */}
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
            CAPÍTULO I // A MATÉRIA DIGITAL
          </span>
          <h3 className="text-3xl md:text-4xl font-display font-bold tracking-tight leading-tight text-white">
            Como esculpo produtos e experiências digitais.
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            Não enxergo o código apenas como instrução lógica ou o design como
            adorno estático. Para mim, ambos formam uma matéria maleável, uma
            argila digital que deve se comportar com peso, intenção e elegância
            física sob os dedos do usuário.
          </p>
          <div className="pt-4 border-t border-white/5 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
              <Compass size={18} />
            </div>
            <div>
              <p className="text-xs font-mono text-slate-300">
                Leonardo Landell
              </p>
              <p className="text-[10px] font-mono text-slate-500 uppercase">
                Diretor de Tecnologia & UX
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Editorial Essay Sections */}
        <div className="lg:col-span-7 space-y-12">
          {/* Principle 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-cyan-400">
              <span className="font-mono text-xs text-cyan-400/50">01 /</span>
              <h4 className="font-display font-bold text-lg text-white">
                Rigor Matemático & A Física da Interação
              </h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-light pl-8">
              Elementos na tela nunca devem se mover de forma robótica ou surgir
              do vácuo absoluto. Eu projeto interações baseadas em mecânica
              clássica: fricção elástica, amortecimento crítico (critically
              damped systems) e inércia real. Isso cria uma sensação instintiva
              de segurança e fluidez orgânica. Cada vértice, micro-transição e
              loop de feedback responde a equações físicas refinadas para manter
              movimentos esteticamente consistentes.
            </p>
          </div>

          {/* Principle 2 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-cyan-400">
              <span className="font-mono text-xs text-cyan-400/50">02 /</span>
              <h4 className="font-display font-bold text-lg text-white">
                A GPU como Ateliê & Alta Frequência Visual
              </h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-light pl-8">
              A verdadeira inovação na web moderna acontece nos limites da CPU e
              da GPU. Utilizo WebGL, shaders GLSL customizados e Three.js para
              renderizar geometrias complexas diretamente na placa gráfica do
              usuário, garantindo 60 FPS inabaláveis. O resultado são interfaces
              líquidas que respiram e reagem aos gestos, transicionando sem
              quebras de layout. É a engenharia aplicada à poesia visual.
            </p>
          </div>

          {/* Principle 3 */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-cyan-400">
              <span className="font-mono text-xs text-cyan-400/50">03 /</span>
              <h4 className="font-display font-bold text-lg text-white">
                Arquitetura de Informação Redutiva
              </h4>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed font-light pl-8">
              Bons produtos são cruéis com o ruído. Cada borda, cada margem,
              cada milissegundo de animação deve justificar sua existência. Ao
              construir aplicações complexas ou plataformas robustas, aplico uma
              abordagem de redução extrema. Removo o supérfluo para que a
              tipografia sofisticada, os dados vitais e a jornada do usuário
              brilhem com clareza matemática. Menos elementos, mais significado.
            </p>
          </div>
        </div>
      </div>

      {/* Chapter 2: Specimen Catalog / Experiments Archive */}
      <div className="space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-6">
          <div className="space-y-2">
            <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase block">
              CAPÍTULO II // ARQUIVO DE ESPÉCIMES
            </span>
            <h3 className="text-2xl md:text-3xl font-display font-bold text-white flex items-center gap-2">
              <Terminal className="text-cyan-400 w-5 h-5" />
              Estudos Experimentais & Protótipos
            </h3>
          </div>
          <p className="text-xs font-mono text-slate-400 max-w-sm leading-relaxed">
            Explorações lógicas de algoritmos de renderização, física
            computacional e interações avançadas de UI arquivadas e prontas para
            implantação.
          </p>
        </div>

        {/* Beautiful Editorial Grid of Experiments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {experiments.map((exp, idx) => (
            <div
              key={exp.id || idx}
              className="group relative flex flex-col justify-between p-6 rounded-2xl bg-gradient-to-b from-slate-950 to-slate-950/40 border border-white/5 hover:border-cyan-400/20 hover:shadow-[0_8px_30px_rgb(6,182,212,0.03)] transition-all duration-300 min-h-[250px]"
            >
              {/* Card top details */}
              <div className="space-y-4">
                <div className="flex justify-between items-start">
                  <span className="text-[9px] font-mono text-cyan-400 uppercase tracking-widest px-2.5 py-0.5 bg-cyan-400/5 rounded border border-cyan-400/10">
                    {exp.type}
                  </span>
                  <span className="text-2xl font-display font-light text-slate-700/60 font-mono tracking-tighter">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="space-y-2">
                  <h4 className="font-display font-bold text-base text-white group-hover:text-cyan-400 transition-colors flex items-center gap-1">
                    {exp.title}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-light font-sans">
                    {exp.description}
                  </p>
                </div>
              </div>

              {/* Card bottom details */}
              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-1.5 mt-6">
                {exp.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-white/5"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
