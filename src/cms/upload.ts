import "server-only";

import { randomUUID } from "node:crypto";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const MAX_FILE_SIZE = {
  image: 10 * 1024 * 1024,
  video: 150 * 1024 * 1024,
} as const;
const uploadRoot = path.join(process.cwd(), "public", "uploads");
const supportedScopes = new Set(["projects", "cases", "labs"]);

const supportedExtensions = {
  image: new Set(["jpg", "jpeg", "png", "webp", "avif"]),
  video: new Set(["mp4", "webm", "mov"]),
} as const;

const supportedMimeTypes = {
  image: new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  video: new Set(["video/mp4", "video/webm", "video/quicktime"]),
} as const;

export type UploadMediaType = keyof typeof supportedExtensions;
export type UploadScope = "projects" | "cases" | "labs";

export type StoredUpload = {
  path: string;
  mediaType: UploadMediaType;
  size: number;
};

export type StoreUploadInput = {
  file: File;
  mediaType: UploadMediaType;
  scope: UploadScope;
  slug: string;
  kind: string;
};

export function isStoredUploadPath(publicPath: string) {
  if (!publicPath.startsWith("/uploads/")) return false;
  const absolutePath = path.resolve(process.cwd(), "public", publicPath.slice(1));
  return absolutePath.startsWith(`${uploadRoot}${path.sep}`);
}

export async function removeStoredUploads(publicPaths: string[]) {
  const uniquePaths = [...new Set(publicPaths)];

  await Promise.all(uniquePaths.map(async (publicPath) => {
    if (!isStoredUploadPath(publicPath)) return;
    const absolutePath = path.resolve(process.cwd(), "public", publicPath.slice(1));

    try {
      await unlink(absolutePath);
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    }
  }));
}

function safeSegment(value: string, fallback: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "") || fallback;
}

function validateFile(file: File, mediaType: UploadMediaType) {
  if (!file.size) throw new Error("Arquivo vazio.");
  if (file.size > MAX_FILE_SIZE[mediaType]) {
    throw new Error(`Arquivo excede ${mediaType === "image" ? "10" : "150"} MB.`);
  }

  const extension = path.extname(file.name).slice(1).toLowerCase();
  if (!supportedExtensions[mediaType].has(extension)) {
    throw new Error(`Extensão .${extension || "desconhecida"} não permitida para ${mediaType === "image" ? "imagem" : "vídeo"}.`);
  }

  if (
    file.type &&
    file.type !== "application/octet-stream" &&
    !supportedMimeTypes[mediaType].has(file.type)
  ) {
    throw new Error(`Tipo ${file.type} não permitido para ${mediaType === "image" ? "imagem" : "vídeo"}.`);
  }

  return extension;
}

export async function storeUpload({
  file,
  mediaType,
  scope,
  slug,
  kind,
}: StoreUploadInput): Promise<StoredUpload> {
  if (!supportedScopes.has(scope)) throw new Error("Destino de upload inválido.");
  if (!(mediaType in supportedExtensions)) throw new Error("Tipo de mídia inválido.");
  const extension = validateFile(file, mediaType);
  const safeSlug = safeSegment(slug, "sem-slug");
  const safeKind = safeSegment(kind, mediaType);
  const directory = path.join(uploadRoot, scope, safeSlug);
  const filename = `${safeKind}-${Date.now()}-${randomUUID().slice(0, 8)}.${extension}`;

  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, filename), Buffer.from(await file.arrayBuffer()));

  return {
    path: `/uploads/${scope}/${safeSlug}/${filename}`,
    mediaType,
    size: file.size,
  };
}
