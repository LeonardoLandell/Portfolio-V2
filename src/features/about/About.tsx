import { Fade, Reveal } from "@/components/motion";
import { SectionIntro } from "@/components/sections";
import {
  Container,
  Heading,
  Section,
  Stack,
  Surface,
  Text,
} from "@/components/ui";

import styles from "./About.module.css";
import { principles } from "./about.data";

const ABOUT_TITLE_ID = "historia-titulo";

export function About() {
  return (
    <Section id="historia" aria-labelledby={ABOUT_TITLE_ID}>
      <Container>
        <Reveal>
          <SectionIntro
            index="03"
            eyebrow="Minha história"
            title="Entre engenharia, design e produto."
            titleId={ABOUT_TITLE_ID}
            description="Minha prática se formou na aproximação entre código e experiência. O front-end deixou de ser apenas uma camada visual e passou a ser o lugar onde estratégia, comportamento e percepção se encontram."
          />
        </Reveal>

        <div className={styles.layout}>
          <Fade>
            <Surface className={styles.story} tone="brand" padding="large">
              <Stack gap="lg" justify="between">
                <Text as="span" size="label" tone="brand">
                  MANIFESTO / 01
                </Text>
                <Heading as="h3" size="heading-lg">
                  O código também é parte da experiência.
                </Heading>
                <Stack gap="sm">
                  <Text>
                    Gosto de transformar problemas imprecisos em sistemas que
                    possam ser compreendidos, utilizados e mantidos com calma.
                  </Text>
                  <Text>
                    Isso exige atenção ao que aparece na tela e ao que sustenta
                    cada interação por trás dela.
                  </Text>
                </Stack>
              </Stack>
            </Surface>
          </Fade>

          <div className={styles.principles}>
            {principles.map((principle) => (
              <Reveal key={principle.index}>
                <article className={styles.principle}>
                  <Text as="span" size="label" tone="muted">
                    {principle.index}
                  </Text>
                  <Stack gap="xs">
                    <Heading as="h3" family="interface" size="heading-sm">
                      {principle.title}
                    </Heading>
                    <Text size="small">{principle.description}</Text>
                  </Stack>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
