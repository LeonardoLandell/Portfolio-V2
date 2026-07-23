import clsx from "clsx";
import type { HTMLAttributes } from "react";

import styles from "./Core.module.css";

type HeadingElement = "h1" | "h2" | "h3" | "h4";

export interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: HeadingElement;
  size?:
    | "display-xl"
    | "display-lg"
    | "display-md"
    | "heading-lg"
    | "heading-md"
    | "heading-sm";
  family?: "display" | "interface";
  tone?: "primary" | "secondary" | "brand";
  align?: "start" | "center" | "end";
}

export function Heading({
  as: Component = "h2",
  size = "heading-lg",
  family = "display",
  tone = "primary",
  align = "start",
  className,
  ...props
}: HeadingProps) {
  return (
    <Component
      className={clsx(styles.heading, className)}
      data-size={size}
      data-family={family}
      data-tone={tone}
      data-align={align}
      {...props}
    />
  );
}
