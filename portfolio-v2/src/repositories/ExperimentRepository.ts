import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { Experiment, ExperimentInput, ExperimentUpdate, ListQuery } from "../types";
import { ensureData, throwIfError } from "./errors";
import { fromExperiment, fromExperimentUpdate, toExperiment } from "./mappers";

export class ExperimentRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery = {}): Promise<Experiment[]> {
    let request = this.supabase.from("experiments").select("*").order("created_at", { ascending: false });
    if (query.search) request = request.ilike("title", `%${query.search}%`);
    if (query.limit) request = request.limit(query.limit);
    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar experimentos.");
    return (data ?? []).map(toExperiment);
  }

  async search(term: string): Promise<Experiment[]> {
    return this.list({ search: term });
  }

  async read(id: string): Promise<Experiment> {
    const { data, error } = await this.supabase.from("experiments").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar o experimento.");
    return toExperiment(ensureData(data, "Experimento não encontrado."));
  }

  async create(input: ExperimentInput): Promise<Experiment> {
    const { data, error } = await this.supabase.from("experiments").insert(fromExperiment(input)).select("*").single();
    throwIfError(error, "Não foi possível criar o experimento.");
    return toExperiment(ensureData(data, "Experimento criado sem retorno do banco."));
  }

  async update(id: string, input: ExperimentUpdate): Promise<Experiment> {
    const payload = fromExperimentUpdate(input);
    const { data, error } = await this.supabase.from("experiments").update(payload).eq("id", id).select("*").single();
    throwIfError(error, "Não foi possível atualizar o experimento.");
    return toExperiment(ensureData(data, "Experimento atualizado sem retorno do banco."));
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("experiments").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir o experimento.");
  }
}
