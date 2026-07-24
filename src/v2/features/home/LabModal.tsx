"use client";

import { useEffect, useMemo } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";

import type { LabEntry } from "../../content/types";

import styles from "./LabModal.module.css";

interface LabModalProps {
  open: boolean;
  item: LabEntry | null;
  onClose: () => void;
}

export function LabModal({
  open,
  item,
  onClose,
}: LabModalProps) {
  const technologies = useMemo(
    () => (item ? [...new Set(item.technologies)] : []),
    [item],
  );

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!item) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.modal}
            initial={{
              opacity: 0,
              y: 40,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            exit={{
              opacity: 0,
              y: 30,
              scale: 0.98,
            }}
            transition={{
              duration: 0.35,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <header className={styles.header}>
              <div>
                <small>LAB PROJECT</small>

                <h2>{item.title}</h2>
              </div>

              <button
                type="button"
                className={styles.close}
                onClick={onClose}
                aria-label="Fechar"
              >
                <X size={18} />
              </button>
            </header>

            {item.image && (
              <div className={styles.hero}>
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="100vw"
                />
              </div>
            )}

            <div className={styles.tech}>
              {technologies.map((tech) => (
                <span key={`${item.slug}-${tech}`}>
                  {tech}
                </span>
              ))}
            </div>

            {(item.overview ?? item.summary) && (
              <section className={styles.section}>
                <h3>Visão Geral</h3>
                <p>{(item.overview ?? item.summary)}</p>
              </section>
            )}

            {(item.objective ?? item.summary) && (
              <section className={styles.section}>
                <h3>Objetivo</h3>
                <p>{(item.objective ?? item.summary)}</p>
              </section>
            )}

            {(item.experiment ?? item.summary) && (
              <section className={styles.section}>
                <h3>Experimento</h3>
                <p>{(item.experiment ?? item.summary)}</p>
              </section>
            )}

            {item.gallery?.length && (
              <section className={styles.section}>
                <h3>Galeria</h3>

                <div className={styles.gallery}>
                  {(item.gallery ?? []).map((image) => (
                    <figure
                      key={image}
                      className={styles.galleryItem}
                    >
                      <Image
                        src={image}
                        alt={item.title}
                        width={1200}
                        height={700}
                      />
                    </figure>
                  ))}
                </div>
              </section>
            )}

            {Boolean(item.roadmap?.length) && (
              <section className={styles.section}>
                <h3>Roadmap</h3>

                <ul className={styles.roadmap}>
                  {(item.roadmap ?? []).map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </section>
            )}

            {item.links?.length && (
              <footer className={styles.footer}>
                {(item.links ?? []).map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>{link.label}</span>

                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </footer>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}