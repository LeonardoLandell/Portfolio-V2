"use client";

import Image from "next/image";
import { useRef, useState } from "react";

import type { Project } from "../../content/types";
import { CaseStudyModal } from "../case-study/CaseStudyModal";

import styles from "../home/Home.module.css";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [isCaseOpen, setIsCaseOpen] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);

  const thumbnail = project.media?.thumbnail;
  const previewVideo = project.media?.previewVideo;

  function playPreview() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    void video.play().catch(() => {
      // Mantém a thumbnail quando o autoplay não é permitido.
    });
  }

  function stopPreview() {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    video.pause();
    video.currentTime = 0;
  }

  function openCaseStudy() {
    stopPreview();
    setIsCaseOpen(true);
  }

  function closeCaseStudy() {
    setIsCaseOpen(false);
  }

  return (
    <>
      <article
        className={styles.card}
        data-has-video={previewVideo ? "true" : undefined}
        onPointerEnter={playPreview}
        onPointerLeave={stopPreview}
        onFocusCapture={playPreview}
        onBlurCapture={stopPreview}
      >
        <div className={styles.media}>
          {thumbnail ? (
            <Image
              src={thumbnail}
              alt={
                project.media?.alt ||
                `${project.title} — imagem de apresentação`
              }
              fill
              sizes="(max-width: 48rem) 100vw, (max-width: 72rem) 50vw, 33vw"
            />
          ) : (
            <span className={styles.mediaPlaceholder}>
              Imagem em preparação
            </span>
          )}

          {previewVideo ? (
            <video
              ref={videoRef}
              src={previewVideo}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              tabIndex={-1}
            />
          ) : null}
        </div>

        <div className={styles.cardBody}>
          <small>
            {project.category} · {project.year}
          </small>

          <h3>{project.title}</h3>

          <p>{project.summary}</p>

          {project.technologies.length > 0 ? (
            <ul
              className={styles.tags}
              aria-label={`Tecnologias utilizadas em ${project.title}`}
            >
              {project.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          ) : null}

          <div className={styles.actions}>
            <button
              type="button"
              onClick={openCaseStudy}
              aria-haspopup="dialog"
              aria-expanded={isCaseOpen}
              aria-controls={isCaseOpen ? "case-study-container" : undefined}
              aria-label={`Abrir case de ${project.title}`}
            >
              Ver case
            </button>

            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver demonstração de ${project.title}`}
              >
                Ver demo ↗
              </a>
            ) : (
              <button
                type="button"
                disabled
                aria-label={`Demonstração de ${project.title} indisponível`}
              >
                Ver demo indisponível
              </button>
            )}
          </div>
        </div>
      </article>

      <CaseStudyModal
        project={isCaseOpen ? project : null}
        onClose={closeCaseStudy}
      />
    </>
  );
}
