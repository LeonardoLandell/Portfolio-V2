import clsx from "clsx";
import type { HTMLAttributes } from "react";

import styles from "./Core.module.css";

type TextElement = "p" | "span" | "div";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  as?: TextElement;
  size?: "large" | "medium" | "small" | "label" | "code";
  tone?: "primary" | "secondary" | "muted" | "brand";
  measure?: "compact" | "body" | "wide" | "none";
  align?: "start" | "center" | "end";
}

export function Text({
  as: Component = "p",
  size = "medium",
  tone = "secondary",
  measure = "body",
  align = "start",
  className,
  ...props
}: TextProps) {
  return (
    <Component
      className={clsx(styles.text, className)}
      data-size={size}
      data-tone={tone}
      data-measure={measure}
      data-align={align}
      {...props}
    />
  );
}
