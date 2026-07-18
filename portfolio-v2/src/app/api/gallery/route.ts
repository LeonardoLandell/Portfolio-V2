import { NextResponse } from "next/server";

import { createClient } from "../../../lib/supabase/server";
import { GalleryRepository } from "../../../repositories/GalleryRepository";
import type { GalleryImageInput, GalleryImageUpdate } from "../../../types";
import { getId, getListQuery, handleRouteError, missingId } from "../routeUtils";

async function repository() {
  return new GalleryRepository(await createClient());
}

export async function GET(request: Request) {
  try {
    const repo = await repository();
    const id = getId(request);
    if (id) return NextResponse.json(await repo.read(id));
    const query = getListQuery(request);
    const projectId = new URL(request.url).searchParams.get("projectId") ?? undefined;
    return NextResponse.json(await repo.list({ ...query, projectId }));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const repo = await repository();
    const payload = (await request.json()) as GalleryImageInput;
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
    const payload = (await request.json()) as GalleryImageUpdate;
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
