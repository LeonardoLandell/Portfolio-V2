import { NextResponse } from "next/server";

export function getId(request: Request): string | null {
  return new URL(request.url).searchParams.get("id");
}

export function getListQuery(request: Request) {
  const searchParams = new URL(request.url).searchParams;
  const limitValue = searchParams.get("limit");
  return {
    search: searchParams.get("search") ?? undefined,
    status: searchParams.get("status") ?? undefined,
    limit: limitValue ? Number(limitValue) : undefined,
  };
}

export function missingId() {
  return NextResponse.json({ error: "ID obrigatório." }, { status: 400 });
}

export function handleRouteError(error: unknown) {
  const message = error instanceof Error ? error.message : "Erro inesperado.";
  console.error(error);
  return NextResponse.json({ error: message }, { status: 500 });
}
