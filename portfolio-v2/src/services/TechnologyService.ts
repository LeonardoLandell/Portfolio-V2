import type { ListQuery, Technology, TechnologyInput, TechnologyUpdate } from "../types";
import { apiRequest, toQueryString } from "./http";

export const TechnologyService = {
  list: (query: ListQuery = {}) => apiRequest<Technology[]>(`/api/technologies${toQueryString(query)}`),
  search: (search: string) => apiRequest<Technology[]>(`/api/technologies${toQueryString({ search })}`),
  read: (id: string) => apiRequest<Technology>(`/api/technologies?id=${encodeURIComponent(id)}`),
  create: (input: TechnologyInput) => apiRequest<Technology>("/api/technologies", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: TechnologyUpdate) => apiRequest<Technology>(`/api/technologies?id=${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(input) }),
  delete: (id: string) => apiRequest<void>(`/api/technologies?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
};
