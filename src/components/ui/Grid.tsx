import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import styles from "./Core.module.css";

export interface GridProps extends ComponentPropsWithoutRef<"div"> {
  columns?: "one" | "two" | "three" | "twelve" | "auto" | "section";
  align?: "start" | "center" | "end" | "stretch";
}

export function Grid({
  columns = "one",
  align = "stretch",
  className,
  ...props
}: GridProps) {
  return (
    <div
      className={clsx(styles.grid, className)}
      data-columns={columns}
      data-align={align}
      {...props}
    />
  );
}
