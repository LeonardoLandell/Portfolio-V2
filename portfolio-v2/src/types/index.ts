import type { IconName } from "../components/LucidIcon";

export type ProjectStatus = "active" | "archived" | "draft";
export type ExperimentType = "shader" | "threejs" | "motion" | "canvas";
export type TechnologyCategory = "frontend" | "backend" | "product" | "design" | "tools";
export type ArticleStatus = "published" | "draft";
export type UploadBucket = "portfolio-covers" | "portfolio-gallery" | "portfolio-videos" | "portfolio-files";

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  problem: string;
  solution: string;
  stack: string[];
  thumbnail: string;
  gallery: string[];
  status: ProjectStatus;
  date: string;
  links: {
    live?: string;
    github?: string;
  };
  tags: string[];
  isCaseStudy: boolean;
  context: string;
  results: string[];
  featured?: boolean;
  sortOrder?: number;
  publishedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export type ProjectInput = Omit<Project, "id" | "createdAt" | "updatedAt">;
export type ProjectUpdate = Partial<ProjectInput>;

export interface Technology {
  id: string;
  name: string;
  category: TechnologyCategory;
  level: number;
  iconName: IconName;
  createdAt?: string;
  updatedAt?: string;
}

export type TechnologyInput = Omit<Technology, "id" | "createdAt" | "updatedAt">;
export type TechnologyUpdate = Partial<TechnologyInput>;

export interface Tag {
  id: string;
  name: string;
  slug: string;
  createdAt?: string;
  updatedAt?: string;
}

export type TagInput = Omit<Tag, "id" | "createdAt" | "updatedAt">;
export type TagUpdate = Partial<TagInput>;

export interface GalleryImage {
  id: string;
  projectId: string;
  url: string;
  alt?: string;
  sortOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export type GalleryImageInput = Omit<GalleryImage, "id" | "createdAt" | "updatedAt">;
export type GalleryImageUpdate = Partial<GalleryImageInput>;

export interface Upload {
  id: string;
  bucket: UploadBucket;
  path: string;
  publicUrl: string;
  filename: string;
  contentType: string;
  size: number;
  createdAt?: string;
}

export interface Experiment {
  id: string;
  title: string;
  description: string;
  tech: string[];
  type: ExperimentType;
  thumbnail: string;
  code?: string;
  createdAt?: string;
  updatedAt?: string;
}

export type ExperimentInput = Omit<Experiment, "id" | "createdAt" | "updatedAt">;
export type ExperimentUpdate = Partial<ExperimentInput>;

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishedAt: string;
  readTime: string;
  status: ArticleStatus;
  createdAt?: string;
  updatedAt?: string;
}

export type ArticleInput = Omit<Article, "id" | "createdAt" | "updatedAt">;
export type ArticleUpdate = Partial<ArticleInput>;

export interface SystemStats {
  projectsCount: number;
  casesCount: number;
  experimentsCount: number;
  techsCount: number;
  articlesCount: number;
}

export interface ListQuery<TStatus extends string = string> {
  search?: string;
  status?: TStatus;
  limit?: number;
}

export interface ServiceResult<T> {
  data: T;
}
