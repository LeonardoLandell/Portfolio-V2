"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";

import styles from "../home/Home.module.css";

interface ProjectRevealGridProps {
  children: ReactNode;
}

export function ProjectRevealGrid({ children }: ProjectRevealGridProps) {
  const [isVisible, setIsVisible] = useState(false);

  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;

    if (!grid) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setIsVisible(true);
      return;
    }

    let firstFrame = 0;
    let secondFrame = 0;
    let revealTimer = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          return;
        }

        observer.disconnect();

        /*
         * Espera o navegador pintar o estado inicial antes de
         * adicionar data-visible. Sem isso, a transição pode
         * acontecer antes de o usuário conseguir enxergá-la.
         */
        firstFrame = window.requestAnimationFrame(() => {
          secondFrame = window.requestAnimationFrame(() => {
            revealTimer = window.setTimeout(() => {
              setIsVisible(true);
            }, 120);
          });
        });
      },
      {
        threshold: 0.01,
        rootMargin: "0px 0px -22% 0px",
      },
    );

    observer.observe(grid);

    return () => {
      observer.disconnect();

      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(revealTimer);
    };
  }, []);

  return (
    <div
      ref={gridRef}
      className={styles.projectList}
      data-project-reveal
      data-visible={isVisible ? "true" : undefined}
    >
      {children}
    </div>
  );
}
