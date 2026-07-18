import type { Article, ArticleInput, ArticleStatus, ArticleUpdate, ListQuery } from "../types";
import { apiRequest, toQueryString } from "./http";

export const ArticleService = {
  list: (query: ListQuery<ArticleStatus> = {}) => apiRequest<Article[]>(`/api/articles${toQueryString(query)}`),
  search: (search: string) => apiRequest<Article[]>(`/api/articles${toQueryString({ search })}`),
  read: (id: string) => apiRequest<Article>(`/api/articles?id=${encodeURIComponent(id)}`),
  create: (input: ArticleInput) => apiRequest<Article>("/api/articles", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: ArticleUpdate) => apiRequest<Article>(`/api/articles?id=${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(input) }),
  delete: (id: string) => apiRequest<void>(`/api/articles?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
};
