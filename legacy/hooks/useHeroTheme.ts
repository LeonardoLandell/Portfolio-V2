"use client";

import { useEffect } from "react";

import { HERO_THEMES } from "@/data/Hero-themes";

const CHANGE_INTERVAL = 90000;

export function useHeroTheme() {
  useEffect(() => {
    const root = document.documentElement;

    let currentIndex = Math.floor(Math.random() * HERO_THEMES.length);

    const applyTheme = (index: number) => {
      const theme = HERO_THEMES[index];

      root.style.setProperty("--hero-primary", theme.primary);
      root.style.setProperty("--hero-secondary", theme.secondary);
      root.style.setProperty("--hero-atmosphere", theme.atmosphere);
      root.style.setProperty("--hero-background", theme.background);
    };

    applyTheme(currentIndex);

    const interval = window.setInterval(() => {
      let nextIndex = currentIndex;

      while (nextIndex === currentIndex) {
        nextIndex = Math.floor(Math.random() * HERO_THEMES.length);
      }

      currentIndex = nextIndex;

      applyTheme(currentIndex);
    }, CHANGE_INTERVAL);

    return () => {
      window.clearInterval(interval);
    };
  }, []);
}
