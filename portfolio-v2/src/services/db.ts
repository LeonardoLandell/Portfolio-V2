import {
  initialArticles,
  initialExperiments,
  initialProjects,
  initialTechnologies,
} from "../data/initialData";
import type {
  Article,
  Experiment,
  Project,
  SystemStats,
  Technology,
} from "../types";
import { storage, storageKeys } from "./storage";

const CURRENT_SCHEMA_VERSION = "2";
type Entity = { id: string };

function createId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

function readCollection<T>(key: string): T[] {
  const value = storage.getJSON<unknown>(key, []);
  return Array.isArray(value) ? (value as T[]) : [];
}

function saveCollection<T>(key: string, items: T[]): void {
  storage.setJSON(key, items);
}

function addEntity<T extends Entity>(key: string, entity: Omit<T, "id">): T {
  const created = { ...entity, id: createId() } as T;
  saveCollection(key, [...readCollection<T>(key), created]);
  return created;
}

function updateEntity<T extends Entity>(
  key: string,
  id: string,
  updates: Partial<Omit<T, "id">>,
): T {
  const items = readCollection<T>(key);
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) throw new Error(`Entity not found: ${id}`);

  const updated = { ...items[index], ...updates, id };
  saveCollection(key, items.with(index, updated));
  return updated;
}

function deleteEntity<T extends Entity>(key: string, id: string): void {
  saveCollection(key, readCollection<T>(key).filter((item) => item.id !== id));
}

function deduplicateTechnologies(technologies: Technology[]): Technology[] {
  const names = new Set<string>();

  return technologies.filter((technology) => {
    const name = technology.name.trim().toLocaleLowerCase();
    if (names.has(name)) return false;
    names.add(name);
    return true;
  });
}

export function initDB(): void {
  if (typeof window === "undefined") return;

  if (storage.getText(storageKeys.schemaVersion) !== CURRENT_SCHEMA_VERSION) {
    db.resetAll();
    storage.setText(storageKeys.schemaVersion, CURRENT_SCHEMA_VERSION);
    return;
  }

  if (storage.getText(storageKeys.technologies) === null) {
    saveCollection(storageKeys.technologies, initialTechnologies);
  }
}

export const db = {
  subscribe: storage.subscribe,

  getProjects: () => readCollection<Project>(storageKeys.projects),
  saveProjects: (items: Project[]) => saveCollection(storageKeys.projects, items),
  addProject: (item: Omit<Project, "id">) => addEntity<Project>(storageKeys.projects, item),
  updateProject: (id: string, updates: Partial<Omit<Project, "id">>) => updateEntity<Project>(storageKeys.projects, id, updates),
  deleteProject: (id: string) => deleteEntity<Project>(storageKeys.projects, id),

  getExperiments: () => readCollection<Experiment>(storageKeys.experiments),
  saveExperiments: (items: Experiment[]) => saveCollection(storageKeys.experiments, items),
  addExperiment: (item: Omit<Experiment, "id">) => addEntity<Experiment>(storageKeys.experiments, item),
  updateExperiment: (id: string, updates: Partial<Omit<Experiment, "id">>) => updateEntity<Experiment>(storageKeys.experiments, id, updates),
  deleteExperiment: (id: string) => deleteEntity<Experiment>(storageKeys.experiments, id),

  getTechnologies: () => deduplicateTechnologies(readCollection<Technology>(storageKeys.technologies)),
  saveTechnologies: (items: Technology[]) => saveCollection(storageKeys.technologies, deduplicateTechnologies(items)),
  addTechnology(item: Omit<Technology, "id">): Technology {
    const existing = this.getTechnologies().find(
      (technology) =>
        technology.name.trim().toLocaleLowerCase() ===
        item.name.trim().toLocaleLowerCase(),
    );
    return existing ?? addEntity<Technology>(storageKeys.technologies, item);
  },
  updateTechnology(
    id: string,
    updates: Partial<Omit<Technology, "id">>,
  ): Technology {
    const updated = updateEntity<Technology>(
      storageKeys.technologies,
      id,
      updates,
    );
    this.saveTechnologies(this.getTechnologies());
    return updated;
  },
  deleteTechnology: (id: string) => deleteEntity<Technology>(storageKeys.technologies, id),

  getArticles: () => readCollection<Article>(storageKeys.articles),
  saveArticles: (items: Article[]) => saveCollection(storageKeys.articles, items),
  addArticle: (item: Omit<Article, "id">) => addEntity<Article>(storageKeys.articles, item),
  updateArticle: (id: string, updates: Partial<Omit<Article, "id">>) => updateEntity<Article>(storageKeys.articles, id, updates),
  deleteArticle: (id: string) => deleteEntity<Article>(storageKeys.articles, id),

  getStats(): SystemStats {
    const projects = this.getProjects();
    return {
      projectsCount: projects.length,
      casesCount: projects.filter((project) => project.isCaseStudy).length,
      experimentsCount: this.getExperiments().length,
      techsCount: this.getTechnologies().length,
      articlesCount: this.getArticles().length,
    };
  },

  resetAll(): void {
    saveCollection(storageKeys.projects, initialProjects);
    saveCollection(storageKeys.experiments, initialExperiments);
    saveCollection(storageKeys.technologies, deduplicateTechnologies(initialTechnologies));
    saveCollection(storageKeys.articles, initialArticles);
  },
};
