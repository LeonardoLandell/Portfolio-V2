import type { Article, Experiment, Project, Technology } from "../types";

export const initialProjects: Project[] = [];
export const initialExperiments: Experiment[] = [];

export const initialTechnologies: Technology[] = [
  { id: "tech1", name: "React", category: "frontend", level: 5, iconName: "Atom" },
  { id: "tech2", name: "TypeScript", category: "frontend", level: 5, iconName: "ShieldCheck" },
  { id: "tech3", name: "Three.js / WebGL", category: "frontend", level: 4, iconName: "Boxes" },
  { id: "tech4", name: "Motion (Framer)", category: "frontend", level: 5, iconName: "Sparkles" },
  { id: "tech5", name: "Tailwind CSS", category: "frontend", level: 5, iconName: "Palette" },
  { id: "tech6", name: "Node.js", category: "backend", level: 5, iconName: "Server" },
  { id: "tech7", name: "Express / Fastify", category: "backend", level: 5, iconName: "Cpu" },
  { id: "tech8", name: "PostgreSQL / SQL", category: "backend", level: 4, iconName: "Database" },
  { id: "tech9", name: "Redis", category: "backend", level: 4, iconName: "Zap" },
  { id: "tech10", name: "WebSockets", category: "backend", level: 5, iconName: "Activity" },
  { id: "tech11", name: "Product Thinking", category: "product", level: 5, iconName: "Briefcase" },
  { id: "tech12", name: "UX/UI Design", category: "design", level: 5, iconName: "PenTool" },
  { id: "tech13", name: "Interactive Prototyping", category: "design", level: 5, iconName: "Figma" },
  { id: "tech14", name: "Performance Budgeting", category: "product", level: 5, iconName: "Gauge" },
  { id: "tech15", name: "Git / GitHub", category: "tools", level: 5, iconName: "GitBranch" },
  { id: "tech16", name: "Vite / Esbuild", category: "tools", level: 5, iconName: "Wrench" },
  { id: "tech17", name: "Docker", category: "tools", level: 4, iconName: "Layers" },
];

export const initialArticles: Article[] = [];
