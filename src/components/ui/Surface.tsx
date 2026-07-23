import clsx from "clsx";
import type { HTMLAttributes } from "react";

import styles from "./Core.module.css";

type SurfaceElement = "div" | "article" | "aside" | "li";

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: SurfaceElement;
  tone?: "default" | "raised" | "brand";
  padding?: "none" | "small" | "medium" | "large";
  /** Ativa o tratamento visual quando um elemento semântico externo possui a interação. */
  hoverable?: boolean;
}

export function Surface({
  as: Component = "div",
  tone = "default",
  padding = "medium",
  hoverable = false,
  className,
  ...props
}: SurfaceProps) {
  return (
    <Component
      className={clsx(styles.surface, className)}
      data-tone={tone}
      data-padding={padding}
      data-hoverable={hoverable}
      {...props}
    />
  );
}
