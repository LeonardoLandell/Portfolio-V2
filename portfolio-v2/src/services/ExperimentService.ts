import type { Experiment, ExperimentInput, ExperimentUpdate, ListQuery } from "../types";
import { apiRequest, toQueryString } from "./http";

export const ExperimentService = {
  list: (query: ListQuery = {}) => apiRequest<Experiment[]>(`/api/experiments${toQueryString(query)}`),
  search: (search: string) => apiRequest<Experiment[]>(`/api/experiments${toQueryString({ search })}`),
  read: (id: string) => apiRequest<Experiment>(`/api/experiments?id=${encodeURIComponent(id)}`),
  create: (input: ExperimentInput) => apiRequest<Experiment>("/api/experiments", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: ExperimentUpdate) => apiRequest<Experiment>(`/api/experiments?id=${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(input) }),
  delete: (id: string) => apiRequest<void>(`/api/experiments?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
};
