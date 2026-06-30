import { NextResponse } from "next/server";

import { createClient } from "../../../lib/supabase/server";
import { ArticleRepository } from "../../../repositories/ArticleRepository";
import type { ArticleInput, ArticleUpdate } from "../../../types";
import { getArticleListQuery, getId, handleRouteError, missingId } from "../routeUtils";

async function repository() {
  return new ArticleRepository(await createClient());
}

export async function GET(request: Request) {
  try {
    const repo = await repository();
    const id = getId(request);
    if (id) return NextResponse.json(await repo.read(id));
    return NextResponse.json(await repo.list(getArticleListQuery(request)));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const repo = await repository();
    const payload = (await request.json()) as ArticleInput;
    return NextResponse.json(await repo.create(payload), { status: 201 });
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const id = getId(request);
    if (!id) return missingId();
    const repo = await repository();
    const payload = (await request.json()) as ArticleUpdate;
    return NextResponse.json(await repo.update(id, payload));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const id = getId(request);
    if (!id) return missingId();
    const repo = await repository();
    await repo.delete(id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return handleRouteError(error);
  }
}
