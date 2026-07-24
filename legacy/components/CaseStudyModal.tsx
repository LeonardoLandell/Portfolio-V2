"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { ArrowRight, Code, Cpu, ShieldCheck, X } from "lucide-react";

import type { Project } from "../../src/v2/content/types";

import styles from "./CaseStudyModal.module.css";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

function getChapterNumber(projectSlug: string): number {
  switch (projectSlug) {
    case "curaflow":
      return 1;

    case "forecast-os":
      return 2;

    case "project-os":
      return 3;

    case "maison-noire":
      return 4;

    default:
      return 5;
  }
}

export default function CaseStudyModal({
  project,
  onClose,
}: CaseStudyModalProps) {
  const [mounted, setMounted] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const modalElement = modalRef.current;

      if (!modalElement) {
        return;
      }

      const focusableElements = Array.from(
        modalElement.querySelectorAll<HTMLElement>(
          [
            "a[href]",
            "button:not([disabled])",
            "input:not([disabled])",
            "select:not([disabled])",
            "textarea:not([disabled])",
            '[tabindex]:not([tabindex="-1"])',
          ].join(","),
        ),
      );

      if (focusableElements.length === 0) {
        event.preventDefault();
        modalElement.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (!modalElement.contains(document.activeElement)) {
        event.preventDefault();
        firstElement.focus();
        return;
      }

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
        return;
      }

      if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    return () => {
      document.body.style.overflow = previousBodyOverflow;

      document.documentElement.style.overflow = previousHtmlOverflow;

      window.removeEventListener("keydown", handleKeyDown);

      window.clearTimeout(focusTimer);

      previousActiveElement?.focus();
    };
  }, [mounted, project, onClose]);

  if (!mounted || !project) {
    return null;
  }

  const chapterNumber = getChapterNumber(project.slug);
  const caseSections = project.caseStudy ?? [];

  const getSectionText = (...sectionIds: string[]): string => {
    const section = caseSections.find((item) => sectionIds.includes(item.id));

    return section?.body?.filter(Boolean).join("\n\n").trim() ?? "";
  };

  const overview = getSectionText("description", "summary") || project.summary;

  const challenge =
    getSectionText("problem", "research", "architecture") ||
    "Os desafios técnicos deste projeto estão sendo documentados.";

  const solution =
    getSectionText("design", "development", "results") ||
    "A solução técnica deste projeto está sendo documentada.";

  const technologies = project.technologies ?? [];

  return createPortal(
    <motion.div
      className={styles.backdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      role="presentation"
    >
      <motion.div
        ref={modalRef}
        className={styles.modal}
        id="case-study-container"
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        aria-describedby="case-study-description"
        tabIndex={-1}
        initial={{
          y: 60,
          opacity: 0,
          scale: 0.98,
        }}
        animate={{
          y: 0,
          opacity: 1,
          scale: 1,
        }}
        exit={{
          y: 60,
          opacity: 0,
          scale: 0.98,
        }}
        transition={{
          duration: 0.48,
          ease: [0.16, 1, 0.3, 1],
        }}
        onClick={(event) => {
          event.stopPropagation();
        }}
      >
        <main className={styles.main}>
          <div className={styles.topbar}>
            <span className={styles.chapter}>
              CAPÍTULO // {String(chapterNumber).padStart(2, "0")}
            </span>

            <button
              ref={closeButtonRef}
              type="button"
              className={styles.close}
              id="close-case-study"
              onClick={onClose}
              aria-label="Fechar case e voltar ao portfólio"
            >
              <X size={12} aria-hidden="true" />

              <span className={styles.closeDesktop}>VOLTAR AO PORTFÓLIO</span>

              <span className={styles.closeMobile}>FECHAR</span>
            </button>
          </div>

          <p className={styles.category}>{project.category}</p>

          <h2 id="case-study-title" className={styles.title}>
            {project.title}
          </h2>

          <p id="case-study-description" className={styles.description}>
            {project.summary}
          </p>

          <div className={styles.sections}>
            <section className={styles.section}>
              <h3 className={styles.sectionHeading}>
                <Cpu
                  size={13}
                  className={styles.overviewIcon}
                  aria-hidden="true"
                />
                VISÃO GERAL DO PRODUTO
              </h3>

              <p className={styles.sectionText}>{overview}</p>
            </section>

            <section className={styles.section}>
              <h3 className={styles.sectionHeading}>
                <Code
                  size={13}
                  className={styles.challengeIcon}
                  aria-hidden="true"
                />
                O DESAFIO DE ENGENHARIA
              </h3>

              <p className={styles.sectionText}>{challenge}</p>
            </section>

            <section className={styles.section}>
              <h3 className={styles.sectionHeading}>
                <ShieldCheck
                  size={13}
                  className={styles.solutionIcon}
                  aria-hidden="true"
                />
                A SOLUÇÃO ESTRATÉGICA &amp; TÉCNICA
              </h3>

              <p className={styles.sectionText}>{solution}</p>
            </section>
          </div>
        </main>

        <aside className={styles.sidebar}>
          <div>
            <div className={styles.metaBlock}>
              <h4 className={styles.metaLabel}>DATA / ANO</h4>

              <p className={styles.year}>{project.year}</p>
            </div>

            <div className={styles.metaBlock}>
              <h4 className={styles.metaLabel}>PAPEL / ATUAÇÃO</h4>

              <p className={styles.role}>
                Product Engineer · Front-end · UX/UI
              </p>
            </div>

            {technologies.length > 0 && (
              <div className={styles.metaBlock}>
                <h4 className={styles.metaLabel}>TECNOLOGIAS</h4>

                <ul className={styles.tags}>
                  {technologies.map((technology) => (
                    <li key={technology} className={styles.tag}>
                      {technology}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {project.githubUrl && (
            <div className={styles.repository}>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.repositoryLink}
                aria-label={`Explorar repositório do projeto ${project.title}`}
              >
                <span>EXPLORAR REPOSITÓRIO</span>

                <ArrowRight size={13} aria-hidden="true" />
              </a>

              <p className={styles.repositoryNote}>
                ACESSAR CÓDIGO-FONTE DO PROJETO
              </p>
            </div>
          )}
        </aside>
      </motion.div>
    </motion.div>,
    document.body,
  );
}
