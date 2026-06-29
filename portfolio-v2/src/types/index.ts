export type ProjectStatus = "active" | "archived" | "draft";
export type ExperimentType = "shader" | "threejs" | "motion" | "canvas";
export type TechnologyCategory = "frontend" | "backend" | "product" | "design" | "tools";
export type ArticleStatus = "published" | "draft";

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
}

export interface Experiment {
  id: string;
  title: string;
  description: string;
  tech: string[];
  type: ExperimentType;
  thumbnail: string;
  code?: string;
}

export interface Technology {
  id: string;
  name: string;
  category: TechnologyCategory;
  level: number; // 1 to 5
  iconName: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  publishedAt: string;
  readTime: string;
  status: ArticleStatus;
}

export interface SystemStats {
  projectsCount: number;
  casesCount: number;
  experimentsCount: number;
  techsCount: number;
  articlesCount: number;
}
