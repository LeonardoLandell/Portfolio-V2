import type { ListQuery, Upload, UploadBucket } from "../types";
import { apiRequest, toQueryString } from "./http";

export const UploadService = {
  list: (query: ListQuery & { bucket?: UploadBucket } = {}) => apiRequest<Upload[]>(`/api/uploads${toQueryString(query)}`),
  search: (search: string) => apiRequest<Upload[]>(`/api/uploads${toQueryString({ search })}`),
  read: (id: string) => apiRequest<Upload>(`/api/uploads?id=${encodeURIComponent(id)}`),
  create: (file: File, bucket: UploadBucket, folder?: string) => {
    const form = new FormData();
    form.append("file", file);
    form.append("bucket", bucket);
    if (folder) form.append("folder", folder);
    return apiRequest<Upload>("/api/uploads", { method: "POST", body: form });
  },
  update: (id: string) => apiRequest<Upload>(`/api/uploads?id=${encodeURIComponent(id)}`, { method: "PATCH" }),
  delete: (id: string) => apiRequest<void>(`/api/uploads?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
};
