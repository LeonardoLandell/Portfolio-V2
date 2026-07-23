import { Reveal } from "@/components/motion";
import { SectionIntro } from "@/components/sections";
import {
  Badge,
  Container,
  Grid,
  Heading,
  Section,
  Stack,
  Surface,
  Text,
} from "@/components/ui";

import styles from "./Lab.module.css";
import { experiments } from "./lab.data";

const LAB_TITLE_ID = "laboratorio-titulo";

export function Lab() {
  return (
    <Section id="laboratorio" tone="surface" aria-labelledby={LAB_TITLE_ID}>
      <Container>
        <Reveal variant="fade">
          <SectionIntro
            index="02"
            eyebrow="Laboratório"
            title="Explorar com propósito."
            titleId={LAB_TITLE_ID}
            description="O laboratório existe para testar comportamento, desempenho e novas formas de interação. Um experimento só permanece quando melhora a experiência ou esclarece uma decisão."
          />
        </Reveal>

        <Grid columns="section">
          {experiments.map((experiment) => (
            <Reveal key={experiment.index}>
              <Surface as="article" className={styles.card} padding="large">
                <Stack gap="lg" justify="between">
                  <Stack direction="horizontal" justify="between" align="center">
                    <Text as="span" size="label" tone="brand">
                      {experiment.index}
                    </Text>
                    <Badge tone="accent">{experiment.status}</Badge>
                  </Stack>
                  <Stack gap="sm">
                    <Heading as="h3" family="interface" size="heading-sm">
                      {experiment.title}
                    </Heading>
                    <Text size="small">{experiment.description}</Text>
                  </Stack>
                  <Text as="p" size="code" tone="muted" measure="none">
                    {experiment.output}
                  </Text>
                </Stack>
              </Surface>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
