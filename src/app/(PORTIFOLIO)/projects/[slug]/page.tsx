import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPublicProject, getPublicProjects } from "@/cms/service";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProject(slug);

  return project
    ? {
        title: project.title,
        description: project.summary,
      }
    : {};
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const projects = await getPublicProjects();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main style={{ padding: "4rem" }}>
      <h1>{project.title}</h1>
      <p>{project.summary}</p>
    </main>
  );
}
