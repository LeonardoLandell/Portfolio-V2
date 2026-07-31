import type { ListQuery, Project, ProjectInput, ProjectStatus, ProjectUpdate } from "../types";
import { apiRequest, toQueryString } from "./http";

export const ProjectService = {
  list: (query: ListQuery<ProjectStatus> = {}) => apiRequest<Project[]>(`/api/projects${toQueryString(query)}`),
  search: (search: string) => apiRequest<Project[]>(`/api/projects${toQueryString({ search })}`),
  read: (id: string) => apiRequest<Project>(`/api/projects?id=${encodeURIComponent(id)}`),
  create: (input: ProjectInput) => apiRequest<Project>("/api/projects", { method: "POST", body: JSON.stringify(input) }),
  update: (id: string, input: ProjectUpdate) => apiRequest<Project>(`/api/projects?id=${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(input) }),
  delete: (id: string) => apiRequest<void>(`/api/projects?id=${encodeURIComponent(id)}`, { method: "DELETE" }),
  publish: (id: string) => ProjectService.update(id, { status: "active", publishedAt: new Date().toISOString() }),
  unpublish: (id: string) => ProjectService.update(id, { status: "draft", publishedAt: null }),
  archive: (id: string) => ProjectService.update(id, { status: "archived" }),
  duplicate: async (project: Project) => {
    const input = { ...project };
    delete (input as Partial<Project>).id;
    delete (input as Partial<Project>).createdAt;
    delete (input as Partial<Project>).updatedAt;

    return ProjectService.create({
      ...input,
      title: `${project.title} (cópia)`,
      slug: `${project.slug}-copia`,
      status: "draft",
      publishedAt: null,
    });
  },
  setFeatured: (id: string, featured: boolean) => ProjectService.update(id, { featured }),
  setOrder: (id: string, sortOrder: number) => ProjectService.update(id, { sortOrder }),
};
