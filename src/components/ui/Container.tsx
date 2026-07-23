import clsx from "clsx";
import type { HTMLAttributes } from "react";

import styles from "./Core.module.css";

type ContainerElement = "div" | "main" | "nav" | "header" | "footer";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  /** Elemento semântico renderizado sem alterar o contrato visual. */
  as?: ContainerElement;
  /** Restringe o conteúdo a uma largura de leitura ou layout definida pela LDL. */
  size?: "standard" | "wide" | "reading" | "full";
}

export function Container({
  as: Component = "div",
  size = "standard",
  className,
  ...props
}: ContainerProps) {
  return (
    <Component
      className={clsx(styles.container, className)}
      data-size={size}
      {...props}
    />
  );
}
