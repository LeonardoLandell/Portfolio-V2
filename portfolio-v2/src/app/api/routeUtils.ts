import { NextResponse } from "next/server";

import type { ArticleStatus, ListQuery, ProjectStatus } from "../../types";

export function getId(request: Request): string | null {
  return new URL(request.url).searchParams.get("id");
}

function readListQuery(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const limitValue = searchParams.get("limit");
  return {
    search: searchParams.get("search") ?? undefined,
    status: searchParams.get("status") ?? undefined,
    limit: limitValue ? Number(limitValue) : undefined,
  };
}

function toArticleStatus(status: string | undefined): ArticleStatus | undefined {
  if (status === "published" || status === "draft") return status;
  return undefined;
}

function toProjectStatus(status: string | undefined): ProjectStatus | undefined {
  if (status === "active" || status === "archived" || status === "draft") return status;
  return undefined;
}

export function getListQuery(request: Request): ListQuery {
  return readListQuery(request);
}

export function getArticleListQuery(request: Request): ListQuery<ArticleStatus> {
  const query = readListQuery(request);
  return { ...query, status: toArticleStatus(query.status) };
}

export function getProjectListQuery(request: Request): ListQuery<ProjectStatus> {
  const query = readListQuery(request);
  return { ...query, status: toProjectStatus(query.status) };
}

export function missingId() {
  return NextResponse.json({ error: "ID obrigatório." }, { status: 400 });
}

export function handleRouteError(error: unknown) {
  const message = error instanceof Error ? error.message : "Erro inesperado.";
  console.error(error);
  return NextResponse.json({ error: message }, { status: 500 });
}
