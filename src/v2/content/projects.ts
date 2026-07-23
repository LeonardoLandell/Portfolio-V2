import type { Project } from "./types";

// Fonte única de conteúdo. Futuramente este adapter poderá consumir o CMS interno.
export const projects: readonly Project[] = [];

export function getProject(slug: string): Project | undefined {
  return (projects as readonly Project[]).find((project) => project.slug === slug);
}
