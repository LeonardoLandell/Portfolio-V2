"use client";

import { useEffect } from "react";

const sceneIndex: Record<string, string> = {
  projetos: "01 / 04",
  lab: "02 / 04",
  sobre: "03 / 04",
  contato: "04 / 04",
};

const sceneName: Record<string, string> = {
  projetos: "projects",
  lab: "lab",
  sobre: "about",
  contato: "contact",
};

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));

const smoothstep = (edge0: number, edge1: number, value: number) => {
  const amount = clamp01((value - edge0) / (edge1 - edge0));
  return amount * amount * (3 - 2 * amount);
};

export function StudioMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const site = document.querySelector<HTMLElement>("[data-site]");
    const hero = document.querySelector<HTMLElement>("#hero");
    const identity = document.querySelector<HTMLElement>("[data-identity]");
    const billboard =
      hero?.querySelector<HTMLElement>('[class*="heroBillboard"]') ?? null;
    const identityPrinciples =
      identity?.querySelector<HTMLElement>("ul") ?? null;
    const identityActions =
      identity?.querySelector<HTMLElement>('div[class*="identityActions"]') ??
      null;
    const transition = document.querySelector<HTMLElement>(
      "[data-scene-transition]",
    );
    const transitionLabel =
      transition?.querySelector<HTMLElement>("[data-scene-label]");
    const transitionIndex =
      transition?.querySelector<HTMLElement>("[data-scene-index]");
    const transitionPlanes = transition
      ? [...transition.querySelectorAll<HTMLElement>("div > i")]
      : [];
    const reveals = [
      ...document.querySelectorAll<HTMLElement>(
        "[data-reveal]:not([data-chapter-opening])",
      ),
    ];
    const sections = [
      ...document.querySelectorAll<HTMLElement>("[data-section]"),
    ];
    const links = [...document.querySelectorAll<HTMLElement>("[data-nav]")];
    const header = document.querySelector<HTMLElement>("[data-header]");
    const progress = document.querySelector<HTMLElement>("[data-progress]");
    const orbit = document.querySelector<HTMLElement>("[data-orbit]");
    const reducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const compactViewport = matchMedia("(max-width: 48rem)").matches;
    let currentScene = "hero";

    const body = document.body;
    const previousRootOverflow = root.style.overflow;
    const previousBodyOverflow = body.style.overflow;
    const previousScrollBehavior = root.style.scrollBehavior;
    const previousScrollRestoration = history.scrollRestoration;

    const HERO_SEQUENCE_MS = 3000;
    const HERO_HOLD_MS = 220;

    let heroSequenceStarted = false;
    let heroSequenceDone = reducedMotion;
    let heroSequenceStart = 0;
    let heroFrame = 0;
    let openingObserver: MutationObserver | null = null;

    // A cortina protege o primeiro carregamento; o header pode ficar preparado.
    header?.setAttribute("data-hero-complete", "");

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.visible = "true";
          revealObserver.unobserve(entry.target);
        });
      },
      {
        threshold: compactViewport ? 0.07 : 0.12,
        rootMargin: compactViewport ? "0px 0px -4%" : "0px 0px -8%",
      },
    );
    reveals.forEach((node) => revealObserver.observe(node));

    const playChapter = (section: HTMLElement) => {
      const id = section.id;

      links.forEach((link) => {
        link.dataset.active = String(link.dataset.nav === id);
      });

      if (id === currentScene) return;
      currentScene = id;

      if (site) {
        site.dataset.scene = sceneName[id] ?? id;
      }
    };

    type SectionMeasurement = { section: HTMLElement; rect: DOMRect };

    const scrubChapterOpening = (measurements: SectionMeasurement[]) => {
      if (!transition || reducedMotion || !heroSequenceDone) return;

      const start = innerHeight * (compactViewport ? 0.82 : 0.88);
      const end = innerHeight * (compactViewport ? 0.1 : 0.02);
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
      transition.style.setProperty(
        "--chapter-progress",
        String(chapterProgress),
      );

      if (transitionLabel && transitionLabel.dataset.scene !== id) {
        transitionLabel.textContent = activeSection.dataset.sceneTitle ?? id;
        transitionLabel.dataset.scene = id;

        if (transitionIndex) {
          transitionIndex.textContent = sceneIndex[id] ?? "00 / 04";
        }
      }

      transitionPlanes.forEach((plane, index) => {
        const stagger = index * 0.035;
        const offset = clamp01((chapterProgress - stagger) / (1 - stagger));
        const entering = smoothstep(0, 0.34, offset);
        const leaving = smoothstep(0.66, 1, offset);
        const translateY = 72 * (1 - entering) - 76 * leaving;
        const translateZ = 300 * (1 - entering) - 250 * leaving;
        const rotateX = -24 * (1 - entering) + 18 * leaving;
        const scale = 0.96 + entering * 0.04 - leaving * 0.025;

        plane.style.transform = [
          `translate3d(0, ${translateY}%, ${translateZ}px)`,
          `rotateX(${rotateX}deg)`,
          `scale(${scale})`,
        ].join(" ");
      });

      const titleIn = smoothstep(0.18, 0.36, chapterProgress);
      const titleOut = 1 - smoothstep(0.64, 0.84, chapterProgress);
      const opacity = titleIn * titleOut;
      const title = transition.querySelector<HTMLElement>("p");

      if (title) {
        title.style.opacity = String(opacity);
        title.style.transform = `translate3d(0, ${(1 - titleIn) * 28 - (1 - titleOut) * 18}px, 0) scale(${0.97 + opacity * 0.03})`;
        title.style.filter = `blur(${(1 - opacity) * 7}px)`;
      }

      if (chapterProgress >= 0.5) {
        playChapter(activeSection);
      }
    };

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible && heroSequenceDone) {
          playChapter(visible.target as HTMLElement);
        }
      },
      { threshold: [0.18, 0.42], rootMargin: "-22% 0px -52%" },
    );
    sections.forEach((section) => sectionObserver.observe(section));

    const applyHeroProgress = (heroProgress: number) => {
      if (!hero) return;

      const billboardExit = smoothstep(0.08, 0.62, heroProgress);
      const identityEntry = smoothstep(0.18, 0.72, heroProgress);
      const detailsEntry = smoothstep(0.42, 0.84, heroProgress);

      hero.style.setProperty("--hero-progress", String(heroProgress));
      hero.style.setProperty("--billboard-opacity", String(1 - billboardExit));
      hero.style.setProperty("--billboard-blur", `${billboardExit * 5}px`);
      hero.style.setProperty(
        "--billboard-scale",
        String(1 - billboardExit * 0.05),
      );
      hero.style.setProperty(
        "--billboard-depth",
        `${billboardExit * -innerHeight * 0.025}px`,
      );
      hero.style.setProperty("--identity-opacity", String(identityEntry));
      hero.style.setProperty(
        "--identity-blur",
        `${(1 - identityEntry) * 8}px`,
      );
      hero.style.setProperty(
        "--identity-y",
        `${(1 - identityEntry) * 24}px`,
      );
      hero.style.setProperty("--identity-details", String(detailsEntry));
      hero.style.setProperty(
        "--identity-details-y",
        `${(1 - detailsEntry) * 18}px`,
      );
      hero.style.setProperty(
        "--hero-camera-scale",
        String(1 + heroProgress * 0.018),
      );
      hero.style.setProperty(
        "--horizon-energy",
        String(0.72 + Math.sin(heroProgress * Math.PI) * 0.24),
      );

      /*
       * Aplicação direta: garante a troca mesmo com regras antigas no CSS.
       */
      if (billboard) {
        billboard.style.opacity = String(1 - billboardExit);
        billboard.style.filter = `blur(${billboardExit * 5}px)`;
        billboard.style.transform = [
          `translate3d(0, ${billboardExit * -innerHeight * 0.025}px, 0)`,
          `scale(${1 - billboardExit * 0.05})`,
        ].join(" ");
      }

      if (identity) {
        identity.style.opacity = String(identityEntry);
        identity.style.filter = `blur(${(1 - identityEntry) * 8}px)`;
        identity.style.transform = `translate3d(0, ${(1 - identityEntry) * 24}px, 0)`;
      }

      if (identityPrinciples) {
        identityPrinciples.style.opacity = String(detailsEntry);
      }

      if (identityActions) {
        identityActions.style.opacity = String(detailsEntry);
      }

      const identityIsActive = identityEntry >= 0.36;
      identity?.toggleAttribute("data-active", identityIsActive);
      if (identity) identity.inert = !identityIsActive;
    };

    const lockPageAtHero = () => {
      history.scrollRestoration = "manual";
      root.style.scrollBehavior = "auto";
      root.style.overflow = "hidden";
      body.style.overflow = "hidden";
      scrollTo({ top: 0, left: 0, behavior: "auto" });
      site?.setAttribute("data-hero-sequence", "running");
    };

    const unlockPageAfterHero = () => {
      if (!hero || heroSequenceDone) return;

      heroSequenceDone = true;
      applyHeroProgress(1);

      /*
       * A Hero deixa de ser uma pista de scroll depois da animação.
       * A primeira rolagem do usuário passa a mover a página de verdade.
       */
      hero.style.height = "100svh";
      hero.style.minHeight = "100svh";

      site?.setAttribute("data-hero-sequence", "complete");

      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      root.style.scrollBehavior = previousScrollBehavior;
      history.scrollRestoration = previousScrollRestoration;

      scrollTo({ top: 0, left: 0, behavior: "auto" });
      requestAnimationFrame(update);
    };

    const renderHeroSequence = (now: number) => {
      if (!heroSequenceStarted || heroSequenceDone) return;

      const elapsed = now - heroSequenceStart;
      const progress = clamp01(elapsed / HERO_SEQUENCE_MS);

      /*
       * Curva geral suave: acelera sem tranco, mantém o meio fluido
       * e desacelera naturalmente ao completar a identidade.
       */
      const easedProgress = smoothstep(0, 1, progress);

      applyHeroProgress(easedProgress);
      scrollTo({ top: 0, left: 0, behavior: "auto" });

      if (elapsed >= HERO_SEQUENCE_MS + HERO_HOLD_MS) {
        heroFrame = 0;
        unlockPageAfterHero();
        return;
      }

      heroFrame = requestAnimationFrame(renderHeroSequence);
    };

    const startHeroSequence = () => {
      if (heroSequenceStarted || heroSequenceDone) return;

      heroSequenceStarted = true;
      heroSequenceStart = performance.now();
      heroFrame = requestAnimationFrame(renderHeroSequence);
    };

    const waitForOpeningCurtain = () => {
      const opening = document.querySelector<HTMLElement>("[data-opening]");

      if (!opening) {
        requestAnimationFrame(startHeroSequence);
        return;
      }

      openingObserver = new MutationObserver(() => {
        if (document.querySelector("[data-opening]")) return;

        openingObserver?.disconnect();
        openingObserver = null;
        requestAnimationFrame(startHeroSequence);
      });

      openingObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    };

    lockPageAtHero();

    if (reducedMotion) {
      applyHeroProgress(1);
      heroSequenceDone = false;
      unlockPageAfterHero();
    } else {
      applyHeroProgress(0);
      waitForOpeningCurtain();
    }

    let frame = 0;

    const update = () => {
      frame = 0;

      const maximum = root.scrollHeight - innerHeight;
      const ratio = maximum ? scrollY / maximum : 0;

      progress?.style.setProperty("--scroll", String(ratio));
      header?.toggleAttribute("data-scrolled", scrollY > 24);
      root.style.setProperty(
        "--parallax",
        `${Math.min(scrollY * 0.025, 28)}px`,
      );

      const measurements = sections.map((section) => ({
        section,
        rect: section.getBoundingClientRect(),
      }));

      scrubChapterOpening(measurements);

      measurements.forEach(({ section, rect }) => {
        const sectionProgress = Math.max(
          0,
          Math.min(1, -rect.top / Math.max(1, rect.height - innerHeight)),
        );

        section.style.setProperty(
          "--section-progress",
          String(sectionProgress),
        );
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onResize = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize, { passive: true });

    update();

    const magneticCleanups = finePointer
      ? [...document.querySelectorAll<HTMLElement>("[data-magnetic]")].map(
          (node) => {
            const move = (event: PointerEvent) => {
              const rect = node.getBoundingClientRect();

              node.style.setProperty(
                "--mx",
                `${(event.clientX - rect.left - rect.width / 2) * 0.12}px`,
              );
              node.style.setProperty(
                "--my",
                `${(event.clientY - rect.top - rect.height / 2) * 0.12}px`,
              );
            };

            const reset = () => {
              node.style.setProperty("--mx", "0px");
              node.style.setProperty("--my", "0px");
            };

            node.addEventListener("pointermove", move);
            node.addEventListener("pointerleave", reset);

            return () => {
              node.removeEventListener("pointermove", move);
              node.removeEventListener("pointerleave", reset);
            };
          },
        )
      : [];

    const onPointerMove = (event: PointerEvent) => {
      root.style.setProperty("--pointer-x", `${event.clientX}px`);
      root.style.setProperty("--pointer-y", `${event.clientY}px`);

      if (orbit) {
        const rect = orbit.getBoundingClientRect();

        orbit.style.setProperty(
          "--orbit-x",
          `${(event.clientX - rect.left - rect.width / 2) * 0.035}px`,
        );
        orbit.style.setProperty(
          "--orbit-y",
          `${(event.clientY - rect.top - rect.height / 2) * 0.035}px`,
        );
      }
    };

    if (finePointer) {
      addEventListener("pointermove", onPointerMove, { passive: true });
    }

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      removeEventListener("pointermove", onPointerMove);

      if (frame) cancelAnimationFrame(frame);
      if (heroFrame) cancelAnimationFrame(heroFrame);
      openingObserver?.disconnect();

      root.style.overflow = previousRootOverflow;
      body.style.overflow = previousBodyOverflow;
      root.style.scrollBehavior = previousScrollBehavior;
      history.scrollRestoration = previousScrollRestoration;

      magneticCleanups.forEach((cleanup) => cleanup());
    };
  }, []);

  return null;
}