"use client";

import { useEffect } from "react";

const sceneIndex: Record<string, string> = {
  projetos: "01 / 04", lab: "02 / 04", sobre: "03 / 04", contato: "04 / 04",
};

const sceneName: Record<string, string> = {
  projetos: "projects", sobre: "about", contato: "contact",
};

export function StudioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const site = document.querySelector<HTMLElement>("[data-site]");
    const transition = document.querySelector<HTMLElement>("[data-scene-transition]");
    const transitionLabel = transition?.querySelector<HTMLElement>("[data-scene-label]");
    const transitionIndex = transition?.querySelector<HTMLElement>("[data-scene-index]");
    const transitionPlanes = transition ? [...transition.querySelectorAll<HTMLElement>("div > i")] : [];
    const reveals = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-chapter-opening])")];
    const sections = [...document.querySelectorAll<HTMLElement>("[data-section]")];
    const links = [...document.querySelectorAll<HTMLElement>("[data-nav]")];
    const header = document.querySelector<HTMLElement>("[data-header]");
    const progress = document.querySelector<HTMLElement>("[data-progress]");
    const hero = document.querySelector<HTMLElement>("#hero");
    const identity = hero?.querySelector<HTMLElement>("[data-identity]");
    const orbit = document.querySelector<HTMLElement>("[data-orbit]");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const compactViewport = matchMedia("(max-width: 48rem)").matches;
    let currentScene = "hero";

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.visible = "true";
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: compactViewport ? 0.07 : 0.12, rootMargin: compactViewport ? "0px 0px -4%" : "0px 0px -8%" });
    reveals.forEach((node) => revealObserver.observe(node));

    const playChapter = (section: HTMLElement) => {
      const id = section.id;
      links.forEach((link) => { link.dataset.active = String(link.dataset.nav === id); });
      if (id === currentScene) return;
      currentScene = id;
      if (site) site.dataset.scene = sceneName[id] ?? id;
    };

    const smoothstep = (edge0: number, edge1: number, value: number) => {
      const amount = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
      return amount * amount * (3 - 2 * amount);
    };

    type SectionMeasurement = { section: HTMLElement; rect: DOMRect };

    const scrubChapterOpening = (measurements: SectionMeasurement[]) => {
      if (!transition || reducedMotion) return;
      const start = innerHeight * (compactViewport ? 0.88 : 0.94);
      const end = innerHeight * (compactViewport ? -0.08 : -0.14);
      let activeSection: HTMLElement | undefined;
      let chapterProgress = 0;
      for (const { section, rect } of measurements) {
        if (section.id === "hero") continue;
        const value = (start - rect.top) / (start - end);
        if (value >= 0 && value <= 1) {
          activeSection = section;
          chapterProgress = value;
          break;
        }
      }
      if (!activeSection) {
        transition.removeAttribute("data-scrubbing");
        transition.style.visibility = "hidden";
        return;
      }
      const id = activeSection.id;
      transition.dataset.scrubbing = "true";
      transition.style.visibility = "visible";
      transition.style.setProperty("--chapter-progress", String(chapterProgress));
      if (transitionLabel && transitionLabel.dataset.scene !== id) {
        transitionLabel.textContent = activeSection.dataset.sceneTitle ?? id;
        transitionLabel.dataset.scene = id;
        if (transitionIndex) transitionIndex.textContent = sceneIndex[id] ?? "00 / 04";
      }
      transitionPlanes.forEach((plane, index) => {
        const offset = Math.max(0, Math.min(1, (chapterProgress - index * 0.035) / (1 - index * 0.035)));
        const entering = smoothstep(0, 0.38, offset);
        const leaving = smoothstep(0.62, 1, offset);
        plane.style.transform = `translate3d(${-102 + entering * 102 + leaving * 104}%, 0, 0)`;
      });
      const titleIn = smoothstep(0.2, 0.38, chapterProgress);
      const titleOut = 1 - smoothstep(0.62, 0.82, chapterProgress);
      const opacity = titleIn * titleOut;
      const title = transition.querySelector<HTMLElement>("p");
      if (title) {
        title.style.opacity = String(opacity);
        title.style.transform = `translate3d(0, ${(1 - titleIn) * 28 - (1 - titleOut) * 18}px, 0) scale(${0.97 + opacity * 0.03})`;
        title.style.filter = `blur(${(1 - opacity) * 7}px)`;
      }
      if (chapterProgress >= 0.5) playChapter(activeSection);
    };

    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) playChapter(visible.target as HTMLElement);
    }, { threshold: [0.18, 0.42], rootMargin: "-22% 0px -52%" });
    sections.forEach((section) => sectionObserver.observe(section));

    let frame = 0;
    const update = () => {
      frame = 0;
      const maximum = root.scrollHeight - innerHeight;
      const ratio = maximum ? scrollY / maximum : 0;
      progress?.style.setProperty("--scroll", String(ratio));
      header?.toggleAttribute("data-scrolled", scrollY > 24);
      root.style.setProperty("--parallax", `${Math.min(scrollY * 0.025, 28)}px`);
      hero?.style.setProperty("--hero-parallax-near", `${Math.min(scrollY * -0.095, 0)}px`);
      hero?.style.setProperty("--hero-parallax-mid", `${Math.min(scrollY * 0.045, 46)}px`);
      hero?.style.setProperty("--hero-parallax-far", `${Math.min(scrollY * 0.018, 22)}px`);
      const heroTravel = hero ? Math.max(1, hero.offsetHeight - innerHeight) : 1;
      const heroProgress = hero ? Math.min(1, Math.max(0, (scrollY - hero.offsetTop) / heroTravel)) : 1;
      const openingExit = Math.min(1, heroProgress / 0.34);
      const identityEntry = Math.min(1, Math.max(0, (heroProgress - 0.36) / 0.2));
      const detailsEntry = Math.min(1, Math.max(0, (heroProgress - 0.56) / 0.2));
      const transitionPresence = Math.max(0, 1 - Math.abs(heroProgress - 0.36) / 0.16);
      if (identity) identity.inert = identityEntry < 0.05;
      hero?.style.setProperty("--hero-progress", String(heroProgress));
      hero?.style.setProperty("--opening-opacity", String(1 - openingExit));
      hero?.style.setProperty("--opening-blur", `${openingExit * 18}px`);
      hero?.style.setProperty("--opening-scale", String(1 + openingExit * 0.12));
      hero?.style.setProperty("--billboard-opacity", String(1 - openingExit * 0.86));
      hero?.style.setProperty("--billboard-blur", `${openingExit * 9}px`);
      hero?.style.setProperty("--billboard-scale", String(1 - openingExit * 0.12));
      hero?.style.setProperty("--billboard-depth", `${openingExit * -innerHeight * 0.045}px`);
      hero?.style.setProperty("--transition-opacity", String(transitionPresence));
      hero?.style.setProperty("--identity-opacity", String(identityEntry));
      hero?.style.setProperty("--identity-blur", `${(1 - identityEntry) * 14}px`);
      hero?.style.setProperty("--identity-y", `${(1 - identityEntry) * 38}px`);
      hero?.style.setProperty("--identity-details", String(detailsEntry));
      hero?.style.setProperty("--identity-details-y", `${(1 - detailsEntry) * 24}px`);
      hero?.style.setProperty("--hero-camera-scale", String(1 + heroProgress * 0.035));
      hero?.style.setProperty("--horizon-energy", String(0.72 + Math.sin(heroProgress * Math.PI) * 0.28));
      header?.toggleAttribute("data-hero-complete", heroProgress >= 0.985);
      const measurements = sections.map((section) => ({
        section,
        rect: section.getBoundingClientRect(),
      }));
      scrubChapterOpening(measurements);
      measurements.forEach(({ section, rect }) => {
        const sectionProgress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)));
        section.style.setProperty("--section-progress", String(sectionProgress));
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize, { passive: true });

    const magneticCleanups = finePointer ? [...document.querySelectorAll<HTMLElement>("[data-magnetic]")].map((node) => {
      const move = (event: PointerEvent) => {
        const rect = node.getBoundingClientRect();
        node.style.setProperty("--mx", `${(event.clientX - rect.left - rect.width / 2) * 0.12}px`);
        node.style.setProperty("--my", `${(event.clientY - rect.top - rect.height / 2) * 0.12}px`);
      };
      const reset = () => { node.style.setProperty("--mx", "0px"); node.style.setProperty("--my", "0px"); };
      node.addEventListener("pointermove", move);
      node.addEventListener("pointerleave", reset);
      return () => { node.removeEventListener("pointermove", move); node.removeEventListener("pointerleave", reset); };
    }) : [];

    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);
      if (orbit) {
        const rect = orbit.getBoundingClientRect();
        orbit.style.setProperty("--orbit-x", `${(event.clientX - rect.left - rect.width / 2) * 0.035}px`);
        orbit.style.setProperty("--orbit-y", `${(event.clientY - rect.top - rect.height / 2) * 0.035}px`);
      }
    };
    if (finePointer) addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onPointerMove);
      if (frame) cancelAnimationFrame(frame);
      magneticCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}
