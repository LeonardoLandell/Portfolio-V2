import Image from "next/image";
import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";

import { queryKeys } from "../hooks/useDatabase";
import { ExperimentService } from "../services/ExperimentService";
import { UploadService } from "../services/UploadService";
import type { Experiment, ExperimentType } from "../types";
import {
  parseLabMetadata,
  serializeLabMetadata,
  type LabStatus,
} from "../utils/labMetadata";

interface ExperimentManagerProps {
  experiments: Experiment[];
  onRefresh: () => void;
}

const categoryLabels: Record<ExperimentType, string> = {
  shader: "Produto Digital",
  threejs: "Plataforma",
  motion: "Sistema Operacional",
  canvas: "Aplicativo",
};

export default function ExperimentManager({
  experiments,
  onRefresh,
}: ExperimentManagerProps) {
  const [editingExp, setEditingExp] = useState<Experiment | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [techStr, setTechStr] = useState("");
  const [tagsStr, setTagsStr] = useState("");
  const [status, setStatus] = useState<LabStatus>("Em Desenvolvimento");
  const [type, setType] = useState<ExperimentType>("motion");
  const [thumbnail, setThumbnail] = useState("");

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setTechStr("");
    setTagsStr("");
    setStatus("Em Desenvolvimento");
    setType("motion");
    setThumbnail("");
  };

  const refreshExperiments = () => {
    queryClient.invalidateQueries({ queryKey: queryKeys.experiments });
    onRefresh();
  };

  const handleEdit = (exp: Experiment) => {
    const metadata = parseLabMetadata(exp.code);
    setSaveError(null);
    setEditingExp(exp);
    setIsCreating(false);
    setTitle(exp.title);
    setDescription(exp.description);
    setTechStr(exp.tech.join(", "));
    setTagsStr(metadata.tags.join(", "));
    setStatus(metadata.status);
    setType(exp.type);
    setThumbnail(exp.thumbnail);
  };

  const handleStartCreate = () => {
    setSaveError(null);
    setIsCreating(true);
    setEditingExp(null);
    resetForm();
  };

  const handleImageFile = async (file: File) => {
    if (!file.type.startsWith("image/")) return;

    setIsUploading(true);
    setSaveError(null);

    try {
      const upload = await UploadService.create(file, "portfolio-covers", "lab");
      setThumbnail(upload.publicUrl);
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Não foi possível enviar a imagem.",
      );
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();

    const formattedTechs = techStr
      .split(",")
      .map((tech) => tech.trim())
      .filter(Boolean);
    const formattedTags = tagsStr
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean);

    const payload = {
      title,
      description,
      tech: formattedTechs,
      type,
      thumbnail,
      code: serializeLabMetadata({ status, tags: formattedTags }),
    };

    setSaveError(null);

    try {
      if (editingExp) {
        await ExperimentService.update(editingExp.id, payload);
      } else {
        await ExperimentService.create(payload);
      }

      setEditingExp(null);
      setIsCreating(false);
      resetForm();
      refreshExperiments();
    } catch (error) {
      setSaveError(
        error instanceof Error
          ? error.message
          : "Não foi possível salvar o projeto do Lab.",
      );
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Deseja realmente deletar este projeto do Lab?")) {
      try {
        await ExperimentService.delete(id);
        refreshExperiments();
      } catch (error) {
        setSaveError(
          error instanceof Error
            ? error.message
            : "Não foi possível excluir o projeto do Lab.",
        );
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-white/5">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            Lab / Próximos Projetos
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Cadastre projetos em desenvolvimento que serão publicados futuramente.
          </p>
        </div>

        {!editingExp && !isCreating && (
          <button
            onClick={handleStartCreate}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer shadow-lg animate-fade-in"
          >
            <Plus size={14} /> Novo Projeto do Lab
          </button>
        )}
      </div>

      {saveError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-mono text-red-300">
          {saveError}
        </div>
      )}

      {(editingExp || isCreating) && (
        <form
          onSubmit={handleSave}
          className="bg-slate-950/80 border border-white/10 p-6 rounded-2xl space-y-6"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-display font-bold text-base text-cyan-400">
              {editingExp
                ? `Editando: ${editingExp.title}`
                : "Cadastrar Projeto do Lab"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setSaveError(null);
                setEditingExp(null);
                setIsCreating(false);
              }}
              className="text-slate-400 hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Título do Projeto
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Landell Workspace"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Descrição
                </label>
                <textarea
                  required
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Categoria
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as ExperimentType)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  >
                    {Object.entries(categoryLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as LabStatus)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  >
                    <option value="Em Desenvolvimento">Em Desenvolvimento</option>
                    <option value="Em Construção">Em Construção</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Imagem de Capa
                </label>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleImageFile(file);
                  }}
                  className="border border-dashed border-white/10 bg-slate-900 rounded-xl p-4 text-center"
                >
                  {thumbnail ? (
                    <Image
                      src={thumbnail}
                      alt="Preview do projeto do Lab"
                      width={1200}
                      height={540}
                      sizes="100vw"
                      className="w-full h-36 object-cover rounded-lg border border-white/5 mb-3"
                      unoptimized
                    />
                  ) : (
                    <p className="text-xs text-slate-400 font-mono mb-3">
                      {isUploading
                        ? "Enviando imagem..."
                        : "Arraste uma imagem aqui ou selecione do computador"}
                    </p>
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleImageFile(file);
                    }}
                    className="w-full text-xs text-slate-400 file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-cyan-500 file:text-slate-950 file:font-bold"
                  />

                  <input
                    type="text"
                    required
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="Ou cole uma URL manualmente"
                    className="mt-3 w-full px-3.5 py-2 bg-slate-950 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Stack (separar por vírgulas)
                  </label>
                  <input
                    type="text"
                    required
                    value={techStr}
                    onChange={(e) => setTechStr(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Tags (separar por vírgulas)
                  </label>
                  <input
                    type="text"
                    value={tagsStr}
                    onChange={(e) => setTagsStr(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 flex justify-end gap-3 font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                setSaveError(null);
                setEditingExp(null);
                setIsCreating(false);
              }}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-white/5 text-slate-400 hover:text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center gap-1 cursor-pointer"
            >
              <Save size={14} /> Salvar Projeto do Lab
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4">
        {experiments.length === 0 && (
          <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl text-xs font-mono text-slate-500">
            Nenhum projeto do Lab cadastrado.
          </div>
        )}

        {experiments.map((exp) => {
          const metadata = parseLabMetadata(exp.code);

          return (
            <div
              key={exp.id}
              className="p-5 bg-slate-900/40 border border-white/5 hover:border-white/10 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-4">
                <div
                  role="img"
                  aria-label={exp.title}
                  className="w-16 h-10 bg-cover bg-center rounded-md bg-slate-800 shrink-0 border border-white/5"
                  style={{ backgroundImage: `url("${exp.thumbnail}")` }}
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-display font-bold text-white text-base leading-none">
                      {exp.title}
                    </h4>
                    <span className="text-[9px] font-mono bg-amber-500/10 text-amber-300 px-1.5 py-0.5 rounded border border-amber-500/20">
                      {metadata.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 font-mono mt-1.5">
                    {categoryLabels[exp.type]}
                  </p>
                  <div className="flex gap-1 flex-wrap mt-2">
                    {exp.tech.slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="text-[9px] font-mono bg-slate-950 px-1.5 py-0.5 rounded text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-1.5 self-end sm:self-auto font-mono text-[10px]">
                <button
                  onClick={() => handleEdit(exp)}
                  className="p-2 bg-slate-950 hover:bg-slate-850 rounded-xl text-slate-400 hover:text-white border border-white/5 cursor-pointer transition-all"
                  title="Editar"
                >
                  <Edit size={14} />
                </button>
                <button
                  onClick={() => handleDelete(exp.id)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/10 cursor-pointer transition-all"
                  title="Excluir"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
