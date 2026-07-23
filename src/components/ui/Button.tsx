import clsx from "clsx";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

import styles from "./Core.module.css";

interface ButtonVisualProps {
  children: ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "small" | "medium" | "large";
}

type NativeButtonProps = ButtonVisualProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonVisualProps> & {
    href?: never;
  };

type LinkButtonProps = ButtonVisualProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonVisualProps> & {
    href: string;
  };

export type ButtonProps = NativeButtonProps | LinkButtonProps;

/**
 * Um único contrato visual para ações e links. Com `href`, renderiza uma
 * âncora; sem ele, renderiza um botão nativo com tipo seguro por padrão.
 */
export function Button(props: ButtonProps) {
  if ("href" in props && typeof props.href === "string") {
    const {
      href,
      target,
      rel,
      variant = "primary",
      size = "medium",
      className,
      children,
      ...anchorProps
    } = props;

    return (
      <a
        className={clsx(styles.button, className)}
        data-size={size}
        data-variant={variant}
        href={href}
        target={target}
        rel={target === "_blank" ? (rel ?? "noopener noreferrer") : rel}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const {
    type = "button",
    variant = "primary",
    size = "medium",
    className,
    children,
    ...buttonProps
  } = props;

  return (
    <button
      className={clsx(styles.button, className)}
      data-size={size}
      data-variant={variant}
      type={type}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
