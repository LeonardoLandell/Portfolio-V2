"use client";

import { useEffect } from "react";

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type ScrollProfile = {
  wheelMultiplier: number;
  retention: number;
  name: "wide" | "desktop" | "compact";
};

function getScrollProfile(): ScrollProfile {
  if (innerWidth >= 1600 && innerHeight >= 820) {
    return { wheelMultiplier: 0.84, retention: 0.89, name: "wide" };
  }
  if (innerWidth >= 1100 && innerHeight >= 680) {
    return { wheelMultiplier: 0.78, retention: 0.86, name: "desktop" };
  }
  return { wheelMultiplier: 0.72, retention: 0.82, name: "compact" };
}

export function SmoothScroll() {
  useEffect(() => {
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reducedMotion || !finePointer) return;

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    let profile = getScrollProfile();
    let current = scrollY;
    let target = scrollY;
    let frame = 0;
    let controlled = false;
    let lastTime = performance.now();

    root.dataset.smoothScroll = "true";
    root.dataset.scrollProfile = profile.name;

    const maximum = () => Math.max(0, root.scrollHeight - innerHeight);
    const render = (time: number) => {
      const delta = Math.min(32, time - lastTime);
      lastTime = time;
      const damping = 1 - Math.pow(profile.retention, delta / 16.67);
      current += (target - current) * damping;
      if (Math.abs(target - current) < 0.35) current = target;
      root.style.scrollBehavior = "auto";
      scrollTo(0, current);
      if (current !== target) frame = requestAnimationFrame(render);
      else {
        frame = 0;
        controlled = false;
        root.style.scrollBehavior = previousBehavior;
      }
    };
    const start = () => {
      if (frame) return;
      controlled = true;
      lastTime = performance.now();
      frame = requestAnimationFrame(render);
    };
    const cancel = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      controlled = false;
      current = scrollY;
      target = scrollY;
      root.style.scrollBehavior = previousBehavior;
    };
    const onWheel = (event: WheelEvent) => {
      const eventTarget = event.target instanceof Element ? event.target : null;
      if (
        event.ctrlKey ||
        event.defaultPrevented ||
        Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
        document.body.style.overflow === "hidden" ||
        eventTarget?.closest("[data-native-scroll]")
      ) return;
      const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE ? 18 : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? innerHeight : 1;
      target = clamp(target + event.deltaY * unit * profile.wheelMultiplier, 0, maximum());
      event.preventDefault();
      start();
    };
    const onScroll = () => {
      if (!controlled) {
        current = scrollY;
        target = scrollY;
      }
    };
    const onResize = () => {
      profile = getScrollProfile();
      root.dataset.scrollProfile = profile.name;
      target = clamp(target, 0, maximum());
      current = clamp(current, 0, maximum());
    };
    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as Element).closest<HTMLAnchorElement>('a[href^="#"]');
      if (!anchor) return;
      const id = anchor.getAttribute("href")?.slice(1);
      const destination = id ? document.getElementById(id) : null;
      if (!destination) return;
      event.preventDefault();
      const headerOffset = id === "hero" ? 0 : Math.min(72, innerHeight * 0.08);
      target = clamp(destination.getBoundingClientRect().top + scrollY - headerOffset, 0, maximum());
      history.pushState(null, "", `#${id}`);
      start();
    };

    addEventListener("wheel", onWheel, { passive: false });
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onResize);
    addEventListener("mousedown", cancel);
    document.addEventListener("click", onAnchorClick);

    return () => {
      cancel();
      delete root.dataset.smoothScroll;
      delete root.dataset.scrollProfile;
      removeEventListener("wheel", onWheel);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onResize);
      removeEventListener("mousedown", cancel);
      document.removeEventListener("click", onAnchorClick);
      root.style.scrollBehavior = previousBehavior;
    };
  }, []);

  return null;
}
