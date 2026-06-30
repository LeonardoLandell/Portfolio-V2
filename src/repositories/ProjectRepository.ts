import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { ListQuery, Project, ProjectInput, ProjectStatus, ProjectUpdate } from "../types";
import { ensureData, throwIfError } from "./errors";
import { fromProject, fromProjectUpdate, toProject } from "./mappers";

export class ProjectRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery<ProjectStatus> = {}): Promise<Project[]> {
    let request = this.supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });

    if (query.search) request = request.ilike("title", `%${query.search}%`);
    if (query.status) request = request.eq("status", query.status);
    if (query.limit) request = request.limit(query.limit);

    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar projetos.");
    return (data ?? []).map(toProject);
  }

  async search(term: string): Promise<Project[]> {
    return this.list({ search: term });
  }

  async read(id: string): Promise<Project> {
    const { data, error } = await this.supabase.from("projects").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar o projeto.");
    return toProject(ensureData(data, "Projeto não encontrado."));
  }

  async create(input: ProjectInput): Promise<Project> {
    const { data, error } = await this.supabase.from("projects").insert(fromProject(input)).select("*").single();
    throwIfError(error, "Não foi possível criar o projeto.");
    return toProject(ensureData(data, "Projeto criado sem retorno do banco."));
  }

  async update(id: string, input: ProjectUpdate): Promise<Project> {
    const payload = fromProjectUpdate(input);
    const { data, error } = await this.supabase.from("projects").update(payload).eq("id", id).select("*").single();
    throwIfError(error, "Não foi possível atualizar o projeto.");
    return toProject(ensureData(data, "Projeto atualizado sem retorno do banco."));
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("projects").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir o projeto.");
  }
}
