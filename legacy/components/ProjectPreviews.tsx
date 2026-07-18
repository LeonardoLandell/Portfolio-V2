import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity,
  Shield,
  Users,
  Wind,
  Compass,
  Terminal,
  FileText,
  Move,
  Award,
  ExternalLink,
} from "lucide-react";

// ==========================================
// 1. CURAFLOW PREVIEW: Clinical Monitor
// ==========================================
export function CuraflowPreview() {
  const [pulse, setPulse] = useState(72);
  const [latency, setLatency] = useState(14);
  const [cacheHit, setCacheHit] = useState(99.4);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let animationId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = 160);

    let x = 0;
    const points: number[] = [];

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 400;
      height = canvas.height = 160;
    };
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.fillStyle = "rgba(246, 244, 239, 0.2)"; // Semi-transparent paper background for trail
      ctx.fillRect(0, 0, width, height);

      // Grid lines
      ctx.strokeStyle = "rgba(91, 91, 255, 0.05)";
      ctx.lineWidth = 1;
      for (let i = 0; i < width; i += 20) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, height);
        ctx.stroke();
      }
      for (let i = 0; i < height; i += 20) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(width, i);
        ctx.stroke();
      }

      // ECG wave algorithm
      ctx.beginPath();
      ctx.strokeStyle = "#5B5BFF";
      ctx.lineWidth = 2;

      x += 2;
      if (x > width) {
        x = 0;
        ctx.clearRect(0, 0, width, height);
      }

      // ECG signal generation
      let y = height / 2;
      const cycle = Math.floor(x / 4) % 30;

      if (cycle === 5)
        y -= 15; // P wave
      else if (cycle === 7) y += 5;
      else if (cycle === 9)
        y -= 45; // QRS peak
      else if (cycle === 11)
        y += 55; // QRS dip
      else if (cycle === 13) y -= 10;
      else if (cycle === 17) y -= 20; // T wave

      points.push(y);
      if (points.length > width / 2) {
        points.shift();
      }

      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const px = x - (points.length - i) * 2;
        if (i === 0) {
          ctx.moveTo(px, points[i]);
        } else {
          ctx.lineTo(px, points[i]);
        }
      }
      ctx.stroke();

      // Pulsing indicator light
      ctx.beginPath();
      ctx.arc(x, points[points.length - 1], 4, 0, Math.PI * 2);
      ctx.fillStyle = "#FF6B4A";
      ctx.fill();

      // Randomly fluctuation metrics to make them feel alive
      if (Math.random() > 0.95) {
        setPulse((p) =>
          Math.max(65, Math.min(85, p + (Math.random() > 0.5 ? 1 : -1))),
        );
        setLatency((l) =>
          Math.max(10, Math.min(18, l + (Math.random() > 0.5 ? 1 : -1))),
        );
        setCacheHit((c) =>
          Math.max(98.5, Math.min(100, c + (Math.random() > 0.5 ? 0.1 : -0.1))),
        );
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="w-full bg-[#F6F4EF] border border-[#111111]/10 rounded-2xl p-6 shadow-xs relative overflow-hidden flex flex-col justify-between h-[360px]">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#5B5BFF] animate-pulse" />
          <span className="font-mono text-[10px] tracking-wider uppercase text-[#111111]/60">
            CURAFLOW WORKSPACE ENG. v1.4
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#5B5BFF]/10 text-[#5B5BFF] font-mono text-[9px]">
          <Activity size={10} /> LIVE TELEMETRY
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center my-2">
        <canvas
          ref={canvasRef}
          className="w-full h-40 rounded-lg bg-[#FAF9F5] border border-[#111111]/5"
        />
      </div>

      <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#111111]/5">
        <div className="bg-[#FAF9F5] p-3 rounded-xl border border-[#111111]/5">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Heart Rate
          </p>
          <p className="font-serif text-2xl text-[#111111] leading-none mt-1">
            {pulse}{" "}
            <span className="text-xs font-sans text-[#111111]/60">BPM</span>
          </p>
        </div>
        <div className="bg-[#FAF9F5] p-3 rounded-xl border border-[#111111]/5">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Latency
          </p>
          <p className="font-serif text-2xl text-[#5B5BFF] leading-none mt-1">
            {latency}{" "}
            <span className="text-xs font-sans text-[#5B5BFF]/60">ms</span>
          </p>
        </div>
        <div className="bg-[#FAF9F5] p-3 rounded-xl border border-[#111111]/5">
          <p className="font-mono text-[9px] text-[#111111]/40 uppercase">
            Memory Cache
          </p>
          <p className="font-serif text-2xl text-[#FF6B4A] leading-none mt-1">
            {cacheHit.toFixed(1)}
            <span className="text-xs font-sans text-[#FF6B4A]/60">%</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. FORECAST OS PREVIEW: Climate Fluid Particle Field
// ==========================================
export function ForecastOSPreview() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [simulationSpeed, setSimulationSpeed] = useState(1.0);

  useEffect(() => {
    let animationId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = 240);

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      color: string;
      size: number;
      life: number;
    }> = [];

    const colors = ["#00D4FF", "#5B5BFF", "#FF6B4A"];

    // Initialize particles
    const maxParticles = 200;
    for (let i = 0; i < maxParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.5,
        vy: (Math.random() - 0.5) * 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 1 + Math.random() * 2,
        life: Math.random() * 100,
      });
    }

    // Mouse interactive forces
    const mouse = { x: -1000, y: -1000, active: false };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 400;
      height = canvas.height = 240;
    };
    window.addEventListener("resize", handleResize);

    const draw = () => {
      ctx.fillStyle = "rgba(246, 244, 239, 0.15)"; // Soft trails
      ctx.fillRect(0, 0, width, height);

      // Draw vector field arrows in background
      ctx.strokeStyle = "rgba(0, 212, 255, 0.04)";
      ctx.lineWidth = 1;
      const spacing = 30;
      for (let x = spacing / 2; x < width; x += spacing) {
        for (let y = spacing / 2; y < height; y += spacing) {
          const angle = Math.sin(x * 0.01 + y * 0.01) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + Math.cos(angle) * 8, y + Math.sin(angle) * 8);
          ctx.stroke();
        }
      }

      // Draw and solve fluid particles
      particles.forEach((p) => {
        // Base flow field math
        const angle =
          Math.sin(p.x * 0.005) * Math.cos(p.y * 0.005) * Math.PI * 4;
        p.vx += Math.cos(angle) * 0.03 * simulationSpeed;
        p.vy += Math.sin(angle) * 0.03 * simulationSpeed;

        // Attraction to cursor
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            const force = (120 - dist) * 0.0005;
            p.vx += dx * force;
            p.vy += dy * force;
          }
        }

        // Limit velocity
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const maxSpeed = 3;
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }

        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.2;

        // Wrap boundaries
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Reset dead particles
        if (p.life <= 0) {
          p.x = Math.random() * width;
          p.y = Math.random() * height;
          p.vx = (Math.random() - 0.5) * 1.5;
          p.vy = (Math.random() - 0.5) * 1.5;
          p.life = 50 + Math.random() * 50;
        }

        // Draw particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life / 100;
        ctx.fill();
        ctx.globalAlpha = 1.0;
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [simulationSpeed]);

  return (
    <div
      ref={containerRef}
      className="w-full bg-[#F6F4EF] border border-[#111111]/10 rounded-2xl p-6 shadow-xs relative overflow-hidden flex flex-col justify-between h-[360px]"
    >
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <Wind size={14} className="text-[#00D4FF]" />
          <span className="font-mono text-[10px] tracking-wider uppercase text-[#111111]/60">
            FORECAST OS // SHADER CORE v4.0
          </span>
        </div>
        <div className="text-[10px] font-mono text-[#00D4FF] bg-[#00D4FF]/10 px-2 py-0.5 rounded-full">
          60.0 FPS
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-center relative cursor-crosshair">
        <canvas
          ref={canvasRef}
          className="w-full h-44 rounded-lg bg-[#FAF9F5] border border-[#111111]/5"
        />
        <div className="absolute bottom-2 left-2 bg-[#111111]/85 backdrop-blur-xs text-[#FAF9F5] p-2 rounded-lg text-[9px] font-mono pointer-events-none border border-white/5">
          <p>SIMULATION STATE: ACTIVE</p>
          <p>PARTICLES: 200 VECTOR GPGPU</p>
          <p>INTERACTION: MOUSE FORCE FIELD</p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-[#111111]/5">
        <div className="flex items-center gap-2">
          <span className="text-[9px] font-mono text-[#111111]/40 uppercase">
            Vector Velocity:
          </span>
          <div className="flex gap-1">
            {[0.5, 1.0, 2.0].map((speed) => (
              <button
                key={speed}
                onClick={() => setSimulationSpeed(speed)}
                className={`px-2 py-1 rounded text-[9px] font-mono transition-all ${
                  simulationSpeed === speed
                    ? "bg-[#00D4FF] text-[#111111]"
                    : "bg-[#FAF9F5] border border-[#111111]/10 hover:bg-[#FAF9F5]/80"
                }`}
              >
                {speed.toFixed(1)}x
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-1 text-[10px] text-[#111111]/60">
          <Compass
            size={11}
            className="animate-spin"
            style={{ animationDuration: "12s" }}
          />
          <span className="font-mono text-[9px]">GPGPU GRID MATH</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. PROJECT OS PREVIEW: Draggable Physics Workspace
// ==========================================
interface DragWidget {
  id: string;
  title: string;
  x: number;
  y: number;
  color: string;
  icon: any;
  content: string;
}

export function ProjectOSPreview() {
  const [widgets, setWidgets] = useState<DragWidget[]>([
    {
      id: "terminal",
      title: "core.sh",
      x: 10,
      y: 15,
      color: "#FF6B4A",
      icon: Terminal,
      content: "$ p_os init\nloading spring.rs...\nsys ok.",
    },
    {
      id: "index",
      title: "notes.txt",
      x: 160,
      y: 60,
      color: "#5B5BFF",
      icon: FileText,
      content: "design as a physical, fluid landscape.",
    },
    {
      id: "vector",
      title: "system.env",
      x: 80,
      y: 120,
      color: "#00D4FF",
      icon: Move,
      content: "mass: 1.0\nfriction: 0.1",
    },
  ]);

  const [activeDragId, setActiveDragId] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragOffset = useRef({ x: 0, y: 0 });

  const handleDragStart = (id: string, e: React.MouseEvent<HTMLDivElement>) => {
    setActiveDragId(id);
    const widget = widgets.find((w) => w.id === id);
    if (!widget || !containerRef.current) return;

    const containerRect = containerRef.current.getBoundingClientRect();
    const cursorX = e.clientX - containerRect.left;
    const cursorY = e.clientY - containerRect.top;

    dragOffset.current = {
      x: cursorX - widget.x,
      y: cursorY - widget.y,
    };

    e.preventDefault();
  };

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!activeDragId || !containerRef.current) return;

      const containerRect = containerRef.current.getBoundingClientRect();
      const cursorX = e.clientX - containerRect.left;
      const cursorY = e.clientY - containerRect.top;

      let newX = cursorX - dragOffset.current.x;
      let newY = cursorY - dragOffset.current.y;

      // Constrain inside bounds
      const containerW = containerRef.current.clientWidth;
      const containerH = containerRef.current.clientHeight;

      newX = Math.max(5, Math.min(containerW - 135, newX));
      newY = Math.max(5, Math.min(containerH - 95, newY));

      setWidgets((prev) =>
        prev.map((w) =>
          w.id === activeDragId ? { ...w, x: newX, y: newY } : w,
        ),
      );
    };

    const handleMouseUp = () => {
      setActiveDragId(null);
    };

    if (activeDragId) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [activeDragId]);

  return (
    <div className="w-full bg-[#F6F4EF] border border-[#111111]/10 rounded-2xl p-6 shadow-xs relative overflow-hidden flex flex-col justify-between h-[360px]">
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-[#FF6B4A]" />
          <span className="font-mono text-[10px] tracking-wider uppercase text-[#111111]/60">
            PROJECT OS SPA-HCI CANVAS
          </span>
        </div>
        <span className="font-mono text-[9px] text-[#111111]/40 uppercase">
          [ Draggable Elements ]
        </span>
      </div>

      {/* Physics workspace container */}
      <div
        ref={containerRef}
        className="flex-1 relative bg-[#FAF9F5] rounded-xl border border-[#111111]/5 overflow-hidden min-h-[220px]"
      >
        {widgets.map((widget) => {
          const Icon = widget.icon;
          const isDragging = activeDragId === widget.id;
          return (
            <div
              key={widget.id}
              style={{
                transform: `translate3d(${widget.x}px, ${widget.y}px, 0px)`,
                zIndex: isDragging ? 50 : 10,
              }}
              className={`absolute w-[125px] h-[85px] rounded-lg border border-[#111111]/15 bg-[#F6F4EF] shadow-md transition-shadow cursor-grab active:cursor-grabbing flex flex-col justify-between select-none p-2 ${
                isDragging ? "shadow-lg scale-102 border-[#FF6B4A]" : ""
              }`}
              onMouseDown={(e) => handleDragStart(widget.id, e)}
            >
              <div className="flex justify-between items-center border-b border-[#111111]/5 pb-1">
                <div className="flex items-center gap-1">
                  <Icon size={10} style={{ color: widget.color }} />
                  <span className="font-mono text-[8px] font-semibold text-[#111111]/70 truncate max-w-[70px]">
                    {widget.title}
                  </span>
                </div>
                <div className="flex gap-0.5">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#111111]/15" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#111111]/15" />
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center my-1">
                <pre className="font-mono text-[7.5px] leading-tight text-[#111111]/80 whitespace-pre-line">
                  {widget.content}
                </pre>
              </div>
              <div className="flex justify-between items-center pt-1 text-[6.5px] font-mono text-[#111111]/40 border-t border-[#111111]/3">
                <span>SPRING COMPUTE</span>
                <span>M=1.0</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-between items-center pt-3 border-t border-[#111111]/5">
        <span className="text-[9px] font-mono text-[#111111]/40 uppercase">
          SPRING INTEGRATOR MODE: ACTIVE
        </span>
        <div className="flex items-center gap-1">
          <span className="font-mono text-[9px] text-[#111111]/60">
            DRAG & FLICK WINDOWS
          </span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. MAISON NOIRE PREVIEW: High-Fashion Luxury Reveal
// ==========================================
export function MaisonNoirePreview() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const images = [
    {
      title: "COLLECTION NOIRE",
      subtitle: "Winter / Spring 2026",
      theme: "Monolithic structure meets lightweight woven wool.",
      gradient: "from-[#1a1a1a] to-[#2b2b2b]",
      tag: "LOOK 01",
    },
    {
      title: "AVANT-GARDE COUTURE",
      subtitle: "Edition Limitée",
      theme: "Tactile textures sculpted in absolute midnight black.",
      gradient: "from-[#222222] to-[#121212]",
      tag: "LOOK 02",
    },
  ];

  return (
    <div className="w-full bg-[#F6F4EF] border border-[#111111]/10 rounded-2xl p-6 shadow-xs relative overflow-hidden flex flex-col justify-between h-[360px]">
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <span className="font-serif text-[11px] italic tracking-wider text-[#111111]/70">
            MAISON NOIRE — ARCHIVE IMAGES
          </span>
        </div>
        <span className="font-mono text-[9px] bg-[#111111] text-[#FAF9F5] px-2 py-0.5 rounded">
          COUTURE EDITORIAL
        </span>
      </div>

      <div className="flex-1 grid grid-cols-2 gap-4">
        {images.map((img, index) => {
          const isHovered = hoveredIndex === index;
          return (
            <div
              key={index}
              className="relative rounded-xl overflow-hidden border border-[#111111]/10 group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Luxury aesthetic abstract placeholder instead of static file */}
              <div
                className={`absolute inset-0 bg-gradient-to-b ${img.gradient} transition-all duration-700 ease-out flex flex-col justify-between p-4 ${
                  isHovered ? "scale-105 saturate-[1.2]" : "scale-100"
                }`}
              >
                {/* Mathematical noise waves simulation */}
                <div className="absolute inset-0 opacity-10 mix-blend-overlay pointer-events-none bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-[#5B5BFF] to-transparent bg-size-200" />

                <div className="flex justify-between items-start z-10">
                  <span className="font-mono text-[8px] text-[#FAF9F5]/60 tracking-widest">
                    {img.tag}
                  </span>
                  <Award size={12} className="text-[#FAF9F5]/40" />
                </div>

                <div className="z-10 mt-auto">
                  <h4 className="font-serif italic text-sm text-[#FAF9F5] leading-tight transition-all duration-300">
                    {img.title}
                  </h4>
                  <p className="font-sans text-[8px] text-[#FAF9F5]/70 mt-1 uppercase tracking-wider font-medium">
                    {img.subtitle}
                  </p>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-2 pt-2 border-t border-[#FAF9F5]/10"
                      >
                        <p className="text-[8px] text-[#FAF9F5]/80 leading-normal">
                          {img.theme}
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

      <div className="flex justify-between items-center pt-3 mt-2 border-t border-[#111111]/5">
        <span className="text-[9px] font-mono text-[#111111]/40 uppercase">
          HOVER OVER SAMPLES TO DISTORT
        </span>
        <div className="flex items-center gap-1 text-[9px] font-mono text-[#111111]/60">
          <span>GLSL GRID SHADERS</span>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 5. CUSTOM PROJECT PREVIEW (Dynamic Fallback & Interactive Canvas Cover Image)
// ==========================================
export function CustomProjectPreview({
  title,
  category,
  coverImage,
  color,
}: {
  title: string;
  category: string;
  coverImage?: string;
  color?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const activeColor = color || "#5B5BFF";

  useEffect(() => {
    let animationId: number;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = canvas.parentElement?.clientWidth || 400);
    let height = (canvas.height = 240);

    const handleResize = () => {
      width = canvas.width = canvas.parentElement?.clientWidth || 400;
      height = canvas.height = 240;
    };
    window.addEventListener("resize", handleResize);

    // Mouse coordinates relative to canvas
    const mouse = {
      x: width / 2,
      y: height / 2,
      tx: width / 2,
      ty: height / 2,
    };
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = e.clientX - rect.left;
      mouse.ty = e.clientY - rect.top;
    };
    canvas.addEventListener("mousemove", handleMouseMove);

    let time = 0;
    const particles: Array<{
      x: number;
      y: number;
      speed: number;
      angle: number;
      r: number;
    }> = [];
    for (let i = 0; i < 40; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        speed: 0.5 + Math.random() * 1.0,
        angle: Math.random() * Math.PI * 2,
        r: 1 + Math.random() * 3,
      });
    }

    const draw = () => {
      time += 0.02;
      mouse.x += (mouse.tx - mouse.x) * 0.1;
      mouse.y += (mouse.ty - mouse.y) * 0.1;

      ctx.clearRect(0, 0, width, height);

      // If we don't have a cover image, let's draw an elegant generative particle web using the custom accent color!
      if (!coverImage) {
        ctx.fillStyle = "rgba(246, 244, 239, 0.5)";
        ctx.fillRect(0, 0, width, height);

        // Draw elegant grid lines
        ctx.strokeStyle = "rgba(17, 17, 17, 0.03)";
        ctx.lineWidth = 1;
        const size = 20;
        for (let x = 0; x < width; x += size) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, height);
          ctx.stroke();
        }
        for (let y = 0; y < height; y += size) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(width, y);
          ctx.stroke();
        }

        // Draw elegant mathematical orbit circles
        ctx.strokeStyle = activeColor;
        ctx.globalAlpha = 0.08;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 60 + Math.sin(time) * 10, 0, Math.PI * 2);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(
          mouse.x,
          mouse.y,
          100 + Math.cos(time * 0.7) * 15,
          0,
          Math.PI * 2,
        );
        ctx.stroke();

        // Particles
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = activeColor;
        particles.forEach((p) => {
          p.angle += 0.01;
          p.x += Math.cos(p.angle) * p.speed;
          p.y += Math.sin(p.angle) * p.speed;

          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;

          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.globalAlpha = 1.0;
      } else {
        // Overlay interactive elements over the cover image
        ctx.strokeStyle = activeColor;
        ctx.lineWidth = 2;
        ctx.globalAlpha = isHovered ? 0.35 : 0.1;

        // Draw crosshairs at mouse position
        ctx.beginPath();
        ctx.moveTo(mouse.x - 15, mouse.y);
        ctx.lineTo(mouse.x + 15, mouse.y);
        ctx.moveTo(mouse.x, mouse.y - 15);
        ctx.lineTo(mouse.x, mouse.y + 15);
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1.0;
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", handleResize);
      canvas.removeEventListener("mousemove", handleMouseMove);
    };
  }, [coverImage, activeColor, isHovered]);

  return (
    <div
      className="w-full bg-[#FAF9F5] border border-[#111111]/10 rounded-2xl p-6 shadow-xs relative overflow-hidden flex flex-col justify-between h-[360px]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex justify-between items-center mb-3 z-10">
        <div className="flex items-center gap-2">
          <div
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: activeColor }}
          />
          <span className="font-mono text-[10px] tracking-wider uppercase text-[#111111]/60">
            {category || "CUSTOM INTERACTION v1.0"}
          </span>
        </div>
        <span className="font-mono text-[9px] bg-[#111111] text-[#FAF9F5] px-2 py-0.5 rounded">
          AUTORAL
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-center relative rounded-lg overflow-hidden border border-[#111111]/5 bg-[#FAF9F5]">
        {coverImage && (
          <img
            src={coverImage}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out"
            style={{
              transform: isHovered ? "scale(1.08)" : "scale(1.0)",
            }}
            referrerPolicy="no-referrer"
          />
        )}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none mix-blend-difference"
        />
      </div>

      <div className="flex justify-between items-center pt-3 mt-2 border-t border-[#111111]/5 z-10">
        <span className="text-[9px] font-mono text-[#111111]/40 uppercase">
          {coverImage
            ? "INTERACTIVE IMAGE REVEAL"
            : "DYNAMIC PARTICLE CANVAS GENERATOR"}
        </span>
        <div className="flex items-center gap-1 text-[9px] font-mono text-[#111111]/60">
          <span style={{ color: activeColor }}>CUSTOM PREVIEW ACTIVE</span>
        </div>
      </div>
    </div>
  );
}
