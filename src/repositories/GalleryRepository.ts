import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { GalleryImage, GalleryImageInput, GalleryImageUpdate, ListQuery } from "../types";
import { ensureData, throwIfError } from "./errors";
import { fromGalleryImage, fromGalleryImageUpdate, toGalleryImage } from "./mappers";

export class GalleryRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery & { projectId?: string } = {}): Promise<GalleryImage[]> {
    let request = this.supabase.from("gallery_images").select("*").order("sort_order", { ascending: true });
    if (query.projectId) request = request.eq("project_id", query.projectId);
    if (query.limit) request = request.limit(query.limit);
    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar imagens da galeria.");
    return (data ?? []).map(toGalleryImage);
  }

  async search(term: string): Promise<GalleryImage[]> {
    const request = this.supabase.from("gallery_images").select("*").ilike("alt", `%${term}%`).order("sort_order", { ascending: true });
    const { data, error } = await request;
    throwIfError(error, "Não foi possível pesquisar imagens.");
    return (data ?? []).map(toGalleryImage);
  }

  async read(id: string): Promise<GalleryImage> {
    const { data, error } = await this.supabase.from("gallery_images").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar a imagem.");
    return toGalleryImage(ensureData(data, "Imagem não encontrada."));
  }

  async create(input: GalleryImageInput): Promise<GalleryImage> {
    const { data, error } = await this.supabase.from("gallery_images").insert(fromGalleryImage(input)).select("*").single();
    throwIfError(error, "Não foi possível criar a imagem.");
    return toGalleryImage(ensureData(data, "Imagem criada sem retorno do banco."));
  }

  async update(id: string, input: GalleryImageUpdate): Promise<GalleryImage> {
    const payload = fromGalleryImageUpdate(input);
    const { data, error } = await this.supabase.from("gallery_images").update(payload).eq("id", id).select("*").single();
    throwIfError(error, "Não foi possível atualizar a imagem.");
    return toGalleryImage(ensureData(data, "Imagem atualizada sem retorno do banco."));
  }

  async delete(id: string): Promise<void> {
    const { error } = await this.supabase.from("gallery_images").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir a imagem.");
  }
}
