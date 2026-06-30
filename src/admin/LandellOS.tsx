import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createClient } from "../lib/supabase/client";
import { useArticles, useExperiments, useProjects, useStats, useTechnologies } from "../hooks/useDatabase";
import type { ComponentType } from "react";
import Dashboard from "./Dashboard";
import ProjectManager from "./ProjectManager";
import ExperimentManager from "./ExperimentManager";
import TechnologyManager from "./TechnologyManager";
import ArticleManager from "./ArticleManager";
import {
  Gauge,
  FolderKanban,
  Sparkles,
  Cpu,
  FileText,
  LogOut,
  Database,
} from "lucide-react";

type AdminTab = "dashboard" | "projects" | "experiments" | "technologies" | "articles";

interface NavItem {
  id: AdminTab;
  name: string;
  icon: ComponentType<{ size?: number; className?: string }>;
}

interface LandellOSProps {
  onExit: () => void;
}

export default function LandellOS({ onExit }: LandellOSProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

  const projectsQuery = useProjects();
  const experimentsQuery = useExperiments();
  const technologiesQuery = useTechnologies();
  const articlesQuery = useArticles();
  const stats = useStats();
  const queryClient = useQueryClient();

  const projects = projectsQuery.data ?? [];
  const experiments = experimentsQuery.data ?? [];
  const technologies = technologiesQuery.data ?? [];
  const articles = articlesQuery.data ?? [];
  const [currentTime, setCurrentTime] = useState("");


  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString());
    };
    const clockInterval = setInterval(updateClock, 1000);

    return () => clearInterval(clockInterval);
  }, []);

  const handleResetDB = () => {
    queryClient.invalidateQueries();
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    queryClient.clear();
    onExit();
  };

  const navItems: NavItem[] = [
    { id: "dashboard", name: "Dashboard", icon: Gauge },
    { id: "projects", name: "Projetos & Cases", icon: FolderKanban },
    { id: "experiments", name: "Experimentos", icon: Sparkles },
    { id: "technologies", name: "Habilidades", icon: Cpu },
    { id: "articles", name: "Artigos", icon: FileText },
  ];

  return (
    <div
      id="landell-os-desktop"
      className="min-h-screen bg-[#030712] text-slate-100 flex flex-col font-sans select-none relative"
    >
      {/* Background static overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(112,0,255,0.02)_0%,transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Top OS Menu Bar */}
      <header className="h-11 bg-slate-950/90 border-b border-white/5 px-4 md:px-6 flex items-center justify-between font-mono text-[10px] tracking-widest text-slate-400 relative z-10 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 font-bold text-white">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>LANDELL OS v1.0</span>
          </div>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="hidden sm:inline">PORTA INGRESS: 3000</span>
          <span className="text-slate-700 hidden sm:inline">|</span>
          <span className="hidden md:inline">HOST: CLOUD-RUN-CONTAINER</span>
        </div>

        <div className="flex items-center gap-4">
          <span>{currentTime}</span>
          <span className="text-slate-700">|</span>
          <button
            onClick={handleResetDB}
            className="text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer"
            title="Revalidar dados"
          >
            <Database size={10} /> Sync DB
          </button>
        </div>
      </header>

      {/* Main operating workspace */}
      <div className="flex-1 flex flex-col md:flex-row items-stretch relative z-10 overflow-hidden">
        {/* Left Side: Sidebar navigation */}
        <aside className="w-full md:w-64 bg-slate-950/45 border-b md:border-b-0 md:border-r border-white/5 flex flex-col justify-between p-4 space-y-4 md:space-y-0 backdrop-blur-xl shrink-0">
          <div className="space-y-6">
            {/* User profile identifier */}
            <div className="p-4 rounded-xl border border-white/5 bg-slate-900/25 flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-cyan-400 to-violet-600 flex items-center justify-center font-display font-extrabold text-white text-xs">
                LL
              </div>
              <div className="space-y-0.5 leading-none">
                <h3 className="font-display font-bold text-xs text-white">
                  Leonardo Landell
                </h3>
                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">
                  Super Administrador
                </span>
              </div>
            </div>

            {/* Menu List */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl font-mono text-xs transition-all text-left cursor-pointer ${
                      isActive
                        ? "bg-cyan-500/10 border border-cyan-400/20 text-cyan-400 font-semibold shadow-[0_0_15px_rgba(6,182,212,0.05)]"
                        : "text-slate-400 hover:text-white hover:bg-white/5 border border-transparent"
                    }`}
                  >
                    <Icon
                      size={14}
                      className={isActive ? "text-cyan-400" : "text-slate-500"}
                    />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Action logout trigger */}
          <div className="pt-4 border-t border-white/5 font-mono text-xs space-y-2">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-slate-850 border border-white/5 hover:border-white/10 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer font-bold"
            >
              <LogOut size={13} />
              <span>Sair do Landell OS</span>
            </button>
          </div>
        </aside>

        {/* Right Side: Active Workspace Viewport */}
        <main className="flex-1 p-6 md:p-8 overflow-y-auto max-h-[calc(100vh-44px)]">
          <div className="max-w-5xl mx-auto">
            {activeTab === "dashboard" && (
              <Dashboard stats={stats} onReset={handleResetDB} />
            )}
            {activeTab === "projects" && (
              <ProjectManager projects={projects} onRefresh={() => undefined} />
            )}
            {activeTab === "experiments" && (
              <ExperimentManager
                experiments={experiments}
                onRefresh={() => undefined}
              />
            )}
            {activeTab === "technologies" && (
              <TechnologyManager
                technologies={technologies}
                onRefresh={() => undefined}
              />
            )}
            {activeTab === "articles" && (
              <ArticleManager articles={articles} onRefresh={() => undefined} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
