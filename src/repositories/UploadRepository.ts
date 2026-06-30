import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "../types/database";
import type { ListQuery, Upload, UploadBucket } from "../types";
import { createStoragePath } from "../lib/supabase/storage";
import { ensureData, throwIfError } from "./errors";
import { toUpload } from "./mappers";

export class UploadRepository {
  constructor(private readonly supabase: SupabaseClient<Database>) {}

  async list(query: ListQuery & { bucket?: UploadBucket } = {}): Promise<Upload[]> {
    let request = this.supabase.from("uploads").select("*").order("created_at", { ascending: false });
    if (query.bucket) request = request.eq("bucket", query.bucket);
    if (query.search) request = request.ilike("filename", `%${query.search}%`);
    if (query.limit) request = request.limit(query.limit);
    const { data, error } = await request;
    throwIfError(error, "Não foi possível listar uploads.");
    return (data ?? []).map(toUpload);
  }

  async search(term: string): Promise<Upload[]> {
    return this.list({ search: term });
  }

  async read(id: string): Promise<Upload> {
    const { data, error } = await this.supabase.from("uploads").select("*").eq("id", id).single();
    throwIfError(error, "Não foi possível carregar o upload.");
    return toUpload(ensureData(data, "Upload não encontrado."));
  }

  async create(file: File, bucket: UploadBucket, folder = "uploads"): Promise<Upload> {
    const path = createStoragePath(folder, file);
    const { error: uploadError } = await this.supabase.storage.from(bucket).upload(path, file, { upsert: false });
    throwIfError(uploadError, "Não foi possível enviar o arquivo.");

    const { data: publicData } = this.supabase.storage.from(bucket).getPublicUrl(path);
    const { data, error } = await this.supabase
      .from("uploads")
      .insert({
        bucket,
        path,
        public_url: publicData.publicUrl,
        filename: file.name,
        content_type: file.type || "application/octet-stream",
        size: file.size,
      })
      .select("*")
      .single();

    throwIfError(error, "Arquivo enviado, mas não foi possível registrar o upload.");
    return toUpload(ensureData(data, "Upload criado sem retorno do banco."));
  }

  async update(id: string): Promise<Upload> {
    return this.read(id);
  }

  async delete(id: string): Promise<void> {
    const upload = await this.read(id);
    const { error: storageError } = await this.supabase.storage.from(upload.bucket).remove([upload.path]);
    throwIfError(storageError, "Não foi possível remover o arquivo do Storage.");
    const { error } = await this.supabase.from("uploads").delete().eq("id", id);
    throwIfError(error, "Não foi possível excluir o registro de upload.");
  }
}
