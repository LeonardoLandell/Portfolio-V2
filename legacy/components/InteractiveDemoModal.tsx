import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Sparkles,
  Play,
  RotateCcw,
  AlertCircle,
  Compass,
  Shield,
  Activity,
  Terminal,
  ExternalLink,
} from "lucide-react";
import { Project } from "../../_legacy-v2/src/types";

interface InteractiveDemoModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function InteractiveDemoModal({
  project,
  onClose,
}: InteractiveDemoModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Dark blur backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#111111]/85 backdrop-blur-md cursor-pointer"
          id="demo-modal-backdrop"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30, rotateX: -5 }}
          animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30, rotateX: 5 }}
          transition={{ type: "spring", damping: 25, stiffness: 220 }}
          style={{ transformPerspective: 1200 }}
          className="bg-[#F6F4EF] w-full max-w-5xl rounded-3xl border border-white/20 shadow-2xl flex flex-col h-[90vh] max-h-[720px] relative overflow-hidden text-[#111111]"
          id="demo-modal-container"
        >
          {/* Top Panel Bar */}
          <div className="p-5 border-b border-[#111111]/10 flex items-center justify-between bg-white/40 backdrop-blur-md z-10">
            <div>
              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full animate-pulse"
                  style={{ backgroundColor: project.color }}
                />
                <span className="font-mono text-[9px] tracking-widest font-bold uppercase text-[#111111]/60">
                  SANDBOX INTERATIVA // AMBIENTE DE SIMULAÇÃO
                </span>
              </div>
              <h3 className="font-serif italic text-2xl text-[#111111] leading-none mt-1">
                Demo: {project.title}
              </h3>
            </div>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#111111]/5 hover:bg-[#111111]/10 flex items-center justify-center text-[#111111] transition-all cursor-pointer"
              aria-label="Sair da simulação"
            >
              <X size={18} />
            </button>
          </div>

          {/* Core Interactive Sandbox Sandbox Sandbox Area */}
          <div className="flex-1 overflow-y-auto p-6 md:p-8 flex flex-col min-h-0 bg-[#FAF9F5]">
            {project.id === "curaflow" && <CuraflowSimulation />}
            {project.id === "forecast-os" && <ForecastOSSimulation />}
            {project.id === "project-os" && <ProjectOSSimulation />}
            {project.id === "maison-noire" && <MaisonNoireSimulation />}
            {project.id !== "curaflow" &&
              project.id !== "forecast-os" &&
              project.id !== "project-os" &&
              project.id !== "maison-noire" && (
                <CustomProjectSimulation project={project} />
              )}
          </div>

          {/* Footer controls instruction */}
          <div className="px-6 py-4 bg-white/30 border-t border-[#111111]/5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 font-mono text-[9px] text-[#111111]/40 z-10">
            <span>
              SISTEMA DE DEMONSTRAÇÃO VIRTUAL // 100% EXECUTÁVEL EM BROWSER
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="font-semibold text-[#111111]/60">
                SANDBOX INTEGRADO SÃO PAULO
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

// ==========================================
// A. CURAFLOW TELEMETRY MONITOR SIMULATION
// ==========================================
function CuraflowSimulation() {
  const [pulseRate, setPulseRate] = useState(72);
  const [sysPressure, setSysPressure] = useState(120);
  const [diaPressure, setDiaPressure] = useState(80);
  const [spo2, setSpo2] = useState(98.6);
  const [simMode, setSimMode] = useState<
    "stable" | "exercise" | "arrhythmia" | "pacemaker"
  >("stable");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Fluctuations
  useEffect(() => {
    const timer = setInterval(() => {
      if (simMode === "stable") {
        setPulseRate((p) =>
          Math.max(68, Math.min(76, p + (Math.random() > 0.5 ? 1 : -1))),
        );
        setSpo2((s) =>
          Math.max(
            98.1,
            Math.min(99.4, s + (Math.random() > 0.5 ? 0.1 : -0.1)),
          ),
        );
      } else if (simMode === "exercise") {
        setPulseRate((p) =>
          Math.max(122, Math.min(138, p + (Math.random() > 0.5 ? 2 : -2))),
        );
        setSpo2((s) =>
          Math.max(
            96.8,
            Math.min(98.2, s + (Math.random() > 0.5 ? 0.1 : -0.1)),
          ),
        );
      } else if (simMode === "arrhythmia") {
        setPulseRate(() => Math.floor(50 + Math.random() * 80));
        setSpo2((s) =>
          Math.max(
            94.2,
            Math.min(97.8, s + (Math.random() > 0.5 ? 0.3 : -0.3)),
          ),
        );
      } else if (simMode === "pacemaker") {
        setPulseRate(80);
        setSpo2(99.0);
      }
    }, 1500);

    return () => clearInterval(timer);
  }, [simMode]);

  // Canvas drawing
  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let h = (canvas.height = 200);

    let x = 0;
    const points: number[] = [];

    const draw = () => {
      ctx.fillStyle = "rgba(246, 244, 239, 0.15)";
      ctx.fillRect(0, 0, w, h);

      // Grid
      ctx.strokeStyle = "rgba(91, 91, 255, 0.04)";
      ctx.lineWidth = 1;
      for (let i = 0; i < w; i += 24) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
        ctx.stroke();
      }
      for (let i = 0; i < h; i += 24) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(w, i);
        ctx.stroke();
      }

      ctx.beginPath();
      ctx.strokeStyle =
        simMode === "arrhythmia"
          ? "#FF6B4A"
          : simMode === "exercise"
            ? "#EC4899"
            : "#5B5BFF";
      ctx.lineWidth = 2.5;

      x += 2.5;
      if (x > w) {
        x = 0;
        ctx.clearRect(0, 0, w, h);
      }

      let y = h / 2;
      const cycleDivider = simMode === "exercise" ? 18 : 32;
      const cycle = Math.floor(x / 3) % cycleDivider;

      if (simMode === "arrhythmia") {
        const rVal = Math.random();
        if (rVal > 0.96) y -= 55;
        else if (rVal > 0.92) y += 45;
        else if (rVal > 0.85) y -= 15;
      } else {
        if (cycle === 4)
          y -= 12; // P
        else if (cycle === 6) y += 4;
        else if (cycle === 8)
          y -= 48; // QRS Peak
        else if (cycle === 10)
          y += 58; // QRS Dip
        else if (cycle === 12) y -= 8;
        else if (cycle === 15) y -= 18; // T
      }

      points.push(y);
      if (points.length > w / 3) {
        points.shift();
      }

      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const px = x - (points.length - i) * 3;
        if (i === 0) ctx.moveTo(px, points[i]);
        else ctx.lineTo(px, points[i]);
      }
      ctx.stroke();

      // Pulsing node
      ctx.beginPath();
      ctx.arc(x, points[points.length - 1], 4.5, 0, Math.PI * 2);
      ctx.fillStyle = simMode === "arrhythmia" ? "#FF6B4A" : "#5B5BFF";
      ctx.fill();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => cancelAnimationFrame(animId);
  }, [simMode]);

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Vital Readouts */}
        <div className="bg-white border border-[#111111]/5 p-4 rounded-2xl shadow-xs">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Frequência Cardíaca
          </p>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif italic text-3xl font-bold text-[#5B5BFF]">
              {pulseRate}
            </span>
            <span className="font-mono text-[9px] text-[#111111]/50">BPM</span>
          </div>
        </div>

        <div className="bg-white border border-[#111111]/5 p-4 rounded-2xl shadow-xs">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Pressão Arterial
          </p>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif italic text-3xl font-bold text-[#111111]">
              {sysPressure}/{diaPressure}
            </span>
            <span className="font-mono text-[9px] text-[#111111]/50">mmHg</span>
          </div>
        </div>

        <div className="bg-white border border-[#111111]/5 p-4 rounded-2xl shadow-xs">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Saturação O₂
          </p>
          <div className="flex items-baseline gap-1 mt-1">
            <span className="font-serif italic text-3xl font-bold text-[#10B981]">
              {spo2.toFixed(1)}
            </span>
            <span className="font-mono text-[9px] text-[#111111]/50">%</span>
          </div>
        </div>

        <div className="bg-white border border-[#111111]/5 p-4 rounded-2xl shadow-xs">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Status Clínico
          </p>
          <div className="mt-2.5 flex items-center gap-1.5">
            <div
              className={`w-2.5 h-2.5 rounded-full ${simMode === "arrhythmia" ? "bg-red-500 animate-ping" : "bg-emerald-500"}`}
            />
            <span className="font-mono text-[9px] uppercase font-bold tracking-wider">
              {simMode === "stable" && "Estável"}
              {simMode === "exercise" && "Esforço"}
              {simMode === "arrhythmia" && "ANOMALIA / ARRITMIA"}
              {simMode === "pacemaker" && "Pacemaker Ativo"}
            </span>
          </div>
        </div>
      </div>

      {/* ECG Canvas Panel */}
      <div className="bg-white border border-[#111111]/15 rounded-2xl p-4 flex-1 flex flex-col justify-center relative overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-[180px]" />
        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-[#FAF9F5] border border-[#111111]/10 px-2 py-1 rounded-md">
          <Activity size={10} className="text-[#5B5BFF] animate-pulse" />
          <span className="font-mono text-[8px] text-[#111111]/60 uppercase">
            ELETROCARDIOGRAMA LIVE
          </span>
        </div>
      </div>

      {/* Simulations triggers */}
      <div className="flex flex-wrap gap-2.5 bg-white border border-[#111111]/5 p-3 rounded-2xl">
        <button
          onClick={() => {
            setSimMode("stable");
            setSysPressure(120);
            setDiaPressure(80);
          }}
          className={`px-4 py-2 font-mono text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
            simMode === "stable"
              ? "bg-[#5B5BFF] text-white"
              : "bg-[#111111]/5 text-[#111111]/60 hover:bg-[#111111]/10"
          }`}
        >
          Estabilizar Sinais
        </button>

        <button
          onClick={() => {
            setSimMode("exercise");
            setSysPressure(145);
            setDiaPressure(90);
          }}
          className={`px-4 py-2 font-mono text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
            simMode === "exercise"
              ? "bg-[#EC4899] text-white"
              : "bg-[#111111]/5 text-[#111111]/60 hover:bg-[#111111]/10"
          }`}
        >
          Simular Exercício Físico
        </button>

        <button
          onClick={() => {
            setSimMode("arrhythmia");
            setSysPressure(95);
            setDiaPressure(58);
          }}
          className={`px-4 py-2 font-mono text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
            simMode === "arrhythmia"
              ? "bg-[#FF6B4A] text-white"
              : "bg-[#111111]/5 text-[#111111]/60 hover:bg-[#111111]/10"
          }`}
        >
          Provocar Arritmia Cardíaca
        </button>

        <button
          onClick={() => {
            setSimMode("pacemaker");
            setPulseRate(80);
            setSysPressure(120);
            setDiaPressure(80);
          }}
          className={`px-4 py-2 font-mono text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
            simMode === "pacemaker"
              ? "bg-[#111111] text-white"
              : "bg-[#111111]/5 text-[#111111]/60 hover:bg-[#111111]/10"
          }`}
        >
          Marcapasso Virtual (Pacemaker)
        </button>
      </div>
    </div>
  );
}

// ==========================================
// B. FORECASTOS ENVIRONMENT SIMULATION
// ==========================================
function ForecastOSSimulation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [temperature, setTemperature] = useState(24);
  const [fluidSpeed, setFluidSpeed] = useState(1.5);
  const [stormActive, setStormActive] = useState(false);
  const [solarActive, setSolarActive] = useState(false);

  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let h = (canvas.height = 240);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      color: string;
    }> = [];

    const makeParticles = () => {
      particles.length = 0;
      const count = stormActive ? 220 : 120;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * fluidSpeed,
          vy: (Math.random() - 0.5) * fluidSpeed,
          r: 1 + Math.random() * 2.5,
          alpha: 0.15 + Math.random() * 0.6,
          color: solarActive ? "#FF6B4A" : stormActive ? "#FF00D4" : "#00D4FF",
        });
      }
    };

    makeParticles();

    // Track mouse
    let mx = w / 2;
    let my = h / 2;
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    let time = 0;

    const draw = () => {
      time += 0.015;
      ctx.fillStyle = "rgba(17, 17, 17, 0.08)"; // Dark cyber atmosphere fallback
      ctx.fillRect(0, 0, w, h);

      // Vortex focal point
      const targetVortexX = stormActive ? w / 2 + Math.sin(time) * 100 : mx;
      const targetVortexY = stormActive ? h / 2 + Math.cos(time) * 40 : my;

      // Draw vector paths overlay
      ctx.strokeStyle = "rgba(0, 212, 255, 0.03)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < w; i += 30) {
        ctx.moveTo(i, 0);
        ctx.lineTo(i, h);
      }
      for (let i = 0; i < h; i += 30) {
        ctx.moveTo(0, i);
        ctx.lineTo(w, i);
      }
      ctx.stroke();

      particles.forEach((p) => {
        // Gravitational vortex math
        const dx = targetVortexX - p.x;
        const dby = targetVortexY - p.y;
        const dist = Math.sqrt(dx * dx + dby * dby) || 1;

        // Circular force vector
        const fx = -dby / dist;
        const fy = dx / dist;

        const forceFactor = stormActive ? 4.5 : 2.5;

        p.vx += (fx * forceFactor - p.vx) * 0.04;
        p.vy += (fy * forceFactor - p.vy) * 0.04;

        // Apply velocities
        p.x += p.vx * fluidSpeed;
        p.y += p.vy * fluidSpeed;

        // Bounds wrapping
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        // Render point
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // Draw magnetic focal node
      ctx.beginPath();
      ctx.arc(
        targetVortexX,
        targetVortexY,
        stormActive ? 30 : 12,
        0,
        Math.PI * 2,
      );
      ctx.strokeStyle = solarActive ? "#FF6B4A" : "#00D4FF";
      ctx.lineWidth = 1.5;
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [fluidSpeed, stormActive, solarActive]);

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between">
      <div className="bg-[#111111] text-[#FAF9F5] border border-white/10 rounded-2xl p-4 flex-1 flex flex-col justify-center relative overflow-hidden min-h-[220px]">
        <canvas ref={canvasRef} className="w-full h-full block" />
        <div className="absolute bottom-4 left-4 font-mono text-[8px] text-[#00D4FF] uppercase tracking-widest bg-black/60 px-2 py-1 rounded">
          MÁQUINA PARALELA CLIMÁTICA // SIM_VECTORS:{" "}
          {stormActive ? "220" : "120"} // LAT: SÃO PAULO
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="bg-white border border-[#111111]/5 p-4 rounded-2xl space-y-4">
          <div className="flex justify-between items-center">
            <span className="font-mono text-[9px] text-[#111111]/40 uppercase block">
              Velocidade dos Fluidos
            </span>
            <span className="font-mono text-[9px] font-bold">
              {fluidSpeed}x
            </span>
          </div>
          <input
            type="range"
            min="0.5"
            max="3.5"
            step="0.1"
            value={fluidSpeed}
            onChange={(e) => setFluidSpeed(parseFloat(e.target.value))}
            className="w-full accent-[#00D4FF] cursor-pointer"
          />
        </div>

        <div className="bg-white border border-[#111111]/5 p-4 rounded-2xl flex items-center justify-between">
          <div className="space-y-1">
            <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
              Temperatura Média Global
            </p>
            <p className="font-serif italic text-2xl font-bold">
              {temperature.toFixed(1)} °C
            </p>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => setTemperature((t) => t - 1)}
              className="w-8 h-8 rounded bg-[#111111]/5 hover:bg-[#111111]/10 font-mono text-xs font-bold cursor-pointer"
            >
              -
            </button>
            <button
              onClick={() => setTemperature((t) => t + 1)}
              className="w-8 h-8 rounded bg-[#111111]/5 hover:bg-[#111111]/10 font-mono text-xs font-bold cursor-pointer"
            >
              +
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2.5 bg-white border border-[#111111]/5 p-3 rounded-2xl">
        <button
          onClick={() => {
            setStormActive(!stormActive);
            setSolarActive(false);
          }}
          className={`px-4 py-2 font-mono text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
            stormActive
              ? "bg-fuchsia-600 text-white"
              : "bg-[#111111]/5 text-[#111111]/60 hover:bg-[#111111]/10"
          }`}
        >
          {stormActive ? "Parar Ciclone Global" : "Simular Furacão Climático"}
        </button>

        <button
          onClick={() => {
            setSolarActive(!solarActive);
            setStormActive(false);
          }}
          className={`px-4 py-2 font-mono text-[10px] font-bold rounded-xl transition-all cursor-pointer ${
            solarActive
              ? "bg-[#FF6B4A] text-white"
              : "bg-[#111111]/5 text-[#111111]/60 hover:bg-[#111111]/10"
          }`}
        >
          {solarActive ? "Estabilizar Radiação" : "Simular Tempestade Solar"}
        </button>

        <button
          onClick={() => {
            setStormActive(false);
            setSolarActive(false);
            setFluidSpeed(1.5);
            setTemperature(24);
          }}
          className="px-4 py-2 font-mono text-[10px] font-bold rounded-xl bg-gray-200 text-gray-700 hover:bg-gray-300 cursor-pointer ml-auto"
        >
          Resetar Sandbox
        </button>
      </div>
    </div>
  );
}

// ==========================================
// C. PROJECTOS WORKSPACE OS SANDBOX
// ==========================================
function ProjectOSSimulation() {
  const [windows, setWindows] = useState([
    {
      id: "terminal",
      title: "Terminal.sh",
      x: 20,
      y: 30,
      open: true,
      max: false,
      content:
        "guest@leonardolandell:~ $ cat manifesto.md\n\n> A Unificação de Disciplinas.\n> Não acredito em separar engenharia de arte.",
    },
    {
      id: "editor",
      title: "Projetos.json",
      x: 140,
      y: 80,
      open: true,
      max: false,
      content:
        '{\n  "portfolios": 5,\n  "status": "online",\n  "latency_ SãoPaulo": "34ms",\n  "designer": "Leonardo Landell"\n}',
    },
    {
      id: "synth",
      title: "Oscilador.wav",
      x: 260,
      y: 150,
      open: true,
      max: false,
      content:
        "SINE WAVE SYNTH ACTIVE\nFrequência fundamental: 440Hz (A4)\nStatus: Aguardando interação...",
    },
  ]);

  const [activeWin, setActiveWin] = useState("terminal");

  const handleDrag = (id: string, e: any, data: any) => {
    // Basic mouse move drag simulation on canvas container
  };

  const toggleWin = (id: string, prop: "open" | "max") => {
    setWindows((prev) =>
      prev.map((w) => (w.id === id ? { ...w, [prop]: !w[prop] } : w)),
    );
  };

  const focusWin = (id: string) => {
    setActiveWin(id);
  };

  const resetWorkspace = () => {
    setWindows([
      {
        id: "terminal",
        title: "Terminal.sh",
        x: 20,
        y: 30,
        open: true,
        max: false,
        content:
          "guest@leonardolandell:~ $ cat manifesto.md\n\n> A Unificação de Disciplinas.\n> Não acredito em separar engenharia de arte.",
      },
      {
        id: "editor",
        title: "Projetos.json",
        x: 140,
        y: 80,
        open: true,
        max: false,
        content:
          '{\n  "portfolios": 5,\n  "status": "online",\n  "latency_ SãoPaulo": "34ms",\n  "designer": "Leonardo Landell"\n}',
      },
      {
        id: "synth",
        title: "Oscilador.wav",
        x: 260,
        y: 150,
        open: true,
        max: false,
        content:
          "SINE WAVE SYNTH ACTIVE\nFrequência fundamental: 440Hz (A4)\nStatus: Aguardando interação...",
      },
    ]);
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between">
      <div
        className="bg-[#1C1A17] border border-[#111111]/15 rounded-2xl p-4 flex-1 relative overflow-hidden h-[340px]"
        id="os-workspace-grid"
      >
        {/* Workspace indicators */}
        <div className="absolute top-3 left-3 flex gap-1.5 items-center z-10 font-mono text-[8px] text-white/30 uppercase">
          <Terminal size={10} />
          <span>WORKSPACE_SANDBOX_STAGING_v1.0.4</span>
        </div>

        <button
          onClick={resetWorkspace}
          className="absolute top-2.5 right-3 font-mono text-[8px] text-white/50 border border-white/10 px-2.5 py-1 rounded bg-white/5 hover:bg-white/10 transition-colors z-10 uppercase cursor-pointer"
        >
          Resetar Workspace
        </button>

        {/* Windows rendering */}
        <div className="relative w-full h-full mt-6">
          {windows.map((win) => {
            if (!win.open) return null;
            const isFocused = activeWin === win.id;

            return (
              <motion.div
                key={win.id}
                drag
                dragMomentum={false}
                dragElastic={0.05}
                dragConstraints={{ left: 0, right: 480, top: 0, bottom: 200 }}
                onDragStart={() => focusWin(win.id)}
                className={`absolute bg-[#F6F4EF] border border-[#111111]/25 rounded-xl shadow-lg flex flex-col ${
                  win.max
                    ? "w-full h-full !top-0 !left-0 z-25"
                    : "w-[240px] z-10"
                } ${isFocused ? "z-30 ring-1 ring-[#FF6B4A]" : "opacity-90"}`}
                style={{
                  left: win.max ? 0 : win.x,
                  top: win.max ? 0 : win.y,
                }}
              >
                {/* Window header */}
                <div
                  className="px-3 py-2 border-b border-[#111111]/15 bg-white/40 flex items-center justify-between cursor-move"
                  onMouseDown={() => focusWin(win.id)}
                >
                  <span className="font-mono text-[9px] font-bold text-[#111111]/70">
                    {win.title}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => toggleWin(win.id, "max")}
                      className="w-2.5 h-2.5 rounded-full bg-amber-400 hover:scale-110 transition-transform cursor-pointer"
                    />
                    <button
                      onClick={() => toggleWin(win.id, "open")}
                      className="w-2.5 h-2.5 rounded-full bg-red-400 hover:scale-110 transition-transform cursor-pointer"
                    />
                  </div>
                </div>

                {/* Window content */}
                <div className="p-3 font-mono text-[9px] leading-relaxed text-[#111111]/80 whitespace-pre-wrap overflow-y-auto max-h-[140px]">
                  {win.content}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <div className="font-mono text-[9px] text-[#111111]/50 leading-relaxed bg-[#FAF9F5] border border-[#111111]/5 p-4 rounded-xl">
        <p className="font-bold text-[#FF6B4A] uppercase mb-1">
          PROTIP DE MOVIMENTO ESPACIAL:
        </p>
        <p>
          Você pode clicar e arrastar qualquer janela de staging mostrada na
          sandbox acima para testar o solucionador físico nativo do projeto
          (Framer Motion drag). Clique nas bolinhas para maximizar ou encerrar
          uma janela de staging.
        </p>
      </div>
    </div>
  );
}

// ==========================================
// D. MAISON NOIRE COMERCE WORKBOOK
// ==========================================
function MaisonNoireSimulation() {
  const [activeTab, setActiveTab] = useState<"aw" | "ss" | "classic">("aw");
  const [hoveredProduct, setHoveredProduct] = useState<string | null>(null);

  const lookbooks = {
    aw: [
      {
        id: "look1",
        label: "MANTEAU SCULPTÉ",
        price: "€2.450",
        color: "from-[#222222] to-[#121212]",
      },
      {
        id: "look2",
        label: "CHAUSSURE EN NOIR",
        price: "€890",
        color: "from-[#1a1a1a] to-[#0d0d0d]",
      },
    ],
    ss: [
      {
        id: "look3",
        label: "ROBE FLUIDE PLISSÉE",
        price: "€1.800",
        color: "from-[#3c3c3c] to-[#1a1a1a]",
      },
      {
        id: "look4",
        label: "VESTE DRAPÉE ACCENT",
        price: "€2.100",
        color: "from-[#2e2e2e] to-[#111111]",
      },
    ],
    classic: [
      {
        id: "look5",
        label: "TAILLEUR CRÉATEUR ORIGINAL",
        price: "€3.200",
        color: "from-[#111111] to-[#000000]",
      },
      {
        id: "look6",
        label: "SAC À MAIN ARCHIVE NOIR",
        price: "€1.650",
        color: "from-[#333333] to-[#151515]",
      },
    ],
  };

  return (
    <div className="space-y-6 flex-1 flex flex-col justify-between">
      <div className="flex justify-center border-b border-[#111111]/10 pb-3 gap-8">
        {(["aw", "ss", "classic"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`font-serif italic text-xs tracking-wider transition-all relative py-1 cursor-pointer ${
              activeTab === tab
                ? "text-[#111111] font-bold"
                : "text-[#111111]/40 hover:text-[#111111]/70"
            }`}
          >
            {tab === "aw" && "AUTUMN/WINTER COLLECTION"}
            {tab === "ss" && "SPRING/SUMMER RUNWAY"}
            {tab === "classic" && "HERITAGE ARCHIVES"}
            {activeTab === tab && (
              <motion.div
                layoutId="lookbookNav"
                className="absolute bottom-0 inset-x-0 h-[1.5px] bg-[#111111]"
              />
            )}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 items-center">
        {lookbooks[activeTab].map((look) => {
          const isHovered = hoveredProduct === look.id;
          return (
            <div
              key={look.id}
              onMouseEnter={() => setHoveredProduct(look.id)}
              onMouseLeave={() => setHoveredProduct(null)}
              className="bg-white border border-[#111111]/10 rounded-2xl p-4 flex flex-col justify-between h-[250px] relative overflow-hidden group cursor-pointer"
            >
              {/* Luxury visual card simulated */}
              <div
                className={`absolute inset-0 bg-gradient-to-b ${look.color} transition-all duration-700 ease-out flex flex-col justify-between p-6 ${
                  isHovered ? "scale-105 saturate-[1.1]" : "scale-100"
                }`}
              >
                {/* Micro mathematical noise pattern on top of black to look highly high fidelity */}
                <div className="absolute inset-0 opacity-15 mix-blend-overlay pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />

                <div className="flex justify-between items-start z-10 text-white/50 font-mono text-[8px]">
                  <span>MAISON NOIRE PARIS</span>
                  <span>{look.price}</span>
                </div>

                <div className="z-10 text-white mt-auto">
                  <h4 className="font-serif italic text-lg leading-tight">
                    {look.label}
                  </h4>
                  <p className="font-mono text-[8px] text-white/50 tracking-widest uppercase mt-1">
                    ÉDITION EXCLUSIVE LIMITÉE
                  </p>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-2 border-t border-white/10"
                      >
                        <p className="font-mono text-[8px] text-white/80 uppercase tracking-widest flex items-center gap-1.5">
                          <span>VER PRODUTO NO ACERVO</span>{" "}
                          <ExternalLink size={8} />
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// E. CUSTOM PROJECT DYNAMIC SIMULATION
// ==========================================
function CustomProjectSimulation({ project }: { project: Project }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeColor = project.color || "#5B5BFF";

  useEffect(() => {
    let animId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = canvas.parentElement?.clientWidth || 300);
    let h = (canvas.height = 180);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      color: string;
    }> = [];

    for (let i = 0; i < 45; i++) {
      particles.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 1.2,
        vy: (Math.random() - 0.5) * 1.2,
        r: 1.5 + Math.random() * 3.5,
        color: activeColor,
      });
    }

    // Mouse vectors
    let mx = w / 2;
    let my = h / 2;
    let clickActive = false;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };

    const handleMouseDown = () => {
      clickActive = true;
    };

    const handleMouseUp = () => {
      clickActive = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mousedown", handleMouseDown);
    canvas.addEventListener("mouseup", handleMouseUp);

    const draw = () => {
      ctx.fillStyle = "rgba(246, 244, 239, 0.45)";
      ctx.fillRect(0, 0, w, h);

      // Lines linking nearby particles
      ctx.strokeStyle = "rgba(17, 17, 17, 0.02)";
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dist = Math.hypot(
            particles[i].x - particles[j].x,
            particles[i].y - particles[j].y,
          );
          if (dist < 40) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      particles.forEach((p) => {
        // Gravitational click repulsion/attraction
        const dx = mx - p.x;
        const dby = my - p.y;
        const dist = Math.hypot(dx, dby) || 1;

        if (dist < 70) {
          const force = (70 - dist) / 70;
          const direction = clickActive ? 1.5 : -1.0; // Click pulls, hover repels
          p.vx += (dx / dist) * force * direction * 0.15;
          p.vy += (dby / dist) * force * direction * 0.15;
        }

        p.vx *= 0.95;
        p.vy *= 0.95;

        p.x += p.vx;
        p.y += p.vy;

        // Wrap
        if (p.x < 0) p.x = w;
        if (p.x > w) p.x = 0;
        if (p.y < 0) p.y = h;
        if (p.y > h) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.65;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      // Mouse outer halo
      ctx.beginPath();
      ctx.arc(mx, my, 70, 0, Math.PI * 2);
      ctx.strokeStyle = activeColor;
      ctx.globalAlpha = clickActive ? 0.25 : 0.08;
      ctx.lineWidth = clickActive ? 2 : 1;
      ctx.stroke();
      ctx.globalAlpha = 1.0;

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mousedown", handleMouseDown);
      canvas.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activeColor]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-1 items-center">
      {/* Cover image visual side */}
      <div className="md:col-span-5 bg-white border border-[#111111]/10 rounded-2xl p-4 flex flex-col justify-between h-[280px] relative overflow-hidden shadow-xs">
        {project.coverImage ? (
          <img
            src={project.coverImage}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 hover:scale-105"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="absolute inset-0 bg-[#111111]/5 flex flex-col items-center justify-center p-4">
            <span className="font-serif italic text-sm text-[#111111]/50 text-center">
              Nenhuma imagem de capa enviada.
            </span>
            <span className="font-mono text-[8px] text-[#111111]/30 uppercase text-center mt-2">
              Você pode fazer upload de uma imagem real usando o painel
              administrativo.
            </span>
          </div>
        )}
        <div className="absolute top-3 left-3 bg-black/60 text-white font-mono text-[8px] px-2 py-0.5 rounded uppercase">
          CAPA DO PROJETO
        </div>
      </div>

      {/* Interactive visual canvas side */}
      <div className="md:col-span-7 bg-white border border-[#111111]/15 rounded-2xl p-4 flex flex-col justify-between h-[280px] relative">
        <div className="font-mono text-[9px] text-[#111111]/40 uppercase tracking-widest mb-2 flex items-center justify-between">
          <span>Campo de Força Gravitacional</span>
          <span style={{ color: activeColor }} className="font-bold">
            Tema Ativo
          </span>
        </div>

        <div className="flex-1 border border-[#111111]/5 rounded-xl overflow-hidden bg-[#FAF9F5]/50 relative">
          <canvas ref={canvasRef} className="w-full h-full block" />
        </div>

        <div className="font-mono text-[8px] text-[#111111]/40 mt-3 uppercase tracking-wider leading-relaxed">
          Mova o mouse sobre a grade para repelir as partículas. Clique e segure
          para criar um campo de gravidade atrator no cursor utilizando a cor{" "}
          <span style={{ color: activeColor }} className="font-bold">
            {activeColor}
          </span>{" "}
          do seu projeto!
        </div>
      </div>
    </div>
  );
}
