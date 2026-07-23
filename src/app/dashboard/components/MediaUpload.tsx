"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { uploadMediaAction } from "../actions";
import styles from "../Dashboard.module.css";

type MediaUploadProps = {
  accept: "image" | "video";
  initialValue?: string | string[];
  kind: string;
  label: string;
  multiple?: boolean;
  name: string;
  scope: "projects" | "cases" | "labs";
  wide?: boolean;
};

const acceptTypes = {
  image: ".jpg,.jpeg,.png,.webp,.avif",
  video: ".mp4,.webm,.mov",
};

const maxFileSize = {
  image: 10 * 1024 * 1024,
  video: 150 * 1024 * 1024,
} as const;

export function MediaUpload({
  accept,
  initialValue = "",
  kind,
  label,
  multiple = false,
  name,
  scope,
  wide,
}: MediaUploadProps) {
  const initialPaths = Array.isArray(initialValue)
    ? initialValue
    : initialValue
      ? [initialValue]
      : [];
  const [paths, setPaths] = useState(initialPaths);
  const [status, setStatus] = useState("");
  const [uploading, setUploading] = useState(false);
  const hiddenInput = useRef<HTMLInputElement>(null);
  const mounted = useRef(false);
  const serializedPaths = paths.join("\n");

  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    hiddenInput.current?.dispatchEvent(new Event("input", { bubbles: true }));
  }, [serializedPaths]);

  const upload = async (files: FileList | null) => {
    if (!files?.length) return;
    const selectedFiles = Array.from(files);
    const oversizedFile = selectedFiles.find((file) => file.size > maxFileSize[accept]);

    if (oversizedFile) {
      setStatus(`O arquivo ${oversizedFile.name} excede o limite de ${accept === "image" ? "10" : "150"} MB.`);
      return;
    }

    const form = hiddenInput.current?.form;
    const slug = String(
      new FormData(form ?? undefined).get("slug") ||
      new FormData(form ?? undefined).get("title") ||
      "",
    ).trim();

    if (!slug) {
      setStatus("Informe o nome ou slug antes de selecionar a mídia.");
      return;
    }

    setUploading(true);
    setStatus("Enviando…");
    try {
      const uploadedPaths: string[] = [];
      for (const file of selectedFiles) {
        const data = new FormData();
        data.set("file", file);
        data.set("mediaType", accept);
        data.set("scope", scope);
        data.set("slug", slug);
        data.set("kind", kind);
        const result = await uploadMediaAction(data);
        uploadedPaths.push(result.path);
      }
      setPaths((current) => multiple ? [...current, ...uploadedPaths] : uploadedPaths.slice(-1));
      setStatus(`${uploadedPaths.length} arquivo${uploadedPaths.length > 1 ? "s" : ""} enviado${uploadedPaths.length > 1 ? "s" : ""}.`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Falha ao enviar arquivo.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={`${styles.field} ${wide ? styles.wide : ""}`}>
      <span>{label}</span>
      <input ref={hiddenInput} type="hidden" name={name} value={serializedPaths} />
      <input
        type="file"
        accept={acceptTypes[accept]}
        multiple={multiple}
        disabled={uploading}
        onChange={(event) => {
          void upload(event.currentTarget.files);
          event.currentTarget.value = "";
        }}
      />
      {paths.length > 0 && (
        <div className={styles.mediaPreviews}>
          {paths.map((publicPath) => (
            <figure className={styles.mediaPreview} key={publicPath}>
              {accept === "image" ? (
                <Image src={publicPath} alt="" width={640} height={360} />
              ) : (
                <video src={publicPath} controls muted preload="metadata" />
              )}
              <figcaption>
                <small>{publicPath}</small>
                <button
                  type="button"
                  onClick={() => setPaths((current) => current.filter((item) => item !== publicPath))}
                >
                  Remover
                </button>
              </figcaption>
            </figure>
          ))}
        </div>
      )}
      {status && <small aria-live="polite">{status}</small>}
    </div>
  );
}
