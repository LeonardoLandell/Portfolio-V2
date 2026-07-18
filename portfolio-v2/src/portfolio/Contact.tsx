import { Mail, User, GitBranchIcon, MessageCircle } from "lucide-react";
export default function Contact() {
  return (
    <section
      id="contact-section"
      className="relative py-24 md:py-32 px-6 md:px-12 w-full max-w-7xl mx-auto z-10 text-white border-t border-white/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column: Narrative & links */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono tracking-[0.4em] text-cyan-400 uppercase">
              <span>09 // CHAVE DE CONEXÃO</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-tight">
              Vamos construir algo{" "}
              <span className="gradient-text">memorável</span>.
            </h2>
          </div>

          <p className="text-slate-400 text-sm md:text-base leading-relaxed font-light max-w-md">
            Seja para idealizar um novo produto digital interativo, liderar a
            arquitetura front-end de uma plataforma resiliente ou discutir
            conceitos inovadores de design de interfaces, sinta-se à vontade
            para entrar em contato.
          </p>
        </div>

        {/* Right column: Direct Contacts */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-white/10 bg-slate-900/30 backdrop-blur-xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/5 to-transparent blur-3xl rounded-full" />

            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl md:text-3xl font-display font-bold">
                Contato Direto
              </h3>

              <p className="text-slate-400 text-sm leading-relaxed">
                Escolha um dos canais abaixo para entrar em contato.
              </p>

              <div className="space-y-4 pt-6">
                <a
                  href="mailto:leonardolandell2000@gmail.com"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-slate-950/60 border border-white/5 hover:border-cyan-400/30 hover:bg-slate-950/90 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <Mail className="w-5 h-5 text-cyan-400" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
                        Email
                      </p>
                      <p className="text-white text-sm">
                        leonardolandell2000@gmail.com
                      </p>
                    </div>
                  </div>

                  <span className="text-slate-500 group-hover:text-cyan-400 transition">
                    →
                  </span>
                </a>

                <a
                  href="https://wa.me/5511984171590"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-slate-950/60 border border-white/5 hover:border-emerald-500/30 hover:bg-slate-950/90 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <MessageCircle className="w-5 h-5 text-emerald-400" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
                        WhatsApp
                      </p>
                      <p className="text-white text-sm">+55 (11) 98417-1590</p>
                    </div>
                  </div>

                  <span className="text-slate-500 group-hover:text-emerald-400 transition">
                    →
                  </span>
                </a>

                <a
                  href="https://linkedin.com/in/leonardolandell"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-slate-950/60 border border-white/5 hover:border-cyan-400/30 hover:bg-slate-950/90 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <User className="w-5 h-5 text-cyan-400" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
                        LinkedIn
                      </p>
                      <p className="text-white text-sm">
                        linkedin.com/in/leonardolandell
                      </p>
                    </div>
                  </div>

                  <span className="text-slate-500 group-hover:text-cyan-400 transition">
                    →
                  </span>
                </a>

                <a
                  href="https://github.com/LeonardoLandell"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between px-5 py-4 rounded-2xl bg-slate-950/60 border border-white/5 hover:border-violet-500/30 hover:bg-slate-950/90 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <GitBranchIcon className="w-5 h-5 text-violet-400" />
                    <div>
                      <p className="text-xs font-mono uppercase tracking-widest text-slate-500">
                        GitHub
                      </p>
                      <p className="text-white text-sm">
                        github.com/LeonardoLandell
                      </p>
                    </div>
                  </div>

                  <span className="text-slate-500 group-hover:text-violet-400 transition">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer credits block */}
      <div className="mt-24 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
        <div>
          <span>
            &copy; {new Date().getFullYear()} LEONARDO LANDELL. ALL RIGHTS
            RESERVED.
          </span>
        </div>
        <div className="flex gap-4">
          <span>DESIGN & CODING BY LANDELL</span>
          <span>{"//"}</span>
          <span>CRAFTED IN CLOUD RUN CONTEXT</span>
        </div>
      </div>
    </section>
  );
}
