import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { ListQuery, Tag, TagInput, TagUpdate } from "../types";
import { ensureData, throwIfError } from "./errors";
import { fromTag, fromTagUpdate, toTag } from "./mappers";

export class TagRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery = {}): Promise<Tag[]> {
    let request = this.supabase.from("tags").select("*").order("name", { ascending: true });
    if (query.search) request = request.ilike("name", `%${query.search}%`);
    if (query.limit) request = request.limit(query.limit);
    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar tags.");
    return (data ?? []).map(toTag);
  }

  async search(term: string): Promise<Tag[]> {
    return this.list({ search: term });
  }

  async read(id: string): Promise<Tag> {
    const { data, error } = await this.supabase.from("tags").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar a tag.");
    return toTag(ensureData(data, "Tag não encontrada."));
  }

  async create(input: TagInput): Promise<Tag> {
    const { data, error } = await this.supabase.from("tags").insert(fromTag(input)).select("*").single();
    throwIfError(error, "Não foi possível criar a tag.");
    return toTag(ensureData(data, "Tag criada sem retorno do banco."));
  }

  async update(id: string, input: TagUpdate): Promise<Tag> {
    const payload = fromTagUpdate(input);
    const { data, error } = await this.supabase.from("tags").update(payload).eq("id", id).select("*").single();
    throwIfError(error, "Não foi possível atualizar a tag.");
    return toTag(ensureData(data, "Tag atualizada sem retorno do banco."));
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("tags").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir a tag.");
  }
}
