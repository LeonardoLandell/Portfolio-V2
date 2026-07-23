import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Core.module.css";

export interface SectionProps extends ComponentPropsWithoutRef<"section"> {
  spacing?: "default" | "compact" | "none";
  tone?: "default" | "surface" | "brand";
}

export function Section({
  spacing = "default",
  tone = "default",
  className,
  ...props
}: SectionProps) {
  return (
    <section
      className={clsx(styles.section, className)}
      data-spacing={spacing}
      data-tone={tone}
      {...props}
    />
  );
}
