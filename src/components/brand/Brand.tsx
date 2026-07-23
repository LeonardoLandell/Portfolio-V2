import clsx from "clsx";
import type { ComponentPropsWithoutRef } from "react";

import { siteConfig } from "@/config/site";

import styles from "./Brand.module.css";

export type BrandProps = ComponentPropsWithoutRef<"a">;

export function Brand({ className, href = "#inicio", ...props }: BrandProps) {
  return (
    <a
      className={clsx(styles.brand, className)}
      href={href}
      aria-label={`${siteConfig.name} — início`}
      {...props}
    >
      <span className={styles.mark} aria-hidden="true">
        L
      </span>
      <span className={styles.name}>{siteConfig.name}</span>
    </a>
  );
}
