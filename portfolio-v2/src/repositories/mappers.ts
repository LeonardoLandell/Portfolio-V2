import { normalizeIconName } from "../components/LucidIcon";
import type {
  Article,
  ArticleInput,
  ArticleUpdate,
  Experiment,
  ExperimentInput,
  ExperimentUpdate,
  GalleryImage,
  GalleryImageInput,
  GalleryImageUpdate,
  Project,
  ProjectInput,
  ProjectUpdate,
  Tag,
  TagInput,
  TagUpdate,
  Technology,
  TechnologyInput,
  TechnologyUpdate,
  Upload,
} from "../types";
import type { Database } from "../types/database";

type ProjectRow = Database["public"]["Tables"]["projects"]["Row"];
type ProjectInsert = Database["public"]["Tables"]["projects"]["Insert"];
type ProjectUpdateRow = Database["public"]["Tables"]["projects"]["Update"];
type TechnologyRow = Database["public"]["Tables"]["technologies"]["Row"];
type TechnologyInsert = Database["public"]["Tables"]["technologies"]["Insert"];
type TechnologyUpdateRow = Database["public"]["Tables"]["technologies"]["Update"];
type TagRow = Database["public"]["Tables"]["tags"]["Row"];
type TagInsert = Database["public"]["Tables"]["tags"]["Insert"];
type TagUpdateRow = Database["public"]["Tables"]["tags"]["Update"];
type GalleryRow = Database["public"]["Tables"]["gallery_images"]["Row"];
type GalleryInsert = Database["public"]["Tables"]["gallery_images"]["Insert"];
type GalleryUpdateRow = Database["public"]["Tables"]["gallery_images"]["Update"];
type UploadRow = Database["public"]["Tables"]["uploads"]["Row"];
type ExperimentRow = Database["public"]["Tables"]["experiments"]["Row"];
type ExperimentInsert = Database["public"]["Tables"]["experiments"]["Insert"];
type ExperimentUpdateRow = Database["public"]["Tables"]["experiments"]["Update"];
type ArticleRow = Database["public"]["Tables"]["articles"]["Row"];
type ArticleInsert = Database["public"]["Tables"]["articles"]["Insert"];
type ArticleUpdateRow = Database["public"]["Tables"]["articles"]["Update"];

export function toProject(row: ProjectRow): Project {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    description: row.description ?? "",
    problem: row.problem ?? "",
    solution: row.solution ?? "",
    stack: row.stack ?? [],
    thumbnail: row.thumbnail ?? "",
    gallery: row.gallery ?? [],
    status: row.status,
    date: row.date ?? "",
    links: {
      live: row.live_url ?? undefined,
      github: row.github_url ?? undefined,
    },
    tags: row.tags ?? [],
    isCaseStudy: row.is_case_study,
    context: row.context ?? "",
    results: row.results ?? [],
    featured: row.featured,
    sortOrder: row.sort_order,
    publishedAt: row.published_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function fromProject(input: ProjectInput): ProjectInsert {
  return {
    title: input.title,
    slug: input.slug,
    description: input.description,
    problem: input.problem,
    solution: input.solution,
    stack: input.stack,
    thumbnail: input.thumbnail,
    gallery: input.gallery,
    status: input.status,
    date: input.date,
    live_url: input.links.live ?? null,
    github_url: input.links.github ?? null,
    tags: input.tags,
    is_case_study: input.isCaseStudy,
    context: input.context,
    results: input.results,
    featured: input.featured ?? false,
    sort_order: input.sortOrder ?? 0,
    published_at: input.publishedAt ?? null,
  };
}


export function fromProjectUpdate(input: ProjectUpdate): ProjectUpdateRow {
  const payload: ProjectUpdateRow = {};
  if (input.title !== undefined) payload.title = input.title;
  if (input.slug !== undefined) payload.slug = input.slug;
  if (input.description !== undefined) payload.description = input.description;
  if (input.problem !== undefined) payload.problem = input.problem;
  if (input.solution !== undefined) payload.solution = input.solution;
  if (input.stack !== undefined) payload.stack = input.stack;
  if (input.thumbnail !== undefined) payload.thumbnail = input.thumbnail;
  if (input.gallery !== undefined) payload.gallery = input.gallery;
  if (input.status !== undefined) payload.status = input.status;
  if (input.date !== undefined) payload.date = input.date;
  if (input.links?.live !== undefined) payload.live_url = input.links.live;
  if (input.links?.github !== undefined) payload.github_url = input.links.github;
  if (input.tags !== undefined) payload.tags = input.tags;
  if (input.isCaseStudy !== undefined) payload.is_case_study = input.isCaseStudy;
  if (input.context !== undefined) payload.context = input.context;
  if (input.results !== undefined) payload.results = input.results;
  if (input.featured !== undefined) payload.featured = input.featured;
  if (input.sortOrder !== undefined) payload.sort_order = input.sortOrder;
  if (input.publishedAt !== undefined) payload.published_at = input.publishedAt;
  return payload;
}

export function fromTechnologyUpdate(input: TechnologyUpdate): TechnologyUpdateRow {
  const payload: TechnologyUpdateRow = {};
  if (input.name !== undefined) payload.name = input.name;
  if (input.category !== undefined) payload.category = input.category;
  if (input.level !== undefined) payload.level = input.level;
  if (input.iconName !== undefined) payload.icon_name = input.iconName;
  return payload;
}

export function toTechnology(row: TechnologyRow): Technology {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    level: row.level,
    iconName: normalizeIconName(row.icon_name),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function fromTechnology(input: TechnologyInput): TechnologyInsert {
  return {
    name: input.name,
    category: input.category,
    level: input.level,
    icon_name: input.iconName,
  };
}

export function fromTagUpdate(input: TagUpdate): TagUpdateRow {
  const payload: TagUpdateRow = {};
  if (input.name !== undefined) payload.name = input.name;
  if (input.slug !== undefined) payload.slug = input.slug;
  return payload;
}

export function toTag(row: TagRow): Tag {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function fromTag(input: TagInput): TagInsert {
  return { name: input.name, slug: input.slug };
}

export function fromGalleryImageUpdate(input: GalleryImageUpdate): GalleryUpdateRow {
  const payload: GalleryUpdateRow = {};
  if (input.projectId !== undefined) payload.project_id = input.projectId;
  if (input.url !== undefined) payload.url = input.url;
  if (input.alt !== undefined) payload.alt = input.alt ?? null;
  if (input.sortOrder !== undefined) payload.sort_order = input.sortOrder;
  return payload;
}

export function toGalleryImage(row: GalleryRow): GalleryImage {
  return {
    id: row.id,
    projectId: row.project_id,
    url: row.url,
    alt: row.alt ?? undefined,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function fromGalleryImage(input: GalleryImageInput): GalleryInsert {
  return {
    project_id: input.projectId,
    url: input.url,
    alt: input.alt ?? null,
    sort_order: input.sortOrder,
  };
}

export function toUpload(row: UploadRow): Upload {
  return {
    id: row.id,
    bucket: row.bucket,
    path: row.path,
    publicUrl: row.public_url,
    filename: row.filename,
    contentType: row.content_type,
    size: row.size,
    createdAt: row.created_at,
  };
}

export function toExperiment(row: ExperimentRow): Experiment {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    tech: row.tech ?? [],
    type: row.type,
    thumbnail: row.thumbnail ?? "",
    code: row.code ?? undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function fromExperiment(input: ExperimentInput): ExperimentInsert {
  return {
    title: input.title,
    description: input.description,
    tech: input.tech,
    type: input.type,
    thumbnail: input.thumbnail,
    code: input.code ?? null,
  };
}

export function fromExperimentUpdate(input: ExperimentUpdate): ExperimentUpdateRow {
  const payload: ExperimentUpdateRow = {};
  if (input.title !== undefined) payload.title = input.title;
  if (input.description !== undefined) payload.description = input.description;
  if (input.tech !== undefined) payload.tech = input.tech;
  if (input.type !== undefined) payload.type = input.type;
  if (input.thumbnail !== undefined) payload.thumbnail = input.thumbnail;
  if (input.code !== undefined) payload.code = input.code ?? null;
  return payload;
}

export function toArticle(row: ArticleRow): Article {
  return {
    id: row.id,
    title: row.title,
    summary: row.summary,
    content: row.content,
    publishedAt: row.published_at,
    readTime: row.read_time,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function fromArticleUpdate(input: ArticleUpdate): ArticleUpdateRow {
  const payload: ArticleUpdateRow = {};
  if (input.title !== undefined) payload.title = input.title;
  if (input.summary !== undefined) payload.summary = input.summary;
  if (input.content !== undefined) payload.content = input.content;
  if (input.publishedAt !== undefined) payload.published_at = input.publishedAt;
  if (input.readTime !== undefined) payload.read_time = input.readTime;
  if (input.status !== undefined) payload.status = input.status;
  return payload;
}

export function fromArticle(input: ArticleInput): ArticleInsert {
  return {
    title: input.title,
    summary: input.summary,
    content: input.content,
    published_at: input.publishedAt,
    read_time: input.readTime,
    status: input.status,
  };
}
