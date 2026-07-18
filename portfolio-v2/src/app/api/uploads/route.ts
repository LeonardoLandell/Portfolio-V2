import { NextResponse } from "next/server";

import { createAdminClient } from "../../../lib/supabase/admin";
import { UploadRepository } from "../../../repositories/UploadRepository";
import type { UploadBucket } from "../../../types";
import { getId, getListQuery } from "../routeUtils";

function repository() {
  return new UploadRepository(createAdminClient());
}

function handleUploadRouteError(error: unknown, status = 500) {
  console.error(error);

  return NextResponse.json(
    {
      success: false,
      message:
        error instanceof Error ? error.message : "Erro inesperado no upload.",
    },
    { status },
  );
}

export async function GET(request: Request) {
  try {
    const repo = repository();
    const id = getId(request);
    if (id) return NextResponse.json(await repo.read(id));
    const query = getListQuery(request);
    const bucket = (new URL(request.url).searchParams.get("bucket") ??
      undefined) as UploadBucket | undefined;
    return NextResponse.json(await repo.list({ ...query, bucket }));
  } catch (error) {
    return handleUploadRouteError(error);
  }
}

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    const bucket = form.get("bucket");
    const folder = form.get("folder");
    if (!(file instanceof File) || typeof bucket !== "string") {
      return handleUploadRouteError(
        new Error("Arquivo e bucket são obrigatórios."),
        400,
      );
    }
    const repo = repository();
    return NextResponse.json(
      await repo.create(
        file,
        bucket as UploadBucket,
        typeof folder === "string" ? folder : undefined,
      ),
    );
  } catch (error) {
    return handleUploadRouteError(error);
  }
}

export async function PATCH(request: Request) {
  try {
    const id = getId(request);
    if (!id) {
      return handleUploadRouteError(new Error("ID obrigatório."), 400);
    }
    const repo = repository();
    return NextResponse.json(await repo.update(id));
  } catch (error) {
    return handleUploadRouteError(error);
  }
}

export async function DELETE(request: Request) {
  try {
    const id = getId(request);
    if (!id) {
      return handleUploadRouteError(new Error("ID obrigatório."), 400);
    }
    const repo = repository();
    await repo.delete(id);
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return handleUploadRouteError(error);
  }
}
