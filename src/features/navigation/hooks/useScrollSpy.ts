"use client";

import { useEffect, useState } from "react";

import { readCssNumberToken, readCssToken } from "@/lib/css-tokens";

import {
  navigationItems,
  type NavigationSectionId,
} from "../navigation.data";

export function useScrollSpy() {
  const [activeSection, setActiveSection] =
    useState<NavigationSectionId | null>(null);

  useEffect(() => {
    const sections = navigationItems
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;
    const rootMargin = readCssToken("--navigation-spy-root-margin");
    const thresholds = [
      readCssNumberToken("--navigation-spy-threshold-start"),
      readCssNumberToken("--navigation-spy-threshold-middle"),
      readCssNumberToken("--navigation-spy-threshold-end"),
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const id = visible[0]?.target.id as NavigationSectionId | undefined;

        if (id) setActiveSection(id);
      },
      {
        rootMargin,
        threshold: thresholds,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return activeSection;
}
