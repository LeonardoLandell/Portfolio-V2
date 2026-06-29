import { useEffect, useState } from "react";
import { SystemStats } from "../types/index";
import {
  FolderKanban,
  Sparkles,
  FileText,
  Cpu,
  RefreshCw,
  Layers,
  CheckCircle2,
  Terminal,
} from "lucide-react";

interface DashboardProps {
  stats: SystemStats;
  onReset: () => void;
}

export default function Dashboard({ stats, onReset }: DashboardProps) {
  const [logs, setLogs] = useState<string[]>(() => {
    const time = new Date().toLocaleTimeString();
    return [
      `[${time}] LANDELL_OS Core successfully initialized.`,
      `[${time}] Sincronização de base de dados local ativa.`,
      `[${time}] Orquestrador de WebGL Three.js carregado em 60 FPS estáveis.`,
      `[${time}] Cache de imagens revalidado.`,
      `[${time}] Monitor de telemetria ativo na porta proxy: 3000.`,
    ];
  });
  const [cpuUsage, setCpuUsage] = useState(24);
  const [memUsage, setMemUsage] = useState(48);

  useEffect(() => {
    // Simulate real-time CPU/Memory flux
    const interval = setInterval(() => {
      setCpuUsage(Math.floor(15 + Math.random() * 20));
      setMemUsage(Math.floor(40 + Math.random() * 8));

      // Append logs occasionally
      if (Math.random() > 0.6) {
        const actions = [
          "Revalidando cache de rotas SPA...",
          "Garbage collector limpando buffers WebGL antigos...",
          "Sincronizando armazenamento local com o portfólio...",
          "Compilando bundles estáticos de assets CSS...",
          "Verificando integridade dos arquivos de manifesto...",
        ];
        const selected = actions[Math.floor(Math.random() * actions.length)];
        setLogs((prev) => [
          `[${new Date().toLocaleTimeString()}] ${selected}`,
          ...prev.slice(0, 7),
        ]);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Overview telemetry cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {/* Card 1: Projects */}
        <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden group hover:border-cyan-400/20 transition-all">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Projetos
            </span>
            <FolderKanban size={16} className="text-cyan-400" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-extrabold text-white">
              {stats.projectsCount}
            </h3>
            <p className="text-[9px] text-slate-500 font-mono mt-0.5">
              ITEMS EM PORTFÓLIO
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </div>

        {/* Card 2: Cases */}
        <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden group hover:border-violet-500/20 transition-all">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Cases
            </span>
            <Layers size={16} className="text-violet-400" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-extrabold text-white">
              {stats.casesCount}
            </h3>
            <p className="text-[9px] text-slate-500 font-mono mt-0.5">
              ESTUDOS DETALHADOS
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-violet-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </div>

        {/* Card 3: Experiments */}
        <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden group hover:border-magenta-500/20 transition-all">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Experimentos
            </span>
            <Sparkles size={16} className="text-magenta-400" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-extrabold text-white">
              {stats.experimentsCount}
            </h3>
            <p className="text-[9px] text-slate-500 font-mono mt-0.5">
              WEBGL LABS NO AR
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-magenta-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </div>

        {/* Card 4: Techs */}
        <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden group hover:border-blue-500/20 transition-all">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Tecnologias
            </span>
            <Cpu size={16} className="text-blue-400" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-extrabold text-white">
              {stats.techsCount}
            </h3>
            <p className="text-[9px] text-slate-500 font-mono mt-0.5">
              STACK INDEXADA
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-blue-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </div>

        {/* Card 5: Articles */}
        <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between h-32 relative overflow-hidden group hover:border-amber-500/20 transition-all">
          <div className="flex justify-between items-start text-slate-400">
            <span className="text-[10px] font-mono tracking-widest uppercase">
              Artigos
            </span>
            <FileText size={16} className="text-amber-400" />
          </div>
          <div>
            <h3 className="text-3xl font-display font-extrabold text-white">
              {stats.articlesCount}
            </h3>
            <p className="text-[9px] text-slate-500 font-mono mt-0.5">
              PUBLICAÇÕES EDITORIAIS
            </p>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-amber-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Real-time logs and system health */}
        <div className="lg:col-span-8 p-6 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between min-h-[350px]">
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b border-white/5 pb-3">
              <h4 className="font-display font-bold text-base text-white flex items-center gap-2">
                <Terminal className="text-cyan-400 w-4.5 h-4.5" />
                Console de Diagnóstico & Telemetria
              </h4>
              <span className="text-[10px] font-mono text-emerald-400 animate-pulse flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />{" "}
                SERVER ONLINE
              </span>
            </div>

            {/* Audit Logs feed */}
            <div className="bg-slate-950 p-4 rounded-xl font-mono text-[10px] text-cyan-300/90 leading-relaxed min-h-[200px] overflow-y-auto space-y-2 border border-white/5 shadow-inner">
              {logs.map((log, idx) => (
                <div key={idx} className="flex gap-2">
                  <span className="text-slate-600 shrink-0 select-none">
                    &raquo;
                  </span>
                  <p>{log}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/5 mt-4 text-xs font-mono">
            {/* CPU usage simulated bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-500">
                <span>CPU USAGE (PROXIED)</span>
                <span className="text-cyan-400 font-semibold">{cpuUsage}%</span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-cyan-400 transition-all duration-1000"
                  style={{ width: `${cpuUsage}%` }}
                />
              </div>
            </div>

            {/* Mem usage simulated bar */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-slate-500">
                <span>MEMÓRIA VIRTUAL</span>
                <span className="text-violet-400 font-semibold">
                  {memUsage}%
                </span>
              </div>
              <div className="h-1.5 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className="h-full bg-violet-500 transition-all duration-1000"
                  style={{ width: `${memUsage}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Database settings / seeding */}
        <div className="lg:col-span-4 p-6 bg-slate-900/40 border border-white/5 rounded-2xl flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="font-display font-bold text-base text-white">
              Sincronização & Backup
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Toda alteração feita no painel Landell OS persiste imediatamente
              no banco de dados local da aplicação web. No entanto, se você
              deseja restaurar o catálogo do portfólio aos dados iniciais do portfólio, clique no botão de reset
              abaixo.
            </p>
          </div>

          <div className="space-y-4 pt-8 mt-6 border-t border-white/5">
            <div className="p-4 rounded-xl bg-cyan-950/20 border border-cyan-400/10 flex items-start gap-3">
              <CheckCircle2 className="text-cyan-400 w-5 h-5 shrink-0 mt-0.5" />
              <div className="space-y-1 font-mono text-[10px] text-cyan-300">
                <p className="font-bold">CONEXÃO SEGURA ESTABELECIDA</p>
                <p className="text-slate-400">
                  Os dados editados se propagam para o portfólio reativo
                  instantaneamente.
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                if (
                  confirm(
                    "Deseja realmente restaurar os dados originais? Suas modificações personalizadas serão apagadas.",
                  )
                ) {
                  onReset();
                }
              }}
              className="flex items-center justify-center gap-2 w-full py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 font-bold rounded-xl text-xs transition-all cursor-pointer font-mono"
            >
              <RefreshCw size={14} className="animate-spin-slow" />
              RESTAURAR DADOS DE FÁBRICA
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
