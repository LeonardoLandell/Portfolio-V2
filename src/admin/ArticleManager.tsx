import { useState, type FormEvent } from "react";
import { useQueryClient } from "@tanstack/react-query";
import type { Article, ArticleStatus } from "../types";
import { ArticleService } from "../services/ArticleService";
import { queryKeys } from "../hooks/useDatabase";
import { Plus, Trash2, Edit, Save, X } from "lucide-react";

interface ArticleManagerProps {
  articles: Article[];
  onRefresh: () => void;
}

export default function ArticleManager({
  articles,
  onRefresh,
}: ArticleManagerProps) {
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const queryClient = useQueryClient();

  // Form states
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [publishedAt, setPublishedAt] = useState("");
  const [readTime, setReadTime] = useState("5 min");
  const [status, setStatus] = useState<"published" | "draft">("published");

  const handleEdit = (a: Article) => {
    setEditingArticle(a);
    setIsCreating(false);
    setTitle(a.title);
    setSummary(a.summary);
    setContent(a.content);
    setPublishedAt(a.publishedAt);
    setReadTime(a.readTime);
    setStatus(a.status);
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingArticle(null);
    setTitle("");
    setSummary("");
    setContent("");
    setPublishedAt(new Date().toISOString().split("T")[0]);
    setReadTime("5 min");
    setStatus("published");
  };

  const handleSave = async (e: FormEvent) => {
    e.preventDefault();

    const payload = {
      title,
      summary,
      content,
      publishedAt,
      readTime,
      status,
    };

    setSaveError(null);

    try {
      if (editingArticle) {
        await ArticleService.update(editingArticle.id, payload);
      } else {
        await ArticleService.create(payload);
      }

      setEditingArticle(null);
      setIsCreating(false);
      queryClient.invalidateQueries({ queryKey: queryKeys.articles });
      onRefresh();
    } catch (error) {
      setSaveError(error instanceof Error ? error.message : "Não foi possível salvar o artigo.");
    }
  };

  const handleDelete = async (id: string) => {
    if (
      confirm("Deseja realmente deletar este artigo permanente do sistema?")
    ) {
      try {
        await ArticleService.delete(id);
        queryClient.invalidateQueries({ queryKey: queryKeys.articles });
        onRefresh();
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : "Não foi possível excluir o artigo.");
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900/60 p-4 rounded-2xl border border-white/5">
        <div>
          <h2 className="text-xl font-display font-bold text-white flex items-center gap-2">
            Publicações & Artigos
          </h2>
          <p className="text-xs text-slate-400 font-mono">
            Gerencie redações editoriais e artigos de engenharia.
          </p>
        </div>

        {!editingArticle && !isCreating && (
          <button
            onClick={handleStartCreate}
            className="flex items-center gap-1.5 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold rounded-xl text-xs transition-all cursor-pointer shadow-lg"
          >
            <Plus size={14} /> Novo Artigo
          </button>
        )}
      </div>

      {saveError && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs font-mono text-red-300">
          {saveError}
        </div>
      )}

      {/* Form Panel */}
      {(editingArticle || isCreating) && (
        <form
          onSubmit={handleSave}
          className="bg-slate-950/80 border border-white/10 p-6 rounded-2xl space-y-4"
        >
          <div className="flex justify-between items-center border-b border-white/5 pb-3">
            <h3 className="font-display font-bold text-sm text-cyan-400">
              {editingArticle
                ? `Editando: ${editingArticle.title}`
                : "Cadastrar Novo Artigo"}
            </h3>
            <button
              type="button"
              onClick={() => {
                setEditingArticle(null);
                setIsCreating(false);
              }}
              className="text-slate-400 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="block text-xs font-mono text-slate-400">
                  Título do Artigo
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Refatorando Renderers no React 19..."
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400/40"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Data
                  </label>
                  <input
                    type="date"
                    required
                    value={publishedAt}
                    onChange={(e) => setPublishedAt(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Tempo de Leitura
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: 5 min"
                    value={readTime}
                    onChange={(e) => setReadTime(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-mono text-slate-400">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ArticleStatus)}
                    className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
                  >
                    <option value="published">Publicado</option>
                    <option value="draft">Rascunho</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-400">
                Resumo do Artigo
              </label>
              <input
                type="text"
                required
                placeholder="Explicação em uma única frase longa sobre a tese abordada..."
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-mono text-slate-400">
                Conteúdo do Post (Markdown suportado)
              </label>
              <textarea
                required
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Escreva sua tese ou guia de engenharia..."
                className="w-full px-3 py-2 bg-slate-900 border border-white/5 rounded-lg text-xs text-white focus:outline-none focus:border-cyan-400/40 resize-y font-mono leading-relaxed"
              />
            </div>
          </div>

          <div className="border-t border-white/5 pt-3 flex justify-end gap-2 font-mono text-[11px]">
            <button
              type="button"
              onClick={() => {
                setEditingArticle(null);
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
              <Save size={12} /> Publicar Artigo
            </button>
          </div>
        </form>
      )}

      {/* Listing Grid */}
      <div className="space-y-4">
        {articles.length === 0 && (
          <div className="p-5 bg-slate-900/40 border border-white/5 rounded-2xl text-xs font-mono text-slate-500">
            Nenhum artigo cadastrado.
          </div>
        )}
        {articles.map((a) => (
          <div
            key={a.id}
            className="p-5 bg-slate-900/40 border border-white/5 hover:border-white/10 rounded-2xl flex items-start justify-between transition-all gap-4"
          >
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded border ${
                    a.status === "published"
                      ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                      : "bg-slate-800 text-slate-400 border-white/5"
                  }`}
                >
                  {a.status === "published" ? "Publicado" : "Rascunho"}
                </span>
                <span className="text-[10px] font-mono text-slate-500">
                  {a.publishedAt}{" // "}{a.readTime}
                </span>
              </div>
              <h4 className="font-display font-bold text-white text-base leading-tight">
                {a.title}
              </h4>
              <p className="text-xs text-slate-400 font-light mt-1 max-w-2xl">
                {a.summary}
              </p>
            </div>

            <div className="flex gap-1.5 font-mono text-[10px] shrink-0">
              <button
                onClick={() => handleEdit(a)}
                className="p-2 bg-slate-950 hover:bg-slate-850 border border-white/5 text-slate-400 hover:text-white rounded-xl transition-colors cursor-pointer"
              >
                <Edit size={13} />
              </button>
              <button
                onClick={() => handleDelete(a.id)}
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
