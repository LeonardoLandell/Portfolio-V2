"use client";

import clsx from "clsx";
import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { readCssNumberToken, readCssToken } from "@/lib/css-tokens";

import styles from "./Reveal.module.css";

export interface RevealProps extends ComponentPropsWithoutRef<"div"> {
  variant?: "fade" | "slide" | "scale";
  once?: boolean;
}

export function Reveal({
  variant = "slide",
  once = true,
  className,
  ...props
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const revealed = useRef(false);
  const [isVisible, setIsVisible] = useState(true);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || reducedMotion) return;
    const rootMargin = readCssToken("--motion-reveal-root-margin");
    const threshold = readCssNumberToken("--motion-reveal-threshold");

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealed.current = true;
          setIsVisible(true);
          if (once) observer.disconnect();
        } else if (!revealed.current || !once) {
          setIsVisible(false);
        }
      },
      { rootMargin, threshold },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [once, reducedMotion]);

  return (
    <div
      ref={ref}
      className={clsx(styles.reveal, className)}
      data-variant={variant}
      data-visible={isVisible}
      {...props}
    />
  );
}

export function Fade(props: Omit<RevealProps, "variant">) {
  return <Reveal variant="fade" {...props} />;
}

export function Scale(props: Omit<RevealProps, "variant">) {
  return <Reveal variant="scale" {...props} />;
}
