import "server-only";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { CmsHero, CmsLab, CmsProject, CmsSections, CmsStore } from "./types";

const dataFile = path.join(process.cwd(), "content", "cms.json");

export const defaultHero = (): CmsHero => ({
  firstName: "Leonardo",
  lastName: "Landell",
  role: "Engenheiro full stack · Especialista em frontend",
  manifesto: "Transformo intenção de produto em experiências digitais claras, expressivas e construídas para evoluir.",
  primaryCtaLabel: "Conhecer projetos",
  primaryCtaUrl: "#projetos",
  secondaryCtaLabel: "Iniciar conversa",
  secondaryCtaUrl: "#contato",
  principles: [
    { id: "mentalidade", title: "Mentalidade", description: "Penso além do código.", order: 0 },
    { id: "compromisso", title: "Compromisso", description: "Qualidade é o ponto de partida.", order: 1 },
    { id: "evolucao", title: "Evolução", description: "Grandes produtos nunca deixam de evoluir.", order: 2 },
  ],
  marquee: {
    lines: [
      "ENGENHEIRO FULL STACK · ENGENHEIRO DE PRODUTO · PRODUTOS DIGITAIS · ",
      "ESPECIALISTA EM FRONTEND · SISTEMAS DE DESIGN · EXPERIÊNCIA DO USUÁRIO · ",
      "REACT · NEXT.JS · TYPESCRIPT · DESEMPENHO · MOVIMENTO · INTERFACES · ",
    ],
    speeds: [62, 72, 78], directions: ["normal", "reverse", "normal"],
    switchDuration: 8, animation: "alternate",
  },
});

const defaultSections = (): CmsSections => ({
  aboutTitle: "Por trás do código",
  aboutBody: "Trabalho no encontro entre intenção de produto, cuidado com a interface e arquitetura de software.",
  contactTitle: "Tem um produto que vale construir?",
  contactEmail: "contato@landell.studio",
  availability: "Disponível para projetos",
  linkedinUrl: "",
  githubUrl: "",
  whatsappUrl: "",
});

const emptyStore = (): CmsStore => ({
  hero: defaultHero(), sections: defaultSections(), projects: [], cases: [], labs: [],
  updatedAt: new Date(0).toISOString(),
});

const normalizeProject = (item: Partial<CmsProject>): CmsProject => ({
  id: item.id ?? "", title: item.title ?? "", slug: item.slug ?? "",
  shortDescription: item.shortDescription ?? "", fullDescription: item.fullDescription ?? "",
  stack: item.stack ?? [], category: item.category ?? "", status: item.status ?? "draft",
  year: item.year ?? "", heroImage: item.heroImage ?? "", thumbnail: item.thumbnail ?? "", previewVideo: item.previewVideo ?? "",
  githubUrl: item.githubUrl ?? "", demoUrl: item.demoUrl ?? "", caseUrl: item.caseUrl ?? "",
  caseId: item.caseId ?? "", order: item.order ?? 0, featured: item.featured ?? false,
  technologies: item.technologies ?? [], tags: item.tags ?? [], objective: item.objective ?? "",
  challenges: item.challenges ?? "", solution: item.solution ?? "", process: item.process ?? "",
  results: item.results ?? "", learnings: item.learnings ?? "", gallery: item.gallery ?? [],
  createdAt: item.createdAt ?? "", updatedAt: item.updatedAt ?? "",
});

const normalizeLab = (item: Partial<CmsLab> & { video?: string }): CmsLab => ({
  id: item.id ?? "", title: item.title ?? "", slug: item.slug ?? "", description: item.description ?? "",
  category: item.category ?? "experiment", status: item.status ?? "draft", image: item.image ?? "",
  technologies: item.technologies ?? [], caseContent: item.caseContent ?? "", gallery: item.gallery ?? [],
  date: item.date ?? "", links: item.links ?? [], order: item.order ?? 0,
  createdAt: item.createdAt ?? "", updatedAt: item.updatedAt ?? "",
});

function normalizeStore(raw: Partial<CmsStore>): CmsStore {
  const defaults = emptyStore();
  return {
    hero: { ...defaults.hero, ...(raw.hero ?? {}), marquee: { ...defaults.hero.marquee, ...(raw.hero?.marquee ?? {}) }, principles: raw.hero?.principles ?? defaults.hero.principles },
    sections: { ...defaults.sections, ...(raw.sections ?? {}) },
    projects: (raw.projects ?? []).map(normalizeProject), cases: raw.cases ?? [],
    labs: (raw.labs ?? []).map(normalizeLab), updatedAt: raw.updatedAt ?? defaults.updatedAt,
  };
}

export interface ContentRepository { read(): Promise<CmsStore>; write(store: CmsStore): Promise<void> }
export class JsonContentRepository implements ContentRepository {
  async read() {
    try { return normalizeStore(JSON.parse(await readFile(dataFile, "utf8")) as Partial<CmsStore>); }
    catch (error) { if ((error as NodeJS.ErrnoException).code === "ENOENT") return emptyStore(); throw error; }
  }
  async write(store: CmsStore) {
    await mkdir(path.dirname(dataFile), { recursive: true });
    const temp = `${dataFile}.tmp`;
    await writeFile(temp, JSON.stringify({ ...store, updatedAt: new Date().toISOString() }, null, 2), "utf8");
    await rename(temp, dataFile);
  }
}
export const contentRepository: ContentRepository = new JsonContentRepository();
let mutationQueue: Promise<unknown> = Promise.resolve();
export function mutateStore<T>(mutation: (store: CmsStore) => T | Promise<T>): Promise<T> {
  const operation = mutationQueue.then(async () => {
    const store = await contentRepository.read();
    const result = await mutation(store);
    await contentRepository.write(store);
    return result;
  });
  mutationQueue = operation.catch(() => undefined);
  return operation;
}
