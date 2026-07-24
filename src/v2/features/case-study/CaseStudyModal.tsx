"use client";

import Image from "next/image";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Github, X } from "lucide-react";

import type { Project } from "../../content/types";

import styles from "./CaseStudyModal.module.css";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

const subscribe = () => {
  return () => {};
};

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const modalRef = useRef<HTMLDivElement>(null);

  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mounted || !project) {
      return;
    }

    const previousBodyOverflow = document.body.style.overflow;

    const previousHtmlOverflow = document.documentElement.style.overflow;

    const previousActiveElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const modal = modalRef.current;

      if (!modal) {
        return;
      }

      const focusableElements = Array.from(
        modal.querySelectorAll<HTMLElement>(
          [
            "a[href]",
            "button:not([disabled])",
            "input:not([disabled])",
            "select:not([disabled])",
            "textarea:not([disabled])",
            '[tabindex]:not([tabindex="-1"])',
          ].join(","),
        ),
      ).filter((element) => {
        return (
          element.tabIndex !== -1 &&
          element.getAttribute("aria-hidden") !== "true"
        );
      });

      if (focusableElements.length === 0) {
        event.preventDefault();
        modal.focus();
        return;
      }

      const firstElement = focusableElements[0];

      const lastElement = focusableElements[focusableElements.length - 1];

      const activeElement = document.activeElement;

      if (!modal.contains(activeElement)) {
        event.preventDefault();
        firstElement.focus();
        return;
      }

      if (event.shiftKey && activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
        return;
      }

      if (!event.shiftKey && activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;

      document.documentElement.style.overflow = previousHtmlOverflow;

      window.clearTimeout(focusTimer);

      window.removeEventListener("keydown", handleKeyDown);

      previousActiveElement?.focus();
    };
  }, [mounted, project, onClose]);

  if (!mounted) {
    return null;
  }

  return createPortal(
    <AnimatePresence>
      {project ? (
        <motion.div
          key={project.slug}
          className={styles.backdrop}
          role="presentation"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 0.28,
            ease: "easeOut",
          }}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onClose();
            }
          }}
        >
          <motion.div
            ref={modalRef}
            id="case-study-container"
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            aria-describedby="case-study-summary"
            tabIndex={-1}
            initial={{
              opacity: 0,
              y: 50,
              scale: 0.985,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 35,
              scale: 0.985,
            }}
            transition={{
              duration: 0.45,
              ease: [0.16, 1, 0.3, 1],
            }}
            onClick={(event) => {
              event.stopPropagation();
            }}
          >
            <header className={styles.header}>
              <div className={styles.topbar}>
                <span className={styles.chapter}>
                  CASE STUDY / {project.year}
                </span>

                <button
                  ref={closeButtonRef}
                  type="button"
                  className={styles.close}
                  onClick={onClose}
                  aria-label={`Fechar case de ${project.title}`}
                >
                  <span>Fechar</span>

                  <X size={16} aria-hidden="true" />
                </button>
              </div>

              <div className={styles.hero}>
                <div className={styles.meta}>
                  <span>{project.category}</span>

                  <span>{project.technologies.join(" · ")}</span>
                </div>

                <h2 id="case-study-title" className={styles.title}>
                  {project.title}
                </h2>

                <p id="case-study-summary" className={styles.summary}>
                  {project.summary}
                </p>
              </div>
            </header>

            <div className={styles.body}>
              {project.caseStudy.map((section, sectionIndex) => (
                <section
                  id={section.id}
                  className={styles.section}
                  key={section.id}
                >
                  <div className={styles.sectionIndex}>
                    <span>{String(sectionIndex + 1).padStart(2, "0")}</span>

                    <span>{section.eyebrow}</span>
                  </div>

                  <div className={styles.sectionContent}>
                    <h3>{section.title}</h3>

                    <div className={styles.paragraphs}>
                      {section.body.map((paragraph, paragraphIndex) => (
                        <p key={`${section.id}-${paragraphIndex}`}>
                          {paragraph}
                        </p>
                      ))}
                    </div>

                    {section.media?.length ? (
                      <div className={styles.gallery}>
                        {section.media.map((media, mediaIndex) => {
                          const mediaKey =
                            media.thumbnail ??
                            media.previewVideo ??
                            `${section.id}-${mediaIndex}`;

                          return (
                            <figure className={styles.media} key={mediaKey}>
                              {media.thumbnail ? (
                                <Image
                                  src={media.thumbnail}
                                  alt={
                                    media.alt ||
                                    `${project.title} — mídia do projeto`
                                  }
                                  fill
                                  sizes="
                                        (max-width: 48rem) 100vw,
                                        (max-width: 72rem) 80vw,
                                        50vw
                                      "
                                />
                              ) : null}

                              {media.previewVideo ? (
                                <video
                                  src={media.previewVideo}
                                  controls
                                  preload="metadata"
                                  playsInline
                                />
                              ) : null}
                            </figure>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                </section>
              ))}
            </div>

            <footer className={styles.footer}>
              <div>
                <span className={styles.footerLabel}>Projeto</span>

                <strong>{project.title}</strong>
              </div>

              <div className={styles.actions}>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.secondaryAction}
                    aria-label={`Abrir repositório de ${project.title}`}
                  >
                    <Github size={16} aria-hidden="true" />

                    <span>Repositório</span>
                  </a>
                ) : null}

                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.primaryAction}
                    aria-label={`Abrir demonstração de ${project.title}`}
                  >
                    <span>Ver projeto</span>

                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </footer>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>,
    document.body,
  );
}
