"use client";

import { Button, Container, Heading, Section, Stack, Text } from "@/components/ui";

interface ErrorPageProps {
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main id="conteudo-principal" aria-live="polite">
      <Section>
        <Container size="reading">
          <Stack gap="md" align="start">
            <Text size="code" tone="brand">
              ERRO / EXECUÇÃO
            </Text>
            <Heading as="h1" size="display-md">
              Algo interrompeu esta experiência.
            </Heading>
            <Text size="large">
              O estado pode ser recuperado sem recarregar toda a aplicação.
            </Text>
            <Button size="large" onClick={reset}>
              Tentar novamente
            </Button>
          </Stack>
        </Container>
      </Section>
    </main>
  );
}
