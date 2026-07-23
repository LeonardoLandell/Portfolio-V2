import { Brand } from "@/components/brand";
import { Container, Stack, Text } from "@/components/ui";
import { siteConfig } from "@/config/site";

import styles from "./Footer.module.css";

const footerLinks = [
  { label: "Início", href: "#inicio" },
  { label: "Projetos", href: "#projetos" },
  { label: "Laboratório", href: "#laboratorio" },
  { label: "E-mail", href: `mailto:${siteConfig.email}` },
] as const;

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.main}>
          <Stack gap="sm" align="start">
            <Brand />
            <Text size="small" measure="compact">
              Engenharia, design e produto reunidos em uma experiência clara.
            </Text>
          </Stack>

          <nav aria-label="Navegação do rodapé">
            <ul className={styles.links} role="list">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className={styles.legal}>
          <Text as="span" size="small" tone="muted" measure="none">
            © {new Date().getFullYear()} {siteConfig.name}
          </Text>
          <Text as="span" size="small" tone="muted" measure="none">
            Projetado e desenvolvido com a Landell Design Language.
          </Text>
        </div>
      </Container>
    </footer>
  );
}
