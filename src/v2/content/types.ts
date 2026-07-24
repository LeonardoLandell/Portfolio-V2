export type ProjectMedia = {
  thumbnail?: string;
  previewVideo?: string;
  alt: string;
};

export type CaseStudySection = {
  id:
    | "summary"
    | "description"
    | "problem"
    | "research"
    | "design"
    | "architecture"
    | "development"
    | "results"
    | "gallery"
    | "learnings";
  eyebrow: string;
  title: string;
  body: readonly string[];
  media?: readonly ProjectMedia[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  technologies: readonly string[];
  heroImage?: string;
  media: ProjectMedia;
  demoUrl?: string;
  githubUrl?: string;
  caseUrl?: string;
  links: readonly { label: string; url: string }[];
  caseStudy: readonly CaseStudySection[];
};

export type LabEntry = {

  slug: string;
  title: string;
  type: "experiment" | "prototype" | "study" | "poc" | "tool";
  status: "active" | "paused" | "archived";

  summary: string;

  technologies: readonly string[];

  overview?: string;
  objective?: string;
  experiment?: string;

  heroImage?: string;

  gallery?: readonly string[];

  roadmap?: readonly string[];

  links?: readonly {
    label: string;
    url: string;
  }[];
date?: string;
  image?: string;
};
