"use client";

import { useEffect, useState } from "react";

import { readCssNumberToken } from "@/lib/css-tokens";

export function useHeaderState() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let frame = 0;
    const scrollThreshold = readCssNumberToken("--navigation-scroll-threshold");

    const update = () => {
      frame = 0;
      setIsScrolled(window.scrollY > scrollThreshold);
    };

    const handleScroll = () => {
      if (frame === 0) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frame !== 0) window.cancelAnimationFrame(frame);
    };
  }, []);

  return isScrolled;
}
