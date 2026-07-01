import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Technology, TechnologyCategory } from "../types";
import { TechnologyService } from "../services/TechnologyService";
import { queryKeys } from "../hooks/useDatabase";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";
import LucideIcon, { availableIcons, normalizeIconName, type IconName } from "../components/LucidIcon";

interface TechnologyManagerProps {
  technologies: Technology[];
  onRefresh: () => void;
}

export default function TechnologyManager({
  technologies,
  onRefresh,
}: TechnologyManagerProps) {
  const [editingTech, setEditingTech] = useState<Technology | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Form states
  const [name, setName] = useState("");
  const [category, setCategory] = useState<
    "frontend" | "backend" | "product" | "design" | "tools"
  >("frontend");
  const [level, setLevel] = useState(5);
  const [iconName, setIconName] = useState<IconName>("Atom");

  const handleEdit = (t: Technology) => {
    setEditingTech(t);
    setIsCreating(false);
    setName(t.name);
    setCategory(t.category);
    setLevel(t.level);
    setIconName(normalizeIconName(t.iconName));
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingTech(null);
    setName("");
    setCategory("frontend");
    setLevel(5);
    setIconName("Atom");
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();

    const payload = {
      name,
      category,
      level,
      iconName,
    };

    setSaveError(null);

    try {
      if (editingTech) {
        await TechnologyService.update(editingTech.id, payload);
      } else {
        await TechnologyService.create(payload);
      }

      setEditingTech(null);
      setIsCreating(false);
      queryClient.invalidateQueries({ queryKey: queryKeys.technologies });
      onRefresh();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Não foi possível salvar a tecnologia.");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Deseja realmente deletar esta tecnologia do seu portfólio?")) {
      try {
        await TechnologyService.delete(id);
        queryClient.invalidateQueries({ queryKey: queryKeys.technologies });
        onRefresh();
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : "Não foi possível excluir a tecnologia.");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-white/5">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            Habilidades & Stack
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Controle o nível de proficiência técnica visível no portfólio.
          </p>
        </div>

        {!editingTech && !isCreating && (
          <button
            onClick={handleStartCreate}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer shadow-lg"
          >
            <Plus size={14} /> Nova Tecnologia
          </button>
        )}
      </div>

      {saveError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-mono text-red-300">
          {saveError}
        </div>
      )}

      {/* Form Panel */}
      {(editingTech || isCreating) && (
        <form
          onSubmit={handleSave}
          className="bg-slate-950/80 border border-white/10 p-6 rounded-2xl space-y-4"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="font-display font-bold text-sm text-cyan-400">
              {editingTech
                ? `Editando: ${editingTech.name}`
                : "Cadastrar Nova Habilidade"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditingTech(null);
                setIsCreating(false);
              }}
              className="text-slate-400 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Nome do Item
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Next.js"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Nome do Ícone Lucide
                </label>
                <select
                  required
                  value={iconName}
                  onChange={(e) => setIconName(normalizeIconName(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                >
                  {availableIcons.map((icon) => (
                    <option key={icon} value={icon}>
                      {icon}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Categoria
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TechnologyCategory)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                >
                  <option value="frontend">Front-End</option>
                  <option value="backend">Back-End</option>
                  <option value="product">Produto / Visão</option>
                  <option value="design">Design / UX</option>
                  <option value="tools">Ferramentas</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Proficiência (1 a 5)
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(parseInt(e.target.value))}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                >
                  <option value="1">1 (Básico)</option>
                  <option value="2">2 (Intermediário)</option>
                  <option value="3">3 (Sólido)</option>
                  <option value="4">4 (Avançado)</option>
                  <option value="5">5 (Especialista)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-end gap-2 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => {
                setEditingTech(null);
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
              <Save size={12} /> Salvar Tecnologia
            </button>
          </div>
        </form>
      )}

      {/* Listing */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {technologies.length === 0 && (
          <div className="p-4 bg-slate-900/40 border border-white/5 rounded-2xl text-xs font-mono text-slate-500">
            Nenhuma tecnologia cadastrada.
          </div>
        )}
        {technologies.map((t) => (
          <div
            key={t.id}
            className="p-4 bg-slate-900/40 border border-white/5 hover:border-white/10 rounded-2xl flex items-center justify-between transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-slate-950 border border-white/5 flex items-center justify-center text-cyan-400">
                <LucideIcon name={t.iconName} size={18} />
              </div>
              <div>
                <h4 className="font-display font-bold text-white text-sm leading-none">
                  {t.name}
                </h4>
                <p className="text-[9px] font-mono text-slate-500 uppercase mt-1">
                  {t.category}{" // LVL "}{t.level}
                </p>
              </div>
            </div>

            <div className="flex gap-1.5 font-mono text-[10px]">
              <button
                onClick={() => handleEdit(t)}
                className="p-1.5 bg-slate-950 hover:bg-slate-850 border border-white/5 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Edit size={12} />
              </button>
              <button
                onClick={() => handleDelete(t.id)}
                className="p-1.5 bg-red-500/10 hover:bg-red-500/20 border border-red-500/10 text-red-400 rounded-lg transition-colors cursor-pointer"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
