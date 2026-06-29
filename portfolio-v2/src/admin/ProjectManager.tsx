import { useState, type FormEvent } from "react";
import type { Project, ProjectStatus } from "../types";
import { db } from "../services/db";
import { Plus, Trash2, Edit, Save, X, Archive } from "lucide-react";

interface ProjectManagerProps {
  projects: Project[];
  onRefresh: () => void;
}

export default function ProjectManager({
  projects,
  onRefresh,
}: ProjectManagerProps) {
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  // Form states
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [problem, setProblem] = useState("");
  const [solution, setSolution] = useState("");
  const [stackStr, setStackStr] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [galleryStr, setGalleryStr] = useState("");
  const [status, setStatus] = useState<"active" | "archived" | "draft">(
    "active",
  );
  const [date, setDate] = useState("");
  const [liveLink, setLiveLink] = useState("");
  const [githubLink, setGithubLink] = useState("");
  const [tagsStr, setTagsStr] = useState("");
  const [isCaseStudy, setIsCaseStudy] = useState(true);
  const [context, setContext] = useState("");
  const [resultsStr, setResultsStr] = useState("");

  const handleEdit = (p: Project) => {
    setEditingProject(p);
    setIsCreating(false);

    setTitle(p.title);
    setSlug(p.slug);
    setDescription(p.description);
    setProblem(p.problem);
    setSolution(p.solution);
    setStackStr(p.stack.join(", "));
    setThumbnail(p.thumbnail);
    setGalleryStr(p.gallery.join(", "));
    setStatus(p.status);
    setDate(p.date);
    setLiveLink(p.links?.live || "");
    setGithubLink(p.links?.github || "");
    setTagsStr(p.tags.join(", "));
    setIsCaseStudy(p.isCaseStudy);
    setContext(p.context);
    setResultsStr(p.results ? p.results.join("\n") : "");
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingProject(null);

    setTitle("");
    setSlug("");
    setDescription("");
    setProblem("");
    setSolution("");
    setStackStr("");
    setThumbnail("");
    setGalleryStr("");
    setStatus("active");
    setDate(new Date().toISOString().split("T")[0]);
    setLiveLink("");
    setGithubLink("");
    setTagsStr("");
    setIsCaseStudy(true);
    setContext("");
    setResultsStr("");
  };
  const handleImageFile = (file: File) => {
    if (!file.type.startsWith("image/")) return;

    const reader = new FileReader();

    reader.onload = () => {
      setThumbnail(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  const handleSave = (e: FormEvent) => {
    e.preventDefault();

    const formattedStack = stackStr
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const formattedGallery = galleryStr
      .split(",")
      .map((g) => g.trim())
      .filter(Boolean);
    const formattedTags = tagsStr
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    const formattedResults = resultsStr
      .split("\n")
      .map((r) => r.trim())
      .filter(Boolean);

    const projectPayload = {
      title,
      slug: slug || title.toLowerCase().replace(/\s+/g, "-"),
      description,
      problem,
      solution,
      stack: formattedStack,
      thumbnail,
      gallery: formattedGallery.length > 0 ? formattedGallery : [thumbnail],
      status,
      date,
      links: {
        live: liveLink || undefined,
        github: githubLink || undefined,
      },
      tags: formattedTags,
      isCaseStudy,
      context,
      results: formattedResults,
    };

    if (editingProject) {
      db.updateProject(editingProject.id, projectPayload);
    } else {
      db.addProject(projectPayload);
    }

    setEditingProject(null);
    setIsCreating(false);
    onRefresh();
  };

  const handleDelete = (id: string) => {
    if (
      confirm("Deseja realmente excluir este projeto do sistema Landell OS?")
    ) {
      db.deleteProject(id);
      onRefresh();
    }
  };

  const handleToggleArchive = (p: Project) => {
    db.updateProject(p.id, {
      status: p.status === "archived" ? "active" : "archived",
    });
    onRefresh();
  };

  return (
    <div className="space-y-6">
      {/* Header controls */}
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-white/5">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            Projetos & Cases
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Gerenciamento dinâmico de estudos de caso e portfólio.
          </p>
        </div>

        {!editingProject && !isCreating && (
          <button
            onClick={handleStartCreate}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer shadow-lg"
          >
            <Plus size={14} /> Novo Projeto
          </button>
        )}
      </div>

      {/* Editor Panel */}
      {(editingProject || isCreating) && (
        <form
          onSubmit={handleSave}
          className="bg-slate-950/80 border border-white/10 p-6 rounded-2xl space-y-6"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-4">
            <h3 className="font-display font-bold text-base text-cyan-400">
              {editingProject
                ? `Editando: ${editingProject.title}`
                : "Cadastrar Novo Projeto"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditingProject(null);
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
                  placeholder="Nome do projeto"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Slug (URL)
                </label>
                <input
                  type="text"
                  placeholder="Ex: curaflow"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Resumo / Descrição Rápida
                </label>
                <textarea
                  required
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Problema / Desafio
                </label>
                <textarea
                  required
                  rows={3}
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Solução / Engenharia
                </label>
                <textarea
                  required
                  rows={3}
                  value={solution}
                  onChange={(e) => setSolution(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none resize-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Data de Publicação
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProjectStatus)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  >
                    <option value="active">Ativo (Visível)</option>
                    <option value="archived">Arquivado</option>
                    <option value="draft">Rascunho</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Thumbnail do Projeto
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
                    <img
                      src={thumbnail}
                      alt="Preview do projeto"
                      className="w-full h-36 object-cover rounded-lg border border-white/5 mb-3"
                    />
                  ) : (
                    <p className="text-xs text-slate-400 font-mono mb-3">
                      Arraste uma imagem aqui ou selecione do computador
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
                    value={stackStr}
                    onChange={(e) => setStackStr(e.target.value)}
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Demo Live Link
                  </label>
                  <input
                    type="text"
                    value={liveLink}
                    onChange={(e) => setLiveLink(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    GitHub Link
                  </label>
                  <input
                    type="text"
                    value={githubLink}
                    onChange={(e) => setGithubLink(e.target.value)}
                    className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="flex items-center gap-2 text-xs font-mono text-slate-400 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isCaseStudy}
                    onChange={(e) => setIsCaseStudy(e.target.checked)}
                    className="accent-cyan-400"
                  />
                  <span>Transformar em Estudo de Caso Completo</span>
                </label>
              </div>

              {isCaseStudy && (
                <>
                  <div className="space-y-1">
                    <label className="block text-xs font-mono text-slate-400">
                      Contexto Geral (estudo de caso)
                    </label>
                    <textarea
                      rows={2}
                      value={context}
                      onChange={(e) => setContext(e.target.value)}
                      placeholder="Qual era sua função? Equipe?"
                      className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none resize-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-mono text-slate-400">
                      Resultados Práticos (1 por linha)
                    </label>
                    <textarea
                      rows={2}
                      value={resultsStr}
                      onChange={(e) => setResultsStr(e.target.value)}
                      placeholder="Redução de 43% de filas...&#10;Zero quedas de conexão..."
                      className="w-full px-3.5 py-2 bg-slate-900 border border-white/5 focus:border-cyan-400/40 rounded-lg text-xs text-white focus:outline-none resize-none"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="border-t border-white/5 pt-4 flex justify-end gap-3 font-mono text-xs">
            <button
              type="button"
              onClick={() => {
                setEditingProject(null);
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
              <Save size={14} /> Salvar Alterações
            </button>
          </div>
        </form>
      )}

      {/* Projects List Grid */}
      <div className="grid grid-cols-1 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className="p-5 bg-slate-900/40 border border-white/5 hover:border-white/10 rounded-2xl flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between transition-colors"
          >
            <div className="flex items-center gap-4">
              <div
                role="img"
                aria-label={p.title}
                className="w-16 h-10 bg-cover bg-center rounded-md bg-slate-800 shrink-0 border border-white/5"
                style={{ backgroundImage: `url("")` }}
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-display font-bold text-white text-base leading-none">
                    {p.title}
                  </h4>
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.5 rounded border ${
                      p.status === "active"
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                        : "bg-amber-500/10 text-amber-400 border-amber-500/20"
                    }`}
                  >
                    {p.status === "active" ? "Ativo" : "Arquivado"}
                  </span>
                  {p.isCaseStudy && (
                    <span className="text-[9px] font-mono bg-violet-500/10 text-violet-300 px-1.5 py-0.5 rounded border border-violet-500/20">
                      Case
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-500 font-mono mt-1.5">
                  {p.slug}
                  {" // "}
                  {p.date}
                </p>
                <div className="flex gap-1 flex-wrap mt-2">
                  {p.stack.slice(0, 5).map((s, i) => (
                    <span
                      key={i}
                      className="text-[9px] font-mono bg-slate-950 px-1.5 py-0.5 rounded text-slate-400"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-1.5 self-end sm:self-auto font-mono text-[10px]">
              <button
                onClick={() => handleEdit(p)}
                className="p-2 bg-slate-950 hover:bg-slate-850 rounded-xl text-slate-400 hover:text-white border border-white/5 cursor-pointer transition-all"
                title="Editar"
              >
                <Edit size={14} />
              </button>
              <button
                onClick={() => handleToggleArchive(p)}
                className={`p-2 rounded-xl border border-white/5 cursor-pointer transition-all ${
                  p.status === "archived"
                    ? "bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20"
                    : "bg-amber-500/10 text-amber-400 hover:bg-amber-500/20"
                }`}
                title={p.status === "archived" ? "Reativar" : "Arquivar"}
              >
                <Archive size={14} />
              </button>
              <button
                onClick={() => handleDelete(p.id)}
                className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/10 cursor-pointer transition-all"
                title="Excluir"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
