import { useMemo, useSyncExternalStore } from "react";

import { storage, storageKeys } from "../services/storage";
import type { Article, Experiment, Project, SystemStats, Technology } from "../types";

function useCollection<T>(key: string): T[] {
  const serialized = useSyncExternalStore(
    storage.subscribe,
    () => storage.getText(key),
    () => null,
  );

  return useMemo(() => {
    if (serialized === null) return [];

    try {
      const value: unknown = JSON.parse(serialized);
      return Array.isArray(value) ? (value as T[]) : [];
    } catch {
      return [];
    }
  }, [serialized]);
}

export const useProjects = () => useCollection<Project>(storageKeys.projects);
export const useExperiments = () =>
  useCollection<Experiment>(storageKeys.experiments);
export const useTechnologies = () =>
  useCollection<Technology>(storageKeys.technologies);
export const useArticles = () => useCollection<Article>(storageKeys.articles);

export function useStats(): SystemStats {
  const projects = useProjects();
  const experiments = useExperiments();
  const technologies = useTechnologies();
  const articles = useArticles();

  return useMemo(
    () => ({
      articlesCount: articles.length,
      casesCount: projects.filter((project) => project.isCaseStudy).length,
      experimentsCount: experiments.length,
      projectsCount: projects.length,
      techsCount: technologies.length,
    }),
    [articles.length, experiments.length, projects, technologies.length],
  );
}
