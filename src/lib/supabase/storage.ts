import type { UploadBucket } from "../../types";

export const uploadBuckets = {
  covers: "portfolio-covers",
  gallery: "portfolio-gallery",
  videos: "portfolio-videos",
  files: "portfolio-files",
} as const satisfies Record<string, UploadBucket>;

export function createStoragePath(folder: string, file: File): string {
  const extension = file.name.split(".").pop() ?? "bin";
  const safeName = file.name
    .replace(`.${extension}`, "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9-_]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .toLowerCase();

  return `${folder}/${Date.now()}-${safeName}.${extension}`;
}
