import { useState, type FormEvent } from "react";
import {
  Mail,
  User,
  GitBranchIcon,
  Send,
  CheckCircle2,
  RefreshCw,
  MessageCircle,
} from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus("error");
      return;
    }

    setStatus("sending");
    // Simulate API Post request
    setTimeout(() => {
      setStatus("success");
      setFormState({ name: "", email: "", message: "" });
    }, 1500);
  };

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

          {/* Social Links Panel */}
          <div className="space-y-4 pt-4">
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest">
              Canais Diretos
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://linkedin.com/in/leonardolandell"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/5 hover:border-cyan-400/30 hover:bg-slate-950/90 text-slate-300 hover:text-white transition-all text-xs font-mono group"
              >
                <User className="text-cyan-400 w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>LINKEDIN</span>
              </a>

              <a
                href="https://github.com/llandell"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/5 hover:border-violet-500/30 hover:bg-slate-950/90 text-slate-300 hover:text-white transition-all text-xs font-mono group"
              >
                <GitBranchIcon className="text-violet-400 w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>GITHUB</span>
              </a>

              <a
                href="mailto:leonardolandell2000@gmail.com"
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/5 hover:border-magenta-500/30 hover:bg-slate-950/90 text-slate-300 hover:text-white transition-all text-xs font-mono group"
              >
                <Mail className="text-magenta-400 w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>E-MAIL</span>
              </a>

              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-slate-950/60 border border-white/5 hover:border-emerald-500/30 hover:bg-slate-950/90 text-slate-300 hover:text-white transition-all text-xs font-mono group"
              >
                <MessageCircle className="text-emerald-400 w-4 h-4 group-hover:scale-110 transition-transform" />
                <span>WHATSAPP</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Contact Form */}
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-white/10 bg-slate-900/30 backdrop-blur-xl p-8 relative overflow-hidden">
            {/* Corner blur light */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-cyan-500/5 to-transparent blur-3xl rounded-full" />

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest">
                    Seu Nome
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Clara Silva"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-950/60 border border-white/5 focus:border-cyan-400/40 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-all font-light"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest">
                    Seu Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="Ex: clara@empresa.com"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-slate-950/60 border border-white/5 focus:border-cyan-400/40 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-all font-light"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-mono text-slate-400 uppercase tracking-widest">
                  Sua Mensagem
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Olá Leonardo, gostaria de conversar sobre..."
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-slate-950/60 border border-white/5 focus:border-cyan-400/40 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-cyan-400/40 transition-all font-light resize-none"
                />
              </div>

              {/* Status alerts */}
              {status === "error" && (
                <div className="text-xs font-mono text-red-400 bg-red-500/5 p-3 rounded-lg border border-red-500/10">
                  Por favor, preencha todos os campos corretamente para
                  continuar.
                </div>
              )}

              {status === "success" && (
                <div className="flex items-center gap-2.5 text-xs font-mono text-emerald-400 bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/10">
                  <CheckCircle2 size={16} />
                  <span>
                    Mensagem simulada enviada com sucesso! Leonardo responderá
                    em breve.
                  </span>
                </div>
              )}

              {/* Submit triggers */}
              <button
                type="submit"
                disabled={status === "sending" || status === "success"}
                className="w-full py-4 rounded-xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white flex items-center justify-center gap-2 shadow-[0_4px_25px_rgba(6,182,212,0.15)] hover:shadow-[0_4px_30px_rgba(6,182,212,0.35)] transition-all cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Processando Protocolo...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Iniciar Conexão</span>
                  </>
                )}
              </button>
            </form>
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
