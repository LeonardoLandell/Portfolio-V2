import { NextResponse } from "next/server";

import { createClient } from "../../../lib/supabase/server";
import { TechnologyRepository } from "../../../repositories/TechnologyRepository";
import type { TechnologyInput, TechnologyUpdate } from "../../../types";
import { getId, getListQuery, handleRouteError, missingId } from "../routeUtils";

async function repository() {
  return new TechnologyRepository(await createClient());
}

export async function GET(request: Request) {
  try {
    const repo = await repository();
    const id = getId(request);
    if (id) return NextResponse.json(await repo.read(id));
    return NextResponse.json(await repo.list(getListQuery(request)));
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const repo = await repository();
    const payload = (await request.json()) as TechnologyInput;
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
    const payload = (await request.json()) as TechnologyUpdate;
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
