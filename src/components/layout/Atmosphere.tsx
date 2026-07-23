"use client";

import { useEffect, useRef } from "react";

/**
 * Atmosphere — Background contínuo (Volume I §8)
 *
 * Renderiza as camadas de atmosfera e vignette.
 * Escuta mudanças de data-scene no <html> para modular
 * a intensidade de calor por seção, sem quebrar a continuidade.
 */
export function Atmosphere() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new MutationObserver(() => {
      const scene = document.documentElement.dataset.scene ?? "hero";
      el.dataset.scene = scene;
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-scene"],
    });

    // Estado inicial
    el.dataset.scene = document.documentElement.dataset.scene ?? "hero";

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={ref} className="atmosphere" aria-hidden="true" />
      <div className="atmosphere-vignette" aria-hidden="true" />
    </>
  );
}
