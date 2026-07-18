import type { ListQuery, Tag, TagInput, TagUpdate } from "../types";
import { apiRequest, toQueryString } from "./http";

export const TagService = {
  list: (query: ListQuery = {}) => apiRequest<Tag[]>(`/api/tags${toQueryString(query)}`),
  search: (search: string) => apiRequest<Tag[]>(`/api/tags${toQueryString({ search })}`),
  read: (id: string) => apiRequest<Tag>(`/api/tags?id=${encodeURIComponent(id)}`),
  create: (input: TagInput) => apiRequest<Tag>("/api/tags", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: TagUpdate) => apiRequest<Tag>(`/api/tags?id=${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(input) }),
  delete: (id: string) => apiRequest<void>(`/api/tags?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
};
