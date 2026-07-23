"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Project } from "../../content/types";
import styles from "../home/Home.module.css";

export function ProjectCard({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const hasGallery = project.caseStudy.some((section) => section.media?.length);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.body.style.overflow = "hidden";
    addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", close);
    };
  }, [open]);
  const play = () => video.current?.play().catch(() => undefined);
  const stop = () => {
    video.current?.pause();
    if (video.current) video.current.currentTime = 0;
  };
  return (
    <>
      <article
        className={styles.card}
        data-reveal
        data-visible="true"
        data-has-video={project.media.previewVideo ? "true" : undefined}
        onPointerEnter={play}
        onPointerLeave={stop}
      >
        <div className={styles.media}>
          {project.media.thumbnail ? (
            <Image
              src={project.media.thumbnail}
              alt={project.media.alt}
              fill
              sizes="(max-width: 48rem) calc(100vw - 2rem), (max-width: 72rem) 50vw, (max-width: 100rem) 33vw, 30rem"
            />
          ) : (
            <span className={styles.mediaPlaceholder}>
              Imagem em preparação
            </span>
          )}
          {project.media.previewVideo && (
            <video
              ref={video}
              src={project.media.previewVideo}
              muted
              loop
              playsInline
              preload="metadata"
            />
          )}
        </div>
        <div className={styles.cardBody}>
          <small>
            {project.category} · {project.year}
          </small>
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <ul className={styles.tags} aria-label="Tecnologias">
            {project.technologies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <div className={styles.actions}>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={open}
            >
              Ver case
            </button>
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ver demo de ${project.title}`}
              >
                Ver demo ↗
              </a>
            ) : (
              <button type="button" disabled>
                Ver demo indisponível
              </button>
            )}
          </div>
        </div>
      </article>
      {open && (
        <div
          className={styles.modalBackdrop}
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <section
            className={styles.caseModal}
            data-native-scroll
            role="dialog"
            aria-modal="true"
            aria-labelledby={`case-${project.slug}`}
          >
            <button
              className={styles.modalClose}
              onClick={() => setOpen(false)}
              aria-label="Fechar case"
            >
              ×
            </button>
            <header>
              <small>
                {project.category} · {project.year}
              </small>
              <h2 id={`case-${project.slug}`}>{project.title}</h2>
              <p>{project.summary}</p>
              <ul className={styles.tags}>
                {project.technologies.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </header>
            <div className={styles.modalHero}>
              {project.heroImage ? (
                <Image
                  src={project.heroImage}
                  alt={`${project.title} — imagem hero`}
                  fill
                  sizes="(max-width: 48rem) 100vw, 72rem"
                />
              ) : (
                <span className={styles.mediaPlaceholder}>
                  Hero em preparação
                </span>
              )}
            </div>
            {project.caseStudy.map((section) => (
              <article className={styles.modalSection} key={section.id}>
                <small>{section.eyebrow}</small>
                <h3>{section.title}</h3>
                <div className={styles.editorialText}>
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {section.media?.length ? (
                  <div className={styles.modalGallery}>
                    {section.media.map((media, index) => (
                      <figure
                        key={`${media.thumbnail ?? media.previewVideo}-${index}`}
                      >
                        {media.previewVideo ? (
                          <video
                            src={media.previewVideo}
                            controls
                            preload="metadata"
                            playsInline
                          />
                        ) : media.thumbnail ? (
                          <Image
                            src={media.thumbnail}
                            alt={media.alt}
                            fill
                            sizes="(max-width: 48rem) calc(100vw - 2rem), 45vw"
                          />
                        ) : (
                          <span className={styles.mediaPlaceholder}>
                            Mídia em preparação
                          </span>
                        )}
                      </figure>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
            {!hasGallery && (
              <article className={styles.modalSection}>
                <small>Galeria</small>
                <h3>Em detalhe</h3>
                <div className={styles.modalGallery}>
                  <figure>
                    <span className={styles.mediaPlaceholder}>
                      Galeria em preparação
                    </span>
                  </figure>
                </div>
              </article>
            )}
            <footer>
              {project.links.map((link) => (
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  key={`${link.label}-${link.url}`}
                >
                  {link.label} ↗
                </a>
              ))}
            </footer>
          </section>
        </div>
      )}
    </>
  );
}
