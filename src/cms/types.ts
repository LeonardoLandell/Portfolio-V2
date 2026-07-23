export type CmsStatus = "draft" | "published" | "archived";
export type CmsLink = { label: string; url: string };
export type CmsPrinciple = { id: string; title: string; description: string; order: number };
export type CmsMarquee = {
  lines: string[];
  speeds: number[];
  directions: ("normal" | "reverse")[];
  switchDuration: number;
  animation: "continuous" | "alternate";
};
export type CmsHero = {
  firstName: string;
  lastName: string;
  role: string;
  manifesto: string;
  primaryCtaLabel: string;
  primaryCtaUrl: string;
  secondaryCtaLabel: string;
  secondaryCtaUrl: string;
  principles: CmsPrinciple[];
  marquee: CmsMarquee;
};
export type CmsProject = {
  id: string; title: string; slug: string; shortDescription: string; fullDescription: string;
  stack: string[]; category: string; status: CmsStatus; year: string; heroImage: string; thumbnail: string;
  previewVideo: string; githubUrl: string; demoUrl: string; caseUrl: string; caseId: string;
  order: number; featured: boolean; technologies: string[]; tags: string[];
  objective: string; challenges: string; solution: string; process: string; results: string;
  learnings: string; gallery: string[]; createdAt: string; updatedAt: string;
};
export type CmsCase = {
  id: string; title: string; slug: string; projectId: string; summary: string; problem: string;
  research: string; architecture: string; design: string; development: string; results: string;
  learnings: string; gallery: string[]; videos: string[]; links: CmsLink[]; status: CmsStatus;
  createdAt: string; updatedAt: string;
};
export type CmsLab = {
  id: string; title: string; slug: string; description: string; category: string; status: CmsStatus;
  image: string; technologies: string[]; caseContent: string; gallery: string[]; date: string;
  links: CmsLink[]; order: number; createdAt: string; updatedAt: string;
};
export type CmsSections = {
  aboutTitle: string; aboutBody: string; contactTitle: string; contactEmail: string;
  availability: string; linkedinUrl: string; githubUrl: string; whatsappUrl: string;
};
export type CmsStore = {
  hero: CmsHero; sections: CmsSections; projects: CmsProject[]; cases: CmsCase[];
  labs: CmsLab[]; updatedAt: string;
};
export type CmsEntity = "projects" | "cases" | "labs";
