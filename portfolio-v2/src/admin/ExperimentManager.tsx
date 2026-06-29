import { useState, type FormEvent } from "react";
import type { Experiment, ExperimentType } from "../types";
import { db } from "../services/db";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";

interface ExperimentManagerProps {
  experiments: Experiment[];
  onRefresh: () => void;
}

export default function ExperimentManager({
  experiments,
  onRefresh,
}: ExperimentManagerProps) {
  const [editingExp, setEditingExp] = useState<Experiment | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  // Form states
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStr, setTechStr] = useState("");
  const [type, setType] = useState<"shader" | "threejs" | "motion" | "canvas">(
    "shader",
  );
  const [thumbnail, setThumbnail] = useState("");

  const handleEdit = (exp: Experiment) => {
    setEditingExp(exp);
    setIsCreating(false);
    setTitle(exp.title);
    setDescription(exp.description);
    setTechStr(exp.tech.join(", "));
    setType(exp.type);
    setThumbnail(exp.thumbnail);
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingExp(null);
    setTitle("");
    setDescription("");
    setTechStr("");
    setType("shader");
    setThumbnail("");
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();

    const formattedTechs = techStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const payload = {
      title,
      description,
      tech: formattedTechs,
      type,
      thumbnail,
    };

    if (editingExp) {
      db.updateExperiment(editingExp.id, payload);
    } else {
      db.addExperiment(payload);
    }

    setEditingExp(null);
    setIsCreating(false);
    onRefresh();
  };

  const handleDelete = (id: string) => {
    if (confirm("Deseja realmente deletar este experimento do Lab?")) {
      db.deleteExperiment(id);
      onRefresh();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-white/5">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            Experimentos (Lab WebGL)
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Gerencie experimentos tridimensionais expostos no Lab.
          </p>
        </div>

        {!editingExp && !isCreating && (
          <button
            onClick={handleStartCreate}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer shadow-lg animate-fade-in"
          >
            <Plus size={14} /> Novo Experimento
          </button>
        )}
      </div>

      {/* Form Panel */}
      {(editingExp || isCreating) && (
        <form
          onSubmit={handleSave}
          className="bg-slate-950/80 border border-white/10 p-6 rounded-2xl space-y-4"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="font-display font-bold text-sm text-cyan-400">
              {editingExp
                ? `Editando: ${editingExp.title}`
                : "Cadastrar Experimento de Lab"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditingExp(null);
                setIsCreating(false);
              }}
              className="text-slate-400 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Nome do Experimento
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Cellular Shaders"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400/40"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Descrição Técnica
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Explique o algoritmo matemático e as tecnologias..."
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400/40 resize-none"
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Categoria Tecnológica
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ExperimentType)}
                    className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                  >
                    <option value="shader">Shader GLSL</option>
                    <option value="threejs">Three.js / 3D</option>
                    <option value="motion">Motion Design</option>
                    <option value="canvas">HTML5 Canvas</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Stack (por vírgula)
                  </label>
                  <input
                    type="text"
                    required
                    value={techStr}
                    onChange={(e) => setTechStr(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Imagem de Fundo URL
                </label>
                <input
                  type="text"
                  required
                  value={thumbnail}
                  onChange={(e) => setThumbnail(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-end gap-2 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => {
                setEditingExp(null);
                setIsCreating(false);
              }}
              className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/5 text-slate-400"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center gap-1 cursor-pointer"
            >
              <Save size={12} /> Salvar Experimento
            </button>
          </div>
        </form>
      )}

      {/* Experiments Listing */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {experiments.map((exp) => (
          <div
            key={exp.id}
            className="p-5 bg-slate-900/40 border border-white/5 hover:border-white/10 rounded-2xl flex items-center justify-between transition-all"
          >
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-[9px] font-mono bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-1.5 py-0.5 rounded uppercase">
                  {exp.type}
                </span>
                <h4 className="font-display font-bold text-white text-sm">
                  {exp.title}
                </h4>
              </div>
              <p className="text-xs text-slate-400 font-light line-clamp-2 max-w-sm">
                {exp.description}
              </p>
              <div className="flex gap-1 flex-wrap">
                {exp.tech.map((t, i) => (
                  <span
                    key={i}
                    className="text-[9px] font-mono bg-slate-950 px-1.5 py-0.5 rounded text-slate-500"
                  >
                    #{t}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-1.5 font-mono text-[10px]">
              <button
                onClick={() => handleEdit(exp)}
                className="p-2 bg-slate-950 hover:bg-slate-850 border border-white/5 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                <Edit size={13} />
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/10 text-red-400 rounded-xl transition-colors cursor-pointer"
              >
                <Trash2 size={13} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
