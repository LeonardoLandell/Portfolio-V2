import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { Article, ArticleInput, ArticleStatus, ArticleUpdate, ListQuery } from "../types";
import { ensureData, throwIfError } from "./errors";
import { fromArticle, fromArticleUpdate, toArticle } from "./mappers";

export class ArticleRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery<ArticleStatus> = {}): Promise<Article[]> {
    let request = this.supabase.from("articles").select("*").order("published_at", { ascending: false });
    if (query.search) request = request.ilike("title", `%${query.search}%`);
    if (query.status) request = request.eq("status", query.status);
    if (query.limit) request = request.limit(query.limit);
    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar artigos.");
    return (data ?? []).map(toArticle);
  }

  async search(term: string): Promise<Article[]> {
    return this.list({ search: term });
  }

  async read(id: string): Promise<Article> {
    const { data, error } = await this.supabase.from("articles").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar o artigo.");
    return toArticle(ensureData(data, "Artigo não encontrado."));
  }

  async create(input: ArticleInput): Promise<Article> {
    const { data, error } = await this.supabase.from("articles").insert(fromArticle(input)).select("*").single();
    throwIfError(error, "Não foi possível criar o artigo.");
    return toArticle(ensureData(data, "Artigo criado sem retorno do banco."));
  }

  async update(id: string, input: ArticleUpdate): Promise<Article> {
    const payload = fromArticleUpdate(input);
    const { data, error } = await this.supabase.from("articles").update(payload).eq("id", id).select("*").single();
    throwIfError(error, "Não foi possível atualizar o artigo.");
    return toArticle(ensureData(data, "Artigo atualizado sem retorno do banco."));
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("articles").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir o artigo.");
  }
}
