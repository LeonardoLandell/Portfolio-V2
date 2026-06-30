import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { ListQuery, Technology, TechnologyInput, TechnologyUpdate } from "../types";
import { ensureData, throwIfError } from "./errors";
import { fromTechnology, fromTechnologyUpdate, toTechnology } from "./mappers";

export class TechnologyRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery = {}): Promise<Technology[]> {
    let request = this.supabase.from("technologies").select("*").order("name", { ascending: true });
    if (query.search) request = request.ilike("name", `%${query.search}%`);
    if (query.limit) request = request.limit(query.limit);
    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar tecnologias.");
    return (data ?? []).map(toTechnology);
  }

  async search(term: string): Promise<Technology[]> {
    return this.list({ search: term });
  }

  async read(id: string): Promise<Technology> {
    const { data, error } = await this.supabase.from("technologies").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar a tecnologia.");
    return toTechnology(ensureData(data, "Tecnologia não encontrada."));
  }

  async create(input: TechnologyInput): Promise<Technology> {
    const { data, error } = await this.supabase.from("technologies").insert(fromTechnology(input)).select("*").single();
    throwIfError(error, "Não foi possível criar a tecnologia.");
    return toTechnology(ensureData(data, "Tecnologia criada sem retorno do banco."));
  }

  async update(id: string, input: TechnologyUpdate): Promise<Technology> {
    const payload = fromTechnologyUpdate(input);
    const { data, error } = await this.supabase.from("technologies").update(payload).eq("id", id).select("*").single();
    throwIfError(error, "Não foi possível atualizar a tecnologia.");
    return toTechnology(ensureData(data, "Tecnologia atualizada sem retorno do banco."));
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("technologies").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir a tecnologia.");
  }
}
