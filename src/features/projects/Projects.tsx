import { ArrowUpRight } from "lucide-react";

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

import styles from "./Projects.module.css";
import { projects } from "./projects.data";

const PROJECTS_TITLE_ID = "projetos-titulo";

export function Projects() {
  return (
    <Section id="projetos" aria-labelledby={PROJECTS_TITLE_ID}>
      <Container>
        <Reveal>
          <SectionIntro
            index="01"
            eyebrow="Projetos"
            title="Sistemas pensados por inteiro."
            titleId={PROJECTS_TITLE_ID}
            description="Cada trabalho é observado como produto: contexto, arquitetura, interface e experiência precisam sustentar a mesma decisão. Estes três sistemas formam a base autoral da versão 1.0."
          />
        </Reveal>

        <Grid columns="section">
          {projects.map((project) => (
            <Reveal key={project.title} variant="scale">
              <a
                className={styles.cardLink}
                href={project.href}
                aria-label={`${project.action}: ${project.title}`}
              >
                <Surface
                  as="article"
                  className={styles.card}
                  hoverable
                  padding="large"
                >
                  <Stack gap="lg" justify="between">
                    <Stack direction="horizontal" justify="between" align="center">
                      <Text as="span" size="label" tone="muted">
                        {project.index}
                      </Text>
                      <Badge tone="brand">{project.category}</Badge>
                    </Stack>

                    <Stack gap="sm">
                      <Heading as="h3" family="interface" size="heading-md">
                        {project.title}
                      </Heading>
                      <Text>{project.description}</Text>
                    </Stack>

                    <Stack gap="md">
                      <ul className={styles.technologies} role="list">
                        {project.technologies.map((technology) => (
                          <li key={technology}>{technology}</li>
                        ))}
                      </ul>
                      <span className={styles.action}>
                        {project.action}
                        <ArrowUpRight aria-hidden="true" />
                      </span>
                    </Stack>
                  </Stack>
                </Surface>
              </a>
            </Reveal>
          ))}
        </Grid>
      </Container>
    </Section>
  );
}
