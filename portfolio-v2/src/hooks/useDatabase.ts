import { useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { ArticleService } from "../services/ArticleService";
import { ExperimentService } from "../services/ExperimentService";
import { ProjectService } from "../services/ProjectService";
import { TagService } from "../services/TagService";
import { TechnologyService } from "../services/TechnologyService";
import { UploadService } from "../services/UploadService";
import type { SystemStats, UploadBucket } from "../types";

export const queryKeys = {
  articles: ["articles"] as const,
  experiments: ["experiments"] as const,
  projects: ["projects"] as const,
  tags: ["tags"] as const,
  technologies: ["technologies"] as const,
  uploads: ["uploads"] as const,
};

export function useProjects() {
  return useQuery({ queryKey: queryKeys.projects, queryFn: () => ProjectService.list(), retry: 2, staleTime: 30_000 });
}

export function useProject(id: string) {
  return useQuery({ queryKey: ["projects", id], queryFn: () => ProjectService.read(id), enabled: Boolean(id), retry: 2 });
}

export function useExperiments() {
  return useQuery({ queryKey: queryKeys.experiments, queryFn: () => ExperimentService.list(), retry: 2, staleTime: 30_000 });
}

export function useTechnologies() {
  return useQuery({ queryKey: queryKeys.technologies, queryFn: () => TechnologyService.list(), retry: 2, staleTime: 30_000 });
}

export function useTags() {
  return useQuery({ queryKey: queryKeys.tags, queryFn: () => TagService.list(), retry: 2, staleTime: 30_000 });
}

export function useArticles() {
  return useQuery({ queryKey: queryKeys.articles, queryFn: () => ArticleService.list(), retry: 2, staleTime: 30_000 });
}

export function useUpload() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ file, bucket, folder }: { file: File; bucket: UploadBucket; folder?: string }) => UploadService.create(file, bucket, folder),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: queryKeys.uploads }),
  });
}

export function useStats(): SystemStats {
  const projects = useProjects();
  const experiments = useExperiments();
  const technologies = useTechnologies();
  const articles = useArticles();

  return useMemo(() => {
    const projectItems = projects.data ?? [];
    return {
      articlesCount: articles.data?.length ?? 0,
      casesCount: projectItems.filter((project) => project.isCaseStudy).length,
      experimentsCount: experiments.data?.length ?? 0,
      projectsCount: projectItems.length,
      techsCount: technologies.data?.length ?? 0,
    };
  }, [articles.data, experiments.data, projects.data, technologies.data]);
}
