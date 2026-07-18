import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Upload,
  Trash2,
  Sliders,
  AlertTriangle,
  Plus,
  Check,
  Lock,
  Unlock,
  KeyRound,
  Eye,
  EyeOff,
} from "lucide-react";
import { Project } from "../types";

interface ProjectManagerDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  projectList: Project[];
  onAddProject: (project: Project) => void;
  onDeleteProject: (id: string) => void;
  onResetPortfolio: () => void;
}

const PRESET_COLORS = [
  "#5B5BFF", // Classic brand blue
  "#FF6B4A", // Coral/Orange
  "#00D4FF", // Neon Cyan
  "#111111", // Deep Charcoal
  "#EC4899", // Magenta/Pink
  "#10B981", // Emerald Green
  "#F59E0B", // Amber Gold
];

export default function ProjectManagerDrawer({
  isOpen,
  onClose,
  projectList,
  onAddProject,
  onDeleteProject,
  onResetPortfolio,
}: ProjectManagerDrawerProps) {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem("leonardo_admin_auth") === "true";
    } catch {
      return false;
    }
  });
  const [passwordInput, setPasswordInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Main form fields
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [year, setYear] = useState("2026");
  const [tags, setTags] = useState("");
  const [desc, setDesc] = useState("");
  const [color, setColor] = useState("#5B5BFF");
  const [coverImage, setCoverImage] = useState<string | undefined>(undefined);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sub-case study details (advanced section collapsible)
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [heroText, setHeroText] = useState("");
  const [overview, setOverview] = useState("");
  const [role, setRole] = useState("Lead Product Designer & Engineer");
  const [challenge, setChallenge] = useState("");
  const [solution, setSolution] = useState("");

  // Auth handlers
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPass = passwordInput.trim().toLowerCase();
    setIsAuthenticating(true);
    setAuthError(false);

    setTimeout(() => {
      if (cleanPass === "leonardo2026" || cleanPass === "admin") {
        setIsAuthenticated(true);
        try {
          localStorage.setItem("leonardo_admin_auth", "true");
        } catch (e) {
          console.error(e);
        }
        setPasswordInput("");
      } else {
        setAuthError(true);
        // Clear error after some time
        setTimeout(() => setAuthError(false), 2000);
      }
      setIsAuthenticating(false);
    }, 400);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    try {
      localStorage.setItem("leonardo_admin_auth", "false");
    } catch (e) {
      console.error(e);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas arquivos de imagem.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result && typeof e.target.result === "string") {
        setCoverImage(e.target.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !category.trim() || !desc.trim()) {
      alert("Por favor, preencha o Título, Categoria e Descrição Curta.");
      return;
    }

    const customId = `project-custom-${Date.now()}`;
    const tagsArray = tags
      ? tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean)
      : ["Autoral", "Front-End", "Design"];

    const customProject: Project = {
      id: customId,
      title: title.trim(),
      category: category.trim(),
      description: desc.trim(),
      tags: tagsArray,
      year: year.trim() || "2026",
      color: color,
      accentColor: `${color}15`,
      coverImage: coverImage,
      caseContent: {
        heroText:
          heroText.trim() ||
          `Ideando o ecossistema reativo de ${title.trim()} para o ambiente web contemporâneo.`,
        overview:
          overview.trim() ||
          `O projeto ${title.trim()} redefine os padrões de usabilidade em soluções de ${category.trim().toLowerCase()}. Focado em design editorial e código limpo.`,
        role: role.trim() || "Lead Product Designer & Developer",
        challenge:
          challenge.trim() ||
          `O maior obstáculo foi consolidar dados volumosos de ${title.trim()} em um painel interativo minimalista que mantenha performance de 60fps constante.`,
        solution:
          solution.trim() ||
          `Adotamos renderizações em canvas e animações por hardware, combinando tipografia elegante com controle absoluto de espaçamento e transições de tela.`,
        technologies: tagsArray,
        metrics: [
          "Latência visual < 80ms",
          "Componentes reativos auto-contidos",
          "Fidelidade visual editorial pixel-perfect",
        ],
      },
    };

    onAddProject(customProject);

    // Reset states
    setTitle("");
    setCategory("");
    setYear("2026");
    setTags("");
    setDesc("");
    setColor("#5B5BFF");
    setCoverImage(undefined);
    setHeroText("");
    setOverview("");
    setRole("Lead Product Designer & Engineer");
    setChallenge("");
    setSolution("");
    setShowAdvanced(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Blur Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#111111]/30 backdrop-blur-xs z-50 cursor-pointer"
            id="admin-drawer-backdrop"
          />

          {/* Drawer Canvas Container */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full max-w-lg bg-[#F6F4EF] border-l border-[#111111]/15 z-50 flex flex-col shadow-2xl overflow-hidden"
            id="admin-drawer-container"
          >
            {/* Header */}
            <div className="p-6 border-b border-[#111111]/15 flex items-center justify-between bg-white/40 backdrop-blur-md">
              <div>
                <div className="flex items-center gap-2">
                  <Sliders size={14} className="text-[#5B5BFF]" />
                  <span className="font-mono text-[9px] font-bold text-[#5B5BFF] tracking-widest uppercase">
                    MODO ADMINISTRADOR INTERNO
                  </span>
                </div>
                <h2 className="font-serif italic text-2xl text-[#111111] mt-1">
                  Gerenciador de Projetos
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {isAuthenticated && (
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-red-500/10 bg-red-500/5 hover:bg-red-500/10 text-red-500 hover:text-red-600 font-mono text-[9px] font-bold tracking-wider transition-all cursor-pointer uppercase"
                    title="Bloquear painel"
                  >
                    <Lock size={10} />
                    <span>Bloquear</span>
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="w-10 h-10 rounded-full bg-[#111111]/5 hover:bg-[#111111]/10 flex items-center justify-center text-[#111111] transition-all cursor-pointer"
                  aria-label="Fechar painel"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Scrollable Form Body / Lock Screen */}
            {!isAuthenticated ? (
              <div className="flex-1 overflow-y-auto p-6 flex flex-col justify-between bg-[#F6F4EF]">
                <div className="flex-1 flex flex-col justify-center items-center py-8">
                  {/* Lock Screen Illustration */}
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: "spring", delay: 0.1 }}
                    className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 relative ${
                      authError
                        ? "bg-red-500/10 text-red-500 ring-4 ring-red-500/5"
                        : "bg-[#5B5BFF]/10 text-[#5B5BFF] ring-4 ring-[#5B5BFF]/5"
                    }`}
                  >
                    <AnimatePresence mode="wait">
                      {isAuthenticating ? (
                        <motion.div
                          key="loader"
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 1.2,
                            ease: "linear",
                          }}
                          className="w-5 h-5 border-2 border-current border-t-transparent rounded-full"
                        />
                      ) : authError ? (
                        <motion.div
                          key="error"
                          initial={{ x: -10 }}
                          animate={{ x: [0, -6, 6, -6, 6, 0] }}
                          transition={{ duration: 0.4 }}
                        >
                          <Lock size={22} />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="lock"
                          initial={{ y: -2 }}
                          animate={{ y: 0 }}
                        >
                          <Lock size={22} />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <h3 className="font-serif italic text-xl text-[#111111] text-center">
                    Acesso Restrito
                  </h3>
                  <p className="font-sans text-xs text-[#111111]/60 text-center max-w-xs mt-2 leading-relaxed">
                    Insira a chave de segurança para validar privilégios e
                    habilitar edições do portfólio autoral.
                  </p>

                  <form
                    onSubmit={handleAuthSubmit}
                    className="w-full max-w-xs mt-8 space-y-4"
                  >
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={passwordInput}
                        onChange={(e) => setPasswordInput(e.target.value)}
                        placeholder="Chave de acesso"
                        disabled={isAuthenticating}
                        className={`w-full bg-white border rounded-xl pl-4 pr-11 py-3 text-sm font-mono tracking-widest text-[#111111] focus:outline-none focus:ring-2 transition-all ${
                          authError
                            ? "border-red-500 focus:ring-red-500/20 text-red-600 animate-pulse"
                            : "border-[#111111]/10 focus:border-[#5B5BFF] focus:ring-[#5B5BFF]/20"
                        }`}
                        id="admin-password-input"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#111111]/40 hover:text-[#111111]/60 p-1 rounded-md"
                        tabIndex={-1}
                      >
                        {showPassword ? (
                          <EyeOff size={15} />
                        ) : (
                          <Eye size={15} />
                        )}
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isAuthenticating || !passwordInput.trim()}
                      className={`w-full py-3.5 px-4 rounded-xl font-mono text-[10px] font-bold tracking-widest transition-all flex items-center justify-center gap-2 uppercase shadow-xs cursor-pointer ${
                        !passwordInput.trim()
                          ? "bg-[#111111]/5 text-[#111111]/30 cursor-not-allowed"
                          : "bg-[#111111] hover:bg-[#5B5BFF] text-white"
                      }`}
                    >
                      <KeyRound size={12} />
                      <span>
                        {isAuthenticating
                          ? "Autenticando..."
                          : "Desbloquear Painel"}
                      </span>
                    </button>
                  </form>

                  {authError && (
                    <motion.p
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 font-mono text-[9px] mt-3 font-bold uppercase tracking-wider"
                    >
                      Chave inválida. Tente novamente.
                    </motion.p>
                  )}
                </div>

                {/* Secure helpful tips segment */}
                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 flex items-start gap-3 mt-6">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Unlock size={10} />
                  </div>
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-emerald-600 font-bold uppercase tracking-wider block">
                      Guia de Verificação Ativa
                    </span>
                    <p className="font-sans text-[11px] text-[#111111]/70 leading-relaxed">
                      Para fins de demonstração, digite a senha padrão{" "}
                      <code className="font-mono bg-[#111111]/5 px-1.5 py-0.5 rounded text-[#111111] font-bold">
                        leonardo2026
                      </code>{" "}
                      ou{" "}
                      <code className="font-mono bg-[#111111]/5 px-1.5 py-0.5 rounded text-[#111111] font-bold">
                        admin
                      </code>{" "}
                      para obter autorização imediata de gravação no
                      localStorage.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Form to add a project */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-mono text-[10px] text-[#111111]/40 uppercase tracking-wider mb-4 border-b border-[#111111]/5 pb-1">
                      CRIAR NOVO PROJETO IMEDIATAMENTE
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium">
                          Título do Trabalho *
                        </label>
                        <input
                          type="text"
                          required
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="Ex: Curaflow, Horizon OS..."
                          className="w-full bg-white border border-[#111111]/10 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#5B5BFF]"
                        />
                      </div>

                      <div className="space-y-1">
                        <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium">
                          Ano *
                        </label>
                        <input
                          type="text"
                          required
                          value={year}
                          onChange={(e) => setYear(e.target.value)}
                          placeholder="Ex: 2026, 2025"
                          className="w-full bg-white border border-[#111111]/10 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#5B5BFF]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium">
                      Categoria do Produto *
                    </label>
                    <input
                      type="text"
                      required
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      placeholder="Ex: Product Design & Front-End Engineering"
                      className="w-full bg-white border border-[#111111]/10 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#5B5BFF]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium">
                      Tags Tecnológicas (Separadas por vírgula)
                    </label>
                    <input
                      type="text"
                      value={tags}
                      onChange={(e) => setTags(e.target.value)}
                      placeholder="Ex: React, TypeScript, WebGL, UX/UI"
                      className="w-full bg-white border border-[#111111]/10 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#5B5BFF]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium">
                      Descrição Curta (Resumo de impacto) *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={desc}
                      onChange={(e) => setDesc(e.target.value)}
                      placeholder="Uma pequena frase que descreve a alma e inovação por trás da aplicação..."
                      className="w-full bg-white border border-[#111111]/10 rounded-xl px-4 py-2.5 text-xs text-[#111111] focus:outline-none focus:border-[#5B5BFF] resize-none"
                    />
                  </div>

                  {/* Cover Image Upload Block */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium block">
                      Imagem de Capa (Upload interativo via clique ou arraste)
                    </label>

                    <div
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                      onClick={triggerFileInput}
                      className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[140px] bg-white ${
                        dragOver
                          ? "border-[#5B5BFF] bg-[#5B5BFF]/5 scale-[0.99]"
                          : "border-[#111111]/15 hover:border-[#111111]/30 hover:bg-[#111111]/5"
                      }`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />

                      {coverImage ? (
                        <div className="relative w-full max-h-[120px] rounded-lg overflow-hidden flex flex-col items-center">
                          <img
                            src={coverImage}
                            alt="Cover upload preview"
                            className="max-h-[100px] object-contain rounded-md"
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCoverImage(undefined);
                            }}
                            className="mt-1.5 font-mono text-[9px] text-red-500 hover:underline uppercase font-bold"
                          >
                            Remover Imagem
                          </button>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <div className="mx-auto w-10 h-10 rounded-full bg-[#111111]/5 flex items-center justify-center text-[#111111]/40">
                            <Upload size={16} />
                          </div>
                          <div>
                            <p className="font-sans text-xs text-[#111111] font-semibold">
                              Arraste uma imagem ou clique para selecionar
                            </p>
                            <p className="font-mono text-[9px] text-[#111111]/40 mt-1">
                              PNG, JPG, WEBP de alta qualidade (Será codificada
                              localmente em Base64)
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Color Selector */}
                  <div className="space-y-2">
                    <label className="font-mono text-[9px] text-[#111111]/60 uppercase font-medium block">
                      Cor Tema de Destaque
                    </label>
                    <div className="flex flex-wrap gap-2.5 items-center">
                      {PRESET_COLORS.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setColor(c)}
                          className="w-7 h-7 rounded-full flex items-center justify-center border border-[#111111]/10 transition-transform hover:scale-110 shadow-xs cursor-pointer"
                          style={{ backgroundColor: c }}
                        >
                          {color === c && (
                            <Check
                              size={12}
                              className={
                                c === "#FAF9F5" || c === "#FAF6F0"
                                  ? "text-[#111111]"
                                  : "text-white"
                              }
                            />
                          )}
                        </button>
                      ))}

                      <div className="flex items-center gap-1.5 ml-2">
                        <span className="font-mono text-[9px] text-[#111111]/40 uppercase">
                          Custom:
                        </span>
                        <input
                          type="color"
                          value={color}
                          onChange={(e) => setColor(e.target.value)}
                          className="w-7 h-7 rounded-md p-0.5 bg-white border border-[#111111]/10 cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Advanced Case Study Segment */}
                  <div className="border-t border-[#111111]/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="flex items-center justify-between w-full font-mono text-[10px] text-[#111111]/60 uppercase font-bold tracking-wider hover:text-[#5B5BFF] cursor-pointer"
                    >
                      <span>
                        {showAdvanced
                          ? "Ocultar Detalhes do Case"
                          : "Expandir Detalhes do Case (Altamente Recomendado)"}
                      </span>
                      <span>{showAdvanced ? "-" : "+"}</span>
                    </button>

                    {showAdvanced && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="space-y-4 mt-4 bg-[#111111]/5 p-4 rounded-xl border border-[#111111]/5"
                      >
                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-[#111111]/50 uppercase block">
                            Frase do Banner de Entrada
                          </label>
                          <input
                            type="text"
                            value={heroText}
                            onChange={(e) => setHeroText(e.target.value)}
                            placeholder="Ex: Redefinindo o design editorial..."
                            className="w-full bg-white border border-[#111111]/10 rounded-lg px-3 py-2 text-xs text-[#111111] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-[#111111]/50 uppercase block">
                            Visão Geral (Overview)
                          </label>
                          <textarea
                            rows={2}
                            value={overview}
                            onChange={(e) => setOverview(e.target.value)}
                            placeholder="Visão geral do produto e seu mercado..."
                            className="w-full bg-white border border-[#111111]/10 rounded-lg px-3 py-2 text-xs text-[#111111] focus:outline-none resize-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-[#111111]/50 uppercase block">
                            Seu Cargo / Função
                          </label>
                          <input
                            type="text"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            placeholder="Ex: Lead Product Designer & Developer"
                            className="w-full bg-white border border-[#111111]/10 rounded-lg px-3 py-2 text-xs text-[#111111] focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-[#111111]/50 uppercase block">
                            O Desafio Técnico
                          </label>
                          <textarea
                            rows={2}
                            value={challenge}
                            onChange={(e) => setChallenge(e.target.value)}
                            placeholder="Qual o principal problema de usabilidade ou engenharia?"
                            className="w-full bg-white border border-[#111111]/10 rounded-lg px-3 py-2 text-xs text-[#111111] focus:outline-none resize-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="font-mono text-[9px] text-[#111111]/50 uppercase block">
                            A Solução Adotada
                          </label>
                          <textarea
                            rows={2}
                            value={solution}
                            onChange={(e) => setSolution(e.target.value)}
                            placeholder="Como você solucionou com engenharia, código e design?"
                            className="w-full bg-white border border-[#111111]/10 rounded-lg px-3 py-2 text-xs text-[#111111] focus:outline-none resize-none"
                          />
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full bg-[#111111] hover:bg-[#5B5BFF] text-white py-3.5 px-4 rounded-xl font-mono text-[11px] font-bold tracking-widest transition-colors flex items-center justify-center gap-1.5 shadow-md uppercase cursor-pointer"
                  >
                    <Plus size={14} />
                    <span>Publicar Projeto no Portfólio</span>
                  </button>
                </form>

                {/* Reset/Exclusions segment */}
                <div className="border-t border-[#111111]/10 pt-6 mt-8 space-y-4">
                  <h3 className="font-mono text-[10px] text-[#111111]/40 uppercase tracking-wider border-b border-[#111111]/5 pb-1">
                    MEUS TRABALHOS DE HOJE
                  </h3>

                  <div className="space-y-2">
                    {projectList.map((p, idx) => {
                      const isCustom = p.id.startsWith("project-custom-");
                      return (
                        <div
                          key={p.id}
                          className="bg-white border border-[#111111]/5 rounded-xl p-3 flex items-center justify-between shadow-xs"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div
                              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: p.color }}
                            />
                            <div className="min-w-0">
                              <h4 className="font-sans text-xs font-semibold text-[#111111] truncate">
                                {p.title}
                              </h4>
                              <p className="font-mono text-[8px] text-[#111111]/40 truncate">
                                CAPÍTULO 0{idx + 1} — {p.year}
                              </p>
                            </div>
                          </div>

                          {isCustom ? (
                            <button
                              type="button"
                              onClick={() => onDeleteProject(p.id)}
                              className="p-2 text-red-500 hover:bg-red-500/5 hover:text-red-600 rounded-lg transition-colors cursor-pointer"
                              title="Excluir projeto"
                            >
                              <Trash2 size={13} />
                            </button>
                          ) : (
                            <span className="font-mono text-[8px] text-[#111111]/30 bg-[#111111]/5 px-2 py-0.5 rounded uppercase">
                              Original
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={onResetPortfolio}
                    className="w-full bg-red-500/5 hover:bg-red-500/10 text-red-500 hover:text-red-600 py-3 rounded-xl font-mono text-[9px] font-bold tracking-wider transition-colors flex items-center justify-center gap-1.5 border border-red-500/10 uppercase cursor-pointer"
                  >
                    <AlertTriangle size={12} />
                    <span>Redefinir Portfólio de Fábrica</span>
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
