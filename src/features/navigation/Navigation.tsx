"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { Brand } from "@/components/brand";
import { Button, Container } from "@/components/ui";
import { ScrollProgress } from "@/components/motion";

import styles from "./Navigation.module.css";
import { navigationItems } from "./navigation.data";
import { useHeaderState } from "./hooks/useHeaderState";
import { useScrollSpy } from "./hooks/useScrollSpy";

const FOCUSABLE_SELECTOR = "a[href], button:not([disabled])";

export function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isScrolled = useHeaderState();
  const activeSection = useScrollSpy();
  const menuRef = useRef<HTMLDivElement>(null);
  const desktopNavRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const closeWhenDesktopNavigationIsVisible = () => {
      const trigger = toggleRef.current;

      if (
        isMenuOpen &&
        trigger &&
        getComputedStyle(trigger).display === "none"
      ) {
        setIsMenuOpen(false);
        window.requestAnimationFrame(() => {
          desktopNavRef.current
            ?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)
            ?.focus();
        });
      }
    };

    closeWhenDesktopNavigationIsVisible();
    window.addEventListener("resize", closeWhenDesktopNavigationIsVisible);

    return () => {
      window.removeEventListener("resize", closeWhenDesktopNavigationIsVisible);
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const root = document.documentElement;
    const menu = menuRef.current;
    const trigger = toggleRef.current;
    const focusable = menu?.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    const first = focusable?.[0];
    const last = focusable?.[focusable.length - 1];
    root.dataset.menuOpen = "true";
    first?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        return;
      }

      if (event.key !== "Tab" || !first || !last) return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      delete root.dataset.menuOpen;
      document.removeEventListener("keydown", handleKeyDown);
      if (trigger && getComputedStyle(trigger).display !== "none") {
        trigger.focus();
      }
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={styles.header}
      data-scrolled={isScrolled}
      data-menu-open={isMenuOpen}
    >
      <Container className={styles.bar} size="wide">
        <Brand />

        <nav
          ref={desktopNavRef}
          className={styles.desktopNav}
          aria-label="Navegação principal"
        >
          <ul className={styles.linkList} role="list">
            {navigationItems.map((item) => (
              <li key={item.id}>
                <a
                  className={styles.navLink}
                  data-active={activeSection === item.id}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "location" : undefined}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#contato" size="small" variant="secondary">
            Conversar
          </Button>
        </nav>

        <button
          ref={toggleRef}
          className={styles.menuToggle}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="menu-mobile"
          aria-label={isMenuOpen ? "Fechar menu" : "Abrir menu"}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
      </Container>

      {isMenuOpen ? (
        <div
          ref={menuRef}
          className={styles.mobileMenu}
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Navegação principal"
          onPointerDown={(event) => {
            if (event.target === event.currentTarget) closeMenu();
          }}
        >
          <nav className={styles.mobileNav}>
            <button
              className={styles.dialogClose}
              type="button"
              aria-label="Fechar menu"
              onClick={closeMenu}
            >
              <X aria-hidden="true" />
            </button>
            <ul className={styles.mobileList} role="list">
              {navigationItems.map((item, index) => (
                <li key={item.id}>
                  <a
                    className={styles.mobileLink}
                    data-active={activeSection === item.id}
                    href={`#${item.id}`}
                    aria-current={activeSection === item.id ? "location" : undefined}
                    onClick={closeMenu}
                  >
                    <span aria-hidden="true">0{index + 1}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <Button href="#contato" size="large" onClick={closeMenu}>
              Iniciar uma conversa
            </Button>
          </nav>
        </div>
      ) : null}
      <ScrollProgress />
    </header>
  );
}
