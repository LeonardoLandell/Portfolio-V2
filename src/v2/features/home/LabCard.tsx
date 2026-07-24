"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

import type { LabEntry } from "../../content/types";

import { LabModal } from "./LabModal";
import styles from "./Home.module.css";

interface LabCardProps {
  item: LabEntry;
}

const labels = {
  experiment: "Experimento",
  prototype: "Protótipo",
  study: "Estudo",
  poc: "Prova de Conceito",
  tool: "Ferramenta",
} as const;

export function LabCard({ item }: LabCardProps) {
  const [open, setOpen] = useState(false);

  const technologies = useMemo(
    () => [...new Set(item.technologies)],
    [item.technologies],
  );

  const typeLabel =
    labels[item.type as keyof typeof labels] ?? "Experimento";

  return (
    <>
      <article className={styles.card} data-reveal>
        <div className={styles.labMedia}>
          {item.image ? (
            <Image
              src={item.image}
              alt={item.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
            />
          ) : (
            <span className={styles.mediaPlaceholder}>
              Imagem em preparação
            </span>
          )}
        </div>

        <div className={styles.cardMeta}>
          <small>
            {typeLabel} • {item.date}
          </small>
        </div>

        <h3>{item.title}</h3>

        <p className={styles.summary}>{item.summary}</p>

        {technologies.length > 0 && (
          <ul className={styles.techStack}>
            {technologies.slice(0, 5).map((tech) => (
              <li key={`${item.slug}-${tech}`}>{tech}</li>
            ))}
          </ul>
        )}

        <button
          type="button"
          className={styles.primaryButton}
          onClick={() => setOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={open}
        >
          Explorar experimento
        </button>
      </article>

      <LabModal
        open={open}
        item={item}
        onClose={() => setOpen(false)}
      />
    </>
  );
}