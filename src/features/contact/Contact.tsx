import { ArrowUpRight, Mail } from "lucide-react";

import { Reveal, Scale } from "@/components/motion";
import { SectionIntro } from "@/components/sections";
import {
  Badge,
  Button,
  Container,
  Heading,
  Section,
  Stack,
  Surface,
  Text,
} from "@/components/ui";
import { siteConfig } from "@/config/site";

import styles from "./Contact.module.css";

const CONTACT_TITLE_ID = "contato-titulo";

export function Contact() {
  return (
    <Section id="contato" tone="brand" aria-labelledby={CONTACT_TITLE_ID}>
      <Container>
        <Reveal>
          <SectionIntro
            index="04"
            eyebrow="Contato"
            title="Uma conversa pode começar simples."
            titleId={CONTACT_TITLE_ID}
            description="Se existe um produto que precisa ganhar clareza, uma interface que pede mais consistência ou uma decisão técnica que merece cuidado, podemos conversar sobre o contexto."
          />
        </Reveal>

        <div className={styles.layout}>
          <Reveal variant="fade" className={styles.context}>
            <Stack gap="md" align="start">
              <Badge tone="accent">Canal direto</Badge>
              <Heading as="h3" size="heading-lg">
                Sem formulário e sem roteiro pronto.
              </Heading>
              <Text>
                Uma mensagem objetiva sobre o problema, o momento do produto e
                o que precisa ser construído já é um bom começo.
              </Text>
            </Stack>
          </Reveal>

          <Scale>
            <Surface className={styles.channel} tone="raised" padding="large">
              <Stack gap="lg" justify="between">
                <span className={styles.mailIcon} aria-hidden="true">
                  <Mail />
                </span>
                <Stack gap="sm">
                  <Text size="label" tone="muted">
                    E-mail
                  </Text>
                  <Heading as="h3" family="interface" size="heading-md">
                    {siteConfig.email}
                  </Heading>
                  <Text size="small">
                    A resposta é humana e começa pelo entendimento do contexto.
                  </Text>
                </Stack>
                <Button
                  href={`mailto:${siteConfig.email}`}
                  size="large"
                  variant="primary"
                >
                  Escrever uma mensagem
                  <ArrowUpRight className={styles.actionIcon} aria-hidden="true" />
                </Button>
              </Stack>
            </Surface>
          </Scale>
        </div>
      </Container>
    </Section>
  );
}
