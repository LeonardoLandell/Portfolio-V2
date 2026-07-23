import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Core.module.css";

export interface BadgeProps extends ComponentPropsWithoutRef<"span"> {
  tone?: "neutral" | "brand" | "accent";
}

export function Badge({
  tone = "neutral",
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(styles.badge, className)}
      data-tone={tone}
      {...props}
    />
  );
}
