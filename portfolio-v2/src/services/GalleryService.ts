import type { GalleryImage, GalleryImageInput, GalleryImageUpdate, ListQuery } from "../types";
import { apiRequest, toQueryString } from "./http";

export const GalleryService = {
  list: (query: ListQuery & { projectId?: string } = {}) => apiRequest<GalleryImage[]>(`/api/gallery${toQueryString(query)}`),
  search: (search: string) => apiRequest<GalleryImage[]>(`/api/gallery${toQueryString({ search })}`),
  read: (id: string) => apiRequest<GalleryImage>(`/api/gallery?id=${encodeURIComponent(id)}`),
  create: (input: GalleryImageInput) => apiRequest<GalleryImage>("/api/gallery", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: GalleryImageUpdate) => apiRequest<GalleryImage>(`/api/gallery?id=${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(input) }),
  delete: (id: string) => apiRequest<void>(`/api/gallery?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
};
