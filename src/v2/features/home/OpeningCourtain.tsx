"use client";

import { useEffect, useState } from "react";

import styles from "./Home.module.css";

const REMOVE_AFTER_MS = 2100;

export function OpeningCurtain() {
  const [isOpening, setIsOpening] = useState(false);
  const [isMounted, setIsMounted] = useState(true);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      setIsMounted(false);
      return;
    }

    let firstFrame = 0;
    let secondFrame = 0;
    let removalTimer = 0;

    firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        setIsOpening(true);
        removalTimer = window.setTimeout(() => {
          setIsMounted(false);
        }, REMOVE_AFTER_MS);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      window.cancelAnimationFrame(secondFrame);
      window.clearTimeout(removalTimer);
    };
  }, []);

  if (!isMounted) return null;

  return (
    <div
      className={styles.intro}
      data-opening={isOpening ? "true" : "false"}
      aria-hidden="true"
    >
      <div className={styles.introPanels}>
        <i />
        <i />
        <i />
      </div>

      <p>
        <span>LL</span>
        <small>LANDELL STUDIO · PRODUTOS DIGITAIS</small>
      </p>
    </div>
  );
}
